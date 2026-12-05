/**
 * Scroll keyframe engine for the cinematic intro.
 *
 * Every animated value is a pure function of scroll progress (0 → 1),
 * so scrolling down plays the story and scrolling up reverses it exactly.
 * Timeline positions are written in "units" from 0 to 100.
 */

export type EaseName = "linear" | "in" | "out" | "inOut" | "backOut" | "bounceOut";

export const EASES: Record<EaseName, (t: number) => number> = {
  linear: (t) => t,
  in: (t) => t * t * t,
  out: (t) => 1 - Math.pow(1 - t, 3),
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  backOut: (t) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
  bounceOut: (t) => {
    const n1 = 7.5625;
    const d1 = 2.75;
    if (t < 1 / d1) return n1 * t * t;
    if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
    if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  },
};

/** Supported properties. `attr:<name>` writes an SVG attribute directly. */
export type PropName = "x" | "y" | "r" | "s" | "sx" | "sy" | "opacity" | `attr:${string}`;

export interface Track {
  /** CSS selector inside the stage root */
  sel: string;
  /** start / end in timeline units (0–100) */
  at: number;
  to: number;
  props: Partial<Record<PropName, [number, number]>>;
  ease?: EaseName;
}

interface Segment {
  at: number;
  to: number;
  from: number;
  end: number;
  ease: (t: number) => number;
}

const DEFAULTS: Record<string, number> = { x: 0, y: 0, r: 0, s: 1, sx: 1, sy: 1, opacity: 1 };

/** Deterministic pseudo-random (stable between server and client renders). */
export function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export interface Curl {
  cx: number;
  cy: number;
  r: number;
}

/** Builds a mass of curls along concentric arcs – used for the "before" hair. */
export function curls(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fromDeg: number,
  toDeg: number,
  count: number,
  rMin: number,
  rMax: number,
  seed: number,
): Curl[] {
  const out: Curl[] = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const a = ((fromDeg + (toDeg - fromDeg) * t) * Math.PI) / 180;
    const j = rand(seed + i) - 0.5;
    out.push({
      cx: +(cx + rx * Math.cos(a) + j * 6).toFixed(1),
      cy: +(cy + ry * Math.sin(a) + j * 5).toFixed(1),
      r: +(rMin + (rMax - rMin) * rand(seed * 3 + i)).toFixed(1),
    });
  }
  return out;
}

type Target = {
  el: Element;
  isSvg: boolean;
  ox: number;
  oy: number;
  values: Record<string, number>;
};

/**
 * Compiles tracks against a root element and returns `render(progress)`.
 * Tracks on the same element + property are evaluated in time order, so
 * the value at any progress is deterministic (fully reversible).
 */
export function createAnimator(root: Element, tracks: Track[]) {
  const targets = new Map<Element, Target>();
  const channels: { target: Target; prop: string; segments: Segment[] }[] = [];
  const index = new Map<string, { target: Target; prop: string; segments: Segment[] }>();

  for (const tr of tracks) {
    const els = Array.from(root.querySelectorAll(tr.sel));
    for (const el of els) {
      let target = targets.get(el);
      if (!target) {
        const o = (el.getAttribute("data-o") || "0 0").split(/[\s,]+/).map(Number);
        target = { el, isSvg: el instanceof SVGElement, ox: o[0] || 0, oy: o[1] || 0, values: {} };
        targets.set(el, target);
      }
      for (const [prop, range] of Object.entries(tr.props)) {
        if (!range) continue;
        let ch = index.get(`${elId(el)}|${prop}`);
        if (!ch) {
          ch = { target, prop, segments: [] };
          channels.push(ch);
          index.set(`${elId(el)}|${prop}`, ch);
        }
        ch.segments.push({
          at: tr.at,
          to: Math.max(tr.to, tr.at + 0.0001),
          from: range[0],
          end: range[1],
          ease: EASES[tr.ease || "inOut"],
        });
      }
    }
  }
  for (const ch of channels) ch.segments.sort((a, b) => a.at - b.at);

  let last = -1;
  function render(progress: number) {
    const u = Math.min(100, Math.max(0, progress * 100));
    if (Math.abs(u - last) < 0.0005) return;
    last = u;

    for (const ch of channels) {
      const segs = ch.segments;
      let v = segs[0].from;
      for (let i = 0; i < segs.length; i++) {
        const sg = segs[i];
        if (u < sg.at) break;
        const t = Math.min(1, (u - sg.at) / (sg.to - sg.at));
        v = sg.from + (sg.end - sg.from) * sg.ease(t);
      }
      ch.target.values[ch.prop] = v;
    }

    targets.forEach((t) => apply(t));
  }

  return { render };
}

let idCounter = 0;
const ids = new WeakMap<Element, number>();
function elId(el: Element) {
  let id = ids.get(el);
  if (id === undefined) {
    id = ++idCounter;
    ids.set(el, id);
  }
  return id;
}

function val(t: Target, k: string) {
  const v = t.values[k];
  return v === undefined ? DEFAULTS[k] : v;
}

function apply(t: Target) {
  const el = t.el as HTMLElement | SVGElement;
  const has = (k: string) => t.values[k] !== undefined;

  for (const k of Object.keys(t.values)) {
    if (k.startsWith("attr:")) el.setAttribute(k.slice(5), String(+t.values[k].toFixed(2)));
  }

  if (has("x") || has("y") || has("r") || has("s") || has("sx") || has("sy")) {
    const x = val(t, "x");
    const y = val(t, "y");
    const r = val(t, "r");
    const s = val(t, "s");
    const sx = val(t, "sx") * s;
    const sy = val(t, "sy") * s;
    if (t.isSvg) {
      const { ox, oy } = t;
      el.setAttribute(
        "transform",
        `translate(${f(x)} ${f(y)}) rotate(${f(r)} ${ox} ${oy}) translate(${ox} ${oy}) scale(${f(sx, 4)} ${f(sy, 4)}) translate(${-ox} ${-oy})`,
      );
    } else {
      (el as HTMLElement).style.transform = `translate3d(${f(x)}px, ${f(y)}px, 0) rotate(${f(r)}deg) scale(${f(sx, 4)}, ${f(sy, 4)})`;
    }
  }

  if (has("opacity")) {
    const o = Math.max(0, Math.min(1, val(t, "opacity")));
    el.style.opacity = String(+o.toFixed(3));
    el.style.visibility = o < 0.01 ? "hidden" : "visible";
  }
}

function f(n: number, d = 2) {
  return +n.toFixed(d);
}

/** Scene ranges (timeline units) – used for nav theme + progress dots. */
export const SCENES = [
  { id: "before", label: "The Before", from: 0, to: 17, theme: "light" },
  { id: "above", label: "A Cut Above", from: 17, to: 38, theme: "dark" },
  { id: "details", label: "The Finer Details", from: 38, to: 64, theme: "dark" },
  { id: "behind", label: "Leave the Old Behind", from: 64, to: 83, theme: "dark" },
  { id: "reveal", label: "The Reveal", from: 83, to: 100.01, theme: "light" },
] as const;

export function sceneAt(progress: number) {
  const u = progress * 100;
  return SCENES.findIndex((s) => u >= s.from && u < s.to);
}

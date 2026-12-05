import type { Track } from "@/lib/animations";
import { PersonFront } from "./BeforeScene";
import { ChairSide, CustomerSide, ShopBackground } from "./BarberShopScene";
import { BACK_CURLS, Barber, CustomerBack, HairParticles, PARTICLES } from "./HaircutScene";
import { Portal, PortalLip } from "./PortalScene";
import { RevealPerson } from "./TransformationScene";

/** The single SVG stage shared by all five scenes (one continuous timeline). */
export function CinematicStage({
  viewBox = "0 0 1600 900",
  align = "xMidYMid meet",
  uid = "",
}: {
  viewBox?: string;
  align?: string;
  /** suffix for clip-path ids when several stages share a page */
  uid?: string;
}) {
  return (
    <svg
      className="cx-svg absolute inset-0 h-full w-full"
      viewBox={viewBox}
      preserveAspectRatio={align}
      style={{ overflow: "visible" }}
      role="img"
      aria-label="Illustrated story: a customer with overgrown hair drops into The Cut District, gets a precision fade, sinks through the floor and returns sharp in a black suit."
    >
      <Defs uid={uid} />

      {/* studio (scenes 1 + 5) */}
      <g className="cx-studio">
        <rect x="-1200" y="-2600" width="4000" height="5000" fill="url(#studio)" />
        <ellipse cx="1085" cy="830" rx="420" ry="40" fill="#E6D9C3" opacity="0.6" />
      </g>

      {/* barbershop (scenes 2–4) */}
      <g className="cx-shop">
        <g className="cx-cam" data-o="1050 380">
          <ShopBackground />
          <Portal />
          <g className="cx-side" data-o="1030 620">
            <ChairSide />
            <g className="cx-cust-side">
              <CustomerSide />
            </g>
          </g>
          <g clipPath={`url(#sinkClip${uid})`}>
            <g className="cx-back-sink">
              <g className="cx-back" data-o="1030 620">
                <CustomerBack uid={uid} />
              </g>
            </g>
          </g>
          <PortalLip />
          <g className="cx-barber">
            <Barber />
          </g>
          <HairParticles />
        </g>
      </g>
      <rect className="cx-shop" x="-1200" y="-2600" width="4000" height="5000" fill="url(#vignette)" pointerEvents="none" />

      {/* scene 1 customer */}
      <g className="cx-p1" data-o="1085 820">
        <g transform="translate(905 40) scale(0.9)">
          <PersonFront id="p1" variant="before" />
        </g>
      </g>

      {/* scene 5 customer */}
      <RevealPerson />

      <rect className="cx-black" x="-1200" y="-2600" width="4000" height="5000" fill="#080808" />
    </svg>
  );
}

function Defs({ uid }: { uid: string }) {
  return (
    <defs>
      <radialGradient id="studio" cx="0.62" cy="0.42" r="0.75">
        <stop offset="0" stopColor="#FFFCF6" />
        <stop offset="0.6" stopColor="#F7EFE2" />
        <stop offset="1" stopColor="#E9DCC6" />
      </radialGradient>
      <linearGradient id="walnut" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1A100A" />
        <stop offset="0.55" stopColor="#3A2519" />
        <stop offset="1" stopColor="#24160F" />
      </linearGradient>
      <radialGradient id="glow">
        <stop offset="0" stopColor="#FFC873" stopOpacity="0.55" />
        <stop offset="0.35" stopColor="#E89B3C" stopOpacity="0.18" />
        <stop offset="1" stopColor="#E89B3C" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="bulb" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#FFB650" stopOpacity="0.5" />
        <stop offset="0.5" stopColor="#FFF4D8" stopOpacity="0" />
        <stop offset="1" stopColor="#FFB650" stopOpacity="0.5" />
      </linearGradient>
      <linearGradient id="mirror" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3B2B21" />
        <stop offset="0.45" stopColor="#1C1511" />
        <stop offset="0.7" stopColor="#2E231C" />
        <stop offset="1" stopColor="#140F0C" />
      </linearGradient>
      <linearGradient id="marble" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2B2B2B" />
        <stop offset="0.5" stopColor="#4A4744" />
        <stop offset="1" stopColor="#2B2B2B" />
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2A190F" />
        <stop offset="0.25" stopColor="#4A2E1C" />
        <stop offset="1" stopColor="#24150C" />
      </linearGradient>
      <radialGradient id="floorSheen" cx="0.5" cy="0.05" r="0.5">
        <stop offset="0" stopColor="#FFB650" stopOpacity="0.18" />
        <stop offset="1" stopColor="#FFB650" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="chromeH" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#6C7178" />
        <stop offset="0.35" stopColor="#E6E9ED" />
        <stop offset="0.6" stopColor="#9EA3AA" />
        <stop offset="1" stopColor="#5D6168" />
      </linearGradient>
      <linearGradient id="chromeV" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#D9DDE2" />
        <stop offset="1" stopColor="#6C7178" />
      </linearGradient>
      <linearGradient id="leather" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8A3129" />
        <stop offset="0.5" stopColor="#5E1D1A" />
        <stop offset="1" stopColor="#3E1110" />
      </linearGradient>
      <linearGradient id="fadeSide" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#22160F" stopOpacity="0.95" />
        <stop offset="1" stopColor="#22160F" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="fadeBack" gradientUnits="userSpaceOnUse" x1="0" y1="282" x2="0" y2="350">
        <stop offset="0" stopColor="#22160F" stopOpacity="1" />
        <stop offset="0.3" stopColor="#22160F" stopOpacity="0.85" />
        <stop offset="1" stopColor="#22160F" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="portal">
        <stop offset="0" stopColor="#000" />
        <stop offset="0.75" stopColor="#050302" />
        <stop offset="1" stopColor="#1C120B" />
      </radialGradient>
      <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.65">
        <stop offset="0.55" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.6" />
      </radialGradient>
      <filter id="soft" x="-20%" y="-50%" width="140%" height="200%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
      <clipPath id={`headClip${uid}`}>
        <ellipse cx="1030" cy="294" rx="50" ry="60" />
      </clipPath>
      <clipPath id={`fadeReveal${uid}`}>
        <rect className="cx-fadeclip" x="960" y="362" width="140" height="220" />
      </clipPath>
      <clipPath id={`sinkClip${uid}`}>
        <rect x="-1200" y="-800" width="4000" height="1630" />
        <ellipse cx="1030" cy="830" rx="238" ry="57" />
      </clipPath>
    </defs>
  );
}

/** The whole story as one continuous timeline (units 0–100). */
export function buildTracks(): Track[] {
  const t: Track[] = [
    // ── Scene 01 · The Before ─────────────────────────────
    { sel: ".cx-scroll-hint", at: 0, to: 3, props: { opacity: [1, 0] } },
    { sel: ".cx-t1", at: 8, to: 12, props: { opacity: [1, 0], y: [0, -50] }, ease: "in" },
    { sel: ".cx-p1-armL", at: 4, to: 9, props: { r: [6, 140] }, ease: "backOut" },
    { sel: ".cx-p1-armR", at: 4, to: 9, props: { r: [-6, -140] }, ease: "backOut" },
    { sel: ".cx-p1-foreL", at: 4, to: 9, props: { r: [0, 40] }, ease: "out" },
    { sel: ".cx-p1-foreR", at: 4, to: 9, props: { r: [0, -40] }, ease: "out" },
    { sel: ".cx-p1-smile", at: 4, to: 5, props: { opacity: [1, 0] } },
    { sel: ".cx-p1-gasp", at: 4, to: 5, props: { opacity: [0, 1] } },
    { sel: ".cx-p1-brows", at: 4, to: 6, props: { y: [0, -7] } },
    { sel: ".cx-p1", at: 8, to: 11, props: { y: [0, -46] }, ease: "out" },
    { sel: ".cx-p1", at: 11, to: 17, props: { y: [-46, 1150] }, ease: "in" },
    { sel: ".cx-p1", at: 11, to: 17, props: { r: [0, -5] }, ease: "in" },

    // ── transition into the shop ─────────────────────────
    { sel: ".cx-studio", at: 15, to: 20, props: { opacity: [1, 0] } },
    { sel: ".cx-shop", at: 14, to: 19, props: { opacity: [0, 1] } },
    { sel: ".cx-cam", at: 14, to: 25, props: { s: [1.22, 1] }, ease: "out" },

    // ── Scene 02 · A Cut Above ───────────────────────────
    { sel: ".cx-cust-side", at: 17.9, to: 18, props: { opacity: [0, 1] } },
    { sel: ".cx-cust-side", at: 18, to: 25, props: { y: [-950, 0] }, ease: "bounceOut" },
    { sel: ".cx-barber", at: 22, to: 27, props: { x: [260, 0], opacity: [0, 1] }, ease: "out" },
    { sel: ".cx-t2", at: 24, to: 28, props: { opacity: [0, 1], y: [50, 0] }, ease: "out" },
    { sel: ".cx-t2", at: 34, to: 37, props: { opacity: [1, 0], y: [0, -50] }, ease: "in" },
    // chair rotation + camera pan (parallax)
    { sel: ".cx-far", at: 27, to: 38, props: { x: [0, -90] } },
    { sel: ".cx-side", at: 31, to: 34, props: { sx: [1, 0] }, ease: "in" },
    { sel: ".cx-back", at: 34, to: 37, props: { sx: [0, 1] }, ease: "out" },

    // ── Scene 03 · The Finer Details ─────────────────────
    { sel: ".cx-t3", at: 40, to: 44, props: { opacity: [0, 1], y: [50, 0] }, ease: "out" },
    { sel: ".cx-t3", at: 59, to: 62, props: { opacity: [1, 0], y: [0, -50] }, ease: "in" },
    { sel: ".cx-cam", at: 39, to: 45, props: { s: [1, 1.32] } },
    { sel: ".cx-cam", at: 57, to: 63, props: { s: [1.32, 1] } },
    { sel: ".cx-far", at: 39, to: 63, props: { x: [-90, -140] }, ease: "linear" },
    { sel: ".cx-barber-arm", at: 39, to: 43, props: { r: [-105, -14] }, ease: "out" },
    { sel: ".cx-fadeclip", at: 44, to: 57, props: { "attr:y": [362, 226] }, ease: "linear" },
  ];

  // clipper strokes (neckline → crown, repeated)
  const strokes = 5;
  const span = 13 / strokes;
  for (let i = 0; i < strokes; i++) {
    const a = 44 + i * span;
    t.push({ sel: ".cx-barber-arm", at: a, to: a + span / 2, props: { r: [-14, 16] } });
    t.push({ sel: ".cx-barber-arm", at: a + span / 2, to: a + span, props: { r: [16, -14] } });
  }

  // curls fall away in step with the climbing fade
  BACK_CURLS.forEach((c, i) => {
    const s = Math.max(44, 44 + ((362 - (c.cy + c.r * 0.4)) / 136) * 13);
    t.push({ sel: `.cx-bc-${i}`, at: s, to: s + 1.4, props: { s: [1, 0], y: [0, 26] }, ease: "in" });
  });

  // falling hair particles
  PARTICLES.forEach((p, i) => {
    const s = 44 + (i / PARTICLES.length) * 12.5;
    t.push({ sel: `.cx-pt-${i}`, at: s, to: s + 0.25, props: { opacity: [0, 1] } });
    t.push({ sel: `.cx-pt-${i}`, at: s, to: s + 3.4, props: { y: [0, 815 - p.y], x: [0, p.drift], r: [0, p.rot * 3] }, ease: "in" });
    t.push({ sel: `.cx-pt-${i}`, at: s + 3.1, to: s + 3.4, props: { opacity: [1, 0] } });
  });

  t.push(
    // ── Scene 04 · Leave the Old Behind ──────────────────
    { sel: ".cx-barber-arm", at: 58, to: 61, props: { r: [-14, -105] }, ease: "inOut" },
    { sel: ".cx-t4", at: 64, to: 68, props: { opacity: [0, 1], y: [50, 0] }, ease: "out" },
    { sel: ".cx-t4", at: 77, to: 80, props: { opacity: [1, 0], y: [0, -50] }, ease: "in" },
    { sel: ".cx-portal", at: 66, to: 71, props: { s: [0, 1] }, ease: "backOut" },
    { sel: ".cx-portal-lip", at: 66, to: 71, props: { s: [0, 1] }, ease: "backOut" },
    { sel: ".cx-back-sink", at: 71, to: 79, props: { y: [0, 760] }, ease: "in" },
    { sel: ".cx-barber-head", at: 72, to: 76, props: { r: [0, 14] }, ease: "out" },
    { sel: ".cx-black", at: 77, to: 82, props: { opacity: [0, 1] } },
    { sel: ".cx-shop", at: 82, to: 82.5, props: { opacity: [1, 0] } },
    { sel: ".cx-studio", at: 82, to: 82.5, props: { opacity: [0, 1] } },
    { sel: ".cx-black", at: 84, to: 88, props: { opacity: [1, 0] } },

    // ── Scene 05 · The Reveal ────────────────────────────
    { sel: ".cx-p5", at: 84, to: 86, props: { opacity: [0, 1] } },
    { sel: ".cx-p5", at: 84, to: 90, props: { y: [140, 0], s: [0.94, 1] }, ease: "out" },
    { sel: ".cx-t5", at: 88, to: 92, props: { opacity: [0, 1], y: [50, 0] }, ease: "out" },
    { sel: ".cx-p5-armL", at: 0, to: 1, props: { r: [6, 6] } },
    { sel: ".cx-p5-armR", at: 91, to: 94.5, props: { r: [-6, -152] }, ease: "inOut" },
    { sel: ".cx-p5-foreR", at: 91, to: 94.5, props: { r: [0, -128] }, ease: "inOut" },
    { sel: ".cx-p5-armR", at: 95, to: 98.5, props: { r: [-152, -4] }, ease: "inOut" },
    { sel: ".cx-p5-foreR", at: 95, to: 98.5, props: { r: [-128, 0] }, ease: "inOut" },
    { sel: ".cx-lockup", at: 94, to: 99, props: { opacity: [0, 1], y: [24, 0] }, ease: "out" },
  );
  return t;
}

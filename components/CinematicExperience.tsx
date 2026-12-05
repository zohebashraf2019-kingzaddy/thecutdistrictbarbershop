"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createAnimator, sceneAt, SCENES } from "@/lib/animations";
import { BEFORE_COPY } from "./BeforeScene";
import { ABOVE_COPY } from "./BarberShopScene";
import { DETAILS_COPY } from "./HaircutScene";
import { BEHIND_COPY } from "./PortalScene";
import { REVEAL_COPY } from "./TransformationScene";
import { buildTracks, CinematicStage } from "./CinematicStage";
import { SCROLL_SEQUENCE } from "@/lib/business-config";
import { ScrollSequence } from "./ScrollSequence";

/**
 * The pinned, scroll-controlled five-scene story.
 * A sticky 100vh stage inside a tall section; scroll progress drives one
 * continuous timeline (forward plays, backward reverses).
 */
export default function CinematicExperience() {
  const rootRef = useRef<HTMLElement>(null);
  const [scene, setScene] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [portrait, setPortrait] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    const onResize = () => setPortrait(window.innerWidth / window.innerHeight < 0.95);
    onResize();
    window.addEventListener("resize", onResize);
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (reduced) {
      document.documentElement.dataset.nav = "dark";
      return;
    }
    const root = rootRef.current;
    if (!root) return;
    const animator = createAnimator(root, buildTracks());
    let raf = 0;
    let lastScene = -1;

    const tick = () => {
      const rect = root.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      animator.render(p);
      const s = sceneAt(p);
      if (s !== lastScene) {
        lastScene = s;
        setScene(s);
      }
      // nav theme: follows the scene while the story is on screen
      const onStory = rect.bottom > 80;
      document.documentElement.dataset.nav = onStory ? SCENES[Math.max(0, s)].theme : "dark";
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, portrait]);

  if (reduced) return <ReducedStory />;

  const viewBox = portrait ? "680 20 840 880" : "0 0 1600 900";
  const align = portrait ? "xMidYMax meet" : "xMidYMid meet";

  return (
    <section ref={rootRef} id="home" className="relative h-[720vh] md:h-[800vh]" aria-label="The Cut District transformation story">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#F7EFE2]">
        {SCROLL_SEQUENCE.enabled ? (
          <ScrollSequence rootRef={rootRef} />
        ) : (
          <CinematicStage key={viewBox} viewBox={viewBox} align={align} />
        )}

        {/* scene copy */}
        <div className="pointer-events-none absolute inset-0">
          <SceneText cls="cx-t1" tone="dark" copy={BEFORE_COPY} first>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="btn-gold">
                Book Your Transformation
              </Link>
              <a href="#experience" className="btn-outline-dark">
                Explore the Experience
              </a>
            </div>
          </SceneText>
          <SceneText cls="cx-t2" tone="light" copy={ABOVE_COPY} hidden />
          <SceneText cls="cx-t3" tone="light" copy={DETAILS_COPY} hidden />
          <SceneText cls="cx-t4" tone="light" copy={BEHIND_COPY} hidden />
          <SceneText cls="cx-t5" tone="dark" copy={REVEAL_COPY} hidden>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="btn-gold">
                Book Your Appointment
              </Link>
              <a href="#barbers" className="btn-outline-dark">
                Meet Your Barbers
              </a>
            </div>
            <div className="cx-lockup mt-8 hidden items-center gap-4 md:flex" style={{ opacity: 0 }}>
              <Image src="/branding/logo-badge-512.png" alt="The Cut District Barbershop logo" width={72} height={72} className="h-16 w-16" />
              <div>
                <p className="font-display text-lg uppercase leading-none tracking-wide text-ink">The Cut District Barbershop</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-deep">Cuts. Culture. Elevated.</p>
              </div>
            </div>
          </SceneText>
        </div>

        {/* scroll hint */}
        <div className="cx-scroll-hint pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-ink/60">
          <span>Scroll to begin</span>
          <span className="scroll-line" />
        </div>

        {/* scene progress */}
        <ol className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex" aria-hidden="true">
          {SCENES.map((s, i) => (
            <li key={s.id} className="flex items-center justify-end gap-2">
              <span
                className={`text-[10px] uppercase tracking-[0.2em] transition-opacity duration-300 ${
                  i === scene ? "opacity-100" : "opacity-0"
                } ${s.theme === "light" ? "text-ink/70" : "text-cream/70"}`}
              >
                {String(i + 1).padStart(2, "0")} · {s.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${i === scene ? "w-8 bg-gold" : "w-4"} ${
                  i !== scene ? (SCENES[Math.max(0, scene)].theme === "light" ? "bg-ink/25" : "bg-cream/25") : ""
                }`}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

type Copy = { eyebrow: string; title: string[]; body: string };

function SceneText({
  cls,
  tone,
  copy,
  hidden,
  first,
  children,
}: {
  cls: string;
  tone: "dark" | "light";
  copy: Copy;
  hidden?: boolean;
  first?: boolean;
  children?: React.ReactNode;
}) {
  const ink = tone === "dark" ? "text-ink" : "text-cream";
  const sub = tone === "dark" ? "text-ink/70" : "text-cream/75";
  const Heading = first ? "h1" : "h2";
  return (
    <div
      className={`${cls} pointer-events-auto absolute left-0 right-0 top-[11svh] px-6 md:top-1/2 md:max-w-[46vw] md:-translate-y-1/2 md:px-0 md:pl-[7vw]`}
      style={hidden ? { opacity: 0, visibility: "hidden" } : undefined}
    >
      <p className={`mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.35em] ${tone === "dark" ? "text-gold-deep" : "text-gold"}`}>
        <span className="h-px w-8 bg-current" />
        {copy.eyebrow}
      </p>
      <Heading className={`font-display uppercase leading-[0.9] ${ink} text-[clamp(2.7rem,6.3vw,6.4rem)]`}>
        {copy.title[0]}
        <br />
        <span className="font-serif normal-case italic tracking-tight text-[0.92em] font-normal">{copy.title[1]}</span>
      </Heading>
      <p className={`mt-5 max-w-md text-base leading-relaxed md:text-lg ${sub}`}>{copy.body}</p>
      {children}
    </div>
  );
}

/** prefers-reduced-motion: the same five scenes as still frames, no pinning. */
function ReducedStory() {
  const ref = useRef<HTMLElement>(null);
  const frames = [
    { p: 0.0, copy: BEFORE_COPY, tone: "dark" as const },
    { p: 0.3, copy: ABOVE_COPY, tone: "light" as const },
    { p: 0.52, copy: DETAILS_COPY, tone: "light" as const },
    { p: 0.72, copy: BEHIND_COPY, tone: "light" as const },
    { p: 1.0, copy: REVEAL_COPY, tone: "dark" as const },
  ];
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>("[data-frame]").forEach((el) => {
      createAnimator(el, buildTracks()).render(Number(el.dataset.frame));
    });
  }, []);
  return (
    <section ref={ref} id="home" aria-label="The Cut District transformation story">
      {frames.map((f, i) => (
        <div key={i} data-frame={f.p} className="relative h-[100svh] overflow-hidden bg-[#F7EFE2]">
          <CinematicStage uid={`f${i}`} />
          <div className="absolute inset-x-0 top-[12svh] px-6 md:top-1/2 md:max-w-[46vw] md:-translate-y-1/2 md:pl-[7vw]">
            <h2 className={`font-display text-[clamp(2.6rem,7vw,6.4rem)] uppercase leading-[0.9] ${f.tone === "dark" ? "text-ink" : "text-cream"}`}>
              {f.copy.title[0]} <span className="font-serif normal-case italic">{f.copy.title[1]}</span>
            </h2>
            <p className={`mt-4 max-w-md ${f.tone === "dark" ? "text-ink/70" : "text-cream/75"}`}>{f.copy.body}</p>
            {i === 4 && (
              <Link href="/booking" className="btn-gold mt-6 inline-flex">
                Book Your Appointment
              </Link>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}

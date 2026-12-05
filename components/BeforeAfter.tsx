"use client";

import { useRef, useState } from "react";
import { PersonFront } from "./BeforeScene";

/**
 * Before/after comparison slider. Uses the illustrated customer until real
 * client photo pairs exist – swap the two layers for <Image> pairs then.
 */
export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);

  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  const Layer = ({ variant, bg }: { variant: "before" | "after"; bg: string }) => (
    <svg viewBox="60 0 280 350" className="absolute inset-0 h-full w-full" style={{ background: bg }} aria-hidden="true">
      <defs>
        <linearGradient id={`fadeSide`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22160F" stopOpacity="0.95" />
          <stop offset="1" stopColor="#22160F" stopOpacity="0" />
        </linearGradient>
      </defs>
      <PersonFront id={`ba-${variant}`} variant={variant} />
    </svg>
  );

  return (
    <div
      ref={box}
      className="relative aspect-[4/5] w-full cursor-ew-resize touch-none select-none overflow-hidden border border-gold/30"
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => e.buttons === 1 && move(e.clientX)}
    >
      <Layer variant="after" bg="#F7EFE2" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Layer variant="before" bg="#EFE4D2" />
      </div>
      <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-cream">Before</span>
      <span className="absolute right-4 top-4 bg-gold px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-ink">After</span>
      <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.25em] text-ink/50">Illustration</span>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-gold" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-ink text-gold">
          ⟷
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="sr-only"
        aria-label="Before and after comparison"
      />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { SCROLL_SEQUENCE } from "@/lib/business-config";

/**
 * Canvas image-sequence player (optional alternative to the SVG stage).
 * Frames load progressively; the closest loaded frame is drawn, so the
 * canvas never shows a broken image.
 */
export function ScrollSequence({ rootRef }: { rootRef: React.RefObject<HTMLElement | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = rootRef.current;
    if (!canvas || !root) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const n = SCROLL_SEQUENCE.frameCount;
    const frames: (HTMLImageElement | null)[] = new Array(n).fill(null);
    // load key frames first (every 8th), then fill in
    const order = [...Array(n).keys()].sort((a, b) => (a % 8 === 0 ? 0 : 1) - (b % 8 === 0 ? 0 : 1));
    let cancelled = false;
    (async () => {
      for (const i of order) {
        if (cancelled) return;
        const img = new Image();
        img.decoding = "async";
        img.src = SCROLL_SEQUENCE.frame(i);
        try {
          await img.decode();
          frames[i] = img;
        } catch {
          /* missing frame – skipped, nearest loaded frame is used */
        }
      }
    })();

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const draw = () => {
      const rect = root.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      const target = Math.round(p * (n - 1));
      let img: HTMLImageElement | null = null;
      for (let d = 0; d < n && !img; d++) img = frames[target - d] || frames[target + d] || null;
      if (img) {
        const s = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
        const w = img.naturalWidth * s;
        const h = img.naturalHeight * s;
        ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [rootRef]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

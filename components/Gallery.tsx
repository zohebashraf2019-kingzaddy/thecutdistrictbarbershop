"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { BUSINESS, GALLERY } from "@/lib/business-config";
import { InstagramIcon } from "./Icons";
import BeforeAfter from "./BeforeAfter";
import Reveal from "./Reveal";

const FILTERS = ["All", "Fades", "Designs", "Beard", "Classic"] as const;

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = GALLERY.filter((g) => filter === "All" || g.category === filter);

  const go = useCallback((d: number) => setOpen((i) => (i === null ? null : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  return (
    <Reveal as="section" id="gallery" className="relative bg-charcoal py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow" data-reveal>
              <span className="h-px w-8 bg-gold" /> Gallery
            </p>
            <h2 className="section-title mt-6" data-reveal>
              The District <span className="font-serif normal-case italic text-gold">standard.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" data-reveal role="tablist" aria-label="Filter gallery">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  filter === f ? "border-gold bg-gold text-ink" : "border-cream/20 text-cream/70 hover:border-gold hover:text-gold"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* masonry */}
        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {items.map((g, i) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full break-inside-avoid overflow-hidden bg-ink text-left"
              aria-label={`Open image: ${g.alt}`}
            >
              <Image
                src={g.src}
                alt={g.alt}
                width={g.w}
                height={g.h}
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="h-auto w-full transition duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-4 left-4 right-4 flex translate-y-3 items-center justify-between text-[11px] uppercase tracking-[0.2em] text-cream opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {g.category}
                <Expand className="h-4 w-4 text-gold" />
              </span>
            </button>
          ))}
        </div>

        {/* before / after */}
        <div className="mt-20 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div data-reveal>
            <p className="eyebrow">
              <span className="h-px w-8 bg-gold" /> Before &amp; after
            </p>
            <h3 className="mt-5 font-display text-4xl uppercase leading-none text-cream md:text-5xl">
              Drag to see <span className="font-serif normal-case italic text-gold">the difference.</span>
            </h3>
            <p className="mt-5 max-w-md leading-relaxed text-cream/60">
              Real client before-and-afters arrive once the chairs are filled. Until then, meet our illustrated regular — same guy, sharper.
            </p>
            <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline-light mt-8">
              <InstagramIcon className="h-4 w-4" /> See more on Instagram
            </a>
          </div>
          <div data-reveal>
            <BeforeAfter />
          </div>
        </div>
      </div>

      {open !== null && items[open] && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur" role="dialog" aria-modal="true" aria-label="Image preview" onClick={() => setOpen(null)}>
          <Image
            src={items[open].src}
            alt={items[open].alt}
            width={items[open].w}
            height={items[open].h}
            className="max-h-[86svh] w-auto object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 left-1/2 w-[90%] -translate-x-1/2 text-center text-sm text-cream/70">{items[open].alt}</p>
          <button type="button" className="absolute right-5 top-5 p-2 text-cream hover:text-gold" onClick={() => setOpen(null)} aria-label="Close">
            <X className="h-7 w-7" />
          </button>
          <button
            type="button"
            className="absolute left-3 top-1/2 -translate-y-1/2 p-3 text-cream hover:text-gold"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous image"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-3 text-cream hover:text-gold"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next image"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
        </div>
      )}
    </Reveal>
  );
}

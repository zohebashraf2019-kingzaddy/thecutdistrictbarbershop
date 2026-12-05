import Image from "next/image";
import Reveal from "./Reveal";

const HIGHLIGHTS = [
  { n: "01", t: "Precision craftsmanship", d: "Every blend, line and part done with intent — no rushing, no shortcuts." },
  { n: "02", t: "Personalized grooming", d: "A real consultation first. Your head shape, your lifestyle, your look." },
  { n: "03", t: "Professional barbers", d: "Talented, driven barbers who take pride in their craft." },
  { n: "04", t: "Premium atmosphere", d: "Walnut, leather, brass and warm light. A shop built to feel elevated." },
  { n: "05", t: "Attention to detail", d: "Hot towels, clean necklines, sharp edges. The finish is the standard." },
  { n: "06", t: "Modern & classic styles", d: "Skin fades and designs to timeless scissor cuts and hot towel shaves." },
];

export default function Experience() {
  return (
    <Reveal as="section" id="experience" className="grain relative overflow-hidden bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-end gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow" data-reveal>
              <span className="h-px w-8 bg-gold" /> The Experience
            </p>
            <h2 className="section-title mt-6" data-reveal>
              Not just a barbershop.
              <br />
              <span className="font-serif normal-case italic text-gold">A district of its own.</span>
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-cream/70" data-reveal>
            The Cut District is where craftsmanship, confidence and culture come together. From precision fades to timeless classic cuts,
            every appointment is designed to leave you looking sharp and feeling elevated.
          </p>
        </div>

        {/* editorial photography */}
        <div className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-12">
          <figure className="relative overflow-hidden md:col-span-7 md:row-span-2" data-reveal>
            <div className="relative aspect-[4/3.4] overflow-hidden">
              <Image
                data-parallax
                src="/images/gallery/fade-in-progress.webp"
                alt="Barber blending a skin fade with clippers"
                fill
                sizes="(min-width:768px) 58vw, 100vw"
                className="scale-110 object-cover"
              />
            </div>
            <figcaption className="absolute bottom-0 left-0 bg-ink/80 px-5 py-3 text-[11px] uppercase tracking-[0.3em] text-cream/80 backdrop-blur">
              The blend — <span className="font-serif normal-case italic tracking-normal text-gold">precision, by hand</span>
            </figcaption>
          </figure>
          <figure className="relative overflow-hidden md:col-span-5" data-reveal>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src="/images/gallery/beard-line-up.webp" alt="Sculpted beard with a crisp cheek line" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
            </div>
          </figure>
          <div className="flex flex-col justify-between border border-gold/25 p-8 md:col-span-5" data-reveal>
            <p className="font-serif text-2xl italic leading-snug text-cream md:text-3xl">
              Built by two Reno born-and-raised entrepreneurs for the Biggest Little City in the World.
            </p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-gold">Reno, Nevada · Opening 2027</p>
          </div>
        </div>

        {/* highlights */}
        <div className="mt-24 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <div key={h.n} data-reveal>
              <div className="flex items-center gap-4">
                <span className="font-display text-sm text-gold">{h.n}</span>
                <span className="h-px flex-1 bg-gold/40" data-line />
              </div>
              <h3 className="mt-5 font-condensed text-2xl uppercase tracking-wide text-cream">{h.t}</h3>
              <p className="mt-3 leading-relaxed text-cream/60">{h.d}</p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

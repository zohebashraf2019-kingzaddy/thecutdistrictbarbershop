import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock, Scissors } from "lucide-react";
import { formatPrice, SERVICES } from "@/lib/business-config";
import Reveal from "./Reveal";

export default function Services({ standalone = false }: { standalone?: boolean }) {
  return (
    <Reveal as="section" id="services" className={`relative bg-charcoal ${standalone ? "pb-28 pt-36" : "py-28 md:py-36"}`}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow" data-reveal>
              <span className="h-px w-8 bg-gold" /> Services
            </p>
            <h2 className="section-title mt-6" data-reveal>
              Your style. <span className="font-serif normal-case italic text-gold">Our craft.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream/55" data-reveal>
            Final pricing will be announced before opening day. Durations are estimates and may vary by hair type and style.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px bg-cream/10 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.filter((s) => s.available).map((s, i) => (
            <article key={s.id} className="group relative flex flex-col bg-charcoal" data-reveal>
              <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                {s.image ? (
                  <Image
                    src={s.image}
                    alt={`${s.name} at The Cut District`}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#382419,#080808_70%)]">
                    <Scissors className="h-14 w-14 text-gold/60 transition duration-700 group-hover:rotate-12 group-hover:text-gold" strokeWidth={1} />
                  </div>
                )}
                <span className="absolute left-4 top-4 bg-ink/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.25em] text-gold">
                  {String(i + 1).padStart(2, "0")} · {s.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-condensed text-2xl uppercase tracking-wide text-cream">{s.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-cream/60">{s.description}</p>
                <div className="mt-6 flex items-center justify-between border-t border-cream/10 pt-5 text-sm">
                  <span className="flex items-center gap-2 text-cream/60">
                    <Clock className="h-4 w-4 text-gold" /> ~{s.duration} min <span className="text-cream/35">est.</span>
                  </span>
                  <span className={s.price === null ? "text-xs uppercase tracking-[0.15em] text-cream/45" : "font-display text-xl text-gold"}>
                    {formatPrice(s.price)}
                  </span>
                </div>
                <Link
                  href={`/booking?service=${s.id}`}
                  className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:text-cream"
                >
                  Book this service <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
              <span className="pointer-events-none absolute inset-0 border border-gold/0 transition-colors duration-500 group-hover:border-gold/60" />
            </article>
          ))}
          <div className="relative flex flex-col justify-between overflow-hidden bg-walnut p-8 sm:col-span-2 md:p-12" data-reveal>
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(201,154,69,0.25),transparent_65%)]" />
            <div className="relative">
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Not sure what to book?</p>
              <h3 className="mt-4 font-display text-4xl uppercase leading-none text-cream md:text-5xl">
                Sit down. <span className="font-serif normal-case italic text-gold">We&apos;ll talk it through.</span>
              </h3>
              <p className="mt-5 max-w-md leading-relaxed text-cream/65">
                Start with a Signature Haircut and your barber will build the look with you — fade height, length, beard and finish.
              </p>
            </div>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Link href="/booking?service=signature-haircut" className="btn-gold">
                Book a consultation cut <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

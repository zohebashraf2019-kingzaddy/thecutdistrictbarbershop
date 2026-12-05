import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BUSINESS, fullAddress } from "@/lib/business-config";

/** Static home hero – logo, headline, booking CTA and an editorial photo. */
export default function Hero() {
  return (
    <section id="home" className="grain relative overflow-hidden bg-ink pt-[72px]">
      <div className="mx-auto grid min-h-[calc(100svh-72px)] max-w-[1400px] grid-cols-1 items-center gap-12 px-6 py-16 md:px-10 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <div>
          <p className="eyebrow">
            <span className="h-px w-8 bg-gold" /> Coming to Reno · 2027
          </p>
          <h1 className="mt-6 font-display text-[clamp(3rem,7.4vw,7rem)] uppercase leading-[0.9] text-cream">
            A little off.
            <br />
            <span className="font-serif text-[0.92em] font-normal normal-case italic tracking-tight text-gold">A lot more you.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/70">
            Every great transformation starts somewhere. Find your confidence at The Cut District.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/booking" className="btn-gold">
              Book Your Appointment <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a href="#services" className="btn-outline-light">
              View Services
            </a>
          </div>
          <div className="gold-rule mt-12 max-w-md" />
          <p className="mt-5 flex items-center gap-2 text-sm text-cream/60">
            <MapPin className="h-4 w-4 text-gold" /> {fullAddress()} · {BUSINESS.openingLabel}
          </p>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-gold/25 sm:aspect-square lg:aspect-auto lg:h-[min(70svh,660px)]">
            <Image
              src="/images/gallery/fade-in-progress.webp"
              alt="Barber blending a low skin fade with clippers"
              fill
              priority
              sizes="(min-width:1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/90 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-6">
              <Image src="/branding/official-logo.png" alt="The Cut District Barbershop logo" width={612} height={517} className="h-auto w-32 md:w-40" />
              <p className="text-right text-[10px] font-semibold uppercase tracking-[0.35em] text-gold">{BUSINESS.slogan}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

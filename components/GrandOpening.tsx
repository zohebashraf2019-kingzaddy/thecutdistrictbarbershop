"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { BUSINESS } from "@/lib/business-config";
import { InstagramIcon } from "./Icons";
import LeadForm from "./LeadForm";
import Reveal from "./Reveal";

function useCountdown(iso: string | null) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (!iso) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [iso]);
  if (!iso || now === null) return null;
  const diff = Math.max(0, new Date(iso).getTime() - now);
  return {
    days: Math.floor(diff / 864e5),
    hours: Math.floor((diff / 36e5) % 24),
    minutes: Math.floor((diff / 6e4) % 60),
    seconds: Math.floor((diff / 1e3) % 60),
  };
}

export default function GrandOpening() {
  const cd = useCountdown(BUSINESS.openingDate);
  return (
    <Reveal as="section" id="opening" className="relative overflow-hidden bg-walnut py-28 md:py-36">
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[720px] w-[720px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,154,69,0.18),transparent_65%)]" />
      <div className="relative mx-auto grid grid-cols-1 max-w-[1400px] items-center gap-14 px-6 md:px-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="eyebrow" data-reveal>
            <span className="h-px w-8 bg-gold" /> Grand opening · {BUSINESS.status}
          </p>
          <h2 className="section-title mt-6" data-reveal>
            A new standard <span className="font-serif normal-case italic text-gold">is coming.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/70" data-reveal>
            The Cut District Barbershop is bringing a new level of craftsmanship, culture and confidence to the community.
          </p>

          <div className="mt-10" data-reveal>
            {cd ? (
              <div className="grid max-w-lg grid-cols-4 gap-px bg-gold/30" aria-label="Countdown to opening">
                {(
                  [
                    ["Days", cd.days],
                    ["Hours", cd.hours],
                    ["Min", cd.minutes],
                    ["Sec", cd.seconds],
                  ] as const
                ).map(([l, v]) => (
                  <div key={l} className="bg-walnut py-5 text-center">
                    <span className="block font-display text-4xl text-cream md:text-5xl">{String(v).padStart(2, "0")}</span>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gold">{l}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="font-display text-6xl uppercase text-cream md:text-7xl">
                2027<span className="ml-4 align-middle font-sans text-sm tracking-[0.3em] text-gold">Reno, NV</span>
              </p>
            )}
          </div>

          {BUSINESS.promotion && (
            <div className="mt-8 max-w-lg border border-gold/50 p-6" data-reveal>
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Opening offer</p>
              <p className="mt-2 font-condensed text-2xl uppercase text-cream">{BUSINESS.promotion.title}</p>
              <p className="mt-2 text-sm text-cream/65">{BUSINESS.promotion.details}</p>
            </div>
          )}
        </div>

        <div className="border border-cream/10 bg-ink/60 p-8 backdrop-blur md:p-10" data-reveal>
          <div className="flex items-center gap-4">
            <Image src="/branding/logo-badge-512.png" alt="" width={56} height={56} className="h-14 w-14" />
            <div>
              <p className="font-condensed text-xl uppercase tracking-wide text-cream">Early access list</p>
              <p className="text-sm text-cream/55">First to know the date. First in the chair.</p>
            </div>
          </div>
          <div className="mt-8">
            <LeadForm kind="opening" />
          </div>
          <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline-light mt-6 w-full">
            <InstagramIcon className="h-4 w-4" /> Follow on Instagram
          </a>
        </div>
      </div>
    </Reveal>
  );
}

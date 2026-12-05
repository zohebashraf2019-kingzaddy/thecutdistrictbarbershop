import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { BARBERS, BUSINESS, HIRING } from "@/lib/business-config";
import { InstagramIcon } from "./Icons";
import Reveal from "./Reveal";
import PromoVideo from "./PromoVideo";

export default function BarberProfiles() {
  return (
    <Reveal as="section" id="barbers" className="grain relative bg-ink py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="eyebrow" data-reveal>
          <span className="h-px w-8 bg-gold" /> Our Barbers
        </p>
        <h2 className="section-title mt-6" data-reveal>
          The artists <span className="font-serif normal-case italic text-gold">behind the chair.</span>
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
          {BARBERS.map((b) => (
            <article key={b.id} className="grid grid-cols-1 overflow-hidden border border-cream/10 bg-charcoal md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" data-reveal>
              <div className="relative min-h-[420px] bg-ink">
                {b.video ? (
                  <PromoVideo src={b.video.src} poster={b.video.poster} label={`${b.name} – cut in progress`} />
                ) : (
                  <div className="flex h-full items-center justify-center font-display text-8xl text-gold/30">
                    {b.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </div>
                )}
              </div>
              <div className="flex flex-col p-8 md:p-10">
                <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Barber · {b.availability}</p>
                <h3 className="mt-4 font-display text-5xl uppercase leading-none text-cream">{b.name}</h3>
                <p className="mt-3 font-serif text-2xl italic text-gold">{b.tagline}</p>

                <dl className="mt-8 space-y-4 text-sm">
                  <div className="flex justify-between gap-6 border-b border-cream/10 pb-3">
                    <dt className="text-cream/45">Specialties</dt>
                    <dd className="text-right text-cream/80">{b.specialties?.join(" · ") ?? "To be announced"}</dd>
                  </div>
                  <div className="flex justify-between gap-6 border-b border-cream/10 pb-3">
                    <dt className="text-cream/45">Experience</dt>
                    <dd className="text-right text-cream/80">{b.experience ?? "To be announced"}</dd>
                  </div>
                  <div className="flex justify-between gap-6 border-b border-cream/10 pb-3">
                    <dt className="text-cream/45">Instagram</dt>
                    <dd>
                      {b.instagram ? (
                        <a href={b.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-cream/80 hover:text-gold">
                          <InstagramIcon className="h-4 w-4" /> {b.handle}
                        </a>
                      ) : (
                        "—"
                      )}
                    </dd>
                  </div>
                </dl>
                {b.bio && <p className="mt-6 leading-relaxed text-cream/65">{b.bio}</p>}

                <div className="mt-auto flex flex-wrap gap-3 pt-10">
                  {b.bookingUrl && (
                    <a href={b.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
                      <CalendarDays className="h-4 w-4" /> Book with {b.name.split(" ")[0]}
                    </a>
                  )}
                  {b.instagram && (
                    <a href={b.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                      Portfolio <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}

          {HIRING.open && (
            <article className="relative flex flex-col justify-between border border-dashed border-gold/40 p-8 md:p-10" data-reveal>
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Now hiring</p>
                <h3 className="mt-4 font-display text-5xl uppercase leading-none text-cream">
                  {HIRING.title.split(" ").slice(0, 2).join(" ")}
                  <br />
                  <span className="font-serif normal-case italic text-gold">{HIRING.title.split(" ").slice(2).join(" ")}</span>
                </h3>
                <p className="mt-6 leading-relaxed text-cream/65">{HIRING.body}</p>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                  <InstagramIcon className="h-4 w-4" /> DM us on Instagram
                </a>
              </div>
            </article>
          )}
        </div>

        <p className="mt-10 text-sm text-cream/45" data-reveal>
          More of the team will be introduced before opening.{" "}
          <Link href="/booking" className="text-gold underline-offset-4 hover:underline">
            Choose your preferred barber when booking →
          </Link>
        </p>
      </div>
    </Reveal>
  );
}

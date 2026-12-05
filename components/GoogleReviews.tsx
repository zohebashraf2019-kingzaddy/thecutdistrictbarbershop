import { MapPin, Navigation, Phone, QrCode, Star } from "lucide-react";
import { BUSINESS, directionsUrl, fullAddress, mapEmbedUrl } from "@/lib/business-config";
import { GoogleIcon } from "./Icons";
import Reveal from "./Reveal";

/**
 * Google reviews + business profile. No reviews, ratings or hours are shown
 * until they're real – configure BUSINESS.google in lib/business-config.ts.
 */
export default function GoogleReviews() {
  const { reviewUrl, profileUrl } = BUSINESS.google;
  return (
    <Reveal as="section" id="reviews" className="grain relative bg-ink py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="eyebrow" data-reveal>
          <span className="h-px w-8 bg-gold" /> Reviews
        </p>
        <h2 className="section-title mt-6" data-reveal>
          Good cuts. <span className="font-serif normal-case italic text-gold">Real confidence.</span>
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="relative flex flex-col justify-between overflow-hidden border border-cream/10 bg-charcoal p-8 md:p-12" data-reveal>
            <div>
              <div className="flex items-center gap-3">
                <GoogleIcon className="h-6 w-6" />
                <span className="text-[11px] uppercase tracking-[0.3em] text-cream/60">Google reviews</span>
              </div>
              <div className="mt-8 flex gap-1.5 text-gold/30" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-7 w-7" strokeWidth={1.2} />
                ))}
              </div>
              <h3 className="mt-6 font-display text-4xl uppercase leading-none text-cream md:text-5xl">
                Reviews open <span className="font-serif normal-case italic text-gold">after the first cut.</span>
              </h3>
              <p className="mt-5 max-w-lg leading-relaxed text-cream/60">
                We&apos;re new — no borrowed stars, no made-up testimonials. Once the doors open, every review here will come straight from our clients
                on Google.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {reviewUrl ? (
                <a href={reviewUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  Leave a Google review
                </a>
              ) : (
                <span className="btn-outline-light cursor-default opacity-60">Review link — coming soon</span>
              )}
              {profileUrl && (
                <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                  Google Business Profile
                </a>
              )}
            </div>
            {/* QR / NFC review card */}
            <div className="mt-10 flex items-center gap-5 border-t border-cream/10 pt-8">
              {reviewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=8&data=${encodeURIComponent(reviewUrl)}`}
                  alt="QR code to leave a Google review"
                  width={96}
                  height={96}
                  className="bg-cream"
                />
              ) : (
                <span className="flex h-24 w-24 items-center justify-center border border-dashed border-gold/40 text-gold/60">
                  <QrCode className="h-9 w-9" strokeWidth={1.2} />
                </span>
              )}
              <p className="text-sm leading-relaxed text-cream/55">
                In-shop QR code and NFC tap-to-review cards will point to the same Google review link once the profile is live.
              </p>
            </div>
          </div>

          <div className="flex flex-col border border-cream/10 bg-charcoal" data-reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
              <iframe
                title={`Map to ${BUSINESS.name}`}
                src={mapEmbedUrl()}
                className="absolute inset-0 h-full w-full grayscale invert-[0.92] hue-rotate-180"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-1 flex-col gap-5 p-8">
              <p className="flex items-start gap-3 text-cream/80">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" /> {fullAddress()}
              </p>
              <div className="text-sm text-cream/55">
                <p className="mb-1 text-[11px] uppercase tracking-[0.25em] text-gold">Hours</p>
                {BUSINESS.hours ? (
                  <ul>
                    {BUSINESS.hours.map((h) => (
                      <li key={h.day} className="flex justify-between">
                        <span>{h.day}</span>
                        <span>
                          {h.open} – {h.close}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>Announced before opening · {BUSINESS.openingLabel}</p>
                )}
              </div>
              <div className="mt-auto flex flex-wrap gap-3">
                <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  <Navigation className="h-4 w-4" /> Directions
                </a>
                {BUSINESS.phone && (
                  <a href={`tel:${BUSINESS.phone}`} className="btn-outline-light">
                    <Phone className="h-4 w-4" /> Call
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

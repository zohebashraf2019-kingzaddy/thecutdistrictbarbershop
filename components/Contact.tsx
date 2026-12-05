import Link from "next/link";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { BUSINESS, directionsUrl, fullAddress, mapEmbedUrl } from "@/lib/business-config";
import { FacebookIcon, InstagramIcon } from "./Icons";
import LeadForm from "./LeadForm";
import Reveal from "./Reveal";

export default function Contact({ standalone = false }: { standalone?: boolean }) {
  const rows = [
    { icon: MapPin, label: "Address", value: fullAddress(), href: directionsUrl() },
    { icon: Phone, label: "Phone", value: BUSINESS.phone ?? "Coming soon", href: BUSINESS.phone ? `tel:${BUSINESS.phone}` : null },
    { icon: Mail, label: "Email", value: BUSINESS.email ?? "Coming soon", href: BUSINESS.email ? `mailto:${BUSINESS.email}` : null },
    { icon: Clock, label: "Hours", value: BUSINESS.hours ? "See below" : `Announced before opening · ${BUSINESS.openingLabel}`, href: null },
  ];
  return (
    <Reveal as="section" id="contact" className={`relative bg-charcoal ${standalone ? "pb-28 pt-36" : "py-28 md:py-36"}`}>
      <div className="mx-auto grid grid-cols-1 max-w-[1400px] gap-14 px-6 md:px-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow" data-reveal>
            <span className="h-px w-8 bg-gold" /> Contact &amp; location
          </p>
          <h2 className="section-title mt-6" data-reveal>
            Find the <span className="font-serif normal-case italic text-gold">District.</span>
          </h2>
          <ul className="mt-10 divide-y divide-cream/10 border-y border-cream/10" data-reveal>
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4 py-5">
                <Icon className="mt-0.5 h-5 w-5 text-gold" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-cream/45">{label}</p>
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-cream hover:text-gold">
                      {value}
                    </a>
                  ) : (
                    <p className="text-cream/80">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3" data-reveal>
            <Link href="/booking" className="btn-gold">
              Book Appointment
            </Link>
            <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
              <Navigation className="h-4 w-4" /> Directions
            </a>
            <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline-light" aria-label="Instagram">
              <InstagramIcon className="h-4 w-4" />
            </a>
            {BUSINESS.facebook && (
              <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" className="btn-outline-light" aria-label="Facebook">
                <FacebookIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-6" data-reveal>
          <div className="relative aspect-[16/10] overflow-hidden border border-cream/10 bg-ink">
            <iframe
              title={`Google Map – ${fullAddress()}`}
              src={mapEmbedUrl()}
              className="absolute inset-0 h-full w-full grayscale invert-[0.92] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="border border-cream/10 bg-ink/50 p-8">
            <p className="mb-6 font-condensed text-xl uppercase tracking-wide text-cream">Send us a message</p>
            <LeadForm kind="contact" />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

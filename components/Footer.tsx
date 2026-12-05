import Link from "next/link";
import Image from "next/image";
import { BUSINESS, fullAddress, SERVICES, directionsUrl } from "@/lib/business-config";
import { NAV_LINKS } from "@/lib/navigation";
import { FacebookIcon, InstagramIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="grain border-t border-gold/20 bg-ink pb-28 pt-20 text-cream md:pb-10">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Image src="/branding/official-logo.png" alt="The Cut District Barbershop" width={612} height={517} className="h-auto w-48" />
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.4em] text-gold">{BUSINESS.slogan}</p>
            <Link href="/booking" className="btn-gold mt-8">
              Book Appointment
            </Link>
          </div>

          <div>
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">Explore</h3>
            <ul className="space-y-2.5 text-sm text-cream/70">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/account" className="hover:text-gold">
                  My Account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">Services</h3>
            <ul className="space-y-2.5 text-sm text-cream/70">
              {SERVICES.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <Link href={`/booking?service=${s.id}`} className="hover:text-gold">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-gold">
                  All services →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">Visit</h3>
            <address className="text-sm not-italic leading-relaxed text-cream/70">
              <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                {fullAddress()}
              </a>
              <br />
              {BUSINESS.phone ? (
                <a href={`tel:${BUSINESS.phone}`} className="hover:text-gold">
                  {BUSINESS.phone}
                </a>
              ) : (
                <span className="text-cream/45">Phone — coming soon</span>
              )}
              <br />
              {BUSINESS.email ? (
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-gold">
                  {BUSINESS.email}
                </a>
              ) : (
                <span className="text-cream/45">Email — coming soon</span>
              )}
            </address>
            <p className="mt-4 text-sm text-cream/70">{BUSINESS.openingLabel}</p>
            <div className="mt-5 flex gap-3">
              <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="border border-cream/20 p-2.5 hover:border-gold hover:text-gold">
                <InstagramIcon className="h-4 w-4" />
              </a>
              {BUSINESS.facebook && (
                <a href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="border border-cream/20 p-2.5 hover:border-gold hover:text-gold">
                  <FacebookIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="gold-rule mt-16" />
        <div className="mt-6 flex flex-col gap-4 text-xs text-cream/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-5">
            <li>
              <Link href="/privacy" className="hover:text-gold">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/policies" className="hover:text-gold">
                Booking Policies
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-gold">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
          <p>
            Designed &amp; Developed by{" "}
            <a href="https://www.nexoradigital.live" target="_blank" rel="noopener" className="text-cream/70 hover:text-gold">
              Nexora Digital LLC
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

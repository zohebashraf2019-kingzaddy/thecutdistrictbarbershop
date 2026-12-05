"use client";

import Link from "next/link";
import { CalendarDays, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business-config";
import { InstagramIcon } from "./Icons";
import { track } from "@/lib/analytics";

/** Sticky bottom booking bar (mobile only). */
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_auto] gap-2 border-t border-cream/10 bg-ink/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <Link href="/booking" className="btn-gold" onClick={() => track.bookingStart("mobile_bar")}>
        <CalendarDays className="h-4 w-4" /> Book Now
      </Link>
      {BUSINESS.phone ? (
        <a href={`tel:${BUSINESS.phone}`} onClick={track.call} className="btn-outline-light !px-4" aria-label="Call the shop">
          <Phone className="h-4 w-4" />
        </a>
      ) : (
        <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline-light !px-4" aria-label="Message us on Instagram">
          <InstagramIcon className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

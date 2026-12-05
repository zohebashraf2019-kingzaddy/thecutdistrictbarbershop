import type { Metadata } from "next";
import { CalendarClock, History, Star, UserRound } from "lucide-react";
import { AppleIcon, GoogleIcon } from "@/components/Icons";

export const metadata: Metadata = { title: "My Account", robots: { index: false } };

/**
 * Customer accounts – UI prepared, not connected.
 * Connect Clerk (Google/Apple/email) or Supabase Auth, then replace the
 * disabled buttons with the provider's sign-in components.
 */
export default function AccountPage() {
  const features = [
    { icon: CalendarClock, t: "Upcoming appointments", d: "Reschedule or cancel in a tap." },
    { icon: History, t: "Appointment history", d: "Every cut, every barber, every note." },
    { icon: Star, t: "Preferred barber", d: "Book your usual in seconds." },
    { icon: UserRound, t: "Saved details", d: "No re-typing your contact info." },
  ];
  return (
    <section className="grain min-h-screen bg-ink px-6 pb-32 pt-36 md:px-10">
      <div className="mx-auto grid grid-cols-1 max-w-5xl gap-12 lg:grid-cols-2">
        <div>
          <span className="demo-badge">Coming soon · not connected</span>
          <h1 className="section-title mt-6">
            Your <span className="font-serif normal-case italic text-gold">District account.</span>
          </h1>
          <ul className="mt-10 space-y-6">
            {features.map(({ icon: Icon, t, d }) => (
              <li key={t} className="flex gap-4">
                <Icon className="mt-1 h-5 w-5 text-gold" />
                <div>
                  <p className="font-condensed text-lg uppercase tracking-wide text-cream">{t}</p>
                  <p className="text-sm text-cream/55">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="self-start border border-cream/10 bg-charcoal p-8 md:p-10">
          <p className="font-condensed text-xl uppercase tracking-wide text-cream">Sign in</p>
          <p className="mt-2 text-sm text-cream/55">Customer accounts open with online booking.</p>
          <div className="mt-8 space-y-3">
            <button disabled className="flex w-full items-center justify-center gap-3 border border-cream/15 bg-cream px-5 py-3.5 text-sm font-medium text-ink opacity-50">
              <GoogleIcon /> Continue with Google
            </button>
            <button disabled className="flex w-full items-center justify-center gap-3 border border-cream/15 bg-ink px-5 py-3.5 text-sm font-medium text-cream opacity-50">
              <AppleIcon /> Continue with Apple
            </button>
            <input disabled placeholder="Email address" className="field opacity-50" />
            <button disabled className="btn-gold w-full opacity-50">
              Email me a sign-in link
            </button>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-cream/40">Demonstration only. No account data is collected on this page.</p>
        </div>
      </div>
    </section>
  );
}

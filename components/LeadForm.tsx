"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { BUSINESS } from "@/lib/business-config";
import { trackEvent } from "@/lib/analytics";

type Kind = "opening" | "contact";

/**
 * Posts to /api/forms. If no FORMS_WEBHOOK_URL is configured the API says so,
 * and the form tells the visitor honestly instead of faking a success.
 */
export default function LeadForm({ kind }: { kind: Kind }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "offline" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (data.company) return; // honeypot
    setState("sending");
    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...data }),
      });
      if (res.status === 503) return setState("offline");
      if (!res.ok) throw new Error();
      setState("sent");
      trackEvent(kind === "opening" ? "opening_signup" : "contact_submit");
    } catch {
      setState("error");
    }
  }

  if (state === "sent")
    return (
      <div className="flex items-center gap-4 border border-gold/40 bg-gold/10 p-6 text-cream">
        <Check className="h-6 w-6 text-gold" />
        {kind === "opening" ? "You're on the list. We'll reach out before opening day." : "Message sent. We'll get back to you soon."}
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="sr-only" htmlFor={`${kind}-name`}>
        Name
      </label>
      <input id={`${kind}-name`} name="name" required placeholder="Name" className="field" autoComplete="name" />
      <label className="sr-only" htmlFor={`${kind}-email`}>
        Email
      </label>
      <input id={`${kind}-email`} name="email" type="email" required placeholder="Email" className="field" autoComplete="email" />
      <label className="sr-only" htmlFor={`${kind}-phone`}>
        Phone
      </label>
      <input
        id={`${kind}-phone`}
        name="phone"
        type="tel"
        placeholder={kind === "opening" ? "Mobile (for SMS updates)" : "Phone (optional)"}
        className="field sm:col-span-2"
        autoComplete="tel"
      />
      {kind === "contact" && (
        <>
          <label className="sr-only" htmlFor="contact-message">
            Message
          </label>
          <textarea id="contact-message" name="message" required placeholder="How can we help?" className="field min-h-[130px] sm:col-span-2" />
        </>
      )}
      {kind === "opening" && (
        <label className="flex items-start gap-3 text-xs leading-relaxed text-cream/55 sm:col-span-2">
          <input type="checkbox" name="smsOptIn" value="yes" className="mt-0.5 h-4 w-4 accent-[#C99A45]" />
          Text me opening-day updates and early booking access. Msg &amp; data rates may apply. Reply STOP to opt out.
        </label>
      )}
      <button type="submit" disabled={state === "sending"} className="btn-gold sm:col-span-2">
        {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
        {kind === "opening" ? "Get early access" : "Send message"}
      </button>
      {state === "offline" && (
        <p className="text-sm text-cream/70 sm:col-span-2">
          Sign-ups aren&apos;t connected yet. For now, follow{" "}
          <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="text-gold underline">
            {BUSINESS.instagramHandle}
          </a>{" "}
          for updates.
        </p>
      )}
      {state === "error" && <p className="text-sm text-red-300 sm:col-span-2">Something went wrong. Please try again or DM us on Instagram.</p>}
    </form>
  );
}

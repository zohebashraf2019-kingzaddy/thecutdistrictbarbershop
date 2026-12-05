"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Check, Lock, MapPin } from "lucide-react";
import { BUSINESS, fullAddress } from "@/lib/business-config";
import { InstagramIcon } from "./Icons";
import BarberLoader from "./BarberLoader";

/** Coming-soon gate: email signup for updates + team access password. */
export default function ComingSoon() {
  return (
    <main className="grain relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink px-5 py-12">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,154,69,0.13),transparent_62%)]" />

      <div className="relative w-full max-w-xl border border-gold/35 bg-charcoal/80 p-7 backdrop-blur sm:p-10">
        <div className="flex flex-col items-center text-center">
          <Image src="/branding/official-logo.png" alt="The Cut District Barbershop" width={612} height={517} priority className="h-auto w-44 sm:w-52" />

          <p className="eyebrow mt-8 justify-center">
            <span className="h-px w-8 bg-gold" /> Coming 2027 <span className="h-px w-8 bg-gold" />
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.8rem,9vw,4.6rem)] uppercase leading-[0.92] text-cream">
            Opening <span className="font-serif font-normal normal-case italic text-gold">soon.</span>
          </h1>
          <p className="mt-4 max-w-sm leading-relaxed text-cream/65">
            A new standard of grooming is coming to Reno. Be the first to know when the doors open.
          </p>
        </div>

        <EmailSignup />

        <div className="my-8 flex items-center gap-4">
          <span className="h-px flex-1 bg-cream/10" />
          <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/40">
            <Lock className="h-3 w-3" /> Team access
          </span>
          <span className="h-px flex-1 bg-cream/10" />
        </div>

        <AccessForm />

        <div className="mt-9 flex flex-col items-center gap-3 border-t border-cream/10 pt-6 text-center text-sm text-cream/55 sm:flex-row sm:justify-between sm:text-left">
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gold" /> {fullAddress()}
          </span>
          <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-cream/70 hover:text-gold">
            <InstagramIcon className="h-4 w-4" /> {BUSINESS.instagramHandle}
          </a>
        </div>
      </div>

      <p className="absolute bottom-4 left-0 right-0 text-center text-[11px] text-cream/30">
        Designed &amp; Developed by{" "}
        <a href="https://www.nexoradigital.live" target="_blank" rel="noopener" className="hover:text-gold">
          Nexora Digital LLC
        </a>
      </p>
    </main>
  );
}

function EmailSignup() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "offline" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") || "");
    setState("sending");
    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "updates", email }),
      });
      if (res.status === 503) return setState("offline");
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent")
    return (
      <p className="mt-8 flex items-center justify-center gap-3 border border-gold/40 bg-gold/10 p-4 text-cream">
        <Check className="h-5 w-5 text-gold" /> You&apos;re on the list. See you at the opening.
      </p>
    );

  return (
    <form onSubmit={submit} className="mt-8">
      <label htmlFor="updates-email" className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-cream/55">
        Get opening updates
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input id="updates-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className="field flex-1" />
        <button type="submit" disabled={state === "sending"} className="btn-gold disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Notify me"}
        </button>
      </div>
      {state === "offline" && (
        <p className="mt-3 text-sm text-cream/65">
          Sign-ups open shortly. Until then, follow{" "}
          <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="text-gold underline">
            {BUSINESS.instagramHandle}
          </a>{" "}
          for updates.
        </p>
      )}
      {state === "error" && <p className="mt-3 text-sm text-red-300">Something went wrong. Please try again.</p>}
    </form>
  );
}

function AccessForm() {
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [entering, setEntering] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password") || "");
    setBusy(true);
    setError(false);
    const res = await fetch("/api/access", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }).catch(() => null);
    if (res?.ok) {
      setEntering(true);
      // let the barber pole spin a moment, then load the full site
      setTimeout(() => {
        window.location.href = "/";
      }, 1800);
      return;
    }
    setBusy(false);
    setError(true);
  }

  return (
    <form onSubmit={submit}>
      {entering && <BarberLoader />}
      <label htmlFor="access-password" className="sr-only">
        Access password
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="access-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="Enter password"
          className="field flex-1"
          aria-invalid={error}
        />
        <button type="submit" disabled={busy} className="btn-outline-light disabled:opacity-60">
          {busy ? "Checking…" : "Enter"} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      {error && <p className="mt-3 text-sm text-red-300">Incorrect password.</p>}
    </form>
  );
}

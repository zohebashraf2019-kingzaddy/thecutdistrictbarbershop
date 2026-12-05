"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock, ExternalLink, Loader2, Scissors, User } from "lucide-react";
import { BARBERS, formatPrice, SERVICES } from "@/lib/business-config";
import { ACTIVE_PROVIDER, BOOKING_POLICIES, type BookingResult } from "@/lib/booking";
import { track } from "@/lib/analytics";

const STEPS = ["Service", "Barber", "Date", "Time", "Your details", "Review", "Confirm"];

export default function BookingSystem() {
  const provider = ACTIVE_PROVIDER;
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [barberId, setBarberId] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "", notes: "", smsReminders: true });
  const [agree, setAgree] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<BookingResult | null>(null);
  const [dates, setDates] = useState<ReturnType<typeof provider.getDates>>([]);

  // preselect ?service=… and ?barber=…
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = q.get("service");
    const b = q.get("barber");
    if (s && SERVICES.some((x) => x.id === s)) {
      setServiceId(s);
      setStep(1);
    }
    if (b && BARBERS.some((x) => x.id === b)) setBarberId(b);
    setDates(provider.getDates(14));
    track.bookingStart(s ? "service_link" : "booking_page");
  }, [provider]);

  useEffect(() => {
    track.bookingStep(step + 1, STEPS[step]);
  }, [step]);

  const service = SERVICES.find((s) => s.id === serviceId);
  const barber = BARBERS.find((b) => b.id === barberId);
  const slots = useMemo(() => (date ? provider.getSlots(date, barberId || "any") : []), [date, barberId, provider]);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email);
  const phoneOk = customer.phone.replace(/\D/g, "").length >= 10;
  const detailsOk = customer.name.trim().length > 1 && emailOk && phoneOk;

  const canNext = [!!serviceId, !!barberId, !!date, !!time, detailsOk, agree, false][step];

  async function confirm() {
    if (!serviceId || !barberId || !date || !time) return;
    setSubmitting(true);
    const r = await provider.book({ serviceId, barberId, date, time, customer });
    setResult(r);
    setSubmitting(false);
    setStep(6);
    track.bookingComplete(serviceId, barberId, r.demo);
  }

  const prettyDate = date
    ? new Date(date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
    : "";

  return (
    <div className="mx-auto max-w-5xl">
      {!provider.isLive && (
        <div className="mb-8 border border-gold/40 bg-gold/10 p-4 text-sm leading-relaxed text-cream/80">
          <span className="demo-badge mb-2">Demo booking</span>
          <p>
            Online booking opens closer to opening day. Dates and times below are <strong className="text-cream">sample availability</strong> and
            nothing is submitted. Want a chair now? Book directly with{" "}
            {BARBERS.filter((b) => b.bookingUrl).map((b) => (
              <a
                key={b.id}
                href={b.bookingUrl!}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track.externalBooking(b.id)}
                className="text-gold underline underline-offset-4"
              >
                {b.name}
              </a>
            ))}
            .
          </p>
        </div>
      )}

      {/* progress */}
      <ol className="mb-10 grid grid-cols-7 gap-1.5" aria-label="Booking progress">
        {STEPS.map((s, i) => (
          <li key={s} className="min-w-0">
            <span className={`block h-[3px] ${i <= step ? "bg-gold" : "bg-cream/15"}`} />
            <span className={`mt-2 hidden truncate text-[10px] uppercase tracking-[0.18em] sm:block ${i === step ? "text-gold" : "text-cream/40"}`}>
              {i + 1}. {s}
            </span>
          </li>
        ))}
      </ol>

      <div className="min-h-[420px]">
        {step === 0 && (
          <StepWrap title="Select a service">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SERVICES.filter((s) => s.available).map((s) => (
                <Choice key={s.id} active={serviceId === s.id} onClick={() => setServiceId(s.id)}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-condensed text-lg uppercase tracking-wide text-cream">{s.name}</p>
                      <p className="mt-1 text-sm text-cream/55">{s.description}</p>
                    </div>
                    <Scissors className="h-4 w-4 shrink-0 text-gold" />
                  </div>
                  <p className="mt-3 flex gap-4 text-xs text-cream/50">
                    <span>~{s.duration} min est.</span>
                    <span>{formatPrice(s.price)}</span>
                  </p>
                </Choice>
              ))}
            </div>
          </StepWrap>
        )}

        {step === 1 && (
          <StepWrap title="Choose your barber">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Choice active={barberId === "any"} onClick={() => setBarberId("any")}>
                <p className="flex items-center gap-3 font-condensed text-lg uppercase tracking-wide text-cream">
                  <User className="h-5 w-5 text-gold" /> Any available barber
                </p>
                <p className="mt-1 text-sm text-cream/55">Fastest way to get in the chair.</p>
              </Choice>
              {BARBERS.map((b) => (
                <Choice key={b.id} active={barberId === b.id} onClick={() => setBarberId(b.id)}>
                  <p className="font-condensed text-lg uppercase tracking-wide text-cream">{b.name}</p>
                  <p className="mt-1 font-serif italic text-gold">{b.tagline}</p>
                  {b.bookingUrl && (
                    <a
                      href={b.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        track.externalBooking(b.id);
                      }}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-cream/60 hover:text-gold"
                    >
                      Real-time booking on Square <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </Choice>
              ))}
            </div>
          </StepWrap>
        )}

        {step === 2 && (
          <StepWrap title="Select a date" note={!provider.isLive ? "Sample availability" : undefined}>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-7">
              {dates.map((d) => (
                <button
                  key={d.date}
                  type="button"
                  disabled={!d.open}
                  onClick={() => {
                    setDate(d.date);
                    setTime(null);
                  }}
                  className={`border p-3 text-center transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                    date === d.date ? "border-gold bg-gold text-ink" : "border-cream/15 text-cream hover:border-gold/60"
                  }`}
                >
                  <span className="block text-[10px] uppercase tracking-[0.2em] opacity-70">{d.weekday}</span>
                  <span className="mt-1 block font-condensed text-lg">{d.label}</span>
                  {!d.open && <span className="block text-[9px] uppercase">Closed</span>}
                </button>
              ))}
            </div>
          </StepWrap>
        )}

        {step === 3 && (
          <StepWrap title={`Pick a time · ${prettyDate}`} note={!provider.isLive ? "Sample availability" : undefined}>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
              {slots.map((s) => (
                <button
                  key={s.time}
                  type="button"
                  disabled={!s.available}
                  onClick={() => setTime(s.time)}
                  className={`border px-2 py-3 text-sm transition-colors disabled:cursor-not-allowed disabled:line-through disabled:opacity-25 ${
                    time === s.time ? "border-gold bg-gold text-ink" : "border-cream/15 text-cream hover:border-gold/60"
                  }`}
                >
                  {s.time}
                </button>
              ))}
            </div>
          </StepWrap>
        )}

        {step === 4 && (
          <StepWrap title="Your details">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full name">
                <input className="field" autoComplete="name" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} />
              </Field>
              <Field label="Phone" error={customer.phone && !phoneOk ? "Enter a 10-digit phone number" : undefined}>
                <input
                  className="field"
                  type="tel"
                  autoComplete="tel"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                />
              </Field>
              <Field label="Email" error={customer.email && !emailOk ? "Enter a valid email" : undefined} wide>
                <input
                  className="field"
                  type="email"
                  autoComplete="email"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                />
              </Field>
              <Field label="Notes for your barber (optional)" wide>
                <textarea
                  className="field min-h-[96px]"
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                  placeholder="Reference photo, length, beard preferences…"
                />
              </Field>
              <label className="flex items-center gap-3 text-sm text-cream/70 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={customer.smsReminders}
                  onChange={(e) => setCustomer({ ...customer, smsReminders: e.target.checked })}
                  className="h-4 w-4 accent-[#C99A45]"
                />
                Send me SMS appointment reminders (once booking goes live)
              </label>
            </div>
          </StepWrap>
        )}

        {step === 5 && (
          <StepWrap title="Review your appointment">
            <dl className="divide-y divide-cream/10 border border-cream/10">
              {[
                ["Service", service?.name],
                ["Barber", barberId === "any" ? "Any available barber" : barber?.name],
                ["Date", prettyDate],
                ["Time", time],
                ["Duration", service ? `~${service.duration} min (est.)` : ""],
                ["Price", service ? formatPrice(service.price) : ""],
                ["Name", customer.name],
                ["Contact", `${customer.phone} · ${customer.email}`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 px-5 py-3.5 text-sm">
                  <dt className="text-cream/45">{k}</dt>
                  <dd className="text-right text-cream">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 space-y-2 text-sm text-cream/55">
              {BOOKING_POLICIES.map((p) => (
                <p key={p}>— {p}</p>
              ))}
            </div>
            <label className="mt-6 flex items-center gap-3 text-sm text-cream/80">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="h-4 w-4 accent-[#C99A45]" />I
              understand {provider.isLive ? "the booking policies" : "this is a demo and no appointment will be created"}.
            </label>
          </StepWrap>
        )}

        {step === 6 && result && (
          <div className="border border-gold/40 p-8 text-center md:p-14">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink">
              <Check className="h-7 w-7" />
            </span>
            <h3 className="mt-6 font-display text-4xl uppercase text-cream">{result.demo ? "Demo complete" : "You're booked"}</h3>
            <p className="mt-3 text-cream/70">{result.message}</p>
            {result.reference && <p className="mt-2 text-xs uppercase tracking-[0.3em] text-gold">Ref {result.reference}</p>}
            <p className="mt-6 text-sm text-cream/60">
              {service?.name} · {prettyDate} · {time}
            </p>
            {result.demo && (
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {BARBERS.filter((b) => b.bookingUrl).map((b) => (
                  <a key={b.id} href={b.bookingUrl!} target="_blank" rel="noopener noreferrer" className="btn-gold" onClick={() => track.externalBooking(b.id)}>
                    Book for real with {b.name.split(" ")[0]} <ExternalLink className="h-4 w-4" />
                  </a>
                ))}
                <a href="/#opening" className="btn-outline-light">
                  Get opening updates
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {step < 6 && (
        <div className="mt-10 flex items-center justify-between border-t border-cream/10 pt-6">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-cream/60 hover:text-cream disabled:opacity-0"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <div className="hidden items-center gap-2 text-xs text-cream/45 md:flex">
            {service && (
              <>
                <Clock className="h-3.5 w-3.5 text-gold" /> {service.name}
              </>
            )}
          </div>
          {step < 5 ? (
            <button type="button" disabled={!canNext} onClick={() => setStep((s) => s + 1)} className="btn-gold disabled:cursor-not-allowed disabled:opacity-40">
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button type="button" disabled={!agree || submitting} onClick={confirm} className="btn-gold disabled:cursor-not-allowed disabled:opacity-40">
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
              {provider.isLive ? "Confirm booking" : "Confirm demo booking"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function StepWrap({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-3xl uppercase text-cream md:text-4xl">{title}</h3>
        {note && <span className="demo-badge">{note}</span>}
      </div>
      {children}
    </div>
  );
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={active}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={`cursor-pointer border p-5 text-left transition-colors ${active ? "border-gold bg-gold/10" : "border-cream/12 hover:border-gold/50"}`}
    >
      {children}
    </div>
  );
}

function Field({ label, error, wide, children }: { label: string; error?: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <label className={`block ${wide ? "sm:col-span-2" : ""}`}>
      <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-cream/55">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red-300">{error}</span>}
    </label>
  );
}

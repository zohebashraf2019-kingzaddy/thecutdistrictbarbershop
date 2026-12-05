import Image from "next/image";

/** Full-screen loading screen: logo lockup + spinning barber pole. */
export default function BarberLoader({ label = "Opening the doors…" }: { label?: string }) {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink px-6" role="status" aria-live="polite">
      <div className="flex items-center gap-5 sm:gap-7">
        <Image src="/branding/logo-badge-512.png" alt="" width={120} height={120} priority className="h-20 w-20 sm:h-28 sm:w-28" />
        <div>
          <p className="font-display text-3xl uppercase leading-none tracking-wide text-cream sm:text-5xl">The Cut District</p>
          <p className="mt-2 font-sans text-base font-semibold uppercase tracking-[0.42em] text-gold sm:text-2xl">Barbershop</p>
        </div>
      </div>

      <div className="barber-pole mt-12" aria-hidden="true">
        <span className="barber-pole__cap barber-pole__cap--top" />
        <span className="barber-pole__glass">
          <span className="barber-pole__stripes" />
        </span>
        <span className="barber-pole__cap barber-pole__cap--bottom" />
      </div>

      <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.35em] text-cream/60">{label}</p>
    </div>
  );
}

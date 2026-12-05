/** GA4 helper – no-ops until NEXT_PUBLIC_GA_ID is set. */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

/** Booking funnel events (conversion tracking). */
export const track = {
  bookingStart: (source: string) => trackEvent("booking_start", { source }),
  bookingStep: (step: number, name: string) => trackEvent("booking_step", { step, name }),
  bookingComplete: (serviceId: string, barberId: string, demo: boolean) =>
    trackEvent(demo ? "booking_demo_complete" : "purchase", { service_id: serviceId, barber_id: barberId }),
  externalBooking: (barberId: string) => trackEvent("booking_external_click", { barber_id: barberId }),
  call: () => trackEvent("click_to_call"),
  directions: () => trackEvent("get_directions"),
};

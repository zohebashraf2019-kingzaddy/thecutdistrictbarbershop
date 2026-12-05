import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Booking Policies", alternates: { canonical: "/policies" } };

export default function Page() {
  return (
    <LegalPage
      title="Booking Policies"
      updated="December 2026"
      sections={[
        { h: "Cancellations & rescheduling", p: "Our cancellation window will be announced before opening. Please give as much notice as possible so another client can take your chair." },
        { h: "Late arrivals", p: "Arriving late may shorten your service or require rescheduling so we can stay on time for the next client." },
        { h: "No-shows", p: "Repeated no-shows may require a deposit for future bookings." },
        { h: "Deposits & payments", p: "Deposits and online payments, if required, will be handled securely by our booking provider." },
        { h: "Kids", p: "Kids’ haircuts are for ages 12 and under; a parent or guardian should stay in the shop." },
      ]}
    />
  );
}

import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions", alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="December 2026"
      sections={[
        { h: "Using this site", p: "This website provides information about The Cut District Barbershop and lets you request appointments. Content may change as we approach opening." },
        { h: "Pricing & availability", p: "Services, durations and prices are subject to change and are confirmed at booking. Prices shown as “Pricing at opening” have not yet been set." },
        { h: "Bookings", p: "Appointments are only confirmed once you receive a confirmation from our booking provider. Demo bookings on this site do not create appointments." },
        { h: "Intellectual property", p: "The Cut District name, logo and site content belong to The Cut District Barbershop and may not be reused without permission." },
        { h: "Contact", p: "Questions about these terms? Reach us through the contact form or on Instagram." },
      ]}
    />
  );
}

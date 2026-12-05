import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        { h: "What we collect", p: "Information you choose to send us — your name, email, phone number and message — when you join the early-access list, contact us or book an appointment." },
        { h: "How we use it", p: "To respond to you, manage appointments, and (if you opt in) send opening updates and appointment reminders by email or SMS. We do not sell your information." },
        { h: "Service providers", p: "Bookings and messages may be processed by third-party providers we use to run the shop (for example a booking platform, email/SMS provider or analytics). They only use your data to provide that service." },
        { h: "Analytics & cookies", p: "We may use privacy-respecting analytics to understand how visitors use the site. You can block cookies in your browser settings." },
        { h: "Your choices", p: "You can unsubscribe from emails at any time, reply STOP to texts, or ask us to delete your information by contacting us through Instagram or the contact form." },
      ]}
    />
  );
}

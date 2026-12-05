import type { Metadata } from "next";
import BookingSystem from "@/components/BookingSystem";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Choose your service, barber, date and time at The Cut District Barbershop in Reno, NV.",
  alternates: { canonical: "/booking" },
};

export default function BookingPage() {
  return (
    <section className="grain min-h-screen bg-ink px-6 pb-32 pt-32 md:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="eyebrow">
          <span className="h-px w-8 bg-gold" /> Booking
        </p>
        <h1 className="section-title mt-6 mb-12">
          Claim <span className="font-serif normal-case italic text-gold">your chair.</span>
        </h1>
      </div>
      <BookingSystem />
    </section>
  );
}

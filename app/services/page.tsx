import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services – Fades, Haircuts, Beard Trims & Hot Towel Shaves",
  description: "Skin fades, taper fades, signature haircuts, beard sculpting, hot towel shaves and hair designs at The Cut District Barbershop, Reno NV.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <Services standalone />;
}

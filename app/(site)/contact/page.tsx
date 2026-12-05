import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact & Location",
  description: "The Cut District Barbershop – 1100 E Plumb Ln, Suite C, Reno, NV. Directions, contact and opening updates.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <Contact standalone />;
}

import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Opening Soon",
  description: "The Cut District Barbershop is opening soon at 1100 E Plumb Ln, Suite C, Reno, NV. Sign up for opening updates.",
  alternates: { canonical: "/coming-soon" },
};

export default function ComingSoonPage() {
  return <ComingSoon />;
}

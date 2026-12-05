import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Anton, Inter, Oswald, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import SmoothScroll from "@/components/SmoothScroll";
import { BARBERS, BUSINESS, SERVICES, SITE_URL } from "@/lib/business-config";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Cut District Barbershop | Luxury Barbershop in Reno, NV",
    template: "%s | The Cut District Barbershop",
  },
  description: BUSINESS.description,
  keywords: ["Reno barbershop", "barber Reno NV", "skin fade Reno", "taper fade", "beard trim Reno", "hot towel shave Reno", "The Cut District"],
  alternates: { canonical: "/" },
  icons: { icon: "/branding/favicon-64.png", apple: "/branding/apple-touch-icon.png" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: "The Cut District Barbershop — Cuts. Culture. Elevated.",
    description: BUSINESS.description,
    images: [{ url: "/branding/og-image.jpg", width: 1200, height: 630, alt: "The Cut District Barbershop logo" }],
  },
  twitter: { card: "summary_large_image", images: ["/branding/og-image.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#080808", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  "@id": `${SITE_URL}/#barbershop`,
  name: BUSINESS.name,
  slogan: BUSINESS.slogan,
  description: BUSINESS.description,
  url: SITE_URL,
  image: `${SITE_URL}/branding/og-image.jpg`,
  logo: `${SITE_URL}/branding/logo-badge-512.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.region,
    ...(BUSINESS.address.postalCode ? { postalCode: BUSINESS.address.postalCode } : {}),
    addressCountry: BUSINESS.address.country,
  },
  ...(BUSINESS.phone ? { telephone: BUSINESS.phone } : {}),
  ...(BUSINESS.email ? { email: BUSINESS.email } : {}),
  sameAs: [BUSINESS.instagram, BUSINESS.facebook].filter(Boolean),
  employee: BARBERS.map((b) => ({ "@type": "Person", name: b.name, ...(b.instagram ? { sameAs: [b.instagram] } : {}) })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Barber services",
    itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.description } })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-nav="light" className={`${anton.variable} ${oswald.variable} ${playfair.variable} ${inter.variable}`}>
      <body className="bg-ink text-cream">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}

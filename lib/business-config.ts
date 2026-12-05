/**
 * ────────────────────────────────────────────────────────────────
 *  THE CUT DISTRICT — BUSINESS CONFIG
 *  Every business detail on the site comes from this file.
 *  `null` means "not confirmed yet" and the site shows a tasteful
 *  "coming soon" state instead of inventing information.
 * ────────────────────────────────────────────────────────────────
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://thecutdistrictbarbershop.vercel.app";

export const BUSINESS = {
  name: "The Cut District Barbershop",
  shortName: "The Cut District",
  slogan: "Cuts. Culture. Elevated.",
  tagline: "Not Just A Haircut. An Experience.",
  description:
    "The Cut District Barbershop is a luxury barbershop coming to Reno, Nevada in 2027 — precision fades, classic cuts and beard work in an elevated atmosphere.",
  address: {
    street: "1100 E Plumb Ln, Suite C",
    city: "Reno",
    region: "NV",
    postalCode: null as string | null, // add ZIP once confirmed
    country: "US",
  },
  /** e.g. "+17755550123" – null hides click-to-call */
  phone: null as string | null,
  email: null as string | null,
  instagram: "https://www.instagram.com/thecutdistrictbarbershop/",
  instagramHandle: "@thecutdistrictbarbershop",
  facebook: null as string | null,
  /** Opening: set an ISO date (e.g. "2027-03-01T10:00:00-08:00") to enable the countdown */
  openingDate: null as string | null,
  openingLabel: "Opening 2027",
  status: "Under construction",
  /** Hours – leave null until confirmed */
  hours: null as { day: string; open: string; close: string }[] | null,
  /** Google Business Profile */
  google: {
    reviewUrl: null as string | null, // https://g.page/r/XXXX/review
    profileUrl: null as string | null,
  },
  /** Grand-opening promotion – null until the owners confirm one */
  promotion: null as { title: string; details: string } | null,
};

export const fullAddress = () => {
  const a = BUSINESS.address;
  return `${a.street}, ${a.city}, ${a.region}${a.postalCode ? " " + a.postalCode : ""}`;
};

export const mapsQuery = () => encodeURIComponent(`${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.region}`);
export const directionsUrl = () => `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery()}`;
export const mapEmbedUrl = () => `https://www.google.com/maps?q=${mapsQuery()}&output=embed`;

/* ───────────────────────── SERVICES ─────────────────────────
 * price: null  → shows "Pricing at opening" (no unconfirmed prices)
 * duration    → estimated minutes, shown as "est."
 */
export type Service = {
  id: string;
  name: string;
  description: string;
  duration: number;
  price: number | null;
  image: string | null;
  category: "Cuts" | "Fades" | "Beard" | "Shave" | "Specialty";
  available: boolean;
};

export const SERVICES: Service[] = [
  {
    id: "signature-haircut",
    name: "Signature Haircut",
    description: "Consultation, precision cut, wash and a finished style. The full District standard.",
    duration: 60,
    price: null,
    image: "/images/gallery/comb-over-hard-part.webp",
    category: "Cuts",
    available: true,
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    description: "Seamless blend down to the skin, sharp line-up and a detailed finish.",
    duration: 45,
    price: null,
    image: "/images/gallery/fade-in-progress.webp",
    category: "Fades",
    available: true,
  },
  {
    id: "taper-fade",
    name: "Taper Fade",
    description: "A clean, natural taper at the temples and neckline. Low-key and sharp.",
    duration: 45,
    price: null,
    image: "/images/gallery/low-taper-crop.webp",
    category: "Fades",
    available: true,
  },
  {
    id: "classic-haircut",
    name: "Classic Haircut",
    description: "Timeless scissor and clipper work, tailored to your head shape and lifestyle.",
    duration: 40,
    price: null,
    image: "/images/gallery/crop-fade-hard-part.webp",
    category: "Cuts",
    available: true,
  },
  {
    id: "beard-trim",
    name: "Beard Trim & Sculpting",
    description: "Shape, line and condition. Razor-sharp cheek and neck lines.",
    duration: 30,
    price: null,
    image: "/images/gallery/beard-line-up.webp",
    category: "Beard",
    available: true,
  },
  {
    id: "cut-and-beard",
    name: "Haircut & Beard Combo",
    description: "Full haircut plus beard sculpting, finished as one complete look.",
    duration: 75,
    price: null,
    image: "/images/gallery/line-up-part-design.webp",
    category: "Cuts",
    available: true,
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    description: "Hot towels, warm lather and a straight-razor shave. Old-school and smooth.",
    duration: 45,
    price: null,
    image: null,
    category: "Shave",
    available: true,
  },
  {
    id: "kids-haircut",
    name: "Kids Haircut",
    description: "Patient, precise cuts for the next generation (12 and under).",
    duration: 30,
    price: null,
    image: null,
    category: "Cuts",
    available: true,
  },
  {
    id: "hair-design",
    name: "Hair Design",
    description: "Custom parts, lines and freestyle designs cut into the fade.",
    duration: 20,
    price: null,
    image: "/images/gallery/high-top-fade-design.webp",
    category: "Specialty",
    available: true,
  },
  {
    id: "premium-grooming",
    name: "Premium Grooming Experience",
    description: "Cut, beard, hot towel, facial refresh and style. The full elevated hour-plus.",
    duration: 90,
    price: null,
    image: "/images/gallery/curly-top-burst-part.webp",
    category: "Specialty",
    available: true,
  },
];

export const formatPrice = (p: number | null) => (p === null ? "Pricing at opening" : `$${p}`);

/* ───────────────────────── BARBERS ───────────────────────── */
export type Barber = {
  id: string;
  name: string;
  handle: string | null;
  instagram: string | null;
  tagline: string;
  bio: string | null;
  specialties: string[] | null;
  experience: string | null;
  portrait: string | null;
  video: { src: string; poster: string } | null;
  /** external booking link (Square, Booksy…) – used until the shop's own provider is connected */
  bookingUrl: string | null;
  availability: string;
  demo: boolean;
};

export const BARBERS: Barber[] = [
  {
    id: "steven-garcia",
    name: "Steven Garcia",
    handle: "@stevengarciaa15",
    instagram: "https://www.instagram.com/stevengarciaa15/",
    tagline: "Set the standard.",
    bio: null, // add Steven's bio when he provides it
    specialties: null, // e.g. ["Skin fades", "Beard sculpting"] – confirm with Steven
    experience: null,
    portrait: null, // drop /images/barbers/steven.webp here when available
    video: { src: "/video/steven-garcia-promo.mp4", poster: "/video/steven-garcia-promo-poster.jpg" },
    bookingUrl: "https://steven-garcia-105732.square.site/",
    availability: "Books through Square",
    demo: false,
  },
];

/** Shown as an open chair — the shop is actively recruiting. */
export const HIRING = {
  open: true,
  title: "Your chair is waiting.",
  body: "We're building a team of talented, driven barbers who take pride in their craft. Ready to elevate your game and grow your clientele? Send us a DM.",
};

/* ───────────────────────── GALLERY ───────────────────────── */
export type GalleryItem = { src: string; alt: string; category: "Fades" | "Designs" | "Beard" | "Classic"; w: number; h: number };

export const GALLERY: GalleryItem[] = [
  { src: "/images/gallery/fade-in-progress.webp", alt: "Barber blending a low skin fade with Wahl clippers", category: "Fades", w: 948, h: 848 },
  { src: "/images/gallery/line-up-part-design.webp", alt: "Fresh line-up with a curved part design on short textured hair", category: "Designs", w: 1250, h: 910 },
  { src: "/images/gallery/comb-over-hard-part.webp", alt: "Comb-over with a hard part and skin fade, side profile", category: "Classic", w: 1156, h: 888 },
  { src: "/images/gallery/beard-line-up.webp", alt: "Sculpted beard with a sharp cheek line", category: "Beard", w: 1326, h: 860 },
  { src: "/images/gallery/high-top-fade-design.webp", alt: "High-top fade with a freestyle lightning design", category: "Designs", w: 890, h: 818 },
  { src: "/images/gallery/low-taper-crop.webp", alt: "Low taper on a short crop, side profile", category: "Fades", w: 914, h: 806 },
  { src: "/images/gallery/line-up-curve-design.webp", alt: "Squared hairline line-up with a curved part", category: "Designs", w: 1156, h: 910 },
  { src: "/images/gallery/curly-top-burst-part.webp", alt: "Curly top with a burst fade and razor part", category: "Fades", w: 914, h: 876 },
  { src: "/images/gallery/crop-fade-hard-part.webp", alt: "Textured crop with a mid fade and curved hard part", category: "Classic", w: 1084, h: 888 },
  { src: "/images/gallery/hairline-detail.webp", alt: "Close-up of a precise hairline line-up in progress", category: "Classic", w: 1084, h: 934 },
];

/* ─────────────── Optional rendered image sequence ───────────────
 * If you render real frames (e.g. 3D / AI video exported to WebP),
 * put them in /public/animations/sequence/frame_0001.webp … and set
 * enabled: true. The SVG illustrated stage is used otherwise.
 */
export const SCROLL_SEQUENCE = {
  enabled: false,
  frameCount: 240,
  frame: (i: number) => `/animations/sequence/frame_${String(i + 1).padStart(4, "0")}.webp`,
};

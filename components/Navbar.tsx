"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/lib/business-config";
import { InstagramIcon } from "./Icons";

export const NAV_LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/#experience", label: "The Experience" },
  { href: "/#services", label: "Services" },
  { href: "/#barbers", label: "Our Barbers" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#contact", label: "Contact" },
];

/** Sticky nav – switches light/dark with the current cinematic scene (html[data-nav]). */
export default function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">(pathname === "/" ? "light" : "dark");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (pathname !== "/") html.dataset.nav = "dark";
    const read = () => setTheme(html.dataset.nav === "light" ? "light" : "dark");
    read();
    const mo = new MutationObserver(read);
    mo.observe(html, { attributes: true, attributeFilter: ["data-nav"] });
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  const light = theme === "light" && !open;
  const text = light ? "text-ink" : "text-cream";
  const bg = open
    ? "bg-ink"
    : scrolled
      ? light
        ? "bg-[#F7EFE2]/70 backdrop-blur-md"
        : "bg-ink/70 backdrop-blur-md border-b border-cream/5"
      : "bg-transparent";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${bg}`}>
      <nav className={`mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 md:px-8 ${text}`} aria-label="Main">
        <Link href="/" className="flex items-center gap-3" aria-label={`${BUSINESS.name} – home`}>
          <Image src="/branding/logo-badge-512.png" alt="" width={48} height={48} priority className="h-11 w-11" />
          <span className="hidden font-display text-[15px] uppercase leading-none tracking-wide sm:block">
            The Cut District
            <span className={`block font-sans text-[9px] font-semibold tracking-[0.35em] ${light ? "text-gold-deep" : "text-gold"}`}>
              Barbershop
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 xl:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="group relative text-[11px] font-medium uppercase tracking-[0.2em] opacity-80 transition-opacity hover:opacity-100">
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link href="/booking" className="btn-gold !px-4 !py-3 md:!px-5">
            <span className="hidden sm:inline">Book Appointment</span>
            <span className="sm:hidden">Book</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            className="p-2 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="h-[calc(100svh-72px)] overflow-y-auto bg-ink px-6 pb-10 pt-6 xl:hidden">
          <ul className="space-y-1">
            {NAV_LINKS.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-cream/10 py-4 font-display text-4xl uppercase text-cream"
                >
                  <span className="font-sans text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <Link href="/booking" className="btn-gold">
              Book Appointment
            </Link>
            <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
              <InstagramIcon className="h-4 w-4" /> Follow on Instagram
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

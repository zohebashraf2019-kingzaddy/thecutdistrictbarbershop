# The Cut District Barbershop

**Cuts. Culture. Elevated.** The website for The Cut District Barbershop, 1100 E Plumb Ln, Suite C, Reno, NV. Opening 2027.

Built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS v4. Clean, static layout with no scroll animations.
Designed & developed by [Nexora Digital LLC](https://www.nexoradigital.live).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Deploy (GitHub + Vercel)

```bash
git init && git add . && git commit -m "The Cut District – initial site"
git branch -M main
git remote add origin https://github.com/<your-account>/thecutdistrictbarbershop.git
git push -u origin main
```

Then import the repo in Vercel. The framework is detected automatically. Optional environment variables are listed in `.env.example`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, sitemap and Open Graph. Set this to the final domain. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4. Booking funnel events are already wired. |
| `FORMS_WEBHOOK_URL` | Receives early-access sign-ups and contact messages as JSON (Zapier, Make, Apps Script…). |

## Coming-soon mode

The whole site is behind a coming-soon page (`/coming-soon`) with an email signup and a team-access box.
Entering the password (default `thecutdistrictbarbershop`, or set `SITE_PASSWORD` in Vercel) unlocks the full site for 30 days in that browser.
On launch day set `SITE_LOCKED=false` in Vercel and redeploy. Everyone then goes straight to the full site.

## Where things live

- **`lib/business-config.ts`**: every business detail (phone, email, hours, opening date, Google review link, services, prices, barbers, gallery). `null` means "not confirmed", and the site shows a coming-soon state instead of made-up info.
- **`components/Hero.tsx`**: the home hero (headline, booking buttons, photo + logo).
- **`lib/booking.ts`**: the booking provider interface. It's currently `demoProvider` (labelled sample availability, nothing is submitted). Implement Square Appointments / Booksy / Squire behind the same interface in a server route.
- **`/account`**: the customer-account UI is prepared but not connected. To enable it, add Clerk or Supabase Auth.

## Before launch: checklist

- [ ] Phone, email, ZIP, hours, opening date → `BUSINESS` in `lib/business-config.ts`
- [ ] Service prices (currently `null` → "Pricing at opening")
- [ ] Steven's bio, specialties, experience, portrait (`public/images/barbers/` → set `portrait` in config)
- [ ] Google Business Profile + review link (enables the review button & QR)
- [ ] Connect a booking provider and switch `ACTIVE_PROVIDER`
- [ ] `FORMS_WEBHOOK_URL` for sign-ups and contact messages
- [ ] Have the privacy / terms / booking-policy templates reviewed
- [ ] Set `typescript.ignoreBuildErrors` / `eslint.ignoreDuringBuilds` in `next.config.mjs` back to `false` once `npm run build` is clean

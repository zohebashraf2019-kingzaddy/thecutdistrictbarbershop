/**
 * Booking layer.
 * The UI talks only to a `BookingProvider`. Today that's the DEMO provider
 * (clearly labelled sample availability, nothing is submitted). When the
 * shop picks Square Appointments / Booksy / Squire, implement the same
 * interface in a server route and switch `ACTIVE_PROVIDER`.
 */

export type Slot = { time: string; available: boolean };
export type BookingRequest = {
  serviceId: string;
  barberId: string | "any";
  date: string; // YYYY-MM-DD
  time: string; // "10:30 AM"
  customer: { name: string; email: string; phone: string; notes?: string; smsReminders: boolean };
};
export type BookingResult = { ok: boolean; demo: boolean; reference?: string; message: string };

export interface BookingProvider {
  id: "demo" | "square" | "booksy" | "squire" | "custom";
  label: string;
  isLive: boolean;
  getDates(days: number): { date: string; label: string; weekday: string; open: boolean }[];
  getSlots(date: string, barberId: string): Slot[];
  book(req: BookingRequest): Promise<BookingResult>;
}

export const BOOKING_POLICIES = [
  "Policies will be published before opening day (cancellation window, late arrivals, no-shows, deposits).",
  "Online payments and optional deposits are prepared and switch on once a booking provider is connected.",
];

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Deterministic hash so sample availability doesn't jump around between renders. */
function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export const demoProvider: BookingProvider = {
  id: "demo",
  label: "Demo – sample availability",
  isLive: false,
  getDates(days) {
    const out = [];
    const start = new Date();
    for (let i = 1; i <= days; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      out.push({
        date: iso(d),
        label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
        open: d.getDay() !== 1, // sample: closed Mondays
      });
    }
    return out;
  },
  getSlots(date, barberId) {
    const slots: Slot[] = [];
    for (let h = 10; h < 19; h++) {
      for (const m of [0, 30]) {
        const label = `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
        slots.push({ time: label, available: hash(date + barberId + label) % 3 !== 0 });
      }
    }
    return slots;
  },
  async book(req) {
    await new Promise((r) => setTimeout(r, 700));
    return {
      ok: true,
      demo: true,
      reference: "DEMO-" + (hash(JSON.stringify(req)) % 100000).toString().padStart(5, "0"),
      message: "Demo only — no appointment was created and no one was notified.",
    };
  },
};

/**
 * Integration stubs. Each real provider should run on the server
 * (app/api/booking/route.ts) so API keys never reach the browser:
 *  - Square Appointments: Bookings API (SearchAvailability, CreateBooking)
 *  - Booksy / Squire: partner APIs or their hosted booking widgets
 * Confirmation emails, SMS reminders, rescheduling, cancellation, deposits,
 * payments and calendar sync all come from the connected provider.
 */
export const ACTIVE_PROVIDER: BookingProvider = demoProvider;

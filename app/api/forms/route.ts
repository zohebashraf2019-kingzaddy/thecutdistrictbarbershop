import { NextResponse } from "next/server";

/**
 * Receives early-access sign-ups and contact messages.
 * Forwards JSON to FORMS_WEBHOOK_URL (Zapier / Make / Google Apps Script / Slack…).
 * Without it, returns 503 so the UI can say "not connected yet" honestly.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const payload = {
    kind: body.kind === "contact" ? "contact" : body.kind === "updates" ? "updates" : "opening",
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    message: clean(body.message),
    smsOptIn: body.smsOptIn === "yes",
    receivedAt: new Date().toISOString(),
    source: "thecutdistrictbarbershop website",
  };

  const needsName = payload.kind !== "updates";
  if ((needsName && !payload.name) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return NextResponse.json({ ok: false, error: "A valid email is required" }, { status: 422 });
  }

  const url = process.env.FORMS_WEBHOOK_URL;
  if (!url) return NextResponse.json({ ok: false, connected: false }, { status: 503 });

  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  if (!res.ok) return NextResponse.json({ ok: false, error: "Upstream error" }, { status: 502 });
  return NextResponse.json({ ok: true });
}

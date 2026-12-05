import { NextResponse } from "next/server";
import { ACCESS_COOKIE, accessToken, sitePassword } from "@/lib/access";

/** POST { password } → sets the access cookie if it matches. DELETE → locks again. */
export async function POST(req: Request) {
  let password = "";
  try {
    password = String((await req.json()).password ?? "").trim();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (password !== sitePassword()) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return NextResponse.json({ ok: false, error: "Incorrect password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ACCESS_COOKIE, await accessToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ACCESS_COOKIE);
  return res;
}

import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, accessToken, siteLocked } from "@/lib/access";

/** Sends visitors without the access cookie to /coming-soon. */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (!siteLocked()) {
    if (pathname === "/coming-soon") return NextResponse.redirect(new URL("/", req.url));
    return NextResponse.next();
  }
  const unlocked = req.cookies.get(ACCESS_COOKIE)?.value === (await accessToken());

  if (pathname === "/coming-soon") {
    return unlocked ? NextResponse.redirect(new URL("/", req.url)) : NextResponse.next();
  }
  if (unlocked) return NextResponse.next();
  return NextResponse.redirect(new URL("/coming-soon", req.url));
}

export const config = {
  // everything except APIs, Next internals, static files and SEO files
  matcher: ["/((?!api|_next/static|_next/image|branding|images|robots.txt|sitemap.xml|.*\\.[a-zA-Z0-9]+$).*)"],
};

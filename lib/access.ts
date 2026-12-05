/**
 * Coming-soon gate.
 * The password comes from the SITE_PASSWORD env var (set it in Vercel to change it);
 * the fallback is the keyword the owners asked for.
 * Set SITE_LOCKED=false in Vercel to open the site to everyone on launch day.
 */
export const ACCESS_COOKIE = "cd_access";

export function sitePassword() {
  return process.env.SITE_PASSWORD || "thecutdistrictbarbershop";
}

export function siteLocked() {
  return process.env.SITE_LOCKED !== "false";
}

/** Cookie value = SHA-256 of the password, so the cookie can't be guessed without it. */
export async function accessToken(password = sitePassword()) {
  const data = new TextEncoder().encode(`cut-district:${password}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

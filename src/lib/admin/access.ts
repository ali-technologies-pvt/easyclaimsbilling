import { getEnv } from "@/lib/db";
import { isProduction } from "@/lib/security";
import { passwordLoginConfigured, SESSION_COOKIE, verifySessionToken } from "./session";

/**
 * Admin sign-in is handled by Cloudflare Access, which sits in front of /admin.
 * Access adds a signed token to every request it lets through. We check that token again here,
 * so the admin area stays closed even if the Access rule is ever removed or misconfigured.
 */

type Jwk = JsonWebKey & { kid?: string };
type Claims = { aud?: string | string[]; iss?: string; exp?: number; email?: string; nbf?: number };

export type AdminUser = { email: string };
export type AdminCheck =
  | { ok: true; user: AdminUser }
  | { ok: false; reason: "not-configured" | "unauthorized" | "login" };

let keyCache: { at: number; keys: Jwk[] } | null = null;

function b64urlToBytes(value: string): Uint8Array<ArrayBuffer> {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  const out = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

function decodeJson<T>(part: string): T {
  return JSON.parse(new TextDecoder().decode(b64urlToBytes(part))) as T;
}

async function fetchKeys(teamDomain: string, force = false): Promise<Jwk[]> {
  const now = Date.now();
  if (!force && keyCache && now - keyCache.at < 60 * 60 * 1000) return keyCache.keys;
  const response = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`);
  if (!response.ok) throw new Error("certs unavailable");
  const body = (await response.json()) as { keys?: Jwk[] };
  keyCache = { at: now, keys: body.keys ?? [] };
  return keyCache.keys;
}

/** Normalises "myteam", "myteam.cloudflareaccess.com" or a full URL to a host name. */
function teamHost(raw: string): string {
  const host = raw
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .trim();
  return host.includes(".") ? host : `${host}.cloudflareaccess.com`;
}

async function verifyToken(
  token: string,
  teamDomain: string,
  audience: string,
): Promise<Claims | null> {
  const [header, payload, signature] = token.split(".");
  if (!header || !payload || !signature) return null;

  const head = decodeJson<{ alg?: string; kid?: string }>(header);
  if (head.alg !== "RS256" || !head.kid) return null;

  let keys = await fetchKeys(teamDomain);
  let jwk = keys.find((key) => key.kid === head.kid);
  if (!jwk) {
    // Keys rotate. Look again once before giving up.
    keys = await fetchKeys(teamDomain, true);
    jwk = keys.find((key) => key.kid === head.kid);
  }
  if (!jwk) return null;

  const key = await crypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["verify"],
  );
  const valid = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    key,
    b64urlToBytes(signature),
    new TextEncoder().encode(`${header}.${payload}`),
  );
  if (!valid) return null;

  const claims = decodeJson<Claims>(payload);
  const now = Math.floor(Date.now() / 1000);
  const audiences = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!audiences.includes(audience)) return null;
  if (claims.iss !== `https://${teamDomain}`) return null;
  if (typeof claims.exp !== "number" || claims.exp < now) return null;
  if (typeof claims.nbf === "number" && claims.nbf > now + 60) return null;
  return claims;
}

function cookieValue(header: string | null, name: string): string | undefined {
  return header
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

export async function checkAdmin(headers: Headers): Promise<AdminCheck> {
  const team = getEnv("ACCESS_TEAM_DOMAIN");
  const audience = getEnv("ACCESS_AUD");
  const accessOn = Boolean(team && audience);
  const passwordOn = passwordLoginConfigured();

  if (!accessOn && !passwordOn) {
    // Never leave the admin open in production. Locally it is open so it can be built and tested.
    if (isProduction) return { ok: false, reason: "not-configured" };
    return { ok: true, user: { email: "local-dev@example.com" } };
  }

  let email = "";

  // Layer 1 (optional): Cloudflare Access token, checked when the Access secrets are set.
  if (accessOn && team && audience) {
    const token =
      headers.get("cf-access-jwt-assertion") ??
      cookieValue(headers.get("cookie"), "CF_Authorization");
    if (!token) return { ok: false, reason: "unauthorized" };
    try {
      const claims = await verifyToken(token, teamHost(team), audience);
      if (!claims?.email) return { ok: false, reason: "unauthorized" };
      email = claims.email;
    } catch {
      return { ok: false, reason: "unauthorized" };
    }
  }

  // Layer 2 (optional): username and password session, checked when ADMIN_USERNAME and
  // ADMIN_PASSWORD are set.
  if (passwordOn) {
    const user = await verifySessionToken(cookieValue(headers.get("cookie"), SESSION_COOKIE));
    if (!user) return { ok: false, reason: "login" };
    email ||= user;
  }

  return { ok: true, user: { email } };
}

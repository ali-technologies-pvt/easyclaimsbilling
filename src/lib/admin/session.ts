import { getEnv } from "@/lib/db";

/**
 * Username and password sign-in for the admin. The credentials live only in Worker secrets
 * (ADMIN_USERNAME and ADMIN_PASSWORD), never in the code. A successful sign-in sets a signed,
 * HttpOnly cookie that expires on its own.
 */

export const SESSION_COOKIE = "ec_admin";
export const SESSION_SECONDS = 12 * 60 * 60;

const encoder = new TextEncoder();

export function passwordLoginConfigured(): boolean {
  return Boolean(getEnv("ADMIN_USERNAME") && getEnv("ADMIN_PASSWORD"));
}

const toHex = (buffer: ArrayBuffer) =>
  [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function sign(message: string, password: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return toHex(await crypto.subtle.sign("HMAC", key, encoder.encode(message)));
}

/** Constant-time string comparison. */
function same(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function digest(value: string): Promise<string> {
  return toHex(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
}

export async function credentialsValid(username: string, password: string): Promise<boolean> {
  const expectedUser = getEnv("ADMIN_USERNAME");
  const expectedPassword = getEnv("ADMIN_PASSWORD");
  if (!expectedUser || !expectedPassword) return false;
  // Hash both sides first so the comparison always takes the same time.
  const [u1, u2, p1, p2] = await Promise.all([
    digest(username.trim()),
    digest(expectedUser),
    digest(password),
    digest(expectedPassword),
  ]);
  const userOk = same(u1, u2);
  const passwordOk = same(p1, p2);
  return userOk && passwordOk;
}

export async function createSessionToken(): Promise<string> {
  const user = getEnv("ADMIN_USERNAME") ?? "";
  const password = getEnv("ADMIN_PASSWORD") ?? "";
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const signature = await sign(`${expires}.${user}`, password);
  return `${expires}.${signature}`;
}

/** Returns the signed-in username when the cookie is valid, otherwise null. */
export async function verifySessionToken(token: string | undefined): Promise<string | null> {
  const user = getEnv("ADMIN_USERNAME");
  const password = getEnv("ADMIN_PASSWORD");
  if (!token || !user || !password) return null;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || !/^\d{1,12}$/.test(expires)) return null;
  if (Number(expires) < Math.floor(Date.now() / 1000)) return null;
  const expected = await sign(`${expires}.${user}`, password);
  return same(signature, expected) ? user : null;
}

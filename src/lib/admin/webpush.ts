/**
 * Web Push for Cloudflare Workers, using only the Web Crypto API.
 * Encryption follows RFC 8291 (aes128gcm) and sender identification follows RFC 8292 (VAPID).
 */

export type PushTarget = { endpoint: string; p256dh: string; auth: string };
export type VapidKeys = { subject: string; publicKey: string; privateKey: string };

const encoder = new TextEncoder();

function fromB64Url(value: string): Uint8Array<ArrayBuffer> {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  const out = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

export function toB64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function concat(...parts: Uint8Array[]): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(new ArrayBuffer(parts.reduce((n, p) => n + p.length, 0)));
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

async function hkdf(
  secret: Uint8Array<ArrayBuffer>,
  salt: Uint8Array<ArrayBuffer>,
  info: Uint8Array<ArrayBuffer>,
  bytes: number,
): Promise<Uint8Array<ArrayBuffer>> {
  const key = await crypto.subtle.importKey("raw", secret, "HKDF", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "HKDF", hash: "SHA-256", salt, info },
    key,
    bytes * 8,
  );
  return new Uint8Array(bits);
}

type Overrides = { salt?: Uint8Array<ArrayBuffer>; serverKeys?: CryptoKeyPair };

/** Encrypts a message for one subscription. The result is the request body for the push service. */
export async function encryptPayload(
  plaintext: Uint8Array<ArrayBuffer>,
  target: Pick<PushTarget, "p256dh" | "auth">,
  overrides: Overrides = {},
): Promise<Uint8Array<ArrayBuffer>> {
  const uaPublic = fromB64Url(target.p256dh);
  const authSecret = fromB64Url(target.auth);

  const serverKeys =
    overrides.serverKeys ??
    ((await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, [
      "deriveBits",
    ])) as CryptoKeyPair);
  const serverPublic = new Uint8Array(await crypto.subtle.exportKey("raw", serverKeys.publicKey));

  const uaKey = await crypto.subtle.importKey(
    "raw",
    uaPublic,
    { name: "ECDH", namedCurve: "P-256" },
    false,
    [],
  );
  const shared = new Uint8Array(
    await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, serverKeys.privateKey, 256),
  );

  const salt = overrides.salt ?? crypto.getRandomValues(new Uint8Array(new ArrayBuffer(16)));
  const keyInfo = concat(
    encoder.encode(["WebPush", "info"].join(": ") + "\u0000"),
    uaPublic,
    serverPublic,
  );
  const ikm = await hkdf(shared, authSecret, keyInfo, 32);
  const cek = await hkdf(ikm, salt, encoder.encode("Content-Encoding: aes128gcm\u0000"), 16);
  const nonce = await hkdf(ikm, salt, encoder.encode("Content-Encoding: nonce\u0000"), 12);

  // One record: the message followed by the 0x02 "last record" marker.
  const record = concat(plaintext, new Uint8Array([2]));
  const aes = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, aes, record),
  );

  const header = new Uint8Array(new ArrayBuffer(21));
  header.set(salt, 0);
  new DataView(header.buffer).setUint32(16, 4096);
  header[20] = serverPublic.length;
  return concat(header, serverPublic, cipher);
}

/** The Authorization header that identifies this server to the push service. */
async function vapidAuthorization(endpoint: string, vapid: VapidKeys): Promise<string> {
  const publicBytes = fromB64Url(vapid.publicKey);
  const key = await crypto.subtle.importKey(
    "jwk",
    {
      kty: "EC",
      crv: "P-256",
      x: toB64Url(publicBytes.slice(1, 33)),
      y: toB64Url(publicBytes.slice(33, 65)),
      d: vapid.privateKey,
    },
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  );
  const head = toB64Url(encoder.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const claims = toB64Url(
    encoder.encode(
      JSON.stringify({
        aud: new URL(endpoint).origin,
        exp: Math.floor(Date.now() / 1000) + 12 * 3600,
        sub: vapid.subject,
      }),
    ),
  );
  const signature = new Uint8Array(
    await crypto.subtle.sign(
      { name: "ECDSA", hash: "SHA-256" },
      key,
      encoder.encode(`${head}.${claims}`),
    ),
  );
  return `vapid t=${head}.${claims}.${toB64Url(signature)}, k=${vapid.publicKey}`;
}

/** Builds the `fetch` options that deliver `message` to one subscription. */
export async function buildPushRequest(
  message: unknown,
  target: PushTarget,
  vapid: VapidKeys,
  options: { ttl?: number; urgency?: "low" | "normal" | "high" } = {},
): Promise<RequestInit> {
  if (!target.endpoint.startsWith("https://")) throw new Error("Push endpoint must be https");
  const body = await encryptPayload(encoder.encode(JSON.stringify(message)), target);
  return {
    method: "POST",
    headers: {
      Authorization: await vapidAuthorization(target.endpoint, vapid),
      "Content-Encoding": "aes128gcm",
      "Content-Type": "application/octet-stream",
      TTL: String(options.ttl ?? 3600),
      Urgency: options.urgency ?? "normal",
    },
    body,
  };
}

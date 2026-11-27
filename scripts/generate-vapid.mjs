// Prints a fresh VAPID key pair for web push alerts as JSON: { publicKey, privateKey }.
// The setup script stores them as Cloudflare secrets, so you never have to copy them by hand.
import { generateKeyPairSync } from "node:crypto";

const { publicKey, privateKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
const pub = publicKey.export({ format: "jwk" });
const priv = privateKey.export({ format: "jwk" });
const b64 = (value) => Buffer.from(value, "base64url");
const raw = Buffer.concat([Buffer.from([4]), b64(pub.x), b64(pub.y)]);

console.log(JSON.stringify({ publicKey: raw.toString("base64url"), privateKey: priv.d }));

// Downloads the chosen Unsplash photos into Images/unsplash/.
// Run from the project root:  node scripts/fetch-unsplash.mjs
import { mkdir, writeFile } from "node:fs/promises";

const Q = "?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb";
const photos = {
  "iyeUwItlIPk": "photo-1758691462878-6edc3d3da1be",
  "IDM3n0LfNCY": "photo-1758691461935-202e2ef6b69f",
  "XjpH81N6rDc": "photo-1758691463198-dc663b8a64e4",
  "J5UTvRgse7Q": "photo-1666886573531-48d2e3c2b684",
  "DbCfSrTnflA": "photo-1666886573440-16ac24f89e31",
  "_4xStiTXY1o": "photo-1770134223774-13b735e29201",
  "BiknMFl7iOw": "photo-1663755489920-5e09f66d011a",
  "8WYkI3cEZm8": "photo-1758691461990-03b49d969495",
};

await mkdir("Images/unsplash", { recursive: true });
for (const [id, slug] of Object.entries(photos)) {
  const url = `https://images.unsplash.com/${slug}${Q}&w=2400`;
  const res = await fetch(url);
  if (!res.ok) { console.error("FAILED", id, res.status); continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(`Images/unsplash/${id}.jpg`, buf);
  console.log("saved", id, (buf.length / 1024).toFixed(0) + " KB");
}

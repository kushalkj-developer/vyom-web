// Restores the three self-hosted variable fonts into public/fonts/.
//
// The .woff2 binaries are intentionally kept out of git; this script downloads
// them from Fontsource's immutable npm CDN (jsDelivr, unpkg fallback) so every
// fresh clone and every CI build gets the exact same fonts. Existing valid
// files are skipped, so local dev only ever hits the network once.

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FONTS = [
  {
    file: "unbounded.woff2",
    urls: [
      "https://cdn.jsdelivr.net/npm/@fontsource-variable/unbounded@5/files/unbounded-latin-wght-normal.woff2",
      "https://unpkg.com/@fontsource-variable/unbounded@5/files/unbounded-latin-wght-normal.woff2",
    ],
  },
  {
    file: "spacegrotesk.woff2",
    urls: [
      "https://cdn.jsdelivr.net/npm/@fontsource-variable/space-grotesk@5/files/space-grotesk-latin-wght-normal.woff2",
      "https://unpkg.com/@fontsource-variable/space-grotesk@5/files/space-grotesk-latin-wght-normal.woff2",
    ],
  },
  {
    file: "jetbrainsmono.woff2",
    urls: [
      "https://cdn.jsdelivr.net/npm/@fontsource-variable/jetbrains-mono@5/files/jetbrains-mono-latin-wght-normal.woff2",
      "https://unpkg.com/@fontsource-variable/jetbrains-mono@5/files/jetbrains-mono-latin-wght-normal.woff2",
    ],
  },
];

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "fonts");
mkdirSync(dir, { recursive: true });

const isWoff2 = (file) => {
  try {
    return readFileSync(file).subarray(0, 4).toString("ascii") === "wOF2";
  } catch {
    return false;
  }
};

let fetched = 0;
let skipped = 0;
let missing = 0;

for (const { file, urls } of FONTS) {
  const dest = join(dir, file);

  if (existsSync(dest) && isWoff2(dest) && statSync(dest).size > 10000) {
    skipped++;
    continue;
  }

  let done = false;
  outer: for (const url of urls) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.subarray(0, 4).toString("ascii") !== "wOF2") throw new Error("not a woff2 file");
        if (buf.length < 10000) throw new Error(`suspiciously small (${buf.length} bytes), likely truncated`);
        writeFileSync(dest, buf);
        fetched++;
        done = true;
        break outer;
      } catch (err) {
        console.warn(`[fonts] ${file}: attempt ${attempt} via ${new URL(url).host} failed (${err.message})`);
      }
    }
  }

  if (!done) {
    missing++;
    console.warn(`[fonts] could not fetch ${file}; the site will fall back to system fonts for that family`);
  }
}

console.log(`[fonts] ${fetched} downloaded, ${skipped} already present${missing ? `, ${missing} missing` : ""}`);

// Downloads the challenge photos from Wikimedia Commons into public/challenges/.
//
//   npm run photos:download             download every missing photo
//   npm run photos:download -- --dry-run   only list what would be downloaded
//
// Reads src/data/challenges.ts, so the list of photos can never drift from the
// game content. For every challenge it takes the local file name (image.url) and
// the Commons file page (image.sourceUrl), and asks Commons for a 1920px-wide
// version of that file. Files that already exist are skipped.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataFile = join(root, "src", "data", "challenges.ts");
const outDir = join(root, "public", "challenges");
const dryRun = process.argv.includes("--dry-run");

// Commons asks automated clients to identify themselves.
const USER_AGENT = "kade-e-ova-photo-downloader/1.0 (student project; node)";
const WIDTH = 1920;
const DELAY_MS = 1500; // be polite, Commons rate-limits aggressive clients
const MAX_TRIES = 4;

const source = readFileSync(dataFile, "utf8");

// Each challenge has: url: "/challenges/<id>.jpg" ... sourceUrl: "https://commons.wikimedia.org/wiki/File:<name>"
const pattern =
  /url:\s*"\/challenges\/([^"]+)"[\s\S]*?sourceUrl:\s*"https:\/\/commons\.wikimedia\.org\/wiki\/File:([^"]+)"/g;

const photos = [];
for (const match of source.matchAll(pattern)) {
  photos.push({ file: match[1], commonsName: match[2] });
}

if (photos.length === 0) {
  console.error("No photos found in src/data/challenges.ts - did the file format change?");
  process.exit(1);
}

const missing = photos.filter((p) => !existsSync(join(outDir, p.file)));
console.log(`${photos.length} photos in the content, ${missing.length} missing locally.`);

if (dryRun) {
  for (const p of missing) console.log(`  would download ${p.file}  <-  File:${decodeURIComponent(p.commonsName)}`);
  process.exit(0);
}

mkdirSync(outDir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const failed = [];

for (const [index, p] of missing.entries()) {
  // sourceUrl is already percent-encoded, Special:FilePath accepts that form.
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${p.commonsName}?width=${WIDTH}`;
  let ok = false;

  for (let attempt = 1; attempt <= MAX_TRIES && !ok; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": USER_AGENT }, redirect: "follow" });
      if (res.status === 429 || res.status >= 500) {
        await sleep(DELAY_MS * attempt * 2);
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error("not a JPEG");
      writeFileSync(join(outDir, p.file), buf);
      console.log(`  [${index + 1}/${missing.length}] ${p.file}  ${Math.round(buf.length / 1024)} KB`);
      ok = true;
    } catch (err) {
      if (attempt === MAX_TRIES) console.warn(`  FAILED ${p.file}: ${err.message}`);
      else await sleep(DELAY_MS * attempt);
    }
  }

  if (!ok) failed.push(p.file);
  await sleep(DELAY_MS);
}

console.log(failed.length ? `\nDone with ${failed.length} failures:\n  ${failed.join("\n  ")}` : "\nAll photos downloaded.");
process.exit(failed.length ? 1 : 0);

import { readdirSync, readFileSync, statSync } from "fs";

const dir = "public/challenges";
const LOW_WIDTH = 1000;

function jpegSize(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    const len = buf.readUInt16BE(i + 2);
    i += 2 + len;
  }
  return null;
}

// The challenge dataset is TypeScript; read the local image paths with a
// conservative regex so this script keeps running with plain `node`.
const dataSource = readFileSync("src/data/challenges.ts", "utf8");
const referenced = new Set();
for (const match of dataSource.matchAll(/url:\s*["']\/challenges\/([^"']+)["']/g)) {
  referenced.add(match[1]);
}

const allFiles = readdirSync(dir).filter((f) => !f.startsWith(".")).sort();
const files = allFiles.filter((f) => f.endsWith(".jpg"));
const warnings = [];
let badCount = 0;

for (const f of files) {
  const p = dir + "/" + f;
  const buf = readFileSync(p);
  const size = statSync(p).size;
  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[buf.length - 2] === 0xff && buf[buf.length - 1] === 0xd9;
  const dim = jpegSize(buf);
  const bad = !isJpeg || !dim || size < 10000;
  if (bad) badCount++;
  if (dim && dim.w < LOW_WIDTH) {
    warnings.push(`${f} (${dim.w}x${dim.h})`);
    console.log(`WARN ${f} ${size} bytes ${isJpeg ? "JPEG" : "NOT-JPEG"} ${dim.w}x${dim.h} -> ширина под ${LOW_WIDTH}px`);
  } else {
    console.log(`${bad ? "BAD " : "OK  "} ${f} ${size} bytes ${isJpeg ? "JPEG" : "NOT-JPEG"} ${dim ? dim.w + "x" + dim.h : "?"}`);
  }
}

const extra = allFiles.filter((f) => !referenced.has(f));
const missing = [...referenced].filter((f) => !allFiles.includes(f));

console.log("total:", files.length);
if (warnings.length > 0) {
  console.log(`\n⚠️  ${warnings.length} слики се под ${LOW_WIDTH}px ширина (предупредување, не е грешка):`);
  for (const w of warnings) console.log("   - " + w);
}
if (extra.length > 0) {
  console.log(`\n❌ Неискористени вишок фајлови во ${dir}/:`);
  for (const f of extra) console.log("   - " + f);
}
if (missing.length > 0) {
  console.log(`\n❌ Датотеки наведени во src/data/challenges.ts, но отсутни во ${dir}/:`);
  for (const f of missing) console.log("   - " + f);
}

if (badCount > 0 || extra.length > 0 || missing.length > 0) {
  console.log(`\nFAILED: ${badCount} invalid, ${extra.length} unused, ${missing.length} missing`);
  process.exit(1);
}
console.log(`\nOK: сите ${files.length} слики се валидни, сите се наведени во challenges.ts и нема вишок фајлови.`);

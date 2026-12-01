import { readdirSync, readFileSync, statSync } from "fs";
const dir = "public/challenges";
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
const files = readdirSync(dir).filter((f) => f.endsWith(".jpg")).sort();
for (const f of files) {
  const p = dir + "/" + f;
  const buf = readFileSync(p);
  const size = statSync(p).size;
  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[buf.length - 2] === 0xff && buf[buf.length - 1] === 0xd9;
  const dim = jpegSize(buf);
  const bad = !isJpeg || !dim || size < 10000;
  console.log(`${bad ? "BAD " : "OK  "} ${f} ${size} bytes ${isJpeg ? "JPEG" : "NOT-JPEG"} ${dim ? dim.w + "x" + dim.h : "?"}`);
}
console.log("total:", files.length);

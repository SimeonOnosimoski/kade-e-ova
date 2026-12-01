import { readFileSync } from "fs";
const ids = readFileSync("scripts/photo-manifest.tsv", "utf8").trim().split("\n").map((l) => l.split("\t")[0]);
let ok = 0;
for (const id of ids) {
  const res = await fetch(`http://localhost:3789/challenges/${id}.jpg`);
  const type = res.headers.get("content-type");
  const buf = Buffer.from(await res.arrayBuffer());
  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8;
  if (res.status === 200 && type === "image/jpeg" && isJpeg) ok++;
  else console.log("FAIL", id, res.status, type, buf.length);
}
console.log(`HTTP check: ${ok}/${ids.length} served as valid JPEG`);

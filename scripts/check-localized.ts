import { CHALLENGES } from "../src/data/challenges";
import { readFileSync, existsSync } from "fs";
const manifest = new Map(
  readFileSync("scripts/photo-manifest.tsv", "utf8").trim().split("\n").map((l) => l.split("\t") as [string, string])
);
let ok = 0, problems = 0;
for (const c of CHALLENGES) {
  const expectedRemote = manifest.get(c.id);
  if (c.image.originalUrl !== expectedRemote) { console.log("MISMATCH originalUrl:", c.id); problems++; }
  if (!c.image.url.startsWith("/challenges/" + c.id + ".jpg")) { console.log("BAD local url:", c.id, c.image.url); problems++; }
  if (existsSync("public" + c.image.url)) ok++; else console.log("NO FILE:", c.image.url);
}
console.log(`checked ${CHALLENGES.length}: ${ok} local files present, ${problems} problems`);

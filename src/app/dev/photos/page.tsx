import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { CHALLENGES } from "@/data/challenges";
import PhotosView, { type PhotoAuditEntry } from "@/components/dev/PhotosView";

const DIFFICULTY = ["Лесна", "Средна", "Тешка"] as const;

function jpegSize(buf: Buffer): { w: number; h: number } | null {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) {
      i++;
      continue;
    }
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

/**
 * Development-only photo/attribution audit page.
 *
 * The route is not compiled out: it appears in the production route table and
 * is prerendered as a 404 because DEV_TOOLS is unset at build time. Setting
 * DEV_TOOLS=1 later on a running server changes nothing — the static output is
 * already baked. Set DEV_TOOLS=1 in .env.local, never in a deployed build: the
 * page reads public/ off disk and lists every answer's attribution and
 * coordinates.
 */
export default function DevPhotosPage() {
  if (process.env.DEV_TOOLS !== "1") notFound();

  const entries: PhotoAuditEntry[] = CHALLENGES.map((c, index) => {
    const file = path.join(process.cwd(), "public", c.image.url);
    const exists = fs.existsSync(file);
    const buf = exists ? fs.readFileSync(file) : null;
    const dim = buf ? jpegSize(buf) : null;
    return {
      index,
      id: c.id,
      nameMk: c.nameMk,
      nameEn: c.nameEn,
      day: Math.floor(index / 3) + 1,
      difficulty: DIFFICULTY[index % 3],
      lat: c.lat,
      lng: c.lng,
      author: c.image.author,
      license: c.image.license,
      sourceUrl: c.image.sourceUrl,
      imageUrl: c.image.url,
      exists,
      width: dim?.w ?? null,
      height: dim?.h ?? null,
      kb: exists ? Math.round(fs.statSync(file).size / 1024) : null,
    };
  });

  return <PhotosView entries={entries} />;
}

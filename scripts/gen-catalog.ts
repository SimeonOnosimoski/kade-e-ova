import { CHALLENGES } from "../src/data/challenges";
import { readFileSync, writeFileSync, existsSync, statSync } from "fs";

function jpegSize(buf: Buffer): { w: number; h: number } | null {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc)
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

const day = (i: number) => Math.floor(i / 3) + 1;
const round = (i: number) => (i % 3) + 1;

interface Row {
  c: (typeof CHALLENGES)[number];
  index: number;
  exists: boolean;
  dims: { w: number; h: number } | null;
  kb: number | null;
}

const rows: Row[] = CHALLENGES.map((c, index) => {
  const file = "public" + c.image.url;
  const exists = existsSync(file);
  const buf = exists ? readFileSync(file) : null;
  return {
    c,
    index,
    exists,
    dims: buf ? jpegSize(buf) : null,
    kb: exists ? Math.round(statSync(file).size / 1024) : null,
  };
});

const missing = rows.filter((r) => !r.exists);
const low1600 = rows.filter((r) => r.dims && r.dims.w < 1600);
const low1000 = rows.filter((r) => r.dims && r.dims.w < 1000);

const lines: string[] = [];
lines.push("# Каталог на фотографи — КАДЕ Е ОВА? 🇲🇰");
lines.push("");
lines.push("Сите фотографии за играта се чуваат локално во `public/challenges/`.");
lines.push("Играта ги вчитува преку `/challenges/<filename>` — без повици кон надворешни сервери.");
lines.push("");
lines.push("## Како да замениш фотографија (Windows File Explorer)");
lines.push("");
lines.push("1. Најди ја датотеката на локацијата во табелата подолу, на пр. `public/challenges/kamen-most.jpg`.");
lines.push("2. Преименувај ја твојата нова фотографија со ИСТОТО име (ист extension, обично `.jpg`).");
lines.push("3. Прекопирај ја врз старата датотека. Готово — играта автоматски ја прикажува новата фотографија.");
lines.push("   - Не е потребна никаква промена на код.");
lines.push("   - Ако ажурираш и автор/лиценца (препорачано ако фотографијата не е твоја од Commons),");
lines.push("     промени ги само полињата `author` / `license` / `sourceUrl` за таа локација во `src/data/challenges.ts`.");
lines.push("4. Работи и наопаку: ако избришеш локална датотека, играта прикажува место-држач со грешка");
lines.push("   (атрибуцијата останува видлива).");
lines.push("");
lines.push("## Препораки за формат и димензии");
lines.push("");
lines.push("- Формат: JPG (може и PNG/WebP — ако сменеш extension, ажурирај го `url` полето во `src/data/challenges.ts`).");
lines.push("- Димензии: хоризонтална слика, ширина ≥ 1600 px (оригиналите на Commons се 1920 px).");
lines.push("- Приказот е `object-cover`, така што секој сооднос се прилагодува автоматски.");
lines.push("- Големина: идеално < 1,5 MB по датотека.");
lines.push("");
lines.push("## Како да ја вратиш оригиналната фотографија");
lines.push("");
lines.push("Секој запис во `src/data/challenges.ts` го чува оригиналниот далечински URL во полето `originalUrl`.");
lines.push("За повторно преземање: отвори го `originalUrl` (или Commons страницата `sourceUrl`) во прелистувач,");
lines.push("спушти се до „Original file“, симни го и прекопирај го врз локалната датотека со исто име.");
lines.push("");
lines.push(
  `## Состојба: ${CHALLENGES.length} локации · ${rows.length - missing.length} локални датотеки · ${missing.length} missing`,
);
lines.push("");
lines.push("Оваа состојба се пресметува директно од датотеките во `public/challenges/` (не е рачно внесена).");
lines.push(`- Под препорачаната ширина од 1600 px: **${low1600.length}**`);
lines.push(`- Под 1000 px (потребна замена): **${low1000.length}**`);
if (low1000.length > 0) {
  lines.push(`  - ${low1000.map((r) => `\`${r.c.id}\` (${r.dims!.w}×${r.dims!.h})`).join(", ")}`);
}
if (missing.length > 0) {
  lines.push(`- Недостасуваат локални датотеки: ${missing.map((r) => `\`${r.c.id}\``).join(", ")}`);
}
lines.push("");
lines.push("## Табела на сите локации");
lines.push("");
lines.push("| # | Ден/Рунда | Локација | Датотека (`public/challenges/`) | Димензии | Состојба | Автор | Лиценца | Commons страница | Оригинален URL |");
lines.push("|---|---|---|---|---|---|---|---|---|---|");

rows.forEach(({ c, index, exists, dims, kb }) => {
  const dimsText = dims ? `${dims.w}×${dims.h}` : "—";
  const status = exists ? `✅ ${kb} KB` : "❌ НЕМА ЛОКАЛНА ДАТОТЕКА";
  // Author's own photos have no Commons source/original — mark with "—"
  // instead of emitting a broken "[извор](undefined)" link.
  const sourceText = c.image.sourceUrl ? `[извор](${c.image.sourceUrl})` : "— (авторска фотографија)";
  const originalText = c.image.originalUrl ? `[оригинал](${c.image.originalUrl})` : "—";
  lines.push(
    `| ${index + 1} | ${day(index)}/${round(index)} | ${c.nameMk} | \`${c.id}.jpg\` | ${dimsText} | ${status} | ${c.image.author} | ${c.image.license} | ${sourceText} | ${originalText} |`,
  );
});
lines.push("");
lines.push("## Технички детали");
lines.push("");
lines.push("- Полето `image.url` е локална патека: `/challenges/<id>.jpg` (датотеката е во `public/challenges/`).");
lines.push("- Полето `image.originalUrl` го чува точниот далечински URL за атрибуција и враќање.");
lines.push("- Атрибуцијата (автор · лиценца · Commons страница) се прикажува под фотографијата во играта.");
lines.push("");

writeFileSync("content/PHOTO-CATALOG.md", lines.join("\n") + "\n");
console.log(
  `wrote content/PHOTO-CATALOG.md: ${CHALLENGES.length} rows, ${missing.length} missing, ${low1000.length} under 1000px`,
);

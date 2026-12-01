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

const PLACEHOLDERS = new Set(["sv-bogorodica-perivlepta", "kokino", "makedonium", "vevchani", "golem-grad", "debarsko-ezero"]);
const day = (i: number) => Math.floor(i / 3) + 1;
const round = (i: number) => (i % 3) + 1;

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
lines.push("   - Ако сакаш да ажурираш и автор/лиценца (препорачано ако фотографијата не е твоја од Commons),");
lines.push("     промени ги само полињата `author` / `license` / `sourceUrl` за таа локација во `src/data/challenges.ts`.");
lines.push("4. Работи и наопаку: ако избришеш локална датотека, играта прикажува место-држач со грешка");
lines.push("   (атрибуцијата останува видлива).");
lines.push("");
lines.push("## Препораки за формат и димензии");
lines.push("");
lines.push("- Формат: JPG (може и PNG/WebP — ако сменеш extension, ажурирај го `url` полето во `src/data/challenges.ts`).");
lines.push("- Димензии: хоризонтална слика, ширина ≥ 1600 px (оригиналите на Commons се 1920 px).");
lines.push("- Приказот е `object-cover`, така что секој сооднос се прилагодува автоматски.");
lines.push("- Големина: идеално < 1,5 MB по датотека.");
lines.push("");
lines.push("## Како да ја вратиш оригиналната фотографија");
lines.push("");
lines.push("Секој запис во `src/data/challenges.ts` го чува оригиналниот далечински URL во полето `originalUrl`.");
lines.push("За повторно преземање: отвори го `originalUrl` (или Commons страницата `sourceUrl`) во прелистувач,");
lines.push("спушти се до „Original file“, симни го и прекопирај го врз локалната датотека со исто име.");
lines.push("");
lines.push("## Состојба: 36 оригинали преземени + 6 означени плацхолдери");
lines.push("");
lines.push("При преземањето, 9 од 42 далечински URL-и во старата датотека беа мртви (HTTP 404).");
lines.push("За 3 од нив фотографијата постои на Commons (погрешна беше само thumb-патеката) — преземени се");
lines.push("преку канонскиот URL: `markovi-kuli`, `lesnovski-manastir`, `tetovsko-kale`.");
lines.push("За останатите 6 Commons-датотеката која ја референцира записот воопшто НЕ постои:");
lines.push("`sv-bogorodica-perivlepta`, `kokino`, `makedonium`, `vevchani`, `golem-grad`, `debarsko-ezero`.");
lines.push("Играта и порано прикажуваше место-држач со грешка за нив. Наместо да се избере туѓа фотографија, за нив");
lines.push("се генерирани ЈАСНО ОЗНАЧЕНИ плацхолдер-слики (наслов „ФОТОГРАФИЈАТА НЕ Е ДОСТАПНА“). Одбери нова фотографија");
lines.push("од Commons, прекопирај ја врз плацхолдерот со исто име и ажурирај `sourceUrl`/`author`/`license`.");
lines.push("");
lines.push("## Табела на сите 42 локации");
lines.push("");
lines.push("| # | Ден/Рунда | Локација | Датотека (`public/challenges/`) | Димензии | Состојба | Автор | Лиценца | Commons страница | Оригинален URL |");
lines.push("|---|---|---|---|---|---|---|---|---|---|");

CHALLENGES.forEach((c, i) => {
  const file = "public" + c.image.url;
  const exists = existsSync(file);
  let dims = "—";
  let status = "❌ НЕМА ЛОКАЛНА ДАТОТЕКА";
  if (PLACEHOLDERS.has(c.id)) status = "⚠️ ПЛАЦХОЛДЕР (оригиналот не постои на Commons)";
  if (exists) {
    const buf = readFileSync(file);
    const d = jpegSize(buf);
    dims = d ? `${d.w}×${d.h}` : "?";
    const kb = Math.round(statSync(file).size / 1024);
    if (!PLACEHOLDERS.has(c.id)) status = `✅ ${kb} KB`;
  }
  lines.push(
    `| ${i + 1} | ${day(i)}/${round(i)} | ${c.nameMk} | \`${c.id}.jpg\` | ${dims} | ${status} | ${c.image.author} | ${c.image.license} | [извор](${c.image.sourceUrl}) | [оригинал](${c.image.originalUrl}) |`
  );
});
lines.push("");
lines.push("## Технички детали");
lines.push("");
lines.push("- Полето `image.url` сега е локална патека: `/challenges/<id>.jpg` (датуотеката е во `public/challenges/`).");
lines.push("- Полето `image.originalUrl` го чува точниот далечински URL кој порано беше во `url` (за атрибуција и враќање).");
lines.push("- Атрибуцијата (автор · лиценца · Commons страница) продолжува да се прикажува под фотографијата во играта.");
lines.push("");

writeFileSync("content/PHOTO-CATALOG.md", lines.join("\n") + "\n");
console.log("wrote content/PHOTO-CATALOG.md with", CHALLENGES.length, "rows");

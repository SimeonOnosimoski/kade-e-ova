/**
 * Browser verification for the round-isolation bug fix.
 * Run: node scripts/browser-verify.mjs  (server on :3789)
 */
import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "scripts/shots";
fs.mkdirSync(OUT, { recursive: true });

/** Round names in dataset order (day-major), from src/data/challenges.ts. */
const NAMES = [
  ["Камен Мост", "Мавровско Езеро", "Дуфски водопад"],
  ["Широк Сокак", "Самоилова тврдина", "Тресонче"],
  ["Скопско Кале", "Стоби", "Пешна"],
  ["„Св. Јован Канео“", "Хераклеја Линкестис", "Калишта"],
  ["Милениумски Крст", "Арабат Баба Теќе", "Лазарополе"],
  ["Кањон Матка", "Скопски аквадукт", "Галичник"],
  ["„Св. Наум“", "Кратово", "Мечкин Камен"],
  ["Перивлепта", "Бигорски манастир", "Старо Нагоричане"],
  ["Маркови Кули", "„Св. Спас“", "Лесновски манастир"],
  ["Кокино", "Мустафа-пашина џамија", "Тетовско Кале"],
  ["Македониум", "Црн Дрим", "Нерези"],
  ["Вевчани", "Плаошник", "Саат Кула"],
  ["Голем Град", "Галичица", "Тиквешко Езеро"],
  ["чаршија", "Дебарско Езеро", "Дојранско Езеро"],
  ["Антички театар", "Шарена џамија", "Камени Кукли"],
  ["Св. Софија", "Смоларски водопад", "Трескавец"],
  ["Цареви кули", "Беровско Езеро", "Јоаким Осоговски"],
];

let failures = 0;
function ok(cond, label) {
  console.log(`  ${cond ? "✓" : "✗ FAIL"} ${label}`);
  if (!cond) failures++;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });

await page.goto("http://localhost:3789/", { waitUntil: "networkidle" });
// Fresh state.
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: "networkidle" });

const markerCount = () => page.locator(".kade-marker").count();
const bodyText = () => page.locator("body").innerText();

// Which day is active? Header shows "Ден #NNN".
await page.waitForSelector(".leaflet-container", { timeout: 20000 });
const header = await bodyText();
const m = header.match(/Ден #(\d+)/);
const dn = m ? Number(m[1]) : NaN;
const group = Number.isFinite(dn)
  ? (((dn - 1) % NAMES.length) + NAMES.length) % NAMES.length
  : NaN;
const names = Number.isFinite(group) ? NAMES[group] : null;
console.log(`Active day: #${dn} → round names: ${names ? names.join(" / ") : "unknown"}`);

async function placeGuessAndSubmit(roundNo) {
  await page.waitForSelector(".leaflet-container", { timeout: 20000 });
  ok((await markerCount()) === 0, `Round ${roundNo} play: map starts with no markers`);
  const submitBtn = page.getByRole("button", { name: /Потврди го одговорот/ });
  ok(await submitBtn.isDisabled(), `Round ${roundNo} play: submit disabled before a guess`);
  const box = await page.locator(".leaflet-container").last().boundingBox();
  await page.mouse.click(box.x + box.width * (roundNo % 2 ? 0.35 : 0.6), box.y + box.height * (roundNo % 2 ? 0.6 : 0.4));
  await page.waitForTimeout(400);
  ok(!(await submitBtn.isDisabled()), `Round ${roundNo} play: submit enabled after click`);
  await submitBtn.click();
  await page.waitForSelector("text=Растојание", { timeout: 15000 });
}

async function assertResult(roundNo, prevNames) {
  const text = await bodyText();
  const shownName = names ? names[roundNo - 1] : null;
  ok((await markerCount()) === 2, `Round ${roundNo} result: exactly guess + correct marker (2)`);
  ok(text.includes(`Локација ${roundNo} / 3`), `Round ${roundNo} result: header says Локација ${roundNo} / 3`);
  if (shownName) {
    ok(text.includes(shownName), `Round ${roundNo} result: shows its own location ("${shownName}")`);
    for (const other of names) {
      if (other === shownName) continue;
      ok(!text.includes(other), `Round ${roundNo} result: does NOT reveal "${other}"`);
    }
  }
  for (const prev of prevNames) {
    ok(!text.includes(prev), `Round ${roundNo} result: does NOT show earlier round name "${prev}"`);
  }
  await page.screenshot({ path: `${OUT}/result-round-${roundNo}.png`, fullPage: true });
}

/* Round 1 */
await placeGuessAndSubmit(1);
await assertResult(1, []);

/* Test F: refresh while viewing round 1's result must restore it */
await page.reload({ waitUntil: "networkidle" });
await page.waitForSelector("text=Растојание", { timeout: 15000 });
const afterReload = await bodyText();
ok(afterReload.includes("Локација 1 / 3"), "After refresh: round 1 result restored");
if (names) ok(afterReload.includes(names[0]), 'After refresh: round 1 name still shown');
ok((await markerCount()) === 2, "After refresh: round 1 markers restored");
ok(names ? !afterReload.includes(names[1]) : true, "After refresh: round 2 still hidden");
await page.screenshot({ path: `${OUT}/result-round-1-after-refresh.png`, fullPage: true });

/* Continue to round 2 */
await page.getByRole("button", { name: /Следна локација/ }).click();
await page.waitForSelector("text=Потврди го одговорот", { timeout: 15000 });
ok((await markerCount()) === 0, "Round 2 play: previous round's markers gone");
ok(!(await page.getByRole("button", { name: /Потврди/ }).isDisabled()) === false, "Round 2 play: submit disabled");
const round2Text = await bodyText();
if (names) {
  ok(!round2Text.includes(names[0]), "Round 2 play: round 1 name not shown");
  ok(!round2Text.includes(names[2]), "Round 2 play: round 3 answer not shown");
}

/* Round 2 */
await placeGuessAndSubmit(2);
await assertResult(2, names ? [names[0]] : []);

/* Round 3 */
await page.getByRole("button", { name: /Следна локација/ }).click();
await page.waitForSelector("text=Потврди го одговорот", { timeout: 15000 });
ok((await markerCount()) === 0, "Round 3 play: map empty");
await placeGuessAndSubmit(3);
await assertResult(3, names ? [names[0], names[1]] : []);

/* Final summary */
await page.getByRole("button", { name: /финалниот резултат/ }).click();
await page.waitForSelector("text=/15.000|Дневен предизвик/", { timeout: 15000 });
const finalText = await bodyText();
ok(/дневен предизвик/i.test(finalText) && finalText.includes("Сподели резултат"), "Final daily summary shown");
await page.screenshot({ path: `${OUT}/daily-summary.png`, fullPage: true });

await browser.close();
console.log(failures === 0 ? "\nALL BROWSER CHECKS PASSED" : `\n${failures} BROWSER CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);

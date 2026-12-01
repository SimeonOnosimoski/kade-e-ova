import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const results = [];
const ok = (cond, label) => { results.push(`${cond ? "✓" : "✗ FAIL"} ${label}`); };

// 1. Game page: day-1 photo loads from local file
await page.goto("http://localhost:3789/", { waitUntil: "networkidle" });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: "networkidle" });
await page.waitForSelector("img[alt]", { timeout: 15000 });
const img = page.locator("img[alt]").first();
const src = await img.getAttribute("src");
const natural = await img.evaluate((el) => ({ w: el.naturalWidth, h: el.naturalHeight, complete: el.complete }));
ok(src.startsWith("/challenges/"), `photo served locally (src=${src})`);
ok(natural.w > 0, `photo rendered (${natural.w}x${natural.h})`);
ok(!src.includes("wikimedia"), "no wikimedia URL in main photo src");

// no remote image requests at any point
const remote = [];
page.on("request", (r) => { if (/wikimedia|upload\.wikipedia|commons\.wikimedia/.test(r.url())) remote.push(r.url()); });

// during play: license shown, author name NOT (anti-leak by design)
const playBody = await page.locator("body").innerText();
ok(playBody.includes("CC BY-SA 3.0"), "license visible during play");
ok(!playBody.includes("Adam Jones"), "author hidden during play (anti-leak, by design)");

// submit round 1 → result: full attribution (author + license + Commons link)
await page.locator(".leaflet-container").click({ position: { x: 400, y: 300 } });
await page.getByRole("button", { name: /Потврди го одговорот/ }).click();
await page.waitForSelector("text=Растојание", { timeout: 15000 });
const rsrc = await page.locator("img[alt]").first().getAttribute("src");
ok(rsrc.startsWith("/challenges/"), `result photo local (src=${rsrc})`);
const resBody = await page.locator("body").innerText();
ok(resBody.includes("Adam Jones"), "author shown after reveal");
ok(resBody.includes("CC BY-SA 3.0"), "license shown after reveal");
ok(resBody.includes("Wikimedia Commons"), "Commons source link shown after reveal");
ok(remote.length === 0, `zero remote image requests (${remote.length})`);

// 2. Placeholder image renders
await page.goto("http://localhost:3789/challenges/kokino.jpg", { waitUntil: "load" });
const pnat = await page.locator("img").last().evaluate((el) => el.naturalWidth);
ok(pnat > 0, `placeholder kokino.jpg renders (${pnat}px wide)`);

await page.screenshot({ path: "scripts/shots/photo-local-check.png", fullPage: false });
console.log(results.join("\n"));
const fails = results.filter((r) => r.includes("FAIL")).length;
console.log(fails === 0 ? "ALL PHOTO BROWSER CHECKS PASSED" : `${fails} CHECK(S) FAILED`);
await browser.close();
process.exit(fails === 0 ? 0 : 1);

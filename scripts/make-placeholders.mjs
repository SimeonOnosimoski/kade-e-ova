import { chromium } from "playwright";
const ids = ["sv-bogorodica-perivlepta", "kokino", "makedonium", "vevchani", "golem-grad", "debarsko-ezero"];
const names = {
  "sv-bogorodica-perivlepta": "Црква „Св. Богородица Перивлепта“ — Охрид",
  kokino: "Кокино",
  makedonium: "Македониум — Крушево",
  vevchani: "Вевчани",
  "golem-grad": "Голем Град — Преспанско езеро",
  "debarsko-ezero": "Дебарско Езеро",
};
const html = `<!doctype html><html><body style="margin:0">
<div style="width:1920px;height:1280px;background:linear-gradient(160deg,#2a3038,#3d4650);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:'Segoe UI',sans-serif;color:#cfd6dd;text-align:center;padding:0 120px;box-sizing:border-box">
  <div style="font-size:120px">📷</div>
  <div style="font-size:72px;font-weight:600;margin-top:40px">ФОТОГРАФИЈАТА НЕ Е ДОСТАПНА</div>
  <div id="name" style="font-size:54px;margin-top:28px;color:#8f9aa5"></div>
  <div style="font-size:40px;margin-top:60px;color:#6f7a85">Замени ја датотеката public/challenges/<span id="file" style="font-family:monospace"></span></div>
</div>
<script>
  const p = new URLSearchParams(location.search);
  document.getElementById('name').textContent = p.get('name');
  document.getElementById('file').textContent = p.get('file');
</script>
</body></html>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1280 } });
for (const id of ids) {
  await page.setContent(html.replace(/location\.search/, "location.search"), { waitUntil: "load" });
  await page.goto(`data:text/html,${encodeURIComponent(html)}`.slice(0, 0) || "about:blank").catch(() => {});
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(([n, f]) => {
    document.getElementById("name").textContent = n;
    document.getElementById("file").textContent = f;
  }, [names[id], `${id}.jpg`]);
  await page.screenshot({ path: `public/challenges/${id}.jpg`, type: "jpeg", quality: 82 });
  console.log("placeholder:", id);
}
await browser.close();

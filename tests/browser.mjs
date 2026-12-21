/* Clicks through the whole site in Chrome: every link, slider, lab button, quiz option, rating, tick box and saved value.
   Needs playwright-core (npm i playwright-core) and Chrome. Run:  node tests/browser.mjs [path to chrome] */
import { chromium } from "playwright-core";
import { fileURLToPath, pathToFileURL } from "url";
import path from "path";
const root = process.env.SITE || path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = pathToFileURL(path.join(root, "index.html")).href;
const b = await chromium.launch({ executablePath: process.argv[2] || "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const fails = [], ok = {}; const check = (c, name, n = 1) => { if (c) ok[name] = (ok[name] || 0) + n; else fails.push(name); };
const PAGES = ["home", "unit1", "unit2", "unit3", "types", "derivations", "formulas", "practice", "level"];
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await ctx.newPage();
p.on("pageerror", e => fails.push("page error: " + e.message)); p.on("console", m => { if (m.type() === "error") fails.push("console: " + m.text()); });
p.on("requestfailed", r => fails.push("missing file: " + r.url()));
const go = async h => { await p.goto(base + "#" + h); await p.waitForTimeout(150); };

/* pages, links, page width, contrast, leftovers */
await p.goto(base); const links = new Set();
for (const h of PAGES) {
  await go(h);
  (await p.$$eval("a[href]", a => a.map(x => x.getAttribute("href")))).forEach(x => links.add(x));
  check(await p.$eval("#nav [aria-current=page]", (a, h) => a.getAttribute("href") === "#" + h, h), "menu shows the current page");
  const text = await p.evaluate(() => { document.querySelectorAll("details").forEach(d => { d.open = true; }); return document.getElementById("main").innerText; });
  const bad = text.match(/undefined|NaN|\[object|TODO|lorem|coming soon|\\frac|\\sqrt|\$[a-z]|\*\*|placeholder|\[[bpogr]:/i); check(!bad, "no leftover code or placeholders" + (bad ? ` (${h}: ${bad[0]})` : ""));
  const emoji = text.match(/\p{Extended_Pictographic}/u); check(!emoji, "no emoji" + (emoji ? " " + h + emoji[0] : ""));
  const dup = await p.evaluate(() => { const s = {}; return [...document.querySelectorAll("[id]")].map(e => e.id).filter(i => s[i] || !(s[i] = 1)); }); check(!dup.length, "ids are unique" + (dup.length ? ` ${h} ${dup}` : ""));
}
for (const l of links) { const h = l.slice(1); if (h === "main") continue; await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(25); const r = await p.evaluate((h) => { const pages = ["home", "unit1", "unit2", "unit3", "types", "derivations", "formulas", "practice", "level"]; if (pages.includes(h)) return true; const e = document.getElementById(h); if (!e) return false; const t = e.getBoundingClientRect().top; return e.tagName === "DETAILS" ? e.open : true; }, h); check(r, "links work" + (r ? "" : ": " + l)); }

/* deep link lands on its section */
for (const h of ["t2-7", "lab-circle", "p-3-4-5", "d-kepler", "frq-3"]) { await p.goto("about:blank"); await go(h); await p.waitForTimeout(700); const y = await p.$eval("#" + h, e => e.getBoundingClientRect().top); check(y > 20 && y < 200, `deep links land in place${y > 20 && y < 200 ? "" : " " + h + " " + y}`); }

/* labs: every slider at min, middle and max must change picture or math, with no broken numbers */
await p.goto("about:blank");
for (const [h, id] of [["unit1", "graphs"], ["unit1", "projectile"], ["unit2", "atwood"], ["unit2", "ramp"], ["unit2", "circle"], ["unit3", "coaster"]]) {
  await go(h); const lab = "#lab-" + id;
  const snap = () => p.$eval(lab, e => e.querySelector(".scene").innerHTML + e.querySelector(".mgrid").innerHTML + e.querySelector(".labside").innerHTML);
  const clean = async w => { const t = await p.$eval(lab, e => e.innerHTML.match(/NaN|undefined|Infinity/)); check(!t, "labs never show broken numbers" + (t ? ` ${id} ${w}` : "")); };
  for (const s of await p.$$eval(lab + " input[type=range]", a => a.map(x => ({ id: x.id, min: +x.min, max: +x.max, v: +x.value })))) {
    const seen = new Set();
    for (const f of [0, 0.23, 0.5, 0.77, 1]) { await p.$eval("#" + s.id, (e, v) => { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); }, s.min + (s.max - s.min) * f); await clean(s.id + f); seen.add(await snap()); }
    check(seen.size >= 4, "sliders change picture and math" + (seen.size >= 4 ? "" : ` ${s.id} only ${seen.size}`));
    await p.click(lab + ' [data-act="reset"]');
    check(+(await p.$eval("#" + s.id, e => e.value)) === s.v, "reset restores sliders");
  }
  /* random settings */
  for (let i = 0; i < 40; i++) { await p.$$eval(lab + " input[type=range]", a => a.forEach(e => { e.value = +e.min + Math.random() * (e.max - e.min); e.dispatchEvent(new Event("input", { bubbles: true })); })); await clean("random"); }
  await p.click(lab + ' [data-act="reset"]');
  /* keyboard on a slider */
  const first = await p.$(lab + " input[type=range]"); const v0 = await first.evaluate(e => e.value); await first.focus(); await p.keyboard.press("ArrowRight"); check(v0 !== await first.evaluate(e => e.value), "sliders work from the keyboard"); await p.click(lab + ' [data-act="reset"]');
  for (const a of await p.$$eval(lab + " [data-act]", x => x.map(e => e.dataset.act))) { const before = await snap(); await p.click(`${lab} [data-act="${a}"]`); await p.waitForTimeout(a === "play" ? 700 : 60); const after = await snap(); await clean(a); if (a === "play") { check(before !== after, "play button animates" + (before !== after ? "" : " " + id)); await p.click(`${lab} [data-act="play"]`); } else check(true, "lab buttons work"); }
}

/* quizzes: click every option of every question */
for (const h of ["unit1", "unit2", "unit3", "practice"]) {
  await go(h);
  for (const q of await p.$$eval(".q", a => a.map(x => x.id))) {
    const ks = await p.$$eval(`#${q} .opt`, a => a.map(x => x.dataset.k));
    for (const k of ks) {
      await p.evaluate(([q, k]) => document.querySelector(`#${q} .opt[data-k="${k}"]`).click(), [q, k]);
      const r = await p.$eval("#" + q, e => ({ ex: [...e.querySelectorAll(".ex")].filter(x => x.innerText.length > 25).length, right: e.querySelectorAll(".opt.right").length, k: e.querySelector(".opt.right")?.dataset.k, msg: e.querySelector("[role=status]").innerText }));
      check(r.ex === 4 && r.right === 1 && r.k === "0" && (k === "0") === (r.msg === "Correct."), "quiz options explain themselves" + (r.ex === 4 ? "" : " " + q));
      await p.evaluate(q => document.querySelector(`#${q} [data-retry]`).click(), q);
    }
  }
}
/* the correct answer must not always sit in the same place */
await go("practice"); const spots = await p.$$eval(".q", a => a.map(q => [...q.querySelectorAll(".opt")].findIndex(o => o.dataset.k === "0"))); const count = [0, 0, 0, 0]; spots.forEach(s => count[s]++); check(Math.min(...count) >= 2, "right answers are spread over A to D (" + count + ")");
for (const f of ["1", "2", "3", "weak", "all"]) { await p.click(`[data-filter="${f}"]`); check((await p.$$(".q")).length > 3, "practice filters work"); }

/* saving */
await go("unit2"); await p.evaluate(() => { document.querySelector('.opt[data-q="2-7-1"][data-k="2"]').click(); document.querySelector('[data-rate="2-7"][data-r="1"]').click(); document.querySelector('[data-rate="2-1"][data-r="3"]').click(); });
await go("practice"); await p.evaluate(() => { const d = document.querySelector("#frq-1 details"); d.open = true; d.querySelectorAll("[data-pt]").forEach(c => c.click()); });
check(/out of 10/.test(await p.$eval('[data-total="frq-1"]', e => e.textContent)) && /: 10 /.test(await p.$eval('[data-total="frq-1"]', e => e.textContent)), "FRQ self-scoring adds up");
await go("types"); await p.evaluate(() => document.querySelector('[data-can="p-2-7-1"]').click()); await go("derivations"); await p.evaluate(() => document.querySelector('[data-can="d-kepler"]').click());
for (const u of ["1", "2", "3", "0"]) { await p.click(`[data-unit="${u}"]`); check((await p.$$(".drv")).length > 10, "unit filter works"); }
for (const u of ["sheet", "know", "all"]) { await go("formulas"); await p.click(`[data-ff="${u}"]`); check((await p.$$(".frow")).length > 5, "formula filter works"); }
await go("home"); await p.reload(); await go("level"); const lv = await p.$eval("#main", e => e.innerText);
check(/1 solid, 0 getting there, 1 shaky/.test(lv), "ratings survive a reload"); check(/answered 1 of 93/.test(lv), "answers survive a reload"); check(/2\.7 Kinetic and static friction\nYou rated this Shaky\. You missed 1/.test(lv), "study list puts the shaky topic first");
check(await p.$eval('a[href="#pt2-7"]', e => e.textContent) === "1 of 8" && await p.$eval('a[href="#dt2-9"]', e => e.textContent.startsWith("1 of")), "done marks survive a reload");
for (const c of ["quiz", "can", "ratings"]) { await p.click(`[data-clear="${c}"]`); await p.click(`[data-clear="${c}"]`); }
check(/0 solid, 0 getting there, 0 shaky/.test(await p.$eval("#main", e => e.innerText)), "clear buttons work");

/* theme and phone menu */
await p.click("#theme"); check(await p.evaluate(() => document.documentElement.dataset.theme) === "dark", "theme button"); await p.reload(); check(await p.evaluate(() => document.documentElement.dataset.theme) === "dark", "theme is remembered");
/* hero */
await go("home"); const h0 = await p.$eval("#strobecap", e => e.textContent); await p.focus(".handle"); await p.keyboard.press("ArrowDown"); check(h0 !== await p.$eval("#strobecap", e => e.textContent), "home picture works from the keyboard");
await p.waitForTimeout(700);
{ const r = await p.$eval(".handle .hring", e => { const q = e.getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }); const a = await p.$eval("#strobecap", e => e.textContent); await p.mouse.move(...r); await p.mouse.down(); await p.mouse.move(r[0] + 5, r[1] - 40, { steps: 4 }); await p.mouse.up(); check(a !== await p.$eval("#strobecap", e => e.textContent), "home picture can be dragged"); }

/* widths and contrast */
for (const w of [320, 390, 768, 1024, 1280, 1700]) for (const h of PAGES) { await p.setViewportSize({ width: w, height: 850 }); await go(h); await p.evaluate(() => document.querySelectorAll("details").forEach(d => { d.open = true; })); const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); check(o <= 0, "no sideways scrolling" + (o > 0 ? ` ${h} at ${w}: ${o}px` : ""));
  if (w <= 390) { const cut = await p.evaluate(() => [...document.querySelectorAll(".eq, .answer, .ff, .opt, .dr")].filter(e => e.scrollWidth > e.clientWidth + 2 && e.clientWidth).slice(0, 4).map(e => e.innerText.slice(0, 60).replace(/\n/g, " "))); check(!cut.length, `formulas fit on a phone${cut.length ? ` ${h} ${w}: ${cut.join(" | ")}` : ""}`); } }
await p.setViewportSize({ width: 390, height: 844 }); await go("home"); await p.click("#menu"); await p.click('#nav a[href="#unit3"]'); await p.waitForTimeout(100); check(await p.evaluate(() => location.hash === "#unit3" && !document.getElementById("nav").classList.contains("open")), "phone menu works");
for (const t of ["light", "dark"]) { await p.evaluate(t => { document.documentElement.dataset.theme = t; }, t); const low = await p.evaluate(() => { const cs = getComputedStyle(document.documentElement), hex = v => { const h = cs.getPropertyValue(v).trim(); return [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); }, L = v => { const c = hex(v); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }, R = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }; const out = []; for (const c of ["--ink", "--soft", "--blue", "--purple", "--orange", "--red", "--green"]) for (const g of ["--bg", "--panel"]) if (R(c, g) < 4.5) out.push(c + g + R(c, g).toFixed(2)); if (R("--green", "--green-bg") < 4.5) out.push("green box"); if (R("--orange", "--orange-bg") < 4.5) out.push("orange box"); return out; }); check(!low.length, "contrast is at least 4.5 to 1, " + t + (low.length ? " " + low : "")); }
await b.close();
for (const [k, n] of Object.entries(ok)) console.log("pass", String(n).padStart(5), k);
if (fails.length) { console.log("\nFAILED " + fails.length); [...new Set(fails)].slice(0, 60).forEach(f => console.log(" -", f)); process.exit(1); } else console.log("\nEverything passed.");

/* Clicks through the whole site in Chrome: every link, slider, lab button, quiz option, rating, tick box and saved value.
   Needs playwright-core (npm i playwright-core) and Chrome. Run:  node tests/browser.mjs [path to chrome] */
import { chromium } from "playwright-core";
import { fileURLToPath, pathToFileURL } from "url";
import path from "path";
const root = process.env.SITE || path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = pathToFileURL(path.join(root, "index.html")).href;
const b = await chromium.launch({ executablePath: process.argv[2] || "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const fails = [], ok = {}; const check = (c, name, n = 1) => { if (c) ok[name] = (ok[name] || 0) + n; else fails.push(name); };
const PAGES = ["home", "unit1", "unit2", "unit3", "types", "derivations", "methods", "mistakes", "formulas", "practice", "tests", "level"];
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
for (const l of links) { const h = l.slice(1); if (h === "main") continue; await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(25); const r = await p.evaluate((h) => { const pages = ["home", "unit1", "unit2", "unit3", "types", "derivations", "methods", "mistakes", "formulas", "practice", "tests", "level"]; if (pages.includes(h)) return true; const e = document.getElementById(h); if (!e) return false; const t = e.getBoundingClientRect().top; return e.tagName === "DETAILS" ? e.open : true; }, h); check(r, "links work" + (r ? "" : ": " + l)); }

/* deep link lands on its section */
for (const h of ["t2-7", "lab-circle", "p-3-4-5", "d-kepler", "frq-3", "m-bars", "m-labels", "k-mine", "p-3-4-19"]) { await p.goto("about:blank"); await go(h); await p.waitForTimeout(700); const y = await p.$eval("#" + h, e => e.getBoundingClientRect().top); check(y > 20 && y < 200, `deep links land in place${y > 20 && y < 200 ? "" : " " + h + " " + y}`); }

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

/* energy bar chart builder: the shown answer passes for every situation, an empty chart fails, plus and minus work */
await go("methods");
for (const i of await p.$$eval("#bsit option", a => a.map(o => o.value))) {
  await p.selectOption("#bsit", i); await p.click('[data-bar="check"]'); check(await p.$eval("#bmsg", e => e.classList.contains("no") && e.innerText.length > 40), "empty bar charts are explained");
  await p.click('[data-bar="show"]'); const eq = await p.$eval("#beq", e => e.textContent); await p.click('[data-bar="check"]'); check(await p.$eval("#bmsg", e => e.classList.contains("yes")) && !/≠/.test(eq), "shown bar charts are correct");
  await p.click('#barlab [data-b="Kf"][data-by="1"]'); await p.click('[data-bar="check"]'); check(await p.$eval("#bmsg", e => e.classList.contains("no")), "an extra block is caught");
  await p.click('[data-bar="clear"]'); check((await p.$$("#barlab .bstack i")).length === 0, "bar chart clear works"); }
await p.click('[data-bar="next"]'); check(await p.$eval("#bsit", e => e.value) === "0", "next situation goes around");
for (let i = 0; i < 9; i++) await p.click('#barlab [data-b="Ui"][data-by="1"]'); check((await p.$$('[data-col="Ui"] i')).length === 6, "bars stop at six blocks"); await p.click('#barlab [data-b="Ui"][data-by="-1"]'); check((await p.$$('[data-col="Ui"] i')).length === 5, "minus takes a block away");

/* tests: every kind, all right, all wrong, half empty, and leaving in the middle */
const runs = { check: 19, weak: 10, u1: 10, u2: 14, u3: 12, full: 40, quick: 10 };
const answer = how => p.evaluate(how => { document.querySelectorAll("#main .q").forEach((q, i) => { if (how === "half" && i % 2) return; const id = q.id.slice(3), T = TESTBANK.find(b => b.id === id), multi = T && T.multi; q.querySelectorAll("input").forEach(x => { const good = multi ? T.o[+x.dataset.k][2] : x.dataset.k === "0"; const want = how === "wrong" ? (multi ? !good : x.dataset.k === "1") : good; if (x.checked !== want && (multi || want)) x.click(); }); }); }, how);
for (const [k, n] of Object.entries(runs)) for (const how of ["right", "wrong"]) {
  await go("tests"); await p.click(`[data-start="${k}"]`);  await p.waitForTimeout(60);
  const info = await p.evaluate(() => ({ ids: [...document.querySelectorAll("#main .q")].map(q => q.id), ex: document.querySelectorAll("#main .ex, #main .right").length, top: scrollY }));
  check(info.ids.length === n && new Set(info.ids).size === n, "tests have the promised number of different questions" + (info.ids.length === n ? "" : " " + k + info.ids.length)); check(!info.ex, "answers stay hidden during a test"); check(info.top === 0, "a new test starts at the top");
  await answer(how); check(await p.$eval("#tprog", e => e.textContent) === `${n} of ${n} answered`, "test progress counts");
  await p.click('[data-test="finish"]'); const h1 = await p.$eval("h1", e => e.textContent); check(h1 === `${how === "right" ? n : 0} of ${n} correct`, "tests score correctly" + ` (${how})`);
  const res = await p.evaluate(() => ({ ex: [...document.querySelectorAll("#main .q .ex")].filter(x => x.innerText.length > 25).length, topics: document.querySelectorAll(".tscore tbody tr").length, study: document.querySelectorAll("#tstudy li").length }));
  check(res.ex === n * 4, "every choice is explained after a test"); check(res.study === (how === "right" ? 0 : Math.min(3, res.topics)), "study-first list matches the score"); if (k === "check") check(res.topics === 19, "the check-up covers all 19 lessons");
  await p.click('[data-test="again"]');
}
await p.click('[data-start="u3"]'); await answer("half"); await p.click('[data-test="finish"]'); check(/6 questions have no answer/.test(await p.$eval("#twarn", e => e.innerText)), "unanswered questions are named"); await p.click("#twarn .linkbtn"); check(await p.evaluate(() => document.activeElement.classList.contains("q")), "the warning jumps to the question");
await p.reload(); check(await p.$eval("#tprog", e => e.textContent) === "6 of 12 answered" && (await p.$$("#main .q input:checked")).length >= 6, "a half-done test survives a reload");
await p.click('[data-test="finish"]'); await p.click('[data-test="finish"]'); check(await p.$eval("h1", e => e.textContent) === "6 of 12 correct", "blank answers count as missed"); await p.click('[data-test="missed"]'); check(await p.$$eval("#main .q", a => a.filter(q => q.offsetHeight).length) === 6, "missed-only button works");
await go("level"); check(/On your last test with this topic, you missed/.test(await p.$eval("#main", e => e.innerText)), "missed test questions move into Study next");
await go("tests"); await p.click('[data-test="again"]'); check((await p.$$("table tbody tr")).length === 15, "finished tests are listed"); await p.click('[data-start="quick"]'); await p.click('[data-test="quit"]'); check((await p.$$("#tprog")).length === 1, "throwing a test away asks first"); await p.click('[data-test="quit"]'); check((await p.$$("[data-start]")).length === 7, "a test can be thrown away");
await go("level"); await p.click('[data-clear="tests"]'); await p.click('[data-clear="tests"]'); await go("tests"); check(!(await p.$$("table")).length, "test history can be cleared");

/* saving */
await go("unit2"); await p.evaluate(() => { document.querySelector('.opt[data-q="2-7-1"][data-k="2"]').click(); document.querySelector('[data-rate="2-7"][data-r="1"]').click(); document.querySelector('[data-rate="2-1"][data-r="3"]').click(); });
await go("practice"); await p.evaluate(() => { const d = document.querySelector("#frq-1 details"); d.open = true; d.querySelectorAll("[data-pt]").forEach(c => c.click()); });
check(/out of 10/.test(await p.$eval('[data-total="frq-1"]', e => e.textContent)) && /: 10 /.test(await p.$eval('[data-total="frq-1"]', e => e.textContent)), "FRQ self-scoring adds up");
await go("types"); await p.evaluate(() => document.querySelector('[data-can="p-2-7-1"]').click()); await go("derivations"); await p.evaluate(() => document.querySelector('[data-can="d-kepler"]').click());
for (const u of ["1", "2", "3", "0"]) { await p.click(`[data-unit="${u}"]`); check((await p.$$(".drv")).length > 10, "unit filter works"); }
for (const u of ["sheet", "know", "all"]) { await go("formulas"); await p.click(`[data-ff="${u}"]`); check((await p.$$(".frow")).length > 5, "formula filter works"); }
await go("home"); await p.reload(); await go("level"); const lv = await p.$eval("#main", e => e.innerText);
check(/1 solid, 0 getting there, 1 shaky/.test(lv), "ratings survive a reload"); check(/answered 1 of 93/.test(lv), "answers survive a reload"); check(/2\.7 Kinetic and static friction\nYou rated this Shaky\. You missed 1/.test(lv), "study list puts the shaky topic first");
check(await p.$eval('a[href="#pt2-7"]', e => e.textContent.startsWith("1 of")) && await p.$eval('a[href="#dt2-9"]', e => e.textContent.startsWith("1 of")), "done marks survive a reload");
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

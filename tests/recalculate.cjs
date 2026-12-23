/* Recalculates the arithmetic printed on the site.
   Run:  node tests/recalculate.cjs
   Every math line of the form  something = numbers = numbers  is turned into code, worked out, and both sides compared. */
const fs = require("fs"), path = require("path");
global.window = global;
const js = path.join(__dirname, "..", "js");
for (const f of ["text.js", "draw.js", "unit1.js", "unit2a.js", "unit2b.js", "unit3.js", "practice.js", "derive.js", "derive2.js", "types1.js", "types2.js", "types3.js", "testbank.js", "classwork.js"]) (0, eval)(fs.readFileSync(path.join(js, f), "utf8"));
global.math = window.math; global.rich = window.rich;

/* one side of an equation -> a number, or null if it still has letters in it */
function value(s) {
  let r = s.replace(/~kW/g, " × 1000").replace(/½/g, "0.5").replace(/¼/g, "0.25").replace(/¾/g, "0.75");
  for (let i = 0; i < 9; i++) r = r.replace(/\\[bprgo]\{((?:[^{}]|\{[^{}]*\}|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g, "$1");
  r = r.replace(/\\t\{[^}]*\}/g, "").replace(/~[^\s{}(),=;|\[\]]+/g, " ").replace(/(\d),(\d{3})/g, "$1$2").replace(/−/g, "-").replace(/×/g, "*").replace(/[\[]/g, "(").replace(/[\]]/g, ")").replace(/π/g, "(PI)");
  for (let i = 0; i < 9; i++) r = r.replace(/\\frac\{((?:[^{}]|\{[^{}]*\}|\{(?:[^{}]|\{[^{}]*\})*\})*)\}\{((?:[^{}]|\{[^{}]*\}|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g, "(($1)/($2))").replace(/\\sqrt\{((?:[^{}]|\{[^{}]*\}|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g, "(SQRT($1))");
  r = r.replace(/\\tan\^\{-1\}\s*/g, "ATAN").replace(/\\(sin|cos|tan)\s*([\d.]+)°/g, (_, f, a) => `(${f.toUpperCase()}(${a}))`).replace(/°/g, "");
  r = r.replace(/²/g, "^2").replace(/³/g, "^3").replace(/\^\{([^}]*)\}/g, "**($1)").replace(/\^(-?\d)/g, "**($1)").replace(/[.,;]\s*$/, "").replace(/\s+/g, " ").trim();
  if (!r || !/\d/.test(r) || /[a-zA-Zα-ωΔΣ\\{}<>≤≈…:∥⊥]/.test(r.replace(/PI|SQRT|ATAN|SIN|COS|TAN/g, ""))) return null;
  r = r.replace(/(\d|\))\s*(?=\(|ATAN)/g, (m, a) => a + "*").replace(/\*\*\*\(/g, "**(").replace(/\)\s*(?=\d)/g, ")*").replace(/\*\* ?\*\(/g, "**(");
  r = r.replace(/-(\d+(?:\.\d+)?)\*\*/g, "-1*$1**").replace(/-\(/g, "-1*(");
  const d = Math.PI / 180;
  try { const v = Function("PI", "SQRT", "ATAN", "SIN", "COS", "TAN", "return (" + r + ")")(Math.PI, Math.sqrt, x => Math.atan(x) / d, x => Math.sin(x * d), x => Math.cos(x * d), x => Math.tan(x * d)); return Number.isFinite(v) ? v : null; } catch (e) { return undefined; }
}
let checked = 0; const bad = [], odd = [];
function lineCheck(src, where) {
  for (const m of src.matchAll(/\$([^$]+)\$/g)) {
    const parts = m[1].split(/[=≈]/); if (parts.length < 2) continue;
    const vals = parts.map(value);
    vals.forEach((v, i) => { if (v === undefined) odd.push(where + " :: " + parts[i]); });
    const nums = vals.filter(v => typeof v === "number"); if (nums.length < 2) continue;
    checked++;
    const a = nums[0]; nums.slice(1).forEach(b => { if (Math.abs(a - b) > Math.max(0.025 * Math.max(Math.abs(a), Math.abs(b)), Math.abs(b) >= 1 && Math.abs(b) < 10 ? 0.0501 : 0) + 1e-9) bad.push(`${where} :: ${m[1]}  -> ${a} vs ${b}`); });
  }
}
function walk(p, where) { [...p.steps].forEach(s => s.slice(1).forEach(x => lineCheck(x, where + " > " + s[0]))); lineCheck(p.ans || "", where + " > answer"); lineCheck(p.why || "", where + " > why"); }
for (const l of LESSONS) { l.problems.forEach(p => walk(p, l.n + " " + p.title)); l.points.concat(l.idea, l.analogy).forEach(x => lineCheck(x, l.n + " points")); l.quiz.forEach((q, i) => q.o.forEach(o => { lineCheck(o[0], l.n + " quiz " + i); lineCheck(o[1], l.n + " quiz " + i); })); }
for (const t of TYPES) if (t.prob) walk(t.prob, t.id + " " + t.name);
for (const q of PRACTICE) q.o.forEach(o => { lineCheck(o[0], q.id); lineCheck(o[1], q.id); });
for (const q of TESTBANK) { q.o.forEach(o => { lineCheck(o[0], q.id); lineCheck(o[1], q.id); }); if (q.o.length !== 4 || q.multi && !q.o.some(o => o[2])) bad.push("test question " + q.id + " is not set up right"); }
/* bar charts: the stored answer must pass, and breaking any one bar must fail */
BARSITS.forEach((s, i) => { checked++; if (checkBars(i, barAnswer(i)).length) bad.push("bar chart answer: " + s.name); for (const k of Object.keys(barAnswer(i))) { const v = barAnswer(i); v[k] += 1; if (!checkBars(i, v).length) bad.push("bar chart accepts a wrong " + k + ": " + s.name); } });
for (const l of LESSONS) if (!ABLE[l.id]) bad.push("no goals for " + l.id);
for (const f of FRQS) f.sol.forEach(s => walk(s, f.id + " " + s.l));
/* the labs' physics against answers worked out by hand */
(0, eval)(fs.readFileSync(path.join(js, "labs.js"), "utf8"));
const P = LABPHYS, near = (name, got, want, tol = 0.005) => { checked++; if (Math.abs(got - want) > tol * Math.abs(want) + 1e-6) bad.push(`lab ${name}: ${got} should be ${want}`); };
{ const q = P.proj({ v0: 20, th: 30, h: 15 }); near("projectile time", q.T, 3); near("projectile range", q.R, 51.96); near("projectile height", q.H, 20); near("projectile level range", P.proj({ v0: 20, th: 45, h: 0 }).R, 40); }
{ const q = P.atw({ m1: 5, m2: 3, us: 0.3, uk: 0.2 }); near("table a", q.a, 2.5); near("table tension", q.T, 22.5); const e = P.atw({ m1: 5, m2: 1.5, us: 0.3, uk: 0.2 }); near("table at the limit a", e.a, 0); near("table at the limit friction", e.fr, 15); near("table below the limit friction", P.atw({ m1: 5, m2: 1, us: 0.3, uk: 0.2 }).fr, 10); }
{ const q = P.rampPhys({ th: 30, m: 5, us: 0.5, uk: 0.25 }); near("ramp a", q.a, 2.8349); near("ramp a, other mass", P.rampPhys({ th: 30, m: 20, us: 0.5, uk: 0.25 }).a, 2.8349); near("ramp at the limit a", P.rampPhys({ th: Math.atan(0.5) * 180 / Math.PI, m: 5, us: 0.5, uk: 0.25 }).a, 0); near("ramp at rest friction", P.rampPhys({ th: 20, m: 5, us: 0.5, uk: 0.25 }).fr, 17.101); }
{ const q = P.circPhys({ m: 0.5, r: 0.6, v: 5 }); near("circle top", q.Tt, 15.833); near("circle bottom", q.Tb, 45.833); near("circle 6mg", q.Tb - q.Tt, 30); near("circle slowest", q.vmin, 2.4495); const s = { m: 0.5, r: 0.6, v: 1 }, qs = P.circPhys(s), f = P.circPath(s).find(z => z.free); near("circle slack angle", f.y / s.r, (qs.vb2 - 2 * 10 * s.r) / (3 * 10 * s.r), 0.01); }
{ const c = P.coast({ h1: 45, h2: 25, m: 500, f: 0 }), at = x => c.pts.find(p => p.x >= x - 1e-9); near("coaster valley", Math.sqrt(2 * at(50).K / 500), 30); near("coaster hill", Math.sqrt(2 * at(85).K / 500), 20); const r = P.coast({ h1: 45, h2: 25, m: 500, f: 600 }); r.pts.forEach(p => { if (Math.abs(p.K + p.U + p.Q - r.E) > 1e-6) bad.push("coaster energy does not add up"); }); near("coaster too low", P.coast({ h1: 20, h2: 30, m: 500, f: 0 }).pts[P.coast({ h1: 20, h2: 30, m: 500, f: 0 }).stop].y, 20, 0.01); }
/* friction must not stop the coaster on the flat top: 500 N clears the second hill, 950 N does not */
{ const c = f => P.coast({ h1: 45, h2: 25, m: 500, f }); if (c(50).stop !== null || c(500).stop !== null) bad.push("coaster stops too early with friction"); const s = c(950); if (s.stop === null || s.at.x < 50 || s.at.x > 90) bad.push("coaster should stop on the second hill"); near("coaster stop energy", s.at.U + s.at.Q, s.E, 0.01); if (P.coast({ h1: 10, h2: 5, m: 100, f: 1500 }).rolls) bad.push("coaster should not roll"); }
console.log(`Lessons ${LESSONS.length}, derivations ${DERIV.length}, problem types ${TYPES.length} (${TYPES.filter(t => t.prob).length} new), lines recalculated: ${checked}`);
console.log(bad.length ? "MISMATCHES:\n" + bad.join("\n") : "Every line agrees to within rounding (2.5%).");
if (odd.length) console.log("Could not read:\n" + odd.join("\n"));
process.exitCode = bad.length ? 1 : 0;

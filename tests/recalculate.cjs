/* Recalculates the arithmetic printed on the site.
   Run:  node tests/recalculate.cjs
   Every math line of the form  something = numbers = numbers  is turned into code, worked out, and both sides compared. */
const fs = require("fs"), path = require("path");
global.window = global;
const js = path.join(__dirname, "..", "js");
for (const f of ["text.js", "draw.js", "unit1.js", "unit2a.js", "unit2b.js", "unit3.js", "practice.js", "derive.js", "types1.js", "types2.js"]) (0, eval)(fs.readFileSync(path.join(js, f), "utf8"));
global.math = window.math; global.rich = window.rich;

/* one side of an equation -> a number, or null if it still has letters in it */
function value(s) {
  let r = s.replace(/~kW/g, " × 1000");
  for (let i = 0; i < 9; i++) r = r.replace(/\\[bprgo]\{((?:[^{}]|\{[^{}]*\}|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g, "$1");
  r = r.replace(/\\t\{[^}]*\}/g, "").replace(/~[^\s{}(),=;|\[\]]+/g, " ").replace(/(\d),(\d{3})/g, "$1$2").replace(/−/g, "-").replace(/×/g, "*").replace(/[\[]/g, "(").replace(/[\]]/g, ")").replace(/π/g, "(PI)");
  for (let i = 0; i < 9; i++) r = r.replace(/\\frac\{((?:[^{}]|\{[^{}]*\}|\{(?:[^{}]|\{[^{}]*\})*\})*)\}\{((?:[^{}]|\{[^{}]*\}|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g, "(($1)/($2))").replace(/\\sqrt\{((?:[^{}]|\{[^{}]*\}|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g, "(SQRT($1))");
  r = r.replace(/\\tan\^\{-1\}\s*/g, "ATAN").replace(/\\(sin|cos|tan)\s*([\d.]+)°/g, (_, f, a) => `(${f.toUpperCase()}(${a}))`).replace(/°/g, "");
  r = r.replace(/²/g, "^2").replace(/³/g, "^3").replace(/\^\{([^}]*)\}/g, "**($1)").replace(/\^(-?\d)/g, "**($1)").replace(/[.,;]\s*$/, "").replace(/\s+/g, " ").trim();
  if (!r || !/\d/.test(r) || /[a-zA-Zα-ωΔΣ\\{}<>≤≈…:∥⊥]/.test(r.replace(/PI|SQRT|ATAN|SIN|COS|TAN/g, ""))) return null;
  r = r.replace(/(\d|\))\s*(?=\(|ATAN)/g, (m, a) => a + "*").replace(/\*\*\*\(/g, "**(").replace(/\)\s*(?=\d)/g, ")*").replace(/\*\* ?\*\(/g, "**(");
  r = r.replace(/-(\d+(?:\.\d+)?)\*\*/g, "-1*$1**").replace(/-\(/g, "-1*(");
  r = r.replace(/½/g, "0.5").replace(/¼/g, "0.25").replace(/¾/g, "0.75");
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
for (const f of FRQS) f.sol.forEach(s => walk(s, f.id + " " + s.l));
console.log(`Lessons ${LESSONS.length}, derivations ${DERIV.length}, problem types ${TYPES.length} (${TYPES.filter(t => t.prob).length} new), lines recalculated: ${checked}`);
console.log(bad.length ? "MISMATCHES:\n" + bad.join("\n") : "Every line agrees to within rounding (2.5%).");
if (odd.length) console.log("Could not read:\n" + odd.join("\n"));
process.exitCode = bad.length ? 1 : 0;

/* app.js: pages, menu, quizzes, ratings and saving. Everything is saved in this browser only. */
(function () {
  "use strict";
  const { svg, txt, line, circ, arr } = D;
  const main = document.getElementById("main"), nav = document.getElementById("nav"), menu = document.getElementById("menu"), themeBtn = document.getElementById("theme");
  document.body.insertAdjacentHTML("beforeend", HATCH);

  /* ---------- saving ---------- */
  const KEY = "ap1-study";
  /* progress saved under an earlier key name: find it by its ending so it carries over */
  const oldKey = suffix => { try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k !== "ap1-" + suffix && k.endsWith("-" + suffix)) return k; } } catch (e) { /* storage blocked */ } return null; };
  let store = { ratings: {}, quiz: {}, frq: {}, can: {} };
  let canSave = true;
  try { const raw = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem(oldKey("ap1") || KEY) || "null"); if (raw) store = Object.assign(store, raw); } catch (e) { canSave = false; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { canSave = false; } }

  const UNITS = {
    1: { name: "Kinematics", weight: "10 to 15%", line: "How to describe motion with words, graphs and equations, before asking what causes it." },
    2: { name: "Force and Translational Dynamics", weight: "18 to 23%", line: "Why motion changes: forces, free body diagrams, Newton's laws, gravity, friction, springs and circles." },
    3: { name: "Work, Energy, and Power", weight: "18 to 23%", line: "A shortcut around forces: follow the energy from start to finish. This is what my class is on now." }
  };
  const RATES = [null, "Shaky", "Getting there", "Solid"];
  const byId = id => LESSONS.find(l => l.id === id);
  const hash = s => { let x = 7; for (let i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) >>> 0; return x; };
  const mark = r => `<span class="mark r${r || 0}" aria-hidden="true"></span>`;

  /* ---------- quiz ---------- */
  const QUIZ = {};
  LESSONS.forEach(l => l.quiz.forEach((q, i) => { QUIZ[`${l.id}-${i + 1}`] = Object.assign({ topic: l.id }, q); }));
  PRACTICE.forEach(q => { QUIZ[q.id] = q; });
  /* the first option in the data is right; show the options in a fixed shuffled order */
  function order(id, q) { return (q || QUIZ[id]).o.map((_, i) => i).sort((a, b) => hash(id + "x" + a * 7919) % 1009 - hash(id + "x" + b * 7919) % 1009 || a - b); }
  function quizHTML(id, num, meta) {
    const q = QUIZ[id], pick = store.quiz[id], done = pick !== undefined;
    const opts = order(id).map((k, pos) => {
      const right = k === 0, picked = k === pick;
      const ex = done ? `<span class="ex"><span class="tag">${right ? (picked ? "Correct, your answer." : "Correct answer.") : (picked ? "Your answer, not correct." : "Not correct.")}</span> ${rich(q.o[k][1])}</span>` : "";
      return `<button type="button" class="opt${done && right ? " right" : ""}${picked ? " picked" : ""}" data-q="${id}" data-k="${k}"${done ? " disabled" : ""}><span class="ltr">${"ABCD"[pos]}</span><span>${rich(q.o[k][0])}</span>${ex}</button>`;
    }).join("");
    return `<fieldset class="q" id="q-${id}" data-num="${num}">${meta ? `<p class="qmeta">${meta}</p>` : ""}<legend>${num}. ${rich(q.q)}</legend>${q.fig ? `<div class="fig"><div class="figscroll">${q.fig()}</div></div>` : ""}<div class="opts">${opts}</div>
      <div class="qfoot"><p role="status">${done ? (pick === 0 ? "Correct." : "Not this time. Read why above.") : ""}</p>${done ? `<button type="button" class="linkbtn" data-retry="${id}">Try again</button>` : ""}</div></fieldset>`;
  }
  function metaFor(id) { const q = QUIZ[id]; if (id[0] !== "m") return ""; const l = byId(q.topic); return `Topic ${l.n}: <a href="#t${l.id}">${l.title}</a>`; }
  function redrawQuiz(id, focus) {
    const el = document.getElementById("q-" + id); if (!el) return;
    el.outerHTML = quizHTML(id, el.dataset.num, metaFor(id));
    const f = document.getElementById("q-" + id).querySelector(focus); if (f) f.focus({ preventScroll: true });
    updateScore();
  }
  function tally(ids) { let done = 0, right = 0; ids.forEach(id => { if (store.quiz[id] !== undefined) { done++; if (store.quiz[id] === 0) right++; } }); return { done, right, all: ids.length }; }
  const topicQuiz = tid => Object.keys(QUIZ).filter(id => QUIZ[id].topic === tid);

  /* ---------- pieces ---------- */
  const lineHTML = s => {
    const isEq = /^\$[^$]*\$[.]?$/.test(s.trim()) || /^\$/.test(s.trim()) && /[=]/.test(s) && s.length < 200 && !/^\$[A-Za-z_]{1,4}\$ /.test(s);
    return `<p${isEq ? ' class="eq"' : ""}>${rich(s)}</p>`;
  };
  const stepsHTML = steps => `<ol class="steps">${steps.map(s => `<li><h5>${rich(s[0])}</h5>${s.slice(1).map(lineHTML).join("")}</li>`).join("")}</ol>`;
  const figHTML = (f, wide) => `<figure class="fig${wide ? " wide" : ""}"><div class="figscroll"${wide ? ' tabindex="0" role="group" aria-label="Diagram"' : ""}>${(f.draw || f)()}</div>${wide ? '<p class="swipe">Swipe the picture sideways to see all of it.</p>' : ""}${f.cap ? `<figcaption>${rich(f.cap)}</figcaption>` : ""}</figure>`;
  const ansHTML = a => `<div class="answer"><b>Final answer</b>${rich(a)}</div>`;
  const rateHTML = (id, compact) => `<div class="seg" role="group" aria-label="My level for topic ${byId(id).n}">${[1, 2, 3].map(r => `<button type="button" data-rate="${id}" data-r="${r}" aria-pressed="${store.ratings[id] === r}">${mark(r)}${RATES[r]}</button>`).join("")}</div>`;
  const formulaHTML = f => `<div class="frow"><div><div class="ff">${math(f.f)}</div><span class="sheet">${f.ap ? "On the exam's equation sheet" : "Not on the sheet: know it or derive it"}</span></div><p><span class="fl">What it means</span>${rich(f.m)}</p><p><span class="fl">When to use it</span>${rich(f.w)}</p></div>`;
  const tableHTML = t => `<div class="tablewrap"><table><thead><tr>${t.head.map(h => `<th scope="col">${rich(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  function problemHTML(p, i) {
    const sol = `<div class="stepsec">${stepsHTML(p.steps)}</div>${ansHTML(p.ans)}<p class="why"><b>Why this works</b>${rich(p.why)}</p>`;
    return `<article class="prob"><h4>${p.title}</h4><div class="in"><p>${rich(p.q)}</p>${p.scene ? `<div class="fig"><div class="figscroll">${p.scene()}</div></div>` : ""}
      <div class="setup"><div><h5>Given</h5><ul class="c-b">${p.given.map(g => `<li>${rich(g)}</li>`).join("")}</ul></div><div><h5>Find</h5><ul class="c-r">${p.find.map(g => `<li>${rich(g)}</li>`).join("")}</ul></div></div>
      ${p.fbd ? `<div class="fbds">${p.fbd()}</div>` : ""}
      ${i === 0 ? sol : `<details class="sol"><summary><span class="open">Try it first, then show the solution</span><span class="close">Hide the solution</span></summary>${sol}</details>`}</div></article>`;
  }

  /* ---------- derivations and problem types ---------- */
  const canHTML = (id, words) => `<label class="can"><input type="checkbox" data-can="${id}"${store.can[id] ? " checked" : ""}><span>${words}</span></label>`;
  const past = '<p class="past">This one goes a little past what the exam asks.</p>';
  function deriveHTML(d) {
    return `<details class="drv" id="${d.id}"><summary><span class="dt">${d.title}</span><span class="dr">${math(d.res)}</span></summary><div class="in">${d.x ? past : ""}
      <p><b>Start with.</b> ${rich(d.start)}</p><ol class="steps">${d.steps.map(s => `<li><p>${rich(s[0])}</p>${s.slice(1).map(m => `<p class="eq c-p">${math(m)}</p>`).join("")}</li>`).join("")}</ol>
      <div class="answer"><b>Result</b>${math(d.res)}</div><p class="why"><b>What it tells you</b>${rich(d.note)}</p>${canHTML(d.id, "I can do this without looking")}</div></details>`;
  }
  function typeHTML(t, i) {
    const p = t.prob || byId(t.t).problems[t.ref];
    return `<section class="ptype" id="${t.id}"><h4>${t.name}</h4>
      <div class="spot"><p><b>How to spot it</b>${rich(t.spot)}</p><div><b>Plan</b><ol>${t.plan.map(x => `<li>${rich(x)}</li>`).join("")}</ol></div></div>
      ${problemHTML(Object.assign({}, p, { title: "Example" + (p.title !== t.name ? ": " + p.title : "") }), 1)}${canHTML(t.id, "I can solve this type on my own")}</section>`;
  }
  const FEW = [["0", "All"], ["1", "Unit 1"], ["2", "Unit 2"], ["3", "Unit 3"]];
  let unitPick = "0";
  const unitButtons = () => `<div class="filters" role="group" aria-label="Choose a unit">${FEW.map(f => `<button type="button" class="btn" data-unit="${f[0]}" aria-pressed="${unitPick === f[0]}">${f[1]}</button>`).join("")}</div>`;
  const picked = () => LESSONS.filter(l => unitPick === "0" || String(l.unit) === unitPick);
  const canCount = list => list.filter(x => store.can[x.id]).length;
  function derivations() {
    return `<section class="film pagehead"><div class="wrap"><h1>Derivations</h1><p>Where every formula in Units 1 to 3 comes from. Cover the steps, try it on paper from the starting point, then open it and compare.</p></div></section>
      <div class="wrap">${unitButtons()}<p class="score" data-count="derivations">${canCount(DERIV)} of ${DERIV.length} marked as done from memory.</p>
      ${picked().map(l => { const ds = DERIV.filter(d => d.t === l.id); return `<section class="ftopic" id="dt${l.id}"><h2><a href="#t${l.id}">${l.n} ${l.title}</a></h2>${ds.length ? ds.map(deriveHTML).join("") : "<p>This topic is made of definitions, so there is nothing to derive.</p>"}</section>`; }).join("")}</div>`;
  }
  function types() {
    return `<section class="film pagehead"><div class="wrap"><h1>Problem types</h1><p>Every kind of problem in Units 1 to 3: how to recognize it, the plan, and one full example. Try the example before you open the solution.</p></div></section>
      <div class="wrap">${unitButtons()}<p class="score" data-count="types">${canCount(TYPES)} of ${TYPES.length} marked as solved on my own.</p>
      ${picked().map(l => `<section class="ftopic" id="pt${l.id}"><h2><a href="#t${l.id}">${l.n} ${l.title}</a></h2><ul class="jump">${TYPES.filter(t => t.t === l.id).map(t => `<li><a href="#${t.id}">${t.name}</a></li>`).join("")}</ul>${TYPES.filter(t => t.t === l.id).map(typeHTML).join("")}</section>`).join("")}</div>`;
  }

  function lessonHTML(l) {
    const ds = DERIV.filter(d => d.t === l.id), ts = TYPES.filter(t => t.t === l.id);
    return `<section class="lesson" id="t${l.id}" aria-labelledby="h${l.id}">
      <header><span class="lnum" aria-hidden="true">${l.n}</span><h2 id="h${l.id}"><span class="sr">Topic ${l.n}: </span>${l.title}</h2></header>
      ${l.focus ? '<p class="focus">You said you need more practice here</p>' : ""}
      <p class="idea">${rich(l.idea)}</p>
      <div class="able"><h3>After this I should be able to</h3><ul>${ABLE[l.id].map(x => `<li>${rich(x)}</li>`).join("")}</ul></div>
      ${l.figs.map(f => figHTML(f, true)).join("")}
      <h3>Key points</h3><ul class="points">${l.points.map(p => `<li>${rich(p)}</li>`).join("")}</ul>
      <h3>In real life</h3><div class="analogy"><p>${rich(l.analogy)}</p></div>
      <h3>Formulas</h3><div class="flist">${l.formulas.map(formulaHTML).join("")}</div>
      ${l.lab ? `<div class="lab" id="lab-${l.lab}" data-lab="${l.lab}"></div>` : ""}
      <h3>Common mistakes</h3><div>${l.mistakes.map(m => `<div class="slip${m.mine ? " mine" : ""}">${m.mine ? '<p class="yours">One from your own list</p>' : ""}<p><b class="h">The mistake</b>${rich(m.x)}</p><p><b class="h">The fix</b>${rich(m.ok)}</p></div>`).join("")}</div>
      <h3>Worked problems</h3>${l.problems.map(problemHTML).join("")}
      <h3>Go deeper</h3><div class="deeper"><div><h4>Every problem type in ${l.n}</h4><ul>${ts.map(t => `<li><a href="#${t.id}">${t.name}</a></li>`).join("")}</ul></div>${ds.length ? `<div><h4>Every derivation in ${l.n}</h4><ul>${ds.map(d => `<li><a href="#${d.id}">${d.title}</a></li>`).join("")}</ul></div>` : ""}</div>
      <h3>Quick check</h3>${l.quiz.map((q, i) => quizHTML(`${l.id}-${i + 1}`, i + 1)).join("")}
      <div class="rate"><p>How well do you know ${l.n}?</p>${rateHTML(l.id)}</div>
    </section>`;
  }

  /* ---------- pages ---------- */
  const MISTAKES = [
    ["Forgetting that a box I push on a floor still has zero acceleration when static friction reaches its maximum", "2-7", "At the limit the push and friction still balance."],
    ["Not seeing that mass cancels on a ramp", "2-7", "Every term has an m, so divide it out before using numbers."],
    ["Forgetting the square root after solving for v²", "1-3", "If the unit is m²/s², the problem is not finished."],
    ["Dividing when I should multiply", "1-2", "Check the units: they show which one it is."],
    ["Mixing up g = 9.8 and g = 10", "1-3", "Pick one and write it in the givens. This site uses 10."]
  ];
  const LABLIST = [["graphs", "Position, velocity and acceleration graphs", "Topic 1.3"], ["projectile", "Projectile launcher", "Topic 1.5"], ["atwood", "Block on a table with a hanging block", "Topic 2.5"], ["ramp", "Block on a ramp with friction", "Topic 2.7"], ["circle", "Ball in a vertical circle", "Topic 2.9"], ["coaster", "Roller coaster with energy bars", "Topic 3.4"]];
  const tl = id => { const l = byId(id); return `<a href="#t${id}">${l.n} ${l.title}</a>`; };

  function home() {
    const arrows = [["f-w", "Red", "weight"], ["f-n", "Blue", "normal force"], ["f-t", "Green", "pushes, pulls, tension and springs"], ["f-f", "Orange", "friction"], ["mv", "Solid black or white", "velocity (not a force)"], ["ma", "Dashed black or white", "acceleration (not a force)"]];
    return `<section class="film hero"><div class="wrap"><h1>AP Physics 1,<br>Units 1 to 3</h1><p class="lede">A study site for the AP exam. The goal is a 5.</p>
      <div id="strobe"></div>
      <div class="herobar"><p id="strobecap"></p><button type="button" class="btn" id="throw">Throw again</button></div></div></section>
    <div class="wrap">
      <section class="sec about"><div><h2>Who I am</h2>
        <p>I'm taking AP Physics 1 this year and I'm aiming for a 5. I also like Python, Linux and computer hardware, so some of the comparisons here come from those.</p>
        <p>I learn best from pictures, models I can change, and real-life comparisons.</p>
        <p>I've been through all of Units 1 to 3 in class once. Work, energy and power is my newest topic. I'm comfortable with free body diagrams and ΣF = ma on boxes, ramps and pulleys. I want more practice with ${["1-5", "2-6", "2-7", "2-9"].map((id, i) => `<a href="#t${id}">${["projectiles", "gravitation", "friction", "circular motion"][i]}</a>`).join(", ").replace(/, ([^,]*)$/, " and $1")}.</p>
        <p><a class="btn solid" href="#level">See what to study next</a></p></div>
        <div><h2>Mistakes I'm fixing</h2><ul class="slips">${MISTAKES.map(m => `<li><a href="#t${m[1]}">${m[0]}</a><span>${m[2]}</span></li>`).join("")}</ul><p style="margin-top:14px"><a href="#mistakes">See all my mistakes and the six checks</a></p></div></section>
      <section class="sec"><h2>All the topics</h2><div class="topics">${[1, 2, 3].map(u => `<div><h3><a href="#unit${u}">Unit ${u}: ${UNITS[u].name}</a></h3><ol>${LESSONS.filter(l => l.unit === u).map(l => `<li><a href="#t${l.id}"><span class="tn">${l.n}</span><span class="tt">${l.title}</span><span>${mark(store.ratings[l.id])}<span class="sr">${RATES[store.ratings[l.id]] || "Not rated"}</span></span></a></li>`).join("")}</ol></div>`).join("")}</div>
        <p style="margin-top:16px">${mark(0)} not rated &nbsp; ${mark(1)} shaky &nbsp; ${mark(2)} getting there &nbsp; ${mark(3)} solid</p></section>
      <section class="sec"><h2>Go deeper</h2><ul class="lablist"><li><a href="#tests">Tests<span>Scored by lesson, with what to study first</span></a></li><li><a href="#methods">Methods<span>Graphs, straight lines, bar charts, systems, labs and written answers</span></a></li><li><a href="#m-bars">Build an energy bar chart<span>${BARSITS.length} situations, checked for you</span></a></li><li><a href="#types">Every problem type<span>${TYPES.length} kinds, each with how to spot it, a plan and a full example</span></a></li><li><a href="#derivations">Every derivation<span>${DERIV.length} formulas built step by step</span></a></li><li><a href="#formulas">Every formula<span>What it means, when to use it, and whether the exam gives it to you</span></a></li></ul></section>
      <section class="sec"><h2>The color code</h2><div class="code"><div><h3>In words and numbers</h3><dl>
        <div><dt class="c-b">Blue</dt><dd class="c-b">givens: what the problem tells you</dd></div><div><dt class="c-p">Purple</dt><dd class="c-p">formulas</dd></div><div><dt class="c-o">Orange</dt><dd class="c-o">important details</dd></div><div><dt class="c-r">Red</dt><dd class="c-r">what we need to find</dd></div><div><dt class="c-g">Green</dt><dd class="c-g">the final answer</dd></div></dl></div>
        <div><h3>In force diagrams</h3><dl>${arrows.map(a => `<div style="grid-template-columns:74px minmax(0,1fr)"><dt>${`<svg class="dia" width="66" height="22" viewBox="0 0 66 22" aria-hidden="true">${arr(4, 11, 62, 11, a[0])}</svg>`}</dt><dd>${a[1]}: ${a[2]}</dd></div>`).join("")}</dl></div></div></section>
      <section class="sec"><h2>My class units and these topics</h2><div class="tablewrap"><table><thead><tr><th scope="col">Lesson in my class</th><th scope="col">On this site (College Board order)</th></tr></thead>${CLASSMAP.map(c => `<tbody><tr><th scope="rowgroup" colspan="2" class="cunit">${c.unit}</th></tr>${c.rows.map(r => `<tr><td>${r[0]} ${r[1]}</td><td>${r[2].map(tl).join("<br>")}${r[3] ? `<br><a href="#${r[3]}">Methods: ${r[3] === "m-bars" ? "energy bar charts" : "read any graph"}</a>` : ""}</td></tr>`).join("")}</tbody>`).join("")}</table></div></section>
      <section class="sec"><h2>Interactive labs</h2><ul class="lablist">${LABLIST.map(l => `<li><a href="#lab-${l[0]}">${l[1]}<span>${l[2]}</span></a></li>`).join("")}</ul></section>
      <section class="sec"><h2>What the exam looks like</h2><div class="tablewrap"><table><thead><tr><th scope="col">Section</th><th scope="col">Questions</th><th scope="col">Time</th><th scope="col">Share of the score</th></tr></thead><tbody>
        <tr><th scope="row">Multiple choice</th><td>42 questions, 4 options each</td><td>85 minutes</td><td>50%</td></tr><tr><th scope="row">Free response</th><td>4 questions, one of each type on the <a href="#practice">Practice page</a></td><td>95 minutes</td><td>50%</td></tr></tbody></table></div>
        <p style="margin-top:14px">You can use a calculator on both sections. Units 1 to 3 together make up about half of the multiple-choice section.</p></section>
    </div>`;
  }

  function motif(u) {
    let s = "";
    const ball = (x, y, o, r) => `<circle cx="${x}" cy="${y}" r="${r || 9}" fill="#fff" opacity="${o}"/>`;
    if (u === 1) for (let i = 0; i < 7; i++) s += ball(16 + 7.2 * i * i, 26, .25 + i * .125) + ball(16 + 43 * i, 74, .25 + i * .125);
    if (u === 2) { for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * Math.PI - Math.PI / 2; s += ball(150 + 78 * Math.cos(a), 92 + 78 * Math.sin(a), .2 + i * .072); } s += `<circle cx="150" cy="92" r="3" fill="#fff"/><line x1="150" y1="92" x2="${150 + 78 * Math.cos(-2 * Math.PI / 12 - Math.PI / 2)}" y2="${92 + 78 * Math.sin(-2 * Math.PI / 12 - Math.PI / 2)}" stroke="#fff" stroke-width="1.5"/>`; }
    if (u === 3) for (let i = 0; i <= 10; i++) { const a = 1.05 * Math.cos(Math.PI * i / 10), x = 150 + 150 * Math.sin(a), y = 8 + 150 * Math.cos(a); s += `<line x1="150" y1="8" x2="${x}" y2="${y}" stroke="#fff" stroke-width="1.2" opacity="${.15 + i * .06}"/>` + ball(x, y, .2 + i * .08, 10); }
    return `<svg viewBox="0 0 300 ${u === 1 ? 100 : 186}" aria-hidden="true">${s}</svg>`;
  }
  function unitPage(u) {
    const ls = LESSONS.filter(l => l.unit === u);
    return `<section class="film unithead"><div class="wrap"><div><h1>Unit ${u}</h1><p style="font:750 1.6rem/1.2 var(--head);color:#fff">${UNITS[u].name}</p><p>${UNITS[u].line} It makes up ${UNITS[u].weight} of the multiple-choice section.</p></div>${motif(u)}</div></section>
      <div class="wrap unitgrid"><nav class="toc" aria-label="Topics in Unit ${u}"><ol>${ls.map(l => `<li><a href="#t${l.id}" data-toc="${l.id}"><b>${l.n}</b><span>${l.title}</span></a></li>`).join("")}</ol></nav>
      <div>${ls.map(lessonHTML).join("")}<div class="nextunit">${u > 1 ? `<a class="btn" href="#unit${u - 1}">Back to Unit ${u - 1}</a>` : ""}${u < 3 ? `<a class="btn solid" href="#unit${u + 1}">Go to Unit ${u + 1}</a>` : '<a class="btn solid" href="#practice">Go to Practice</a>'}</div></div></div>`;
  }

  let pf = "all";
  const FILTERS = [["all", "All"], ["1", "Unit 1"], ["2", "Unit 2"], ["3", "Unit 3"], ["weak", "Topics I want more practice with"]];
  function weakTopics() { return LESSONS.filter(l => store.ratings[l.id] ? store.ratings[l.id] === 1 : l.focus).map(l => l.id); }
  function practiceList() { const w = weakTopics(); return PRACTICE.filter(q => pf === "all" || (pf === "weak" ? w.includes(q.topic) : String(q.unit) === pf)); }
  function practiceQs() {
    const list = practiceList();
    return `<p class="score" id="score"></p>${list.length ? list.map((q, i) => quizHTML(q.id, i + 1, metaFor(q.id))).join("") : "<p>No topics are marked Shaky right now. Rate a topic Shaky on the My level page, or choose another filter.</p>"}`;
  }
  function updateScore() {
    const el = document.getElementById("score"); if (!el) return;
    const t = tally(practiceList().map(q => q.id));
    el.textContent = t.done ? `${t.right} correct out of ${t.done} answered. ${t.all - t.done} left in this list.` : `${t.all} questions in this list.`;
  }
  function frqScore(f) { const total = f.sol.reduce((a, p, i) => a + p.rubric.filter((_, j) => store.frq[`${f.id}-${i}-${j}`]).length, 0); return total; }
  function frqHTML(f) {
    return `<article class="frq" id="${f.id}"><h3>${f.title}</h3><p class="meta">${f.type}. ${f.pts} points. Suggested time: ${f.time}. Topics: ${f.topics.map(t => `<a href="#t${t}">${byId(t).n}</a>`).join(", ")}.</p>
      <p>${rich(f.about)}</p><p>${rich(f.intro)}</p>${f.scene ? figHTML(f.scene, true) : ""}
      ${f.table ? tableHTML(f.table) : ""}
      <ol class="parts">${f.parts.map(p => `<li><b>${p.l}</b><span>${rich(p.q)} <span class="pt">(${p.pts} ${p.pts === 1 ? "point" : "points"})</span></span></li>`).join("")}</ol>
      <details class="sol" data-frq="${f.id}"><summary><span class="open">Show the full solution and scoring guide</span><span class="close">Hide the solution</span></summary>
        ${f.sol.map((p, i) => `<section class="solpart"><h4>${p.l}</h4>${p.fig ? (() => { const h = p.fig(); return h.startsWith("<div") ? `<div class="fbds">${h}</div>` : figHTML(() => h, true); })() : ""}${p.table ? tableHTML(p.table) : ""}${stepsHTML(p.steps)}${p.ans ? ansHTML(p.ans) : ""}
          <div class="rubric"><h5>Score yourself: tick each point you earned</h5>${p.rubric.map((r, j) => { const id = `${f.id}-${i}-${j}`; return `<label><input type="checkbox" id="c-${id}" data-pt="${id}"${store.frq[id] ? " checked" : ""}><span>${rich(r)}</span></label>`; }).join("")}</div></section>`).join("")}
        <p class="score" data-total="${f.id}">Your score: ${frqScore(f)} out of ${f.pts}</p><p class="why"><b>Why this works</b>${rich(f.why)}</p></details></article>`;
  }
  function practice() {
    return `<section class="film pagehead"><div class="wrap"><h1>Practice</h1><p>Mixed multiple choice first, then four free-response questions like the ones on the exam. Your answers are saved in this browser.</p></div></section>
      <div class="wrap"><section class="sec" id="mc"><h2>Multiple choice</h2><p>The mix leans toward conservation of energy, projectiles, circular motion and friction. After you answer, every option explains itself.</p>
        <div class="filters" role="group" aria-label="Choose questions">${FILTERS.map(f => `<button type="button" class="btn" data-filter="${f[0]}" aria-pressed="${pf === f[0]}">${f[1]}</button>`).join("")}</div><div id="pq">${practiceQs()}</div></section>
      <section class="sec" id="free-response"><h2>Free response</h2><p>Write each answer on paper first, with the time shown. Then open the solution and give yourself points, the way a grader would.</p><ul class="lablist" style="margin-bottom:34px">${FRQS.map(f => `<li><a href="#${f.id}">${f.title}<span>${f.type}</span></a></li>`).join("")}</ul>${FRQS.map(frqHTML).join("")}</section></div>`;
  }

  const SYMBOLS = [["x, y", "position", "m"], ["Δx, Δy", "displacement (also spring stretch)", "m"], ["d", "distance", "m"], ["t", "time", "s"], ["v", "velocity or speed", "m/s"], ["a", "acceleration", "m/s²"], ["g", "gravitational field strength or free-fall acceleration", "N/kg or m/s²"], ["m, M", "mass", "kg"], ["F", "force", "N = kg·m/s²"], ["μ", "coefficient of friction", "none"], ["k", "spring constant", "N/m"], ["r", "radius, or distance between centers", "m"], ["T", "period", "s"], ["f", "frequency", "Hz = 1/s"], ["K, U, E", "kinetic, potential and total mechanical energy", "J = N·m"], ["W", "work", "J"], ["P", "power", "W = J/s"], ["G", "gravitational constant, 6.67 × 10⁻¹¹", "N·m²/kg²"]];
  let ff = "all";
  function formulas() {
    const show = f => ff === "all" || (ff === "sheet" ? f.ap : !f.ap);
    const n = LESSONS.reduce((a, l) => a + l.formulas.filter(show).length, 0);
    return `<section class="film pagehead"><div class="wrap"><h1>Formula sheet</h1><p>Every formula from every lesson. Each one says whether it is printed on the equation sheet you get in the exam, so you know what to memorize.</p></div></section>
      <div class="wrap"><div class="filters" role="group" aria-label="Choose formulas">${[["all", "All formulas"], ["sheet", "On the exam sheet"], ["know", "Know or derive"]].map(b => `<button type="button" class="btn" data-ff="${b[0]}" aria-pressed="${ff === b[0]}">${b[1]}</button>`).join("")}</div><p class="score">${n} formulas shown.</p>
      ${[1, 2, 3].map(u => { const ls = LESSONS.filter(l => l.unit === u && l.formulas.some(show)); return ls.length ? `<section class="sec" style="padding-top:26px"><h2>Unit ${u}: ${UNITS[u].name}</h2>${ls.map(l => `<div class="ftopic"><h3><a href="#t${l.id}">${l.n} ${l.title}</a></h3><div class="flist">${l.formulas.filter(show).map(formulaHTML).join("")}</div></div>`).join("")}</section>` : ""; }).join("")}
      <section class="sec"><h2>Symbols and units</h2><div class="tablewrap"><table><thead><tr><th scope="col">Symbol</th><th scope="col">Meaning</th><th scope="col">Unit</th></tr></thead><tbody>${SYMBOLS.map(s => `<tr><td class="c-p">${s[0].split(", ").map(x => math(x)).join(", ")}</td><td>${s[1]}</td><td>${s[2]}</td></tr>`).join("")}</tbody></table></div></section></div>`;
  }

  function level() {
    const counts = [0, 0, 0, 0]; LESSONS.forEach(l => counts[store.ratings[l.id] || 0]++);
    const all = tally(Object.keys(QUIZ));
    const scored = LESSONS.map((l, i) => {
      const r = store.ratings[l.id] || 0, t = tally(topicQuiz(l.id)), miss = t.done - t.right;
      let p = 0, why = "";
      if (r === 1) { p = 100; why = "You rated this Shaky."; } else if (r === 2) { p = 50; why = "You rated this Getting there."; } else if (r === 0 && l.focus) { p = 80; why = "You said you want more practice here."; } else if (r === 0 && l.unit === 3) { p = 40; why = "This is what your class is on now."; } else if (r === 0) { p = 20; why = "Not rated yet."; }
      if (miss) { p += miss * 12; why += ` You missed ${miss} of the ${t.done} questions you answered on it.`; }
      const [bad, asked] = TESTS.missed(l.id); if (bad) { p += 30 * bad / asked + 15; why += ` On your last test with this topic, you missed ${bad} of ${asked}.`; }
      return { l, p, why: why.trim(), i };
    }).filter(x => x.p > 0).sort((a, b) => b.p - a.p || a.i - b.i).slice(0, 5);
    return `<section class="film pagehead"><div class="wrap"><h1>My level</h1><p>Rate each topic honestly. Shaky topics move to the top of your study list.</p><div class="dots" role="img" aria-label="${counts[3]} solid, ${counts[2]} getting there, ${counts[1]} shaky, ${counts[0]} not rated">${LESSONS.map(l => mark(store.ratings[l.id])).join("")}</div><p>${counts[3]} solid, ${counts[2]} getting there, ${counts[1]} shaky, ${counts[0]} not rated.</p></div></section>
      <div class="wrap">${canSave ? "" : '<p class="focus" style="margin-top:24px">This browser is blocking saved data, so your ratings and answers will be lost when you close the page. Turn off private browsing to keep them.</p>'}
      <section class="sec"><h2>Study next</h2>${scored.length ? `<ol class="next">${scored.map(x => `<li><a href="#t${x.l.id}">${x.l.n} ${x.l.title}</a><span>${x.why}</span></li>`).join("")}</ol>` : "<p>Every topic is rated Solid. Go to the Practice page and try the free-response questions with a timer.</p>"}</section>
      <section class="sec"><h2>Rate each topic</h2>${[1, 2, 3].map(u => `<h3 style="font-size:1.35rem;font-weight:800;margin:26px 0 8px">Unit ${u}: ${UNITS[u].name}</h3><table class="lvl"><thead><tr><th scope="col">Topic</th><th scope="col">Questions right</th><th scope="col">Problem types</th><th scope="col">Derivations</th><th scope="col">My level</th></tr></thead><tbody>${LESSONS.filter(l => l.unit === u).map(l => { const t = tally(topicQuiz(l.id)); return `<tr><td><a href="#t${l.id}">${l.n} ${l.title}</a></td><td>${t.done ? `${t.right} of ${t.done} answered` : "none yet"}</td><td><a href="#pt${l.id}">${canCount(TYPES.filter(x => x.t === l.id))} of ${TYPES.filter(x => x.t === l.id).length}</a></td><td>${DERIV.some(x => x.t === l.id) ? `<a href="#dt${l.id}">${canCount(DERIV.filter(x => x.t === l.id))} of ${DERIV.filter(x => x.t === l.id).length}</a>` : "none"}</td><td>${rateHTML(l.id)}</td></tr>`; }).join("")}</tbody></table>`).join("")}</section>
      <section class="sec"><h2>Saved answers</h2><p>${all.done ? `You have answered ${all.done} of ${all.all} multiple-choice questions and got ${all.right} right.` : `You have not answered any of the ${all.all} multiple-choice questions yet.`} Everything is saved in this browser only, so another phone or computer starts empty.</p>
        <div class="filters"><button type="button" class="btn" data-clear="quiz">Clear my quiz answers</button><button type="button" class="btn" data-clear="tests">Clear my tests</button><button type="button" class="btn" data-clear="can">Clear my done marks</button><button type="button" class="btn" data-clear="ratings">Clear my ratings</button></div></section></div>`;
  }

  const TESTS = makeTests({ store, save, order, weakTopics, quiz: QUIZ, repaint: (top, sel) => { if (top) { render(current); jump(null); main.focus({ preventScroll: true }); } else repaint(sel); } });

  /* ---------- hero: a strobe photo of a throw ---------- */
  const strobe = { v: 24, th: 44, raf: 0 };
  function mountStrobe() {
    const box = document.getElementById("strobe"), cap = document.getElementById("strobecap"), g = 10, dt = 0.25;
    let W = 0, H = 0, sc = 1, top = 30, rb = 9, drag = false, t = 0, last = 0;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vx = () => strobe.v * Math.cos(D.rad(strobe.th)), vy = () => strobe.v * Math.sin(D.rad(strobe.th)), T = () => 2 * vy() / g;
    const ox = 34, hy = () => H - 24;
    box.innerHTML = `<svg class="strobe" role="group" aria-label="A thrown ball photographed every quarter of a second"><g class="back"></g><g class="handle" tabindex="0" role="slider" aria-label="Launch arrow. Use the up and down arrow keys for the angle, left and right for the speed."><line class="sh" stroke="#fff" stroke-width="4"/><polygon class="hd" fill="#fff"/><circle class="hring" r="20" fill="#000" fill-opacity=".01" stroke="#fff" stroke-width="2"/></g></svg>`;
    const s = box.firstChild, back = s.querySelector(".back"), h = s.querySelector(".handle");
    function size() { W = Math.max(300, box.clientWidth); H = Math.round(Math.max(230, Math.min(380, W * 0.36))); s.setAttribute("viewBox", `0 0 ${W} ${H}`); sc = (W - ox - 24) / 60; top = Math.min(30, (H - 44) / sc); rb = W < 560 ? 5.5 : 9; }
    const P = u => [ox + vx() * u * sc, hy() - (vy() * u - g * u * u / 2) * sc];
    function draw() {
      const end = T(); let b = `<line x1="0" x2="${W}" y1="${hy() + 10}" y2="${hy() + 10}" stroke="#747b88" stroke-width="1.5"/>`;
      for (let u = 0; u <= Math.min(t, end) + 1e-6; u += dt) { const p = P(u); b += `<line x1="${p[0]}" x2="${p[0]}" y1="${hy() + 4}" y2="${hy() + 16}" stroke="#b9bec8" stroke-width="1.5"/><circle cx="${p[0]}" cy="${p[1]}" r="${rb}" fill="#fff" opacity="${(0.45 + 0.5 * u / Math.max(end, .1)).toFixed(2)}"/>`; }
      if (t < end) { const p = P(t); b += `<circle cx="${p[0]}" cy="${p[1]}" r="${rb}" fill="#fff"/>`; }
      back.innerHTML = b;
      const L = strobe.v * Math.min(4.2, W / 150), a = D.rad(strobe.th), x = ox + L * Math.cos(a), y = hy() - L * Math.sin(a), ux = Math.cos(a), uy = -Math.sin(a);
      const q = (k, v) => k.forEach((n, i) => h.children[0].setAttribute(n, v[i]));
      q(["x1", "y1", "x2", "y2"], [ox, hy(), x - ux * 12, y - uy * 12]);
      h.children[1].setAttribute("points", `${x},${y} ${x - ux * 16 - uy * 8},${y - uy * 16 + ux * 8} ${x - ux * 16 + uy * 8},${y - uy * 16 - ux * 8}`);
      h.children[2].setAttribute("cx", x); h.children[2].setAttribute("cy", y);
      const text = `${Math.round(strobe.v)} m/s at ${Math.round(strobe.th)} degrees`; h.setAttribute("aria-valuetext", text); h.setAttribute("aria-valuenow", Math.round(strobe.th)); h.setAttribute("aria-valuemin", 10); h.setAttribute("aria-valuemax", 85);
      cap.innerHTML = `<strong>${text}, lands ${(vx() * end).toFixed(0)} m away.</strong> Drag the arrow. One flash every 0.25 s: the marks on the ground stay evenly spaced, because nothing pushes the ball sideways.`;
    }
    function frame(now) { t += Math.min(.05, (now - last) / 1000); last = now; draw(); if (t < T()) strobe.raf = requestAnimationFrame(frame); }
    function go() { cancelAnimationFrame(strobe.raf); if (calm) { t = T(); draw(); return; } t = 0; last = performance.now(); strobe.raf = requestAnimationFrame(frame); }
    function limit() { strobe.th = Math.max(10, Math.min(85, strobe.th)); const vmax = Math.min(24.5, Math.sqrt(top * 2 * g) / Math.sin(D.rad(strobe.th)), Math.sqrt(600 / Math.max(.05, Math.sin(2 * D.rad(strobe.th))))); strobe.v = Math.max(8, Math.min(vmax, strobe.v)); }
    function still() { cancelAnimationFrame(strobe.raf); limit(); t = T(); draw(); }
    h.addEventListener("pointerdown", e => { drag = true; h.setPointerCapture(e.pointerId); e.preventDefault(); });
    h.addEventListener("pointermove", e => { if (!drag) return; const r = s.getBoundingClientRect(), k = W / r.width, x = (e.clientX - r.left) * k - ox, y = hy() - (e.clientY - r.top) * k; strobe.th = Math.atan2(y, x) * 180 / Math.PI; strobe.v = Math.hypot(x, y) / Math.min(4.2, W / 150); still(); });
    const up = () => { if (drag) { drag = false; go(); } }; h.addEventListener("pointerup", up); h.addEventListener("pointercancel", up);
    h.addEventListener("keydown", e => { const m = { ArrowUp: [2, 0], ArrowDown: [-2, 0], ArrowRight: [0, 1], ArrowLeft: [0, -1] }[e.key]; if (!m) return; e.preventDefault(); strobe.th += m[0]; strobe.v += m[1]; still(); });
    document.getElementById("throw").addEventListener("click", go);
    const ob = new ResizeObserver(() => { if (box.clientWidth !== W) { size(); limit(); draw(); } }); ob.observe(box);
    size(); limit(); go();
    return () => { cancelAnimationFrame(strobe.raf); ob.disconnect(); };
  }

  /* ---------- routing ---------- */
  const kit = { fig: f => figHTML(f, true), table: tableHTML };
  const PAGES = { home, types, derivations, methods: () => CLASSPAGES.methods(kit), mistakes: () => CLASSPAGES.mistakes(kit), practice, tests: () => TESTS.page(), formulas, level, unit1: () => unitPage(1), unit2: () => unitPage(2), unit3: () => unitPage(3) };
  const TITLES = { home: "", types: "Problem types", derivations: "Derivations", methods: "Methods", mistakes: "Mistakes", practice: "Practice", tests: "Tests", formulas: "Formula sheet", level: "My level", unit1: "Unit 1", unit2: "Unit 2", unit3: "Unit 3" };
  let current = "", clean = [], spy = null;
  function where(h) {
    if (PAGES[h]) return [h, null];
    let m = /^t(\d)-(\d)$/.exec(h); if (m && byId(h.slice(1))) return ["unit" + m[1], h];
    m = /^lab-(\w+)$/.exec(h); if (m) { const l = LESSONS.find(l => l.lab === m[1]); if (l) return ["unit" + l.unit, h]; }
    if (/^frq-[1-4]$/.test(h) || h === "mc" || h === "free-response") return ["practice", h];
    if (h === "barlab" || /^m-(graphs|lines|bars|system|ratios|labs|justify|labels|g)$/.test(h)) return ["methods", h];
    if (/^k-(checks|mine|all)$/.test(h)) return ["mistakes", h];
    m = /^([dp])t(\d-\d)$/.exec(h); if (m && byId(m[2])) return [m[1] === "d" ? "derivations" : "types", h];
    if (DERIV.some(d => d.id === h)) return ["derivations", h];
    if (TYPES.some(t => t.id === h)) return ["types", h];
    return ["home", null];
  }
  function render(page) {
    clean.forEach(f => f()); clean = []; if (spy) { spy.disconnect(); spy = null; }
    current = page; main.innerHTML = PAGES[page]();
    nav.querySelectorAll("a").forEach(a => { if (a.getAttribute("href") === "#" + page) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    document.title = (TITLES[page] ? TITLES[page] + " | " : "") + "AP Physics 1 Study Site";
    if (page === "home") clean.push(mountStrobe());
    main.querySelectorAll("[data-lab]").forEach(el => { const l = mountLab(el, el.dataset.lab); clean.push(l.stop); });
    const bars = document.getElementById("barlab"); if (bars) clean.push(mountBars(bars));
    updateScore();
    if (page.startsWith("unit")) {
      const links = {}; main.querySelectorAll("[data-toc]").forEach(a => { links["t" + a.dataset.toc] = a; });
      spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { Object.values(links).forEach(a => a.classList.remove("on")); links[e.target.id].classList.add("on"); } }), { rootMargin: "-20% 0px -75% 0px" });
      main.querySelectorAll(".lesson").forEach(l => spy.observe(l));
    }
  }
  function jump(el) { if (el) el.scrollIntoView({ behavior: "instant" }); else jumpY(0); }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === "main") { main.focus(); return; }
    closeMenu();
    const [page, anchor] = where(h), hidden = anchor && page === current && !document.getElementById(anchor), fresh = page !== current || hidden;
    if (fresh) { if (anchor || page !== current) unitPick = "0"; render(page); }
    if (anchor) { const el = document.getElementById(anchor); if (el.tagName === "DETAILS") el.open = true; }
    if (anchor) { const el = document.getElementById(anchor); if (fresh) { jump(el); requestAnimationFrame(() => jump(el)); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (Math.abs(el.getBoundingClientRect().top) > 400) return; jump(el); }); } else el.scrollIntoView(); }
    else if (fresh) { jump(null); } else window.scrollTo(0, 0);
  }

  /* ---------- events ---------- */
  function closeMenu() { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); menu.textContent = "Menu"; }
  menu.addEventListener("click", () => { const o = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(o)); menu.textContent = o ? "Close" : "Menu"; });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menu.focus(); } });
  nav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  const isDark = () => document.documentElement.dataset.theme ? document.documentElement.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const label = () => { themeBtn.textContent = isDark() ? "Light mode" : "Dark mode"; };
  themeBtn.addEventListener("click", () => { const t = isDark() ? "light" : "dark"; document.documentElement.dataset.theme = t; try { localStorage.setItem("ap1-theme", t); } catch (e) { /* theme just will not be remembered */ } label(); });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", label); label();

  function repaint(sel) { const y = window.scrollY; render(current); jumpY(y); if (sel) { const el = main.querySelector(sel); if (el) el.focus({ preventScroll: true }); } }
  function jumpY(y) { window.scrollTo({ top: y, behavior: "instant" }); }
  const CLEAR = { quiz: "Clear my quiz answers", tests: "Clear my tests", can: "Clear my done marks", ratings: "Clear my ratings" };
  let armed = null, armTimer = 0;
  main.addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t) return;
    const d = t.dataset;
    if (TESTS.click(d)) return;
    if (d.k !== undefined) { store.quiz[d.q] = +d.k; save(); redrawQuiz(d.q, ".linkbtn"); }
    else if (d.retry) { delete store.quiz[d.retry]; save(); redrawQuiz(d.retry, ".opt"); }
    else if (d.rate) {
      const r = +d.r; if (store.ratings[d.rate] === r) delete store.ratings[d.rate]; else store.ratings[d.rate] = r; save();
      if (current === "level") repaint(`[data-rate="${d.rate}"][data-r="${r}"]`);
      else main.querySelectorAll(`[data-rate="${d.rate}"]`).forEach(b => b.setAttribute("aria-pressed", String(store.ratings[d.rate] === +b.dataset.r)));
    }
    else if (d.filter) { pf = d.filter; main.querySelectorAll("[data-filter]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter === pf))); document.getElementById("pq").innerHTML = practiceQs(); updateScore(); }
    else if (d.unit) { unitPick = d.unit; repaint(`[data-unit="${unitPick}"]`); }
    else if (d.ff) { ff = d.ff; repaint(`[data-ff="${ff}"]`); }
    else if (d.clear) {
      if (armed !== t) { armed = t; t.textContent = "Press again to clear"; clearTimeout(armTimer); armTimer = setTimeout(() => { if (armed === t) { armed = null; t.textContent = CLEAR[d.clear]; } }, 4000); return; }
      armed = null; clearTimeout(armTimer); if (d.clear === "quiz") { store.quiz = {}; store.frq = {}; } else if (d.clear === "tests") { store.test = null; store.tests = []; store.miss = {}; } else if (d.clear === "can") store.can = {}; else store.ratings = {}; save(); repaint(`[data-clear="${d.clear}"]`);
    }
  });
  main.addEventListener("change", e => {
    if (TESTS.change(e.target)) return;
    const c = e.target.dataset.can;
    if (c) { if (e.target.checked) store.can[c] = 1; else delete store.can[c]; save(); const el = main.querySelector("[data-count]"); if (el) el.textContent = el.dataset.count === "types" ? `${canCount(TYPES)} of ${TYPES.length} marked as solved on my own.` : `${canCount(DERIV)} of ${DERIV.length} marked as done from memory.`; return; }
    const id = e.target.dataset.pt; if (!id) return;
    if (e.target.checked) store.frq[id] = 1; else delete store.frq[id]; save();
    const f = FRQS.find(f => id.startsWith(f.id + "-")); main.querySelector(`[data-total="${f.id}"]`).textContent = `Your score: ${frqScore(f)} out of ${f.pts}`;
  });
  window.addEventListener("hashchange", route);
  route();
})();

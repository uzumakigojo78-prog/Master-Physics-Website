/* tests.js: the Tests page. Builds a test, hides the answers until the end, then scores it by lesson and says what to study first.
   app.js calls makeTests once and passes in the saved data and a few helpers. */
(function () {
  "use strict";
  window.makeTests = function ({ store, save, order, repaint, weakTopics, quiz }) {
    const POOL = {}; Object.keys(quiz).forEach(id => { POOL[id] = quiz[id]; }); TESTBANK.forEach(q => { POOL[q.id] = q; });
    const lesson = id => LESSONS.find(l => l.id === id), idsFor = t => Object.keys(POOL).filter(id => POOL[id].topic === t);
    const unitTopics = u => LESSONS.filter(l => l.unit === u).map(l => l.id);
    const KINDS = [
      { id: "check", name: "Check-up", n: 19, about: "One question from every lesson. Start here to find your weak spots." },
      { id: "weak", name: "My weak topics", n: 10, about: "Only the topics you rated Shaky, or the ones you said you want more practice with." },
      { id: "u1", name: "Unit 1 test", n: 10, about: "Kinematics, with at least one question from each lesson." },
      { id: "u2", name: "Unit 2 test", n: 14, about: "Forces, with at least one question from each lesson." },
      { id: "u3", name: "Unit 3 test", n: 12, about: "Work, energy and power, with at least one question from each lesson." },
      { id: "full", name: "Units 1 to 3 test", n: 40, about: "A long mixed test, about as many questions as the exam's multiple-choice section." },
      { id: "quick", name: "Quick 10", n: 10, about: "Ten questions from anywhere." }];
    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    /* take turns through the topics, so the questions are spread out evenly */
    function spread(topics, n) {
      const piles = shuffle(topics).map(t => shuffle(idsFor(t))), out = [];
      while (out.length < n && piles.some(p => p.length)) piles.forEach(p => { if (out.length < n && p.length) out.push(p.pop()); });
      return out;
    }
    function pick(kind) {
      if (kind === "check") return spread(LESSONS.map(l => l.id), 19);
      if (kind === "weak") return shuffle(spread(weakTopics(), 10));
      if (kind === "full") return shuffle([].concat(spread(unitTopics(1), 10), spread(unitTopics(2), 17), spread(unitTopics(3), 13)));
      if (kind === "quick") return shuffle(Object.keys(POOL)).slice(0, 10);
      const k = KINDS.find(k => k.id === kind); return shuffle(spread(unitTopics(+kind[1]), k.n));
    }
    const isRight = (q, ans) => q.multi ? q.o.every((o, k) => o[2] === ans.includes(k)) : ans[0] === 0;
    const correct = (q, k) => q.multi ? q.o[k][2] : k === 0;
    const get = () => { const t = store.test; return t && t.ids && t.ids.every(id => POOL[id]) ? t : null; };
    let warn = false, onlyMissed = false, quitting = false;
    const answered = t => t.ids.filter(id => (t.ans[id] || []).length).length;
    const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

    function questionHTML(t, id, i) {
      const q = POOL[id], ans = t.ans[id] || [], l = lesson(q.topic);
      const opts = order(id, q).map((k, pos) => {
        const picked = ans.includes(k), ok = correct(q, k);
        if (!t.done) return `<label class="opt"><input type="${q.multi ? "checkbox" : "radio"}" name="tq-${id}" data-tq="${id}" data-k="${k}"${picked ? " checked" : ""}><span>${rich(q.o[k][0])}</span></label>`;
        const tag = q.multi ? (ok ? (picked ? "True, and you chose it." : "True. You left this out.") : (picked ? "False, but you chose it." : "False, and you left it out.")) : (ok ? (picked ? "Correct, your answer." : "Correct answer.") : (picked ? "Your answer, not correct." : "Not correct."));
        return `<div class="opt${ok ? " right" : ""}${picked ? " picked" : ""}"><span class="ltr">${"ABCD"[pos]}</span><span>${rich(q.o[k][0])}</span><span class="ex"><span class="tag">${tag}</span> ${rich(q.o[k][1])}</span></div>`;
      }).join("");
      const got = t.done && isRight(q, ans);
      return `<fieldset class="q" id="tq-${id}" tabindex="-1"${t.done && onlyMissed && got ? " hidden" : ""}>${t.done ? `<p class="qmeta">${got ? "<b>Correct.</b>" : ans.length ? "<b>Missed.</b>" : "<b>No answer.</b>"} Topic ${l.n}: <a href="#t${l.id}">${l.title}</a></p>` : ""}<legend>${i + 1}. ${rich(q.q)}</legend>${q.fig ? `<div class="fig"><div class="figscroll">${q.fig()}</div></div>` : ""}<div class="opts">${opts}</div></fieldset>`;
    }

    function historyHTML() {
      const h = (store.tests || []).slice().reverse(); if (!h.length) return "";
      return `<section class="sec"><h2>Tests I have finished</h2><div class="tablewrap"><table><thead><tr><th scope="col">Date</th><th scope="col">Test</th><th scope="col">Score</th></tr></thead><tbody>${h.map(x => `<tr><td>${new Date(x.at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</td><td>${x.name}</td><td>${x.right} of ${x.all} (${Math.round(100 * x.right / x.all)}%)</td></tr>`).join("")}</tbody></table></div></section>`;
    }
    const head = (h, p) => `<section class="film pagehead"><div class="wrap"><h1>${h}</h1>${p}</div></section>`;

    function chooser() {
      const weak = weakTopics();
      return head("Tests", "<p>Pick a test. The answers stay hidden until you finish. Then you get a score for each lesson and a list of what to study first.</p>") + `<div class="wrap"><ul class="tests">${KINDS.map(k => { const none = k.id === "weak" && !weak.length, n = k.id === "weak" && !none ? Math.min(k.n, weak.reduce((a, t) => a + idsFor(t).length, 0)) : k.n; return `<li><div><h2>${k.name}</h2><p>${none ? "No topic is rated Shaky right now, so this one is empty." : k.about}</p><p class="tn">${plural(n, "question")}, about ${n * 2} minutes</p></div><button type="button" class="btn solid" data-start="${k.id}"${none ? " disabled" : ""} aria-label="Start ${k.name}">Start</button></li>`; }).join("")}</ul>
        <p class="tnote">The questions change each time. Some say "choose every true statement", because my class quizzes use those. You need every true choice and no false one to get the point. The real AP exam only has questions with one right answer.</p></div><div class="wrap">${historyHTML()}</div>`;
    }
    const progress = t => `${answered(t)} of ${t.ids.length} answered`;
    function warning(t) {
      const open = t.ids.map((id, i) => [id, i + 1]).filter(x => !(t.ans[x[0]] || []).length);
      return warn && open.length ? `<p><b>${open.length === 1 ? "One question has" : `${open.length} questions have`} no answer.</b> Go to ${open.map(x => `<button type="button" class="linkbtn" data-goto="${x[0]}">question ${x[1]}</button>`).join(", ")}, or press the button again to score it as it is.</p>` : "";
    }
    function running(t) {
      return head(t.name, `<p>${plural(t.ids.length, "question")}. Try to finish in about ${t.ids.length * 2} minutes. You can close the page and come back, because your answers are saved.</p>`) + `<div class="wrap testrun"><div class="tprog" role="status" id="tprog">${progress(t)}</div>${t.ids.map((id, i) => questionHTML(t, id, i)).join("")}
        <div id="twarn" role="alert">${warning(t)}</div><div class="bacts"><button type="button" class="btn solid" data-test="finish">Finish and score</button><button type="button" class="btn" data-test="quit">Throw this test away</button></div></div>`;
    }
    function byLesson(t) {
      const by = {}; t.ids.forEach(id => { const q = POOL[id], b = by[q.topic] = by[q.topic] || { n: 0, right: 0 }; b.n++; if (isRight(q, t.ans[id] || [])) b.right++; });
      return LESSONS.filter(l => by[l.id]).map((l, i) => ({ l, i, n: by[l.id].n, right: by[l.id].right })).sort((a, b) => a.right / a.n - b.right / b.n || (b.n - b.right) - (a.n - a.right) || a.i - b.i);
    }
    function results(t) {
      const rows = byLesson(t), right = rows.reduce((a, r) => a + r.right, 0), miss = rows.filter(r => r.right < r.n), first = miss.slice(0, 3);
      return head(`${right} of ${t.ids.length} correct`, `<p>${t.name}, ${Math.round(100 * right / t.ids.length)}%. ${miss.length ? `You missed questions in ${plural(miss.length, "lesson")}.` : "You did not miss anything."}</p>`) + `<div class="wrap">
        <section class="sec" id="tstudy"><h2>Study first</h2>${first.length ? `<ol class="next">${first.map(r => `<li><a href="#t${r.l.id}">${r.l.n} ${r.l.title}</a><span>You got ${r.right} of ${r.n}. Read the lesson, then try <a href="#pt${r.l.id}">its problem types</a>.</span></li>`).join("")}</ol>` : `<p>Nothing to fix from this test. Try a longer one, or the <a href="#free-response">free-response questions</a>.</p>`}</section>
        <section class="sec"><h2>Score by lesson</h2><div class="tablewrap"><table class="tscore"><thead><tr><th scope="col">Lesson</th><th scope="col">Correct</th><th scope="col">Picture</th></tr></thead><tbody>${rows.map(r => `<tr><td><a href="#t${r.l.id}">${r.l.n} ${r.l.title}</a></td><td>${r.right} of ${r.n}</td><td><span class="pips" aria-hidden="true">${Array.from({ length: r.n }, (_, i) => `<i class="${i < r.right ? "on" : ""}"></i>`).join("")}</span></td></tr>`).join("")}</tbody></table></div></section>
        <section class="sec"><h2>Every question explained</h2>${miss.length ? `<div class="filters"><button type="button" class="btn" data-test="missed" aria-pressed="${onlyMissed}">Only the ones I missed</button></div>` : ""}${t.ids.map((id, i) => questionHTML(t, id, i)).join("")}</section>
        <div class="bacts"><button type="button" class="btn solid" data-test="again">Take another test</button></div>${historyHTML()}</div>`;
    }

    return {
      page() { const t = get(); return !t ? chooser() : t.done ? results(t) : running(t); },
      /* what the last test said about each topic: { "2-7": [missed, asked] } */
      missed: topic => (store.miss || {})[topic] || [0, 0],
      click(d) {
        if (d.start) { const k = KINDS.find(k => k.id === d.start); warn = onlyMissed = quitting = false; store.test = { kind: k.id, name: k.name, ids: pick(k.id), ans: {}, done: false }; save(); repaint(true); return true; }
        if (d.goto) { const el = document.getElementById("tq-" + d.goto); if (el) { el.scrollIntoView(); el.focus({ preventScroll: true }); } return true; }
        const t = get(); if (!d.test) return false;
        if (d.test === "finish") {
          if (!warn && answered(t) < t.ids.length) { warn = true; document.getElementById("twarn").innerHTML = warning(t); return true; }
          t.done = true; warn = onlyMissed = quitting = false; const rows = byLesson(t); store.miss = store.miss || {}; rows.forEach(r => { store.miss[r.l.id] = [r.n - r.right, r.n]; });
          store.tests = (store.tests || []).concat({ name: t.name, at: Date.now(), right: rows.reduce((a, r) => a + r.right, 0), all: t.ids.length }).slice(-30); save(); repaint(true);
        } else if (d.test === "missed") { onlyMissed = !onlyMissed; repaint(false, '[data-test="missed"]'); }
        else if (d.test === "quit" && !quitting) { quitting = true; const b = document.querySelector('[data-test="quit"]'); b.textContent = "Press again to throw it away"; setTimeout(() => { quitting = false; if (b.isConnected) b.textContent = "Throw this test away"; }, 4000); }
        else { store.test = null; warn = onlyMissed = quitting = false; save(); repaint(true); }
        return true;
      },
      change(el) {
        const id = el.dataset.tq, t = get(); if (!id || !t || t.done) return false;
        t.ans[id] = [...document.querySelectorAll(`input[data-tq="${id}"]`)].filter(x => x.checked).map(x => +x.dataset.k); save();
        document.getElementById("tprog").textContent = progress(t); if (warn) document.getElementById("twarn").innerHTML = warning(t); return true;
      },
      isRight, POOL
    };
  };
})();

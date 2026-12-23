/* labs.js: the six interactive labs. Every slider redraws the picture and the worked math. g = 10 m/s². */
(function () {
  "use strict";
  const { svg, txt, line, rect, circ, path, poly, area, arr, ground, fbd, plot, rad } = D;
  const g = 10;

  /* number formatting: up to two decimals, real minus sign */
  function n(v, d) {
    d = d === undefined ? 2 : d;
    let s = (Math.abs(v) < 0.5 * Math.pow(10, -d) ? 0 : v).toFixed(d);
    if (s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
    const p = s.split(".");
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return p.join(".").replace("-", "−");
  }
  const b = (v, u, d) => `\\b{${n(v, d)}${u ? "~" + u : ""}}`;
  const k = (v, u, d) => `${n(v, d)}${u ? "~" + u : ""}`;
  const G = (v, u, d) => `\\g{${n(v, d)}${u ? "~" + u : ""}}`;
  const F = s => `\\p{${s}}`;
  /* math block: [title, line, line...] */
  const block = rows => rows.map(r => `<div class="mblock"><h5>${rich(r[0])}</h5>${r.slice(1).map(x => `<p class="eq">${math(x)}</p>`).join("")}</div>`).join("");

  function nice(lo, hi) {
    if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
    const raw = (hi - lo) / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), st = [1, 2, 2.5, 5, 10].map(m => m * p).find(x => x >= raw - 1e-9);
    const a = Math.floor(lo / st + 1e-9) * st, z = Math.ceil(hi / st - 1e-9) * st, t = [];
    for (let v = a; v <= z + st / 2; v += st) t.push(+v.toFixed(6));
    return { lo: a, hi: z, t };
  }

  const LABS = {};

  /* ---------- 1. graphs ---------- */
  LABS.graphs = {
    title: "Position, velocity and acceleration graphs",
    blurb: R`Set the starting position, starting velocity and acceleration, then move the time slider or press Play. The slope and the shaded area update as you go.`,
    tries: [
      R`Set $v_0 = 6$ and $a = −2$. Find the time when $v = 0$. What is the acceleration at that moment?`,
      R`Make the object speed up while moving left. What signs do $v_0$ and $a$ need?`,
      R`Set $a = 0$. What shape is each graph now?`],
    controls: [
      { k: "x0", label: "Starting position", sym: "x_0", unit: "m", min: -10, max: 10, step: 1, val: 0 },
      { k: "v0", label: "Starting velocity", sym: "v_0", unit: "m/s", min: -10, max: 10, step: 0.5, val: 6 },
      { k: "a", label: "Acceleration", sym: "a", unit: "m/s²", min: -4, max: 4, step: 0.5, val: -2 },
      { k: "t", label: "Time", sym: "t", unit: "s", min: 0, max: 6, step: 0.05, val: 2 }],
    anim: { key: "t", dur: () => 6, rate: 1 },
    draw(s, W) {
      const X = t => s.x0 + s.v0 * t + 0.5 * s.a * t * t, V = t => s.v0 + s.a * t, T = 6;
      const x = X(s.t), v = V(s.t);
      const xs = []; for (let t = 0; t <= T + 1e-9; t += 0.1) xs.push(X(t));
      const nx = nice(Math.min(0, ...xs), Math.max(0, ...xs)), nv = nice(Math.min(0, V(0), V(T)), Math.max(0, V(0), V(T))), na = { lo: -5, hi: 5, t: [-4, -2, 0, 2, 4] };
      const L = 58, w = W - L - 74, h = 104, tt = [0, 1, 2, 3, 4, 5, 6];
      /* track */
      const M = Math.min(90, W * 0.2), px = q => M + (q - nx.lo) / (nx.hi - nx.lo) * (W - 2 * M);
      let o = line(16, 58, W - 16, 58, "axis");
      nx.t.forEach(q => { o += line(px(q), 53, px(q), 63, "ln") + txt(px(q), 80, n(q), { c: "tick" }); });
      for (let t = 0; t < s.t - 0.01; t += 0.5) o += circ(px(X(t)), 46, 7, "ghostball g3");
      o += circ(px(x), 46, 9, "obj ink");
      const vs = v * Math.min(6, (M - 10) / Math.max(Math.abs(V(0)), Math.abs(V(T)), 1)), as = s.a * Math.min(14, (M - 10) / 4);
      if (Math.abs(v) > 0.04) o += arr(px(x), 26, Math.max(10, Math.min(W - 10, px(x) + vs)), 26, "mv", "v", { lx: Math.max(14, Math.min(W - 14, px(x) + vs / 2)), ly: 18 });
      if (s.a) o += arr(px(x), 94, Math.max(10, Math.min(W - 10, px(x) + as)), 94, "ma", "a", { lx: Math.max(14, Math.min(W - 14, px(x) + as / 2)), ly: 112 });
      const track = svg(W, 118, o, `Object at ${n(x)} meters moving at ${n(v)} meters per second.`);
      /* graphs */
      const mk = (y, r, ttl) => plot({ x: L, y, w, h, xr: [0, T], yr: [r.lo, r.hi], xt: [], yt: r.t, yl: ttl });
      const y1 = 30, y2 = y1 + h + 44, y3 = y2 + h + 44, H = y3 + h + 40;
      const p1 = mk(y1, nx, "position x (m)"), p2 = mk(y2, nv, "velocity v (m/s)"), p3 = mk(y3, na, "acceleration a (m/s²)");
      let q = "";
      tt.forEach(t => { q += line(p1.X(t), y1, p1.X(t), y3 + h, "grid") + txt(p1.X(t), y3 + h + 17, t, { c: "tick" }); });
      q += txt(L + w, y3 + h + 33, "time t (s)", { a: "end", c: "lab" });
      const m = 40, sh = [[p2.X(0), p2.Y(0)]]; for (let i = 0; i <= m; i++) { const t = s.t * i / m; sh.push([p2.X(t), p2.Y(V(t))]); } sh.push([p2.X(s.t), p2.Y(0)]);
      q += area(sh, "shade") + area([[p3.X(0), p3.Y(0)], [p3.X(0), p3.Y(s.a)], [p3.X(s.t), p3.Y(s.a)], [p3.X(s.t), p3.Y(0)]], "shade");
      q += p1.s + p2.s + p3.s;
      q += poly(xs.map((u, i) => [p1.X(i * 0.1), p1.Y(u)]), "thick") + line(p2.X(0), p2.Y(V(0)), p2.X(T), p2.Y(V(T)), "thick") + line(p3.X(0), p3.Y(s.a), p3.X(T), p3.Y(s.a), "thick");
      /* tangent on x graph, kept inside the plot */
      const clip = (t0, x0, sl) => { let a0 = Math.max(0, t0 - 1), a1 = Math.min(T, t0 + 1); if (sl) { const lim = [(nx.lo - x0) / sl + t0, (nx.hi - x0) / sl + t0].sort((c, d) => c - d); a0 = Math.max(a0, lim[0]); a1 = Math.min(a1, lim[1]); } return [[p1.X(a0), p1.Y(x0 + sl * (a0 - t0))], [p1.X(a1), p1.Y(x0 + sl * (a1 - t0))]]; };
      q += poly(clip(s.t, x, v), "tangent");
      q += line(p1.X(s.t), y1, p1.X(s.t), y3 + h, "cursor");
      [[p1, x], [p2, v], [p3, s.a]].forEach(r => { q += circ(r[0].X(s.t), r[0].Y(r[1]), 5, "dot") + txt(L + w + 10, r[0].Y(r[1]) + 5, n(r[1]), { a: "start", b: true }); });
      const graphs = svg(W, H, q, `Graphs at ${n(s.t)} seconds. Position ${n(x)} meters, velocity ${n(v)} meters per second, acceleration ${n(s.a)} meters per second squared.`);
      let note;
      if (Math.abs(v) < 0.005) note = s.a ? R`[o:The velocity is zero right now, but the acceleration is still ` + n(s.a) + R` m/s².] The object is turning around (or just starting).` : R`At rest with no acceleration, so it stays at rest.`;
      else if (!s.a) note = R`No acceleration, so the velocity stays constant and the position graph is a straight line.`;
      else note = v * s.a > 0 ? R`$v$ and $a$ have the same sign, so the object is **speeding up**.` : R`$v$ and $a$ have opposite signs, so the object is **slowing down**.`;
      return {
        scene: track + graphs,
        math: block([
          ["Velocity: the slope of the position graph", F("v = v_0 + at"), `v = ${b(s.v0, "m/s")} + (${b(s.a, "m/s²")})(${b(s.t, "s")})`, `v = ${G(v, "m/s")}`],
          ["Position", F(R`x = x_0 + v_0t + \frac{1}{2}at^2`), `x = ${b(s.x0, "m")} + (${b(s.v0, "m/s")})(${b(s.t, "s")}) + \\frac{1}{2}(${b(s.a, "m/s²")})(${b(s.t, "s")})^2`, `x = ${G(x, "m")}`],
          ["Displacement: the shaded area under the velocity graph", F(R`Δx = \frac{1}{2}(v_0 + v)t`), `Δx = \\frac{1}{2}(${b(s.v0, "m/s")} + ${k(v, "m/s")})(${b(s.t, "s")})`, `Δx = ${G(x - s.x0, "m")}`]]),
        note
      };
    }
  };

  /* ---------- 2. projectile ---------- */
  function proj(s) {
    const vx = s.v0 * Math.cos(rad(s.th)), vy = s.v0 * Math.sin(rad(s.th)), T = (vy + Math.sqrt(vy * vy + 2 * g * s.h)) / g;
    return { vx, vy, T, R: vx * T, H: s.h + vy * vy / (2 * g), vyf: vy - g * T };
  }
  LABS.projectile = {
    title: "Projectile launcher",
    blurb: R`Choose a speed, an angle and a launch height, then press Launch. The dots are flashes at equal times. The arrows show the two velocity components.`,
    tries: [
      R`With the height at 0, compare 30° and 60°. Press "Keep this path" before you change the angle.`,
      R`Set the angle to 0° and change only the speed. Does the time in the air change?`,
      R`Raise the height to 40 m. Is 45° still the angle with the longest range?`],
    controls: [
      { k: "v0", label: "Launch speed", sym: "v_0", unit: "m/s", min: 5, max: 30, step: 1, val: 20 },
      { k: "th", label: "Launch angle", sym: "θ", unit: "°", min: 0, max: 90, step: 1, val: 30 },
      { k: "h", label: "Launch height", sym: "h", unit: "m", min: 0, max: 40, step: 1, val: 15 }],
    anim: { key: "t", dur: s => proj(s).T, rate: 1, label: "Launch" },
    hidden: { t: null },
    extra: [{ id: "keep", label: "Keep this path", act(s, st) { st.kept = { v0: s.v0, th: s.th, h: s.h }; } }, { id: "clear", label: "Clear kept path", act(s, st) { st.kept = null; } }],
    draw(s, W, st) {
      const p = proj(s), t = s.t === null ? 0 : Math.min(s.t, p.T);
      const kp = st.kept ? proj(st.kept) : null;
      const maxX = Math.max(10, p.R, kp ? kp.R : 0), maxY = Math.max(8, p.H, kp ? kp.H : 0), H = 330, L = 62, tw = s.h > 0 ? 16 : 0;
      const sc = Math.min((W - L - 60) / maxX, (H - 76) / maxY), X = v => L + v * sc, Y = v => H - 40 - v * sc;
      const nx = nice(0, (W - L - 40) / sc), ny = nice(0, (H - 76) / sc);
      let o = "";
      nx.t.forEach(v => { if (X(v) < W - 12) o += line(X(v), Y(0), X(v), 26, "grid") + txt(X(v), H - 20, n(v), { c: "tick" }); });
      ny.t.forEach(v => { if (Y(v) > 30) o += line(L, Y(v), W - 14, Y(v), "grid") + txt(L - 8 - tw, Y(v) + 4, n(v), { c: "tick", a: "end" }); });
      o += line(L, Y(0), W - 10, Y(0), "axis") + line(L, Y(0), L, 26, "axis") + (X(p.R) < W / 2 ? txt(W - 10, H - 4, "distance (m)", { a: "end", c: "lab" }) : txt(L, H - 4, "distance (m)", { a: "start", c: "lab" })) + txt(6, 12, "height (m)", { a: "start", c: "lab" });
      if (s.h > 0) o += rect(L - 12, Y(s.h), 12, s.h * sc, "obj", 0);
      const curve = (q, sp) => { const a = []; for (let i = 0; i <= 60; i++) { const u = q.T * i / 60; a.push([X(q.vx * u), Y(sp.h + q.vy * u - 0.5 * g * u * u)]); } return a; };
      if (kp) o += poly(curve(kp, st.kept), "kept") + txt(Math.min(W - 60, X(kp.R)), Y(0) - 8, `${n(st.kept.th)}°: ${n(kp.R, 1)} m`, { c: "lab" });
      o += poly(curve(p, s), "dash");
      const x = p.vx * t, y = s.h + p.vy * t - 0.5 * g * t * t, vy = p.vy - g * t;
      const step = p.T > 3 ? 0.5 : 0.25;
      for (let u = 0; u <= t + 1e-6; u += step) o += circ(X(p.vx * u), Y(s.h + p.vy * u - 0.5 * g * u * u), 4.5, "ghostball g4");
      if (t === 0) for (let u = step; u <= p.T; u += step) o += circ(X(p.vx * u), Y(s.h + p.vy * u - 0.5 * g * u * u), 4.5, "ghostball g2");
      const vs = Math.min(2.6, 34 / Math.max(p.vx, -p.vyf));
      if (p.vx > 0.3) o += arr(X(x), Y(y), X(x) + p.vx * vs, Y(y), "mv", "v_x", { lx: X(x) + p.vx * vs + 6, ly: Y(y) + 5, a: "start" });
      if (Math.abs(vy) > 0.5) o += arr(X(x), Y(y), X(x), Y(y) - vy * vs, "mv", "v_y", vy > 0 ? { lx: X(x), ly: Y(y) - vy * vs - 8 } : { lx: X(x) + 9, ly: Math.min(H - 10, Y(y) - vy * vs), a: "start" });
      o += circ(X(x), Y(y), 7, "obj ink");
      const vf = Math.hypot(p.vx, p.vyf);
      let note;
      if (s.th === 90) note = s.h > 0 ? R`Straight up. There is no horizontal velocity, so the range is 0 and it lands on the ground directly below the launch point.` : R`Straight up. There is no horizontal velocity, so it lands where it started.`;
      else if (s.th === 0 && s.h === 0) note = R`It is launched flat from ground level, so it is already on the ground. Raise the height or the angle.`;
      else if (s.th === 0) note = R`Launched horizontally, so $v_{0y} = 0$. The time in the air depends only on the height, not on the speed.`;
      else if (s.h === 0) note = R`It lands at the launch height, so the angle ` + n(90 - s.th) + R`° would give the same range.`;
      else note = R`It lands below the launch point. [o:The range formula does not work here], so the time comes from the vertical equation.`;
      return {
        scene: svg(W, H, o, `Projectile path. Range ${n(p.R, 1)} meters, greatest height ${n(p.H, 1)} meters, time in the air ${n(p.T)} seconds.`),
        readout: `t = ${n(t)} s   v_x = ${n(p.vx, 1)} m/s   v_y = ${n(vy, 1)} m/s`,
        math: block([
          ["Split the launch velocity", F(R`v_{0x} = v_0 \cosθ, v_{0y} = v_0 \sinθ`), `v_{0x} = (${b(s.v0, "m/s")})\\cos${b(s.th)}\\b{°} = ${k(p.vx, "m/s")}`, `v_{0y} = (${b(s.v0, "m/s")})\\sin${b(s.th)}\\b{°} = ${k(p.vy, "m/s")}`],
          ["Time in the air, from the vertical motion", F(R`0 = h + v_{0y}t − \frac{1}{2}gt^2`), `0 = ${b(s.h, "m")} + (${k(p.vy, "m/s")})t − (5~m/s²)t^2`, `t = ${G(p.T, "s")}`],
          ["Range, from the horizontal motion", F("Δx = v_{0x}t"), `Δx = (${k(p.vx, "m/s")})(${k(p.T, "s")}) = ${G(p.R, "m", 1)}`],
          ["Greatest height above the ground", F(R`y_{max} = h + \frac{v_{0y}^2}{2g}`), `y_{max} = ${b(s.h, "m")} + \\frac{(${k(p.vy, "m/s")})^2}{2(${b(g, "m/s²")})} = ${G(p.H, "m", 1)}`],
          ["Landing speed", F(R`v = \sqrt{v_x^2 + v_y^2}`), `v = \\sqrt{(${k(p.vx, "m/s")})^2 + (${k(p.vyf, "m/s")})^2} = ${G(vf, "m/s", 1)}`]]),
        note
      };
    }
  };

  /* ---------- 3. table and hanging block ---------- */
  function atw(s) {
    const pull = s.m2 * g, N = s.m1 * g, lim = s.us * N, moves = pull > lim + 1e-9, fr = moves ? s.uk * N : pull, a = moves ? (pull - fr) / (s.m1 + s.m2) : 0;
    return { pull, N, lim, moves, fr, a, T: s.m2 * (g - a), edge: Math.abs(pull - lim) < 1e-9 };
  }
  const DROP = 1.2;
  LABS.atwood = {
    title: "Block on a table with a hanging block",
    blurb: R`Change the two masses and the friction. Both free body diagrams and the math follow along. Press Release to let the blocks go.`,
    tries: [
      R`Press "Set to the exact limit". Static friction is at its maximum. What is the acceleration?`,
      R`Set both friction values to 0. Can the tension ever equal the full weight of the hanging block while it accelerates?`,
      R`Double both masses. What happens to the acceleration?`],
    controls: [
      { k: "m1", label: "Block on the table", sym: "m_1", unit: "kg", min: 1, max: 10, step: 0.5, val: 5 },
      { k: "m2", label: "Hanging block", sym: "m_2", unit: "kg", min: 0.5, max: 10, step: 0.05, val: 3 },
      { k: "us", label: "Static friction coefficient", sym: "μ_s", unit: "", min: 0, max: 0.8, step: 0.05, val: 0.3 },
      { k: "uk", label: "Kinetic friction coefficient", sym: "μ_k", unit: "", min: 0, max: 0.8, step: 0.05, val: 0.2 }],
    fix(s, changed) { if (s.uk > s.us) { if (changed === "uk") s.us = s.uk; else s.uk = s.us; } },
    anim: { key: "t", dur: s => { const q = atw(s); return q.moves ? Math.sqrt(2 * DROP / q.a) : 1; }, rate: 1, label: "Release" },
    hidden: { t: null },
    extra: [{ id: "limit", label: "Set to the exact limit", act(s) { if (s.us < 0.1) { s.us = 0.3; s.uk = 0.2; } s.m2 = +(s.us * s.m1).toFixed(4); if (s.m2 < 0.5) { s.m1 = 5; s.m2 = +(s.us * 5).toFixed(4); } } }],
    draw(s, W) {
      const q = atw(s), t = s.t || 0, d = Math.min(DROP, 0.5 * q.a * t * t), H = 270, ty = 110, tx = W * 0.66, sc = Math.min(100, W * 0.17);
      const s1 = 26 + s.m1 * 3.2, s2 = 26 + s.m2 * 3.2, x1 = 40 + d * sc, y2 = ty + 26 + d * sc;
      let o = ground(14, tx, ty) + line(tx, ty, tx, H - 6, "ln") + line(tx - 26, ty + 8, tx - 26, H - 6, "hair");
      const pr = 15, pcx = tx + 12, ropeY = ty - s1 / 2, pcy = ropeY + pr;
      o += line(tx, ty, pcx, pcy, "ln") + circ(pcx, pcy, pr, "obj") + circ(pcx, pcy, 3, "dot");
      o += line(x1 + s1, ropeY, pcx, ropeY, "ln") + line(pcx + pr, pcy, pcx + pr, y2, "ln");
      o += rect(x1, ty - s1, s1, s1, "obj") + txt(x1 + s1 / 2, ty - s1 / 2 + 5, "m_1", { b: true }) + rect(pcx + pr - s2 / 2, y2, s2, s2, "obj") + txt(pcx + pr, y2 + s2 / 2 + 5, "m_2", { b: true });
      if (q.a) { o += arr(x1, ty - s1 - 14, x1 + 20 + q.a * 6, ty - s1 - 14, "ma", "a", { lx: x1 + 30 + q.a * 6, ly: ty - s1 - 9, a: "start" }); }
      o += txt(14, H - 14, q.moves ? "released: it slides" : "released: it stays still", { a: "start", b: true });
      const mx = Math.max(q.N, q.pull);
      const f1 = [["F_g = " + n(q.N, 1) + " N", -90, q.N, "f-w"], ["F_N = " + n(q.N, 1) + " N", 90, q.N, "f-n"], ["F_T = " + n(q.T, 1) + " N", 0, q.T, "f-t"]];
      if (q.fr > 1e-9) f1.push(["F_f = " + n(q.fr, 1) + " N", 180, q.fr, "f-f"]);
      const side = fbd("the table block", f1, { max: mx }) + fbd("the hanging block", [["F_g = " + n(q.pull, 1) + " N", -90, q.pull, "f-w"], ["F_T = " + n(q.T, 1) + " N", 90, q.T, "f-t"]], { max: mx });
      const first = ["Will it move? Compare the pull with the friction limit", F(R`F_{pull} = m_2g`), `F_{pull} = (${b(s.m2, "kg")})(${b(g, "m/s²")}) = ${k(q.pull, "N")}`, F(R`F_{fs,max} = μ_sm_1g`), `F_{fs,max} = (${b(s.us)})(${b(s.m1, "kg")})(${b(g, "m/s²")}) = ${k(q.lim, "N")}`];
      const rows = [first];
      if (q.moves) rows.push(
        ["Kinetic friction while it slides", F("F_{fk} = μ_km_1g"), `F_{fk} = (${b(s.uk)})(${b(s.m1, "kg")})(${b(g, "m/s²")}) = ${k(q.fr, "N")}`],
        ["Acceleration of both blocks", F(R`a = \frac{m_2g − F_{fk}}{m_1 + m_2}`), `a = \\frac{${k(q.pull, "N")} − ${k(q.fr, "N")}}{${b(s.m1, "kg")} + ${b(s.m2, "kg")}} = ${G(q.a, "m/s²")}`],
        ["Tension, from the hanging block", F("F_T = m_2(g − a)"), `F_T = (${b(s.m2, "kg")})(${b(g, "m/s²")} − ${k(q.a, "m/s²")}) = ${G(q.T, "N")}`]);
      else rows.push(
        ["It stays still, so the forces balance", F("a = 0"), `a = ${G(0, "m/s²")}`, F("F_T = m_2g"), `F_T = ${G(q.T, "N")}`, F("F_{fs} = F_T"), `F_{fs} = ${G(q.fr, "N")}`]);
      let note;
      if (q.edge) note = R`[o:Static friction is exactly at its maximum, and the acceleration is still zero.] Add the smallest extra weight and it will slide.`;
      else if (!q.moves) note = R`The pull is below the limit. Static friction is ` + n(q.fr, 1) + R` N, which is only what is needed, not the maximum of ` + n(q.lim, 1) + " N.";
      else note = R`The tension (` + n(q.T) + R` N) is less than the hanging block's weight (` + n(q.pull) + R` N). That difference is what accelerates it.`;
      return { scene: svg(W, H, o, `Block of ${n(s.m1)} kilograms on a table tied to a hanging block of ${n(s.m2)} kilograms. Acceleration ${n(q.a)} meters per second squared.`), side, math: block(rows), note };
    }
  };

  /* ---------- 4. ramp ---------- */
  function rampPhys(s) {
    const W = s.m * g, along = W * Math.sin(rad(s.th)), N = W * Math.cos(rad(s.th)), lim = s.us * N, edge = Math.abs(along - lim) < 1e-6 * W && s.th > 0, moves = along > lim && !edge;
    const fr = moves ? s.uk * N : along, a = moves ? (along - fr) / s.m : 0;
    return { W, along, N, lim, moves, fr, a, edge };
  }
  const SLIDE = 4;
  LABS.ramp = {
    title: "Block on a ramp with static and kinetic friction",
    blurb: R`Tilt the ramp and change the block. The two bars compare the friction the block needs with the friction it can get. When "needs" passes "can get", it slides.`,
    tries: [
      R`Watch the acceleration while you move only the mass slider. What changes, and what does not?`,
      R`Press "Tilt to the exact limit". Is the block accelerating?`,
      R`Set the static coefficient to 0.75. At what angle does it start to slide?`],
    controls: [
      { k: "th", label: "Ramp angle", sym: "θ", unit: "°", min: 0, max: 60, step: 1, val: 37 },
      { k: "m", label: "Block mass", sym: "m", unit: "kg", min: 1, max: 20, step: 1, val: 5 },
      { k: "us", label: "Static friction coefficient", sym: "μ_s", unit: "", min: 0, max: 1, step: 0.05, val: 0.5 },
      { k: "uk", label: "Kinetic friction coefficient", sym: "μ_k", unit: "", min: 0, max: 1, step: 0.05, val: 0.25 }],
    fix(s, changed) { if (s.uk > s.us) { if (changed === "uk") s.us = s.uk; else s.uk = s.us; } },
    anim: { key: "t", dur: s => { const q = rampPhys(s); return q.moves && q.a > 0 ? Math.sqrt(2 * SLIDE / q.a) : 1; }, rate: 1, label: "Release" },
    hidden: { t: null },
    extra: [{ id: "limit", label: "Tilt to the exact limit", act(s) { if (s.us < 0.05) { s.us = 0.5; s.uk = 0.25; } s.th = Math.atan(s.us) * 180 / Math.PI; } }],
    draw(s, W) {
      const q = rampPhys(s), t = s.t || 0, d = Math.min(SLIDE, 0.5 * q.a * t * t), H = 300, th = rad(s.th);
      const len = Math.min(W - 60, s.th > 1 ? (H - 80) / Math.sin(th) : 1e9), x0 = 26, y0 = H - 34, x1 = x0 + len * Math.cos(th), y1 = y0 - len * Math.sin(th);
      const size = 24 + s.m * 1.3, margin = size + 8;
      let o = ground(8, W - 8, y0) + `<polygon points="${x0},${y0} ${x1},${y0} ${x1},${y1}" class="obj"/>`;
      if (s.th >= 8) o += path(`M ${x0 + 46} ${y0} A 46 46 0 0 0 ${x0 + 46 * Math.cos(th)} ${y0 - 46 * Math.sin(th)}`, "ln") + txt(x0 + 62 * Math.cos(th / 2), y0 - 62 * Math.sin(th / 2) + 5, n(s.th, 1) + "°", { a: "start", b: true });
      const from = len - margin, to = Math.min(120, 0.6 * from), pos = from - (from - to) * d / SLIDE;
      const cx = x0 + pos * Math.cos(th), cy = y0 - pos * Math.sin(th);
      o += `<g transform="rotate(${-s.th} ${cx} ${cy})">${rect(cx, cy - size, size, size, "obj ink2")}${txt(cx + size / 2, cy - size / 2 + 5, "m", { b: true, c: "inv" })}</g>`;
      if (q.a > 0.01) { const ax = cx + (size + 16) * -Math.sin(th), ay = cy - (size + 16) * Math.cos(th), l = 24 + q.a * 6, bx = ax + size * Math.cos(th), by = ay - size * Math.sin(th); o += arr(bx, by, bx - l * Math.cos(th), by + l * Math.sin(th), "ma", "a", { lx: bx - l * Math.cos(th) - 12, ly: by + l * Math.sin(th) }); }
      o += txt(12, 22, q.moves ? "released: it slides" : "released: it stays still", { a: "start", b: true });
      /* needed vs available */
      const mW = 330, bmax = Math.max(q.along, q.lim, 1), bw = v => v / bmax * 200;
      let m = txt(10, 20, "friction it needs to stay still", { a: "start" }) + rect(10, 28, Math.max(1, bw(q.along)), 18, "bar-n", 0) + txt(18 + bw(q.along), 42, n(q.along, 1) + " N", { a: "start", b: true });
      m += txt(10, 74, "most static friction it can get", { a: "start" }) + `<g class="c-o">` + rect(10, 82, Math.max(1, bw(q.lim)), 18, "bar-q", 0) + "</g>" + txt(18 + bw(q.lim), 96, n(q.lim, 1) + " N", { a: "start", b: true });
      const meter = `<div class="fbd">${svg(mW, 112, m, `Friction needed ${n(q.along, 1)} newtons. Most static friction available ${n(q.lim, 1)} newtons.`)}<p class="fbdname">${q.edge ? "Exactly equal: still at rest" : q.moves ? "Needs more than it can get: it slides" : "It can get enough: it stays"}</p></div>`;
      const f = [["F_g = " + n(q.W, 1) + " N", -90, q.W, "f-w"], ["F_N = " + n(q.N, 1) + " N", 90 + s.th, q.N, "f-n"]];
      if (q.fr > 0.05) f.push(["F_f = " + n(q.fr, 1) + " N", s.th, q.fr, "f-f", s.th < 18 ? {} : undefined]);
      const side = fbd("the block", f, { ramp: s.th, max: q.W }) + meter;
      const TH = `${b(s.th, "", 1)}\\b{°}`;
      const rows = [
        ["What pulls it down the slope", F(R`F_{g∥} = mg \sinθ`), `F_{g∥} = (${b(s.m, "kg")})(${b(g, "m/s²")})\\sin${TH} = ${k(q.along, "N")}`],
        ["The most static friction it can get", F(R`F_{fs,max} = μ_smg \cosθ`), `F_{fs,max} = (${b(s.us)})(${b(s.m, "kg")})(${b(g, "m/s²")})\\cos${TH} = ${k(q.lim, "N")}`]];
      if (q.moves) rows.push(["It slides, so use kinetic friction. The mass cancels", F(R`a = g(\sinθ − μ_k \cosθ)`), `a = (${b(g, "m/s²")})[\\sin${TH} − (${b(s.uk)})\\cos${TH}]`, `a = ${G(q.a, "m/s²")}`]);
      else rows.push(["It stays still, so the forces along the ramp balance", F(R`F_{fs} = mg \sinθ`), `F_{fs} = ${G(q.along, "N")}`, F("a = 0"), `a = ${G(0, "m/s²")}`]);
      rows.push(["The angle where it slips. No mass in it", F(R`\tanθ_{max} = μ_s`), s.us > 0 ? `θ_{max} = \\tan^{−1}(${b(s.us)}) = ${G(Math.atan(s.us) * 180 / Math.PI, "", 1)}\\g{°}` : `θ_{max} = ${G(0)}\\g{°}`]);
      let note;
      if (q.edge) note = R`[o:Static friction is at its maximum and the acceleration is still zero.] Tilt it a tiny bit more and it slides.`;
      else if (s.th === 0) note = R`On a level surface nothing pulls the block sideways, so there is no friction at all, even though the maximum is ` + n(q.lim, 1) + " N.";
      else if (q.moves) note = R`Move the mass slider: every force changes, but the acceleration stays at ` + n(q.a) + R` m/s². [o:The mass cancels.]`;
      else note = R`Friction is ` + n(q.fr, 1) + R` N, exactly what is needed. It is not at its maximum of ` + n(q.lim, 1) + " N.";
      return { scene: svg(W, H, o, `Block of ${n(s.m)} kilograms on a ${n(s.th, 1)} degree ramp. Acceleration ${n(q.a)} meters per second squared.`), side, math: block(rows), note };
    }
  };

  /* ---------- 5. vertical circle ---------- */
  function circPhys(s) {
    const vb2 = s.v * s.v + 4 * g * s.r, vmin = Math.sqrt(g * s.r), ok = s.v >= vmin - 1e-9;
    return { vb2, vb: Math.sqrt(vb2), vmin, ok, Tt: s.m * s.v * s.v / s.r - s.m * g, Tb: s.m * vb2 / s.r + s.m * g, W: s.m * g };
  }
  const cache = { key: "", pts: null };
  function circPath(s) {
    const key = [s.r, s.v].join();
    if (cache.key === key) return cache.pts;
    const q = circPhys(s), pts = [], dt = 0.004;
    let a = 0, t = 0; /* a = angle from the bottom */
    for (let i = 0; i < 20000; i++) {
      const v2 = q.vb2 - 2 * g * s.r * (1 - Math.cos(a)), v = Math.sqrt(Math.max(0, v2)), T = s.m * v2 / s.r + s.m * g * Math.cos(a);
      if (!q.ok && a > Math.PI / 2 && T <= 0) {
        let x = s.r * Math.sin(a), y = -s.r * Math.cos(a), vx = v * Math.cos(a), vy = v * Math.sin(a);
        for (let j = 0; j < 5000; j++) {
          pts.push({ t, x, y, free: true, v: Math.hypot(vx, vy) });
          x += vx * dt; y += vy * dt - 0.5 * g * dt * dt; vy -= g * dt; t += dt;
          if (j > 5 && Math.hypot(x, y) >= s.r) break;
        }
        break;
      }
      pts.push({ t, x: s.r * Math.sin(a), y: -s.r * Math.cos(a), v, a });
      if (a >= 2 * Math.PI) break;
      a += v / s.r * dt; t += dt;
    }
    cache.key = key; cache.pts = pts;
    return pts;
  }
  LABS.circle = {
    title: "Ball in a vertical circle",
    blurb: R`Set the ball's speed at the top of the circle. Its speed at the bottom comes from energy (topic 3.4): it falls a height of $2r$, so $v_{bot}² = v_{top}² + 4gr$.`,
    tries: [
      R`Lower the speed until the tension at the top is zero. Which force is turning the ball now?`,
      R`Go slower than that and press Play. What does the string do?`,
      R`Change the speed and watch the difference between the two tensions. Does it change? (As long as the string stays tight, it is always 6 times the weight.)`],
    controls: [
      { k: "m", label: "Ball mass", sym: "m", unit: "kg", min: 0.1, max: 2, step: 0.1, val: 0.5 },
      { k: "r", label: "String length (radius)", sym: "r", unit: "m", min: 0.2, max: 2, step: 0.1, val: 0.6 },
      { k: "v", label: "Speed at the top", sym: "v_{top}", unit: "m/s", min: 0, max: 10, step: 0.1, val: 5 }],
    anim: { key: "t", dur: s => { const p = circPath(s); return p[p.length - 1].t; }, rate: 0.35, loop: true, label: "Play" },
    hidden: { t: null },
    extra: [{ id: "min", label: "Set to the slowest safe speed", act(s) { s.v = Math.sqrt(g * s.r); } }],
    draw(s, W) {
      const q = circPhys(s), pts = circPath(s), w = Math.min(W, 460), H = 340, R0 = 104, cx = w / 2, cy = H / 2 - 4;
      let p = s.t === null ? null : pts[Math.min(pts.length - 1, Math.floor(s.t / 0.004))];
      if (!p) p = q.ok ? { x: 0, y: s.r, v: s.v, a: Math.PI } : pts[0];
      const X = v => cx + v / s.r * R0, Y = v => cy - v / s.r * R0, bx = X(p.x), by = Y(p.y);
      let o = circ(cx, cy, R0, "ring") + circ(cx, cy, 4, "dot");
      if (!q.ok) { const f = pts.filter(z => z.free); if (f.length) { o += poly(f.filter((z, i) => i % 6 === 0).map(z => [X(z.x), Y(z.y)]), "dash") + circ(X(f[0].x), Y(f[0].y), 4, "dot") + txt(X(f[0].x) + 12, Y(f[0].y) - 10, "string goes slack", { a: "start", b: true }); } }
      const big = Math.max(q.Tb, 1), len = 92;
      if (p.free) o += path(`M ${cx} ${cy} Q ${(cx + bx) / 2 + 16} ${(cy + by) / 2 + 26} ${bx} ${by}`, "ln");
      else o += line(cx, cy, bx, by, "ln");
      const T = p.free ? 0 : s.m * p.v * p.v / s.r + s.m * g * Math.cos(p.a), wl = Math.max(12, q.W / big * len);
      const top = Math.abs(p.x) < 0.12 * s.r && !p.free;
      o += arr(bx - (top ? 6 : 0), by, bx - (top ? 6 : 0), by + wl, "f-w", "F_g", { lx: bx - (top ? 16 : -10), ly: by + wl + (top ? 0 : 8), a: top ? "end" : "start" });
      if (T > 0.02 * big) { const L = T / big * len, ux = (cx - bx) / R0, uy = (cy - by) / R0, ox = top ? 6 : 0; o += arr(bx + ox, by, bx + ox + ux * L, by + uy * L, "f-t", "F_T", { lx: bx + ox + ux * L + (top ? 12 : 14), ly: by + uy * L + 4, a: "start" }); }
      o += circ(bx, by, 11, "obj ink") + txt(cx, H - 8, "speed now: " + n(p.v, 1) + " m/s", { b: true });
      const mx = Math.max(q.Tb, 1);
      const topF = [["F_g = " + n(q.W, 1) + " N", -90, q.W, "f-w", { dx: -14, lx: -8, ly: 4, a: "end" }]];
      if (q.Tt > 0.005) topF.push(["F_T = " + n(q.Tt, q.Tt < 0.05 ? 2 : 1) + " N", -90, q.Tt, "f-t", { dx: 14, lx: 10, ly: 4, a: "start" }]);
      const side = (q.ok ? fbd("the ball at the top", topF, { shape: "ball", max: mx, len: 150, cy: 70, h: 250, min: 13, cap: "At the top" }) : `<div class="fbd nofbd"><p>The ball never reaches the top at this speed, so there is no diagram for the top.</p></div>`) +
        fbd("the ball at the bottom", [["F_g = " + n(q.W, 1) + " N", -90, q.W, "f-w"], ["F_T = " + n(q.Tb, 1) + " N", 90, q.Tb, "f-t"]], { shape: "ball", max: mx, len: 150, cy: 180, h: 250, min: 13, cap: q.ok ? "At the bottom" : "At the bottom, where it starts" });
      const rows = [["Slowest speed at the top that keeps the string tight", F(R`v_{min} = \sqrt{gr}`), `v_{min} = \\sqrt{(${b(g, "m/s²")})(${b(s.r, "m")})} = ${G(q.vmin, "m/s")}`]];
      if (q.ok) rows.push(["Tension at the top. Gravity helps, so subtract the weight", F(R`F_{T,top} = \frac{mv_{top}^2}{r} − mg`), `F_{T,top} = \\frac{(${b(s.m, "kg")})(${b(s.v, "m/s")})^2}{${b(s.r, "m")}} − ${k(q.W, "N")} = ${G(q.Tt, "N", q.Tt < 0.05 ? 2 : 1)}`]);
      else rows.push(["Tension at the top", F(R`F_{T,top} = \frac{mv_{top}^2}{r} − mg`), `F_{T,top} = \\frac{(${b(s.m, "kg")})(${b(s.v, "m/s")})^2}{${b(s.r, "m")}} − ${k(q.W, "N")} = ${k(q.Tt, "N", 1)}`, R`\t{A string cannot push, so this is impossible.}`]);
      rows.push(["Speed at the bottom, from energy", F(R`v_{bot} = \sqrt{v_{top}^2 + 4gr}`), `v_{bot} = \\sqrt{(${b(s.v, "m/s")})^2 + 4(${b(g, "m/s²")})(${b(s.r, "m")})} = ${G(q.vb, "m/s")}`],
        ["Tension at the bottom. Gravity fights, so add the weight", F(R`F_{T,bot} = \frac{mv_{bot}^2}{r} + mg`), `F_{T,bot} = \\frac{(${b(s.m, "kg")})(${k(q.vb, "m/s")})^2}{${b(s.r, "m")}} + ${k(q.W, "N")} = ${G(q.Tb, "N", 1)}`]);
      let note;
      if (!q.ok) note = R`[o:Too slow.] The string goes slack before the ball reaches the top, and the ball falls away from the circle as a projectile.`;
      else if (q.Tt < 0.005) note = R`[o:The tension at the top is zero.] Gravity alone turns the ball. This is the slowest it can go.`;
      else note = R`The bottom tension is larger by ` + n(q.Tb - q.Tt, 1) + R` N, which is 6 times the weight. The string is most likely to break at the bottom.`;
      return { scene: svg(w, H, o, `Ball in a vertical circle. Tension at the top ${q.ok ? n(q.Tt, 1) + " newtons" : "not possible"}. Tension at the bottom ${n(q.Tb, 1)} newtons.`), side, math: block(rows), note };
    }
  };

  /* ---------- 6. roller coaster ---------- */
  const NODES = [0, 10, 50, 85, 120, 135];
  function trackY(x, s) {
    const h = [s.h1, s.h1, 0, s.h2, 0, 0];
    for (let i = 0; i < 5; i++) if (x <= NODES[i + 1]) { const u = (x - NODES[i]) / (NODES[i + 1] - NODES[i]); return h[i] + (h[i + 1] - h[i]) * (1 - Math.cos(Math.PI * u)) / 2; }
    return 0;
  }
  const cc = { key: "", v: null };
  function coast(s) {
    const key = [s.h1, s.h2, s.m, s.f].join();
    if (cc.key === key) return cc.v;
    const pts = [], E = s.m * g * s.h1; let len = 0, px = 0, py = s.h1, stop = null, at = null, rolls = false, back = false;
    for (let i = 0; i <= 1350; i++) {
      const x = i / 10, y = trackY(x, s), ds = Math.hypot(x - px, y - py), pull = s.m * g * (py - y);
      /* until the first slope pulls harder than friction, a push cancels friction, so heat is counted only from there */
      if (!rolls && x > 10 && x <= 50 && pull > s.f * ds) rolls = true;
      if (rolls) len += ds;
      const U = s.m * g * y, Q = s.f * len, K = E - U - Q;
      pts.push({ x, y, len, U, Q, K });
      if (stop === null && rolls && K < -1e-6 * E) {
        /* the exact point between two steps where K reaches 0 */
        const a = pts[i - 1], k0 = Math.max(0, a.K), u = k0 / (k0 - K), mid = (c, d) => c + u * (d - c);
        stop = i - 1; back = -pull > s.f * ds;
        at = { x: mid(a.x, x), y: mid(a.y, y), len: mid(a.len, len), U: mid(a.U, U), Q: mid(a.Q, Q), K: 0 };
      }
      px = x; py = y;
    }
    if (!rolls) { stop = 100; at = pts[100]; }
    cc.key = key; cc.v = { pts, E, stop, at, rolls, back, L: len };
    return cc.v;
  }
  LABS.coaster = {
    title: "Roller coaster with energy bars", wideSide: true,
    blurb: R`The car starts from rest at the top of the first hill. If there is friction, a push cancels it until the slope can pull the car by itself, and heat is counted from that point. Move the position slider or press Play and watch energy change form. The dashed line marks the total energy it started with.`,
    tries: [
      R`With friction at 0, make the second hill higher than the first. What happens, and why?`,
      R`With friction at 0, change only the mass. Does the speed in the valley change?`,
      R`Raise the friction until the car just fails to get over the second hill. Where did the energy go?`],
    controls: [
      { k: "h1", label: "First hill height", sym: "h_1", unit: "m", min: 10, max: 50, step: 1, val: 45 },
      { k: "h2", label: "Second hill height", sym: "h_2", unit: "m", min: 5, max: 50, step: 1, val: 25 },
      { k: "m", label: "Car mass", sym: "m", unit: "kg", min: 100, max: 1000, step: 50, val: 500 },
      { k: "f", label: "Friction force", sym: "F_f", unit: "N", min: 0, max: 1500, step: 50, val: 0 },
      { k: "pos", label: "Position along the track", sym: "", unit: "%", min: 0, max: 100, step: 0.5, val: 37 }],
    anim: { key: "pos", dur: () => 100, custom(s, dt) {
      const c = coast(s), i = Math.round(s.pos / 100 * 1350), p = c.pts[i], lim = c.stop === null ? 1350 : c.stop;
      if (i >= lim) return false;
      const v = Math.max(2.5, Math.sqrt(Math.max(0, 2 * p.K / s.m)));
      const slope = Math.hypot(1, (trackY(p.x + 0.05, s) - trackY(Math.max(0, p.x - 0.05), s)) / 0.1);
      s.pos = Math.min(lim / 13.5, s.pos + v * dt * 1.2 / slope / 1.35);
      return s.pos < lim / 13.5 - 1e-6;
    }, label: "Play" },
    draw(s, W) {
      const c = coast(s), lim = c.stop === null ? 1350 : c.stop, want = Math.round(s.pos / 100 * 1350), i = Math.min(want, lim), stopped = c.stop !== null && want >= lim;
      const p = stopped ? c.at : c.pts[i];
      const K = Math.max(0, p.K), v = Math.sqrt(2 * K / s.m);
      const w = Math.min(W, 560), H = 280, top = 40, sx = (w - 40) / 135, sy = (H - top - 44) / 52, X = x => 20 + x * sx, Y = y => H - 38 - y * sy;
      let o = ground(8, w - 8, Y(0) + 14);
      o += line(X(0), Y(s.h1), X(135), Y(s.h1), "dash") + txt(X(135), Y(s.h1) - 7, "starting height " + n(s.h1) + " m", { a: "end", c: "lab" });
      for (let q = 5; q < 135; q += 10) o += line(X(q), Y(trackY(q, s)) + 3, X(q), Y(0) + 14, "hair");
      o += poly(c.pts.filter((z, j) => j % 10 === 0).map(z => [X(z.x), Y(z.y) + 3]), "thick");
      const a = Math.atan2(-(trackY(p.x + 0.2, s) - trackY(Math.max(0, p.x - 0.2), s)) * sy, 0.4 * sx) * 180 / Math.PI;
      o += `<g transform="translate(${X(p.x)} ${Y(p.y)}) rotate(${a})">${rect(-15, -20, 30, 15, "obj ink2")}${circ(-9, -3, 4, "dot")}${circ(9, -3, 4, "dot")}</g>`;
      o += txt(X(p.x) < 70 ? 20 : Math.min(w - 60, X(p.x)), Math.max(16, Y(p.y) - 32), n(v, 1) + " m/s", { b: true, a: X(p.x) < 70 ? "start" : "middle" });
      o += txt(X(85), Y(0) + 34, n(s.h2) + " m hill", { c: "tick" });
      /* bars */
      const bw = 330, bh = 260, base = 206, full = 156, col = (x, val, cls, name) => { const h = val / c.E * full; return rect(x, base - h, 58, Math.max(0.5, h), cls, 0) + txt(x + 29, base - h - 8, n(val / 1000, 1) + " kJ", { b: true, s: 13 }) + txt(x + 29, base + 19, name, {}); };
      let e = line(16, base - full, bw - 16, base - full, "dash") + txt(16, 22, "total: " + n(c.E / 1000, 1) + " kJ", { a: "start", c: "lab" }) + line(16, base, bw - 16, base, "axis");
      e += col(38, K, "bar-k", "kinetic K") + col(136, p.U, "bar-u", "potential U") + col(234, p.Q, "bar-q", "heat");
      const side = `<div class="fbd">${svg(bw, bh - 24, e, `Energy bars. Kinetic ${n(K / 1000, 1)} kilojoules, potential ${n(p.U / 1000, 1)}, heat ${n(p.Q / 1000, 1)}.`)}<p class="fbdname">${n(K / 1000, 1)} + ${n(p.U / 1000, 1)} + ${n(p.Q / 1000, 1)} = ${n((K + p.U + p.Q) / 1000, 1)} kJ</p></div>`;
      let note;
      if (stopped && !c.rolls) note = R`[o:Friction is too large for the car to roll by itself.] Even on the steepest part of the first slope, gravity's pull along the track is not stronger than the ` + n(s.f) + R` N of friction.`;
      else if (stopped && p.x > 120) note = R`[o:The car stops here, on the level track.] Friction has turned all ` + n(c.E / 1000, 1) + R` kJ of the starting energy into heat.`;
      else if (stopped && c.back) note = R`[o:The car runs out of kinetic energy here, ` + n(p.y, 1) + R` m up, and rolls back.] It does not have enough energy left to go higher.`;
      else if (stopped) note = R`[o:The car runs out of kinetic energy here, ` + n(p.y, 1) + R` m up, and stays there.] Gravity's pull along the track here is not stronger than friction.`;
      else if (i === 0) note = R`At rest at the start, so all of the energy is potential. Press Play.`;
      else if (s.f === 0) note = R`With no friction, $K + U$ is the same everywhere. The speed depends only on how far the car has dropped, not on its mass.`;
      else if (p.len === 0) note = R`A push is canceling friction here, until the slope can pull the car by itself. Heat is counted from that point on.`;
      else note = R`Friction has turned ` + n(p.Q / 1000, 1) + R` kJ into heat over ` + n(p.len, 0) + R` m of track. $K + U$ shrinks, but the three bars still add up to the same total.`;
      return {
        scene: svg(w, H, o, `Roller coaster car at height ${n(p.y, 1)} meters moving at ${n(v, 1)} meters per second.`), side, note,
        math: block([
          ["Energy at the start", F("E = mgh_1"), `E = (${b(s.m, "kg")})(${b(g, "m/s²")})(${b(s.h1, "m")}) = ${k(c.E, "J", 0)}`],
          ["Potential energy here", F("U = mgy"), `U = (${b(s.m, "kg")})(${b(g, "m/s²")})(${k(p.y, "m", 1)}) = ${k(p.U, "J", 0)}`],
          ["Heat so far", F("Q = F_fd"), `Q = (${b(s.f, "N")})(${k(p.len, "m", 1)}) = ${k(p.Q, "J", 0)}`],
          ["Kinetic energy is what is left", F("K = E − U − Q"), `K = ${k(c.E, "J", 0)} − ${k(p.U, "J", 0)} − ${k(p.Q, "J", 0)} = ${G(K, "J", 0)}`],
          ["Speed. Do not forget the square root", F(R`v = \sqrt{\frac{2K}{m}}`), `v = \\sqrt{\\frac{2(${k(K, "J", 0)})}{${b(s.m, "kg")}}} = ${G(v, "m/s", 1)}`]])
      };
    }
  };

  /* ---------- mounting ---------- */
  function mount(el, id) {
    const L = LABS[id], s = {}, st = { kept: null }, uid = "lab-" + id;
    L.controls.forEach(c => { s[c.k] = c.val; });
    Object.assign(s, L.hidden || {});
    el.innerHTML = `<div class="labhead"><h3>Lab: ${L.title}</h3><p>${rich(L.blurb)}</p></div>
      <div class="labgrid">
        <div class="labctl">${L.controls.map(c => `<div class="ctl"><label for="${uid}-${c.k}"><span>${c.label}${c.sym ? " " + math(c.sym) : ""}</span><output id="${uid}-${c.k}-o" class="c-b" for="${uid}-${c.k}"></output></label><input type="range" id="${uid}-${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}"></div>`).join("")}
          <div class="labbtns"><button type="button" class="btn solid" data-act="play">${L.anim.label || "Play"}</button><button type="button" class="btn" data-act="reset">Reset</button>${(L.extra || []).map(x => `<button type="button" class="btn" data-act="x-${x.id}">${x.label}</button>`).join("")}</div>
        </div>
        <div class="labstage"><div class="scene"></div><p class="readout" hidden></p><p class="labnote" aria-live="polite"></p>${L.wideSide ? '<div class="labside"></div>' : ""}</div>
      </div>
      ${L.wideSide ? "" : '<div class="labside"></div>'}
      <div class="labmath"><h4>The math, live</h4><div class="mgrid"></div></div>
      <div class="tries"><h4>Try this</h4><ul>${L.tries.map(t => `<li>${rich(t)}</li>`).join("")}</ul></div>`;
    const q = x => el.querySelector(x), scene = q(".scene"), side = q(".labside"), mg = q(".mgrid"), noteEl = q(".labnote"), ro = q(".readout"), play = q('[data-act="play"]');
    let raf = 0, last = 0, running = false, lastNote = "";
    function sync() {
      L.controls.forEach(c => {
        const i = document.getElementById(`${uid}-${c.k}`), o = document.getElementById(`${uid}-${c.k}-o`);
        if (!i) return;
        if (Math.abs(+i.value - s[c.k]) > 1e-9) i.value = s[c.k];
        o.textContent = n(s[c.k], c.unit === "%" ? 0 : 2) + (c.unit ? (c.unit === "°" || c.unit === "%" ? "" : " ") + c.unit : "");
        i.setAttribute("aria-valuetext", o.textContent);
        i.style.setProperty("--fill", (s[c.k] - c.min) / (c.max - c.min) * 100 + "%");
      });
    }
    function draw(light) {
      const W = Math.max(290, Math.min(760, Math.floor(scene.clientWidth || 600)));
      const r = L.draw(s, W, st);
      scene.innerHTML = r.scene;
      if (r.readout) { ro.hidden = false; ro.innerHTML = r.readout.split("   ").map(x => math(x.replace(/(\d) (m\/s|s)/, "$1~$2"))).join("<span class='gap'></span>"); }
      if (!light || L.live !== false) { side.innerHTML = r.side || ""; side.hidden = !r.side; mg.innerHTML = r.math; }
      if (r.note !== lastNote) { noteEl.innerHTML = rich(r.note); lastNote = r.note; }
      sync();
    }
    function stop() { running = false; cancelAnimationFrame(raf); play.textContent = L.anim.label || "Play"; play.setAttribute("aria-pressed", "false"); }
    function frame(now) {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const A = L.anim; let go = true;
      if (A.custom) go = A.custom(s, dt);
      else {
        const T = A.dur(s); s[A.key] = (s[A.key] || 0) + dt * (A.rate || 1);
        if (s[A.key] >= T) { if (A.loop && (id !== "circle" || circPhys(s).ok)) s[A.key] %= T; else { s[A.key] = T; go = false; } }
      }
      draw(true);
      if (go) raf = requestAnimationFrame(frame); else stop();
    }
    function start() {
      const A = L.anim;
      if (A.custom) { const c = coast(s), end = c.stop === null ? 100 : c.stop / 13.5; if (s.pos >= end - 0.5) s.pos = 0; }
      else if (s[A.key] === null || s[A.key] >= A.dur(s) - 1e-6) s[A.key] = 0;
      running = true; last = performance.now(); play.textContent = "Pause"; play.setAttribute("aria-pressed", "true");
      raf = requestAnimationFrame(frame);
    }
    el.addEventListener("input", e => {
      const c = L.controls.find(c => e.target.id === `${uid}-${c.k}`);
      if (!c) return;
      s[c.k] = +e.target.value;
      if (L.fix) L.fix(s, c.k);
      if (c.k !== L.anim.key && L.hidden) { stop(); Object.assign(s, L.hidden); }
      if (c.k === L.anim.key) stop();
      draw();
    });
    el.addEventListener("click", e => {
      const a = e.target.closest("[data-act]"); if (!a) return;
      const act = a.dataset.act;
      if (act === "play") { if (running) stop(); else start(); return; }
      stop();
      if (act === "reset") { L.controls.forEach(c => { s[c.k] = c.val; }); Object.assign(s, L.hidden || {}); st.kept = null; }
      else { Object.assign(s, L.hidden || {}); L.extra.find(x => "x-" + x.id === act).act(s, st); }
      draw();
    });
    let wasW = 0;
    const ro2 = new ResizeObserver(() => { const w = scene.clientWidth; if (w && w !== wasW) { wasW = w; draw(); } });
    ro2.observe(scene);
    draw();
    return { stop() { stop(); ro2.disconnect(); } };
  }

  window.LABS = LABS;
  window.mountLab = mount;
  window.LABPHYS = { atw, rampPhys, circPhys, circPath, proj, coast };
})();

/* classwork.js: everything built around how my class works.
   CLASSMAP: class lesson numbers and the College Board topics they match.
   ABLE: what I should be able to do after each topic.
   CLASSPAGES: the Methods page and the Mistakes page.   mountBars: the energy bar chart builder. */
(function () {
  "use strict";
  const { svg, txt, line, circ, plot, arr } = D;

  window.CLASSMAP = [
    { unit: "Unit 1: kinematics", rows: [["1.1", "Graphical analysis", ["1-3"], "m-graphs"], ["1.2", "Constant velocity", ["1-2", "1-3"]], ["1.3", "Constant acceleration", ["1-2", "1-3"]], ["1.4", "Free fall", ["1-3"]]] },
    { unit: "Unit 2: forces", rows: [["2.1", "Forces, free body diagrams and Newton's first law", ["1-1", "2-2", "2-4"]], ["2.2", "Newton's third law", ["2-3"]], ["2.3", "Newton's second law, pulleys and inclines", ["2-1", "2-5"]], ["2.4", "Friction", ["2-7"]]] },
    { unit: "Unit 3: projectiles, circles and gravity", rows: [["3.1", "Projectile motion", ["1-4", "1-5"]], ["3.2", "Circular motion and radial net force", ["2-9"]], ["3.3", "Universal gravitation", ["2-6", "2-9"]]] },
    { unit: "Unit 4: energy and work (now)", rows: [["4.1", "Energy, conservation and bar charts", ["3-1", "3-3", "3-4"], "m-bars"], ["4.2", "Hooke's law and elastic energy", ["2-8", "3-3"]], ["4.3", "Work and energy", ["3-2", "3-1"]], ["4.4", "Power", ["3-5"]], ["4.5", "Gravitational energy, general form", ["3-3", "3-4"]]] }];

  window.ABLE = {
    "1-1": [R`Tell a vector from a scalar.`, R`Add vectors on one line using signs.`],
    "1-2": [R`Find displacement, velocity and acceleration with signs.`, R`Say if something is speeding up or slowing down from the signs of $v$ and $a$.`],
    "1-3": [R`Read slope and area from any motion graph.`, R`Pick the right equation from what is given.`, R`Solve free fall and two-stage problems.`],
    "1-4": [R`Add velocities to change from one observer to another.`, R`Explain why two observers moving at constant velocity relative to each other measure the same acceleration.`],
    "1-5": [R`Split a launch into x and y columns.`, R`Find time, range and greatest height.`, R`Predict what changes when the speed, angle or height changes.`],
    "2-1": [R`Choose a system and name its internal and external forces.`, R`Find a center of mass.`],
    "2-2": [R`Draw a free body diagram with only real forces.`, R`Say when the normal force is not equal to $mg$.`],
    "2-3": [R`Name third-law partners and say why they never cancel.`],
    "2-4": [R`Balance forces in x and in y.`, R`Find the tension in angled ropes.`],
    "2-5": [R`Treat connected objects as one system to find $a$, then isolate one to find the tension.`, R`Read a scale in an elevator.`],
    "2-6": [R`Use ratios: what happens to the force when a mass or distance changes.`, R`Find $g$ on another planet.`],
    "2-7": [R`Decide if something moves before using kinetic friction.`, R`Explain why a box at rest on a floor still has $a = 0$ when your push brings static friction to its maximum.`, R`Show that mass cancels on a ramp.`],
    "2-8": [R`Use Hooke's law with the stretch, not the length.`, R`Find $k$ from a graph.`],
    "2-9": [R`Point the net force at the center and write $ΣF = mv²/r$.`, R`Find the tension at the top and bottom of a vertical circle.`, R`Find an orbit's speed and period.`],
    "3-1": [R`Find $K$, and work back to speed without losing the square root.`, R`Compare kinetic energies with ratios.`],
    "3-2": [R`Find the work done by each force, with its sign.`, R`Use net work to find a change in speed.`, R`Get work from the area of a force graph.`],
    "3-3": [R`Find gravitational and spring energy.`, R`Say what system the energy belongs to.`],
    "3-4": [R`Draw an energy bar chart and turn it into an equation.`, R`Decide if friction is outside work or thermal energy.`, R`Join energy with projectiles or circles.`],
    "3-5": [R`Find average and instantaneous power.`, R`Get energy from the area of a power graph.`]
  };

  /* ---------- energy bar chart builder ---------- */
  const NAMES = { Ki: ["K", "K at the start"], Ui: ["U_g", "U_g at the start"], Si: ["U_s", "U_s at the start"], W: ["W", "outside work"], Kf: ["K", "K at the end"], Uf: ["U_g", "U_g at the end"], Sf: ["U_s", "U_s at the end"], Tf: ["ΔE_{th}", "ΔE_th at the end"] };
  const KEYS = ["Ki", "Ui", "Si", "W", "Kf", "Uf", "Sf", "Tf"];
  const Z = { Ki: 0, Ui: 0, Si: 0, W: 0, Kf: 0, Uf: 0, Sf: 0, Tf: 0 };
  const SITS = window.BARSITS = [
    { name: "Dropped ball", story: "A ball is dropped from rest. Start: just released. End: just before it hits the ground, which is our zero height. No air resistance.", sys: ["ball", "Earth"], ans: { Ui: 4, Kf: 4 }, why: { Ki: "It starts at rest.", Ui: "It is above the ground.", Kf: "It is moving.", Uf: "It is at ground level, our zero.", W: "Gravity is inside the system, so it does no outside work." } },
    { name: "Cart into a spring", story: "A cart rolls on a level frictionless track into a spring. Start: before it touches. End: the instant the spring stops it.", sys: ["cart", "spring"], ans: { Ki: 4, Sf: 4 }, why: { Ki: "It is moving.", Kf: "It is stopped for an instant.", Sf: "The spring is squeezed.", W: "The spring is inside the system, so it does no outside work.", Tf: "There is no friction." } },
    { name: "Sled stops, snow inside", story: "A sled slides on level snow and stops. The snow is our zero height. Start: sliding. End: at rest.", sys: ["sled", "snow", "Earth"], ans: { Ki: 4, Tf: 4 }, why: { Ki: "It is moving.", Kf: "It is at rest.", Tf: "The surfaces rub and warm up. That energy is still inside the system.", W: "The snow is inside the system, so friction is not outside work.", Ui: "The snow is our zero height.", Uf: "The sled is still at our zero height." } },
    { name: "Sled stops, sled only", story: "The same sled stops on level snow, but now the system is only the sled. Treat the sled as something that cannot warm up.", sys: ["sled"], ans: { Ki: 4, W: -4 }, why: { Ki: "It is moving.", Kf: "It is at rest.", W: "The snow is outside now. Its friction takes energy out of the sled, so W is negative.", Tf: "The heat is outside this system." } },
    { name: "Crate lifted steadily", story: "A rope lifts a crate at a constant speed. Start: moving, at ground level, which is our zero height. End: moving, higher up.", sys: ["crate", "Earth"], ans: { Ki: 1, W: 3, Kf: 1, Uf: 3 }, same: ["Ki", "Kf", "Constant speed means K is the same at both ends."], why: { Ki: "It is already moving.", Kf: "It is still moving.", Uf: "It is higher than the zero level.", W: "The rope is outside and pulls the way the crate moves, so W is positive." } },
    { name: "Spring launcher", story: "A squeezed spring shoots a ball straight up. Start: at rest, spring squeezed, which is our zero height. End: the highest point. No air resistance.", sys: ["ball", "spring", "Earth"], ans: { Si: 4, Uf: 4 }, why: { Ki: "It starts at rest.", Kf: "At the highest point it stops for an instant.", Si: "The spring is squeezed.", Sf: "The spring is relaxed.", Ui: "The start is the zero level.", Uf: "It is high up.", W: "Nothing outside the system pushes or pulls." } },
    { name: "Rough slope", story: "A skier starts from rest and slides down a rough slope. End: at the bottom, which is our zero height, still moving.", sys: ["skier", "snow", "Earth"], ans: { Ui: 5, Kf: 3, Tf: 2 }, why: { Ki: "They start at rest.", Ui: "They start high up.", Kf: "They are moving at the bottom.", Uf: "The bottom is the zero level.", Tf: "Friction warms the skis and the snow.", W: "Snow and Earth are inside the system." } },
    { name: "Onto a trampoline", story: "You drop from rest onto a trampoline. End: the lowest point, which is our zero height. Ignore losses.", sys: ["you", "trampoline", "Earth"], ans: { Ui: 4, Sf: 4 }, why: { Ki: "You start at rest.", Ui: "You start high up.", Kf: "At the lowest point you stop for an instant.", Sf: "The trampoline is stretched.", Uf: "The lowest point is the zero level.", W: "Everything that acts is inside the system." } },
    { name: "Box pushed on a rough floor", story: "You push a box across a rough level floor. It starts at rest and speeds up. You are outside the system.", sys: ["box", "floor"], ans: { W: 5, Kf: 3, Tf: 2 }, why: { Ki: "It starts at rest.", W: "Your push is from outside and along the motion, so W is positive.", Kf: "It is moving.", Tf: "The box rubs on the floor.", Uf: "The floor is level." } },
    { name: "Skydiver at a steady speed", story: "A skydiver falls at terminal velocity, so the speed is constant. The ground is our zero height. Start: high up. End: lower, but still well above the ground.", sys: ["skydiver", "air", "Earth"], ans: { Ki: 2, Ui: 5, Kf: 2, Uf: 2, Tf: 3 }, same: ["Ki", "Kf", "Constant speed means K is the same at both ends."], less: ["Uf", "Ui", "They are lower at the end, so U_g must be smaller."], why: { Ki: "They are already falling fast.", Ui: "They are high up.", Kf: "They are still falling just as fast.", Uf: "They are still above the ground.", Tf: "The lost U_g warms the air.", W: "The air is inside the system." } },
    { name: "Pendulum halfway down", story: "A pendulum is released from rest. The lowest point is our zero height. End: when it has dropped half of its height.", sys: ["ball", "Earth"], ans: { Ui: 4, Kf: 2, Uf: 2 }, same: ["Kf", "Uf", "Half the height is gone, so half of the energy is K and half is still U_g."], why: { Ki: "It starts at rest.", Ui: "It starts above the lowest point.", Kf: "It is moving.", Uf: "It still has half its height.", W: "The string pulls at a right angle to the motion, so it does no work." } }];
  /* returns a list of what is wrong; empty means correct */
  window.checkBars = function (i, v) {
    const s = SITS[i], a = Object.assign({}, Z, s.ans), out = [], n = k => NAMES[k][1].replace("U_g", "U<sub>g</sub>").replace("U_s", "U<sub>s</sub>").replace("ΔE_th", "ΔE<sub>th</sub>"), why = k => (s.why[k] ? " " + s.why[k] : "");
    KEYS.forEach(k => {
      if (k === "W") { if (Math.sign(v.W) !== Math.sign(a.W)) out.push(`Outside work should be ${a.W === 0 ? "zero" : a.W > 0 ? "positive (energy goes in)" : "negative (energy goes out)"}.${why("W")}`); return; }
      if (!a[k] && v[k]) out.push(`${n(k)} should be empty.${why(k)}`); if (a[k] && !v[k]) out.push(`${n(k)} should have some blocks.${why(k)}`);
    });
    if (!out.length) {
      if (s.same && v[s.same[0]] !== v[s.same[1]]) out.push(s.same[2].replace(/U_g/g, "U<sub>g</sub>"));
      if (s.less && v[s.less[0]] >= v[s.less[1]]) out.push(s.less[2].replace(/U_g/g, "U<sub>g</sub>"));
      const l = v.Ki + v.Ui + v.Si + v.W, r = v.Kf + v.Uf + v.Sf + v.Tf;
      if (l !== r) out.push(`The right bars are filled, but the blocks do not add up. Start plus work is ${String(l).replace("-", "−")}, and the end is ${r}. Energy cannot appear or vanish.`);
    }
    return out;
  };
  window.barAnswer = i => Object.assign({}, Z, SITS[i].ans);

  window.mountBars = function (el) {
    let i = 0, v = Object.assign({}, Z);
    const nm = k => math(NAMES[k][0]);
    const col = k => `<div class="bcol"><div class="bstack" data-col="${k}"></div><span class="blab">${nm(k)}</span><span class="bbtn"><button type="button" data-b="${k}" data-by="-1" aria-label="Take a block from ${NAMES[k][1].replace("_", " ")}">−</button><button type="button" data-b="${k}" data-by="1" aria-label="Add a block to ${NAMES[k][1].replace("_", " ")}">+</button></span></div>`;
    el.innerHTML = `<div class="labhead"><h3>Build an energy bar chart</h3><p>Pick a situation. Add blocks until the picture is right, then check it. The number of blocks is up to you, as long as the totals match.</p></div>
      <div class="bpick"><label for="bsit">Situation</label> <select id="bsit">${SITS.map((s, j) => `<option value="${j}">${j + 1}. ${s.name}</option>`).join("")}</select></div>
      <div class="bstory"><p id="bstory"></p></div>
      <div class="bchart"><div class="bgroup" role="group" aria-label="Start"><h4>Start</h4><div class="bcols">${["Ki", "Ui", "Si"].map(col).join("")}</div></div>
        <div class="bgroup bmid" role="group" aria-label="System and outside work"><h4>System</h4><div class="bsys" id="bsys"></div><p class="bw" id="bw"></p><span class="blab">Outside work ${nm("W")}</span><span class="bbtn"><button type="button" data-b="W" data-by="-1" aria-label="One more block of energy out">−</button><button type="button" data-b="W" data-by="1" aria-label="One more block of energy in">+</button></span></div>
        <div class="bgroup" role="group" aria-label="End"><h4>End</h4><div class="bcols">${["Kf", "Uf", "Sf", "Tf"].map(col).join("")}</div></div></div>
      <p class="beq" id="beq"></p>
      <div class="bacts"><button type="button" class="btn solid" data-bar="check">Check my chart</button><button type="button" class="btn" data-bar="show">Show a correct chart</button><button type="button" class="btn" data-bar="clear">Clear</button><button type="button" class="btn" data-bar="next">Next situation</button></div>
      <div class="bmsg" id="bmsg" role="status"></div>`;
    const $ = q => el.querySelector(q), msg = $("#bmsg");
    function draw() {
      const s = SITS[i]; $("#bsit").value = i; $("#bstory").textContent = s.story;
      $("#bsys").innerHTML = s.sys.map(x => `<span>${x}</span>`).join("");
      KEYS.forEach(k => { if (k === "W") return; const c = $(`[data-col="${k}"]`); c.innerHTML = Array.from({ length: v[k] }, () => `<i class="${k[0] === "K" ? "bk" : k[0] === "T" ? "bt" : "bu"}"></i>`).join(""); c.setAttribute("role", "img"); c.setAttribute("aria-label", `${NAMES[k][1].replace("_", " ")}: ${v[k]} blocks`); });
      $("#bw").innerHTML = v.W === 0 ? "No energy crosses the edge" : v.W > 0 ? `<b>${v.W}</b> ${v.W === 1 ? "block" : "blocks"} in` : `<b>${-v.W}</b> ${v.W === -1 ? "block" : "blocks"} out`;
      const sum = ks => ks.filter(k => v[k]).map(k => v[k] + math(`\\t{ }${NAMES[k][0]}`)).join(" + ") || "0";
      const l = v.Ki + v.Ui + v.Si + v.W, r = v.Kf + v.Uf + v.Sf + v.Tf;
      $("#beq").innerHTML = `Start ${sum(["Ki", "Ui", "Si"])}${v.W ? " + " + (v.W > 0 ? v.W : `(−${-v.W})`) + math("\\t{ }W") : ""} ${l === r ? "=" : "≠"} End ${sum(["Kf", "Uf", "Sf", "Tf"])}`;
    }
    const start = j => { i = j; v = Object.assign({}, Z); msg.innerHTML = ""; msg.className = "bmsg"; draw(); };
    const onClick = e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.b) { const k = b.dataset.b, x = v[k] + +b.dataset.by; if (x >= (k === "W" ? -6 : 0) && x <= 6) v[k] = x; msg.innerHTML = ""; msg.className = "bmsg"; draw(); }
      const a = b.dataset.bar; if (!a) return;
      if (a === "clear") start(i); else if (a === "next") start((i + 1) % SITS.length);
      else if (a === "show") { v = window.barAnswer(i); draw(); msg.className = "bmsg"; msg.innerHTML = `<p>This is one correct chart.</p><ul>${KEYS.filter(k => SITS[i].why[k]).map(k => `<li>${NAMES[k][1].replace("U_g", "U<sub>g</sub>").replace("U_s", "U<sub>s</sub>").replace("ΔE_th", "ΔE<sub>th</sub>").replace(/^o/, "O")}: ${v[k] ? "not zero" : "zero"}. ${SITS[i].why[k]}</li>`).join("")}</ul>`; }
      else { const w = window.checkBars(i, v); msg.className = "bmsg " + (w.length ? "no" : "yes"); msg.innerHTML = w.length ? `<p><b>Not yet.</b></p><ul>${w.map(x => `<li>${x.replace(/^o/, "O")}</li>`).join("")}</ul>` : `<p><b>Correct.</b> Every bar is in the right place and the blocks add up. Now write it as an equation: cross out the empty bars and keep the rest.</p>`; }
    };
    const onPick = e => { if (e.target.id === "bsit") start(+e.target.value); };
    el.addEventListener("click", onClick); el.addEventListener("change", onPick); draw();
    return () => { el.removeEventListener("click", onClick); el.removeEventListener("change", onPick); };
  };

  /* ---------- Methods page ---------- */
  const bestFit = () => {
    const p = plot({ x: 62, y: 34, w: 330, h: 190, xr: [0, 0.6], yr: [0, 12], xt: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6], yt: [0, 4, 8, 12], xl: "h (m)", yl: "v² (m²/s²)" });
    let s = p.s + line(p.X(0), p.Y(0), p.X(0.6), p.Y(11.4), "thick"); [[0.1, 2.3], [0.2, 3.4], [0.3, 6.1], [0.4, 7.2], [0.5, 9.9]].forEach(q => { s += circ(p.X(q[0]), p.Y(q[1]), 4.5, "obj ink"); });
    s += circ(p.X(0.06), p.Y(1.14), 7, "obj") + circ(p.X(0.56), p.Y(10.64), 7, "obj") + line(p.X(0.06), p.Y(1.14), p.X(0.56), p.Y(1.14), "dash") + line(p.X(0.56), p.Y(1.14), p.X(0.56), p.Y(10.64), "dash") + txt(p.X(0.36), p.Y(1.14) - 8, "run") + txt(p.X(0.56) + 10, p.Y(6), "rise", { a: "start" });
    return svg(440, 280, s, "Speed squared against height. Five data points scatter around a best-fit line. Two open circles on the line, far apart and not on data points, mark the rise and the run.");
  };
  const LINKS = [["m-graphs", "Read any graph"], ["m-lines", "Make a curve straight"], ["m-bars", "Energy bar charts"], ["m-system", "Whole system first"], ["m-ratios", "Ratios without a calculator"], ["m-labs", "Plan a lab and write about error"], ["m-justify", "Justify and explain"], ["m-labels", "Labels and signs"], ["m-g", "10 or 9.8?"]];
  const sec = (id, h, body) => `<section class="sec" id="${id}"><h2>${h}</h2>${body}</section>`;
  const list = a => `<ul class="points">${a.map(x => `<li>${rich(x)}</li>`).join("")}</ul>`;
  const nums = a => `<ol class="points">${a.map(x => `<li>${rich(x)}</li>`).join("")}</ol>`;
  const tl = id => { const l = LESSONS.find(z => z.id === id); return `<a href="#t${id}">${l.n} ${l.title}</a>`; };

  function methods(h) {
    return `<section class="film pagehead"><div class="wrap"><h1>Methods</h1><p>The ways of working that my class uses in every unit: graphs, straight lines, bar charts, systems, ratios, labs and written answers.</p></div></section>
    <div class="wrap"><ul class="lablist" style="margin-top:34px">${LINKS.map(l => `<li><a href="#${l[0]}">${l[1]}</a></li>`).join("")}</ul>
    ${sec("m-graphs", "Read any graph", `<p>A graph can give you three things: a value you read off, a slope, and an area. Before anything else, read both axis labels and their units.</p>
      ${h.fig({ draw: bestFit, cap: R`Slope = rise ÷ run. Use two points **on the line**, far apart. They should not be data points.` })}
      ${list([R`**Slope units tell you what the slope means.** Divide the vertical unit by the horizontal unit. J/m is N, so it is a force. J/s is W, so it is a power.`, R`**Area units work the same way.** Multiply the two units. N·m is J, so it is work.`, R`A triangle's area needs the ½. Area below the axis is negative.`, R`On a curve, a line through two points gives the average rate. A tangent line gives the rate at one instant.`, R`The **vertical intercept** is the value when the horizontal quantity is zero. Say what it means, with units.`, R`[o:No time on the horizontal axis means the graph says nothing about "faster" or "slower" in time.]`])}
      ${h.table({ head: ["Graph", "Slope", "Area", "Topic"], rows: [["x against t", "velocity", "no meaning", "1.3"], ["v against t", "acceleration", "displacement", "1.3"], ["a against t", "not used here", "change in velocity", "1.3"], [R`$F_{net}$ against a`, "mass", "no meaning", "2.5"], [R`friction against $F_N$`, "coefficient μ", "no meaning", "2.7"], ["spring force against stretch", "spring constant k", "energy stored", "2.8, 3.3"], ["force against position", "not used here", "work", "3.2"], ["K against position", "net force", "no meaning", "3.2"], ["energy against time", "power", "no meaning", "3.5"], ["power against time", "not used here", "energy delivered", "3.5"]] })}`)}
    ${sec("m-lines", "Make a curve straight", `<p>Only a straight line has one slope. If the data curve, change what you plot so the line comes out straight. This is called <b class="term">linearizing</b>.</p>` + nums([R`Write the formula that connects your two quantities.`, R`Get the quantity you measured (the **dependent** one) alone on the left.`, R`Whatever changes on the right goes on the horizontal axis, with its square or its "one over" included.`, R`Everything left over is the slope. Solve the slope for what you want.`]) + h.table({ head: ["Formula", "Plot", "Slope", "What it gives you"], rows: [
      [R`$x = ½at²$`, R`$x$ against $t²$`, R`$½a$`, "acceleration"], [R`$v² = 2gh$`, R`$v²$ against $h$`, R`$2g$`, "g, if no energy is lost. A slope below 20 m/s² shows how much was lost"], [R`$Δx = v_0t$`, R`range against fall time`, R`$v_0$`, "launch speed"], [R`$a = F_{net}/m$`, R`$a$ against $1/m$`, R`$F_{net}$`, "net force"], [R`$F_T = mg \sinθ$`, R`$F_T$ against $\sinθ$`, R`$mg$`, "weight on a frictionless ramp"], [R`$F_c = mv²/r$`, R`$F_c$ against $v²$`, R`$m/r$`, "mass"], [R`$F_g = GMm/r²$`, R`$F_g$ against $1/r²$`, R`$GMm$`, "a planet's mass"], [R`$T² = \frac{4π²}{GM}r³$`, R`$T²$ against $r³$`, R`$\frac{4π²}{GM}$`, "mass of the thing orbited"], [R`$h = \frac{kx²}{2g} · \frac{1}{m}$`, R`$h$ against $1/m$`, R`$\frac{kx²}{2g}$`, "spring constant"]] }) + `<p style="margin-top:16px">Worked examples: <a href="#p-1-3-15">best-fit line</a>, <a href="#p-2-6-9">weigh a planet</a>, <a href="#p-2-9-16">circular motion</a>, <a href="#p-3-4-18">find k</a>, <a href="#p-3-4-19">energy lost</a>.</p>`)}
    ${sec("m-bars", "Energy bar charts", `<p>My class calls these LOL charts, because of the shape: an L for the start, an O for the system, and an L for the end.</p>${nums([R`**Choose the system** and write it in the circle.`, R`**Choose the zero height** and the start and end moments.`, R`**Fill in each bar.** Moving? It has $K$. Above zero? It has $U_g$. Spring stretched or squeezed? It has $U_s$. Rubbing inside the system? It has $ΔE_{th}$.`, R`**Outside work.** Only forces from outside the circle count. Along the motion, energy goes in. Against it, energy goes out. At a right angle, zero.`, R`**Write the equation** straight from the picture: $K_i + U_i + W = K_f + U_f + ΔE_{th}$. Leave out the empty bars.`])}
      <div class="lab" id="barlab"></div>
      <p style="margin-top:18px">${rich(R`[o:The same event can have two correct charts.] If the floor is inside the system, friction makes $ΔE_{th}$. If the floor is outside, friction does negative work. Never count it both ways. Thermal energy from friction is never negative.`)}</p>`)}
    ${sec("m-system", "Whole system first", nums([R`Circle everything that moves together. It has one acceleration.`, R`Pick a positive direction along the motion. It bends around pulleys.`, R`Add only the outside forces along that direction. Tension between the parts is internal, so leave it out.`, R`$a = \frac{ΣF}{m_{\t{system}}}$ with the total mass.`, R`To find a tension or a contact force, isolate **one** object and use $ΣF = ma$ on it alone.`, R`Check: a string that pulls a hanging mass which speeds up downward must have less tension than that mass's weight.`]) + `<p>Practice it in ${tl("2-5")}.</p>`)}
    ${sec("m-ratios", "Ratios without a calculator", `<p>For "what happens if it doubles?", do not plug in numbers. Change each quantity in the formula by its factor and keep the powers.</p>${nums([R`Write the formula.`, R`Cross out everything that stays the same.`, R`Replace each quantity that changes with its factor. Keep it inside the square.`])}
      ${h.table({ head: ["Change", "Formula", "Factor"], rows: [["3 times the time, from rest", R`$Δx = ½at²$`, R`$3² = 9$ times as far`], ["2 times the launch speed, same angle, level ground", R`range goes with $v_0²$`, R`$2² = 4$ times the range`], ["2 times the speed", R`$K = ½mv²$`, R`$2² = 4$ times the energy`], ["2 times the distance", R`$F_g = Gm_1m_2/r²$`, R`$1/2² = 1/4$ of the force`], ["2 times the mass and 2 times the radius", R`$g = GM/R²$`, R`$2/2² = 1/2$ of the field strength`], ["4 times the orbit radius", R`$T²$ goes with $r³$`, R`$\sqrt{4³} = 8$ times the period`], ["half the spring stretch", R`$U_s = ½kx²$`, R`$(1/2)² = 1/4$ of the energy`]] })}`)}
    ${sec("m-labs", "Plan a lab and write about error", `<h3 class="mh">The plan</h3>${nums([R`**Goal:** name the one quantity you want.`, R`**Model:** write the formula and say what you will plot and what the slope means.`, R`**Measure:** list each quantity and the tool. Meterstick, scale, stopwatch, photogate, force sensor, motion detector.`, R`**Change one thing.** Use at least five values. Keep everything else the same, and say what you keep the same.`, R`**Repeat** each value three times and average.`, R`**Analyze:** plot, draw the best-fit line, take the slope from two points on the line, and solve for the goal.`])}
      <h3 class="mh">Error that earns points</h3><p>"Human error" earns nothing. Name one specific cause, then say which way it pushes the result.</p>
      ${h.table({ head: ["Weak", "Strong"], rows: [["Human error with the ruler.", "The ruler was read at an angle, so the stretch came out too large. Since k = F/Δx, the k we found is too small."], ["Friction.", "Friction turned some energy into heat, so the measured speed was too low. The slope of v² against h came out below 2g."], ["We should be more careful.", "Use a photogate instead of a stopwatch, because reaction time is about 0.2 s and the whole fall takes only 0.5 s."]] })}
      <p style="margin-top:16px">${rich(R`**Percent uncertainty** = possible reading error ÷ measured value × 100. The largest one matters most. If the quantity is squared in the formula, its percent counts twice. Example: a ±0.2 cm error on 2.0 cm is 10 percent, and it becomes 20 percent when you square it.`)}</p>
      <p>${rich(R`**Fair test:** to see if surface area changes friction, the mass has to stay the same. If the larger block is also heavier, you cannot tell which one mattered.`)}</p>`)}
    ${sec("m-justify", "Justify and explain", `<p>A number alone earns nothing when the question says "justify". Use three parts.</p>${h.table({ head: ["Part", "What to write", "Example"], rows: [["Claim", "Answer the question in one sentence.", "Two frictionless ramps have the same height. A box released from rest reaches the bottom sooner on the steeper one."], ["Evidence", "The law, formula, graph or data you use.", R`Along a frictionless ramp, $a = g \sinθ$.`], ["Reasoning", "Connect the evidence to the claim with cause and effect.", R`A larger θ gives a larger sin θ, so a larger acceleration over a shorter ramp, and less time.`]] })}
      ${list([R`Do not write "it" when there are two objects. Name them.`, R`For a wrong student's claim, first say what part is right, then what part is wrong and why.`, R`**When a question asks for words, then a formula, then whether they agree:** point to the exact letter in your formula that matches your words. For example: "$r$ is on the bottom of $v = \sqrt{GM/r}$, so a larger orbit is slower, which matches my answer in part (a)."`, R`**Test the ends.** Put 0°, 90° or a huge mass into a formula. If the answer is impossible, the formula is wrong.`])}<p>Try it on the <a href="#free-response">free-response questions</a>.</p>`)}
    ${sec("m-labels", "Labels and signs", h.table({ head: ["Label", "Means", "Remember"], rows: [[R`$F_g$`, "weight, Earth pulling", "Always straight down, even on a ramp"], [R`$F_N$`, "normal force", R`At a right angle to the surface. Not always $mg$`], [R`$F_T$`, "tension", "Always a pull, along the string"], [R`$F_{fs}$, $F_{fk}$`, "static and kinetic friction", "My class also writes f with a small s or k"], [R`$F_s$`, "spring force", "Points back toward the natural length"], [R`$F_{net}$ or $ΣF$`, "the sum of the forces", "Never draw it in the diagram"], [R`$ΔE_{th}$`, "thermal energy from rubbing", "Never negative here. The exam may call it internal energy"], [R`N1L, N2L, N3L`, "Newton's three laws", "Write the law's idea too, not just the short name"]] }) + list([R`Name each force as "type, on what, by what". If you cannot name the "by what", the force is not real.`, R`Put equal tick marks on forces that are the same size.`, R`Choose the positive direction to match the acceleration. In a circle, that is toward the center.`]))}
    ${sec("m-g", "10 or 9.8?", `<p>${rich(R`This whole site uses $g = 10~m/s²$, like my class and the AP exam's own answers. [o:Online homework often grades with 9.8.] If your method is right but the site marks it wrong, redo every line that uses g with 9.8.`)}</p><p>${rich(R`Example: the weight of 4.0 kg is 40 N with 10, and 39.2 N with 9.8. Pick one before you start and never mix them inside a problem.`)}</p>`)}</div>`;
  }

  /* ---------- Mistakes page ---------- */
  const CHECKS = [["Who is in the system?", "Circle it. A force from inside does no outside work."], ["Did I count every bar?", "The start plus outside work must equal the end. Include Ug and thermal energy."], ["What is on the horizontal axis?", "On an energy graph, the slope per meter is a force and the slope per second is a power."], ["Is my slope rise over run?", "Up first, then across. Use two far-apart points on the line."], ["Is anything squared or averaged?", "Square each speed before you subtract. Did I take the square root at the end?"], ["Is it a choose-all question?", "Write T or F next to every choice before you pick anything."]];
  const REAL = [
    { name: "Energy bookkeeping", slips: [
      [R`Leaving out the $U_g$ bar when something ends higher or lower than the zero level.`, R`Go through all the bars in the same order every time: $K$, $U_g$, $U_s$, $ΔE_{th}$. Write 0 for the empty ones.`, "m-bars"],
      [R`Swapping start and end, so a stopping sled starts with no $K$.`, R`Label each chart with a time and a speed first: "start: sliding", "end: at rest".`, "m-bars"],
      [R`Counting friction as outside work when the floor is in the system.`, R`Inside the system, friction makes $ΔE_{th}$. It is outside work only when the floor is outside.`, "p-3-4-10"],
      [R`Finding a slope but not comparing it with the ideal one.`, R`With no losses the slope of $v²$ against $h$ is $2g = 20~m/s²$. A measured 16 means 20 percent was lost.`, "p-3-4-19"]] },
    { name: "Graphs", slips: [
      [R`Dividing run by rise.`, R`Slope is vertical change over horizontal change. Check the units: they must match the meaning.`, "m-graphs"],
      [R`Calling the slope of a K against position graph "power".`, R`J/m is a newton, so it is the net force. Power is J/s.`, "p-3-2-6"],
      [R`Saying "it falls faster" from a graph with no time on it.`, R`Energy against height tells you how much, not how soon.`, "p-3-4-16"],
      [R`Calling a rising power line "constant".`, R`A flat line is constant. A straight slanted line changes at a steady rate.`, "p-3-5-5"]] },
    { name: "Squares and halves", slips: [
      [R`Using $(v − v_0)²$ for the change in $K$.`, R`Square each speed, then subtract. From 10 to 20 m/s: 400 − 100 = 300, not 10² = 100.`, "p-3-2-10"],
      [R`Saying a spring at half the stretch has half the energy.`, R`Energy goes with $x²$, so it has one quarter.`, "p-3-3-5"],
      [R`Forgetting the ½ in a triangle's area.`, R`A line from 0 to 80 W over 4 s covers ½ × 4 × 80 = 160 J.`, "p-3-5-5"],
      [R`Giving the final power when asked for the average.`, R`From rest with a constant net force, the average is half of the final value.`, "p-3-5-9"],
      [R`Forgetting the square root after solving for $v²$.`, R`If the unit is m²/s², you are not finished.`, "t1-3"]] },
    { name: "Springs", slips: [
      [R`Thinking the force and the acceleration point different ways.`, R`On a frictionless level surface the spring force is the net force, so they point the same way: back toward the natural length.`, "t2-8"],
      [R`Two equal springs side by side: using ½k.`, R`Side by side is stiffer, so 2k. End to end is softer, so ½k.`, "p-2-8-5"]] },
    { name: "Forces and numbers", slips: [
      [R`Saying a box you push on a floor accelerates when static friction reaches its maximum.`, R`At the maximum your push and friction still balance, so $a = 0$. It accelerates only after it breaks loose. (On a truck that speeds up, or in a flat curve, friction is the net force, so $a$ is not zero.)`, "t2-7"],
      [R`Not seeing that mass cancels on a ramp.`, R`Every term has $m$. Divide it out before you use numbers.`, "t2-7"],
      [R`Using $F_N = mg$ on a ramp or with an angled pull.`, R`Balance the forces at a right angle to the surface. On a ramp that gives $mg \cosθ$.`, "t2-2"],
      [R`Using the mass as if it were the weight.`, R`Kilograms are not newtons. Multiply by $g$ first.`, "t2-6"],
      [R`Leaving out $\cosθ$ in the work done by an angled force.`, R`Only the part along the motion does work.`, "p-3-2-1"],
      [R`Dividing when you should multiply.`, R`Let the units decide. (m/s) × s is m. (m/s) ÷ s is m/s².`, "t1-2"],
      [R`Mixing $g = 10$ and $g = 9.8$.`, R`Pick one and write it in the givens.`, "m-g"]] }];
  function mistakes(h) {
    const pair = m => `<div class="slip"><p><b class="h">Wrong idea</b>${rich(m[0])}</p><p><b class="h">Right idea</b>${rich(m[1])} <a href="#${m[2]}">See it worked</a></p></div>`;
    return `<section class="film pagehead"><div class="wrap"><h1>Mistakes</h1><p>The slips I have really made on quizzes and homework, next to the right idea. Read the six checks before you hand anything in.</p></div></section>
    <div class="wrap"><section class="sec" id="k-checks"><h2>Six checks before I submit</h2><ol class="checks">${CHECKS.map(c => `<li><b>${c[0]}</b><span>${c[1].replace("Ug", "U<sub>g</sub>")}</span></li>`).join("")}</ol></section>
    <section class="sec" id="k-mine"><h2>My own mistakes</h2>${REAL.map(g => `<h3 class="mh">${g.name}</h3><div>${g.slips.map(pair).join("")}</div>`).join("")}</section>
    <section class="sec" id="k-all"><h2>Common mistakes in every topic</h2>${LESSONS.map(l => `<details class="drv"><summary><span class="dt">${l.n} ${l.title}</span><span>${l.mistakes.length} mistakes</span></summary><div class="in">${l.mistakes.map(m => `<div class="slip"><p><b class="h">The mistake</b>${rich(m.x)}</p><p><b class="h">The fix</b>${rich(m.ok)}</p></div>`).join("")}<p style="margin-top:12px"><a href="#t${l.id}">Go to the lesson</a></p></div></details>`).join("")}</section></div>`;
  }
  window.CLASSPAGES = { methods, mistakes, REAL, CHECKS };
})();

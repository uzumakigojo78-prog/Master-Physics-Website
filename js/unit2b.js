/* unit2b.js: Unit 2, topics 2.6 to 2.9. First quiz option is the right one. */
(function () {
  "use strict";
  const { svg, txt, line, rect, circ, path, arr, ground, fbd, plot, spring, rad } = D;

  /* ---------- 2.6 ---------- */
  LESSONS.push({
    id: "2-6", unit: 2, n: "2.6", title: "Gravitational force", focus: true,
    idea: R`Every mass pulls on every other mass. The pull grows with the masses and gets weaker with the square of the distance between their centers.`,
    figs: [{
      draw() {
        const cy = 105, R0 = 62, ex = 80;
        let s = circ(ex, cy, R0, "obj") + txt(ex, cy + 5, "Earth", { b: true });
        const rows = [[1, "10 N/kg", 92], [2, "2.5 N/kg", 23], [3, "1.1 N/kg", 10.2]];
        s += line(ex, 190, ex + 8 * R0, 190, "axis");
        s += line(ex, 185, ex, 195, "ln") + txt(ex, 212, "center", { c: "tick" });
        rows.forEach((r, i) => {
          const px = i === 0 ? ex + R0 : ex + R0 * r[0];
          s += line(px, cy, px, 190, "dash") + circ(px, cy, 5, "obj ink") + txt(px, 212, r[0] + "R", { c: "tick" });
        });
        s += txt(ex + 4.1 * R0, 34, "field strength (pull on each kilogram)", { a: "start", b: true });
        rows.forEach((r, i) => {
          const y = 62 + i * 34;
          s += txt(ex + 4.1 * R0, y + 5, "at " + r[0] + "R", { a: "start" });
          s += arr(ex + 4.1 * R0 + 56 + r[2] * 1.4, y, ex + 4.1 * R0 + 56, y, "f-w") + txt(ex + 4.1 * R0 + 68 + r[2] * 1.4, y + 5, r[1], { a: "start", b: true });
        });
        return svg(640, 222, s, "Earth with points at one, two and three Earth radii from its center. The gravitational field is 10, then 2.5, then 1.1 newtons per kilogram.");
      },
      cap: R`$R$ is Earth's radius. Go twice as far from the center and gravity drops to one fourth. Go three times as far and it drops to one ninth.`
    }],
    points: [
      R`**Newton's law of universal gravitation** gives the pull between any two masses. $G$ is a constant of nature, $6.67 × 10^{−11}~N·m²/kg²$.`,
      R`[o:The distance r is measured from center to center, not from the surface.] For a satellite at height $h$ above a planet of radius $R$, use $r = R + h$.`,
      R`This is an **inverse-square law**: multiply $r$ by 2 and the force is divided by 4. Multiply $r$ by 3 and the force is divided by 9.`,
      R`A **gravitational field** is the pull on each kilogram at a point in space. Its strength is $g$, in N/kg. The units N/kg and m/s² are the same thing.`,
      R`**Mass** is the amount of matter and never changes with location. **Weight** is the force of gravity on it, and it does change.`,
      R`Close to Earth's surface, $r$ hardly changes, so we treat $g$ as constant.`,
      R`**Apparent weight** is the normal force on you. In orbit you and the ship fall together, so there is no normal force and you feel weightless. [o:Gravity is still strong there.]`,
      R`The **equivalence principle** says that inside a closed box you cannot tell gravity apart from the box accelerating.`,
      R`**Inertial mass** (how hard it is to accelerate) and **gravitational mass** (how hard gravity pulls it) have always been measured to be equal. That is why mass cancels in free fall.`
    ],
    analogy: R`**Wi-Fi signal or light from a bulb.** The signal spreads out over a bigger and bigger sphere as it travels. Twice as far away, the same signal covers 4 times the area, so each spot gets one fourth. Gravity spreads out in the same way.`,
    formulas: [
      { f: R`F_g = G\frac{m_1m_2}{r^2}`, m: R`The gravitational pull between masses $m_1$ and $m_2$ whose centers are $r$ apart.`, w: R`Planets, moons, satellites, or any large distance.`, ap: true },
      { f: R`g = \frac{GM}{r^2}`, m: R`Field strength at a distance $r$ from the center of a mass $M$. It is also the free-fall acceleration there.`, w: R`Finding $g$ on another planet or at a high altitude.` },
      { f: R`F_g = mg`, m: R`Weight, using the local value of $g$.`, w: R`Any time you already know $g$ at that place.` }
    ],
    mistakes: [
      { x: R`Forgetting to square $r$.`, ok: R`Write the ² first, before any numbers. In ratio questions, square the factor: 3 times as far means 1/9.` },
      { x: R`Using the height above the surface as $r$.`, ok: R`Add the planet's radius. At a height of one Earth radius, $r = 2R$.` },
      { x: R`Dividing when you should multiply in a ratio.`, ok: R`Mass is on top of the fraction and distance is on the bottom. Twice the mass means twice the pull. Twice the distance means a quarter of the pull.`, mine: true },
      { x: R`Using 10 (or 9.8) on another planet.`, ok: R`Those numbers belong to Earth's surface only. Work out the local $g$ first.`, mine: true },
      { x: R`Saying astronauts float because there is no gravity in space.`, ok: R`At the space station gravity is still almost 90% as strong as on the ground. They float because everything around them is falling together.` }
    ],
    problems: [
      {
        title: "Standing on the Moon",
        q: R`The Moon has a mass of 7.35 × 10²² kg and a radius of 1.74 × 10⁶ m. An 80 kg astronaut stands still on it. Find (a) the field strength at the surface and (b) the astronaut's weight there.`,
        given: [R`$M = 7.35 × 10^{22}~kg$`, R`$r = 1.74 × 10^6~m$ (at the surface, $r$ is the radius)`, R`$m = 80~kg$`, R`$G = 6.67 × 10^{−11}~N·m²/kg²$`],
        find: [R`(a) the Moon's field strength $g_{Moon}$`, R`(b) the weight $F_g$ on the Moon`],
        fbd: () => fbd("the astronaut", [["F_g = 130 N", -90, 130, "f-w"], ["F_N = 130 N", 90, 130, "f-n"]]),
        steps: [
          ["(a) Use the field formula", R`$\p{g = \frac{GM}{r^2}}$`, R`$\r{g_{Moon}} = \frac{(\b{6.67 × 10^{−11}~N·m²/kg²})(\b{7.35 × 10^{22}~kg})}{(\b{1.74 × 10^6~m})^2}$`, R`Top: $4.90 × 10^{12}~N·m²/kg$`, R`Bottom, squared: $3.03 × 10^{12}~m²$`, R`$\r{g_{Moon}} = \frac{4.90 × 10^{12}~N·m²/kg}{3.03 × 10^{12}~m²} = 1.62~N/kg$`],
          ["(b) Find the weight with the local g", R`[o:Use the Moon's value here. The g = 10 m/s² rule is only for Earth.]`, R`$\p{F_g = mg}$`, R`$\r{F_g} = (\b{80~kg})(1.62~N/kg)$`, R`$\r{F_g} = 130~N$`],
          ["Check the forces", R`The astronaut stands still, so the ground pushes up with $F_N = 130~N$.`]
        ],
        ans: R`(a) $g_{Moon} = 1.62~N/kg$. (b) $F_g = 130~N$, toward the Moon's center`,
        why: R`The astronaut's own mass cancels out of $g$, so the field belongs to the Moon alone. On Earth the same person weighs 800 N, about 6 times more, but their mass is 80 kg in both places.`
      },
      {
        title: "Exam level: ratios with no big numbers",
        q: R`A 500 kg satellite circles Earth at a height equal to one Earth radius. (a) Find the gravitational field strength there. (b) Find the force of gravity on the satellite. (c) Another planet has twice Earth's mass and twice Earth's radius. Find the field strength at its surface.`,
        given: [R`$m = 500~kg$`, R`height $h = R$ (one Earth radius)`, R`other planet: mass $2M$, radius $2R$`, R`at Earth's surface $g = 10~m/s² = 10~N/kg$`],
        find: [R`(a) the field $g_{sat}$ at the satellite`, R`(b) the force $F_g$ on the satellite`, R`(c) the field $g_{planet}$`],
        fbd: () => fbd("the satellite", [["F_g = 1250 N (toward Earth)", -90, 10, "f-w", { lx: 0, ly: 20, a: "middle" }]], { cap: "Forces on the satellite. Gravity is the only one.", len: 80 }),
        steps: [
          ["(a) Find r, then use the ratio", R`$\p{r = R + h}$`, R`$r = R + \b{R} = 2R$, so the satellite is 2 times as far from the center as the surface is.`, R`$\p{g = \frac{GM}{r^2}}$`, R`$\r{g_{sat}} = \frac{GM}{(2R)^2} = \frac{1}{4} × \frac{GM}{R^2}$`, R`The last fraction is just $g$ at Earth's surface.`, R`$\r{g_{sat}} = \frac{1}{4}(\b{10~N/kg}) = 2.5~N/kg$`],
          ["(b) Find the force", R`$\p{F_g = mg}$`, R`$\r{F_g} = (\b{500~kg})(2.5~N/kg)$`, R`$\r{F_g} = 1250~N$`],
          ["(c) Use the ratio again", R`$\r{g_{planet}} = \frac{G(\b{2M})}{(\b{2R})^2} = \frac{2}{4} × \frac{GM}{R^2}$`, R`$\r{g_{planet}} = \frac{1}{2}(\b{10~N/kg}) = 5.0~N/kg$`]
        ],
        ans: R`(a) $g_{sat} = 2.5~N/kg$. (b) $F_g = 1250~N$ toward Earth. (c) $g_{planet} = 5.0~N/kg$`,
        why: R`Writing the new situation as a multiple of a known one lets $G$, $M$ and $R$ cancel. Only the factors are left, and there is no calculator work to get wrong.`
      }],
    quiz: [
      { q: R`Two asteroids attract each other with force $F$. The distance between their centers becomes 3 times as large. What is the new force?`, o: [
        [R`$F/9$`, R`The force depends on $1/r²$, and 3² = 9.`],
        [R`$F/3$`, R`This forgets to square the distance.`],
        [R`$9F$`, R`The square is right but the direction is wrong. Farther apart means weaker.`],
        [R`$F/6$`, R`This multiplies 3 by 2. Squaring means 3 × 3.`]] },
      { q: R`A satellite is at a height above the ground equal to Earth's radius. How does the gravitational field there compare with the field at the surface?`, o: [
        [R`One fourth as strong`, R`From the center, $r = 2R$, so the field is 1/2² = 1/4.`],
        [R`The same`, R`This uses the height as $r$. Distance must be measured from Earth's center.`],
        [R`One half as strong`, R`The distance doubled, but the field depends on the square of the distance.`],
        [R`Zero, because it is in space`, R`Gravity has no edge. It is what keeps the satellite in orbit.`]] },
      { q: R`Why do astronauts float inside the International Space Station?`, o: [
        [R`They and the station are falling around Earth together`, R`Both have the same acceleration, so no floor pushes on them and their apparent weight is zero.`],
        [R`There is no gravity at that height`, R`Gravity there is about 90% as strong as on the ground.`],
        [R`Gravity is balanced by an outward force`, R`Nothing pushes outward. If the forces balanced, the station would fly off in a straight line.`],
        [R`Their mass becomes zero in orbit`, R`Mass does not depend on location.`]] },
      { q: R`A planet has half of Earth's mass and half of Earth's radius. What is the field strength at its surface, compared with Earth's $g$?`, o: [
        [R`$2g$`, R`(1/2) ÷ (1/2)² = (1/2) ÷ (1/4) = 2.`],
        [R`$g$`, R`This treats the two halves as canceling. The radius is squared, so it has a bigger effect.`],
        [R`$g/2$`, R`This uses only the mass. The planet's surface is also closer to its center.`],
        [R`$4g$`, R`This uses only the radius and forgets that the mass is halved too.`]] }
    ]
  });

  /* ---------- 2.7 ---------- */
  LESSONS.push({
    id: "2-7", unit: 2, n: "2.7", title: "Kinetic and static friction", focus: true,
    idea: R`Static friction holds things still by matching your push, up to a limit. Once the object slides, kinetic friction takes over with a steady, usually smaller, force.`,
    lab: "ramp",
    figs: [{
      draw() {
        const p = plot({ x: 70, y: 36, w: 360, h: 180, xr: [0, 100], yr: [0, 60], xt: [0, 20, 40, 60, 80, 100], yt: [10, 20, 30, 40, 50], xl: "your push (N)", yl: "friction (N)" });
        let s = p.s + `<g class="c-o">` + line(p.X(0), p.Y(0), p.X(50), p.Y(50), "thick cur") + line(p.X(50), p.Y(50), p.X(53), p.Y(30), "dash cur") + line(p.X(53), p.Y(30), p.X(100), p.Y(30), "thick cur") + "</g>";
        s += circ(p.X(50), p.Y(50), 5.5, "dot");
        s += txt(p.X(50) + 12, p.Y(50) - 4, "limit: 50 N, and still a = 0", { a: "start", b: true });
        s += txt(p.X(3), p.Y(49), "static:", { a: "start" }) + txt(p.X(3), p.Y(49) + 17, "matches your push", { a: "start", s: 13 });
        s += txt(p.X(78), p.Y(30) - 10, "kinetic: steady 30 N", {});
        return svg(540, 262, s, "Graph of friction against push for a 10 kilogram crate. Friction rises in step with the push up to 50 newtons, then drops to a steady 30 newtons once the crate slides.");
      },
      cap: R`A 10 kg crate with $μ_s = 0.50$ and $μ_k = 0.30$. Friction copies your push exactly until the limit. At the limit itself, the forces still balance.`
    }],
    points: [
      R`**Friction** is the force between two touching surfaces that opposes sliding. It acts along the surface.`,
      R`**Static friction** acts when the surfaces are not sliding on each other. It takes whatever value is needed to prevent sliding, from zero up to a maximum.`,
      R`**Kinetic friction** acts when the surfaces are sliding. Its size stays the same whatever the speed.`,
      R`The **coefficient of friction** ($μ$, "mu") says how grippy two surfaces are. It has no units. For the same pair of surfaces, $μ_s$ is usually larger than $μ_k$.`,
      R`[o:When you push something at rest on a floor, the acceleration is still zero at the instant static friction reaches its maximum.] The object moves only when the push goes above that maximum.`,
      R`Friction depends on the normal force and on $μ$. It does not depend on the contact area.`,
      R`Decision routine: (1) find the friction needed to stay still, (2) find the maximum $μ_sF_N$, (3) if needed ≤ maximum, it stays and friction equals what is needed. Otherwise it slides and you switch to $μ_kF_N$.`,
      R`[o:On a ramp with no other forces, the mass cancels.] A heavy box and a light box made of the same material slip at the same angle and slide with the same acceleration.`,
      R`Friction can point forward. It is what pushes your shoe forward when you walk, and what drags a box along with a speeding-up truck.`
    ],
    analogy: R`**Moving a heavy couch.** Push gently and nothing happens, because the floor pushes back exactly as hard. Push harder and the floor pushes back harder. Then suddenly it breaks loose, and after that it is easier to keep it moving than it was to start it. That drop is the change from static to kinetic friction.`,
    formulas: [
      { f: R`F_{fs} ≤ μ_sF_N`, m: R`Static friction can be anything from zero up to $μ_sF_N$.`, w: R`The surfaces are not sliding. Use the = sign only at the point of slipping.`, ap: true },
      { f: R`F_{fk} = μ_kF_N`, m: R`Kinetic friction has one size for a given normal force. The sheet prints only one friction line, $F_f ≤ μF_N$. For sliding, use the = sign with $μ_k$.`, w: R`The surfaces are sliding.`, ap: true },
      { f: R`\tanθ_{max} = μ_s`, m: R`The steepest ramp angle at which an object stays put. No mass appears.`, w: R`An object on a ramp that is just about to slip.` },
      { f: R`a = g(\sinθ − μ_k \cosθ)`, m: R`Acceleration while sliding down a rough ramp. No mass appears.`, w: R`Sliding down a ramp with only gravity, the normal force and friction.` }
    ],
    mistakes: [
      { x: R`Saying an object you push on a floor accelerates when static friction reaches its maximum.`, ok: R`At the maximum, push = friction, so $ΣF = 0$ and $a = 0$. The acceleration starts only after it breaks loose and friction drops to the kinetic value.`, mine: true },
      { x: R`Thinking a heavier box slides down a ramp faster, or slips sooner.`, ok: R`Gravity's pull, the normal force and friction all contain $m$, and so does $ma$. Divide it out and only $g$, $θ$ and $μ$ are left.`, mine: true },
      { x: R`Setting static friction equal to $μ_sF_N$ automatically.`, ok: R`That is only the maximum. A box that nobody pushes on a level floor has zero static friction.` },
      { x: R`Using $F_N = mg$ on a ramp.`, ok: R`On a ramp $F_N = mg \cosθ$. An angled push or pull also changes the normal force.` }
    ],
    problems: [
      {
        title: "Three pushes on one crate",
        q: R`A 10 kg crate rests on a level floor with μs = 0.50 and μk = 0.30. Find the friction force and the acceleration when you push horizontally with (a) 40 N, (b) 50 N, and (c) 60 N.`,
        given: [R`$m = 10~kg$`, R`$μ_s = 0.50$, $μ_k = 0.30$`, R`pushes of $40~N$, $50~N$ and $60~N$`, R`starts at rest`, R`$g = 10~m/s²$`],
        find: [R`the friction force $F_f$ for each push`, R`the acceleration $a$ for each push`],
        fbd: () => fbd("the crate in (b), at the limit", [["F_g = 100 N", -90, 100, "f-w"], ["F_N = 100 N", 90, 100, "f-n"], ["push = 50 N", 0, 50, "f-t"], ["F_{fs} = 50 N", 180, 50, "f-f"]]) +
          fbd("the crate in (c), sliding", [["F_g = 100 N", -90, 100, "f-w"], ["F_N = 100 N", 90, 100, "f-n"], ["push = 60 N", 0, 60, "f-t"], ["F_{fk} = 30 N", 180, 30, "f-f"]]),
        steps: [
          ["Find the normal force and the static limit", R`Level floor, horizontal push: the normal force equals the weight.`, R`$\p{F_N = mg}$`, R`$F_N = (\b{10~kg})(\b{10~m/s²}) = 100~N$`, R`$\p{F_{fs,max} = μ_sF_N}$`, R`$F_{fs,max} = (\b{0.50})(100~N) = 50~N$`],
          ["(a) Push of 40 N", R`40 N is below the 50 N limit, so the crate stays still and friction matches the push.`, R`$\r{F_f} = 40~N$`, R`$\r{a} = 0~m/s²$`],
          ["(b) Push of 50 N", R`50 N is exactly the limit. Friction can still match it.`, R`$\r{F_f} = 50~N$`, R`$\p{a = \frac{F_{push} − F_f}{m}}$`, R`$\r{a} = \frac{\b{50~N} − 50~N}{\b{10~kg}} = 0~m/s²$`, R`[o:Maximum static friction does not mean moving. The acceleration is still zero.]`],
          ["(c) Push of 60 N", R`60 N is above the limit, so the crate slides and friction becomes kinetic.`, R`$\p{F_{fk} = μ_kF_N}$`, R`$\r{F_f} = (\b{0.30})(100~N) = 30~N$`, R`$\p{a = \frac{F_{push} − F_{fk}}{m}}$`, R`$\r{a} = \frac{\b{60~N} − 30~N}{\b{10~kg}} = 3.0~m/s²$`]
        ],
        ans: R`(a) $F_f = 40~N$, $a = 0~m/s²$. (b) $F_f = 50~N$, $a = 0~m/s²$. (c) $F_f = 30~N$, $a = 3.0~m/s²$`,
        why: R`Static friction is a response, not a fixed number, so you always compare the push with the limit first. Kinetic friction is a fixed number, so once the crate slides you can go straight to the second law.`
      },
      {
        title: "Sliding down a ramp",
        q: R`A 5.0 kg block is placed at rest on a 37° ramp with μs = 0.50 and μk = 0.25. Use sin 37° = 0.60 and cos 37° = 0.80. (a) Does it slide? (b) If so, what is its acceleration? (c) What would change for a 10 kg block?`,
        given: [R`$m = 5.0~kg$`, R`$θ = 37°$, with $\sinθ = 0.60$ and $\cosθ = 0.80$`, R`$μ_s = 0.50$, $μ_k = 0.25$`, R`$g = 10~m/s²$`],
        find: [R`(a) whether it slides`, R`(b) the acceleration $a$`, R`(c) the effect of doubling the mass`],
        fbd: () => fbd("the sliding block", [["F_g = 50 N", -90, 50, "f-w"], ["F_N = 40 N", 127, 40, "f-n"], ["F_{fk} = 10 N", 37, 10, "f-f"]], { ramp: 37 }),
        steps: [
          ["(a) Compare what pulls it with what can hold it", R`Pull along the ramp:`, R`$\p{F_{g∥} = mg \sinθ}$`, R`$F_{g∥} = (\b{5.0~kg})(\b{10~m/s²})(\b{0.60}) = 30~N$`, R`Normal force:`, R`$\p{F_N = mg \cosθ}$`, R`$F_N = (\b{5.0~kg})(\b{10~m/s²})(\b{0.80}) = 40~N$`, R`Greatest static friction:`, R`$\p{F_{fs,max} = μ_sF_N}$`, R`$F_{fs,max} = (\b{0.50})(40~N) = 20~N$`, R`It would need 30 N to stay still, but only 20 N is available. [r:It slides.]`],
          ["(b) Switch to kinetic friction", R`$\p{F_{fk} = μ_kF_N}$`, R`$F_{fk} = (\b{0.25})(40~N) = 10~N$, up the ramp`, R`Take down the ramp as positive.`, R`$\p{a = \frac{mg \sinθ − F_{fk}}{m}}$`, R`$\r{a} = \frac{30~N − 10~N}{\b{5.0~kg}}$`, R`$\r{a} = 4.0~m/s²$`],
          ["(c) Do it with symbols", R`$\p{ma = mg \sinθ − μ_kmg \cosθ}$`, R`[o:Every term has an m, so divide it out.]`, R`$\p{a = g(\sinθ − μ_k \cosθ)}$`, R`$\r{a} = (\b{10~m/s²})[0.60 − (0.25)(0.80)] = 4.0~m/s²$`, R`The mass is gone, so a 10 kg block has the same acceleration.`]
        ],
        ans: R`(a) Yes, it slides. (b) $a = 4.0~m/s²$ down the ramp. (c) Nothing changes: a 10 kg block also has $a = 4.0~m/s²$`,
        why: R`A heavier block is pulled harder down the slope, but it also presses harder (more friction) and is harder to accelerate. All three effects grow by the same factor, so they cancel.`
      }],
    quiz: [
      { q: R`You push on a crate harder and harder. At the instant static friction reaches its maximum value, what is the crate's acceleration?`, o: [
        [R`Zero`, R`At that instant friction still equals your push, so the forces balance.`],
        [R`$μ_sg$`, R`This divides the maximum friction by the mass, as if it were the only force. Your push cancels it.`],
        [R`$(μ_s − μ_k)g$`, R`That is the acceleration just after it breaks loose with the same push. At the maximum itself it has not started.`],
        [R`Small, but not zero`, R`Balanced forces give exactly zero acceleration.`]] },
      { q: R`A 20 kg box sits on a level floor with μs = 0.40. You push it horizontally with 50 N and it does not move. How large is the friction force?`, o: [
        [R`50 N`, R`The box is still, so friction matches your push. The limit is 80 N, so this is allowed.`],
        [R`80 N`, R`This is $μ_sF_N$, the maximum. If friction were 80 N, the box would accelerate toward you.`],
        [R`0 N`, R`Then your 50 N push would have nothing to balance it.`],
        [R`200 N`, R`This is the normal force, not friction.`]] },
      { q: R`Block 1 (2 kg) and block 2 (4 kg) are made of the same material and slide down the same rough ramp. How do their accelerations compare?`, o: [
        [R`They are equal`, R`$a = g(\sinθ − μ_k \cosθ)$ has no mass in it.`],
        [R`Block 2 has twice the acceleration`, R`It is pulled twice as hard, but it has twice the mass and twice the friction.`],
        [R`Block 1 has a larger acceleration, because it has less friction`, R`It also has less pull along the ramp, by the same factor.`],
        [R`They are equal only if there is no friction`, R`Friction is also proportional to the mass, so the mass still cancels.`]] },
      { q: R`A box sits on a board with μs = 0.75. You slowly tilt the board. At about what angle does the box start to slip?`, o: [
        [R`37°`, R`$\tanθ = μ_s$, and tan⁻¹(0.75) = 37°.`],
        [R`49°`, R`This is sin⁻¹(0.75). The normal force also changes with angle, which turns the sine into a tangent.`],
        [R`41°`, R`This is cos⁻¹(0.75). The ratio of the along part to the into part is sin/cos, which is tan.`],
        [R`It depends on the mass of the box`, R`The mass cancels from both sides of $mg \sinθ = μ_smg \cosθ$.`]] }
    ]
  });

  /* ---------- 2.8 ---------- */
  LESSONS.push({
    id: "2-8", unit: 2, n: "2.8", title: "Spring forces",
    idea: R`A spring always pushes or pulls back toward its natural length, and the farther you move it from that length, the harder it pushes or pulls.`,
    figs: [{
      draw() {
        const wall = y => line(40, y - 26, 40, y + 26, "thick");
        let s = line(260, 14, 260, 250, "dash") + txt(260, 268, "natural length", { c: "lab" });
        [[50, 260, ""], [130, 330, "stretched"], [210, 180, "squeezed"]].forEach((r, i) => {
          const y = r[0], x = r[1];
          s += wall(y) + spring(40, y, x, y, 11, 11) + rect(x, y - 20, 44, 40, "obj");
          if (i === 0) s += txt(x + 60, y - 4, "relaxed: no force", { a: "start", b: true });
          if (i === 1) { s += arr(x + 22, y, x - 44, y, "f-t") + txt(x + 60, y - 4, "stretched by Δx:", { a: "start", b: true }) + txt(x + 60, y + 14, "spring pulls back", { a: "start" }); }
          if (i === 2) { s += arr(x + 22, y, x + 98, y, "f-t") + txt(x + 142, y - 4, "squeezed by Δx:", { a: "start", b: true }) + txt(x + 142, y + 14, "spring pushes back", { a: "start" }); }
          if (i) s += txt((x + 260) / 2, y + 36, "Δx", { c: "lab" }) + line(260, y + 24, x, y + 24, "ln");
        });
        return svg(560, 278, s, "Three springs attached to a wall. At natural length there is no force. Stretched, the spring pulls back toward the wall. Squeezed, it pushes away from the wall.");
      },
      cap: R`The force always points back toward the dashed line. $Δx$ is measured from that line, not from the wall.`
    }],
    points: [
      R`The **natural length** (or relaxed length) is the spring's length with no force on it.`,
      R`$Δx$ is the change from the natural length, whether it is a **stretch** or a **compression** (squeeze).`,
      R`The **spring constant** $k$ measures stiffness in N/m. $k = 200$ N/m means 200 N for each meter of stretch, or 2 N for each centimeter.`,
      R`A spring force is a **restoring force**: it always points back toward the relaxed position. That is what the minus sign means.`,
      R`An **ideal spring** has no mass of its own and follows this rule exactly.`,
      R`On a graph of force against stretch, the slope is $k$. A steeper line is a stiffer spring.`,
      R`[o:The spring force changes as the spring moves, so the acceleration changes too.] Kinematic equations do not work here. Use energy (Unit 3) for speeds.`,
      R`When a mass hangs at rest from a spring, the spring force balances the weight.`
    ],
    analogy: R`**A linear mechanical keyboard switch.** Every extra millimeter you press adds the same extra push. (The spring inside is already squeezed a little at rest, so count $Δx$ from its natural length, not from the top of the key.) A switch with a stiffer spring has a bigger $k$. Let go and it always returns to the same resting height.`,
    formulas: [
      { f: R`F_s = −kΔx`, m: R`Hooke's law. The spring force is stiffness times stretch, pointing back toward natural length.`, w: R`Any ideal spring that is stretched or squeezed.`, ap: true },
      { f: R`k = \frac{|F_s|}{|Δx|}`, m: R`Stiffness is force divided by stretch.`, w: R`Finding $k$ from a measurement, or from the slope of a graph.` },
      { f: R`Δx = \frac{mg}{k}`, m: R`How far a hanging mass stretches a spring at rest.`, w: R`A mass hanging still from a vertical spring.` }
    ],
    mistakes: [
      { x: R`Using the whole length of the spring as $Δx$.`, ok: R`Subtract the natural length first. $Δx$ is only the change.` },
      { x: R`Leaving $Δx$ in centimeters.`, ok: R`$k$ is in N/m, so change 5 cm to 0.05 m before you use it.` },
      { x: R`Finding $k$ by multiplying force and stretch.`, ok: R`The unit of $k$ is N/m, and that unit tells you to divide newtons by meters.`, mine: true },
      { x: R`Using $v² = v_0² + 2aΔx$ for a block pushed by a spring.`, ok: R`The acceleration is not constant. You will use energy for this in 3.4.` }
    ],
    problems: [
      {
        title: "Finding k, then riding an elevator",
        q: R`A spring has a natural length of 0.20 m. When a 0.50 kg block hangs at rest from it, its length is 0.25 m. (a) Find the spring constant. (b) The spring and block hang in an elevator that accelerates upward at 2.0 m/s². How far does the spring stretch once the block has stopped bouncing and has the same acceleration as the elevator?`,
        given: [R`$m = 0.50~kg$`, R`natural length $= 0.20~m$`, R`length with the block $= 0.25~m$`, R`$a = 2.0~m/s²$ up in part (b)`, R`$g = 10~m/s²$`],
        find: [R`(a) the spring constant $k$`, R`(b) the new stretch $Δx$`],
        fbd: () => fbd("the block at rest", [["F_g = 5.0 N", -90, 5, "f-w"], ["F_s = 5.0 N", 90, 5, "f-t"]], { max: 6 }) + fbd("the block in the elevator", [["F_g = 5.0 N", -90, 5, "f-w"], ["F_s = 6.0 N", 90, 6, "f-t"]], { max: 6 }),
        steps: [
          ["(a) Find the stretch", R`$\p{Δx = \t{length} − \t{natural length}}$`, R`$Δx = \b{0.25~m} − \b{0.20~m} = 0.05~m$`],
          ["Balance the forces", R`At rest, the spring's pull up equals the weight down.`, R`$\p{F_s = F_g = mg}$`, R`$F_s = (\b{0.50~kg})(\b{10~m/s²}) = 5.0~N$`, R`$\p{k = \frac{F_s}{Δx}}$`, R`$\r{k} = \frac{5.0~N}{0.05~m} = 100~N/m$`],
          ["(b) Write the second law with up positive", R`$\p{F_s − mg = ma}$, so $\p{F_s = m(g + a)}$`, R`$F_s = (\b{0.50~kg})(\b{10~m/s²} + \b{2.0~m/s²}) = 6.0~N$`],
          ["Find the new stretch", R`$\p{Δx = \frac{F_s}{k}}$`, R`$\r{Δx} = \frac{6.0~N}{100~N/m} = 0.060~m$`]
        ],
        ans: R`(a) $k = 100~N/m$. (b) $Δx = 0.060~m$, which is $6.0~cm$`,
        why: R`A spring is a force meter: its stretch reports the force it is giving. In the elevator the spring must support the weight and also accelerate the block, so it stretches 1 cm more.`
      },
      {
        title: "Releasing a squeezed spring",
        q: R`A 2.0 kg block on a frictionless table is pushed against a horizontal spring with k = 200 N/m, squeezing it by 0.10 m. The block is then released. Find (a) its acceleration at the moment of release and (b) its acceleration when the squeeze has dropped to 0.05 m.`,
        given: [R`$m = 2.0~kg$`, R`$k = 200~N/m$`, R`$Δx_1 = 0.10~m$, $Δx_2 = 0.05~m$`, R`no friction`, R`$g = 10~m/s²$`],
        find: [R`(a) the acceleration $a_1$`, R`(b) the acceleration $a_2$`],
        fbd: () => fbd("the block at release", [["F_g = 20 N", -90, 20, "f-w"], ["F_N = 20 N", 90, 20, "f-n"], ["F_s = 20 N", 0, 20, "f-t"]]),
        steps: [
          ["(a) Find the spring force at release", R`Use sizes only. We know the direction: away from the spring.`, R`$\p{F_s = kΔx}$`, R`$F_s = (\b{200~N/m})(\b{0.10~m}) = 20~N$`, R`Vertically, the weight and the normal force balance.`, R`$\p{F_g = mg}$`, R`$F_g = (\b{2.0~kg})(\b{10~m/s²}) = 20~N$, and $F_N = 20~N$`, R`$\p{a = \frac{F_s}{m}}$`, R`$\r{a_1} = \frac{20~N}{\b{2.0~kg}} = 10~m/s²$`],
          ["(b) Repeat with the smaller squeeze", R`$F_s = (\b{200~N/m})(\b{0.05~m}) = 10~N$`, R`$\r{a_2} = \frac{10~N}{\b{2.0~kg}} = 5.0~m/s²$`]
        ],
        ans: R`(a) $a_1 = 10~m/s²$. (b) $a_2 = 5.0~m/s²$, both away from the spring`,
        why: R`Half the squeeze gives half the force and half the acceleration. Because the acceleration keeps dropping, no single value of $a$ would work in a kinematic equation.`
      }],
    quiz: [
      { q: R`A spring is 12 cm long with no load and 15 cm long when pulled with 6.0 N. What is its spring constant?`, o: [
        [R`200 N/m`, R`The stretch is 3 cm = 0.03 m, and 6.0 N ÷ 0.03 m = 200 N/m.`],
        [R`40 N/m`, R`This divides by the full length, 0.15 m. Only the change in length counts.`],
        [R`2.0 N/m`, R`6.0 ÷ 3 = 2.0, but that is N per centimeter. Convert the 3 cm to meters first.`],
        [R`0.18 N/m`, R`This multiplies 6.0 by 0.03. The unit N/m tells you to divide.`]] },
      { q: R`The stretch of an ideal spring is doubled. What happens to the spring force and the spring constant?`, o: [
        [R`The force doubles and the constant stays the same`, R`$k$ belongs to the spring. Only the force changes with stretch.`],
        [R`Both double`, R`$k$ is the slope of the graph, and the slope does not change as you move along a straight line.`],
        [R`The force stays the same and the constant is halved`, R`The force depends on the stretch, so it must change.`],
        [R`The force becomes 4 times as large and the constant stays the same`, R`That is what happens to the stored energy. The force is directly proportional to the stretch.`]] },
      { q: R`On the same graph of force against stretch, the line for spring A is steeper than the line for spring B. Which statement is correct?`, o: [
        [R`Spring A is stiffer, so it needs more force for the same stretch`, R`Slope is $k$, so steeper means stiffer.`],
        [R`Spring A stretches more for the same force`, R`A stiffer spring stretches less for the same force.`],
        [R`Spring A is longer than spring B`, R`The graph shows the change in length, not the total length.`],
        [R`Spring B has a larger spring constant`, R`A smaller slope means a smaller constant.`]] }
    ]
  });

  /* ---------- 2.9 ---------- */
  function rolesFig() {
    let s = "";
    const lab = (x, y, a, b) => txt(x, y, a, { b: true }) + txt(x, y + 17, b, { s: 13 });
    const ctr = (x, y, x2, y2) => line(x, y, x2, y2, "dash") + circ(x2, y2, 3, "dot");
    /* flat curve, seen from behind */
    s += lab(110, 20, "Flat curve", "static friction points in") + ground(24, 196, 130) + rect(112, 96, 52, 34, "obj") + arr(138, 113, 72, 113, "f-f", "F_f", { lx: 72, ly: 101 });
    s += arr(138, 113, 138, 168, "f-w", "F_g", { lx: 148, ly: 166, a: "start" }) + arr(138, 113, 138, 58, "f-n", "F_N", { lx: 148, ly: 66, a: "start" }) + txt(34, 122, "center", { s: 12 });
    /* banked */
    s += lab(330, 20, "Banked curve, no friction", "part of the normal force points in") + `<polygon points="236,170 420,170 420,84" class="obj"/>`;
    s += `<g transform="rotate(-25 340 110)">${rect(314, 86, 52, 32, "obj")}</g>` + arr(337, 102, 310, 36 + 8, "f-n", "F_N", { lx: 296, ly: 62, a: "end" }) + arr(337, 102, 337, 160, "f-w", "F_g", { lx: 347, ly: 158, a: "start" }) + txt(248, 122, "center", { s: 12 });
    /* vertical circle */
    s += lab(545, 20, "Ball on a string", "tension and weight share it") + circ(545, 122, 52, "ring") + circ(545, 122, 3, "dot");
    s += circ(545, 70, 8, "obj ink") + circ(545, 174, 8, "obj ink");
    s += arr(541, 70, 541, 89, "f-w", "F_g", { lx: 533, ly: 90, a: "end" }) + arr(550, 70, 550, 89, "f-t", "F_T", { lx: 558, ly: 90, a: "start" });
    s += arr(550, 174, 550, 117, "f-t", "F_T", { lx: 558, ly: 142, a: "start" }) + arr(541, 174, 541, 193, "f-w", "F_g", { lx: 533, ly: 196, a: "end" });
    /* conical */
    s += lab(200, 238, "Conical pendulum", "sideways part of tension points in") + line(150, 268, 250, 268, "thick") + line(200, 268, 266, 356, "ln") + `<ellipse cx="200" cy="356" rx="66" ry="13" class="ring"/>` + line(200, 268, 200, 356, "dash") + circ(266, 356, 9, "obj ink");
    s += arr(266, 356, 230, 308, "f-t", "F_T", { lx: 262, ly: 314, a: "start" }) + arr(266, 356, 266, 404, "f-w", "F_g", { lx: 276, ly: 400, a: "start" }) + txt(210, 296, "θ", { b: true, a: "start" });
    /* orbit */
    s += lab(460, 238, "Orbit", "gravity is the only force") + circ(460, 345, 24, "obj") + txt(460, 350, "Earth", { s: 12 }) + circ(460, 345, 64, "ring") + circ(524, 345, 7, "obj ink") + arr(524, 345, 488, 345, "f-w", "F_g", { lx: 506, ly: 334 }) + arr(524, 345, 524, 290, "mv", "v", { lx: 534, ly: 298, a: "start" });
    return svg(640, 420, s, "Five kinds of circular motion with the real force that points toward the center: friction on a flat curve, part of the normal force on a banked curve, tension and weight for a ball on a string, the sideways part of tension for a conical pendulum, and gravity for an orbit.");
  }
  LESSONS.push({
    id: "2-9", unit: 2, n: "2.9", title: "Circular motion", focus: true,
    idea: R`Turning is accelerating, even at a steady speed. To move in a circle at a steady speed, the real forces on an object must add up to a net force that points toward the center.`,
    lab: "circle",
    figs: [{ draw: rolesFig, cap: R`"Centripetal force" is a job, not a force. In each picture, look for the real force (or part of one) that points to the center.` }],
    points: [
      R`**Centripetal** means "toward the center". **Centripetal acceleration** ($a_c$) is the acceleration that changes the direction of the velocity.`,
      R`**Uniform circular motion** means moving in a circle at constant speed. The velocity still changes, because its direction does.`,
      R`The velocity is always **tangential**: it touches the circle at one point and is perpendicular to the radius. If the string breaks, the ball leaves in a straight line along the tangent.`,
      R`[o:Never draw a "centripetal force" on a free body diagram.] Draw the real forces, choose the direction toward the center as positive, and set their sum equal to $mv²/r$.`,
      R`Turning does not create an outward force. (A real force can still point away from the center, like gravity at the bottom of a vertical circle.) In a turning car you feel pushed outward because your body tries to go straight while the car turns under you.`,
      R`Flat curve: static friction points to the center. The mass cancels, so trucks and bikes with the same tires have the same safe speed.`,
      R`Banked curve: the road tilts, so part of the normal force points to the center. At one special speed no friction is needed. [o:On the AP exam, banked curves with friction appear only as word questions, without calculations.]`,
      R`Vertical circle: tension is smallest at the top and largest at the bottom, because gravity helps at the top and fights at the bottom.`,
      R`**Minimum speed at the top:** the tension (or normal force) drops to zero and gravity alone does the turning, so $v = \sqrt{gr}$.`,
      R`**Period** ($T$) is the time for one full circle. **Frequency** ($f$) is the number of circles per second, in hertz (Hz).`,
      R`Orbit: gravity is the only force. A bigger orbit means a slower speed and a longer period. The satellite's own mass cancels.`,
      R`If the speed also changes, there is a **tangential acceleration** along the path as well. The total acceleration is the vector sum of the two.`
    ],
    analogy: R`**A washing machine on spin.** The drum wall pushes the clothes toward the center, so they go around. At the holes there is no wall to push on the water, so the water keeps going straight and leaves along the tangent. Nothing threw the water outward. It just stopped being turned.`,
    formulas: [
      { f: R`a_c = \frac{v^2}{r}`, m: R`Centripetal acceleration, toward the center. $r$ is the radius of the circle.`, w: R`Anything moving in a circle or around part of one.`, ap: true },
      { f: R`ΣF_{\t{toward center}} = \frac{mv^2}{r}`, m: R`Real forces toward the center, minus real forces away from it, equal $mv²/r$.`, w: R`The starting line of every circular motion problem.` },
      { f: R`v = \frac{2πr}{T}`, m: R`Speed is one circumference per period.`, w: R`Steady speed when you know, or want, the period.` },
      { f: R`T = \frac{1}{f}`, m: R`Period and frequency are upside-down versions of each other.`, w: R`Changing revolutions per second into seconds per revolution.`, ap: true },
      { f: R`v_{max} = \sqrt{μ_sgr}`, m: R`The fastest safe speed on a flat curve.`, w: R`Static friction is the only force toward the center.` },
      { f: R`\tanθ = \frac{v^2}{rg}`, m: R`Links angle, speed and radius when a tilted force does the turning.`, w: R`A banked curve with no friction, and also a conical pendulum with $θ$ measured from the vertical.` },
      { f: R`F_{T,top} = \frac{mv^2}{r} − mg`, m: R`Tension at the top of a vertical circle. For a loop track, it is the normal force instead.`, w: R`Ball on a string, or a coaster upside down inside a loop.` },
      { f: R`F_{T,bot} = \frac{mv^2}{r} + mg`, m: R`Tension (or normal force) at the bottom.`, w: R`The bottom of any vertical circle or dip.` },
      { f: R`v_{min} = \sqrt{gr}`, m: R`The slowest speed at the top that keeps the string tight or the wheels on the track.`, w: R`The top of a vertical circle or loop.` },
      { f: R`F_N = mg − \frac{mv^2}{r}`, m: R`Normal force at the top of a hill, where the center is below you.`, w: R`A car going over a rounded hill.` },
      { f: R`v = \sqrt{\frac{GM}{r}}`, m: R`Orbital speed around a mass $M$. The satellite's mass is not in it.`, w: R`Circular orbits.` },
      { f: R`T^2 = \frac{4π^2}{GM}r^3`, m: R`Kepler's third law: the period squared is proportional to the radius cubed.`, w: R`Comparing two orbits around the same body.` }
    ],
    mistakes: [
      { x: R`Drawing $mv²/r$ or "centripetal force" as an arrow.`, ok: R`It is the total of the real forces. Put it on the other side of the equals sign.` },
      { x: R`Stopping at $v² = 400$.`, ok: R`A speed that you find from $mv²/r$ comes out as $v²$, so it needs a square root at the end. A speed from $v = 2πr/T$ does not.`, mine: true },
      { x: R`Mixing up the signs at the top and the bottom.`, ok: R`Point your positive axis at the center each time. At the top gravity points toward the center (+). At the bottom it points away (−).` },
      { x: R`Believing a heavier car needs a slower speed on a flat curve.`, ok: R`$μ_smg = mv²/r$ has $m$ on both sides, so it cancels, just as it does on a ramp.`, mine: true },
      { x: R`Using the string's length as the radius of a conical pendulum.`, ok: R`The circle is horizontal, so its radius is $r = L \sinθ$.` }
    ],
    problems: [
      {
        title: "Flat curve",
        q: R`A 1000 kg car goes around a flat curve of radius 50 m. The coefficient of static friction between the tires and the road is 0.80. What is the fastest it can go without sliding?`,
        given: [R`$m = 1000~kg$`, R`$r = 50~m$`, R`$μ_s = 0.80$`, R`$g = 10~m/s²$`],
        find: [R`the greatest speed $v_{max}$`],
        fbd: () => fbd("the car (center of the curve is to the left)", [["F_g = 10,000 N", -90, 100, "f-w"], ["F_N = 10,000 N", 90, 100, "f-n"], ["F_{fs} = 8000 N", 180, 80, "f-f", { lx: 0, ly: -14, a: "middle" }]]),
        steps: [
          ["Vertical forces balance", R`$\p{F_N = mg}$`, R`$F_N = (\b{1000~kg})(\b{10~m/s²}) = 10,000~N$`],
          ["Friction is the only force toward the center", R`The tires are not sliding sideways, so this is static friction, and at the greatest speed it is at its maximum.`, R`$\p{F_{fs,max} = μ_sF_N}$`, R`$F_{fs,max} = (\b{0.80})(10,000~N) = 8000~N$`],
          ["Set the inward force equal to mv²/r", R`$\p{F_{fs,max} = \frac{mv^2}{r}}$, so $\p{v^2 = \frac{F_{fs,max}r}{m}}$`, R`$\r{v}^2 = \frac{(8000~N)(\b{50~m})}{\b{1000~kg}}$`, R`$\r{v}^2 = 400~m²/s²$`],
          ["Take the square root", R`$\r{v_{max}} = \sqrt{400~m²/s²} = 20~m/s$`],
          ["Check with symbols", R`$\p{μ_smg = \frac{mv^2}{r}}$. [o:The mass cancels.]`, R`$\p{v = \sqrt{μ_sgr}}$`, R`$v = \sqrt{(0.80)(10~m/s²)(50~m)} = 20~m/s$`]
        ],
        ans: R`$v_{max} = 20~m/s$`,
        why: R`Turning needs a force toward the center, and on a flat road only friction points that way. The faster you go, the more you need, until friction runs out.`
      },
      {
        title: "Banked curve with no friction",
        q: R`An 800 kg car rounds an icy (frictionless) curve of radius 120 m that is banked at 37°. Use sin 37° = 0.60, cos 37° = 0.80 and tan 37° = 0.75. What speed lets it get around without sliding up or down the bank?`,
        given: [R`$m = 800~kg$`, R`$r = 120~m$`, R`$θ = 37°$, with $\cosθ = 0.80$ and $\tanθ = 0.75$`, R`no friction`, R`$g = 10~m/s²$`],
        find: [R`the speed $v$`],
        fbd: () => fbd("the car (center of the curve is to the left)", [["F_g = 8000 N", -90, 80, "f-w"], ["F_N", 127, 100, "f-n"]], { ramp: 37 }),
        steps: [
          ["Choose level axes, not tilted ones", R`The circle is horizontal, so the acceleration is horizontal. [o:This is different from a block sliding down a ramp.]`],
          ["Vertical: the car does not rise or drop", R`$\p{F_N \cosθ = mg}$`, R`$F_N = \frac{(\b{800~kg})(\b{10~m/s²})}{\b{0.80}} = 10,000~N$`],
          ["Horizontal: the inward part of the normal force does the turning", R`$\p{F_N \sinθ = \frac{mv^2}{r}}$`, R`Divide this equation by the vertical one. $F_N$ and $m$ both cancel.`, R`$\p{\tanθ = \frac{v^2}{rg}}$, so $\p{v^2 = rg \tanθ}$`, R`$\r{v}^2 = (\b{120~m})(\b{10~m/s²})(\b{0.75})$`, R`$\r{v}^2 = 900~m²/s²$`],
          ["Take the square root", R`$\r{v} = \sqrt{900~m²/s²} = 30~m/s$`]
        ],
        ans: R`$v = 30~m/s$`,
        why: R`Tilting the road tilts the normal force toward the center, so the road itself turns the car. The mass cancels, so one bank angle works for motorcycles and trucks.`
      },
      {
        title: "Ball in a vertical circle",
        q: R`A 0.50 kg ball on a 0.60 m string swings in a vertical circle. It moves at 5.0 m/s at the top and 7.0 m/s at the bottom. Find the tension (a) at the top and (b) at the bottom. (c) What is the slowest speed at the top that keeps the string tight?`,
        given: [R`$m = 0.50~kg$`, R`$r = 0.60~m$`, R`$v_{top} = 5.0~m/s$`, R`$v_{bot} = 7.0~m/s$`, R`$g = 10~m/s²$`],
        find: [R`(a) the tension $F_{T,top}$`, R`(b) the tension $F_{T,bot}$`, R`(c) the minimum speed $v_{min}$ at the top`],
        fbd: () => fbd("the ball at the top", [["F_g = 5.0 N", -90, 5, "f-w", { dx: -14, lx: -8, ly: 4, a: "end" }], ["F_T", -90, 15.8, "f-t", { dx: 14, lx: 10, ly: 0, a: "start" }]], { shape: "ball", max: 45.8, len: 165, h: 270, cy: 90, cap: "At the top. Both forces point down, toward the center." }) +
          fbd("the ball at the bottom", [["F_g = 5.0 N", -90, 5, "f-w"], ["F_T", 90, 45.8, "f-t"]], { shape: "ball", max: 45.8, len: 165, h: 270, cy: 205, cap: "At the bottom. Tension points up, toward the center." }),
        steps: [
          ["Find the weight", R`$\p{F_g = mg}$`, R`$F_g = (\b{0.50~kg})(\b{10~m/s²}) = 5.0~N$, down`],
          ["(a) Top: the center is below, so down is positive", R`$\p{F_T + mg = \frac{mv^2}{r}}$, so $\p{F_T = \frac{mv^2}{r} − mg}$`, R`$\r{F_{T,top}} = \frac{(\b{0.50~kg})(\b{5.0~m/s})^2}{\b{0.60~m}} − 5.0~N$`, R`$\r{F_{T,top}} = 20.8~N − 5.0~N = 15.8~N$`],
          ["(b) Bottom: the center is above, so up is positive", R`$\p{F_T − mg = \frac{mv^2}{r}}$, so $\p{F_T = \frac{mv^2}{r} + mg}$`, R`$\r{F_{T,bot}} = \frac{(\b{0.50~kg})(\b{7.0~m/s})^2}{\b{0.60~m}} + 5.0~N$`, R`$\r{F_{T,bot}} = 40.8~N + 5.0~N = 45.8~N$`],
          ["(c) Slowest speed: the tension has just dropped to zero", R`$\p{mg = \frac{mv^2}{r}}$, so $\p{v^2 = gr}$`, R`$\r{v_{min}}^2 = (\b{10~m/s²})(\b{0.60~m}) = 6.0~m²/s²$`, R`$\r{v_{min}} = \sqrt{6.0~m²/s²} = 2.4~m/s$`]
        ],
        ans: R`(a) $F_{T,top} = 15.8~N$. (b) $F_{T,bot} = 45.8~N$. (c) $v_{min} = 2.4~m/s$`,
        why: R`At the top gravity helps pull the ball toward the center, so the string does less. At the bottom gravity pulls away from the center, so the string has to beat gravity and also turn the ball. That is why strings break at the bottom.`
      },
      {
        title: "Conical pendulum",
        q: R`A 0.40 kg ball on a 2.0 m string moves in a horizontal circle, with the string making a 37° angle with the vertical. Use sin 37° = 0.60, cos 37° = 0.80 and tan 37° = 0.75. Find (a) the tension, (b) the speed, and (c) the period.`,
        given: [R`$m = 0.40~kg$`, R`$L = 2.0~m$`, R`$θ = 37°$ from vertical, with $\sinθ = 0.60$, $\cosθ = 0.80$ and $\tanθ = 0.75$`, R`$g = 10~m/s²$`],
        find: [R`(a) the tension $F_T$`, R`(b) the speed $v$`, R`(c) the period $T$`],
        fbd: () => fbd("the ball (center of the circle is to the left)", [["F_g = 4.0 N", -90, 4, "f-w"], ["F_T", 127, 5, "f-t"]], { shape: "ball" }),
        steps: [
          ["(a) Vertical forces balance", R`The ball stays at one height.`, R`$\p{F_T \cosθ = mg}$`, R`$\r{F_T} = \frac{(\b{0.40~kg})(\b{10~m/s²})}{\b{0.80}} = \frac{4.0~N}{0.80}$`, R`$\r{F_T} = 5.0~N$`],
          ["Find the radius of the circle", R`[o:The radius is the horizontal distance, not the string length.]`, R`$\p{r = L \sinθ}$`, R`$r = (\b{2.0~m})(\b{0.60}) = 1.2~m$`],
          ["(b) The horizontal part of the tension points to the center", R`$\p{F_T \sinθ = \frac{mv^2}{r}}$, so $\p{v^2 = \frac{F_Tr \sinθ}{m}}$`, R`$\r{v}^2 = \frac{(5.0~N)(1.2~m)(\b{0.60})}{\b{0.40~kg}} = 9.0~m²/s²$`, R`$\r{v} = \sqrt{9.0~m²/s²} = 3.0~m/s$`],
          ["(c) One lap is one circumference", R`$\p{T = \frac{2πr}{v}}$`, R`$\r{T} = \frac{2π(1.2~m)}{3.0~m/s} = 2.5~s$`]
        ],
        ans: R`(a) $F_T = 5.0~N$. (b) $v = 3.0~m/s$. (c) $T = 2.5~s$`,
        why: R`One slanted force does two jobs. Its vertical part holds the ball up, and its horizontal part turns it. Splitting the tension separates the jobs.`
      },
      {
        title: "Exam level: the space station's orbit",
        q: R`The International Space Station orbits 6.78 × 10⁶ m from Earth's center. Earth's mass is 5.97 × 10²⁴ kg. Find (a) the station's speed and (b) its period in minutes.`,
        given: [R`$r = 6.78 × 10^6~m$ (from Earth's center)`, R`$M = 5.97 × 10^{24}~kg$`, R`$G = 6.67 × 10^{−11}~N·m²/kg²$`],
        find: [R`(a) the speed $v$`, R`(b) the period $T$`],
        fbd: () => fbd("the station", [["F_g (toward Earth)", -90, 10, "f-w"]], { cap: "Forces on the station. Gravity is the only one, and it points to the center of the orbit." }),
        steps: [
          ["(a) Gravity does the turning", R`$\p{\frac{GMm}{r^2} = \frac{mv^2}{r}}$`, R`The station's mass $m$ cancels, and so does one $r$.`, R`$\p{v^2 = \frac{GM}{r}}$`, R`$\r{v}^2 = \frac{(\b{6.67 × 10^{−11}~N·m²/kg²})(\b{5.97 × 10^{24}~kg})}{\b{6.78 × 10^6~m}}$`, R`$\r{v}^2 = 5.87 × 10^7~m²/s²$`, R`$\r{v} = \sqrt{5.87 × 10^7~m²/s²} = 7.66 × 10^3~m/s$`],
          ["(b) One lap is one circumference", R`$\p{T = \frac{2πr}{v}}$`, R`$\r{T} = \frac{2π(\b{6.78 × 10^6~m})}{7.66 × 10^3~m/s}$`, R`$\r{T} = 5.56 × 10^3~s$`, R`$\r{T} = \frac{5.56 × 10^3~s}{60~s/min} = 93~min$`]
        ],
        ans: R`(a) $v = 7.66 × 10^3~m/s$. (b) $T = 93~min$`,
        why: R`Orbiting is falling sideways fast enough to keep missing the ground. Because the mass cancels, an astronaut outside the station follows the same orbit as the whole station.`
      }],
    quiz: [
      { q: R`A ball on a string is swung in a horizontal circle, seen from above. The string breaks. Which way does the ball go at first?`, o: [
        [R`In a straight line along the tangent to the circle`, R`With no inward force, its velocity stops changing direction. That velocity was tangential.`],
        [R`Straight outward, away from the center`, R`The ball had no outward velocity, and no force pushes it outward.`],
        [R`In a wider curve`, R`Curving needs a sideways force. Seen from above, there is none left.`],
        [R`Toward the center`, R`The string was pulling it inward, and that pull is gone.`]] },
      { q: R`A 1000 kg car drives over the top of a round hill of radius 50 m at 10 m/s. What is the normal force on it?`, o: [
        [R`8000 N`, R`The center is below: $mg − F_N = mv²/r$. So $F_N$ = 10,000 N − 2000 N = 8000 N.`],
        [R`12,000 N`, R`This adds $mv²/r$. That is right at the bottom of a dip, not on top of a hill.`],
        [R`10,000 N`, R`This is just $mg$. The car accelerates downward toward the center, so the forces cannot balance.`],
        [R`2000 N`, R`This is $mv²/r$, the net force. The normal force is what is left after subtracting it from the weight.`]] },
      { q: R`A car drives around the same flat curve at twice the speed. How does the friction force it needs change?`, o: [
        [R`It becomes 4 times as large`, R`The needed force is $mv²/r$, and 2² = 4.`],
        [R`It becomes 2 times as large`, R`This forgets that the speed is squared.`],
        [R`It stays the same, because the radius is the same`, R`The needed force also depends on speed.`],
        [R`It becomes half as large`, R`Going faster makes turning harder, not easier.`]] },
      { q: R`Satellite 2 orbits Earth at 4 times the orbital radius of satellite 1. How does its speed compare?`, o: [
        [R`Half as fast`, R`$v = \sqrt{GM/r}$, and $\sqrt{1/4} = 1/2$.`],
        [R`One fourth as fast`, R`This forgets the square root.`],
        [R`Twice as fast`, R`A bigger orbit is slower. The $r$ is on the bottom of the fraction.`],
        [R`You need the satellites' masses`, R`The satellite's mass cancels.`]] },
      { q: R`A loaded truck and a small car have the same tire material. How do their greatest safe speeds on the same flat, dry curve compare?`, o: [
        [R`They are the same`, R`$μ_smg = mv²/r$. The mass cancels, leaving $v = \sqrt{μ_sgr}$.`],
        [R`The truck's is lower, because it is harder to turn`, R`It is harder to turn, but its tires also grip harder, by the same factor.`],
        [R`The truck's is higher, because it has more friction`, R`It has more friction, but it also needs more force to turn.`],
        [R`The car's is higher, because it weighs less`, R`Less weight also means less friction. The two effects cancel.`]] }
    ]
  });
})();

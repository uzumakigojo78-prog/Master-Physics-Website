/* unit3.js: Unit 3, Work, Energy, and Power. First quiz option is the right one. */
(function () {
  "use strict";
  const { svg, txt, line, rect, circ, path, poly, area, arr, ground, fbd, plot, spring, bars, rad } = D;

  /* ---------- 3.1 ---------- */
  LESSONS.push({
    id: "3-1", unit: 3, n: "3.1", title: "Translational kinetic energy",
    idea: R`Kinetic energy is the energy something has because it is moving. It depends on mass, and it depends even more on speed, because the speed is squared.`,
    figs: [{
      draw() {
        let s = "";
        [[1, 40], [2, 180], [3, 380]].forEach(r => {
          const n = r[0], x0 = r[1], u = 44, y0 = 168;
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += rect(x0 + i * u, y0 - (j + 1) * u, u - 3, u - 3, "obj", 2);
          s += txt(x0 + n * u / 2, 192, n === 1 ? "speed v" : "speed " + n + "v", { b: true }) + txt(x0 + n * u / 2, 210, n * n + (n === 1 ? " block of K" : " blocks of K"));
        });
        return svg(540, 222, s, "At speed v there is 1 block of kinetic energy. At 2 v there are 4 blocks. At 3 v there are 9 blocks.");
      },
      cap: R`Double the speed and you get 4 times the kinetic energy. Triple it and you get 9 times.`
    }],
    points: [
      R`**Energy** is the ability to make things change: to move, lift, bend or heat something. It is a scalar, so it has no direction.`,
      R`The unit is the **joule** (J). 1 J = 1 N·m = 1 kg·m²/s². Lifting a small apple by one meter takes about 1 J.`,
      R`**Kinetic energy** ($K$) is the energy of motion. **Translational** means moving from place to place, as opposed to spinning.`,
      R`$K$ is never negative. Mass is positive, and squaring a velocity removes its sign.`,
      R`[o:Speed counts more than mass.] Twice the mass gives twice the $K$. Twice the speed gives 4 times the $K$.`,
      R`To go backward from $K$ to speed, you need a square root.`,
      R`Kinetic energy depends on the reference frame, because speed does. A backpack on your lap in a train has no kinetic energy in the train's frame, but plenty in the ground's frame.`
    ],
    analogy: R`**Braking distance.** A car at 60 mph does not need twice the braking distance of a car at 30 mph. With the same braking force it needs about 4 times the distance, because the brakes have 4 times the energy to get rid of. That is the square at work.`,
    formulas: [
      { f: R`K = \frac{1}{2}mv^2`, m: R`Kinetic energy is half the mass times the speed squared.`, w: R`Anything moving.`, ap: true },
      { f: R`v = \sqrt{\frac{2K}{m}}`, m: R`The same formula solved for speed.`, w: R`You know the energy and want the speed.` }
    ],
    mistakes: [
      { x: R`Forgetting the square root when solving for speed.`, ok: R`Work in this order: multiply $K$ by 2, divide by $m$, then take the square root.`, mine: true },
      { x: R`Squaring the whole thing, as in $(½mv)²$.`, ok: R`Only $v$ is squared. Do the square first, then multiply by $m$ and by ½.` },
      { x: R`Giving kinetic energy a direction or a minus sign.`, ok: R`It is a scalar. −5 m/s and +5 m/s give the same $K$.` }
    ],
    problems: [{
      title: "A cart that slows down",
      q: R`A 2.0 kg cart rolls along a level track at 6.0 m/s. Friction slows it until it has only 9.0 J of kinetic energy left. Find (a) its starting kinetic energy and (b) its new speed.`,
      given: [R`$m = 2.0~kg$`, R`$v_0 = 6.0~m/s$`, R`$K = 9.0~J$ later on`, R`$g = 10~m/s²$`],
      find: [R`(a) the starting kinetic energy $K_0$`, R`(b) the new speed $v$`],
      fbd: () => fbd("the cart (moving right)", [["F_g = 20 N", -90, 20, "f-w"], ["F_N = 20 N", 90, 20, "f-n"], ["F_f", 180, 9, "f-f"]]),
      steps: [
        ["(a) Use the kinetic energy formula", R`$\p{K_0 = \frac{1}{2}mv_0^2}$`, R`$\r{K_0} = \frac{1}{2}(\b{2.0~kg})(\b{6.0~m/s})^2$`, R`$\r{K_0} = \frac{1}{2}(2.0~kg)(36~m²/s²) = 36~J$`],
        ["(b) Solve the formula for speed", R`$\p{K = \frac{1}{2}mv^2}$, so $\p{v^2 = \frac{2K}{m}}$`, R`$\r{v}^2 = \frac{2(\b{9.0~J})}{\b{2.0~kg}} = 9.0~m²/s²$`],
        ["Take the square root", R`$\r{v} = \sqrt{9.0~m²/s²} = 3.0~m/s$`],
        ["Where the units come from", R`$\frac{\t{J}}{\t{kg}} = \frac{\t{kg·m²/s²}}{\t{kg}} = \t{m²/s²}$, so the square root is in $\t{m/s}$.`]
      ],
      ans: R`(a) $K_0 = 36~J$. (b) $v = 3.0~m/s$`,
      why: R`The cart lost three quarters of its energy but only half of its speed. One fourth of the energy means one half of the speed, because √(1/4) = 1/2.`
    }],
    quiz: [
      { q: R`Car A has mass $m$ and speed $2v$. Car B has mass $2m$ and speed $v$. How do their kinetic energies compare?`, o: [
        [R`A has twice as much as B`, R`A: ½m(2v)² = 2mv². B: ½(2m)v² = mv².`],
        [R`They are equal`, R`This treats mass and speed the same way. Speed is squared, so doubling it counts for more.`],
        [R`B has twice as much as A`, R`It is the other way around. Doubling the speed beats doubling the mass.`],
        [R`A has 4 times as much as B`, R`A gets a factor of 4 from its speed, but B gets a factor of 2 from its mass. 4 ÷ 2 = 2.`]] },
      { q: R`A 4.0 kg object has 50 J of kinetic energy. How fast is it moving?`, o: [
        [R`5.0 m/s`, R`$v² = 2(50)/4.0 = 25$ m²/s², and √25 = 5.0 m/s.`],
        [R`25 m/s`, R`This is $v²$. The square root was forgotten.`],
        [R`3.5 m/s`, R`This is √(50/4.0). The 2 was forgotten.`],
        [R`12.5 m/s`, R`This is 50 ÷ 4.0, with neither the 2 nor the square root.`]] },
      { q: R`A bike's kinetic energy goes from 100 J to 400 J. What happened to its speed?`, o: [
        [R`It doubled`, R`The energy went up by a factor of 4, and √4 = 2.`],
        [R`It became 4 times as large`, R`Then the energy would go up by a factor of 16.`],
        [R`It went up by a factor of √2`, R`That would only double the energy.`],
        [R`It cannot be decided without the mass`, R`The mass did not change, so the ratio is enough.`]] }
    ]
  });

  /* ---------- 3.2 ---------- */
  LESSONS.push({
    id: "3-2", unit: 3, n: "3.2", title: "Work",
    idea: R`Work is energy moved into or out of an object by a force. Only the part of the force that points along the motion does any work.`,
    figs: [{
      draw() {
        let s = "";
        const one = (x, title, ang, res, cls) => {
          let g = ground(x, x + 190, 120) + rect(x + 60, 84, 50, 36, "obj") + txt(x + 95, 22, title, { b: true });
          const a = rad(ang);
          g += arr(x + 85, 102, x + 85 + 62 * Math.cos(a), 102 - 62 * Math.sin(a), cls, "F", { lx: x + 85 + 62 * Math.cos(a) + (ang === 180 ? 4 : 10), ly: 102 - 62 * Math.sin(a) + (ang === 180 ? -12 : ang === 90 ? 14 : -4), a: "start" });
          g += arr(x + 60, 146, x + 150, 146, "mv", "d", { lx: x + 160, ly: 151, a: "start" });
          return g + txt(x + 95, 176, res);
        };
        s += one(5, "force helps the motion", 30, "positive work, energy goes in", "f-t") + one(220, "force is sideways", 90, "zero work", "f-n") + one(435, "force fights the motion", 180, "negative work, energy goes out", "f-f");
        return svg(640, 188, s, "Three boxes moving right. A force with a forward part does positive work. An upward force does zero work. A backward force does negative work.");
      },
      cap: R`Compare the direction of the force with the direction of the displacement $d$. That alone decides the sign.`
    }],
    points: [
      R`**Work** ($W$) is a transfer of energy by a force that acts over a distance. It is a scalar, in joules.`,
      R`$θ$ is the angle between the force and the displacement. At 0° the work is positive, at 90° it is zero, and at 180° it is negative.`,
      R`[o:A force that is perpendicular to the motion does zero work.] That covers the normal force on a level floor, and the force that turns something in a circle at constant speed.`,
      R`**Net work** is the work of all the forces added together. The **work–energy theorem** says it equals the change in kinetic energy.`,
      R`Positive net work speeds an object up. Negative net work slows it down.`,
      R`On a graph of force against position, the area under the line is the work. Use this when the force changes.`,
      R`A **conservative force** (gravity, spring) does work that depends only on the start and end points. The path does not matter.`,
      R`A **nonconservative force** (friction, air drag) does work that depends on the path. A longer path means more energy turned into heat.`
    ],
    analogy: R`**A bank account.** Kinetic energy is the balance. Work is a transaction. A push in the direction of motion is a deposit. Friction is a withdrawal. Net work is the total of all the transactions, and it tells you exactly how much the balance changed.`,
    formulas: [
      { f: R`W = F_∥d = Fd \cosθ`, m: R`Work is the part of the force along the motion ($F_∥$) times the distance $d$.`, w: R`The force is constant.`, ap: true },
      { f: R`W_{net} = ΔK = \frac{1}{2}mv^2 − \frac{1}{2}mv_0^2`, m: R`The total work of all forces equals the change in kinetic energy.`, w: R`You know forces and distances and want a speed, or the reverse. No time needed.`, ap: true },
      { f: R`W = \t{area under the }F\t{–}x\t{ graph}`, m: R`Add up the area. Area below the axis is negative.`, w: R`The force changes with position.` },
      { f: R`W_f = −F_{fk}d`, m: R`Kinetic friction takes energy out. $d$ is the length of the path.`, w: R`An object slides over a rough surface that is not moving.` },
      { f: R`W_g = −mgΔy`, m: R`Work done by gravity. Going up is negative and going down is positive.`, w: R`Height changes near Earth's surface.` }
    ],
    mistakes: [
      { x: R`Using the full force when it is at an angle.`, ok: R`Multiply by $\cosθ$. If you pull up at an angle, only the forward part moves energy into the motion.` },
      { x: R`Saying that holding a heavy box still does work.`, ok: R`No displacement means no work on the box. Your muscles burn energy inside, but none goes into the box.` },
      { x: R`Dividing force by distance.`, ok: R`J = N·m, so multiply. (Dividing gives N/m, which is a spring constant.)`, mine: true },
      { x: R`Mixing up the work of one force with the net work.`, ok: R`Only the net work equals $ΔK$. Read the question: "work done by friction" or "net work"?` },
      { x: R`Stopping at $v²$ after the work–energy theorem.`, ok: R`$ΔK$ always gives you $v²$, so finish with a square root.`, mine: true }
    ],
    problems: [
      {
        title: "Dragging a crate with friction",
        q: R`A 10 kg crate starts from rest on a level floor. A rope pulls it with 60 N at 37° above the horizontal for 5.0 m. The coefficient of kinetic friction is 0.25. Use sin 37° = 0.60 and cos 37° = 0.80. Find (a) the work done by the rope, (b) the work done by friction, and (c) the final speed.`,
        given: [R`$m = 10~kg$, $v_0 = 0~m/s$`, R`$F_T = 60~N$ at $θ = 37°$`, R`$\sinθ = 0.60$, $\cosθ = 0.80$`, R`$d = 5.0~m$`, R`$μ_k = 0.25$`, R`$g = 10~m/s²$`],
        find: [R`(a) the work $W_T$ done by the rope`, R`(b) the work $W_f$ done by friction`, R`(c) the final speed $v$`],
        fbd: () => fbd("the crate", [["F_g = 100 N", -90, 100, "f-w"], ["F_N = 64 N", 90, 64, "f-n", { lx: -10, ly: 4, a: "end" }], ["F_T = 60 N", 37, 60, "f-t"], ["F_f = 16 N", 180, 16, "f-f"]], { len: 100, h: 290 }),
        steps: [
          ["(a) Work done by the rope", R`$\p{W_T = F_Td \cosθ}$`, R`$\r{W_T} = (\b{60~N})(\b{5.0~m})(\b{0.80})$`, R`$\r{W_T} = 240~J$`],
          ["(b) Find friction, starting from the normal force", R`The rope's upward part holds up some of the weight.`, R`$\p{F_N = mg − F_T \sinθ}$`, R`$F_N = (\b{10~kg})(\b{10~m/s²}) − (\b{60~N})(\b{0.60})$`, R`$F_N = 100~N − 36~N = 64~N$`, R`$\p{F_f = μ_kF_N}$`, R`$F_f = (\b{0.25})(64~N) = 16~N$`, R`Friction points against the motion, so its work is negative.`, R`$\p{W_f = −F_fd}$`, R`$\r{W_f} = −(16~N)(\b{5.0~m}) = −80~J$`],
          ["(c) Add all the work", R`The normal force and gravity are perpendicular to the motion, so each does $0~J$.`, R`$\p{W_{net} = W_T + W_f}$`, R`$W_{net} = 240~J + (−80~J) = 160~J$`, R`$\p{W_{net} = \frac{1}{2}mv^2 − \frac{1}{2}mv_0^2}$`, R`$160~J = \frac{1}{2}(\b{10~kg})\r{v}^2 − 0~J$`, R`$\r{v}^2 = \frac{2(160~J)}{10~kg} = 32~m²/s²$`, R`$\r{v} = \sqrt{32~m²/s²} = 5.7~m/s$`]
        ],
        ans: R`(a) $W_T = 240~J$. (b) $W_f = −80~J$. (c) $v = 5.7~m/s$`,
        why: R`The rope put in 240 J, friction turned 80 J of it into heat, and the remaining 160 J became motion. We never needed the acceleration or the time.`
      },
      {
        title: "Exam level: work from a graph",
        q: R`A 4.0 kg cart starts from rest on a level, frictionless track. The graph shows the horizontal force on it. Find (a) the work done on the cart from x = 0 to x = 5.0 m and (b) its speed at 5.0 m.`,
        scene: () => {
          const p = plot({ x: 60, y: 34, w: 300, h: 150, xr: [0, 6], yr: [0, 10], xt: [0, 1, 2, 3, 4, 5, 6], yt: [2, 4, 6, 8, 10], xl: "x (m)", yl: "F (N)" });
          return svg(400, 226, area([[p.X(0), p.Y(0)], [p.X(0), p.Y(8)], [p.X(3), p.Y(8)], [p.X(5), p.Y(0)]], "shade") + p.s + poly([[p.X(0), p.Y(8)], [p.X(3), p.Y(8)], [p.X(5), p.Y(0)]], "thick") + txt(p.X(1.5), p.Y(3.6), "24 J", { b: true }) + txt(p.X(3.62), p.Y(1.6), "8 J", { b: true }), "Force is 8 newtons from 0 to 3 meters, then falls in a straight line to zero at 5 meters.");
        },
        given: [R`$m = 4.0~kg$, $v_0 = 0~m/s$`, R`$F = 8.0~N$ from $0~m$ to $3.0~m$`, R`$F$ falls steadily to $0~N$ at $5.0~m$`, R`no friction`, R`$g = 10~m/s²$`],
        find: [R`(a) the work $W$`, R`(b) the speed $v$ at $5.0~m$`],
        fbd: () => fbd("the cart during the first 3 m", [["F_g = 40 N", -90, 40, "f-w"], ["F_N = 40 N", 90, 40, "f-n"], ["F = 8.0 N", 0, 8, "f-t"]]),
        steps: [
          ["(a) The work is the area under the graph", R`Rectangle from 0 to 3.0 m:`, R`$\p{W_1 = \t{height} × \t{width}}$`, R`$W_1 = (\b{8.0~N})(\b{3.0~m}) = 24~J$`, R`Triangle from 3.0 m to 5.0 m:`, R`$\p{W_2 = \frac{1}{2} × \t{base} × \t{height}}$`, R`$W_2 = \frac{1}{2}(\b{2.0~m})(\b{8.0~N}) = 8.0~J$`, R`$\r{W} = 24~J + 8.0~J = 32~J$`],
          ["(b) Work–energy theorem", R`This is the only force along the motion, so its work is the net work.`, R`$\p{W_{net} = \frac{1}{2}mv^2 − \frac{1}{2}mv_0^2}$`, R`$32~J = \frac{1}{2}(\b{4.0~kg})\r{v}^2 − 0~J$`, R`$\r{v}^2 = \frac{2(32~J)}{4.0~kg} = 16~m²/s²$`, R`$\r{v} = \sqrt{16~m²/s²} = 4.0~m/s$`]
        ],
        ans: R`(a) $W = 32~J$. (b) $v = 4.0~m/s$`,
        why: R`The force changes, so $W = Fd$ does not work for the whole trip, and neither do the kinematic equations. The area adds up the work in thin slices, whatever shape the graph has.`
      }],
    quiz: [
      { q: R`A satellite moves in a circular orbit at constant speed. How much work does gravity do on it in one full orbit?`, o: [
        [R`Zero`, R`Gravity points to the center and the motion is along the tangent. The angle is always 90°, so no work is done.`],
        [R`A positive amount, because gravity keeps it moving`, R`Gravity turns it but does not speed it up. Constant speed means no change in $K$.`],
        [R`A negative amount, because gravity holds it back`, R`Gravity has no part that points against the motion here.`],
        [R`$F_g × 2πr$`, R`This multiplies the force by the path length and ignores the 90° angle.`]] },
      { q: R`A car skids to a stop in a distance $d$. If it had been moving twice as fast on the same road, how far would it have skidded?`, o: [
        [R`$4d$`, R`$F_fd = ½mv²$. The friction is the same, and the energy is 4 times as large.`],
        [R`$2d$`, R`This forgets that the energy depends on the speed squared.`],
        [R`$d$`, R`The friction force is the same, but there is more energy to remove.`],
        [R`$8d$`, R`The speed is squared, not cubed: 2² = 4.`]] },
      { q: R`You lower a 2.0 kg book 3.0 m at a steady speed. How much work does your hand do on the book?`, o: [
        [R`−60 J`, R`Your hand pushes up with 20 N while the book moves down, so the work is −(20 N)(3.0 m).`],
        [R`+60 J`, R`This is the work done by gravity. Your force points opposite to the motion.`],
        [R`0 J, because the speed is constant`, R`The net work is zero, but your hand and gravity each do work. They add to zero.`],
        [R`−6.0 J`, R`This uses the mass (2.0 kg) in place of the weight (20 N).`]] }
    ]
  });

  /* ---------- 3.3 ---------- */
  LESSONS.push({
    id: "3-3", unit: 3, n: "3.3", title: "Potential energy",
    idea: R`Potential energy is stored energy that depends on how a system is arranged: how high something is, or how far a spring is stretched.`,
    figs: [{
      draw() {
        let s = ground(10, 330, 190) + line(230, 70, 330, 70, "thick") + line(230, 70, 230, 190, "ln");
        s += line(40, 190, 230, 70, "ln") + rect(262, 40, 40, 30, "obj") + txt(282, 60, "m", { b: true });
        s += arr(345, 190, 345, 72, "ma", "Δy", { lx: 354, ly: 134, a: "start" });
        s += txt(112, 112, "ramp, stairs or", { s: 13 }) + txt(100, 128, "straight up:", { s: 13 }) + txt(84, 146, "same mgΔy", { b: true });
        const p = plot({ x: 430, y: 40, w: 180, h: 150, xr: [-2, 2], yr: [0, 4.4], xl: "Δx", yl: "" });
        const pts = []; for (let x = -2; x <= 2.001; x += 0.1) pts.push([p.X(x), p.Y(x * x)]);
        s += p.s.replace(/<line [^>]*class="axis"\/>/, "") + line(p.X(0), 36, p.X(0), 190, "axis") + poly(pts, "thick") + txt(p.X(0), 24, "spring energy U_s", { b: true });
        s += circ(p.X(1), p.Y(1), 5, "dot") + circ(p.X(2), p.Y(4), 5, "dot") + txt(p.X(1) + 12, p.Y(1) + 5, "1", { a: "start" }) + txt(p.X(2) - 14, p.Y(4) + 5, "4", { a: "end" });
        return svg(650, 226, s, "Left: a mass raised by a height delta y stores the same energy whichever path it took. Right: spring energy is a parabola, so twice the stretch stores four times the energy.");
      },
      cap: R`Left: only the height matters, not the route. Right: twice the stretch stores 4 times the energy, whether you pull or squeeze.`
    }],
    points: [
      R`**Potential energy** ($U$) is energy stored in a system because of the positions of its parts. The unit is the joule.`,
      R`[o:It belongs to a system, never to one object alone.] A raised book has no potential energy by itself. The book–Earth system does.`,
      R`Only conservative forces (gravity, springs) have a potential energy. Friction does not, because you cannot get that energy back.`,
      R`**Gravitational potential energy** near the ground is $mgy$. You choose where $y = 0$ is. That spot is the **reference level**.`,
      R`Different reference levels give different values of $U$ but the same change, $ΔU$. [o:Only the change matters.]`,
      R`**Elastic potential energy** is stored in a stretched or squeezed spring. It depends on $Δx$ squared, so it is never negative.`,
      R`When a conservative force does positive work, the potential energy drops by the same amount: $ΔU = −W$.`,
      R`For planets and satellites, use $U_G = −Gm_1m_2/r$. It is zero when they are infinitely far apart and more negative when they are close. Moving farther away raises $U_G$ toward zero.`
    ],
    analogy: R`**A charged phone battery.** The battery is not doing anything you can see, but the energy is stored and ready. Lifting a box or squeezing a spring is like charging. Letting go is like using the charge. With gravity and springs you get everything back. Friction is like the warmth of the phone in your hand: that part does not go back into the battery.`,
    formulas: [
      { f: R`ΔU_g = mgΔy`, m: R`Change in gravitational potential energy. $Δy$ is the vertical height change only.`, w: R`Near a planet's surface, where $g$ is constant.`, ap: true },
      { f: R`U_s = \frac{1}{2}k(Δx)^2`, m: R`Energy stored in a spring that is stretched or squeezed by $Δx$.`, w: R`Any ideal spring.`, ap: true },
      { f: R`U_G = −\frac{Gm_1m_2}{r}`, m: R`Gravitational potential energy of two masses whose centers are $r$ apart. [o:The r is not squared here.]`, w: R`Satellites and planets, where $g$ is not constant.`, ap: true },
      { f: R`ΔU = −W_{\t{conservative}}`, m: R`Potential energy drops when gravity or a spring does positive work.`, w: R`Moving between work language and energy language.` }
    ],
    mistakes: [
      { x: R`Using the length of the ramp in $mgΔy$.`, ok: R`Use the vertical height. On a ramp of length $d$, the height is $d \sinθ$.` },
      { x: R`Forgetting to square $Δx$, or forgetting the ½.`, ok: R`$F_s = kΔx$ is a force in N. $U_s = ½k(Δx)²$ is an energy in J. Check which one the question wants.` },
      { x: R`Leaving $Δx$ in centimeters.`, ok: R`Change to meters before squaring. 10 cm = 0.10 m, and (0.10 m)² = 0.010 m².` },
      { x: R`Writing $1/r²$ in the energy formula for planets.`, ok: R`Force has $r²$ and energy has $r$. The units show it: N·m = J.` }
    ],
    problems: [
      {
        title: "Pushing a box up a ramp",
        q: R`You push a 3.0 kg box at constant speed up a frictionless 37° ramp that is 5.0 m long. Use sin 37° = 0.60 and cos 37° = 0.80. Find (a) the gain in gravitational potential energy and (b) the work you do.`,
        given: [R`$m = 3.0~kg$`, R`$d = 5.0~m$ along the ramp`, R`$θ = 37°$, with $\sinθ = 0.60$ and $\cosθ = 0.80$`, R`constant speed, no friction`, R`$g = 10~m/s²$`],
        find: [R`(a) the energy gain $ΔU_g$`, R`(b) the work $W$ you do`],
        fbd: () => fbd("the box", [["F_g = 30 N", -90, 30, "f-w"], ["F_N = 24 N", 127, 24, "f-n"], ["push = 18 N", 37, 18, "f-t"]], { ramp: 37 }),
        steps: [
          ["(a) Find the height, not the length", R`$\p{Δy = d \sinθ}$`, R`$Δy = (\b{5.0~m})(\b{0.60}) = 3.0~m$`, R`$\p{ΔU_g = mgΔy}$`, R`$\r{ΔU_g} = (\b{3.0~kg})(\b{10~m/s²})(3.0~m)$`, R`$\r{ΔU_g} = 90~J$`],
          ["(b) Find your push from the diagram", R`Constant speed means the forces along the ramp balance.`, R`$\p{F_{push} = mg \sinθ}$`, R`$F_{push} = (\b{3.0~kg})(\b{10~m/s²})(\b{0.60}) = 18~N$`, R`The push points along the motion, so $\cos0° = 1$.`, R`$\p{W = F_{push}d}$`, R`$\r{W} = (18~N)(\b{5.0~m}) = 90~J$`]
        ],
        ans: R`(a) $ΔU_g = 90~J$. (b) $W = 90~J$`,
        why: R`All your work went into storage. Lifting the box straight up would take 30 N for 3.0 m, which is also 90 J. The ramp lets you use less force over a longer distance, but it never saves energy.`
      },
      {
        title: "Squeezing a spring twice as far",
        q: R`A 1.0 kg block on a frictionless table is held at rest against a spring with k = 400 N/m, squeezed by 0.20 m. Find (a) the energy stored now, (b) the energy that was stored when the squeeze was only 0.10 m, and (c) the force your hand uses to hold the block.`,
        given: [R`$m = 1.0~kg$`, R`$k = 400~N/m$`, R`$Δx = 0.20~m$ now, $0.10~m$ before`, R`$g = 10~m/s²$`],
        find: [R`(a) the energy $U_{0.20}$`, R`(b) the energy $U_{0.10}$`, R`(c) the holding force $F_{hand}$`],
        fbd: () => fbd("the block held still", [["F_g = 10 N", -90, 10, "f-w"], ["F_N = 10 N", 90, 10, "f-n", { lx: 0, ly: -14, a: "middle" }], ["F_s = 80 N", 0, 80, "f-t"], ["F_{hand} = 80 N", 180, 80, "f-t"]], { len: 128, w: 420 }),
        steps: [
          ["(a) Energy at 0.20 m", R`$\p{U_s = \frac{1}{2}k(Δx)^2}$`, R`$\r{U_{0.20}} = \frac{1}{2}(\b{400~N/m})(\b{0.20~m})^2$`, R`$\r{U_{0.20}} = \frac{1}{2}(400~N/m)(0.040~m²) = 8.0~J$`],
          ["(b) Energy at 0.10 m", R`$\r{U_{0.10}} = \frac{1}{2}(\b{400~N/m})(\b{0.10~m})^2$`, R`$\r{U_{0.10}} = \frac{1}{2}(400~N/m)(0.010~m²) = 2.0~J$`, R`[o:Half the squeeze stored only one fourth of the energy.]`],
          ["(c) Balance the horizontal forces", R`$\p{F_{hand} = F_s = kΔx}$`, R`$\r{F_{hand}} = (\b{400~N/m})(\b{0.20~m}) = 80~N$`]
        ],
        ans: R`(a) $U_{0.20} = 8.0~J$. (b) $U_{0.10} = 2.0~J$. (c) $F_{hand} = 80~N$`,
        why: R`The second 0.10 m took 6.0 J, three times as much as the first 0.10 m, because the spring was already pushing back when you started it. That growing force is where the square comes from.`
      }],
    quiz: [
      { q: R`A spring squeezed by 2 cm stores 3 J. How much does it store when squeezed by 4 cm?`, o: [
        [R`12 J`, R`Twice the squeeze gives 2² = 4 times the energy.`],
        [R`6 J`, R`This forgets that $Δx$ is squared.`],
        [R`3 J`, R`The energy depends on the squeeze, so it must change.`],
        [R`24 J`, R`This uses 2³ = 8. The power is 2, not 3.`]] },
      { q: R`Two hikers with equal mass climb the same mountain. One takes a short steep trail, the other a long gentle one. How do the gains in gravitational potential energy compare?`, o: [
        [R`They are equal`, R`Gravity is conservative, so only the height change matters.`],
        [R`The gain is larger for the long trail`, R`The path length does not appear in $mgΔy$.`],
        [R`The gain is larger for the steep trail`, R`Steepness changes the force needed at each step, not the total gain.`],
        [R`It depends on who climbs faster`, R`Speed affects power, not the change in potential energy.`]] },
      { q: R`Student 1 sets y = 0 at the floor. Student 2 sets y = 0 at the tabletop. Both study a ball that falls from the table to the floor. What do they agree on?`, o: [
        [R`The change in potential energy`, R`$ΔU = mgΔy$ and both measure the same $Δy$.`],
        [R`The potential energy at the start`, R`Student 1 gets a positive value and Student 2 gets zero.`],
        [R`The potential energy at the end`, R`Student 1 gets zero and Student 2 gets a negative value.`],
        [R`Nothing, because they use different reference levels`, R`The reference level shifts every value by the same amount, so changes are not affected.`]] },
      { q: R`A satellite moves to an orbit farther from Earth. What happens to the gravitational potential energy $U_G$ of the satellite–Earth system?`, o: [
        [R`It increases, becoming less negative`, R`$U_G = −Gm_1m_2/r$. A bigger $r$ makes the fraction smaller, so $U_G$ moves up toward zero.`],
        [R`It decreases, becoming more negative`, R`That is what happens when the satellite moves closer.`],
        [R`It decreases, because gravity gets weaker`, R`The force gets weaker, but it still takes work to pull the masses apart, and that work is stored.`],
        [R`It stays the same, because energy is conserved`, R`Conservation is about the total energy, not about $U_G$ alone. $U_G$ depends on $r$, so it changes when $r$ changes.`]] }
    ]
  });

  /* ---------- 3.4 ---------- */
  LESSONS.push({
    id: "3-4", unit: 3, n: "3.4", title: "Conservation of energy",
    idea: R`Energy is never created or destroyed. It only changes form or moves somewhere else, so you can compare "before" and "after" and skip everything in between.`,
    lab: "coaster",
    figs: [{
      draw() {
        const px = 150, py = 24, L = 140;
        let s = line(100, py, 200, py, "thick");
        [[-50, "A"], [-25, "B"], [0, "C"]].forEach((r, i) => {
          const a = rad(r[0]), x = px + L * Math.sin(a), y = py + L * Math.cos(a);
          s += line(px, py, x, y, i === 2 ? "ln" : "hair") + circ(x, y, 11, i === 2 ? "obj ink" : "ghostball g" + (i + 2)) + txt(x - (i === 2 ? -20 : 20), y + 5, r[1], { b: true });
        });
        s += path(`M ${px + L * Math.sin(rad(-50))} ${py + L * Math.cos(rad(-50))} A ${L} ${L} 0 0 0 ${px + L * Math.sin(rad(50))} ${py + L * Math.cos(rad(50))}`, "dash");
        const base = 178, H = 128, names = ["A: released", "B: on the way", "C: lowest"], data = [[0, 1], [0.7366, 0.2634], [1, 0]];
        /* B: height left = (1 - cos25) / (1 - cos50) = 0.262 */
        const f = (1 - Math.cos(rad(25))) / (1 - Math.cos(rad(50)));
        data[1] = [1 - f, f];
        data.forEach((d, i) => {
          const x = 330 + i * 106;
          s += rect(x, base - H, 28, H, "ghostbar", 0) + rect(x + 36, base - H, 28, H, "ghostbar", 0);
          if (d[0]) s += rect(x, base - H * d[0], 28, H * d[0], "bar-k", 0);
          if (d[1]) s += rect(x + 36, base - H * d[1], 28, H * d[1], "bar-u", 0);
          s += txt(x + 14, base + 16, "K", { c: "tick" }) + txt(x + 50, base + 16, "U", { c: "tick" }) + txt(x + 32, base + 36, names[i], { b: true, s: 13 });
        });
        s += line(320, base, 620, base, "axis");
        return svg(640, 222, s, "A pendulum released at A has only potential energy. On the way down the potential energy bar shrinks and the kinetic energy bar grows by the same amount. At the lowest point it has only kinetic energy.");
      },
      cap: R`As the pendulum swings down, $U$ turns into $K$. The two bars always add up to the same total.`
    }],
    points: [
      R`**Mechanical energy** ($E$) is kinetic plus potential energy: $E = K + U$.`,
      R`**Conservation of energy**: the energy of a system changes only when energy crosses its border. That crossing is work done by an external force.`,
      R`If only gravity and springs do work, mechanical energy stays constant: $K_1 + U_1 = K_2 + U_2$.`,
      R`Friction and drag turn mechanical energy into **thermal energy** (heat). The total is still conserved, but $K + U$ goes down.`,
      R`The heat made by sliding friction is $F_{fk}d$, where $d$ is the length of the path.`,
      R`Method: (1) choose the system, (2) choose a start point and an end point, (3) list the kinds of energy at each, (4) write one equation.`,
      R`An **energy bar chart** shows this as a picture. If only gravity and springs do work, the bars add up to the same height at every point.`,
      R`[o:The mass often cancels.] If every term has an $m$, divide it out. That is why the speed at the bottom of a frictionless slide does not depend on who is sliding.`,
      R`Energy tells you speeds and heights. It does not tell you the time or the direction. Use kinematics or forces for those.`
    ],
    analogy: R`**A PC power supply.** Energy comes in from the wall. Most of it goes to the parts and some turns into heat in the power supply. Add up the useful output and the heat, and you get exactly what came in. Nothing disappears. A roller coaster does the same accounting, with height as the input.`,
    formulas: [
      { f: R`K_1 + U_1 = K_2 + U_2`, m: R`Mechanical energy before equals mechanical energy after.`, w: R`Only gravity and springs do work.` },
      { f: R`K_1 + U_1 + W_{ext} = K_2 + U_2 + F_{fk}d`, m: R`Energy at the start, plus work done by outside pushes, equals energy at the end plus heat.`, w: R`There is friction, or an outside push or pull.` },
      { f: R`v = \sqrt{2gh}`, m: R`Speed after dropping a height $h$ from rest. No mass appears.`, w: R`No friction and starting from rest: falls, slides, pendulums.` },
      { f: R`h_{min} = \frac{5}{2}r`, m: R`Lowest starting height that gets a sliding object around a loop of radius $r$.`, w: R`Frictionless loop, starting from rest.` }
    ],
    mistakes: [
      { x: R`Leaving the answer as $v²$.`, ok: R`$K$ has $v²$ in it, so every speed from an energy equation needs a square root at the end.`, mine: true },
      { x: R`Plugging in the mass when it cancels, or thinking a heavier rider goes faster.`, ok: R`Before using numbers, look for an $m$ in every term. If it is there, cross it out.`, mine: true },
      { x: R`Using $K_1 + U_1 = K_2 + U_2$ when there is friction.`, ok: R`Add the heat term, $F_{fk}d$, on the "after" side.` },
      { x: R`Counting gravity twice, as work and as potential energy.`, ok: R`If Earth is in your system, use $U_g$ and leave out gravity's work. Choose one.` },
      { x: R`Assuming that $K$ is zero at the top of a loop.`, ok: R`It needs at least $v = \sqrt{gr}$ there to stay on the track.` }
    ],
    problems: [
      {
        title: "Roller coaster without friction",
        q: R`A 500 kg coaster car starts from rest at the top of a 45 m hill. Ignore friction. Find its speed (a) at ground level and (b) at the top of a second hill that is 25 m high.`,
        given: [R`$m = 500~kg$`, R`$h_1 = 45~m$, $v_1 = 0~m/s$`, R`ground level: $h = 0~m$`, R`second hill: $h = 25~m$`, R`$g = 10~m/s²$`],
        find: [R`(a) the speed $v_a$ at ground level`, R`(b) the speed $v_b$ on the second hill`],
        fbd: () => fbd("the car on the level track at the bottom", [["F_g = 5000 N", -90, 50, "f-w"], ["F_N = 5000 N", 90, 50, "f-n"]]),
        steps: [
          ["Choose the system", R`Use the car and Earth. The normal force is always perpendicular to the track, so it does no work, and mechanical energy is conserved.`, R`$\p{K_1 + U_1 = K_2 + U_2}$`],
          ["(a) From the top to the ground", R`The start has only $U$. The end has only $K$.`, R`$\p{mgh_1 = \frac{1}{2}mv^2}$. [o:The mass cancels.]`, R`$\p{v^2 = 2gh_1}$`, R`$\r{v_a}^2 = 2(\b{10~m/s²})(\b{45~m}) = 900~m²/s²$`, R`$\r{v_a} = \sqrt{900~m²/s²} = 30~m/s$`],
          ["(b) From the top to the second hill", R`The end now has both $K$ and $U$.`, R`$\p{mgh_1 = \frac{1}{2}mv^2 + mgh_2}$, so $\p{v^2 = 2g(h_1 − h_2)}$`, R`$\r{v_b}^2 = 2(\b{10~m/s²})(\b{45~m} − \b{25~m}) = 400~m²/s²$`, R`$\r{v_b} = \sqrt{400~m²/s²} = 20~m/s$`]
        ],
        ans: R`(a) $v_a = 30~m/s$. (b) $v_b = 20~m/s$`,
        why: R`Energy ignores the shape of the track. For part (b) we compared directly with the start and did not care what happened in the valley between.`
      },
      {
        title: "Ramp, friction, then a spring",
        q: R`A 2.0 kg block starts from rest and slides 5.0 m down a 37° ramp with μk = 0.25. At the bottom it moves onto a frictionless floor and hits a spring with k = 500 N/m. Use sin 37° = 0.60 and cos 37° = 0.80. Find (a) its speed at the bottom of the ramp and (b) how far it squeezes the spring.`,
        given: [R`$m = 2.0~kg$, $v_0 = 0~m/s$`, R`$d = 5.0~m$`, R`$θ = 37°$, with $\sinθ = 0.60$ and $\cosθ = 0.80$`, R`$μ_k = 0.25$ on the ramp only`, R`$k = 500~N/m$`, R`$g = 10~m/s²$`],
        find: [R`(a) the speed $v$ at the bottom`, R`(b) the greatest squeeze $Δx$`],
        fbd: () => fbd("the block on the ramp", [["F_g = 20 N", -90, 20, "f-w"], ["F_N = 16 N", 127, 16, "f-n"], ["F_f = 4.0 N", 37, 4, "f-f"]], { ramp: 37 }),
        steps: [
          ["Find the starting energy", R`$\p{h = d \sinθ}$`, R`$h = (\b{5.0~m})(\b{0.60}) = 3.0~m$`, R`$\p{U_g = mgh}$`, R`$U_g = (\b{2.0~kg})(\b{10~m/s²})(3.0~m) = 60~J$`],
          ["Find the heat made on the ramp", R`$\p{F_N = mg \cosθ}$`, R`$F_N = (\b{2.0~kg})(\b{10~m/s²})(\b{0.80}) = 16~N$`, R`$\p{F_f = μ_kF_N}$`, R`$F_f = (\b{0.25})(16~N) = 4.0~N$`, R`$\p{\t{heat} = F_fd}$`, R`$\t{heat} = (4.0~N)(\b{5.0~m}) = 20~J$`],
          ["(a) Energy at the bottom", R`$\p{U_g = \frac{1}{2}mv^2 + F_fd}$`, R`$60~J = \frac{1}{2}(\b{2.0~kg})\r{v}^2 + 20~J$`, R`$\r{v}^2 = \frac{2(40~J)}{2.0~kg} = 40~m²/s²$`, R`$\r{v} = \sqrt{40~m²/s²} = 6.3~m/s$`],
          ["(b) All the kinetic energy goes into the spring", R`At the greatest squeeze the block is stopped for an instant. The floor has no friction, so all 40 J is stored.`, R`$\p{K = \frac{1}{2}k(Δx)^2}$`, R`$40~J = \frac{1}{2}(\b{500~N/m})\r{Δx}^2$`, R`$\r{Δx}^2 = \frac{2(40~J)}{500~N/m} = 0.16~m²$`, R`$\r{Δx} = \sqrt{0.16~m²} = 0.40~m$`]
        ],
        ans: R`(a) $v = 6.3~m/s$. (b) $Δx = 0.40~m$`,
        why: R`Follow the joules: 60 J of height became 20 J of heat and 40 J of motion, and then 40 J in the spring. Each stage starts with what the last one left over.`
      },
      {
        title: "Exam level: the lowest hill for a loop",
        q: R`A 2.0 kg block slides from rest down a frictionless track into a vertical loop of radius 8.0 m. (a) What is the slowest speed at the top of the loop that keeps the block on the track? (b) What is the lowest starting height, measured from the bottom of the loop?`,
        given: [R`$m = 2.0~kg$`, R`$r = 8.0~m$`, R`starts from rest, no friction`, R`$g = 10~m/s²$`],
        find: [R`(a) the slowest speed $v_{top}$`, R`(b) the lowest height $h$`],
        fbd: () => fbd("the block at the top, barely touching", [["F_g = 20 N", -90, 20, "f-w"]], { cap: "At the top at the slowest speed. The normal force has just reached zero, so only gravity is left." }),
        steps: [
          ["(a) Forces at the top", R`At the slowest speed the track is not pushing at all. Gravity alone turns the block toward the center.`, R`$\p{mg = \frac{mv^2}{r}}$, so $\p{v^2 = gr}$`, R`$\r{v_{top}}^2 = (\b{10~m/s²})(\b{8.0~m}) = 80~m²/s²$`, R`$\r{v_{top}} = \sqrt{80~m²/s²} = 8.9~m/s$`],
          ["(b) Energy from the start to the top of the loop", R`The top of the loop is one diameter up.`, R`$\p{h_{top} = 2r}$`, R`$h_{top} = 2(\b{8.0~m}) = 16~m$`, R`$\p{mgh = \frac{1}{2}mv^2 + mg(2r)}$. [o:The mass cancels.]`, R`$\p{h = \frac{v^2}{2g} + 2r}$`, R`$\r{h} = \frac{80~m²/s²}{2(\b{10~m/s²})} + 16~m$`, R`$\r{h} = 4.0~m + 16~m = 20~m$`],
          ["Check with the general formula", R`$\p{h = \frac{5}{2}r}$`, R`$h = \frac{5}{2}(8.0~m) = 20~m$`]
        ],
        ans: R`(a) $v_{top} = 8.9~m/s$. (b) $h = 20~m$`,
        why: R`This needs two ideas. Circular motion says how fast the block must go at the top, and energy says how high it must start to have that speed. Starting at 16 m, level with the top of the loop, is not enough, because it needs extra height for the speed.`
      }],
    quiz: [
      { q: R`A pendulum is released from rest 0.80 m above its lowest point. How fast is it moving at the lowest point?`, o: [
        [R`4.0 m/s`, R`$v² = 2(10)(0.80) = 16$ m²/s², and √16 = 4.0 m/s.`],
        [R`16 m/s`, R`This is $v²$. The square root was forgotten.`],
        [R`2.8 m/s`, R`This is √8. The 2 in $2gh$ was forgotten.`],
        [R`8.0 m/s`, R`This is $gh$, without the 2 and without the square root.`]] },
      { q: R`Two frictionless slides start at the same height and end at the same level. One is steep and one is gentle. Two children of different mass go down them from rest. How do their speeds at the bottom compare?`, o: [
        [R`They are equal`, R`$v = \sqrt{2gh}$. Neither the shape nor the mass appears.`],
        [R`The child on the steep slide is faster`, R`The steep slide gives a larger acceleration, so it takes less time, but the final speed is the same.`],
        [R`The heavier child is faster`, R`More potential energy, but also more mass to move. The mass cancels.`],
        [R`The child on the gentle slide is faster, because the slide is longer`, R`A longer path has a smaller acceleration. The height sets the speed.`]] },
      { q: R`A box sliding on a level floor has 50 J of kinetic energy. After 4.0 m it has 30 J. How large is the friction force?`, o: [
        [R`5.0 N`, R`It lost 20 J over 4.0 m, and 20 J ÷ 4.0 m = 5.0 N.`],
        [R`80 N`, R`This multiplies 20 by 4.0. Since J = N·m, divide joules by meters to get newtons.`],
        [R`7.5 N`, R`This uses the 30 J that is left, not the 20 J that was lost.`],
        [R`20 N`, R`20 is the lost energy in joules. It still has to be divided by the distance.`]] },
      { q: R`A ball falls toward Earth with no air resistance. If the system is only the ball (without Earth), how do we describe the energy?`, o: [
        [R`Gravity is an external force that does work and increases the ball's kinetic energy`, R`With Earth outside the system, there is no potential energy to talk about, only work.`],
        [R`The ball's potential energy turns into kinetic energy`, R`Potential energy belongs to the ball–Earth system. This system has only the ball.`],
        [R`The ball's total energy stays constant`, R`That is true for the ball–Earth system. For the ball alone, energy enters as work.`],
        [R`New energy is created as the ball speeds up`, R`Energy is never created. It crosses the border of the system as work done by gravity.`]] }
    ]
  });

  /* ---------- 3.5 ---------- */
  LESSONS.push({
    id: "3-5", unit: 3, n: "3.5", title: "Power",
    idea: R`Power is how fast energy is moved or changed. The same job done in half the time takes twice the power.`,
    figs: [{
      draw() {
        const p = plot({ x: 60, y: 40, w: 290, h: 160, xr: [0, 10], yr: [0, 1200], xt: [0, 2, 4, 6, 8, 10], yt: [400, 800, 1200], xl: "t (s)", yl: "energy moved (J)" });
        let s = p.s + line(p.X(0), p.Y(0), p.X(4), p.Y(1200), "thick") + line(p.X(0), p.Y(0), p.X(8), p.Y(1200), "thick2") + line(p.X(0), p.Y(1200), p.X(10), p.Y(1200), "dash");
        s += txt(p.X(2.4) - 6, p.Y(1000), "runner", { b: true, a: "end" }) + txt(p.X(6.4) + 8, p.Y(840), "walker", { b: true, a: "start" });
        s += txt(400, 76, "Same stairs, same 1200 J.", { a: "start", b: true });
        s += txt(400, 112, "Runner: 1200 J ÷ 4 s = 300 W", { a: "start" }) + txt(400, 138, "Walker: 1200 J ÷ 8 s = 150 W", { a: "start" });
        s += txt(400, 174, "The slope of this graph is power.", { a: "start", b: true });
        return svg(640, 246, s, "Energy against time for two people climbing the same stairs. The runner reaches 1200 joules in 4 seconds, which is 300 watts. The walker takes 8 seconds, which is 150 watts.");
      },
      cap: R`Both people do the same work. The steeper line is the one with more power.`
    }],
    points: [
      R`**Power** ($P$) is the rate at which energy is transferred or changed from one form to another.`,
      R`The unit is the **watt** (W). 1 W = 1 J/s. 1 kilowatt (kW) = 1000 W.`,
      R`**Average power** is total energy divided by total time.`,
      R`**Instantaneous power** is the power at one moment. For a force that pushes along the motion, it is force times velocity.`,
      R`[o:At constant speed the driving force balances the drag, but the power is not zero.] The engine feeds in energy as fast as drag takes it out.`,
      R`With a constant force on an object that is speeding up, the power grows as the speed grows.`,
      R`On a graph of energy against time, the slope is power. On a graph of power against time, the area is energy.`,
      R`A kilowatt-hour is an amount of energy, not a power. 1 kWh = (1000 W)(3600 s) = 3,600,000 J.`
    ],
    analogy: R`**The numbers on your PC parts.** A 65 W processor turns 65 joules of electrical energy into heat every second. A 650 W power supply can deliver up to 650 joules every second. Two processors can finish the same job, but the one that does it in half the time using the same energy is running at twice the power.`,
    formulas: [
      { f: R`P_{avg} = \frac{W}{Δt} = \frac{ΔE}{Δt}`, m: R`Average power is work (or energy change) per second.`, w: R`You know the total energy and the total time.`, ap: true },
      { f: R`P_{inst} = F_∥v = Fv \cosθ`, m: R`Power at one moment: the part of the force along the motion times the speed.`, w: R`You know the speed at that moment, or the speed is constant.`, ap: true },
      { f: R`W = P_{avg}Δt`, m: R`Energy is average power multiplied by time. If the power is steady, that is just the power.`, w: R`Finding how much energy a machine uses.` }
    ],
    mistakes: [
      { x: R`Multiplying energy by time to get power.`, ok: R`W = J/s, so divide by seconds. Multiply only when you have the power and want the energy.`, mine: true },
      { x: R`Using the final speed in $Fv$ when asked for average power.`, ok: R`Use $W/Δt$, or the average speed. The final speed gives the power at the final moment.` },
      { x: R`Using mass in place of weight when lifting.`, ok: R`The lifting force at steady speed is $mg$, in newtons.` },
      { x: R`Leaving power in kW next to newtons and meters.`, ok: R`Change to watts first. 20 kW = 20,000 W.` }
    ],
    problems: [
      {
        title: "Motor lifting an elevator",
        q: R`A motor lifts a 200 kg elevator car through 12 m at a steady 1.5 m/s. Find (a) the work done by the cable and (b) the power, in two different ways.`,
        given: [R`$m = 200~kg$`, R`$Δy = 12~m$`, R`$v = 1.5~m/s$, constant`, R`$g = 10~m/s²$`],
        find: [R`(a) the work $W$`, R`(b) the power $P$`],
        fbd: () => fbd("the elevator car", [["F_g = 2000 N", -90, 20, "f-w"], ["F_T = 2000 N", 90, 20, "f-t"]]),
        steps: [
          ["Find the cable's pull", R`Constant velocity means the forces balance.`, R`$\p{F_T = mg}$`, R`$F_T = (\b{200~kg})(\b{10~m/s²}) = 2000~N$`],
          ["(a) Work", R`The pull and the motion both point up, so $\cos0° = 1$.`, R`$\p{W = F_Td}$`, R`$\r{W} = (2000~N)(\b{12~m}) = 24,000~J$`],
          ["(b) First way: energy ÷ time", R`$\p{Δt = \frac{Δy}{v}}$`, R`$Δt = \frac{\b{12~m}}{\b{1.5~m/s}} = 8.0~s$`, R`$\p{P = \frac{W}{Δt}}$`, R`$\r{P} = \frac{24,000~J}{8.0~s} = 3000~W$`],
          ["(b) Second way: force × speed", R`$\p{P = F_Tv}$`, R`$\r{P} = (2000~N)(\b{1.5~m/s}) = 3000~W$`]
        ],
        ans: R`(a) $W = 24,000~J$. (b) $P = 3000~W = 3.0~kW$`,
        why: R`The two formulas are the same idea: $W/Δt = Fd/Δt$, and $d/Δt$ is the speed. At constant speed the average power and the power at every moment are equal.`
      },
      {
        title: "Exam level: average or instantaneous?",
        q: R`A cable pulls a 1000 kg car from rest along a level road, reaching 20 m/s in 8.0 s with constant acceleration. Ignore friction and drag. Find (a) the average power and (b) the power at the end of the 8.0 s.`,
        given: [R`$m = 1000~kg$`, R`$v_0 = 0~m/s$, $v = 20~m/s$`, R`$Δt = 8.0~s$`, R`no friction or drag`, R`$g = 10~m/s²$`],
        find: [R`(a) the average power $P_{avg}$`, R`(b) the final power $P_{inst}$`],
        fbd: () => fbd("the car", [["F_g = 10,000 N", -90, 100, "f-w"], ["F_N = 10,000 N", 90, 100, "f-n"], ["F_T = 2500 N", 0, 25, "f-t"]]),
        steps: [
          ["(a) Average power uses the total energy", R`$\p{ΔK = \frac{1}{2}mv^2 − \frac{1}{2}mv_0^2}$`, R`$ΔK = \frac{1}{2}(\b{1000~kg})(\b{20~m/s})^2 − 0~J = 200,000~J$`, R`$\p{P_{avg} = \frac{ΔE}{Δt}}$`, R`$\r{P_{avg}} = \frac{200,000~J}{\b{8.0~s}} = 25,000~W$`],
          ["(b) Find the force", R`$\p{a = \frac{v − v_0}{Δt}}$`, R`$a = \frac{\b{20~m/s} − \b{0~m/s}}{\b{8.0~s}} = 2.5~m/s²$`, R`$\p{F_T = ma}$`, R`$F_T = (\b{1000~kg})(2.5~m/s²) = 2500~N$`],
          ["Multiply by the final speed", R`$\p{P_{inst} = F_Tv}$`, R`$\r{P_{inst}} = (2500~N)(\b{20~m/s}) = 50,000~W$`]
        ],
        ans: R`(a) $P_{avg} = 25,000~W = 25~kW$. (b) $P_{inst} = 50,000~W = 50~kW$`,
        why: R`The force is constant but the speed climbs from 0 to 20 m/s, so the power climbs from 0 to 50 kW in a straight line. The average is halfway, 25 kW, which is why the two answers differ by a factor of 2.`
      }],
    quiz: [
      { q: R`A 60 kg student climbs stairs 3.0 m high in 4.0 s. What is the average power needed to raise the student?`, o: [
        [R`450 W`, R`(60 kg)(10 m/s²)(3.0 m) = 1800 J, and 1800 J ÷ 4.0 s = 450 W.`],
        [R`1800 W`, R`This is the work in joules. It still has to be divided by the time.`],
        [R`7200 W`, R`This multiplies by the time. Watts are joules per second, so divide.`],
        [R`45 W`, R`This uses the mass, 60 kg, in place of the weight, 600 N.`]] },
      { q: R`You run up a flight of stairs one day and walk up it the next day. Compare the work done against gravity and the average power.`, o: [
        [R`The work is the same, and running takes more power`, R`The height is the same, so the work is too. Running takes less time.`],
        [R`Running takes more work and more power`, R`The work against gravity is $mgΔy$, which has no time in it.`],
        [R`Both are the same`, R`The times are different, so the power must be different.`],
        [R`Walking takes more work, because it lasts longer`, R`Time does not appear in work.`]] },
      { q: R`A boat moves at a constant 10 m/s while its engine delivers 20 kW of useful power. How large is the drag force?`, o: [
        [R`2000 N`, R`$F = P/v$ = 20,000 W ÷ 10 m/s = 2000 N. At constant speed the drag equals the driving force.`],
        [R`200,000 N`, R`This multiplies the power by the speed. Since $P = Fv$, the force is $P$ divided by $v$.`],
        [R`2.0 N`, R`This leaves the power in kilowatts. Use 20,000 W.`],
        [R`0 N, because the speed is constant`, R`The net force is zero. The drag is not: it balances the engine's push.`]] }
    ]
  });
})();

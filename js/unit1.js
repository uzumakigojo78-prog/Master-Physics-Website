/* unit1.js: Unit 1, Kinematics. In every quiz the first option is the right one; the page shuffles them. */
(function () {
  "use strict";
  const { svg, txt, line, rect, circ, poly, area, arr, ground, fbd, plot } = D;

  /* ---------- 1.1 ---------- */
  LESSONS.push({
    id: "1-1", unit: 1, n: "1.1", title: "Scalars and vectors in one dimension",
    idea: R`A scalar is just an amount. A vector is an amount plus a direction, and along a straight line the direction is simply a + or − sign.`,
    figs: [{
      draw() {
        const X = v => 330 + 40 * v;
        let s = line(30, 120, 630, 120, "axis");
        for (let v = -7; v <= 7; v++) s += line(X(v), 115, X(v), 125, "ln") + txt(X(v), 142, String(v).replace("-", "−"), { c: "tick" });
        s += arr(X(0), 92, X(5), 92, "mv", "+5 m", { lx: X(2.5), ly: 82 });
        s += arr(X(5), 48, X(-3), 48, "mv", "−8 m", { lx: X(1), ly: 38 });
        s += arr(X(0), 120, X(-3), 120, "res", "result: −3 m", { lx: X(-3) - 8, ly: 104, a: "end" });
        s += circ(X(0), 120, 5, "dot") + txt(X(0), 162, "start", { c: "lab" });
        return svg(660, 172, s, "Number line. An arrow of plus 5 meters, then an arrow of minus 8 meters, ends at minus 3 meters.");
      },
      cap: R`Draw vectors tip to tail. Go +5 m, then −8 m, and you end up at −3 m. The signs did all the work.`
    }],
    points: [
      R`A **scalar** has only a size. Distance, speed, mass, time and energy are scalars.`,
      R`A **vector** has a size and a direction. Displacement, velocity, acceleration and force are vectors.`,
      R`The **magnitude** of a vector is its size with the direction removed. It is never negative. The magnitude of −8 m/s is 8 m/s.`,
      R`On a straight line there are only two directions. [o:You choose which one is positive, write it down, and keep it for the whole problem.]`,
      R`The sign means direction. It does not mean "smaller". A car at −8 m/s is moving faster than a car at +3 m/s.`,
      R`To add vectors on a line, add them with their signs. The total is called the **resultant**.`,
      R`The **opposite** of a vector has the same size and points the other way, so it only changes sign.`
    ],
    analogy: R`**A mouse scroll wheel.** "3 clicks" is a scalar. "3 clicks up" is a vector. If you scroll 3 up and then 3 down, your finger did 6 clicks of work but the page ends exactly where it started. Distance counts all 6 clicks. Displacement counts zero.`,
    formulas: [
      { f: R`R = A + B`, m: R`The resultant $R$ is the vectors $A$ and $B$ added together with their signs.`, w: R`Any time two or more vectors point along the same line.` },
      { f: R`|A| = \t{size of }A`, m: R`The bars mean "magnitude": drop the sign and keep the size.`, w: R`When a question asks "how fast", "how strong" or "how far from the start" without asking for a direction.` }
    ],
    mistakes: [
      { x: R`Reading −8 m/s as slower than +3 m/s.`, ok: R`Compare magnitudes to compare speeds: 8 is more than 3. The minus sign only says which way.` },
      { x: R`Changing which direction is positive halfway through.`, ok: R`Draw a small arrow labeled + at the top of your work and check every number against it.` },
      { x: R`Adding sizes when the vectors point opposite ways.`, ok: R`Put the sign on first, then add. 50 N right and 30 N left is (+50 N) + (−30 N).` }
    ],
    problems: [{
      title: "Two people push a crate",
      q: R`A 10 kg crate sits on a smooth, level floor with no friction. Ana pushes it right with 50 N. Ben pushes it left with 30 N. Find the net force on the crate, including its direction.`,
      given: [R`$m = 10~kg$`, R`$F_{Ana} = 50~N$, to the right`, R`$F_{Ben} = 30~N$, to the left`, R`$g = 10~m/s²$`],
      find: [R`the net force $F_{net}$, size and direction`],
      fbd: () => fbd("the crate", [["F_g = 100 N", -90, 100, "f-w"], ["F_N = 100 N", 90, 100, "f-n"], ["F_{Ana} = 50 N", 0, 50, "f-t"], ["F_{Ben} = 30 N", 180, 30, "f-t"]]),
      steps: [
        ["Pick a positive direction", R`Choose right as positive for horizontal and up as positive for vertical. Ana's push is then positive and Ben's push is negative.`],
        ["Check the vertical direction", R`The weight uses the mass and $g$ from the givens.`, R`$\p{F_g = mg}$`, R`$F_g = (\b{10~kg})(\b{10~m/s²}) = 100~N$, down`, R`The crate does not move up or down, so the floor pushes up just as hard as gravity pulls down.`, R`$F_N = 100~N$, up`, R`$(+100~N) + (−100~N) = 0~N$, so the vertical forces cancel.`],
        ["Add the horizontal vectors with signs", R`$\p{F_{net} = F_{Ana} + F_{Ben}}$`, R`$\r{F_{net}} = (\b{+50~N}) + (\b{−30~N})$`, R`$\r{F_{net}} = +20~N$`],
        ["Read the sign", R`The answer is positive, and we chose right as positive, so the net force points right.`]
      ],
      ans: R`$F_{net} = 20~N$, to the right`,
      why: R`On a line, a sign carries all the direction information. Once each force has the correct sign, plain addition gives both the size and the direction of the result.`
    }],
    quiz: [
      { q: R`Which list contains only vectors?`, o: [
        [R`displacement, velocity, force`, R`All three need a direction to make sense.`],
        [R`speed, distance, mass`, R`These are all scalars. None of them has a direction.`],
        [R`velocity, time, acceleration`, R`Time is a scalar. It has no direction in space.`],
        [R`displacement, energy, force`, R`Energy is a scalar, even though it can be large or small.`]] },
      { q: R`Cart A has velocity −12 m/s. Cart B has velocity +9 m/s. Which cart is moving faster?`, o: [
        [R`Cart A`, R`Speed is the magnitude of velocity, and 12 m/s is more than 9 m/s.`],
        [R`Cart B, because positive is larger than negative`, R`The sign gives the direction. It is not a ranking of speed.`],
        [R`They are equally fast because they move in opposite directions`, R`Opposite directions says nothing about the sizes, which are 12 m/s and 9 m/s.`],
        [R`You cannot tell without knowing which way is positive`, R`You would need that to name the directions, but not to compare the speeds.`]] },
      { q: R`Three forces act along a line: +7 N, −12 N and +2 N. What is the resultant?`, o: [
        [R`−3 N`, R`(+7 N) + (−12 N) + (+2 N) = −3 N.`],
        [R`+3 N`, R`The size is right, but the negative force is bigger than both positive forces together, so the sign must be negative.`],
        [R`21 N`, R`This adds the magnitudes and ignores that one force points the other way.`],
        [R`−7 N`, R`This treats the +2 N force as −2 N. Each force keeps its own sign.`]] }
    ]
  });

  /* ---------- 1.2 ---------- */
  LESSONS.push({
    id: "1-2", unit: 1, n: "1.2", title: "Displacement, velocity, and acceleration",
    idea: R`Velocity tells you how fast position is changing. Acceleration tells you how fast velocity is changing.`,
    figs: [{
      draw() {
        const rows = [["v and a both right", "speeds up", [0, 1, 4, 9, 16], 1, 1], ["v right, a left", "slows down", [0, 7, 12, 15, 16], 1, -1], ["v and a both left", "speeds up", [16, 15, 12, 7, 0], -1, -1], ["v left, a right", "slows down", [16, 9, 4, 1, 0], -1, 1]];
        let s = "";
        rows.forEach((r, i) => {
          const y = 44 + i * 78;
          s += txt(8, y - 20, r[0] + ": " + r[1], { a: "start", b: true });
          s += line(10, y + 22, 420, y + 22, "hair");
          r[2].forEach((d, k) => { s += circ(24 + d * 24, y + 10, 8, k === 4 ? "obj ink" : "ghostball g" + k); });
          s += arr(r[3] > 0 ? 470 : 530, y - 2, r[3] > 0 ? 530 : 470, y - 2, "mv") + txt(546, y + 3, "v", { a: "start", b: true });
          s += arr(r[4] > 0 ? 470 : 530, y + 20, r[4] > 0 ? 530 : 470, y + 20, "ma") + txt(546, y + 25, "a", { a: "start", b: true });
        });
        return svg(580, 316, s, "Four rows of dots drawn at equal times. When velocity and acceleration point the same way the gaps grow. When they point opposite ways the gaps shrink.");
      },
      cap: R`Each row is one ball photographed at equal time steps. The darkest dot is the latest one. Same direction for $v$ and $a$ means speeding up. Opposite directions means slowing down.`
    }],
    points: [
      R`**Position** ($x$) is where something is, measured from a zero point you choose.`,
      R`**Displacement** ($Δx$) is the change in position: final minus initial. The symbol Δ (delta) means "change in". **Distance** is the total length of the path.`,
      R`**Average velocity** is displacement divided by time. **Average speed** is distance divided by time. They can be very different on a round trip.`,
      R`**Instantaneous velocity** is the velocity at one moment, like a speedometer reading plus a direction.`,
      R`**Acceleration** ($a$) is how much the velocity changes each second. The unit m/s² means "meters per second, every second".`,
      R`[o:A negative acceleration does not always mean slowing down.] Compare the signs of $v$ and $a$: the same sign means speeding up, opposite signs means slowing down.`,
      R`[o:Zero velocity does not mean zero acceleration.] An object that is turning around has $v = 0$ for an instant while its velocity is still changing.`,
      R`In this unit we use the **object model**: treat the whole thing as a single dot and ignore its size and shape.`
    ],
    analogy: R`**Downloading a file.** The gigabytes downloaded so far are like position. The download speed in MB/s is like velocity. How quickly that speed climbs when the download gets going is like acceleration. If the speed touches zero for a moment, you still have the part you downloaded (position), and the speed can still be changing (acceleration).`,
    formulas: [
      { f: R`Δx = x − x_0`, m: R`Displacement is final position minus starting position.`, w: R`Whenever you know where something started and ended.` },
      { f: R`v_{avg} = \frac{Δx}{Δt}`, m: R`Average velocity is displacement per second.`, w: R`Always true, even if the acceleration changes.` },
      { f: R`\t{average speed} = \frac{\t{distance}}{Δt}`, m: R`Total path length per second. No direction.`, w: R`When the question asks for the average speed of a whole trip.` },
      { f: R`a_{avg} = \frac{Δv}{Δt} = \frac{v − v_0}{Δt}`, m: R`Average acceleration is the change in velocity per second.`, w: R`When you know two velocities and the time between them.` }
    ],
    mistakes: [
      { x: R`Dividing when you should multiply. For example, finding displacement as $v ÷ t$.`, ok: R`Let the units decide. (m/s) × s = m, which is a distance. (m/s) ÷ s = m/s², which is an acceleration. If the unit is wrong, the operation is wrong.`, mine: true },
      { x: R`Thinking "negative acceleration" is the same as "slowing down".`, ok: R`Compare signs. With $v = −4$ m/s and $a = −2$ m/s², the object is speeding up in the negative direction.` },
      { x: R`Using distance to get average velocity on a trip that turns around.`, ok: R`Velocity uses displacement, so only the start and end points matter.` }
    ],
    problems: [{
      title: "The fan cart that turns around",
      q: R`A 2.0 kg cart rolls on a level, frictionless track at 4.0 m/s to the right. A fan makes a steady push on it to the left. After 5.0 s the cart is moving at 6.0 m/s to the left. (a) Find its acceleration. (b) Find when it is stopped for an instant.`,
      given: [R`$m = 2.0~kg$`, R`$v_0 = 4.0~m/s$ to the right`, R`$v = 6.0~m/s$ to the left`, R`$Δt = 5.0~s$`, R`$g = 10~m/s²$`],
      find: [R`(a) the acceleration $a$`, R`(b) the time $t_{stop}$ when $v = 0$`],
      fbd: () => fbd("the cart", [["F_g = 20 N", -90, 20, "f-w"], ["F_N = 20 N", 90, 20, "f-n"], ["F_{fan} = 4.0 N", 180, 4, "f-t"]]),
      steps: [
        ["Pick a direction and add signs", R`Choose right as positive. The cart starts moving right and ends moving left.`, R`$v_0 = \b{+4.0~m/s}$`, R`$v = \b{−6.0~m/s}$`],
        ["(a) Use the definition of acceleration", R`$\p{a = \frac{v − v_0}{Δt}}$`, R`$\r{a} = \frac{(\b{−6.0~m/s}) − (\b{+4.0~m/s})}{\b{5.0~s}}$`, R`$\r{a} = \frac{−10.0~m/s}{5.0~s}$`, R`$\r{a} = −2.0~m/s²$`, R`The minus sign means the acceleration points left, the same way as the fan's push.`],
        ["(b) Use the same formula with a final velocity of zero", R`Multiply both sides of the definition by $Δt$, then divide by $a$.`, R`$\p{Δt = \frac{v − v_0}{a}}$`, R`At the turning point the velocity is $0~m/s$. The $−2.0~m/s²$ comes from part (a).`, R`$\r{t_{stop}} = \frac{0~m/s − (\b{+4.0~m/s})}{−2.0~m/s²}$`, R`$\r{t_{stop}} = 2.0~s$`],
        ["Size of the push on the diagram", R`$\p{F_{fan} = ma}$`, R`$F_{fan} = (\b{2.0~kg})(−2.0~m/s²) = −4.0~N$, so the push is $4.0~N$ to the left.`],
        ["Look at that instant", R`[o:At 2.0 s the velocity is zero, but the acceleration is still −2.0 m/s².] The fan never stopped pushing, so the cart does not stay stopped.`]
      ],
      ans: R`(a) $a = −2.0~m/s²$, which is $2.0~m/s²$ to the left. (b) $t_{stop} = 2.0~s$`,
      why: R`Acceleration only cares about how velocity changes, including its sign. Going from +4 to −6 is a change of −10, not −2. That is why the signs had to go in first.`
    }],
    quiz: [
      { q: R`A runner goes 100 m east, then 40 m west, in a total of 20 s. What is the runner's average velocity?`, o: [
        [R`3.0 m/s east`, R`Displacement is 100 m − 40 m = 60 m east. Then 60 m ÷ 20 s = 3.0 m/s east.`],
        [R`7.0 m/s east`, R`This uses the distance, 140 m. That gives average speed, not average velocity.`],
        [R`5.0 m/s east`, R`This uses only the first 100 m and forgets the trip back.`],
        [R`2.0 m/s west`, R`This uses only the last 40 m. Average velocity uses the whole trip.`]] },
      { q: R`A car has a negative velocity and a positive acceleration. What is happening right now?`, o: [
        [R`It is moving in the negative direction and slowing down`, R`Opposite signs mean the acceleration works against the motion.`],
        [R`It is moving in the negative direction and speeding up`, R`That needs $v$ and $a$ to have the same sign.`],
        [R`It is moving in the positive direction and speeding up`, R`The velocity is negative, so it is moving in the negative direction.`],
        [R`It is moving at constant velocity`, R`Constant velocity needs zero acceleration.`]] },
      { q: R`A ball is thrown straight up. What is true at its highest point?`, o: [
        [R`Its velocity is zero and its acceleration is 10 m/s² down`, R`Gravity never switches off. The velocity is passing through zero on its way from up to down.`],
        [R`Its velocity and acceleration are both zero`, R`If both were zero, the ball would hang in the air forever.`],
        [R`Its velocity is zero and its acceleration is 10 m/s² up`, R`Gravity pulls down, so the acceleration points down the whole time.`],
        [R`Its velocity is 10 m/s down and its acceleration is zero`, R`This mixes up the two. The 10 belongs to the acceleration, and the velocity is zero.`]] }
    ]
  });

  /* ---------- 1.3 ---------- */
  LESSONS.push({
    id: "1-3", unit: 1, n: "1.3", title: "Representing motion",
    idea: R`Graphs and equations are two ways to tell the same story. On motion graphs, slope takes you from position to velocity to acceleration, and area takes you back.`,
    lab: "graphs",
    figs: [{
      draw() {
        const p = plot({ x: 60, y: 40, w: 300, h: 190, xr: [0, 5], yr: [0, 12], xt: [1, 2, 3, 4, 5], yt: [2, 4, 6, 8, 10, 12], xl: "t (s)", yl: "v (m/s)" });
        let s = area([[p.X(0), p.Y(0)], [p.X(0), p.Y(2)], [p.X(4), p.Y(10)], [p.X(4), p.Y(0)]], "shade") + p.s;
        s += line(p.X(0), p.Y(2), p.X(5), p.Y(12), "thick");
        s += line(p.X(1), p.Y(4), p.X(3), p.Y(4), "dash") + line(p.X(3), p.Y(4), p.X(3), p.Y(8), "dash");
        s += txt(p.X(2), p.Y(4) + 16, "run = 2 s", { c: "lab" }) + txt(p.X(3) + 7, p.Y(4.6), "rise = 4 m/s", { a: "start", c: "lab" });
        s += txt(398, 80, "slope = 4 ÷ 2 = 2 m/s²", { a: "start", b: true }) + txt(398, 100, "That is the acceleration.", { a: "start" });
        s += txt(398, 160, "area = ½(2 + 10)(4) = 24 m", { a: "start", b: true }) + txt(398, 180, "That is the displacement", { a: "start" }) + txt(398, 198, "from 0 s to 4 s.", { a: "start" });
        return svg(630, 270, s, "Velocity against time graph. The slope is 2 meters per second squared. The shaded area from 0 to 4 seconds is 24 meters.");
      },
      cap: R`One velocity graph gives you two more facts: the slope is the acceleration, and the area under the line is the displacement.`
    }],
    points: [
      R`On a position–time graph, the **slope** (rise ÷ run) is velocity. A straight line means constant velocity. A curve means the velocity is changing.`,
      R`On a velocity–time graph, the slope is acceleration and the **area under the line** is displacement. [o:Area below the time axis counts as negative.]`,
      R`On an acceleration–time graph, the area is the change in velocity.`,
      R`The **kinematic equations** connect $x$, $v$, $a$ and $t$. [o:They only work when the acceleration is constant.]`,
      R`To choose an equation, find the quantity you do not know and do not need, then pick the equation that leaves it out.`,
      R`**Free fall** means gravity is the only force. Every object in free fall accelerates downward at the same rate $g$, whatever its mass.`,
      R`If up is positive, free fall has $a = −g$ on the way up, at the top, and on the way down.`,
      R`Going up and coming down are mirror images. The ball passes each height at the same speed both times, and rising takes as long as falling back to the start height.`,
      R`On lab questions you often **linearize** data, which means choosing axes that give a straight line. From rest, $Δx = ½at²$, so a graph of $Δx$ against $t²$ is straight with slope $½a$.`
    ],
    analogy: R`**A system monitor.** CPU load, temperature and fan speed are three graphs of one machine. If you understand how they connect, one graph lets you predict the others. The $x$, $v$ and $a$ graphs work the same way: three views of one moving object.`,
    formulas: [
      { f: R`v = v_0 + at`, m: R`Final velocity is starting velocity plus the change caused by acceleration.`, w: R`Constant $a$, and displacement is not involved.`, ap: true },
      { f: R`x = x_0 + v_0t + \frac{1}{2}at^2`, m: R`Position after a time $t$. The $v_0t$ part is the coasting, and the $½at²$ part is the extra from accelerating.`, w: R`Constant $a$, and the final velocity is not involved.`, ap: true },
      { f: R`v^2 = v_0^2 + 2a(x − x_0)`, m: R`Connects speed and displacement directly. [o:Finish with a square root.]`, w: R`Constant $a$, and time is not involved.`, ap: true },
      { f: R`Δx = \frac{1}{2}(v_0 + v)t`, m: R`Displacement is average velocity times time. It is the area of a trapezoid on a $v$–$t$ graph.`, w: R`Constant $a$, and you do not know what $a$ is.` },
      { f: R`a = −g`, m: R`In free fall with up as positive, the acceleration is −10 m/s² on this site.`, w: R`Gravity is the only force: dropped, thrown up, or thrown down.` }
    ],
    mistakes: [
      { x: R`Stopping at $v²$. Finding $v² = 400$ and answering 400 m/s.`, ok: R`The units warn you: $v²$ comes out in m²/s². Take the square root to get back to m/s.`, mine: true },
      { x: R`Mixing $g = 9.8$ and $g = 10$ in one problem.`, ok: R`Choose one at the start and write it in your givens. This site always uses 10. College Board's own numerical answers use 10, and they also accept 9.8 or 9.81.`, mine: true },
      { x: R`Reading height when the question needs slope.`, ok: R`Ask "is the answer a value on this graph, a slope, or an area?" before you look at any numbers.` },
      { x: R`Using a kinematic equation when the acceleration changes.`, ok: R`If the force changes (a spring, for example), use graphs or energy.` }
    ],
    problems: [
      {
        title: "Dropped from a balcony",
        q: R`A 0.50 kg ball is dropped from rest from a balcony 20 m above the ground. Ignore air resistance. (a) How fast is it moving just before it lands? (b) How long does it fall?`,
        given: [R`$m = 0.50~kg$`, R`$v_0 = 0~m/s$ (dropped from rest)`, R`$Δy = 20~m$ downward`, R`$g = 10~m/s²$`],
        find: [R`(a) the landing speed $v$`, R`(b) the fall time $t$`],
        fbd: () => fbd("the ball", [["F_g = 5.0 N", -90, 5, "f-w"]], { shape: "ball", cap: "Forces on the ball. Gravity is the only one." }),
        steps: [
          ["Set up", R`Everything here happens downward, so choose down as positive. Then $Δy = +20~m$ and $a = +g = +10~m/s²$.`, R`The diagram shows one force, the weight.`, R`$\p{F_g = mg}$`, R`$F_g = (\b{0.50~kg})(\b{10~m/s²}) = 5.0~N$`],
          ["(a) Choose the equation without time", R`We do not know $t$ yet, so use the equation that leaves it out.`, R`$\p{v^2 = v_0^2 + 2aΔy}$`, R`$\r{v}^2 = (\b{0~m/s})^2 + 2(\b{10~m/s²})(\b{20~m})$`, R`$\r{v}^2 = 400~m²/s²$`],
          ["Take the square root", R`[o:We have v², not v. The unit m²/s² is the reminder.]`, R`$\r{v} = \sqrt{400~m²/s²}$`, R`$\r{v} = 20~m/s$`],
          ["(b) Now find the time", R`Start from $v = v_0 + at$. Subtract $v_0$, then divide by $a$.`, R`$\p{t = \frac{v − v_0}{a}}$`, R`$\r{t} = \frac{20~m/s − \b{0~m/s}}{\b{10~m/s²}}$`, R`$\r{t} = 2.0~s$`]
        ],
        ans: R`(a) $v = 20~m/s$, downward. (b) $t = 2.0~s$`,
        why: R`Gravity gives every object the same acceleration, so the 0.50 kg never appeared in the motion equations. The $v²$ equation skips time, which let us answer (a) before knowing (b).`
      },
      {
        title: "Exam level: thrown up from a cliff",
        q: R`A 0.20 kg stone is thrown straight up at 15 m/s from the edge of a cliff 20 m high. It misses the edge on the way down and lands at the base. Find (a) the total time in the air and (b) the velocity just before it lands.`,
        given: [R`$m = 0.20~kg$`, R`$v_0 = 15~m/s$ upward`, R`cliff height $= 20~m$`, R`$g = 10~m/s²$`],
        find: [R`(a) the time in the air $t$`, R`(b) the landing velocity $v$`],
        fbd: () => fbd("the stone", [["F_g = 2.0 N", -90, 2, "f-w"]], { shape: "ball", cap: "Forces on the stone: the same going up, at the top, and coming down." }),
        steps: [
          ["Set up with signs", R`Choose up as positive and put $y = 0$ at the cliff edge.`, R`$v_0 = \b{+15~m/s}$`, R`$Δy = \b{−20~m}$, because the stone ends 20 m below where it started`, R`$a = −g = \b{−10~m/s²}$ for the whole flight, including the top`],
          ["(a) Use one equation for the whole flight", R`$\p{Δy = v_0t + \frac{1}{2}at^2}$`, R`$\b{−20~m} = (\b{15~m/s})\r{t} + \frac{1}{2}(\b{−10~m/s²})\r{t}^2$`, R`$−20~m = (15~m/s)\r{t} − (5~m/s²)\r{t}^2$`],
          ["Solve for t", R`Move everything to one side.`, R`$(5~m/s²)\r{t}^2 − (15~m/s)\r{t} − 20~m = 0$`, R`Divide every term by $5~m/s²$.`, R`$\r{t}^2 − (3~s)\r{t} − 4~s² = 0$`, R`$(\r{t} − 4~s)(\r{t} + 1~s) = 0$`, R`So $t = 4~s$ or $t = −1~s$. Time after the throw cannot be negative, so keep $\r{t} = 4.0~s$.`],
          ["(b) Find the velocity", R`$\p{v = v_0 + at}$`, R`$\r{v} = \b{15~m/s} + (\b{−10~m/s²})(4.0~s)$`, R`$\r{v} = 15~m/s − 40~m/s$`, R`$\r{v} = −25~m/s$`],
          ["Check with a different equation", R`$\p{v^2 = v_0^2 + 2aΔy}$`, R`$v^2 = (15~m/s)^2 + 2(−10~m/s²)(−20~m) = 625~m²/s²$`, R`$v = \sqrt{625~m²/s²} = 25~m/s$ in size, which matches.`]
        ],
        ans: R`(a) $t = 4.0~s$. (b) $v = −25~m/s$, which is $25~m/s$ downward`,
        why: R`The acceleration is the same −10 m/s² going up and coming down, so the whole flight is one constant-acceleration motion. You do not need to split it at the top.`
      }],
    quiz: [
      { q: R`The graph shows velocity against time for a cart. What is its displacement from 0 s to 5 s?`,
        fig: () => {
          const p = plot({ x: 50, y: 34, w: 260, h: 170, xr: [0, 5], yr: [-4, 6], xt: [1, 2, 3, 4, 5], yt: [-4, -2, 0, 2, 4, 6], yl: "v (m/s)" });
          return svg(370, 226, p.s + line(p.X(0), p.Y(6), p.X(5), p.Y(-4), "thick") + txt(p.X(5) + 8, p.Y(0) + 4, "t (s)", { a: "start", c: "lab" }), "Velocity falls in a straight line from plus 6 meters per second at 0 seconds, through zero at 3 seconds, to minus 4 meters per second at 5 seconds.");
        }, o: [
        [R`5 m`, R`The area above the axis is ½(3 s)(6 m/s) = 9 m. The area below is ½(2 s)(−4 m/s) = −4 m. The total is 5 m.`],
        [R`13 m`, R`This adds 9 m and 4 m as if both were positive. That is the distance traveled, not the displacement.`],
        [R`9 m`, R`This stops at 3 s. The cart then moves backward for 2 more seconds.`],
        [R`−2 m`, R`−2 is the slope of the line in m/s², which is the acceleration, not a displacement.`]] },
      { q: R`A position–time graph starts steep and curves over until it is flat, rising the whole time. What is the object doing?`, o: [
        [R`Moving forward and slowing down`, R`The slope is positive (forward) and getting smaller (slowing).`],
        [R`Moving forward and speeding up`, R`Speeding up would make the curve get steeper, not flatter.`],
        [R`Moving backward and slowing down`, R`Moving backward would need a downward slope.`],
        [R`Climbing a hill and then resting on top`, R`The graph is not a picture of the path. Its height is position and its slope is velocity.`]] },
      { q: R`A car starts from rest and accelerates at 3.0 m/s² for 24 m. What is its final speed?`, o: [
        [R`12 m/s`, R`$v² = 2(3.0)(24) = 144$ m²/s², and the square root is 12 m/s.`],
        [R`144 m/s`, R`This is $v²$. The square root was forgotten, and 144 m/s should look impossible for a car that only moved 24 m.`],
        [R`72 m/s`, R`This is 3.0 × 24. It is missing both the 2 and the square root.`],
        [R`8.5 m/s`, R`This is √72. The square root is there, but the 2 in $2aΔx$ was forgotten.`]] },
      { q: R`A 1 kg ball and a 5 kg ball are dropped together from the same height with no air resistance. Which statement is correct?`, o: [
        [R`They land together, because each one's extra weight is matched by its extra mass`, R`$a = mg/m = g$. The mass cancels.`],
        [R`The 5 kg ball lands first, because gravity pulls it harder`, R`Gravity does pull it 5 times harder, but it also has 5 times the mass to accelerate.`],
        [R`The 1 kg ball lands first, because it is easier to move`, R`It is easier to move, but it is also pulled 5 times less.`],
        [R`They land together, because gravity pulls both with the same force`, R`The landing time is right but the reason is wrong. The forces are 10 N and 50 N. The accelerations are what match.`]] }
    ]
  });

  /* ---------- 1.4 ---------- */
  LESSONS.push({
    id: "1-4", unit: 1, n: "1.4", title: "Reference frames and relative motion",
    idea: R`Every velocity is measured by someone. Change who is measuring and the velocity changes, but observers who move at constant velocity all agree on the acceleration.`,
    figs: [{
      draw() {
        let s = ground(10, 610, 210);
        s += rect(90, 96, 350, 94, "obj") + circ(150, 200, 10, "obj") + circ(380, 200, 10, "obj");
        s += line(90, 172, 440, 172, "hair");
        s += circ(300, 132, 9, "obj ink") + line(300, 141, 300, 159, "thick") + line(300, 159, 292, 172, "thick") + line(300, 159, 308, 172, "thick");
        s += arr(284, 148, 226, 148, "mv", "−1.5 m/s", { lx: 218, ly: 145, a: "end" }) + txt(218, 162, "seen from the train", { a: "end", s: 12 });
        s += arr(440, 142, 560, 142, "mv", "+20 m/s", { lx: 500, ly: 130 }) + txt(500, 164, "train, seen", { s: 12 }) + txt(500, 179, "from the ground", { s: 12 });
        s += circ(560, 26, 9, "obj") + line(560, 35, 560, 54, "ln") + line(560, 54, 552, 68, "ln") + line(560, 54, 568, 68, "ln") + txt(540, 46, "I see the passenger at +20 − 1.5 = +18.5 m/s", { a: "end", b: true });
        return svg(620, 226, s, "A train moves right at 20 meters per second. A passenger walks toward the back at 1.5 meters per second. A ground observer sees the passenger moving at 18.5 meters per second to the right.");
      },
      cap: R`The passenger walks toward the back, yet the person on the ground sees them moving forward at 18.5 m/s. Both are correct in their own frame.`
    }],
    points: [
      R`A **reference frame** is the point of view you measure from, including where zero is and which way is positive.`,
      R`An **observer** is the person (or camera) at rest in that frame.`,
      R`We write $v_{AB}$ for "the velocity of A as measured by B".`,
      R`To change frames, chain the labels: $v_{AC} = v_{AB} + v_{BC}$. [o:The inside letters must match, and the outside letters give the answer.]`,
      R`Swapping the letters flips the sign. If you see the car moving at +5 m/s, the car sees you moving at −5 m/s.`,
      R`An **inertial reference frame** is one that is not accelerating. Newton's laws work in every inertial frame, and all of them measure the same acceleration.`,
      R`Unless a question says something else, AP Physics 1 uses the ground as an inertial frame, and relative velocity problems stay on one line.`
    ],
    analogy: R`**The moving walkway at an airport.** Walk at 1.5 m/s on a belt that moves at 1 m/s and people standing nearby see you pass at 2.5 m/s. Turn around and walk the wrong way at the same pace and they see you creep along at only 0.5 m/s. To you, it is the same walk both times.`,
    formulas: [
      { f: R`v_{AC} = v_{AB} + v_{BC}`, m: R`A's velocity seen by C equals A's velocity seen by B plus B's velocity seen by C.`, w: R`Something moves on or inside something else that is also moving.` },
      { f: R`v_{AB} = −v_{BA}`, m: R`Swapping observer and object flips the direction.`, w: R`When you know the velocity but the labels are the wrong way round.` },
      { f: R`v_{AB} = v_{AG} − v_{BG}`, m: R`A's velocity seen by B is the difference of their ground (G) velocities.`, w: R`Two cars, runners or boats that are both measured from the ground.` }
    ],
    mistakes: [
      { x: R`Adding when the question needs a subtraction, or the reverse.`, ok: R`Write the subscripts. If the inside letters do not match, flip one label and its sign, then add.` },
      { x: R`Thinking different observers measure different accelerations.`, ok: R`If the frames move at constant velocity, the extra velocity is a constant and disappears when you take the change.` },
      { x: R`Saying one observer is "really" right.`, ok: R`There is no special frame. A velocity only means something together with "relative to what".` }
    ],
    problems: [{
      title: "A suitcase on a train",
      q: R`A train moves east at a steady 20 m/s. Inside, a 2.0 kg suitcase on frictionless wheels rolls toward the back of the train at a steady 1.5 m/s, measured by the passengers. A car on the road beside the track drives west at 25 m/s. Find the suitcase's velocity (a) relative to the ground and (b) relative to the car.`,
      given: [R`$v_{TG} = 20~m/s$ east (train seen from the ground)`, R`$v_{ST} = 1.5~m/s$ west (suitcase seen from the train)`, R`$v_{CG} = 25~m/s$ west (car seen from the ground)`, R`$m = 2.0~kg$, $g = 10~m/s²$`],
      find: [R`(a) $v_{SG}$, suitcase seen from the ground`, R`(b) $v_{SC}$, suitcase seen from the car`],
      fbd: () => fbd("the suitcase", [["F_g = 20 N", -90, 20, "f-w"], ["F_N = 20 N", 90, 20, "f-n"]]),
      steps: [
        ["Pick a direction", R`Choose east as positive.`, R`$v_{TG} = \b{+20~m/s}$`, R`$v_{ST} = \b{−1.5~m/s}$`, R`$v_{CG} = \b{−25~m/s}$`],
        ["(a) Chain the labels", R`We want S seen from G. T is the link in the middle.`, R`$\p{v_{SG} = v_{ST} + v_{TG}}$`, R`$\r{v_{SG}} = (\b{−1.5~m/s}) + (\b{+20~m/s})$`, R`$\r{v_{SG}} = +18.5~m/s$`],
        ["(b) Bring in the car", R`Both velocities are now known from the ground, so subtract the observer's velocity.`, R`$\p{v_{SC} = v_{SG} − v_{CG}}$`, R`The 18.5 m/s comes from part (a).`, R`$\r{v_{SC}} = (+18.5~m/s) − (\b{−25~m/s})$`, R`$\r{v_{SC}} = +43.5~m/s$`],
        ["Check the forces", R`$\p{F_g = mg}$`, R`$F_g = (\b{2.0~kg})(\b{10~m/s²}) = 20~N$`, R`The normal force is also 20 N, so the net force is zero. The suitcase has constant velocity in all three frames, so all three observers agree that its acceleration is $0~m/s²$.`]
      ],
      ans: R`(a) $v_{SG} = 18.5~m/s$ east. (b) $v_{SC} = 43.5~m/s$ east`,
      why: R`Each frame only adds or removes a constant velocity. The subscripts keep track of which one, so you never have to guess whether to add or subtract.`
    }],
    quiz: [
      { q: R`A truck drives at 25 m/s. A police car 200 m behind it drives the same way at 35 m/s. How long until the police car reaches the truck?`, o: [
        [R`20 s`, R`Seen from the truck, the police car closes the gap at 35 − 25 = 10 m/s. Then 200 m ÷ 10 m/s = 20 s.`],
        [R`3.3 s`, R`This adds the speeds to get 60 m/s. That would be right if they were driving toward each other.`],
        [R`5.7 s`, R`This is 200 ÷ 35. It forgets that the truck keeps moving.`],
        [R`8.0 s`, R`This is 200 ÷ 25, which uses the truck's speed alone.`]] },
      { q: R`Inside a train moving at constant velocity, a passenger drops a ball. A person on the ground watches through the window. What do they agree on?`, o: [
        [R`The ball's acceleration`, R`The frames differ by a constant velocity, so the change in velocity each second is the same for both.`],
        [R`The shape of the ball's path`, R`The passenger sees it fall straight down. The person on the ground sees a curved path.`],
        [R`The ball's velocity just before landing`, R`The person on the ground also sees the train's sideways velocity.`],
        [R`The ball's displacement while falling`, R`The person on the ground sees it move sideways with the train as it falls.`]] },
      { q: R`Two cars drive toward each other, each at 30 m/s relative to the road. How does the driver of one car see the other car move?`, o: [
        [R`Toward them at 60 m/s`, R`$(−30) − (+30) = −60$ m/s. The size is 60 m/s and it points toward the driver.`],
        [R`Toward them at 30 m/s`, R`That is what a person standing on the road would measure.`],
        [R`Not moving, because the speeds are equal`, R`That would be true if they drove the same way. Here the velocities have opposite signs.`],
        [R`Away from them at 60 m/s`, R`The size is right, but the gap is shrinking, so the motion is toward them.`]] }
    ]
  });

  /* ---------- 1.5 ---------- */
  LESSONS.push({
    id: "1-5", unit: 1, n: "1.5", title: "Vectors and motion in two dimensions", focus: true,
    idea: R`Split two-dimensional motion into a sideways part and an up-and-down part. They run separately and share only one thing: the time.`,
    lab: "projectile",
    figs: [{
      draw() {
        const k = 7.2, X = x => 56 + x * k, Y = y => 210 - y * k;
        let s = ground(20, 580, 217);
        const pts = []; for (let t = 0; t <= 4.001; t += 0.05) pts.push([X(15 * t), Y(20 * t - 5 * t * t)]);
        s += poly(pts, "dash");
        for (let t = 0; t <= 4.001; t += 0.5) s += circ(X(15 * t), Y(20 * t - 5 * t * t), 5.5, "obj ink");
        [0, 1, 2, 3].forEach(t => {
          const x = X(15 * t), y = Y(20 * t - 5 * t * t), vy = 20 - 10 * t;
          s += arr(x, y, x + 45, y, "mv");
          if (vy) s += arr(x, y, x, y - vy * 3, "mv");
        });
        s += txt(X(30) + 22, Y(20) - 14, "top: v_y = 0, but v_x is unchanged", { b: true });
        s += txt(X(0) + 50, Y(0) - 4, "v_x", { a: "start", b: true }) + txt(X(0) - 8, Y(0) - 36, "v_y", { a: "end", b: true });
        s += txt(X(45) + 50, Y(15) + 5, "same v_x, v_y now down", { a: "start", b: true });
        s += arr(X(30), 116, X(30), 160, "ma", "a = 10 m/s² down, always", { lx: X(30), ly: 180, a: "middle" });
        return svg(610, 232, s, "A projectile drawn every half second. The horizontal velocity arrow stays the same length. The vertical velocity arrow shrinks to zero at the top and then grows downward. The acceleration is 10 meters per second squared down the whole time.");
      },
      cap: R`One flash every 0.5 s. The sideways gaps are all equal. The vertical gaps shrink on the way up and grow on the way down.`
    }],
    points: [
      R`A **component** is the part of a vector that points along one axis. Any angled vector is the same as its $x$ component plus its $y$ component.`,
      R`If the angle $θ$ is measured from the horizontal, the horizontal part uses cos and the vertical part uses sin.`,
      R`A **projectile** is anything moving through the air with only gravity acting on it.`,
      R`Sideways: no force, so $a_x = 0$ and [o:the horizontal velocity never changes.]`,
      R`Up and down: ordinary free fall with $a_y = −g$.`,
      R`[o:Time is the bridge.] Usually you find $t$ from the vertical motion and then use it in the horizontal motion.`,
      R`"Thrown horizontally" means $v_{0y} = 0$. It then falls exactly like a dropped ball.`,
      R`At the very top, $v_y = 0$ but $v_x$ is still there, and the acceleration is still 10 m/s² down.`,
      R`For the same launch speed, landing at the launch height, the range is largest at 45°. Angles that add to 90° (such as 30° and 60°) land in the same place, but the steeper one stays up longer.`,
      R`To get the full velocity at any moment, combine the components with the Pythagorean theorem.`
    ],
    analogy: R`**Two threads in one program.** One thread updates $x$ and the other updates $y$. Neither one reads the other's variables, but they share the same clock, and both end when the ball hits the ground. In real life, flick one coin off a table while another drops straight down from the edge. You hear a single click, because both had the same vertical motion.`,
    formulas: [
      { f: R`v_x = v \cosθ`, m: R`The sideways part of a velocity $v$ at angle $θ$ from the horizontal.`, w: R`First step of any angled launch.` },
      { f: R`v_y = v \sinθ`, m: R`The vertical part of the same velocity.`, w: R`First step of any angled launch.` },
      { f: R`v = \sqrt{v_x^2 + v_y^2}`, m: R`The full speed, built from its components. The angle comes from $\tanθ = v_y ÷ v_x$.`, w: R`Impact speed, or the speed at any point of the flight.` },
      { f: R`Δx = v_{0x}t`, m: R`Sideways distance. There is no $½at²$ because $a_x = 0$.`, w: R`Horizontal motion of every projectile.` },
      { f: R`Δy = v_{0y}t − \frac{1}{2}gt^2`, m: R`Height change with up as positive.`, w: R`Vertical motion. This is where you usually find $t$.` },
      { f: R`v_y = v_{0y} − gt`, m: R`Vertical velocity at time $t$, with up as positive.`, w: R`Finding the top ($v_y = 0$) or the impact velocity.` },
      { f: R`H = \frac{v_{0y}^2}{2g}`, m: R`Greatest height above the launch point.`, w: R`Any launch with an upward part.` },
      { f: R`R = \frac{v_0^2 \sin(2θ)}{g}`, m: R`Range, the total sideways distance.`, w: R`[o:Only when it lands at the same height it was launched from.]` }
    ],
    mistakes: [
      { x: R`Putting the full launch speed into the vertical equation.`, ok: R`Split first. Make two columns, $x$ and $y$, before you touch an equation.` },
      { x: R`Stopping at $t² = 4$ or $v² = 1044$.`, ok: R`Circle the square in your work. Do not write the answer until the square root is done.`, mine: true },
      { x: R`Dividing $v_x$ by $t$ to find how far it goes.`, ok: R`Distance is speed × time. The unit check: (m/s)(s) = m.`, mine: true },
      { x: R`Saying the acceleration is zero at the top.`, ok: R`Only $v_y$ is zero there. Gravity still acts, so $a = 10$ m/s² down.` },
      { x: R`Using the range formula when the ball lands lower or higher.`, ok: R`That formula assumes equal heights. Otherwise find $t$ from the vertical equation.` }
    ],
    problems: [
      {
        title: "Rolled off a cliff",
        q: R`A 0.20 kg ball rolls horizontally off a cliff 45 m high at 12 m/s. Find (a) the time in the air, (b) how far from the base it lands, and (c) its speed and direction just before it lands.`,
        given: [R`$m = 0.20~kg$`, R`$v_{0x} = 12~m/s$`, R`$v_{0y} = 0~m/s$ (launched horizontally)`, R`height $= 45~m$`, R`$g = 10~m/s²$`],
        find: [R`(a) the time $t$`, R`(b) the horizontal distance $Δx$`, R`(c) the impact speed $v$ and angle $θ$`],
        fbd: () => fbd("the ball", [["F_g = 2.0 N", -90, 2, "f-w"]], { shape: "ball", cap: "Forces on the ball in the air. There is no forward force." }),
        steps: [
          ["(a) Vertical motion gives the time", R`Choose down as positive, so $a_y = +10~m/s²$ and $Δy = +45~m$.`, R`$\p{Δy = v_{0y}t + \frac{1}{2}gt^2}$`, R`$\b{45~m} = (\b{0~m/s})\r{t} + \frac{1}{2}(\b{10~m/s²})\r{t}^2$`, R`$45~m = (5~m/s²)\r{t}^2$`, R`$\r{t}^2 = \frac{45~m}{5~m/s²} = 9.0~s²$`, R`[o:Take the square root.]`, R`$\r{t} = \sqrt{9.0~s²} = 3.0~s$`],
          ["(b) Horizontal motion uses that time", R`$\p{Δx = v_{0x}t}$`, R`$\r{Δx} = (\b{12~m/s})(3.0~s)$`, R`$\r{Δx} = 36~m$`],
          ["(c) Find both velocity components at impact", R`The horizontal part has not changed.`, R`$v_x = v_{0x} = \b{12~m/s}$`, R`$\p{v_y = v_{0y} + gt}$ (down is positive here)`, R`$v_y = \b{0~m/s} + (\b{10~m/s²})(3.0~s) = 30~m/s$, down`],
          ["Combine them", R`$\p{v = \sqrt{v_x^2 + v_y^2}}$`, R`$\r{v} = \sqrt{(12~m/s)^2 + (30~m/s)^2}$`, R`$\r{v} = \sqrt{1044~m²/s²} = 32.3~m/s$`, R`$\p{\tanθ = \frac{v_y}{v_x}}$`, R`$\tan\r{θ} = \frac{30~m/s}{12~m/s} = 2.5$ (the units cancel)`, R`$\r{θ} = 68°$ below the horizontal`]
        ],
        ans: R`(a) $t = 3.0~s$. (b) $Δx = 36~m$. (c) $v = 32.3~m/s$ at $68°$ below the horizontal`,
        why: R`Gravity only pulls down, so it only changes the vertical velocity. That lets us solve the vertical motion as a simple drop, then use its time in the horizontal motion.`
      },
      {
        title: "A kicked soccer ball",
        q: R`A 0.45 kg soccer ball is kicked from level ground at 25 m/s, 53° above the horizontal. Use sin 53° = 0.80 and cos 53° = 0.60. Find (a) its greatest height, (b) its time in the air, and (c) its range.`,
        given: [R`$m = 0.45~kg$`, R`$v_0 = 25~m/s$`, R`$θ = 53°$, with $\sinθ = 0.80$ and $\cosθ = 0.60$`, R`lands at launch height`, R`$g = 10~m/s²$`],
        find: [R`(a) the greatest height $H$`, R`(b) the time in the air $T$`, R`(c) the range $R$`],
        fbd: () => fbd("the ball in the air", [["F_g = 4.5 N", -90, 4.5, "f-w"]], { shape: "ball" }),
        steps: [
          ["Split the launch velocity", R`$\p{v_{0x} = v_0 \cosθ}$`, R`$v_{0x} = (\b{25~m/s})(\b{0.60}) = 15~m/s$`, R`$\p{v_{0y} = v_0 \sinθ}$`, R`$v_{0y} = (\b{25~m/s})(\b{0.80}) = 20~m/s$`],
          ["(a) Height: use the top, where the vertical velocity is zero", R`Choose up as positive, so $a_y = −10~m/s²$.`, R`$\p{v_y^2 = v_{0y}^2 + 2a_yΔy}$`, R`$(0~m/s)^2 = (20~m/s)^2 + 2(\b{−10~m/s²})\r{H}$`, R`$(20~m/s²)\r{H} = 400~m²/s²$`, R`$\r{H} = \frac{400~m²/s²}{20~m/s²} = 20~m$`],
          ["(b) Time: up, then the same time down", R`$\p{v_y = v_{0y} − gt}$`, R`$0~m/s = 20~m/s − (\b{10~m/s²})t_{up}$`, R`$t_{up} = \frac{20~m/s}{10~m/s²} = 2.0~s$`, R`It lands at the launch height, so falling takes another 2.0 s.`, R`$\r{T} = 2(2.0~s) = 4.0~s$`],
          ["(c) Range: horizontal speed times total time", R`$\p{R = v_{0x}T}$`, R`$\r{R} = (15~m/s)(4.0~s)$`, R`$\r{R} = 60~m$`]
        ],
        ans: R`(a) $H = 20~m$. (b) $T = 4.0~s$. (c) $R = 60~m$`,
        why: R`After the split, there was never a two-dimensional problem to solve. The vertical motion set the height and the time, and the horizontal motion turned that time into a distance.`
      },
      {
        title: "Exam level: launched from a roof",
        q: R`A 0.30 kg ball is launched at 20 m/s, 30° above the horizontal, from a roof 15 m above level ground. How far from the building does it land?`,
        given: [R`$m = 0.30~kg$`, R`$v_0 = 20~m/s$`, R`$θ = 30°$, with $\sin30° = 0.500$ and $\cos30° = 0.866$`, R`roof height $= 15~m$`, R`$g = 10~m/s²$`],
        find: [R`the horizontal distance $Δx$`],
        fbd: () => fbd("the ball in the air", [["F_g = 3.0 N", -90, 3, "f-w"]], { shape: "ball" }),
        steps: [
          ["Split the launch velocity", R`$\p{v_{0x} = v_0 \cosθ}$`, R`$v_{0x} = (\b{20~m/s})(\b{0.866}) = 17.3~m/s$`, R`$\p{v_{0y} = v_0 \sinθ}$`, R`$v_{0y} = (\b{20~m/s})(\b{0.500}) = 10~m/s$`],
          ["Vertical motion gives the time", R`Up is positive. The ball ends 15 m below the start, so $Δy = −15~m$. [o:The range formula does not apply, because the heights are different.]`, R`$\p{Δy = v_{0y}t − \frac{1}{2}gt^2}$`, R`$\b{−15~m} = (10~m/s)t − \frac{1}{2}(\b{10~m/s²})t^2$`, R`Move everything to the left and divide by $5~m/s²$.`, R`$t^2 − (2~s)t − 3~s² = 0$`, R`$(t − 3~s)(t + 1~s) = 0$`, R`Keep the positive time.`, R`$t = 3.0~s$`],
          ["Horizontal motion gives the distance", R`$\p{Δx = v_{0x}t}$`, R`$\r{Δx} = (17.3~m/s)(3.0~s)$`, R`$\r{Δx} = 52~m$`]
        ],
        ans: R`$Δx = 52~m$`,
        why: R`The vertical equation handles going up, coming down and dropping below the roof all at once, because the acceleration is the same throughout. The time it gives is the only thing the horizontal motion needs.`
      }],
    quiz: [
      { q: R`A soccer ball is at the highest point of its arc. Ignore air resistance. Which is true at that instant?`, o: [
        [R`Its velocity is horizontal and its acceleration is 10 m/s² down`, R`$v_y$ is zero, $v_x$ has not changed, and gravity still acts.`],
        [R`Its velocity is zero and its acceleration is 10 m/s² down`, R`Only the vertical part is zero. The ball is still moving sideways.`],
        [R`Its velocity is horizontal and its acceleration is zero`, R`Zero acceleration would need zero net force, but gravity is still pulling.`],
        [R`Its velocity and acceleration are both zero`, R`Neither is true. It is still moving sideways and gravity still acts.`]] },
      { q: R`Ball A is dropped. At the same moment ball B is thrown horizontally from the same height. How do they compare just before they reach the level ground?`, o: [
        [R`They land at the same time, and B is moving faster`, R`Their vertical motion is identical. B also has a horizontal velocity, so its total speed is larger.`],
        [R`They land at the same time with the same speed`, R`The time is right. But B has a sideways part added to the same downward part, so it is faster.`],
        [R`A lands first, because B travels a longer path`, R`Path length does not set the time. The vertical drop does, and it is the same for both.`],
        [R`B lands first, because it starts with a velocity`, R`B's starting velocity is purely horizontal, so it does nothing to the vertical motion.`]] },
      { q: R`A ball is thrown horizontally at 8.0 m/s from a height of 20 m. How far does it travel horizontally before landing?`, o: [
        [R`16 m`, R`$t² = 2(20)/10 = 4$ s², so $t = 2.0$ s, and (8.0 m/s)(2.0 s) = 16 m.`],
        [R`32 m`, R`This uses $t = 4$ s. That number is $t²$, so the square root was forgotten.`],
        [R`4.0 m`, R`This divides 8.0 by 2.0. Distance is speed × time, and m/s ÷ s is not even a distance.`],
        [R`160 m`, R`This multiplies the speed by the height. The unit would be m²/s, so it cannot be a distance.`]] },
      { q: R`A ball launched at speed $v_0$ and angle $θ$ from level ground has range $R$. What is the range if the speed is doubled and the angle stays the same?`, o: [
        [R`$4R$`, R`Both $v_x$ and the time in the air double, so the range is 2 × 2 = 4 times as large.`],
        [R`$2R$`, R`This doubles $v_x$ but forgets that the ball also stays up twice as long.`],
        [R`$R$`, R`Range depends on launch speed, not only on angle.`],
        [R`$8R$`, R`Only two things double, $v_x$ and time, so the factor is 2² = 4, not 2³.`]] }
    ]
  });
})();

/* practice.js: mixed multiple choice and four AP-style free-response questions. First option is the right one. */
(function () {
  "use strict";
  const { svg, txt, line, rect, circ, path, poly, area, arr, ground, fbd, plot, spring, bars } = D;

  window.PRACTICE = [
    /* ---------- Unit 1 ---------- */
    { id: "m1", unit: 1, topic: "1-5", q: R`A ball is launched from level ground at 40 m/s, 30° above the horizontal. How long is it in the air? (sin 30° = 0.50)`, o: [
      [R`4.0 s`, R`$v_{0y}$ = 40 × 0.50 = 20 m/s. It takes 2.0 s to go up and 2.0 s to come down.`],
      [R`8.0 s`, R`This uses the full 40 m/s for the vertical motion. Only the vertical component counts.`],
      [R`2.0 s`, R`This is only the time to reach the top.`],
      [R`6.9 s`, R`This uses cos 30° for the vertical part. When the angle is measured from the horizontal, the vertical part uses sin.`]] },
    { id: "m2", unit: 1, topic: "1-5", q: R`Two balls are launched from level ground at the same speed, one at 30° and one at 60°. How do they compare?`, o: [
      [R`They land at the same distance, and the 60° ball stays up longer`, R`30° + 60° = 90°, so the ranges match. The steeper launch has a larger $v_{0y}$.`],
      [R`They land at the same distance at the same time`, R`The ranges match, but the 60° ball has more vertical velocity and so more time.`],
      [R`The 30° ball goes farther, because it has a larger horizontal velocity`, R`It does, but it is also in the air for less time. The two effects cancel exactly.`],
      [R`The 60° ball goes farther, because it is in the air longer`, R`It is, but it moves sideways more slowly. The two effects cancel exactly.`]] },
    { id: "m3", unit: 1, topic: "1-3", q: R`Cars A and B are side by side at t = 0. The graph shows their velocities. When are they side by side again?`,
      fig: () => {
        const p = plot({ x: 54, y: 34, w: 270, h: 160, xr: [0, 12], yr: [0, 24], xt: [0, 2, 4, 6, 8, 10, 12], yt: [10, 20], yl: "v (m/s)", xl: "t (s)" });
        return svg(370, 240, p.s + line(p.X(0), p.Y(10), p.X(12), p.Y(10), "thick") + line(p.X(0), p.Y(0), p.X(12), p.Y(24), "thick2") + txt(p.X(12) + 8, p.Y(10) + 5, "A", { a: "start", b: true }) + txt(p.X(12) + 8, p.Y(24) + 6, "B", { a: "start", b: true }), "Car A moves at a constant 10 meters per second. Car B starts from rest and gains 2 meters per second every second.");
      }, o: [
      [R`10 s`, R`Side by side means equal areas: $10t = ½(2)t²$, so $t = 10$ s. Both have gone 100 m.`],
      [R`5 s`, R`That is where the lines cross. Their velocities are equal there, but A is 25 m ahead.`],
      [R`20 s`, R`This counts B's area as ½ too many times. The area of B's triangle is $½(2)t² = t²$.`],
      [R`Never, because A started faster`, R`B keeps getting faster. After 5 s it gains on A, and it catches up.`]] },
    { id: "m4", unit: 1, topic: "1-3", q: R`Students release a cart from rest and graph its displacement (vertical axis) against time squared (horizontal axis). The line is straight with a slope of 3.0 m/s². What is the cart's acceleration?`, o: [
      [R`6.0 m/s²`, R`$Δx = ½at²$, so the slope is $½a$ and $a = 2(3.0)$.`],
      [R`3.0 m/s²`, R`The slope is $½a$, not $a$. Compare the equation with $y = mx$ before you name the slope.`],
      [R`1.5 m/s²`, R`This divides by 2 instead of multiplying by 2.`],
      [R`9.0 m/s²`, R`This squares the slope. The square is already on the axis.`]] },
    { id: "m5", unit: 1, topic: "1-3", q: R`A balloon rises at a steady 5.0 m/s. When it is 30 m above the ground, a sandbag is released from it. How long does the sandbag take to reach the ground?`, o: [
      [R`3.0 s`, R`The bag starts with +5.0 m/s: $−30 = 5t − 5t²$, so $t² − t − 6 = 0$ and $t = 3.0$ s.`],
      [R`2.4 s`, R`This treats the bag as dropped from rest. At release it is still moving up with the balloon.`],
      [R`2.0 s`, R`This gives the bag a downward starting velocity. The balloon was rising.`],
      [R`6.0 s`, R`This is 30 ÷ 5.0, as if the bag moved at a constant speed.`]] },
    { id: "m6", unit: 1, topic: "1-5", q: R`A ball is thrown horizontally from a cliff and lands a distance $d$ from the base. It is then thrown at the same speed from a cliff twice as high. About how far from the base does it land?`, o: [
      [R`$1.4d$`, R`Time depends on the square root of the height, and √2 ≈ 1.4.`],
      [R`$2d$`, R`This says the time doubles. It takes 4 times the height to double the fall time.`],
      [R`$4d$`, R`This squares the height where it should take the square root.`],
      [R`$d$`, R`The higher cliff gives more time in the air, so the ball goes farther.`]] },
    { id: "m7", unit: 1, topic: "1-3", q: R`The graph shows the positions of two runners. Which statement is true at t = 3 s?`,
      fig: () => {
        const p = plot({ x: 54, y: 34, w: 250, h: 160, xr: [0, 6], yr: [0, 10], xt: [0, 1, 2, 3, 4, 5, 6], yt: [2, 4, 6, 8, 10], yl: "x (m)", xl: "t (s)" });
        return svg(350, 240, p.s + line(p.X(0), p.Y(2), p.X(6), p.Y(8), "thick") + line(p.X(0), p.Y(8), p.X(6), p.Y(2), "thick2") + txt(p.X(6) + 8, p.Y(8) + 5, "P", { a: "start", b: true }) + txt(p.X(6) + 8, p.Y(2) + 5, "Q", { a: "start", b: true }), "Runner P goes from 2 meters to 8 meters in 6 seconds. Runner Q goes from 8 meters to 2 meters in 6 seconds. The lines cross at 3 seconds.");
      }, o: [
      [R`They have the same position and opposite velocities`, R`The lines cross, so the positions match. The slopes are +1 m/s and −1 m/s.`],
      [R`They have the same velocity`, R`Crossing lines on a position graph mean equal positions. Velocity is the slope, and the slopes are opposite.`],
      [R`They are both stopped`, R`Neither line is flat, so both are moving.`],
      [R`They have the same position and the same velocity`, R`The position part is right, but one slope is positive and the other is negative.`]] },
    { id: "m8", unit: 1, topic: "1-5", q: R`A ball is thrown horizontally at 30 m/s from the top of an 80 m cliff. What is its speed just before it lands?`, o: [
      [R`50 m/s`, R`$t = 4.0$ s, so $v_y = 40$ m/s. Then √(30² + 40²) = 50 m/s.`],
      [R`70 m/s`, R`This adds 30 and 40 directly. Perpendicular components need the Pythagorean theorem.`],
      [R`40 m/s`, R`This is only the vertical part of the velocity.`],
      [R`30 m/s`, R`This is only the horizontal part, which never changed.`]] },

    /* ---------- Unit 2 ---------- */
    { id: "m9", unit: 2, topic: "2-7", q: R`A block slides down a 30° ramp at constant velocity. What is the coefficient of kinetic friction?`, o: [
      [R`0.58`, R`Constant velocity means $mg \sinθ = μ_kmg \cosθ$, so $μ_k = \tan30° = 0.58$.`],
      [R`0.50`, R`This is sin 30°. It forgets that the normal force is $mg \cosθ$, not $mg$.`],
      [R`0.87`, R`This is cos 30°, which gives the normal force, not the friction coefficient.`],
      [R`1.7`, R`This is the fraction upside down: cos ÷ sin.`]] },
    { id: "m10", unit: 2, topic: "2-7", q: R`You hold a 4.0 kg block against a vertical wall by pushing horizontally with 100 N. The coefficient of static friction is 0.50, and the block does not move. How large is the friction force?`, o: [
      [R`40 N`, R`Friction must balance the 40 N weight. The limit is 0.50 × 100 N = 50 N, so the block can stay.`],
      [R`50 N`, R`This is the maximum possible friction. If friction were really 50 N, the block would accelerate up the wall.`],
      [R`100 N`, R`This is the normal force from the wall, which balances your push.`],
      [R`20 N`, R`This uses the weight as the normal force. Here the normal force is horizontal and equals your push.`]] },
    { id: "m11", unit: 2, topic: "2-7", q: R`A box rests on the flat bed of a truck. The coefficient of static friction is 0.30. What is the greatest acceleration the truck can have without the box sliding?`, o: [
      [R`3.0 m/s²`, R`Static friction is what accelerates the box: $μ_smg = ma$, so $a = μ_sg = 3.0$ m/s².`],
      [R`33 m/s²`, R`This divides $g$ by $μ_s$. Less grip must mean less acceleration, so multiply.`],
      [R`0.30 m/s²`, R`This is only the coefficient, which has no units. It still has to be multiplied by $g$.`],
      [R`It depends on the mass of the box`, R`The mass is on both sides of $μ_smg = ma$, so it cancels.`]] },
    { id: "m12", unit: 2, topic: "2-5", q: R`Masses of 4.0 kg and 6.0 kg hang from opposite ends of a rope over an ideal pulley. What is the size of their acceleration?`, o: [
      [R`2.0 m/s²`, R`(60 N − 40 N) ÷ (4.0 kg + 6.0 kg) = 20 N ÷ 10 kg.`],
      [R`10 m/s²`, R`This is free fall. The other mass holds the 6.0 kg mass back.`],
      [R`3.3 m/s²`, R`This divides the 20 N difference by 6.0 kg alone. Both masses move.`],
      [R`5.0 m/s²`, R`This divides the 20 N difference by 4.0 kg alone. Both masses move.`]] },
    { id: "m13", unit: 2, topic: "2-9", q: R`A coaster car goes around the inside of a vertical loop of radius 10 m. What is the slowest speed it can have at the top without losing contact with the track?`, o: [
      [R`10 m/s`, R`$v² = gr = (10)(10) = 100$ m²/s², and √100 = 10 m/s.`],
      [R`100 m/s`, R`This is $v²$. The square root was forgotten.`],
      [R`14 m/s`, R`This is $\sqrt{2gr}$, the speed from falling a distance $r$. The top of the loop needs $\sqrt{gr}$.`],
      [R`0 m/s`, R`With no speed at the top, the car would fall straight down.`]] },
    { id: "m14", unit: 2, topic: "2-9", q: R`A ball on a string swings in a vertical circle, moving faster at the bottom than at the top. Where is the string most likely to break?`, o: [
      [R`At the bottom`, R`There the string must balance the weight and also turn the ball, and the speed is greatest.`],
      [R`At the top`, R`Gravity helps turn the ball there, so the tension is smallest.`],
      [R`Halfway up, where the string is horizontal`, R`Gravity has no part along the string there, so the tension is between the other two values.`],
      [R`It is equally likely everywhere`, R`The tension changes all the way around the circle.`]] },
    { id: "m15", unit: 2, topic: "2-6", q: R`A planet has 4 times Earth's mass and 2 times Earth's radius. What is the gravitational field strength at its surface, compared with Earth's $g$?`, o: [
      [R`$g$`, R`4 ÷ 2² = 4 ÷ 4 = 1.`],
      [R`$2g$`, R`This divides by 2 and forgets to square the radius.`],
      [R`$4g$`, R`This uses only the mass. The surface is also farther from the center.`],
      [R`$g/4$`, R`This uses only the radius. The planet also has more mass.`]] },
    { id: "m16", unit: 2, topic: "2-3", q: R`A spring scale lies flat between two pulleys. A 5.0 kg block hangs from each side, as shown, and everything is at rest. What does the scale read?`,
      fig: () => {
        let s = line(60, 60, 380, 60, "ln") + rect(180, 46, 80, 28, "obj") + txt(220, 65, "scale", { b: true }) + circ(60, 74, 14, "obj") + circ(380, 74, 14, "obj") + line(46, 74, 46, 124, "ln") + line(394, 74, 394, 124, "ln");
        s += rect(24, 124, 44, 36, "obj") + txt(46, 147, "5.0 kg", { s: 12 }) + rect(372, 124, 44, 36, "obj") + txt(394, 147, "5.0 kg", { s: 12 }) + ground(78, 362, 92);
        return svg(440, 172, s, "A spring scale in the middle of a horizontal rope. The rope passes over a pulley at each end, and a 5 kilogram block hangs from each side.");
      }, o: [
      [R`50 N`, R`The scale reads the tension. Each block hangs at rest, so the tension is $mg = 50$ N.`],
      [R`100 N`, R`This adds the two sides. The second block does the same job a wall would do: it holds the other end.`],
      [R`0 N`, R`The net force on the scale is zero, but it is still being stretched by 50 N at each end.`],
      [R`25 N`, R`This shares one weight between the two sides. Each side has its own 50 N block.`]] },
    { id: "m17", unit: 2, topic: "2-9", q: R`A moon orbits a planet with period $T$. A second moon orbits the same planet at 4 times the orbital radius. What is its period?`, o: [
      [R`$8T$`, R`$T² ∝ r³$, so the period grows by √(4³) = √64 = 8.`],
      [R`$4T$`, R`This assumes that the period is directly proportional to the radius.`],
      [R`$2T$`, R`This takes the square root of 4 and forgets the cube.`],
      [R`$16T$`, R`This squares 4. The power on $r$ is 3/2, not 2.`]] },
    { id: "m18", unit: 2, topic: "2-5", q: R`A 5.0 kg fish hangs from a spring scale in an elevator. The scale reads 40 N. What could the elevator be doing?`, o: [
      [R`Moving up and slowing down`, R`40 N is less than the 50 N weight, so the acceleration points down. Slowing while going up fits.`],
      [R`Moving up and speeding up`, R`That is an upward acceleration, so the scale would read more than 50 N.`],
      [R`Moving down at constant speed`, R`With no acceleration the scale would read exactly 50 N.`],
      [R`Standing still`, R`With no acceleration the scale would read exactly 50 N.`]] },
    { id: "m19", unit: 2, topic: "2-9", q: R`A car goes around a banked curve more slowly than the speed that needs no friction. Which way does static friction act on the car?`, o: [
      [R`Up the bank, away from the center`, R`Too slow means the car tends to slide down the bank. Friction points against that.`],
      [R`Down the bank, toward the center`, R`That happens when the car is too fast and tends to slide up the bank.`],
      [R`Forward, in the direction of motion`, R`The question is about sliding across the slope, not along the road.`],
      [R`There is no friction on a banked curve`, R`Friction is zero only at the one special speed. This car is slower.`]] },

    /* ---------- Unit 3 ---------- */
    { id: "m20", unit: 3, topic: "3-4", q: R`A ball dropped from rest at height $h$ lands with speed $v$. From what height must it be dropped to land with speed $2v$?`, o: [
      [R`$4h$`, R`$v² = 2gh$. Doubling $v$ makes $v²$ 4 times as large, so $h$ must be 4 times as large.`],
      [R`$2h$`, R`This would give a speed of only $1.4v$.`],
      [R`$1.4h$`, R`This takes a square root in the wrong direction. The height depends on $v²$.`],
      [R`$8h$`, R`The power is 2, not 3.`]] },
    { id: "m21", unit: 3, topic: "3-4", q: R`A spring squeezed by $Δx$ launches a ball straight up to a height $h$, measured from the point of release. If the spring is squeezed by $2Δx$, how high does the ball go, measured from its new point of release?`, o: [
      [R`$4h$`, R`$½k(Δx)² = mgh$. Twice the squeeze stores 4 times the energy.`],
      [R`$2h$`, R`This forgets that $Δx$ is squared in the spring energy.`],
      [R`$h$`, R`More stored energy must take the ball higher.`],
      [R`$1.4h$`, R`This takes a square root where a square is needed.`]] },
    { id: "m22", unit: 3, topic: "3-4", q: R`A 2.0 kg block moving at 6.0 m/s slides across a rough patch 3.0 m long, with μk = 0.40. How fast is it moving when it leaves the patch?`, o: [
      [R`3.5 m/s`, R`It starts with 36 J and loses (0.40)(20 N)(3.0 m) = 24 J. With 12 J left, $v = \sqrt{2(12)/2.0} = 3.5$ m/s.`],
      [R`12 m/s`, R`This is $v²$. Also, the block cannot leave faster than it came in.`],
      [R`4.9 m/s`, R`This uses the 24 J that became heat, not the 12 J that is left.`],
      [R`2.4 m/s`, R`This is √(12 ÷ 2.0). The 2 in $v² = 2K/m$ was forgotten.`]] },
    { id: "m23", unit: 3, topic: "3-2", q: R`The graph shows the force on a cart as it moves. How much work does the force do from x = 0 to x = 4 m?`,
      fig: () => {
        const p = plot({ x: 54, y: 34, w: 230, h: 140, xr: [0, 5], yr: [0, 12], xt: [0, 1, 2, 3, 4, 5], yt: [5, 10], yl: "F (N)", xl: "x (m)" });
        return svg(330, 218, p.s + poly([[p.X(0), p.Y(0)], [p.X(2), p.Y(10)], [p.X(4), p.Y(0)]], "thick"), "The force rises in a straight line from zero at 0 meters to 10 newtons at 2 meters, then falls in a straight line to zero at 4 meters.");
      }, o: [
      [R`20 J`, R`The area of the triangle is ½(4 m)(10 N) = 20 J.`],
      [R`40 J`, R`This is 10 N × 4 m, as if the force stayed at 10 N the whole way.`],
      [R`2.5 J`, R`This divides 10 by 4. Work is an area, so multiply.`],
      [R`10 J`, R`This is only half of the triangle, from 0 to 2 m.`]] },
    { id: "m24", unit: 3, topic: "3-5", q: R`A motor delivers 500 W of useful power to lift a 100 N crate at constant speed. What is the speed?`, o: [
      [R`5.0 m/s`, R`$P = Fv$, so $v$ = 500 W ÷ 100 N = 5.0 m/s.`],
      [R`0.20 m/s`, R`This turns the division upside down.`],
      [R`50 m/s`, R`This divides by the mass, 10 kg, where it should divide by the weight, 100 N.`],
      [R`50,000 m/s`, R`This multiplies the power by the force. The answer is impossibly large, which is a good warning sign.`]] },
    { id: "m25", unit: 3, topic: "3-4", q: R`A frictionless coaster starts from rest at height $h$ and has speed $v$ at the bottom. What is its speed when it is at height $h/2$?`, o: [
      [R`$0.71v$`, R`Half the energy is kinetic there, and speed goes with the square root: √½ = 0.71.`],
      [R`$0.50v$`, R`Half the energy does not mean half the speed.`],
      [R`$0.25v$`, R`This squares ½ where it should take the square root.`],
      [R`$v$`, R`At $h/2$ half of the energy is still potential energy, so the coaster is slower than at the bottom.`]] },
    { id: "m26", unit: 3, topic: "3-4", q: R`A ball of mass $m$ on a string of length $L$ is released from rest with the string horizontal. What is the tension at the lowest point?`, o: [
      [R`$3mg$`, R`Energy gives $v² = 2gL$. Then $F_T − mg = m(2gL)/L = 2mg$, so $F_T = 3mg$.`],
      [R`$2mg$`, R`This is $mv²/L$, the net force. The string must also hold up the weight.`],
      [R`$mg$`, R`This would be right if the ball hung at rest. It is moving in a circle, so the forces cannot balance.`],
      [R`It depends on $L$`, R`A longer string gives more speed but a wider circle. $L$ cancels.`]] },
    { id: "m27", unit: 3, topic: "3-4", q: R`The bar charts show the energy of a sled–Earth system at two moments on a hill. What best explains the difference between the totals?`,
      fig: () => bars([{ name: "start", K: 2, U: 6 }, { name: "later", K: 5, U: 1 }], { max: 8, noHeat: true, title: "Start: K is 2 blocks and U is 6 blocks. Later: K is 5 blocks and U is 1 block." }), o: [
      [R`Friction turned 2 units of mechanical energy into heat`, R`The total went from 8 to 6 units. Friction takes mechanical energy out of $K + U$.`],
      [R`Gravity took 2 units out of the system`, R`Gravity's work is already counted as the change in $U$.`],
      [R`2 units of energy were destroyed`, R`Energy is never destroyed. It is now thermal energy in the snow and the sled.`],
      [R`The reference level for height was changed`, R`A bar chart uses one reference level for every moment.`]] }
  ];

  /* ---------- free response ---------- */
  function frq1Scene() {
    let s = path("M 40 40 C 70 120, 120 150, 190 150 L 430 150", "thick") + line(430, 150, 430, 246, "ln") + ground(430, 640, 246) + line(24, 246, 430, 246, "ln");
    s += rect(30, 22, 28, 20, "obj ink2") + txt(70, 36, "start, at rest", { a: "start" });
    s += line(250, 156, 370, 156, "rough") + txt(310, 180, "rough section, length d", {});
    s += line(16, 42, 16, 150, "ln") + txt(24, 100, "H", { b: true, a: "start" }) + line(10, 42, 22, 42, "ln") + line(10, 150, 22, 150, "ln");
    s += line(414, 154, 414, 246, "ln") + txt(404, 206, "h", { b: true, a: "end" });
    const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([430 + 130 * u, 150 + 96 * u * u]); }
    s += poly(pts, "dash") + line(430, 262, 560, 262, "ln") + line(430, 256, 430, 268, "ln") + line(560, 256, 560, 268, "ln") + txt(495, 280, "x", { b: true });
    return svg(650, 290, s, "A block starts at rest at height H on a smooth curved ramp, slides onto a table with a rough section of length d, and leaves the table edge at height h above the floor, landing a horizontal distance x away.");
  }
  function frq2Scene() {
    let s = ground(20, 420, 120) + line(30, 60, 30, 120, "thick") + spring(30, 104, 150, 104, 10, 10) + rect(150, 88, 40, 32, "obj") + line(150, 50, 150, 132, "dash") + line(250, 50, 250, 132, "dash");
    s += txt(150, 44, "x = −x_0", { b: true }) + txt(250, 44, "x = 0", { b: true }) + txt(262, 66, "spring's natural length", { a: "start", s: 13 });
    s += path("M 420 120 L 600 40", "thick") + txt(520, 116, "smooth ramp", { s: 13 });
    return svg(620, 146, s, "A block is held against a spring that is squeezed from its natural length at x equals 0 to x equals minus x zero. To the right, the level track leads to a smooth ramp.");
  }
  function frq3Plot(withAnswer) {
    const p = plot({ x: 70, y: 36, w: 400, h: 230, xr: [0, 1.6], yr: [0, 10], xt: [0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.6], yt: [2, 4, 6, 8, 10], xl: "stopping distance d (m)", yl: "v₀² (m²/s²)" });
    let s = p.s;
    if (withAnswer) {
      s += line(p.X(0), p.Y(0), p.X(1.6), p.Y(9.6), "thick2");
      [[0.17, 1], [0.37, 2.25], [0.68, 4], [1.03, 6.25], [1.51, 9]].forEach(q => { s += circ(p.X(q[0]), p.Y(q[1]), 5, "dot"); });
      [[0.25, 1.5], [1.25, 7.5]].forEach((q, i) => { s += path(`M ${p.X(q[0]) - 6} ${p.Y(q[1]) - 6} l 12 12 m 0 -12 l -12 12`, "c-o ln cur"); });
      s += txt(p.X(0.25) + 12, p.Y(1.5) + 16, "(0.25, 1.5)", { a: "start", s: 13 }) + txt(p.X(1.25) - 14, p.Y(7.5) - 6, "(1.25, 7.5)", { a: "end", s: 13 });
    }
    return svg(510, 312, s, "Graph of launch speed squared against stopping distance. Five points lie close to a straight line through the origin with a slope of 6.0 meters per second squared.");
  }
  function frq4Scene() {
    let s = circ(170, 130, 26, "obj") + txt(170, 135, "planet", { s: 12 }) + circ(170, 130, 55, "ring") + circ(170, 130, 110, "ring") + circ(225, 130, 7, "obj ink") + circ(170, 20, 10, "obj ink");
    s += line(170, 130, 225, 130, "dash") + txt(236, 126, "X", { b: true, a: "start" }) + txt(186, 18, "Y", { b: true, a: "start" });
    s += txt(330, 90, "X: mass m, orbital radius r", { a: "start" }) + txt(330, 118, "Y: mass 2m, orbital radius 2r", { a: "start" }) + txt(330, 146, "Planet: mass M", { a: "start" });
    return svg(560, 250, s, "Satellite X, mass m, orbits a planet at radius r. Satellite Y, mass 2 m, orbits the same planet at radius 2 r.");
  }

  window.FRQS = [
    {
      id: "frq-1", type: "Mathematical Routines", pts: 10, time: "20 to 25 minutes", title: "Ramp, rough patch, then a fall", topics: ["3-4", "2-7", "1-5"],
      about: R`On the real exam this is question 1. You derive an equation with symbols, calculate a number, and defend a claim.`,
      intro: R`A block of mass $m = 0.50~kg$ is released from rest at a height $H = 1.25~m$ above a level table. It slides down a frictionless curved ramp, then crosses a rough section of the table of length $d = 2.0~m$, where the coefficient of kinetic friction is $μ_k = 0.40$. The rest of the table is frictionless. The block then slides off the edge of the table, which is $h = 0.80~m$ above the floor, and lands a horizontal distance $x$ from the edge. Use $g = 10~m/s²$.`,
      scene: frq1Scene,
      parts: [
        { l: "(a) i.", pts: 2, q: R`Draw a free body diagram for the block while it slides to the right across the rough section. Start each arrow on the dot.` },
        { l: "(a) ii.", pts: 3, q: R`Starting with conservation of energy, derive an expression for the speed $v$ of the block as it leaves the rough section. Use only $H$, $d$, $μ_k$ and physical constants.` },
        { l: "(b)", pts: 3, q: R`Calculate the distance $x$.` },
        { l: "(c)", pts: 2, q: R`The block is replaced with one of mass $2m$, made of the same material and released from the same height. A student says, "It lands farther away, because it starts with more energy." Is the student's claim correct? Justify your answer.` }
      ],
      sol: [
        { l: "(a) i.", fig: () => fbd("the block on the rough section", [["F_g = 5.0 N", -90, 5, "f-w"], ["F_N = 5.0 N", 90, 5, "f-n"], ["F_f = 2.0 N", 180, 2, "f-f"]]),
          steps: [["What to draw", R`Two objects act on the block, and they make three forces: Earth (weight, down) and the table (normal force, up, and friction, left, against the motion). The weight and the normal force have equal lengths. [o:There is no forward force.] The block moves right because it was already moving right.`]],
          rubric: [R`Weight down and normal force up, equal in length and labeled`, R`Friction to the left, labeled, and no extra forces`] },
        { l: "(a) ii.", steps: [
          ["Write energy conservation from the release point to the end of the rough section", R`Take the table as $y = 0$. The block starts with only potential energy. Friction turns some of it into heat.`, R`$\p{mgH = \frac{1}{2}mv^2 + F_fd}$`],
          ["Replace the friction force", R`The table is level, so $F_N = mg$.`, R`$\p{F_f = μ_kF_N = μ_kmg}$`, R`$mgH = \frac{1}{2}mv^2 + μ_kmgd$`],
          ["Cancel the mass and solve", R`Every term has an $m$, so divide it out. Then multiply by 2.`, R`$v^2 = 2gH − 2μ_kgd$`, R`Take the square root.`, R`$\r{v} = \sqrt{2g(H − μ_kd)}$`]],
          ans: R`$v = \sqrt{2g(H − μ_kd)}$`,
          rubric: [R`Starts with a correct energy conservation statement`, R`Includes the energy lost to friction as $μ_kmgd$`, R`Gets a correct final expression with only the allowed symbols`] },
        { l: "(b)", steps: [
          ["Speed at the edge of the table", R`The table after the rough section has no friction, so the speed stays the same up to the edge. Use the expression from (a) ii.`, R`$\p{v = \sqrt{2g(H − μ_kd)}}$`, R`$v = \sqrt{2(\b{10~m/s²})[\b{1.25~m} − (\b{0.40})(\b{2.0~m})]}$`, R`$v = \sqrt{2(10~m/s²)(0.45~m)} = \sqrt{9.0~m²/s²} = 3.0~m/s$`],
          ["Time to fall", R`It leaves the table horizontally, so $v_{0y} = 0~m/s$. Take down as positive.`, R`$\p{h = v_{0y}t + \frac{1}{2}gt^2}$`, R`$\b{0.80~m} = 0~m + \frac{1}{2}(\b{10~m/s²})t^2$`, R`$t^2 = \frac{0.80~m}{5~m/s²} = 0.16~s²$`, R`$t = \sqrt{0.16~s²} = 0.40~s$`],
          ["Horizontal distance", R`$\p{x = vt}$`, R`$\r{x} = (3.0~m/s)(0.40~s) = 1.2~m$`]],
          ans: R`$x = 1.2~m$`,
          rubric: [R`Finds the speed at the edge, 3.0 m/s (or uses a wrong (a) ii expression correctly)`, R`Finds the fall time from the vertical motion, 0.40 s`, R`Multiplies speed by time and gives an answer with units, 1.2 m`] },
        { l: "(c)", steps: [
          ["Claim", R`The student is not correct. The heavier block lands at the same distance $x$.`],
          ["Evidence and reasoning", R`It is true that a block of mass $2m$ starts with twice the potential energy. But it also loses twice as much energy to friction, because friction is proportional to the normal force. And it needs twice the energy to reach the same speed. In the expression from (a) ii the mass cancels, so the speed at the edge is the same. The fall time depends only on $h$ and $g$, so it is the same too. The same speed for the same time gives the same distance.`]],
          ans: R`Not correct. The distance is still $x = 1.2~m$`,
          rubric: [R`Says that the claim is incorrect, or that the distance is the same`, R`Explains that the speed at the edge does not depend on mass (and neither does the fall time)`] }
      ],
      why: R`The problem links three units. Energy handles the ramp and the rough patch, because the path is curved and we do not need the time. Kinematics handles the fall, because there we do need the time.`
    },
    {
      id: "frq-2", type: "Translation Between Representations", pts: 12, time: "25 to 30 minutes", title: "One launch, three ways to show it", topics: ["3-3", "3-4"],
      about: R`On the real exam this is question 2. You show the same situation as a diagram, an equation and a graph, and then use one of them to check a claim.`,
      intro: R`A block of mass $m$ rests on a level, frictionless track, held against an ideal spring with spring constant $k$. The spring is squeezed so that the block is at $x = −x_0$. The block is released from rest. It leaves the spring at $x = 0$, coasts along the level track, and later slides up a smooth ramp to a greatest height $h$ above the track. The system is the block, the spring and Earth.`,
      scene: frq2Scene,
      parts: [
        { l: "(a)", pts: 4, q: R`The system's total energy is worth 8 blocks. Draw energy bar charts showing the kinetic energy $K$ and the spring potential energy $U_s$ when the block is at $x = −x_0$, at $x = −½x_0$, and at $x = 0$.` },
        { l: "(b)", pts: 3, q: R`Starting with conservation of energy, derive an expression for the kinetic energy $K$ of the block at position $x$ while it touches the spring. Use $k$, $x_0$ and $x$.` },
        { l: "(c)", pts: 3, q: R`Sketch a graph of $K$ as a function of $x$ from $x = −x_0$ to $x = +x_0$. The track is level over this whole range.` },
        { l: "(d)", pts: 2, q: R`The spring is now squeezed twice as far, to $−2x_0$. A student says that the block will rise to a greatest height of $2h$. Use your equation from part (b) to explain whether the student is correct.` }
      ],
      sol: [
        { l: "(a)", fig: () => bars([{ name: "x = −x_0", K: 0, U: 8 }, { name: "x = −½x_0", K: 6, U: 2 }, { name: "x = 0", K: 8, U: 0 }], { max: 8, noHeat: true, uName: "U_s", title: "At minus x zero: K is 0 and U is 8. At minus half x zero: K is 6 and U is 2. At zero: K is 8 and U is 0." }),
          steps: [
            ["At −x₀", R`The block is at rest, so $K = 0$ and all 8 blocks are $U_s$.`],
            ["At −½x₀", R`$\p{U_s = \frac{1}{2}k(Δx)^2}$`, R`Half the squeeze stores $(½)² = ¼$ of the energy, so $U_s$ is ¼ of 8 blocks = 2 blocks. The other 6 blocks are $K$. [o:Half the squeeze does not mean half the energy.]`],
            ["At 0", R`The spring is at its natural length, so $U_s = 0$ and all 8 blocks are $K$.`]],
          rubric: [R`At $−x_0$: 8 blocks of $U_s$ and no $K$`, R`At 0: 8 blocks of $K$ and no $U_s$`, R`At $−½x_0$: 2 blocks of $U_s$ (one fourth of the starting amount)`, R`Every chart adds up to 8 blocks`] },
        { l: "(b)", steps: [
          ["Set the energy at release equal to the energy at x", R`$\p{K_1 + U_1 = K_2 + U_2}$`, R`At release the block is at rest, so $K_1 = 0$.`, R`$0 + \frac{1}{2}kx_0^2 = K + \frac{1}{2}kx^2$`],
          ["Solve for K", R`Subtract $½kx²$ from both sides.`, R`$\r{K} = \frac{1}{2}kx_0^2 − \frac{1}{2}kx^2$`, R`$\r{K} = \frac{1}{2}k(x_0^2 − x^2)$`],
          ["Check with part (a)", R`At $x = −½x_0$ this gives $K = ½kx_0²(1 − ¼) = ¾$ of the total, which is 6 of the 8 blocks. It matches.`]],
          ans: R`$K = \frac{1}{2}k(x_0^2 − x^2)$`,
          rubric: [R`Writes a correct energy conservation statement`, R`Uses $½k(Δx)²$ for the spring at both positions`, R`Gets a correct final expression in $k$, $x_0$ and $x$`] },
        { l: "(c)", fig: () => {
            const p = plot({ x: 60, y: 40, w: 360, h: 170, xr: [-1, 1], yr: [0, 1.25] });
            const pts = []; for (let x = -1; x <= 0.001; x += 0.04) pts.push([p.X(x), p.Y(1 - x * x)]);
            let s = p.s.replace(/<line [^>]*class="axis"\/>/, "") + line(p.X(0), 36, p.X(0), 210, "axis") + poly(pts, "thick") + line(p.X(0), p.Y(1), p.X(1), p.Y(1), "thick");
            s += txt(p.X(-1), 230, "−x_0", { c: "tick" }) + txt(p.X(0), 230, "0", { c: "tick" }) + txt(p.X(1), 230, "+x_0", { c: "tick" }) + txt(p.X(1) + 18, 214, "x", { c: "lab" }) + txt(p.X(0) - 8, 32, "K", { c: "lab", a: "end" });
            s += txt(p.X(0.04), p.Y(1) + 20, "flat: no force, K is constant", { a: "start" }) + txt(p.X(-0.68) + 26, p.Y(0.36), "½k(x_0² − x²)", { a: "start" });
            return svg(470, 246, s, "K starts at zero at minus x zero, rises steeply and curves over to its greatest value at x equals 0, then stays constant.");
          }, steps: [
          ["From −x₀ to 0", R`The graph starts at zero and follows $K = ½k(x_0² − x²)$, an upside-down parabola. It is steepest at the start, where the spring pushes hardest, and it levels off at $x = 0$, where the spring stops pushing. The slope of a $K$–$x$ graph is the net force.`],
          ["From 0 to +x₀", R`No horizontal force acts, so $K$ stays at its greatest value. The graph is a flat line.`]],
          rubric: [R`Starts at zero at $−x_0$ and rises to its greatest value at $x = 0$`, R`Curves so that it gets less steep and is level at $x = 0$`, R`Is a horizontal line from 0 to $+x_0$, joined to the curve`] },
        { l: "(d)", steps: [
          ["Claim", R`The student is not correct. The block rises to $4h$.`],
          ["Use the equation", R`At $x = 0$ the equation from (b) gives $K = ½kx_0²$. On the ramp all of it becomes gravitational potential energy.`, R`$\p{mgh = \frac{1}{2}kx_0^2}$, so $\p{h = \frac{kx_0^2}{2mg}}$`, R`The height depends on $x_0$ squared. Replace $x_0$ with $2x_0$:`, R`$h_{new} = \frac{k(2x_0)^2}{2mg} = 4 × \frac{kx_0^2}{2mg} = 4h$`]],
          ans: R`Not correct. The new greatest height is $4h$`,
          rubric: [R`Says that the claim is incorrect, or that the new height is $4h$`, R`Uses the $x_0²$ in the equation from (b) to justify it`] }
      ],
      why: R`The bar chart, the equation and the graph all say the same thing: $U_s$ depends on position squared. If two of your representations disagree, one of them has a mistake, and that is a free check on exam day.`
    },
    {
      id: "frq-3", type: "Experimental Design and Analysis", pts: 10, time: "25 to 30 minutes", title: "Measuring friction two ways", topics: ["2-7", "3-2"],
      about: R`On the real exam this is question 3. You design an experiment, then graph someone else's data and use the slope.`,
      intro: R`Students are studying friction. In part (a) they want to find the coefficient of static friction $μ_s$ between a wooden block and a level tabletop. They have the block, a set of known masses that can be placed on top of it, a balance, a string, and a force sensor. In parts (b) and (c) a different group studies the coefficient of kinetic friction $μ_k$ between a plastic block and a level floor. Use $g = 10~m/s²$.`,
      parts: [
        { l: "(a) i.", pts: 2, q: R`Describe a procedure for collecting the data needed to find $μ_s$. Say what you would measure, what you would change, and how you would reduce uncertainty.` },
        { l: "(a) ii.", pts: 2, q: R`Describe how the data could be graphed and how the graph would be used to find $μ_s$.` },
        { l: "(b) i.", pts: 1, q: R`The other group launches the plastic block across the floor at different starting speeds $v_0$, and measures the distance $d$ it slides before it stops. Their data are in the table. Which quantities should be graphed to give a straight line whose slope can be used to find $μ_k$?` },
        { l: "(b) ii.", pts: 3, q: R`Plot the data. Label the axes with quantities and units, use a sensible scale, and draw a best-fit line.` },
        { l: "(c)", pts: 2, q: R`Use your line to calculate $μ_k$.` }
      ],
      table: { head: [R`$v_0$ (m/s)`, R`$d$ (m)`], rows: [["1.00", "0.17"], ["1.50", "0.37"], ["2.00", "0.68"], ["2.50", "1.03"], ["3.00", "1.51"]] },
      sol: [
        { l: "(a) i.", steps: [
          ["A procedure that works", R`1. Use the balance to measure the mass of the block. Tie the string to the block and to the force sensor.`, R`2. Hold the string level and pull slowly, a little harder each moment, until the block just starts to slide. Record the largest reading of the force sensor.`, R`3. Do this at least 3 times with the same mass and average the results, to reduce uncertainty.`, R`4. Add a known mass on top of the block and repeat. Use at least 5 different total masses, and keep the same surfaces.`],
          ["Why the largest reading?", R`Just before it slips, the block is still at rest with $a = 0$, so the pull equals the maximum static friction. [o:This is the idea from your mistake list, used as a measuring tool.]`]],
          rubric: [R`Measures the pull at the moment of slipping and the total mass, with a method that would work`, R`Changes one quantity over several values and repeats trials (or another valid way to reduce uncertainty)`] },
        { l: "(a) ii.", steps: [
          ["Match the physics to a straight line", R`$\p{F_{fs,max} = μ_sF_N}$`, R`The table is level and the string is level, so $F_N = mg$, where $m$ is the total mass of the block and the masses on it. Compare with $y = (\t{slope})x$.`, R`Graph the largest pull (vertical axis, N) against the normal force $mg$ (horizontal axis, N). Draw a best-fit line. The slope is $μ_s$.`]],
          ans: R`Graph $F_{pull,max}$ against $F_N$. The slope is $μ_s$`,
          rubric: [R`Names two quantities that give a straight line, such as largest pull and normal force`, R`Says correctly how the slope gives $μ_s$`] },
        { l: "(b) i.", steps: [
          ["Find the relationship", R`Friction does negative work until the block stops.`, R`$\p{W_{net} = ΔK}$`, R`$−μ_kmgd = 0 − \frac{1}{2}mv_0^2$. [o:The mass cancels.]`, R`$\p{v_0^2 = (2μ_kg)d}$`, R`This has the form $y = (\t{slope})x$, with $y = v_0²$ and $x = d$.`]],
          ans: R`Graph $v_0²$ (vertical) against $d$ (horizontal). The slope is $2μ_kg$`,
          rubric: [R`Chooses $v_0²$ and $d$ (or another pair that gives a straight line)`] },
        { l: "(b) ii.", fig: () => frq3Plot(true),
          table: { head: [R`$d$ (m)`, R`$v_0²$ (m²/s²)`], rows: [["0.17", "1.00"], ["0.37", "2.25"], ["0.68", "4.00"], ["1.03", "6.25"], ["1.51", "9.00"]] },
          steps: [["What earns the points", R`Square each speed first. Label both axes with a quantity and a unit. Choose a scale so that the points fill more than half of each axis. Draw one straight line with about as many points above it as below it. Do not connect the dots.`]],
          rubric: [R`Labels the axes with units and uses an even scale that fills the grid`, R`Plots all the points correctly`, R`Draws a straight best-fit line that follows the points`] },
        { l: "(c)", steps: [
          ["Find the slope from two points on the line", R`[o:Use points on the line, not data points.] They are marked with orange crosses on the graph.`, R`$\p{\t{slope} = \frac{Δ(v_0^2)}{Δd}}$`, R`$\t{slope} = \frac{7.5~m²/s² − 1.5~m²/s²}{1.25~m − 0.25~m} = \frac{6.0~m²/s²}{1.00~m} = 6.0~m/s²$`],
          ["Turn the slope into the coefficient", R`$\p{\t{slope} = 2μ_kg}$, so $\p{μ_k = \frac{\t{slope}}{2g}}$`, R`$\r{μ_k} = \frac{6.0~m/s²}{2(\b{10~m/s²})} = 0.30$`, R`The units cancel, as they should for a coefficient of friction.`]],
          ans: R`$μ_k = 0.30$`,
          rubric: [R`Calculates the slope from two points on the best-fit line, with units`, R`Uses the slope correctly to find $μ_k$, close to 0.30`] }
      ],
      why: R`A straight line is easy to judge by eye, so we choose axes that turn the physics equation into $y = (\t{slope})x$. The slope uses all the data at once, which makes it more reliable than calculating $μ_k$ from any single trial.`
    },
    {
      id: "frq-4", type: "Qualitative/Quantitative Translation", pts: 8, time: "15 to 20 minutes", title: "Two satellites", topics: ["2-9", "2-6"],
      about: R`On the real exam this is question 4. You explain in words first, then derive an equation, then check that the two agree.`,
      intro: R`Satellites X and Y move in circular orbits around the same planet, which has mass $M$. Satellite X has mass $m$ and orbital radius $r$. Satellite Y has mass $2m$ and orbital radius $2r$. The satellites do not affect each other.`,
      scene: frq4Scene,
      parts: [
        { l: "(a)", pts: 3, q: R`Is the speed of satellite Y greater than, less than, or equal to the speed of satellite X? Justify your answer in words, without deriving an equation.` },
        { l: "(b)", pts: 3, q: R`Derive an expression for the speed $v$ of a satellite in a circular orbit of radius $r$ around the planet. Start from a basic physics principle, and use $M$, $r$ and physical constants.` },
        { l: "(c)", pts: 2, q: R`Explain how your expression in part (b) does or does not support your answer in part (a). Refer to both the orbital radius and the mass of the satellite.` }
      ],
      sol: [
        { l: "(a)", steps: [
          ["Claim", R`Satellite Y is slower than satellite X.`],
          ["Reasoning", R`Gravity is the only force on each satellite, and it provides the acceleration toward the planet. Gravity weakens with the square of the distance, so at twice the radius Y's acceleration is one fourth of X's. A satellite with less acceleration bends its path more gently. Y's circle is only twice as wide, so it needs less speed to follow it with that small acceleration.`, R`Y's extra mass makes no difference. It doubles the pull of gravity, but it also doubles the force needed to turn the satellite.`]],
          ans: R`$v_Y$ is less than $v_X$`,
          rubric: [R`Says that Y is slower`, R`Says that gravity, and so the centripetal acceleration, is weaker at the larger radius`, R`Says that the satellite's mass does not matter, because force and inertia grow together`] },
        { l: "(b)", fig: () => fbd("either satellite", [["F_g (toward the planet)", -90, 10, "f-w"]], { cap: "Forces on either satellite. Gravity is the only one." }),
          steps: [
          ["Newton's second law toward the center", R`$\p{ΣF = \frac{mv^2}{r}}$`, R`Gravity is the only force.`, R`$\p{F_g = G\frac{Mm}{r^2}}$`],
          ["Set them equal and solve", R`$\frac{GMm}{r^2} = \frac{mv^2}{r}$`, R`The satellite's mass $m$ cancels. Multiply both sides by $r$.`, R`$v^2 = \frac{GM}{r}$`, R`Take the square root.`, R`$\r{v} = \sqrt{\frac{GM}{r}}$`]],
          ans: R`$v = \sqrt{\frac{GM}{r}}$`,
          rubric: [R`Sets the gravitational force equal to $mv²/r$`, R`Writes the gravitational force correctly, with $r²$`, R`Gets a correct final expression`] },
        { l: "(c)", steps: [
          ["Radius", R`In the expression $r$ is on the bottom of the fraction, so a larger orbital radius gives a smaller speed. That supports the claim that Y is slower.`, R`$\p{\frac{v_Y}{v_X} = \sqrt{\frac{r}{2r}}}$`, R`$\frac{v_Y}{v_X} = \sqrt{\frac{1}{2}} = 0.71$, with no units because it is a ratio`],
          ["Mass", R`The satellite's mass is not in the expression, so doubling Y's mass changes nothing. That supports the last part of the reasoning in (a).`]],
          ans: R`It supports part (a): $v_Y = 0.71v_X$, and the satellite's mass does not matter`,
          rubric: [R`Links the $r$ in the denominator to Y's lower speed`, R`Points out that the satellite's mass is not in the expression`] }
      ],
      why: R`Words and equations must tell the same story. Graders look for that link, so name the exact part of the equation (here, $r$ on the bottom and no $m$) that supports each part of your explanation.`
    }
  ];
})();

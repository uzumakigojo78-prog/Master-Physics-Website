/* types1.js: every problem type for topics 1.1 to 2.6.
   T(topic, name, how to spot it, plan, problem). A number as the problem means "use worked problem number n of that lesson".
   In given, find and step lines the text is math. A line that starts with # is ordinary words. */
(function () {
  "use strict";
  window.TYPES = [];
  const line = s => s[0] === "#" ? s.slice(1) : "$" + s + "$";
  window.addType = (t, name, spot, plan, p) => {
    const o = { t, id: "p-" + t + "-" + (TYPES.filter(x => x.t === t).length + 1), name, spot, plan };
    if (typeof p === "number") o.ref = p;
    else o.prob = { title: name, q: p.q, scene: p.scene, given: p.g.map(line), find: p.f.map(line), fbd: p.fbd, steps: p.s.map(s => [s[0]].concat(s.slice(1).map(line))), ans: p.a, why: p.w };
    TYPES.push(o);
  };
  const T = window.addType, { svg, plot, poly, area, fbd } = D;
  const G = R`g = \b{10~m/s²}`;

  /* ===== 1.1 ===== */
  T("1-1", "Add vectors along one line", R`Forces, velocities or displacements that all point left or right (or up or down).`, [R`Pick a positive direction.`, R`Give every vector a sign.`, R`Add them. The sign of the total is its direction.`], 0);
  T("1-1", "Find the change in a vector (a bounce)", R`Something reverses direction and you need $Δv$.`, [R`Pick a positive direction.`, R`Write both velocities with signs.`, R`Final minus initial. Subtracting a negative adds.`], {
    q: R`A ball hits a wall moving right at 8.0 m/s and bounces straight back at 6.0 m/s. It touches the wall for 0.050 s. Find (a) its change in velocity and (b) its average acceleration.`,
    g: [R`v_0 = \b{+8.0~m/s}`, R`v = \b{−6.0~m/s}\t{ (right is +)}`, R`Δt = \b{0.050~s}`], f: [R`#(a) the change in velocity $Δv$`, R`#(b) the average acceleration $a_{avg}$`],
    s: [["(a) Final minus initial", R`\p{Δv = v − v_0}`, R`\r{Δv} = (\b{−6.0~m/s}) − (\b{8.0~m/s}) = −14~m/s`], ["(b) Divide by the time", R`\p{a_{avg} = \frac{Δv}{Δt}}`, R`\r{a_{avg}} = \frac{−14~m/s}{\b{0.050~s}} = −280~m/s²`]],
    a: R`(a) $Δv = −14~m/s$, to the left. (b) $a_{avg} = −280~m/s²$, to the left`, w: R`The wall had to stop the ball first (8 m/s) and then send it back (6 m/s). The signs keep track of both. Without signs you would get 2 m/s, which is wrong.` });

  /* ===== 1.2 ===== */
  T("1-2", "Distance and displacement, speed and velocity", R`The object turns around, or the question uses both words.`, [R`Distance: add every piece, no signs.`, R`Displacement: end minus start.`, R`Divide each by the total time.`], {
    q: R`You walk 60 m east in 40 s, then 20 m west in 10 s. Find (a) your average speed and (b) your average velocity.`,
    g: [R`\b{60~m}\t{ east in }\b{40~s}`, R`\b{20~m}\t{ west in }\b{10~s}`], f: [R`#(a) the average speed`, R`#(b) the average velocity $v_{avg}$`],
    s: [["Add up the times", R`Δt = \b{40~s} + \b{10~s} = 50~s`], ["(a) Distance over time", R`\p{\t{average speed} = \frac{\t{distance}}{Δt}}`, R`\r{\t{average speed}} = \frac{\b{60~m} + \b{20~m}}{50~s} = 1.6~m/s`], ["(b) Displacement over time, with east as positive", R`\p{v_{avg} = \frac{Δx}{Δt}}`, R`\r{v_{avg}} = \frac{\b{60~m} − \b{20~m}}{50~s} = 0.80~m/s`]],
    a: R`(a) $1.6~m/s$. (b) $v_{avg} = 0.80~m/s$ east`, w: R`Speed counts every step you took. Velocity only cares where you ended up.` });
  T("1-2", "Average speed when the speed changes partway", R`Two parts of a trip with different speeds. Often the units need changing too.`, [R`Change km/h to m/s by dividing by 3.6.`, R`Find the time of each part.`, R`Total distance over total time. Do not average the speeds.`], {
    q: R`A car drives 1200 m at 108 km/h, then 1200 m at 54 km/h. Find its average speed for the whole trip.`,
    g: [R`d_1 = d_2 = \b{1200~m}`, R`v_1 = \b{108~km/h}`, R`v_2 = \b{54~km/h}`], f: [R`#the average speed in m/s`],
    s: [["Change the units", R`v_1 = \frac{\b{108}}{3.6} = 30~m/s`, R`v_2 = \frac{\b{54}}{3.6} = 15~m/s`], ["Find each time", R`\p{t = \frac{d}{v}}`, R`t_1 = \frac{\b{1200~m}}{30~m/s} = 40~s`, R`t_2 = \frac{\b{1200~m}}{15~m/s} = 80~s`], ["Total distance over total time", R`\p{\t{average speed} = \frac{d_1 + d_2}{t_1 + t_2}}`, R`\r{\t{average speed}} = \frac{2400~m}{120~s} = 20~m/s`]],
    a: R`$20~m/s$`, w: R`The plain average of 30 and 15 is 22.5, but the car spent twice as long going slowly, so the true answer is closer to 15.` });
  T("1-2", "Average acceleration and turning around", R`Velocities at two times, and maybe a change of direction.`, [R`Signs first.`, R`Use $a = Δv/Δt$.`, R`Set $v = 0$ to find when it turns around.`], 0);

  /* ===== 1.3 ===== */
  T("1-3", "Choose the right equation (braking car)", R`Constant acceleration, three values known, one wanted.`, [R`List $v_0$, $v$, $a$, $t$, $Δx$ and mark what you know.`, R`Find the one that is not given and not wanted.`, R`Use the equation that leaves it out.`], {
    q: R`A car moving at 20 m/s brakes steadily at 5.0 m/s². (a) How far does it travel before it stops? (b) How far would it travel from 40 m/s?`,
    g: [R`v_0 = \b{20~m/s}\t{, then }\b{40~m/s}`, R`v = \b{0~m/s}`, R`a = \b{−5.0~m/s²}`], f: [R`#(a) $Δx$ from 20 m/s`, R`#(b) $Δx$ from 40 m/s`],
    s: [["Choose the equation without time", R`\p{v^2 = v_0^2 + 2aΔx}`, R`\p{Δx = \frac{v^2 − v_0^2}{2a}}`], ["(a) Put the numbers in", R`\r{Δx} = \frac{0 − (\b{20~m/s})^2}{2(\b{−5.0~m/s²})} = 40~m`], ["(b) Do it again", R`\r{Δx} = \frac{0 − (\b{40~m/s})^2}{2(\b{−5.0~m/s²})} = 160~m`]],
    a: R`(a) $Δx = 40~m$. (b) $Δx = 160~m$`, w: R`The starting speed is squared, so doubling it makes the stopping distance 4 times as long.` });
  T("1-3", "Read a position graph", R`A graph with position on the vertical axis.`, [R`Velocity is the slope.`, R`Flat means at rest. Straight means constant velocity. Curved means accelerating.`, R`Displacement is final height minus starting height.`], {
    q: R`The graph shows a cart's position. Find its velocity (a) from 0 to 2 s, (b) from 2 to 5 s and (c) from 5 to 9 s. (d) Find its average velocity for the whole 9 s.`,
    scene: () => { const p = plot({ x: 60, y: 34, w: 400, h: 170, xr: [0, 9], yr: [-4, 8], xt: [1, 2, 3, 4, 5, 6, 7, 8, 9], yt: [-4, 0, 4, 8], xl: "time (s)", yl: "position (m)", xtBottom: true }); return svg(500, 260, p.s + poly([[0, 0], [2, 8], [5, 8], [9, -4]].map(q => [p.X(q[0]), p.Y(q[1])]), "thick"), "Position graph: rises from 0 to 8 m in 2 s, stays at 8 m until 5 s, then falls to -4 m at 9 s."); },
    g: [R`\t{points: }\b{(0~s, 0~m)}, \b{(2~s, 8~m)}, \b{(5~s, 8~m)}, \b{(9~s, −4~m)}`], f: [R`#(a), (b), (c) the velocity in each part`, R`#(d) the average velocity`],
    s: [["Velocity is the slope", R`\p{v = \frac{Δx}{Δt}}`], ["(a) to (c) Find each slope", R`\r{v_a} = \frac{\b{8~m} − \b{0~m}}{\b{2~s}} = 4.0~m/s`, R`\r{v_b} = \frac{\b{8~m} − \b{8~m}}{\b{3~s}} = 0~m/s`, R`\r{v_c} = \frac{\b{−4~m} − \b{8~m}}{\b{4~s}} = −3.0~m/s`], ["(d) Use only the two ends", R`\r{v_{avg}} = \frac{\b{−4~m} − \b{0~m}}{\b{9~s}} = −0.44~m/s`]],
    a: R`(a) $4.0~m/s$. (b) $0~m/s$. (c) $−3.0~m/s$. (d) $−0.44~m/s$`, w: R`Slope is rise over run, and here rise is meters and run is seconds, so the slope comes out in m/s. The height of the graph is where the cart is, not how fast it moves.` });
  T("1-3", "Read a velocity graph", R`A graph with velocity on the vertical axis.`, [R`Acceleration is the slope.`, R`Displacement is the area. Area below the axis is negative.`, R`It turns around where the line crosses zero.`], {
    q: R`The graph shows a cart's velocity. Find (a) its acceleration, (b) when it turns around, (c) its displacement over 6 s and (d) the distance it covers.`,
    scene: () => { const p = plot({ x: 60, y: 34, w: 400, h: 180, xr: [0, 6], yr: [-4, 8], xt: [1, 2, 3, 4, 5, 6], yt: [-4, 0, 4, 8], xl: "time (s)", yl: "velocity (m/s)", xtBottom: true }), P = q => [p.X(q[0]), p.Y(q[1])]; return svg(500, 270, area([[0, 0], [0, 8], [4, 0]].map(P)) + area([[4, 0], [6, -4], [6, 0]].map(P)) + p.s + poly([[0, 8], [6, -4]].map(P), "thick"), "Velocity graph: a straight line from 8 m/s at 0 s to -4 m/s at 6 s, crossing zero at 4 s."); },
    g: [R`v_0 = \b{8~m/s}`, R`v = \b{−4~m/s}\t{ at }\b{6~s}`, R`v = 0\t{ at }\b{4~s}`], f: [R`#(a) $a$  (b) the turning time`, R`#(c) $Δx$  (d) the distance`],
    s: [["(a) Slope", R`\p{a = \frac{Δv}{Δt}}`, R`\r{a} = \frac{\b{−4~m/s} − \b{8~m/s}}{\b{6~s}} = −2.0~m/s²`], ["(b) Where the line crosses zero", R`\r{t} = 4.0~s`], ["(c) Add the two triangles with signs", R`\p{\t{area} = \frac{1}{2}(\t{base})(\t{height})}`, R`A_1 = \frac{1}{2}(\b{4~s})(\b{8~m/s}) = 16~m`, R`A_2 = \frac{1}{2}(\b{2~s})(\b{−4~m/s}) = −4~m`, R`\r{Δx} = 16~m − 4~m = 12~m`], ["(d) Add them without signs", R`\r{\t{distance}} = 16~m + 4~m = 20~m`]],
    a: R`(a) $a = −2.0~m/s²$. (b) $t = 4.0~s$. (c) $Δx = 12~m$. (d) $20~m$`, w: R`Height times width on this graph is (m/s)(s), which is meters. So the area is a displacement. Area below the axis means it was going backward.` });
  T("1-3", "Motion in two stages", R`Words like "then". The acceleration changes partway.`, [R`Treat each stage as its own problem.`, R`The final velocity of stage 1 is the starting velocity of stage 2.`, R`Add the distances and the times.`], {
    q: R`A 1200 kg rocket sled starts from rest and accelerates at 4.0 m/s² for 5.0 s. Then the engine stops and it brakes at 2.0 m/s² until it stops. Find the total distance.`,
    g: [R`v_0 = \b{0~m/s}`, R`a_1 = \b{4.0~m/s²}\t{ for }\b{5.0~s}`, R`a_2 = \b{−2.0~m/s²}\t{ until it stops}`], f: [R`#the total distance`],
    s: [["Stage 1: speed and distance", R`\p{v = v_0 + at}`, R`v_1 = \b{0~m/s} + (\b{4.0~m/s²})(\b{5.0~s}) = 20~m/s`, R`\p{Δx = v_0t + \frac{1}{2}at^2}`, R`Δx_1 = 0~m + \frac{1}{2}(\b{4.0~m/s²})(\b{5.0~s})^2 = 50~m`], ["Stage 2: starts at 20 m/s and ends at 0", R`\p{v^2 = v_0^2 + 2aΔx}`, R`Δx_2 = \frac{0 − (20~m/s)^2}{2(\b{−2.0~m/s²})} = 100~m`], ["Add", R`\r{Δx} = 50~m + 100~m = 150~m`]],
    a: R`$Δx = 150~m$`, w: R`The equations only work while the acceleration stays constant, so a new acceleration needs a new set of equations. The speed carries over.` });
  T("1-3", "Reaction time, then braking", R`A driver sees something and reacts after a delay.`, [R`During the reaction time the speed is constant: $Δx = vt$.`, R`Then use the stopping distance.`, R`Add them and compare with the distance available.`], {
    q: R`A driver at 30 m/s sees a deer 120 m ahead, reacts after 0.70 s, then brakes at 5.0 m/s². Does the car stop in time?`,
    g: [R`v_0 = \b{30~m/s}`, R`t_{react} = \b{0.70~s}`, R`a = \b{−5.0~m/s²}`, R`\t{distance to the deer} = \b{120~m}`], f: [R`#the total stopping distance`],
    s: [["Reaction: constant velocity", R`\p{Δx_1 = v_0t}`, R`Δx_1 = (\b{30~m/s})(\b{0.70~s}) = 21~m`], ["Braking", R`\p{Δx_2 = \frac{v^2 − v_0^2}{2a}}`, R`Δx_2 = \frac{0 − (\b{30~m/s})^2}{2(\b{−5.0~m/s²})} = 90~m`], ["Add and compare", R`\r{Δx} = 21~m + 90~m = 111~m`, R`111~m < \b{120~m}`]],
    a: R`Yes. It stops in $111~m$, which leaves $9~m$`, w: R`Nothing slows the car while the driver is reacting, so that part is plain distance = speed times time.` });
  T("1-3", "One object catches another", R`Two objects, and the question asks when or where they meet.`, [R`Write a position equation for each, from the same starting line and clock.`, R`Set the positions equal.`, R`Solve for time, then put it back to get the place.`], {
    q: R`A car passes a parked police car at a steady 30 m/s. At that instant the police car starts from rest and accelerates at 4.0 m/s². (a) When does it catch the car? (b) How fast is it going then?`,
    g: [R`v_{car} = \b{30~m/s}`, R`v_{0,police} = \b{0~m/s}`, R`a_{police} = \b{4.0~m/s²}`], f: [R`#(a) the time $t$`, R`#(b) the police car's speed`],
    s: [["Write both positions", R`\p{x_{car} = v_{car}t}`, R`\p{x_{police} = \frac{1}{2}at^2}`], [R`(a) Set them equal and divide by t`, R`\p{v_{car}t = \frac{1}{2}at^2}`, R`\p{t = \frac{2v_{car}}{a}}`, R`\r{t} = \frac{2(\b{30~m/s})}{\b{4.0~m/s²}} = 15~s`], ["(b) Speed at that time", R`\p{v = v_0 + at}`, R`\r{v} = 0~m/s + (\b{4.0~m/s²})(15~s) = 60~m/s`]],
    a: R`(a) $t = 15~s$. (b) $v = 60~m/s$`, w: R`Meeting means same place at the same time. The police car ends up at twice the car's speed, because its average speed from rest has to match the car's steady speed.` });
  T("1-3", "Dropped from rest", R`"Dropped", "falls" or "released", from something that is not moving.`, [R`$v_0 = 0$ and the acceleration is $g$ down.`, R`No time given: use $v² = 2gh$ and take the root.`, R`Time wanted: use $h = \frac{1}{2}gt²$.`].map(s => s.replace("$h = \\frac{1}{2}gt²$", "$h = \\frac{1}{2}gt^2$")), 0);
  T("1-3", "Thrown straight up and caught", R`Up, then back to the same height.`, [R`At the top $v = 0$ and $a$ is still $g$ down.`, R`Find the time up, then double it.`, R`It returns at its launch speed.`], {
    q: R`A 0.15 kg ball is thrown straight up at 20 m/s and caught at the same height. Find (a) its greatest height, (b) its time in the air and (c) its acceleration at the top.`,
    g: [R`v_0 = \b{+20~m/s}\t{ (up is +)}`, G], f: [R`#(a) $H$  (b) the total time  (c) $a$ at the top`],
    fbd: () => fbd("the ball at the top", [["F_g = 1.5 N", -90, 1.5, "f-w"]], { shape: "ball", cap: "At the top, and everywhere else in the air: only gravity" }),
    s: [[R`(a) Velocity is zero at the top`, R`\p{v^2 = v_0^2 − 2gH}`, R`\p{H = \frac{v_0^2}{2g}}`, R`\r{H} = \frac{(\b{20~m/s})^2}{2(\b{10~m/s²})} = 20~m`], ["(b) Time up, doubled", R`\p{t_{up} = \frac{v_0}{g}}`, R`t_{up} = \frac{\b{20~m/s}}{\b{10~m/s²}} = 2.0~s`, R`\r{t} = 2(2.0~s) = 4.0~s`], ["(c) Gravity never switches off", R`\p{a = \frac{F_{net}}{m} = \frac{−mg}{m} = −g}`, R`\r{a} = −10~m/s²`]],
    a: R`(a) $H = 20~m$. (b) $t = 4.0~s$. (c) $a = 10~m/s²$ down`, w: R`If the acceleration were zero at the top, the velocity would stay at zero and the ball would hang there.` });
  T("1-3", "Thrown up or down from a height", R`It lands at a different level from where it started.`, [R`Pick up as positive. Landing below means $Δy$ is negative.`, R`Put the whole trip in one equation.`, R`Keep the positive root for time.`], 1);
  T("1-3", "Straighten a curved graph (lab data)", R`"What should be graphed to get a straight line?"`, [R`Write the equation that connects the two measured quantities.`, R`Match it to $y = mx + b$.`, R`Set the slope equal to its symbols and solve.`], {
    q: R`A student drops a ball from several heights and times each fall. A graph of height $h$ against $t^2$ is a straight line through the origin with slope 4.9 m/s². What is $g$, and why was $t^2$ used?`,
    g: [R`\t{slope of }h\t{ against }t^2 = \b{4.9~m/s²}`, R`v_0 = \b{0~m/s}`], f: [R`#the acceleration $g$`],
    s: [["Write the equation for the fall", R`\p{h = \frac{1}{2}gt^2}`], [R`Match it to a line: h is y, and t² is x`, R`\p{\t{slope} = \frac{1}{2}g}`], ["Solve", R`\p{g = 2(\t{slope})}`, R`\r{g} = 2(\b{4.9~m/s²}) = 9.8~m/s²`]],
    a: R`$g = 9.8~m/s²$ (this one is a measured value, so it is not rounded to 10)`, w: R`A graph of $h$ against $t$ curves, and it is hard to read a number off a curve. Against $t^2$ the data are straight, so one slope uses every data point.` });

  /* ===== 1.4 ===== */
  T("1-4", "Velocity seen from a moving frame", R`Someone on a train, boat or walkway, and someone on the ground.`, [R`Write $v_{AC} = v_{AB} + v_{BC}$ with matching inner letters.`, R`Give each a sign.`, R`Swap the letters to flip a sign.`], 0);
  T("1-4", "Two objects moving toward each other", R`Two moving objects and a gap between them.`, [R`Stand on one object and find the relative velocity of the other.`, R`Time = gap ÷ relative speed.`, R`Use one object's own speed to find the place.`], {
    q: R`Two trains on the same line are 1500 m apart. One moves east at 30 m/s and the other west at 20 m/s. (a) How fast does each see the other coming? (b) When do they meet?`,
    g: [R`d = \b{1500~m}`, R`v_{AG} = \b{+30~m/s}`, R`v_{BG} = \b{−20~m/s}`], f: [R`#(a) $v_{AB}$  (b) the time $t$`],
    s: [["(a) Relative velocity", R`\p{v_{AB} = v_{AG} − v_{BG}}`, R`\r{v_{AB}} = \b{30~m/s} − (\b{−20~m/s}) = 50~m/s`], ["(b) Close the gap", R`\p{t = \frac{d}{v_{AB}}}`, R`\r{t} = \frac{\b{1500~m}}{50~m/s} = 30~s`]],
    a: R`(a) $50~m/s$. (b) $t = 30~s$`, w: R`From train B's seat, B is still and all of the motion belongs to A. That turns a two-object problem into a one-object problem.` });

  /* ===== 1.5 ===== */
  T("1-5", "Add vectors in two dimensions", R`Two displacements or forces at different angles.`, [R`Split each into x and y.`, R`Add the x parts. Add the y parts.`, R`Use Pythagoras for the size and tangent for the angle.`], {
    q: R`A drone flies 50 m at 37° north of east, then 20 m due west. Find its displacement. Use sin 37° = 0.60 and cos 37° = 0.80.`,
    g: [R`A = \b{50~m}\t{ at }\b{37°}\t{ north of east}`, R`B = \b{20~m}\t{ west}`], f: [R`#the size and direction of the displacement`],
    s: [["Split the first vector", R`\p{A_x = A \cosθ}, \p{A_y = A \sinθ}`, R`A_x = (\b{50~m})(\b{0.80}) = 40~m`, R`A_y = (\b{50~m})(\b{0.60}) = 30~m`], ["Add the parts", R`R_x = 40~m − \b{20~m} = 20~m`, R`R_y = 30~m + 0~m = 30~m`], ["Size and direction", R`\p{R = \sqrt{R_x^2 + R_y^2}}`, R`\r{R} = \sqrt{(20~m)^2 + (30~m)^2} = 36~m`, R`\p{\tanθ = \frac{R_y}{R_x}}`, R`\r{θ} = \tan^{−1}(\frac{30~m}{20~m}) = 56°`]],
    a: R`$36~m$ at $56°$ north of east`, w: R`East-west and north-south never mix, so you can add each direction like a number line and put them together at the end.` });
  T("1-5", "Launched horizontally", R`"Rolls off", "thrown horizontally", "slides off a table".`, [R`$v_{0y} = 0$, so the height sets the time.`, R`Range = horizontal speed × time.`, R`Combine $v_x$ and $v_y$ for the landing velocity.`], 0);
  T("1-5", "Horizontal launch, working backward", R`You know the height and where it landed. The launch speed is missing.`, [R`Height gives the time.`, R`Launch speed = range ÷ time.`], {
    q: R`A 0.050 kg marble rolls off a table 0.80 m high and lands 1.2 m from the edge. How fast was it moving?`,
    g: [R`h = \b{0.80~m}`, R`Δx = \b{1.2~m}`, R`v_{0y} = \b{0~m/s}`, G], f: [R`#the launch speed $v_0$`],
    fbd: () => fbd("the marble in the air", [["F_g = 0.50 N", -90, 0.5, "f-w"]], { shape: "ball", cap: "In the air, gravity is the only force" }),
    s: [["Vertical motion gives the time", R`\p{h = \frac{1}{2}gt^2}`, R`t^2 = \frac{2(\b{0.80~m})}{\b{10~m/s²}} = 0.16~s²`, R`t = \sqrt{0.16~s²} = 0.40~s`], ["Horizontal motion gives the speed", R`\p{v_0 = \frac{Δx}{t}}`, R`\r{v_0} = \frac{\b{1.2~m}}{0.40~s} = 3.0~m/s`]],
    a: R`$v_0 = 3.0~m/s$`, w: R`Time is the only thing the two directions share. Find it in the direction you know everything about, then use it in the other.` });
  T("1-5", "Launched at an angle, lands level", R`Ground to ground, with an angle.`, [R`Split the velocity.`, R`Vertical: time and height. Horizontal: range.`, R`Vertical velocity is 0 at the top, horizontal is not.`], 1);
  T("1-5", "Launched at an angle from a height", R`Off a roof, a cliff or a hill, with an angle.`, [R`Split the velocity.`, R`Solve $0 = h + v_{0y}t − \frac{1}{2}gt^2$ for the positive time.`, R`Range = $v_{0x}t$.`], 2);
  T("1-5", "Does it clear the wall?", R`A wall, fence or goal post partway along.`, [R`Find the time to reach the wall from the horizontal motion.`, R`Find the height at that time.`, R`Compare it with the wall.`], {
    q: R`A 0.45 kg ball is kicked from the ground at 25 m/s, 53° above the horizontal. A 12 m high fence is 45 m away. Does the ball clear it, and by how much? Use sin 53° = 0.80 and cos 53° = 0.60.`,
    g: [R`v_0 = \b{25~m/s}`, R`θ = \b{53°}`, R`x = \b{45~m}`, R`\t{fence} = \b{12~m}`, G], f: [R`#the ball's height $y$ at the fence`],
    s: [["Split the velocity", R`\p{v_{0x} = v_0 \cosθ}, \p{v_{0y} = v_0 \sinθ}`, R`v_{0x} = (\b{25~m/s})(\b{0.60}) = 15~m/s`, R`v_{0y} = (\b{25~m/s})(\b{0.80}) = 20~m/s`], ["Time to reach the fence", R`\p{t = \frac{x}{v_{0x}}}`, R`t = \frac{\b{45~m}}{15~m/s} = 3.0~s`], ["Height at that time", R`\p{y = v_{0y}t − \frac{1}{2}gt^2}`, R`\r{y} = (20~m/s)(3.0~s) − \frac{1}{2}(\b{10~m/s²})(3.0~s)^2 = 15~m`], ["Compare", R`15~m − \b{12~m} = 3.0~m`]],
    a: R`Yes. It is at $y = 15~m$ and clears the fence by $3.0~m$`, w: R`The fence picks out one moment of the flight. Horizontal motion says which moment, and vertical motion says how high.` });
  T("1-5", "Speed at a point in the flight", R`"How fast is it moving when it is 15 m up?"`, [R`$v_x$ never changes.`, R`Find $v_y$ from the height with $v_y² = v_{0y}² − 2gΔy$.`, R`Combine with Pythagoras.`], {
    q: R`A 0.45 kg ball is launched from the ground at 25 m/s, 53° above the horizontal. How fast is it moving when it is 15 m above the ground? Use sin 53° = 0.80 and cos 53° = 0.60.`,
    g: [R`v_0 = \b{25~m/s}`, R`θ = \b{53°}`, R`Δy = \b{15~m}`, G], f: [R`#the speed $v$ at that height`],
    s: [["Split the velocity", R`v_x = (\b{25~m/s})(\b{0.60}) = 15~m/s`, R`v_{0y} = (\b{25~m/s})(\b{0.80}) = 20~m/s`], ["Vertical velocity at that height", R`\p{v_y^2 = v_{0y}^2 − 2gΔy}`, R`v_y^2 = (20~m/s)^2 − 2(\b{10~m/s²})(\b{15~m}) = 100~m²/s²`, R`v_y = \sqrt{100~m²/s²} = 10~m/s`], ["Combine", R`\p{v = \sqrt{v_x^2 + v_y^2}}`, R`\r{v} = \sqrt{(15~m/s)^2 + (10~m/s)^2} = 18~m/s`]],
    a: R`$v = 18~m/s$, both on the way up and on the way down`, w: R`At one height $v_y$ can be +10 or −10 m/s. The square removes the sign, so the speed is the same at both moments.` });
  T("1-5", "What if the speed or angle changes?", R`"By what factor", "doubled", "which goes farther". No numbers needed.`, [R`Write the formula with only the letters that change.`, R`Put in the factor.`, R`Remember what is squared.`], {
    q: R`A ball launched from level ground at speed $v_0$ and 30° has range $R$ and time in the air $T$. (a) What are the range and time if the speed is doubled? (b) What other angle gives the same range $R$ at the original speed?`,
    g: [R`θ = \b{30°}`, R`v_0 → \b{2}v_0`], f: [R`#(a) the new range and time`, R`#(b) the other angle`],
    s: [["(a) Range has the speed squared", R`\p{R = \frac{v_0^2 \sin(2θ)}{g}}`, R`\r{R_{new}} = \frac{(\b{2}v_0)^2 \sin(2θ)}{g} = 4R`], ["Time has the speed to the first power", R`\p{T = \frac{2v_0 \sinθ}{g}}`, R`\r{T_{new}} = \frac{2(\b{2}v_0) \sinθ}{g} = 2T`], ["(b) Angles that add to 90° tie", R`\r{θ_{other}} = 90° − \b{30°} = 60°`]],
    a: R`(a) Range $4R$ and time $2T$. (b) $60°$`, w: R`Doubling the speed doubles how long it flies and also doubles how fast it moves sideways. Two times two is four.` });

  /* ===== 2.1 ===== */
  T("2-1", "Center of mass along a line", R`Several masses on one axis.`, [R`Pick a zero.`, R`Multiply each mass by its position and add.`, R`Divide by the total mass.`], 0);
  T("2-1", "Center of mass in two dimensions", R`Masses at corners or on a grid.`, [R`Do the x positions.`, R`Do the y positions separately.`, R`The answer is a point (x, y).`], {
    q: R`Three small masses sit on a grid: 2.0 kg at (0 m, 0 m), 3.0 kg at (4.0 m, 0 m) and 5.0 kg at (4.0 m, 3.0 m). Find the center of mass.`,
    g: [R`\b{2.0~kg}\t{ at }(\b{0~m}, \b{0~m})`, R`\b{3.0~kg}\t{ at }(\b{4.0~m}, \b{0~m})`, R`\b{5.0~kg}\t{ at }(\b{4.0~m}, \b{3.0~m})`], f: [R`#$x_{cm}$ and $y_{cm}$`],
    s: [["Total mass", R`M = \b{2.0~kg} + \b{3.0~kg} + \b{5.0~kg} = 10~kg`], ["The x position", R`\p{x_{cm} = \frac{Σm_ix_i}{M}}`, R`\r{x_{cm}} = \frac{(\b{2.0~kg})(\b{0~m}) + (\b{3.0~kg})(\b{4.0~m}) + (\b{5.0~kg})(\b{4.0~m})}{10~kg} = 3.2~m`], ["The y position", R`\p{y_{cm} = \frac{Σm_iy_i}{M}}`, R`\r{y_{cm}} = \frac{(\b{2.0~kg})(\b{0~m}) + (\b{3.0~kg})(\b{0~m}) + (\b{5.0~kg})(\b{3.0~m})}{10~kg} = 1.5~m`]],
    a: R`$(3.2~m, 1.5~m)$`, w: R`It is a weighted average, so it leans toward the 5.0 kg mass. It does not have to be at a point where any mass sits.` });
  T("2-1", "Place a mass to balance the system", R`The center of mass is given and one position is missing.`, [R`Put the balance point at zero.`, R`Mass × distance on the left equals mass × distance on the right.`], {
    q: R`A light rod has a 6.0 kg mass 0.40 m to the left of its middle. Where should a 4.0 kg mass go so the center of mass is at the middle?`,
    g: [R`m_1 = \b{6.0~kg}\t{ at }x_1 = \b{−0.40~m}`, R`m_2 = \b{4.0~kg}`, R`x_{cm} = \b{0~m}`], f: [R`#the position $x_2$`],
    s: [["Write the center of mass and set it to zero", R`\p{0 = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}}`, R`\p{x_2 = \frac{−m_1x_1}{m_2}}`], ["Put the numbers in", R`\r{x_2} = \frac{−(\b{6.0~kg})(\b{−0.40~m})}{\b{4.0~kg}} = 0.60~m`]],
    a: R`$0.60~m$ to the right of the middle`, w: R`The lighter mass has to sit farther away, like a small person on the long side of a seesaw.` });
  T("2-1", "Parts move, center of mass stays put", R`People walking on a boat, or two skaters pulling a rope, with no outside force along the motion.`, [R`Check that no outside force acts along the line and that everything starts at rest.`, R`Then the center of mass does not move. (If it was already moving, it keeps the same velocity.)`, R`$m_1Δx_1 + m_2Δx_2 = 0$, with both measured from the ground.`], {
    q: R`A 60 kg skater and an 80 kg skater stand at rest 7.0 m apart on frictionless ice and pull on a rope between them until they meet. How far does the 60 kg skater slide?`,
    g: [R`m_1 = \b{60~kg}`, R`m_2 = \b{80~kg}`, R`d = \b{7.0~m}`, R`#no friction, both start at rest`], f: [R`#the distance $r_1$ the 60 kg skater slides`],
    fbd: () => fbd("the 60 kg skater", [["F_g = 600 N", -90, 600, "f-w"], ["F_N = 600 N", 90, 600, "f-n"], ["F_T", 0, 300, "f-t"]], { cap: "Forces on the 60 kg skater. The rope is inside the two-skater system." }),
    s: [["No outside force along the ice", R`#The rope pulls both skaters equally in opposite directions, so for the pair the horizontal forces add to zero. They meet at the center of mass.`], ["Distance from skater 1 to the center of mass", R`\p{r_1 = \frac{m_2}{m_1 + m_2}d}`, R`\r{r_1} = \frac{\b{80~kg}}{\b{60~kg} + \b{80~kg}}(\b{7.0~m}) = 4.0~m`]],
    a: R`$4.0~m$`, w: R`It does not matter who pulls. Inside forces cannot move the center of mass, so that is the only place they can meet.` });
  T("2-1", "Two connected objects as one system", R`Boxes joined by a rope, with a question about the whole set and the rope.`, [R`Whole system: only outside forces, total mass.`, R`One box alone: now the rope counts.`], 1);

  /* ===== 2.2 ===== */
  T("2-2", "Pull up at an angle", R`A rope or handle above the horizontal.`, [R`Split the pull.`, R`Vertical balance gives the normal force, which is less than $mg$.`, R`Horizontal gives the acceleration.`], 0);
  T("2-2", "Push down at an angle", R`Pushing a mower or a box from above.`, [R`Split the push.`, R`Its vertical part adds to the weight, so the normal force is more than $mg$.`], {
    q: R`You push a 20 kg lawn mower with 100 N along its handle, which points 37° below the horizontal. The ground is level and friction is small enough to ignore. Find (a) the normal force and (b) the acceleration. Use sin 37° = 0.60 and cos 37° = 0.80.`,
    g: [R`m = \b{20~kg}`, R`F = \b{100~N}\t{ at }\b{37°}\t{ below the horizontal}`, G], f: [R`#(a) $F_N$  (b) $a$`],
    fbd: () => fbd("the mower", [["F_g = 200 N", -90, 200, "f-w"], ["F_N = 260 N", 90, 260, "f-n"], ["push = 100 N", -37, 100, "f-t"]]),
    s: [["Split the push", R`\p{F_x = F \cosθ}, \p{F_y = F \sinθ}`, R`F_x = (\b{100~N})(\b{0.80}) = 80~N`, R`F_y = (\b{100~N})(\b{0.60}) = 60~N\t{, down}`], ["(a) Vertical forces balance", R`\p{F_N = mg + F_y}`, R`\r{F_N} = (\b{20~kg})(\b{10~m/s²}) + 60~N = 260~N`], ["(b) Horizontal", R`\p{a = \frac{F_x}{m}}`, R`\r{a} = \frac{80~N}{\b{20~kg}} = 4.0~m/s²`]],
    a: R`(a) $F_N = 260~N$, up. (b) $a = 4.0~m/s²$ forward`, w: R`The ground has to hold up the mower and also stop your downward push. If there were friction, pushing down would make it worse.` });
  T("2-2", "At rest on a ramp", R`A box that is not sliding on a slope.`, [R`Tilt the axes along the ramp.`, R`Weight splits into $mg \sinθ$ and $mg \cosθ$.`, R`Each direction balances.`], 1);

  /* ===== 2.3 ===== */
  T("2-3", "Name the third-law partner", R`"Which force is the reaction to...?"`, [R`Say the force as "A pushes on B".`, R`Swap the names: "B pushes on A".`, R`Partners are the same kind of force and act on different objects.`], {
    q: R`A 2.0 kg book rests on a table. (a) What is the third-law partner of the book's weight? (b) What is the partner of the normal force on the book? (c) Are the weight and the normal force on the book partners?`,
    g: [R`m = \b{2.0~kg}`, R`#at rest`, G], f: [R`#the partner of each force`],
    fbd: () => fbd("the book", [["F_g = 20 N", -90, 20, "f-w"], ["F_N = 20 N", 90, 20, "f-n"]]),
    s: [["(a) The weight is Earth pulling on the book", R`#Swap the names: the book pulls on Earth.`, R`\p{F_g = mg}`, R`F_g = (\b{2.0~kg})(\b{10~m/s²}) = 20~N`], ["(b) The normal force is the table pushing on the book", R`#Swap the names: the book pushes down on the table with 20 N.`], ["(c) Check the two rules", R`#Both act on the same object, and one is gravity while the other is contact. So they are not partners.`]],
    a: R`(a) The book pulls Earth up with $20~N$. (b) The book pushes the table down with $20~N$. (c) No`, w: R`The weight and normal force are equal here only because the book is not accelerating (first law). In an elevator they would differ, but third-law partners are always equal.` });
  T("2-3", "Equal forces, different accelerations", R`A truck hits a car, or two skaters push off.`, [R`The forces are equal in size, always.`, R`Then use $a = F/m$ on each object.`], {
    q: R`A 60 kg skater and a 40 kg skater push off from each other. The 60 kg skater is pushed with 120 N. Find (a) the force on the 40 kg skater and (b) both accelerations during the push.`,
    g: [R`m_A = \b{60~kg}`, R`m_B = \b{40~kg}`, R`F_{\t{B on A}} = \b{120~N}`], f: [R`#(a) $F_{\t{A on B}}$`, R`#(b) $a_A$ and $a_B$`],
    fbd: () => fbd("skater A", [["F_g = 600 N", -90, 600, "f-w"], ["F_N = 600 N", 90, 600, "f-n"], ["push = 120 N", 180, 120, "f-t"]]) + fbd("skater B", [["F_g = 400 N", -90, 400, "f-w"], ["F_N = 400 N", 90, 400, "f-n"], ["push = 120 N", 0, 120, "f-t"]], { max: 600 }),
    s: [["(a) Third law", R`\p{F_{\t{A on B}} = F_{\t{B on A}}\t{ in size}}`, R`\r{F_{\t{A on B}}} = 120~N`], ["(b) Second law on each", R`\p{a = \frac{F}{m}}`, R`\r{a_A} = \frac{\b{120~N}}{\b{60~kg}} = 2.0~m/s²`, R`\r{a_B} = \frac{120~N}{\b{40~kg}} = 3.0~m/s²`]],
    a: R`(a) $120~N$, away from skater A. (b) $a_A = 2.0~m/s²$ and $a_B = 3.0~m/s²$, in opposite directions`, w: R`The pushes match, but the same push moves less mass more easily.` });
  T("2-3", "Blocks pushed in contact", R`Boxes touching, pushed from one side.`, [R`Whole system for the acceleration.`, R`The block that is farthest from your hand for the contact force.`], 0);
  T("2-3", "A train of blocks on ropes", R`Three or more objects tied in a line.`, [R`Whole train for the acceleration.`, R`Each rope pulls only the mass behind it.`, R`Tension is greatest nearest the pull.`], {
    q: R`Blocks of 2.0 kg, 3.0 kg and 5.0 kg are tied in a line, in that order, on a frictionless floor. A 40 N force pulls the 5.0 kg block. Find (a) the acceleration, (b) the tension in the rope behind the 5.0 kg block and (c) the tension in the last rope.`,
    g: [R`m_1 = \b{2.0~kg}\t{ (last)}`, R`m_2 = \b{3.0~kg}`, R`m_3 = \b{5.0~kg}\t{ (front)}`, R`F = \b{40~N}`], f: [R`#(a) $a$`, R`#(b) $F_{T,front}$  (c) $F_{T,back}$`],
    fbd: () => fbd("the 3.0 kg block", [["F_g = 30 N", -90, 30, "f-w"], ["F_N = 30 N", 90, 30, "f-n"], ["F_T = 20 N", 0, 20, "f-t"], ["F_T = 8 N", 180, 8, "f-t"]]),
    s: [["(a) The whole train", R`\p{a = \frac{F}{m_1 + m_2 + m_3}}`, R`\r{a} = \frac{\b{40~N}}{\b{2.0~kg} + \b{3.0~kg} + \b{5.0~kg}} = 4.0~m/s²`], ["(b) The front rope pulls the last two blocks", R`\p{F_{T,front} = (m_1 + m_2)a}`, R`\r{F_{T,front}} = (\b{2.0~kg} + \b{3.0~kg})(4.0~m/s²) = 20~N`], ["(c) The back rope pulls only the last block", R`\p{F_{T,back} = m_1a}`, R`\r{F_{T,back}} = (\b{2.0~kg})(4.0~m/s²) = 8.0~N`], ["Check with the middle block", R`20~N − 8.0~N = 12~N`, R`(\b{3.0~kg})(4.0~m/s²) = 12~N`]],
    a: R`(a) $a = 4.0~m/s²$. (b) $20~N$. (c) $8.0~N$`, w: R`Every block has the same acceleration, so the force each rope needs depends only on how much mass it drags.` });
  T("2-3", "A heavy rope or chain", R`The rope has mass. On the exam this one is in words.`, [R`Cut the chain at the point you care about.`, R`Tension there holds everything below the cut.`], {
    q: R`A uniform 6.0 kg chain hangs from a ceiling with nothing on its end. Compare the tension at the top, the middle and the bottom.`,
    g: [R`m = \b{6.0~kg}`, R`#at rest`, G], f: [R`#the tension at three points`],
    fbd: () => fbd("the lower half of the chain", [["F_g = 30 N", -90, 30, "f-w"], ["F_T = 30 N", 90, 30, "f-t"]]),
    s: [["At any cut, the tension holds the weight below it", R`\p{F_T = m_{below}g}`], ["Top: all of the chain is below", R`\r{F_{T,top}} = (\b{6.0~kg})(\b{10~m/s²}) = 60~N`], ["Middle: half of it is below", R`\r{F_{T,mid}} = (3.0~kg)(\b{10~m/s²}) = 30~N`], ["Bottom: nothing is below", R`\r{F_{T,bottom}} = 0~N`]],
    a: R`Greatest at the top ($60~N$), half as much in the middle ($30~N$), zero at the bottom`, w: R`A light rope has the same tension everywhere only because it has no weight of its own to hold.` });

  /* ===== 2.4 ===== */
  T("2-4", "Hanging from two cables, one level", R`A sign or lamp at rest, with cables at angles.`, [R`Draw the diagram at the knot.`, R`Vertical balance first, since only one cable has a vertical part.`, R`Then horizontal balance.`], 0);
  T("2-4", "Hanging from two cables at the same angle", R`A symmetric picture.`, [R`The tensions are equal.`, R`Two vertical parts hold the weight.`], {
    q: R`A 12 kg light hangs at rest from two cables, each 30° above the horizontal. Find the tension in each.`,
    g: [R`m = \b{12~kg}`, R`θ = \b{30°}\t{ on each side}`, G], f: [R`#the tension $F_T$`],
    fbd: () => fbd("the light", [["F_g = 120 N", -90, 120, "f-w"], ["F_T = 120 N", 30, 120, "f-t"], ["F_T = 120 N", 150, 120, "f-t"]]),
    s: [["Horizontal: equal and opposite, so the tensions match"], ["Vertical balance", R`\p{2F_T \sinθ = mg}`, R`\p{F_T = \frac{mg}{2 \sinθ}}`], ["Put the numbers in", R`\r{F_T} = \frac{(\b{12~kg})(\b{10~m/s²})}{2 \sin\b{30°}} = 120~N`]],
    a: R`$F_T = 120~N$ in each cable`, w: R`Each cable pulls as hard as the whole weight, because only half of its pull points up. At a flatter angle it would be even more.` });
  T("2-4", "Hanging from two cables at different angles", R`Neither cable is level and the angles differ.`, [R`Horizontal balance gives one tension in terms of the other.`, R`Put that into the vertical balance.`], {
    q: R`A 10 kg sign hangs at rest from cable A at 53° above the horizontal on the left and cable B at 37° on the right. Find both tensions. Use sin 37° = cos 53° = 0.60 and cos 37° = sin 53° = 0.80.`,
    g: [R`m = \b{10~kg}`, R`θ_A = \b{53°}, θ_B = \b{37°}`, G], f: [R`#$F_A$ and $F_B$`],
    fbd: () => fbd("the sign", [["F_g = 100 N", -90, 100, "f-w"], ["F_A = 80 N", 127, 80, "f-t"], ["F_B = 60 N", 37, 60, "f-t"]]),
    s: [["Horizontal balance", R`\p{F_A \cosθ_A = F_B \cosθ_B}`, R`F_B = F_A\frac{\b{0.60}}{\b{0.80}} = 0.75F_A`], ["Vertical balance", R`\p{F_A \sinθ_A + F_B \sinθ_B = mg}`, R`(\b{0.80})F_A + (\b{0.60})(0.75F_A) = (\b{10~kg})(\b{10~m/s²})`, R`1.25F_A = 100~N`], ["Solve", R`\r{F_A} = \frac{100~N}{1.25} = 80~N`, R`\r{F_B} = 0.75(80~N) = 60~N`]],
    a: R`$F_A = 80~N$ and $F_B = 60~N$`, w: R`Two unknowns need two equations, and the two directions give you exactly two. The steeper cable carries more of the weight.` });
  T("2-4", "Moving at a constant velocity", R`"Constant speed in a straight line", "steady velocity", "terminal". Not accelerating.`, [R`Constant velocity means $ΣF = 0$, the same as at rest.`, R`Balance each direction.`], {
    q: R`A 15 kg box is pulled across a level floor at a steady 2.0 m/s by a rope with 50 N at 37° above the horizontal. Find (a) the friction force and (b) the coefficient of kinetic friction. Use sin 37° = 0.60 and cos 37° = 0.80.`,
    g: [R`m = \b{15~kg}`, R`F_T = \b{50~N}\t{ at }\b{37°}`, R`v = \b{2.0~m/s}\t{, constant}`, G], f: [R`#(a) $F_f$  (b) $μ_k$`],
    fbd: () => fbd("the box", [["F_g = 150 N", -90, 150, "f-w"], ["F_N = 120 N", 90, 120, "f-n"], ["F_T = 50 N", 37, 50, "f-t"], ["F_f = 40 N", 180, 40, "f-f"]]),
    s: [["(a) Horizontal balance, since a = 0", R`\p{F_f = F_T \cosθ}`, R`\r{F_f} = (\b{50~N})(\b{0.80}) = 40~N`], ["Vertical balance", R`\p{F_N = mg − F_T \sinθ}`, R`F_N = (\b{15~kg})(\b{10~m/s²}) − (\b{50~N})(\b{0.60}) = 120~N`], ["(b) Friction equation", R`\p{μ_k = \frac{F_f}{F_N}}`, R`\r{μ_k} = \frac{40~N}{120~N} = 0.33`]],
    a: R`(a) $F_f = 40~N$. (b) $μ_k = 0.33$`, w: R`The speed of 2.0 m/s is extra information. Only the fact that it does not change matters.` });
  T("2-4", "A rope holding a block on a ramp", R`A block at rest on a smooth slope, tied or pushed.`, [R`Axes along the ramp.`, R`Along: rope = $mg \sinθ$. Perpendicular: normal = $mg \cosθ$.`], {
    q: R`A rope along a frictionless 30° ramp holds an 8.0 kg block at rest. Find (a) the tension and (b) the normal force. (c) What would the block do if the rope were cut?`,
    g: [R`m = \b{8.0~kg}`, R`θ = \b{30°}`, R`#no friction`, G], f: [R`#(a) $F_T$  (b) $F_N$  (c) $a$ after the cut`],
    fbd: () => fbd("the block", [["F_g = 80 N", -90, 80, "f-w"], ["F_N = 69 N", 120, 69.3, "f-n"], ["F_T = 40 N", 30, 40, "f-t"]], { ramp: 30 }),
    s: [["(a) Along the ramp", R`\p{F_T = mg \sinθ}`, R`\r{F_T} = (\b{8.0~kg})(\b{10~m/s²}) \sin\b{30°} = 40~N`], ["(b) Perpendicular to the ramp", R`\p{F_N = mg \cosθ}`, R`\r{F_N} = (\b{8.0~kg})(\b{10~m/s²}) \cos\b{30°} = 69~N`], ["(c) Without the rope", R`\p{a = g \sinθ}`, R`\r{a} = (\b{10~m/s²}) \sin\b{30°} = 5.0~m/s²`]],
    a: R`(a) $F_T = 40~N$. (b) $F_N = 69~N$. (c) It slides down at $5.0~m/s²$`, w: R`The ramp holds most of the weight, so the rope needs only the part that points along the slope.` });

  /* ===== 2.5 ===== */
  T("2-5", "From forces to motion", R`Forces are given. A speed, distance or time is wanted.`, [R`Net force, then $a = ΣF/m$.`, R`Then the motion equations.`], {
    q: R`A 4.0 kg box at rest on a level floor is pushed with 30 N against 10 N of friction. How fast is it going after 6.4 m?`,
    g: [R`m = \b{4.0~kg}`, R`F_{push} = \b{30~N}`, R`F_f = \b{10~N}`, R`v_0 = \b{0~m/s}, Δx = \b{6.4~m}`], f: [R`#the speed $v$`],
    fbd: () => fbd("the box", [["F_g = 40 N", -90, 40, "f-w"], ["F_N = 40 N", 90, 40, "f-n"], ["push = 30 N", 0, 30, "f-t"], ["F_f = 10 N", 180, 10, "f-f"]]),
    s: [["Net force and acceleration", R`\p{a = \frac{F_{push} − F_f}{m}}`, R`a = \frac{\b{30~N} − \b{10~N}}{\b{4.0~kg}} = 5.0~m/s²`], ["Motion equation without time", R`\p{v^2 = v_0^2 + 2aΔx}`, R`\r{v}^2 = 0 + 2(5.0~m/s²)(\b{6.4~m}) = 64~m²/s²`, R`\r{v} = \sqrt{64~m²/s²} = 8.0~m/s`]],
    a: R`$v = 8.0~m/s$`, w: R`Acceleration is the bridge between forces and motion. Every problem of this type crosses it.` });
  T("2-5", "From motion to forces", R`Speeds and distances are given. A force is wanted.`, [R`Motion equations for $a$.`, R`Then $ΣF = ma$.`, R`Split the net force into the real forces if asked.`], {
    q: R`A 1200 kg car slows from 30 m/s to rest in 90 m. Find the average braking force.`,
    g: [R`m = \b{1200~kg}`, R`v_0 = \b{30~m/s}, v = \b{0~m/s}`, R`Δx = \b{90~m}`], f: [R`#the braking force $F$`],
    fbd: () => fbd("the car (moving right)", [["F_g = 12,000 N", -90, 12, "f-w"], ["F_N = 12,000 N", 90, 12, "f-n"], ["F_f = 6000 N", 180, 6, "f-f"]]),
    s: [["Acceleration", R`\p{a = \frac{v^2 − v_0^2}{2Δx}}`, R`a = \frac{0 − (\b{30~m/s})^2}{2(\b{90~m})} = −5.0~m/s²`], ["Newton's second law", R`\p{F = ma}`, R`\r{F} = (\b{1200~kg})(−5.0~m/s²) = −6000~N`]],
    a: R`$6000~N$, opposite to the motion`, w: R`The minus sign says the force points backward. The road supplies it as friction on the tires.` });
  T("2-5", "Elevators and scales", R`A scale, an elevator, "how heavy do you feel".`, [R`Two forces only: normal force up and weight down.`, R`$F_N = m(g + a)$ with up positive.`], 0);
  T("2-5", "Atwood machine", R`Two masses hanging over one pulley.`, [R`One equation for each mass, each positive in the way it moves.`, R`Add them so the tension cancels.`, R`Go back for the tension.`], 1);
  T("2-5", "Find an unknown mass from the motion", R`The acceleration is known and a mass is missing.`, [R`Write the same equations.`, R`Collect the unknown mass on one side.`], {
    q: R`An Atwood machine has a 6.0 kg mass on one side and an unknown lighter mass on the other. Released from rest, the 6.0 kg mass falls 1.0 m in 1.0 s. Find the unknown mass.`,
    g: [R`m_2 = \b{6.0~kg}`, R`v_0 = \b{0~m/s}, h = \b{1.0~m}, t = \b{1.0~s}`, G], f: [R`#the mass $m_1$`],
    fbd: () => fbd("the 6.0 kg mass", [["F_g = 60 N", -90, 60, "f-w"], ["F_T = 48 N", 90, 48, "f-t"]]),
    s: [["Acceleration from the motion", R`\p{h = \frac{1}{2}at^2}`, R`a = \frac{2(\b{1.0~m})}{(\b{1.0~s})^2} = 2.0~m/s²`], ["Tension from the known mass", R`\p{m_2g − F_T = m_2a}`, R`F_T = (\b{6.0~kg})(\b{10~m/s²} − 2.0~m/s²) = 48~N`], ["Unknown mass from the other side", R`\p{F_T − m_1g = m_1a}`, R`\p{m_1 = \frac{F_T}{g + a}}`, R`\r{m_1} = \frac{48~N}{\b{10~m/s²} + 2.0~m/s²} = 4.0~kg`]],
    a: R`$m_1 = 4.0~kg$`, w: R`The rope makes both sides share one tension and one acceleration, so what you learn from one mass can be used on the other.` });
  T("2-5", "Table and hanging block", R`One block on a table, one over the edge.`, [R`The hanging weight is the only thing driving the motion.`, R`Subtract friction, divide by the total mass.`], 2);
  T("2-5", "Ramp and hanging block, no friction", R`One block on a smooth slope, one over the pulley.`, [R`Compare $m_2g$ with $m_1g \sinθ$ to see which way it goes.`, R`Divide the difference by the total mass.`], 3);
  T("2-5", "Ramp and hanging block with friction", R`The same picture with $μ$ given. It may not move at all.`, [R`Find the driving difference without friction.`, R`Compare it with the static limit. If it is smaller, nothing moves.`, R`If it moves, kinetic friction points against the motion.`], {
    q: R`A 5.0 kg block on a 37° ramp is tied over a pulley to a hanging 6.0 kg block. μs = 0.50 and μk = 0.25. They are released from rest. Find (a) whether they move, (b) the acceleration and (c) the tension. Use sin 37° = 0.60 and cos 37° = 0.80.`,
    g: [R`m_1 = \b{5.0~kg}\t{ on the ramp}`, R`m_2 = \b{6.0~kg}\t{ hanging}`, R`μ_s = \b{0.50}, μ_k = \b{0.25}`, R`θ = \b{37°}`, G], f: [R`#(a) does it move?  (b) $a$  (c) $F_T$`],
    fbd: () => fbd("the block on the ramp", [["F_g = 50 N", -90, 50, "f-w"], ["F_N = 40 N", 127, 40, "f-n"], ["F_T = 49 N", 37, 49.1, "f-t"], ["F_f = 10 N", 217, 10, "f-f", { lx: -8, ly: 14, a: "end" }]], { ramp: 37 }),
    s: [["(a) Which way does it want to go?", R`m_2g = (\b{6.0~kg})(\b{10~m/s²}) = 60~N`, R`m_1g \sinθ = (\b{5.0~kg})(\b{10~m/s²})(\b{0.60}) = 30~N`, R`\t{difference} = 60~N − 30~N = 30~N\t{, up the ramp}`], ["Compare with the static limit", R`\p{F_{fs,max} = μ_sm_1g \cosθ}`, R`F_{fs,max} = (\b{0.50})(\b{5.0~kg})(\b{10~m/s²})(\b{0.80}) = 20~N`, R`#30 N is more than 20 N, so it moves.`], ["(b) Kinetic friction, then the whole system", R`\p{F_{fk} = μ_km_1g \cosθ}`, R`F_{fk} = (\b{0.25})(\b{5.0~kg})(\b{10~m/s²})(\b{0.80}) = 10~N`, R`\p{a = \frac{m_2g − m_1g \sinθ − F_{fk}}{m_1 + m_2}}`, R`\r{a} = \frac{60~N − 30~N − 10~N}{\b{5.0~kg} + \b{6.0~kg}} = 1.82~m/s²`], ["(c) The hanging block", R`\p{F_T = m_2(g − a)}`, R`\r{F_T} = (\b{6.0~kg})(\b{10~m/s²} − 1.82~m/s²) = 49~N`]],
    a: R`(a) Yes, up the ramp. (b) $a = 1.8~m/s²$. (c) $F_T = 49~N$`, w: R`Here friction only resists sliding between the block and the ramp. First see which way things would go without it, then let friction argue against that.` });
  T("2-5", "Two blocks on two ramps", R`A rope over the top of a double slope.`, [R`Each block pulls with its own $mg \sinθ$.`, R`Bigger pull wins. Divide the difference by the total mass.`], {
    q: R`A 4.0 kg block on a frictionless 30° ramp is tied over a pulley to a 5.0 kg block on a frictionless 53° ramp on the other side. Find (a) the acceleration and (b) the tension. Use sin 53° = 0.80.`,
    g: [R`m_1 = \b{4.0~kg}\t{ at }\b{30°}`, R`m_2 = \b{5.0~kg}\t{ at }\b{53°}`, R`#no friction`, G], f: [R`#(a) $a$  (b) $F_T$`],
    fbd: () => fbd("the 4.0 kg block", [["F_g = 40 N", -90, 40, "f-w"], ["F_N = 35 N", 120, 34.6, "f-n"], ["F_T = 29 N", 30, 28.9, "f-t"]], { ramp: 30 }),
    s: [["Each block's pull along its ramp", R`m_1g \sinθ_1 = (\b{4.0~kg})(\b{10~m/s²}) \sin\b{30°} = 20~N`, R`m_2g \sinθ_2 = (\b{5.0~kg})(\b{10~m/s²})(\b{0.80}) = 40~N`], ["(a) The whole system", R`\p{a = \frac{m_2g \sinθ_2 − m_1g \sinθ_1}{m_1 + m_2}}`, R`\r{a} = \frac{40~N − 20~N}{\b{4.0~kg} + \b{5.0~kg}} = 2.22~m/s²`], ["(b) The 4.0 kg block", R`\p{F_T = m_1g \sinθ_1 + m_1a}`, R`\r{F_T} = 20~N + (\b{4.0~kg})(2.22~m/s²) = 29~N`]],
    a: R`(a) $a = 2.2~m/s²$, with the 5.0 kg block sliding down. (b) $F_T = 29~N$`, w: R`Follow the rope as if it were one straight line. Then it is an Atwood machine with smaller weights.` });

  /* ===== 2.6 ===== */
  T("2-6", "Force between two masses", R`Two masses and a distance. Often with powers of ten.`, [R`Use the distance between centers.`, R`Multiply the front numbers and the powers separately.`, R`Square the distance.`], {
    q: R`Two 50 kg students stand with their centers 1.0 m apart. (a) Find the gravitational force between them. (b) Compare it with the weight of one student.`,
    g: [R`m_1 = m_2 = \b{50~kg}`, R`r = \b{1.0~m}`, R`G = \b{6.67 × 10^{−11}~N·m²/kg²}`, G], f: [R`#(a) $F_g$ between them  (b) the ratio`],
    fbd: () => fbd("one student (the other is to the right)", [["F_g = 500 N", -90, 500, "f-w"], ["F_N = 500 N", 90, 500, "f-n"]], { cap: "Forces on one student. The pull of the other is far too small to draw." }),
    s: [["(a) Newton's law of gravitation", R`\p{F_g = \frac{Gm_1m_2}{r^2}}`, R`\r{F_g} = \frac{(\b{6.67 × 10^{−11}~N·m²/kg²})(\b{50~kg})(\b{50~kg})}{(\b{1.0~m})^2} = 1.7 × 10^{−7}~N`], ["(b) Compare with the weight", R`\p{F_g = mg}`, R`F_g = (\b{50~kg})(\b{10~m/s²}) = 500~N`, R`\frac{500~N}{1.67 × 10^{−7}~N} = 3.0 × 10^{9}`]],
    a: R`(a) $1.7 × 10^{−7}~N$. (b) The weight is about 3 billion times larger`, w: R`$G$ is tiny, so gravity only matters when at least one of the objects is enormous, like a planet.` });
  T("2-6", "Field strength and weight on a planet", R`A planet's mass and radius are given.`, [R`$g = GM/r²$ with $r$ from the center.`, R`Weight is $m$ times that $g$. Mass does not change.`], 0);
  T("2-6", "Ratios: change the mass or the distance", R`"How many times", no real data.`, [R`Mass factor goes on top as it is.`, R`Distance factor goes on the bottom, squared.`], 1);
  T("2-6", "At what distance is gravity weaker by some factor?", R`The field or force is known and the distance is wanted.`, [R`Set up $g/g_0 = (R/r)²$.`, R`Take the square root before solving.`, R`Subtract the radius to get a height.`], {
    q: R`At what height above Earth's surface is the gravitational field strength one ninth of its surface value? Give your answer in Earth radii, then in meters. Earth's radius is 6.37 × 10⁶ m.`,
    g: [R`\frac{g}{g_0} = \b{\frac{1}{9}}`, R`R = \b{6.37 × 10^{6}~m}`], f: [R`#the height $h$`],
    s: [["Write the ratio of the fields", R`\p{\frac{g}{g_0} = (\frac{R}{r})^2}`], ["Take the square root", R`\frac{R}{r} = \sqrt{\b{\frac{1}{9}}} = \frac{1}{3}`, R`r = 3R`], ["Subtract one radius", R`\p{h = r − R}`, R`\r{h} = 3R − R = 2R`, R`\r{h} = 2(\b{6.37 × 10^{6}~m}) = 1.27 × 10^{7}~m`]],
    a: R`$h = 2R = 1.27 × 10^{7}~m$`, w: R`Three times as far from the center gives $1/3² = 1/9$. But you were already one radius from the center, so the climb is only two.` });
  T("2-6", "Where two pulls cancel", R`A point between two planets or stars where the net force is zero.`, [R`Set the two pulls equal in size.`, R`The small mass and G cancel.`, R`Square-root both sides.`], {
    q: R`Star B has 4 times the mass of star A. They are 9.0 × 10⁹ m apart. How far from A is the point between them where a spaceship feels no net gravity?`,
    g: [R`M_B = \b{4}M_A`, R`d = \b{9.0 × 10^{9}~m}`], f: [R`#the distance $x$ from A`],
    fbd: () => fbd("the ship (A on the left, B on the right)", [["pull of A", 180, 10, "f-w"], ["pull of B", 0, 10, "f-w"]]),
    s: [["Set the pulls equal", R`\p{\frac{GM_Am}{x^2} = \frac{GM_Bm}{(d − x)^2}}`], [R`Cancel $G$ and $m$, use $M_B = 4M_A$, and take the root`, R`(d − x)^2 = \b{4}x^2`, R`d − x = 2x`], ["Solve", R`\r{x} = \frac{d}{3} = \frac{\b{9.0 × 10^{9}~m}}{3} = 3.0 × 10^{9}~m`]],
    a: R`$x = 3.0 × 10^{9}~m$ from A, the smaller star`, w: R`At that point the ship is twice as far from B, so B's pull is cut by 4, which exactly undoes its 4 times larger mass.` });
  T("2-6", "Apparent weight and weightlessness", R`"Feels", "scale reads", "weightless", astronauts, falling elevators.`, [R`Apparent weight is the normal force, not the gravitational force.`, R`Weightless means $F_N = 0$, not $F_g = 0$.`], {
    q: R`A 70 kg astronaut floats inside a station where the gravitational field strength is 8.7 N/kg. Find (a) the gravitational force on the astronaut, (b) the astronaut's acceleration and (c) what a scale under their feet would read.`,
    g: [R`m = \b{70~kg}`, R`g_{orbit} = \b{8.7~N/kg}`, R`#floating, touching nothing`], f: [R`#(a) $F_g$  (b) $a$  (c) $F_N$`],
    fbd: () => fbd("the astronaut", [["F_g = 609 N", -90, 609, "f-w"]], { cap: "Gravity is the only force, and it is not small" }),
    s: [["(a) Gravity is still there", R`\p{F_g = mg_{orbit}}`, R`\r{F_g} = (\b{70~kg})(\b{8.7~N/kg}) = 609~N`], ["(b) It is the only force", R`\p{a = \frac{F_g}{m}}`, R`\r{a} = \frac{609~N}{\b{70~kg}} = 8.7~m/s²`], ["(c) Station and astronaut accelerate together, so nothing presses", R`\p{F_g − F_N = ma}`, R`\r{F_N} = 609~N − (\b{70~kg})(8.7~m/s²) = 0~N`]],
    a: R`(a) $609~N$. (b) $8.7~m/s²$ toward Earth. (c) $0~N$`, w: R`The astronaut and the station are both falling around Earth at the same rate. You feel weight only when something pushes back on you.` });
  T("2-6", "Inertial and gravitational mass", R`"How could you measure the mass...", with or without gravity.`, [R`Gravitational mass: weigh it, $m = F_g/g$, at rest.`, R`Inertial mass: push it, $m = F/a$. Works without gravity.`], {
    q: R`An object hangs at rest from a spring scale that reads 30 N. On a frictionless level table, a 12 N push gives the same object 4.0 m/s². Find its gravitational mass and its inertial mass.`,
    g: [R`F_g = \b{30~N}`, R`F = \b{12~N}, a = \b{4.0~m/s²}`, G], f: [R`#both masses`],
    fbd: () => fbd("the object on the table", [["F_g = 30 N", -90, 30, "f-w"], ["F_N = 30 N", 90, 30, "f-n"], ["push = 12 N", 0, 12, "f-t"]]),
    s: [["Gravitational mass, from the scale", R`\p{m = \frac{F_g}{g}}`, R`\r{m_{grav}} = \frac{\b{30~N}}{\b{10~N/kg}} = 3.0~kg`], ["Inertial mass, from the push", R`\p{m = \frac{F}{a}}`, R`\r{m_{inertial}} = \frac{\b{12~N}}{\b{4.0~m/s²}} = 3.0~kg`]],
    a: R`Both are $3.0~kg$`, w: R`One measures how hard gravity pulls and the other how hard it is to accelerate. Every experiment ever done finds them equal, which is why all objects fall together.` });
})();

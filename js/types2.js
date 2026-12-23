/* types2.js: every problem type for topics 2.7 to 3.5. Same format as types1.js. */
(function () {
  "use strict";
  const T = window.addType, { svg, plot, poly, area, fbd, bars, circ, line, txt } = D;
  const G = R`g = \b{10~m/s²}`;

  /* ===== 2.7 ===== */
  T("2-7", "Does it move? Static or kinetic", R`A push on an object at rest, with $μ_s$ and $μ_k$ given.`, [R`Find the static limit $μ_sF_N$.`, R`Push at or below the limit: friction equals the push and $a = 0$.`, R`Push above it: use $μ_kF_N$.`], 0);
  T("2-7", "Sliding to a stop", R`A block already moving on a rough level floor with nothing pushing it.`, [R`Friction is the net force, so $a = μ_kg$ backward.`, R`Then the motion equation without time.`], {
    q: R`A 3.0 kg box slides onto a rough level floor at 6.0 m/s and stops after 4.5 m. (a) Find the coefficient of kinetic friction. (b) How far would a 6.0 kg box slide at the same starting speed on the same floor?`,
    g: [R`m = \b{3.0~kg}`, R`v_0 = \b{6.0~m/s}, v = \b{0~m/s}`, R`Δx = \b{4.5~m}`, G], f: [R`#(a) $μ_k$  (b) the distance for 6.0 kg`],
    fbd: () => fbd("the box (moving right)", [["F_g = 30 N", -90, 30, "f-w"], ["F_N = 30 N", 90, 30, "f-n"], ["F_f = 12 N", 180, 12, "f-f"]]),
    s: [["Acceleration from the motion", R`\p{a = \frac{v^2 − v_0^2}{2Δx}}`, R`a = \frac{0 − (\b{6.0~m/s})^2}{2(\b{4.5~m})} = −4.0~m/s²`], ["(a) Friction is the only horizontal force", R`\p{μ_kmg = ma}\t{ (sizes), so }\p{μ_k = \frac{a}{g}}`, R`\r{μ_k} = \frac{4.0~m/s²}{\b{10~m/s²}} = 0.40`], ["(b) The mass cancelled", R`\r{Δx} = 4.5~m`]],
    a: R`(a) $μ_k = 0.40$. (b) The same, $4.5~m$`, w: R`A heavier box has more friction and is harder to slow, by the same factor.` });
  T("2-7", "Angled pull with friction", R`A rope at an angle on a rough floor.`, [R`Split the pull.`, R`Normal force first, because friction needs it.`, R`Then the horizontal equation.`], {
    q: R`A 10 kg sled is pulled across level ground by a 50 N rope at 37° above the horizontal. μk = 0.20. Find (a) the friction force and (b) the acceleration. Use sin 37° = 0.60 and cos 37° = 0.80.`,
    g: [R`m = \b{10~kg}`, R`F_T = \b{50~N}\t{ at }\b{37°}`, R`μ_k = \b{0.20}`, G], f: [R`#(a) $F_{fk}$  (b) $a$`],
    fbd: () => fbd("the sled", [["F_g = 100 N", -90, 100, "f-w"], ["F_N = 70 N", 90, 70, "f-n"], ["F_T = 50 N", 37, 50, "f-t"], ["F_f = 14 N", 180, 14, "f-f"]]),
    s: [["Normal force", R`\p{F_N = mg − F_T \sinθ}`, R`F_N = (\b{10~kg})(\b{10~m/s²}) − (\b{50~N})(\b{0.60}) = 70~N`], ["(a) Friction", R`\p{F_{fk} = μ_kF_N}`, R`\r{F_{fk}} = (\b{0.20})(70~N) = 14~N`], ["(b) Horizontal", R`\p{a = \frac{F_T \cosθ − F_{fk}}{m}}`, R`\r{a} = \frac{(\b{50~N})(\b{0.80}) − 14~N}{\b{10~kg}} = 2.6~m/s²`]],
    a: R`(a) $14~N$. (b) $a = 2.6~m/s²$`, w: R`The upward part of the pull lifts some weight off the snow, so friction is less than $μ_kmg$. Using $mg$ for the normal force is the trap.` });
  T("2-7", "Sliding down a rough ramp", R`A block on a slope with friction.`, [R`Compare $mg \sinθ$ with $μ_smg \cosθ$ to see if it slides.`, R`If it slides, $a = g(\sinθ − μ_k \cosθ)$.`], 1);
  T("2-7", "Sent up a ramp, then back down", R`A block kicked up a rough slope.`, [R`On the way up, gravity's part along the ramp and friction both point down the ramp.`, R`At the top, check whether it can hold still.`, R`On the way down, friction flips to point up the ramp.`], {
    q: R`A 2.0 kg block starts up a 37° ramp at 8.0 m/s. μs = 0.40 and μk = 0.25. Find (a) its acceleration going up, (b) how far it goes, (c) whether it slides back and (d) its acceleration coming down. Use sin 37° = 0.60 and cos 37° = 0.80.`,
    g: [R`m = \b{2.0~kg}`, R`v_0 = \b{8.0~m/s}`, R`μ_s = \b{0.40}, μ_k = \b{0.25}`, R`θ = \b{37°}`, G], f: [R`#(a) $a_{up}$  (b) $d$`, R`#(c) does it return?  (d) $a_{down}$`],
    fbd: () => fbd("the block going up", [["F_g = 20 N", -90, 20, "f-w"], ["F_N = 16 N", 127, 16, "f-n"], ["F_f = 4 N", 217, 4, "f-f", { lx: -8, ly: 14, a: "end" }]], { ramp: 37, cap: "Going up: friction points down the ramp" }) + fbd("the block coming down", [["F_g = 20 N", -90, 20, "f-w"], ["F_N = 16 N", 127, 16, "f-n"], ["F_f = 4 N", 37, 4, "f-f"]], { ramp: 37, cap: "Coming down: friction points up the ramp" }),
    s: [["(a) Gravity's part along the ramp and friction both point down the ramp", R`\p{a_{up} = g(\sinθ + μ_k \cosθ)}`, R`\r{a_{up}} = (\b{10~m/s²})[\b{0.60} + (\b{0.25})(\b{0.80})] = 8.0~m/s²`], ["(b) Stopping distance", R`\p{d = \frac{v_0^2}{2a_{up}}}`, R`\r{d} = \frac{(\b{8.0~m/s})^2}{2(8.0~m/s²)} = 4.0~m`], ["(c) Compare at the top", R`mg \sinθ = (\b{2.0~kg})(\b{10~m/s²})(\b{0.60}) = 12~N`, R`μ_smg \cosθ = (\b{0.40})(\b{2.0~kg})(\b{10~m/s²})(\b{0.80}) = 6.4~N`, R`#Gravity's part is larger than friction can match, so it slides back.`], ["(d) Friction flips", R`\p{a_{down} = g(\sinθ − μ_k \cosθ)}`, R`\r{a_{down}} = (\b{10~m/s²})[\b{0.60} − (\b{0.25})(\b{0.80})] = 4.0~m/s²`]],
    a: R`(a) $8.0~m/s²$ down the ramp. (b) $4.0~m$. (c) Yes. (d) $4.0~m/s²$ down the ramp`, w: R`Kinetic friction always points against the sliding, so it switches sides when the block turns around. That gives two different accelerations on one ramp.` });
  T("2-7", "Measure μ with a ramp", R`"The angle at which it starts to slip", or "slides at constant speed".`, [R`Just about to slip: $μ_s = \tanθ$.`, R`Sliding at constant speed: $μ_k = \tanθ$.`], {
    q: R`A phone on a tilting book starts to slip at 31°. After a tap, it slides at a steady speed when the book is at 22°. Find both coefficients of friction.`,
    g: [R`θ_{slip} = \b{31°}`, R`θ_{steady} = \b{22°}`], f: [R`#$μ_s$ and $μ_k$`],
    fbd: () => fbd("the phone", [["F_g", -90, 100, "f-w"], ["F_N", 121, 86, "f-n"], ["F_f", 31, 52, "f-f"]], { ramp: 31, cap: "Forces on the phone just before it slips" }),
    s: [["Both cases have zero acceleration", R`\p{mg \sinθ = μmg \cosθ}`, R`\p{μ = \tanθ}`], ["Static, from the slip angle", R`\r{μ_s} = \tan\b{31°} = 0.60`], ["Kinetic, from the steady slide", R`\r{μ_k} = \tan\b{22°} = 0.40`]],
    a: R`$μ_s = 0.60$ and $μ_k = 0.40$`, w: R`You did not need the phone's mass or $g$. That is why this is a favorite lab: one protractor does the whole job.` });
  T("2-7", "Pressed against a wall", R`A block held on a vertical surface by a sideways push.`, [R`The push sets the normal force.`, R`Friction points up and must match the weight.`], {
    q: R`You press a 1.5 kg book against a wall. μs = 0.40. (a) What is the smallest push that holds it? (b) If you push with 60 N, what is the friction force?`,
    g: [R`m = \b{1.5~kg}`, R`μ_s = \b{0.40}`, G], f: [R`#(a) $F_{min}$  (b) $F_f$ when the push is 60 N`],
    fbd: () => fbd("the book in (a)", [["F_g = 15 N", -90, 15, "f-w"], ["F_f = 15 N", 90, 15, "f-f", { lx: 0, ly: -10, a: "middle" }], ["push = 37.5 N", 0, 37.5, "f-t"], ["F_N = 37.5 N", 180, 37.5, "f-n"]], { cap: "Forces on the book in (a). The wall is on the right." }),
    s: [["(a) Horizontal: the wall pushes back as hard as you push", R`\p{F_N = F}`], ["Vertical: friction holds the weight, at its maximum", R`\p{μ_sF = mg}`, R`\p{F_{min} = \frac{mg}{μ_s}}`, R`\r{F_{min}} = \frac{(\b{1.5~kg})(\b{10~m/s²})}{\b{0.40}} = 37.5~N`], ["(b) Friction gives only what is needed", R`F_{fs,max} = (\b{0.40})(\b{60~N}) = 24~N`, R`\r{F_f} = mg = 15~N`]],
    a: R`(a) $F_{min} = 37.5~N$. (b) $F_f = 15~N$, up`, w: R`Pushing harder raises the limit, not the friction. The friction stays equal to the weight.` });
  T("2-7", "Boxes on a truck, or stacked blocks", R`One object rides on another, and the question is when it slips.`, [R`Friction from below is the only horizontal force on the top object.`, R`Its greatest acceleration is $μ_sg$.`, R`If they move together, treat them as one system.`], {
    q: R`A 2.0 kg block sits on a 6.0 kg block on a frictionless floor. Between the blocks μs = 0.50. You push the bottom block. (a) What is the greatest push that keeps them together? (b) With a push of 24 N, what is the friction on the top block?`,
    g: [R`m_{top} = \b{2.0~kg}`, R`m_{bottom} = \b{6.0~kg}`, R`μ_s = \b{0.50}`, G], f: [R`#(a) $F_{max}$  (b) $F_f$ when the push is 24 N`],
    fbd: () => fbd("the top block in (a)", [["F_g = 20 N", -90, 20, "f-w"], ["F_N = 20 N", 90, 20, "f-n"], ["F_f = 10 N", 0, 10, "f-f"]], { cap: "Forces on the top block in (a). Friction points forward." }),
    s: [["(a) Greatest acceleration for the top block", R`\p{μ_sm_{top}g = m_{top}a_{max}}`, R`a_{max} = (\b{0.50})(\b{10~m/s²}) = 5.0~m/s²`], ["Push needed for both blocks", R`\p{F_{max} = (m_{top} + m_{bottom})a_{max}}`, R`\r{F_{max}} = (\b{2.0~kg} + \b{6.0~kg})(5.0~m/s²) = 40~N`], ["(b) 24 N is below that, so they move together", R`a = \frac{\b{24~N}}{\b{2.0~kg} + \b{6.0~kg}} = 3.0~m/s²`, R`\p{F_f = m_{top}a}`, R`\r{F_f} = (\b{2.0~kg})(3.0~m/s²) = 6.0~N`]],
    a: R`(a) $F_{max} = 40~N$. (b) $F_f = 6.0~N$, forward`, w: R`Nothing touches the top block except the bottom one, so friction has to be what speeds it up. It gives only as much as is needed.` });

  /* ===== 2.8 ===== */
  T("2-8", "Hanging mass on a spring", R`A natural length, a stretched length and a mass at rest.`, [R`Stretch = length now − natural length.`, R`At rest: $kΔx = mg$.`, R`If it accelerates, use $kΔx − mg = ma$.`], 0);
  T("2-8", "Block released from a spring", R`A squeezed spring pushes a block sideways, or a stretched one pulls it.`, [R`Force from $kΔx$ at that instant.`, R`Then $a = F/m$. It changes as the spring relaxes.`], 1);
  T("2-8", "Find k from a graph", R`Force plotted against stretch, or stretch against force.`, [R`Check which one is on which axis.`, R`$F$ against $Δx$: slope is $k$. $Δx$ against $F$: slope is $1/k$.`], {
    q: R`A student hangs masses from a spring and graphs the force on it against its stretch. Find (a) the spring constant and (b) the stretch when a 1.8 kg mass hangs at rest.`,
    scene: () => { const p = plot({ x: 60, y: 34, w: 380, h: 170, xr: [0, 0.25], yr: [0, 15], xt: [0.05, 0.1, 0.15, 0.2, 0.25], yt: [0, 5, 10, 15], xl: "stretch (m)", yl: "force (N)" }); return svg(480, 260, p.s + line(p.X(0), p.Y(0), p.X(0.25), p.Y(15), "thick") + [[0.05, 3], [0.1, 6], [0.15, 9], [0.2, 12]].map(q => circ(p.X(q[0]), p.Y(q[1]), 5, "dot")).join(""), "Force against stretch: a straight line through the origin and the point 0.20 m, 12 N."); },
    g: [R`\t{a point on the line: }\b{(0.20~m, 12~N)}`, R`m = \b{1.8~kg}`, G], f: [R`#(a) $k$  (b) $Δx$`],
    fbd: () => fbd("the hanging mass", [["F_g = 18 N", -90, 18, "f-w"], ["F_s = 18 N", 90, 18, "f-t"]]),
    s: [["(a) The slope of force against stretch is k", R`\p{k = \frac{ΔF}{Δx}}`, R`\r{k} = \frac{\b{12~N} − 0~N}{\b{0.20~m} − 0~m} = 60~N/m`], ["(b) At rest, the spring force equals the weight", R`\p{Δx = \frac{mg}{k}}`, R`\r{Δx} = \frac{(\b{1.8~kg})(\b{10~m/s²})}{60~N/m} = 0.30~m`]],
    a: R`(a) $k = 60~N/m$. (b) $Δx = 0.30~m$`, w: R`Using the slope of the best-fit line is better than one data point, because it averages out the measuring errors.` });
  T("2-8", "Spring holding a block on a ramp", R`A spring along a slope with a block at rest.`, [R`Only $mg \sinθ$ pulls along the ramp.`, R`Set it equal to $kΔx$.`], {
    q: R`A 4.0 kg block rests on a frictionless 30° ramp, held by a spring along the ramp with k = 250 N/m. (a) How far is the spring stretched? (b) The block is pulled 0.050 m farther down and let go. What is its acceleration at that instant?`,
    g: [R`m = \b{4.0~kg}`, R`θ = \b{30°}`, R`k = \b{250~N/m}`, G], f: [R`#(a) $Δx$  (b) $a$ at release`],
    fbd: () => fbd("the block at rest", [["F_g = 40 N", -90, 40, "f-w"], ["F_N = 35 N", 120, 34.6, "f-n"], ["F_s = 20 N", 30, 20, "f-t"]], { ramp: 30 }),
    s: [["(a) Balance along the ramp", R`\p{kΔx = mg \sinθ}`, R`\r{Δx} = \frac{(\b{4.0~kg})(\b{10~m/s²}) \sin\b{30°}}{\b{250~N/m}} = 0.080~m`], ["(b) Spring force with the extra stretch", R`Δx_2 = 0.080~m + \b{0.050~m} = 0.13~m`, R`\p{F_s = kΔx_2}`, R`F_s = (\b{250~N/m})(0.13~m) = 32.5~N`], ["Net force along the ramp", R`\p{a = \frac{F_s − mg \sinθ}{m}}`, R`\r{a} = \frac{32.5~N − 20~N}{\b{4.0~kg}} = 3.1~m/s²`]],
    a: R`(a) $Δx = 0.080~m$. (b) $a = 3.1~m/s²$, up the ramp`, w: R`At equilibrium the spring exactly cancels gravity's part. Pull it farther and only the extra stretch is unbalanced: $(250)(0.050) = 12.5~N$.`.replace("$(250)(0.050) = 12.5~N$", "$(250~N/m)(0.050~m) = 12.5~N$") });
  T("2-8", "Two springs together (a little extra)", R`Springs side by side or end to end. This goes slightly past the exam.`, [R`Side by side: same stretch, add the $k$ values.`, R`End to end: same force, add the stretches.`], {
    q: R`Two springs have k = 200 N/m and k = 300 N/m. A 6.0 kg mass hangs at rest. Find the total stretch (a) with the springs side by side and (b) end to end.`,
    g: [R`k_1 = \b{200~N/m}, k_2 = \b{300~N/m}`, R`m = \b{6.0~kg}`, G], f: [R`#the stretch in each case`],
    fbd: () => fbd("the mass, springs side by side", [["F_g = 60 N", -90, 60, "f-w"], ["F_1 = 24 N", 90, 24, "f-t", { dx: -14, lx: -8, ly: 6, a: "end" }], ["F_2 = 36 N", 90, 36, "f-t", { dx: 14, lx: 10, ly: 6, a: "start" }]]),
    s: [["Weight", R`F_g = (\b{6.0~kg})(\b{10~m/s²}) = 60~N`], ["(a) Side by side", R`\p{k_{both} = k_1 + k_2}`, R`k_{both} = \b{200~N/m} + \b{300~N/m} = 500~N/m`, R`\r{Δx} = \frac{60~N}{500~N/m} = 0.12~m`], ["(b) End to end, each spring carries the full 60 N", R`\p{Δx = \frac{F}{k_1} + \frac{F}{k_2}}`, R`\r{Δx} = \frac{60~N}{\b{200~N/m}} + \frac{60~N}{\b{300~N/m}} = 0.50~m`]],
    a: R`(a) $0.12~m$. (b) $0.50~m$`, w: R`Side by side the springs share the load. End to end nobody shares: each one stretches as if it were alone.` });

  /* ===== 2.9 ===== */
  T("2-9", "Speed, period and centripetal acceleration", R`Revolutions, rpm, seconds per lap.`, [R`Find the period $T$ (time for one lap).`, R`$v = 2πr/T$, then $a_c = v²/r$.`], {
    q: R`A 0.20 kg toy on a string goes around a level frictionless table in a circle of radius 0.50 m, making 30 turns in 60 s. Find (a) the period, (b) the speed, (c) the acceleration and (d) the tension.`,
    g: [R`m = \b{0.20~kg}`, R`r = \b{0.50~m}`, R`\b{30}\t{ turns in }\b{60~s}`], f: [R`#(a) $T$  (b) $v$  (c) $a_c$  (d) $F_T$`],
    fbd: () => fbd("the toy (center is to the right)", [["F_g = 2.0 N", -90, 2, "f-w"], ["F_N = 2.0 N", 90, 2, "f-n"], ["F_T = 0.99 N", 0, 0.99, "f-t"]]),
    s: [["(a) Time for one turn", R`\p{T = \frac{\t{time}}{\t{turns}}}`, R`\r{T} = \frac{\b{60~s}}{\b{30}} = 2.0~s`], ["(b) One circumference per period", R`\p{v = \frac{2πr}{T}}`, R`\r{v} = \frac{2π(\b{0.50~m})}{2.0~s} = 1.57~m/s`], ["(c) Centripetal acceleration", R`\p{a_c = \frac{v^2}{r}}`, R`\r{a_c} = \frac{(1.57~m/s)^2}{\b{0.50~m}} = 4.93~m/s²`], ["(d) Tension is the only force toward the center", R`\p{F_T = ma_c}`, R`\r{F_T} = (\b{0.20~kg})(4.93~m/s²) = 0.99~N`]],
    a: R`(a) $T = 2.0~s$. (b) $v = 1.6~m/s$. (c) $a_c = 4.9~m/s²$, toward the center. (d) $F_T = 0.99~N$`, w: R`The speed never changes, but the direction does, so there is an acceleration and there must be a net force.` });
  T("2-9", "Flat curve", R`A car on a level road, friction does the turning.`, [R`Static friction is the only force toward the center.`, R`At the greatest speed $μ_smg = mv²/r$. Mass cancels.`, R`Take the square root.`], 0);
  T("2-9", "Object on a turntable", R`A coin on a spinning disk. When does it slip?`, [R`Static friction points toward the center.`, R`All points share one period, so use $v = 2πr/T$.`, R`The outer coin slips first.`], {
    q: R`A coin sits 0.10 m from the center of a turntable. μs = 0.36. (a) What is the fastest it can move without slipping? (b) What is the shortest period?`,
    g: [R`r = \b{0.10~m}`, R`μ_s = \b{0.36}`, G], f: [R`#(a) $v_{max}$  (b) $T_{min}$`],
    fbd: () => fbd("the coin (center is to the right)", [["F_g", -90, 100, "f-w"], ["F_N", 90, 100, "f-n"], ["F_f", 0, 36, "f-f"]]),
    s: [["(a) Friction at its maximum does the turning", R`\p{μ_smg = \frac{mv^2}{r}}\t{, so }\p{v^2 = μ_sgr}`, R`\r{v}^2 = (\b{0.36})(\b{10~m/s²})(\b{0.10~m}) = 0.36~m²/s²`, R`\r{v_{max}} = \sqrt{0.36~m²/s²} = 0.60~m/s`], ["(b) Period at that speed", R`\p{T = \frac{2πr}{v}}`, R`\r{T_{min}} = \frac{2π(\b{0.10~m})}{0.60~m/s} = 1.0~s`]],
    a: R`(a) $v_{max} = 0.60~m/s$. (b) $T_{min} = 1.0~s$`, w: R`Friction points inward, not outward. If it runs out, the coin does not fly outward. It moves off nearly straight.` });
  T("2-9", "Banked curve with no friction", R`"Icy", "frictionless bank", "design speed".`, [R`Level axes, because the acceleration is horizontal.`, R`Vertical balance, then the inward equation. Divide them.`], 1);
  T("2-9", "Banked curve with friction (in words)", R`"Which way does friction point?" on a bank. No calculation on the exam.`, [R`At the design speed no friction is needed.`, R`Slower: the car tends to slide down, so friction points up the bank.`, R`Faster: it tends to slide up, so friction points down the bank.`], {
    q: R`A curve is banked so that a car at 20 m/s needs no friction. Which way does static friction on the tires point when the car goes (a) 12 m/s and (b) 28 m/s? Explain.`,
    g: [R`v_{design} = \b{20~m/s}`, R`v_a = \b{12~m/s}, v_b = \b{28~m/s}`], f: [R`#the direction of friction in each case`],
    fbd: () => fbd("the car in (a)", [["F_g", -90, 100, "f-w"], ["F_N", 110, 95, "f-n"], ["F_f", 20, 24, "f-f"]], { ramp: 20, cap: "(a) Too slow: friction points up the bank" }) + fbd("the car in (b)", [["F_g", -90, 100, "f-w"], ["F_N", 110, 118, "f-n", { lx: -10, ly: 6, a: "end" }], ["F_f", 200, 34, "f-f"]], { ramp: 20, max: 118, cap: "(b) Too fast: friction points down the bank" }),
    s: [["What the circle needs", R`\p{F_{needed} = \frac{mv^2}{r}}`, R`#The needed inward force grows with the square of the speed.`], ["(a) Slower than the design speed", R`#The normal force's inward part is more than the circle needs, so the car would slide down the bank. Friction stops that by pointing up the bank.`], ["(b) Faster than the design speed", R`#The normal force's inward part is not enough, so the car would slide up and out. Friction points down the bank and adds to the inward force.`]],
    a: R`(a) Up the bank. (b) Down the bank`, w: R`Ask "which way would it slip on ice?" Static friction points the opposite way.` });
  T("2-9", "Conical pendulum", R`A ball on a string moving in a level circle, or a swing ride.`, [R`The radius is $L \sinθ$, not $L$. On a swing ride, add the distance from the center to where the chain is attached.`, R`Vertical balance gives the tension.`, R`The inward part of the tension gives the speed.`], 3);
  T("2-9", "Vertical circle: tension at the top and bottom", R`A ball on a string, a bucket of water, a loop.`, [R`Positive points at the center each time.`, R`Top: $F_T + mg = mv²/r$. Bottom: $F_T − mg = mv²/r$.`, R`Slowest at the top: $F_T = 0$.`], 2);
  T("2-9", "Over a hill or through a dip", R`Cars on bumps, roller coasters, airplane dives.`, [R`Find where the center is: below a hill, above a dip.`, R`Hill: $mg − F_N = mv²/r$. Dip: $F_N − mg = mv²/r$.`, R`Losing contact means $F_N = 0$.`], {
    q: R`A 1000 kg car drives over a round hill of radius 40 m at 10 m/s, then through a dip of the same radius at the same speed. Find the normal force (a) at the top of the hill and (b) at the bottom of the dip. (c) At what speed would it leave the hill?`,
    g: [R`m = \b{1000~kg}`, R`r = \b{40~m}`, R`v = \b{10~m/s}`, G], f: [R`#(a) $F_N$ on the hill  (b) $F_N$ in the dip`, R`#(c) the speed where contact is lost`],
    fbd: () => fbd("the car on the hill", [["F_g = 10,000 N", -90, 10000, "f-w"], ["F_N = 7500 N", 90, 7500, "f-n"]], { max: 12500, cap: "Top of the hill: weight wins, so the net force is down" }) + fbd("the car in the dip", [["F_g = 10,000 N", -90, 10000, "f-w"], ["F_N = 12,500 N", 90, 12500, "f-n"]], { max: 12500, cap: "Bottom of the dip: the road wins, so the net force is up" }),
    s: [["What the circle needs", R`\p{F_{needed} = \frac{mv^2}{r}}`, R`F_{needed} = \frac{(\b{1000~kg})(\b{10~m/s})^2}{\b{40~m}} = 2500~N`, R`F_g = (\b{1000~kg})(\b{10~m/s²}) = 10,000~N`], ["(a) Hill: the center is below", R`\p{F_N = mg − \frac{mv^2}{r}}`, R`\r{F_N} = 10,000~N − 2500~N = 7500~N`], ["(b) Dip: the center is above", R`\p{F_N = mg + \frac{mv^2}{r}}`, R`\r{F_N} = 10,000~N + 2500~N = 12,500~N`], ["(c) Contact is lost when the normal force is zero", R`\p{mg = \frac{mv^2}{r}}\t{, so }\p{v^2 = gr}`, R`\r{v}^2 = (\b{10~m/s²})(\b{40~m}) = 400~m²/s²`, R`\r{v} = \sqrt{400~m²/s²} = 20~m/s`]],
    a: R`(a) $7500~N$. (b) $12,500~N$. (c) $20~m/s$`, w: R`The net force must point at the center. On the hill gravity has to win, and in the dip the road has to win.` });
  T("2-9", "Stuck to a spinning wall", R`The rotor ride, or a motorcycle inside a drum.`, [R`The normal force points in and does the turning.`, R`Friction points up and holds the weight.`], {
    q: R`Riders stand against the wall of a drum of radius 3.0 m. μs = 0.30. What is the slowest speed, in m/s, that the wall can move so they do not slide down when the floor drops?`,
    g: [R`r = \b{3.0~m}`, R`μ_s = \b{0.30}`, G], f: [R`#the slowest speed $v$`],
    fbd: () => fbd("a rider (center is to the left)", [["F_g", -90, 30, "f-w"], ["F_f", 90, 30, "f-f"], ["F_N", 180, 100, "f-n"]]),
    s: [["The wall's push turns the rider", R`\p{F_N = \frac{mv^2}{r}}`], ["Friction at its maximum holds the weight", R`\p{μ_s\frac{mv^2}{r} = mg}`, R`\p{v^2 = \frac{gr}{μ_s}}`], ["Put the numbers in", R`\r{v}^2 = \frac{(\b{10~m/s²})(\b{3.0~m})}{\b{0.30}} = 100~m²/s²`, R`\r{v} = \sqrt{100~m²/s²} = 10~m/s`]],
    a: R`$v = 10~m/s$`, w: R`Spinning faster presses the riders harder into the wall, which raises the friction limit. The mass cancels, so one speed works for everyone.` });
  T("2-9", "Turning and speeding up at once", R`"Total acceleration", or a car speeding up on a curve.`, [R`$a_c = v²/r$ toward the center.`, R`$a_t = Δv/Δt$ along the path.`, R`They are perpendicular, so use Pythagoras.`], {
    q: R`A car on a circular track of radius 50 m speeds up steadily at 6.0 m/s². What is the size of its total acceleration at the instant its speed is 20 m/s?`,
    g: [R`r = \b{50~m}`, R`a_t = \b{6.0~m/s²}`, R`v = \b{20~m/s}`], f: [R`#the total acceleration $a$`],
    s: [["Toward the center", R`\p{a_c = \frac{v^2}{r}}`, R`a_c = \frac{(\b{20~m/s})^2}{\b{50~m}} = 8.0~m/s²`], ["Combine the two", R`\p{a = \sqrt{a_c^2 + a_t^2}}`, R`\r{a} = \sqrt{(8.0~m/s²)^2 + (\b{6.0~m/s²})^2} = 10~m/s²`]],
    a: R`$a = 10~m/s²$, pointing partly forward and partly toward the center`, w: R`One part changes the direction and the other changes the speed. They never point the same way, so you cannot just add them.` });
  T("2-9", "Satellite speed and period", R`A circular orbit with the planet's mass given.`, [R`Gravity is the only force: $GMm/r² = mv²/r$.`, R`$r$ is from the center.`, R`Then $T = 2πr/v$.`], 4);
  T("2-9", "Compare two orbits (Kepler's third law)", R`Two moons or planets around the same body, no big numbers.`, [R`$(T_2/T_1)² = (r_2/r_1)³$.`, R`Cube the radius ratio, then square-root.`, R`Speed goes as $1/\sqrt{r}$.`], {
    q: R`Moon 2 orbits a planet at 4 times the radius of moon 1. Moon 1 has a period of 3.0 days. Find (a) moon 2's period and (b) how its speed compares with moon 1's.`,
    g: [R`r_2 = \b{4}r_1`, R`T_1 = \b{3.0~days}`], f: [R`#(a) $T_2$  (b) $v_2/v_1$`],
    s: [["(a) Kepler's third law as a ratio", R`\p{(\frac{T_2}{T_1})^2 = (\frac{r_2}{r_1})^3}`, R`(\frac{T_2}{T_1})^2 = (\b{4})^3 = 64`, R`\frac{T_2}{T_1} = \sqrt{64} = 8`, R`\r{T_2} = 8(\b{3.0~days}) = 24~days`], ["(b) Orbital speed", R`\p{v = \sqrt{\frac{GM}{r}}}`, R`\r{\frac{v_2}{v_1}} = \sqrt{\frac{1}{\b{4}}} = 0.50`]],
    a: R`(a) $T_2 = 24~days$. (b) Moon 2 moves at half the speed`, w: R`It has 4 times as far to go at half the speed, so it takes 8 times as long. The two answers check each other.` });
  T("2-9", "Find the planet's mass from an orbit", R`A moon's period and radius are given and the planet's mass is wanted.`, [R`Rearrange Kepler's law for $M$.`, R`Change the period to seconds.`, R`Cube $r$, square $T$.`], {
    q: R`Our Moon orbits Earth at 3.84 × 10⁸ m with a period of 27.3 days. Use this to find Earth's mass.`,
    g: [R`r = \b{3.84 × 10^{8}~m}`, R`T = \b{27.3~days}`, R`G = \b{6.67 × 10^{−11}~N·m²/kg²}`], f: [R`#Earth's mass $M$`],
    fbd: () => fbd("the Moon (Earth is to the left)", [["F_g", 180, 10, "f-w"]], { shape: "ball" }),
    s: [["Period in seconds", R`T = (\b{27.3})(24)(3600~s) = 2.36 × 10^{6}~s`], ["Gravity turns the Moon", R`\p{\frac{GMm}{r^2} = \frac{m4π^2r}{T^2}}`, R`\p{M = \frac{4π^2r^3}{GT^2}}`], ["Put the numbers in", R`\r{M} = \frac{4π^2(\b{3.84 × 10^{8}~m})^3}{(\b{6.67 × 10^{−11}~N·m²/kg²})(2.36 × 10^{6}~s)^2} = 6.0 × 10^{24}~kg`]],
    a: R`$M = 6.0 × 10^{24}~kg$`, w: R`The Moon's own mass cancels, so an orbit tells you about the thing in the middle. This is how we know the masses of planets and stars.` });

  /* ===== 3.1 ===== */
  T("3-1", "Find kinetic energy, or work back to speed", R`Mass, speed and $K$, with one missing.`, [R`$K = \frac{1}{2}mv^2$.`, R`Going back to speed: multiply by 2, divide by $m$, then square-root.`], 0);
  T("3-1", "Compare kinetic energies", R`"How many times", a truck and a car, doubled speed.`, [R`Mass factor counts once.`, R`Speed factor counts twice (squared).`], {
    q: R`Truck T has 4 times the mass of car C. (a) At equal speeds, compare their kinetic energies. (b) How fast must the car go, compared with the truck, to have the same kinetic energy?`,
    g: [R`m_T = \b{4}m_C`], f: [R`#(a) $K_T/K_C$  (b) $v_C/v_T$`],
    s: [["(a) Same speed", R`\p{K = \frac{1}{2}mv^2}`, R`\r{\frac{K_T}{K_C}} = \frac{\frac{1}{2}(\b{4}m_C)v^2}{\frac{1}{2}m_Cv^2} = 4`], ["(b) Same kinetic energy", R`\frac{1}{2}m_Cv_C^2 = \frac{1}{2}(\b{4}m_C)v_T^2`, R`v_C^2 = 4v_T^2`, R`\r{\frac{v_C}{v_T}} = \sqrt{4} = 2`]],
    a: R`(a) The truck has 4 times as much. (b) The car must go twice as fast`, w: R`Speed is squared, so a factor of 2 in speed makes up for a factor of 4 in mass.` });

  /* ===== 3.2 ===== */
  T("3-2", "Work at different angles", R`"How much work does each force do?"`, [R`Find the angle between the force and the motion.`, R`$W = Fd \cosθ$: positive forward, zero sideways, negative backward.`], {
    q: R`A waiter carries a 2.0 kg tray 8.0 m across a level room at a steady speed, then lifts it 0.50 m straight up at a steady speed. How much work does the waiter do on the tray (a) while crossing the room and (b) while lifting? (c) How much does gravity do while lifting?`,
    g: [R`m = \b{2.0~kg}`, R`d = \b{8.0~m}\t{ level, then }\b{0.50~m}\t{ up}`, G], f: [R`#(a) $W$ crossing  (b) $W$ lifting  (c) $W_g$ lifting`],
    fbd: () => fbd("the tray", [["F_g = 20 N", -90, 20, "f-w"], ["waiter = 20 N", 90, 20, "f-t"]]),
    s: [["The waiter holds up the weight", R`\p{F = mg}`, R`F = (\b{2.0~kg})(\b{10~m/s²}) = 20~N`], ["(a) The force is up and the motion is sideways", R`\p{W = Fd \cosθ}`, R`\r{W} = (20~N)(\b{8.0~m}) \cos90° = 0~J`], ["(b) Force and motion both up", R`\r{W} = (20~N)(\b{0.50~m}) \cos0° = 10~J`], ["(c) Gravity points down, motion up", R`\r{W_g} = (20~N)(\b{0.50~m}) \cos180° = −10~J`]],
    a: R`(a) $0~J$. (b) $10~J$. (c) $−10~J$`, w: R`Carrying feels like effort, but in physics work needs a force along the motion. While lifting, the two works cancel because the speed does not change.` });
  T("3-2", "Net work and the change in speed", R`Several forces, a distance and a speed. No time.`, [R`Find the work of each force.`, R`Add them: $W_{net} = ΔK$.`, R`Solve for the speed. Square root at the end.`], 0);
  T("3-2", "Work from a force graph", R`Force against position.`, [R`Work is the area.`, R`Break it into rectangles and triangles.`, R`Area below the axis is negative.`], 1);
  T("3-2", "Stopping distance from energy", R`"How far does it slide?" with speeds and a force.`, [R`The stopping force does negative work equal to all of $K$.`, R`$Fd = \frac{1}{2}mv_0^2$. Doubling the speed takes 4 times the distance.`], {
    q: R`A 1000 kg car at 20 m/s stops in 40 m. (a) Find the average braking force. (b) With the same force, how far does it take to stop from 30 m/s?`,
    g: [R`m = \b{1000~kg}`, R`v_0 = \b{20~m/s}, d = \b{40~m}`, R`v_{0,new} = \b{30~m/s}`], f: [R`#(a) $F$  (b) the new distance`],
    fbd: () => fbd("the car (moving right)", [["F_g = 10,000 N", -90, 10, "f-w"], ["F_N = 10,000 N", 90, 10, "f-n"], ["F_f = 5000 N", 180, 5, "f-f"]]),
    s: [["(a) Work-energy theorem", R`\p{−Fd = 0 − \frac{1}{2}mv_0^2}`, R`\p{F = \frac{mv_0^2}{2d}}`, R`\r{F} = \frac{(\b{1000~kg})(\b{20~m/s})^2}{2(\b{40~m})} = 5000~N`], ["(b) Distance goes as speed squared", R`\p{\frac{d_{new}}{d} = (\frac{v_{0,new}}{v_0})^2}`, R`\r{d_{new}} = (\b{40~m})(\frac{\b{30~m/s}}{\b{20~m/s}})^2 = 90~m`]],
    a: R`(a) $F = 5000~N$. (b) $90~m$`, w: R`The brakes remove a fixed amount of energy per meter. One and a half times the speed is 2.25 times the energy, so 2.25 times the meters.` });
  T("3-2", "Work by gravity on a slope", R`A slide, a hill, or "which path does more work".`, [R`Only the vertical change matters: $W_g = −mgΔy$.`, R`The normal force does no work.`], {
    q: R`A 25 kg child goes down a frictionless slide that is 6.0 m long and 3.0 m high. Another child of the same mass climbs down a 3.0 m ladder beside it. Compare the work gravity does on each, and find it.`,
    g: [R`m = \b{25~kg}`, R`d = \b{6.0~m}`, R`h = \b{3.0~m}`, G], f: [R`#$W_g$ on each path`],
    fbd: () => fbd("the child on the slide", [["F_g = 250 N", -90, 250, "f-w"], ["F_N = 217 N", 60, 216.5, "f-n"]], { ramp: -30 }),
    s: [["On the slide", R`\p{\sinθ = \frac{h}{d}}`, R`\sinθ = \frac{\b{3.0~m}}{\b{6.0~m}} = 0.50`, R`\p{W_g = (mg \sinθ)d}`, R`\r{W_g} = (\b{25~kg})(\b{10~m/s²})(0.50)(\b{6.0~m}) = 750~J`], ["On the ladder", R`\p{W_g = mgh}`, R`\r{W_g} = (\b{25~kg})(\b{10~m/s²})(\b{3.0~m}) = 750~J`]],
    a: R`$750~J$ on both paths`, w: R`The slide is twice as long, but only half of the weight points along it. Gravity is conservative: only the start and end heights count.` });

  /* ===== 3.3 ===== */
  T("3-3", "Potential energy gained by lifting", R`Something is raised, straight up or on a slope.`, [R`Pick a zero level.`, R`Use the vertical height, not the length of the slope.`], 0);
  T("3-3", "Energy stored in a spring", R`$k$ and a stretch, often doubled.`, [R`$U_s = \frac{1}{2}k(Δx)^2$, with $Δx$ from the natural length.`, R`Twice the stretch is 4 times the energy.`], 1);
  T("3-3", "Choosing the zero level", R`A question about whether $U$ can be negative, or two people with different answers.`, [R`Compute $U$ from each zero.`, R`Compare the changes. They always agree.`], {
    q: R`A 2.0 kg book falls from a 3.0 m shelf to a 1.0 m table. Find its change in potential energy (a) with zero at the floor and (b) with zero at the shelf.`,
    g: [R`m = \b{2.0~kg}`, R`y_1 = \b{3.0~m}, y_2 = \b{1.0~m}\t{ above the floor}`, G], f: [R`#$ΔU_g$ with each zero`],
    s: [["(a) Zero at the floor", R`\p{U = mgy}`, R`U_1 = (\b{2.0~kg})(\b{10~m/s²})(\b{3.0~m}) = 60~J`, R`U_2 = (\b{2.0~kg})(\b{10~m/s²})(\b{1.0~m}) = 20~J`, R`\r{ΔU} = 20~J − 60~J = −40~J`], ["(b) Zero at the shelf", R`U_1 = 0~J`, R`U_2 = (\b{2.0~kg})(\b{10~m/s²})(−2.0~m) = −40~J`, R`\r{ΔU} = −40~J − 0~J = −40~J`]],
    a: R`$ΔU_g = −40~J$ both ways`, w: R`Negative potential energy just means "below my zero". Only differences show up as real motion.` });
  T("3-3", "Gravitational energy far from a planet", R`Heights that are not small next to the planet's radius.`, [R`Use $U = −GMm/r$ with $r$ from the center.`, R`$mgh$ only works near the ground.`, R`Farther away means less negative, which is more.`], {
    q: R`A 500 kg probe is raised from Earth's surface to a height of one Earth radius. Find the change in gravitational potential energy (a) correctly and (b) with $mgh$. Earth: M = 5.97 × 10²⁴ kg, R = 6.37 × 10⁶ m.`,
    g: [R`m = \b{500~kg}`, R`M = \b{5.97 × 10^{24}~kg}`, R`r_1 = R = \b{6.37 × 10^{6}~m}, r_2 = 2R`, R`G = \b{6.67 × 10^{−11}~N·m²/kg²}`, G], f: [R`#$ΔU$ both ways`],
    s: [["(a) Energy at the surface", R`\p{U = −\frac{GMm}{r}}`, R`U_1 = −\frac{(\b{6.67 × 10^{−11}~N·m²/kg²})(\b{5.97 × 10^{24}~kg})(\b{500~kg})}{\b{6.37 × 10^{6}~m}} = −3.126 × 10^{10}~J`], ["Twice the distance is half the size", R`U_2 = \frac{−3.126 × 10^{10}~J}{2} = −1.563 × 10^{10}~J`, R`\r{ΔU} = −1.563 × 10^{10}~J − (−3.126 × 10^{10}~J) = 1.56 × 10^{10}~J`], ["(b) The close-up formula", R`\p{ΔU = mgh}`, R`ΔU = (\b{500~kg})(\b{10~m/s²})(\b{6.37 × 10^{6}~m}) = 3.2 × 10^{10}~J`]],
    a: R`(a) $1.6 × 10^{10}~J$. (b) $mgh$ gives $3.2 × 10^{10}~J$, twice too much`, w: R`Gravity gets weaker on the way up, so climbing costs less than $mgh$ says. That formula treats $g$ as constant.` });

  /* ===== 3.4 ===== */
  T("3-4", "Coaster or slide with no friction", R`Heights and speeds, "frictionless".`, [R`Pick two moments.`, R`$K_1 + U_1 = K_2 + U_2$. Mass cancels.`, R`Square root at the end.`], 0);
  T("3-4", "Pendulum", R`A bob on a string released at an angle.`, [R`Drop height is $L − L \cosθ$.`, R`Energy for the speed.`, R`Circular motion at the bottom for the tension.`], {
    q: R`A 0.50 kg bob on a 2.0 m string is released from rest 60° from the vertical. Find (a) its speed at the bottom and (b) the tension there.`,
    g: [R`m = \b{0.50~kg}`, R`L = \b{2.0~m}`, R`θ = \b{60°}`, G], f: [R`#(a) $v$  (b) $F_T$`],
    fbd: () => fbd("the bob at the bottom", [["F_g = 5.0 N", -90, 5, "f-w"], ["F_T = 10 N", 90, 10, "f-t"]], { shape: "ball" }),
    s: [["Height it drops", R`\p{h = L − L \cosθ}`, R`h = \b{2.0~m} − (\b{2.0~m}) \cos\b{60°} = 1.0~m`], ["(a) Energy", R`\p{mgh = \frac{1}{2}mv^2}\t{, so }\p{v^2 = 2gh}`, R`\r{v}^2 = 2(\b{10~m/s²})(1.0~m) = 20~m²/s²`, R`\r{v} = \sqrt{20~m²/s²} = 4.5~m/s`], ["(b) Forces at the bottom, toward the center", R`\p{F_T = mg + \frac{mv^2}{L}}`, R`\r{F_T} = (\b{0.50~kg})(\b{10~m/s²}) + \frac{(\b{0.50~kg})(20~m²/s²)}{\b{2.0~m}} = 10~N`]],
    a: R`(a) $v = 4.5~m/s$. (b) $F_T = 10~N$`, w: R`Energy gives the speed and forces give the tension. Use $v^2$ directly in part (b), so there is no rounding.` });
  T("3-4", "Spring launcher", R`A squeezed spring sends something sideways or up.`, [R`Spring energy at the start.`, R`Kinetic energy or height at the end.`, R`Skip the middle.`], {
    q: R`A toy launcher has a spring with k = 400 N/m squeezed by 0.10 m. It fires a 0.050 kg ball straight up. Find (a) how high it goes above the squeezed position and (b) its speed 2.0 m above that position.`,
    g: [R`k = \b{400~N/m}`, R`Δx = \b{0.10~m}`, R`m = \b{0.050~kg}`, G], f: [R`#(a) $h$  (b) $v$ at 2.0 m`],
    fbd: () => fbd("the ball in the air", [["F_g = 0.50 N", -90, 0.5, "f-w"]], { shape: "ball", cap: "After it leaves the spring: gravity only" }),
    s: [["Energy stored", R`\p{U_s = \frac{1}{2}k(Δx)^2}`, R`U_s = \frac{1}{2}(\b{400~N/m})(\b{0.10~m})^2 = 2.0~J`], ["(a) All of it becomes height", R`\p{U_s = mgh}`, R`\r{h} = \frac{2.0~J}{(\b{0.050~kg})(\b{10~m/s²})} = 4.0~m`], ["(b) Part height, part motion", R`\p{K = U_s − mgy}`, R`K = 2.0~J − (\b{0.050~kg})(\b{10~m/s²})(\b{2.0~m}) = 1.0~J`, R`\p{v = \sqrt{\frac{2K}{m}}}`, R`\r{v} = \sqrt{\frac{2(1.0~J)}{\b{0.050~kg}}} = 6.3~m/s`]],
    a: R`(a) $h = 4.0~m$. (b) $v = 6.3~m/s$`, w: R`There are 2.0 J to spend. Every joule is in the spring, in the height or in the motion.` });
  T("3-4", "Falling onto a spring", R`A mass dropped on a spring from above.`, [R`The mass keeps falling while the spring squeezes, so the total drop is $h + Δx$.`, R`Set up a quadratic.`], {
    q: R`A 2.0 kg block is dropped from rest 0.40 m above the top of a vertical spring with k = 500 N/m. Find the greatest squeeze.`,
    g: [R`m = \b{2.0~kg}`, R`h = \b{0.40~m}`, R`k = \b{500~N/m}`, G], f: [R`#the greatest squeeze $Δx$`],
    fbd: () => fbd("the block at the greatest squeeze", [["F_g = 20 N", -90, 20, "f-w"], ["F_s = 110 N", 90, 110, "f-t"]], { len: 105, cy: 165 }),
    s: [["Energy from release to the lowest point, at rest at both ends", R`\p{mg(h + Δx) = \frac{1}{2}k(Δx)^2}`], [R`Put the numbers in, with Δx in meters`, R`(20~N)(\b{0.40~m} + \r{Δx}) = \frac{1}{2}(\b{500~N/m})(\r{Δx})^2`, R`250(Δx)^2 − 20Δx − 8 = 0`], ["Quadratic formula, positive root", R`\r{Δx} = \frac{20 + \sqrt{(20)^2 + 4(250)(8)}}{2(250)} = 0.22~m`]],
    a: R`$Δx = 0.22~m$`, w: R`Gravity keeps doing work during the squeeze. Leaving out that extra $mgΔx$ gives 0.18 m, a common wrong answer.` });
  T("3-4", "Ramp with friction, then something else", R`Several stages with heat along the way.`, [R`Heat is $μ_kF_Nd$, only where there is friction.`, R`Start energy = end energy + heat.`], 1);
  T("3-4", "How far up a rough ramp?", R`A starting speed and a slope with friction.`, [R`$K$ becomes height and heat.`, R`Write the height as $d \sinθ$ so $d$ is the only unknown.`], {
    q: R`A 3.0 kg block starts up a 30° ramp at 10 m/s. μk = 0.20. (a) How far along the ramp does it go? (b) How much energy becomes heat?`,
    g: [R`m = \b{3.0~kg}`, R`v_0 = \b{10~m/s}`, R`θ = \b{30°}`, R`μ_k = \b{0.20}`, G], f: [R`#(a) $d$  (b) the heat`],
    fbd: () => fbd("the block going up", [["F_g = 30 N", -90, 30, "f-w"], ["F_N = 26 N", 120, 26, "f-n"], ["F_f = 5.2 N", 210, 5.2, "f-f", { lx: -8, ly: 14, a: "end" }]], { ramp: 30 }),
    s: [["(a) Energy equation. The mass cancels.", R`\p{\frac{1}{2}mv_0^2 = mgd \sinθ + μ_kmg \cosθ d}`, R`\p{d = \frac{v_0^2}{2g(\sinθ + μ_k \cosθ)}}`, R`\r{d} = \frac{(\b{10~m/s})^2}{2(\b{10~m/s²})(\sin\b{30°} + (\b{0.20}) \cos\b{30°})} = 7.43~m`], ["(b) Heat", R`\p{Q = μ_kmg \cosθ d}`, R`\r{Q} = (\b{0.20})(\b{3.0~kg})(\b{10~m/s²})(\cos\b{30°})(7.43~m) = 39~J`]],
    a: R`(a) $d = 7.4~m$. (b) $39~J$`, w: R`It starts with 150 J. About 111 J goes into height and 39 J into heat.` });
  T("3-4", "Slide, then fly off a table", R`A ramp that ends in a horizontal launch.`, [R`Energy for the speed at the edge.`, R`Fall time from the table height.`, R`Range = speed × time.`], {
    q: R`A 0.20 kg block slides from rest down a frictionless ramp, 0.45 m high, to the edge of a 0.80 m table and leaves horizontally. How far from the table does it land?`,
    g: [R`H = \b{0.45~m}`, R`h = \b{0.80~m}`, G], f: [R`#the distance $Δx$`],
    fbd: () => fbd("the block in the air", [["F_g = 2.0 N", -90, 2, "f-w"]]),
    s: [["Speed at the edge", R`\p{v = \sqrt{2gH}}`, R`v = \sqrt{2(\b{10~m/s²})(\b{0.45~m})} = 3.0~m/s`], ["Time to fall", R`\p{t = \sqrt{\frac{2h}{g}}}`, R`t = \sqrt{\frac{2(\b{0.80~m})}{\b{10~m/s²}}} = 0.40~s`], ["Range", R`\p{Δx = vt}`, R`\r{Δx} = (3.0~m/s)(0.40~s) = 1.2~m`]],
    a: R`$Δx = 1.2~m$`, w: R`The exam likes to join units together. The speed at the edge is the last answer of the energy problem and the first given of the projectile problem.` });
  T("3-4", "Energy with circular motion: the loop", R`A track with a loop, "lowest starting height".`, [R`Forces at the top give the slowest speed: $v² = gr$.`, R`Energy connects it to the start.`], 2);
  T("3-4", "Two connected blocks by energy", R`Atwood machines or a table and hanging block, with a distance and no time.`, [R`Take both blocks as the system, so tension drops out.`, R`Both share one speed.`, R`Include heat if the table is rough.`], {
    q: R`A 4.0 kg block on a table with μk = 0.25 is tied over a pulley to a hanging 2.0 kg block. Released from rest, the hanging block drops 0.60 m. How fast are they moving then?`,
    g: [R`m_1 = \b{4.0~kg}\t{ on the table}`, R`m_2 = \b{2.0~kg}\t{ hanging}`, R`μ_k = \b{0.25}`, R`h = \b{0.60~m}`, G], f: [R`#the speed $v$`],
    fbd: () => fbd("the table block", [["F_g = 40 N", -90, 40, "f-w"], ["F_N = 40 N", 90, 40, "f-n"], ["F_T = 16.7 N", 0, 16.7, "f-t"], ["F_f = 10 N", 180, 10, "f-f"]]) + fbd("the hanging block", [["F_g = 20 N", -90, 20, "f-w"], ["F_T = 16.7 N", 90, 16.7, "f-t"]], { max: 40 }),
    s: [["Energy given by the falling block", R`\p{ΔU = m_2gh}`, R`ΔU = (\b{2.0~kg})(\b{10~m/s²})(\b{0.60~m}) = 12~J`], ["Heat on the table", R`\p{Q = μ_km_1gh}`, R`Q = (\b{0.25})(\b{4.0~kg})(\b{10~m/s²})(\b{0.60~m}) = 6.0~J`], ["What is left moves both blocks", R`\p{ΔU − Q = \frac{1}{2}(m_1 + m_2)v^2}`, R`\r{v}^2 = \frac{2(12~J − 6.0~J)}{\b{4.0~kg} + \b{2.0~kg}} = 2.0~m²/s²`, R`\r{v} = \sqrt{2.0~m²/s²} = 1.4~m/s`]],
    a: R`$v = 1.4~m/s$`, w: R`You never needed the tension or the acceleration. The falling block pays 12 J, friction takes 6 J, and the rest is motion shared by both.` });
  T("3-4", "Energy bar charts and choosing a system", R`"Sketch the bars", or "is the energy of the system conserved?"`, [R`Say what is in the system.`, R`Potential energy needs both objects inside (block and Earth, or block and spring).`, R`Forces from outside do work and change the total.`], {
    q: R`A 1.0 kg block slides from rest down a rough ramp that is 5.0 m high and reaches the bottom at 8.0 m/s. (a) Fill in the energy at the start and the end for the block, Earth and ramp together. (b) If the system is only the block, what changes?`,
    scene: () => bars([{ name: "start", K: 0, U: 50, Q: 0 }, { name: "bottom", K: 32, U: 0, Q: 18 }], { max: 50, unit: " J", title: "Energy bars. Start: potential 50 J. Bottom: kinetic 32 J and heat 18 J." }),
    g: [R`m = \b{1.0~kg}`, R`h = \b{5.0~m}`, R`v = \b{8.0~m/s}`, G], f: [R`#(a) $U$, $K$ and heat  (b) the view from the block alone`],
    s: [["(a) Start: all potential", R`\p{U = mgh}`, R`\r{U_1} = (\b{1.0~kg})(\b{10~m/s²})(\b{5.0~m}) = 50~J`], ["Bottom: kinetic, and the rest is heat", R`\p{K = \frac{1}{2}mv^2}`, R`\r{K_2} = \frac{1}{2}(\b{1.0~kg})(\b{8.0~m/s})^2 = 32~J`, R`\r{Q} = 50~J − 32~J = 18~J`], ["(b) Only the block in the system", R`#One object alone has no potential energy. Now gravity is an outside force that does +50 J of work, and friction does −18 J.`, R`\p{W_{net} = ΔK}`, R`ΔK = 50~J − 18~J = 32~J`]],
    a: R`(a) Start: $U = 50~J$. Bottom: $K = 32~J$ and $18~J$ of heat. (b) No $U$ bar. Gravity's $+50~J$ and friction's $−18~J$ are outside work`, w: R`Both views give 32 J. Count gravity as potential energy or as work, but never both at once.` });

  /* ===== 3.5 ===== */
  T("3-5", "Power to lift at a steady speed", R`Motors, cranes and elevators.`, [R`Force = weight, because the speed is steady.`, R`$P = W/Δt$ or $P = Fv$. They must agree.`], 0);
  T("3-5", "Climbing stairs or doing reps", R`A person's power from a height and a time.`, [R`Work is $mgh$ (vertical height).`, R`Divide by the time.`], {
    q: R`A 60 kg student runs up stairs with a vertical height of 4.5 m in 3.0 s. Find the average power needed against gravity.`,
    g: [R`m = \b{60~kg}`, R`h = \b{4.5~m}`, R`Δt = \b{3.0~s}`, G], f: [R`#the average power $P_{avg}$`],
    s: [["Energy gained", R`\p{ΔU = mgh}`, R`ΔU = (\b{60~kg})(\b{10~m/s²})(\b{4.5~m}) = 2700~J`], ["Divide by the time", R`\p{P_{avg} = \frac{ΔE}{Δt}}`, R`\r{P_{avg}} = \frac{2700~J}{\b{3.0~s}} = 900~W`]],
    a: R`$P_{avg} = 900~W$`, w: R`Walking up takes the same energy but more time, so less power. The length of the stairs does not matter, only the height.` });
  T("3-5", "Average or instantaneous power", R`Something speeding up, with "at the end" or "average".`, [R`Average: total work ÷ time.`, R`Instantaneous: $Fv$ with the speed at that moment.`], 1);
  T("3-5", "Engine on a hill: power and top speed", R`"What is the fastest steady speed?" with a power given.`, [R`Steady speed means the forces balance.`, R`Add gravity's part and friction for the force needed.`, R`$v = P/F$.`], {
    q: R`A 1000 kg car has an engine that delivers 45 kW to the wheels. Air resistance and friction add up to 500 N. What is its fastest steady speed (a) on level road and (b) up a hill where sin θ = 0.10?`,
    g: [R`m = \b{1000~kg}`, R`P = \b{45,000~W}`, R`F_{drag} = \b{500~N}`, R`\sinθ = \b{0.10}`, G], f: [R`#(a) $v$ on the level  (b) $v$ uphill`],
    fbd: () => fbd("the car on the hill", [["F_g = 10,000 N", -90, 100, "f-w"], ["F_N = 9950 N", 95.7, 99.5, "f-n"], ["drive = 1500 N", 5.7, 15, "f-f", { dx: 26, dy: -2.6 }], ["drag = 500 N", 185.7, 5, "f-f", { dx: -26, dy: 2.6 }]], { ramp: 5.7, w: 380, min: 4, len: 150, h: 380 }),
    s: [["(a) Level: drive force equals drag", R`\p{P = Fv}\t{, so }\p{v = \frac{P}{F}}`, R`\r{v} = \frac{\b{45,000~W}}{\b{500~N}} = 90~m/s`], ["(b) Uphill: gravity's part adds", R`\p{F = mg \sinθ + F_{drag}}`, R`F = (\b{1000~kg})(\b{10~m/s²})(\b{0.10}) + \b{500~N} = 1500~N`, R`\r{v} = \frac{\b{45,000~W}}{1500~N} = 30~m/s`]],
    a: R`(a) $90~m/s$. (b) $30~m/s$`, w: R`Power is force times speed. When the hill triples the force, the same engine can only manage a third of the speed. (Real drag grows with speed, so a real car would not reach 90 m/s.)` });
  T("3-5", "Energy from a power graph", R`Power against time.`, [R`Area under the graph is energy.`, R`Then use energy for the speed or height.`], {
    q: R`A 2.0 kg cart starts from rest on a frictionless level track. The graph shows the power a motor delivers to it. Find (a) the energy delivered in 6.0 s and (b) the final speed.`,
    scene: () => { const p = plot({ x: 60, y: 34, w: 380, h: 160, xr: [0, 6], yr: [0, 20], xt: [1, 2, 3, 4, 5, 6], yt: [0, 8, 16], xl: "time (s)", yl: "power (W)" }), P = q => [p.X(q[0]), p.Y(q[1])]; return svg(480, 250, area([[0, 0], [2, 16], [6, 16], [6, 0]].map(P)) + p.s + poly([[0, 0], [2, 16], [6, 16]].map(P), "thick"), "Power graph: rises from 0 to 16 W in 2 s, then stays at 16 W until 6 s."); },
    g: [R`m = \b{2.0~kg}`, R`\t{rises to }\b{16~W}\t{ in }\b{2.0~s}`, R`\t{then stays at }\b{16~W}\t{ for }\b{4.0~s}`], f: [R`#(a) the energy  (b) $v$`],
    fbd: () => fbd("the cart", [["F_g = 20 N", -90, 20, "f-w"], ["F_N = 20 N", 90, 20, "f-n"], ["motor", 0, 4, "f-t"]], { cap: "Forces on the cart during the first 2 s" }),
    s: [["(a) Area under the graph", R`E_1 = \frac{1}{2}(\b{2.0~s})(\b{16~W}) = 16~J`, R`E_2 = (\b{4.0~s})(\b{16~W}) = 64~J`, R`\r{E} = 16~J + 64~J = 80~J`], ["(b) All of it becomes kinetic energy", R`\p{v = \sqrt{\frac{2K}{m}}}`, R`\r{v} = \sqrt{\frac{2(80~J)}{\b{2.0~kg}}} = 8.9~m/s`]],
    a: R`(a) $80~J$. (b) $v = 8.9~m/s$`, w: R`Watts times seconds is joules, so the area is energy. It is the same idea as area under a force graph giving work.` });
})();

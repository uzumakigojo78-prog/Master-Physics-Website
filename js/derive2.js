/* derive2.js: more derivations, added after going through the class notes. Same format as derive.js. */
(function () {
  "use strict";
  const d = (t, id, title, start, steps, res, note, x) => DERIV.push({ t, id: "d-" + id, title, start, steps, res, note, x });

  d("1-3", "mid", "Average velocity equals the velocity at the middle time", R`Constant acceleration over a time interval of length $t$, starting at velocity $v_0$.`, [
    ["Average velocity for constant acceleration.", R`v_{avg} = \frac{v_0 + v}{2}`], [R`Replace $v$ with $v_0 + at$.`, R`v_{avg} = \frac{2v_0 + at}{2} = v_0 + a\frac{t}{2}`], [R`That is exactly the velocity equation at the time $t/2$.`]],
    R`v_{avg} = v(\frac{t}{2})`, R`Use it to turn two distances into two velocities. It is the middle of the time, not the middle of the distance.`);
  d("1-3", "rocket", "Greatest height of a rocket whose engine stops", R`Starts from rest and accelerates up at $a$ for a time $t$. Then only gravity acts.`, [
    ["Height and speed when the engine stops.", R`y_1 = \frac{1}{2}at^2`, R`v = at`], ["Extra height while coasting to a stop.", R`y_2 = \frac{v^2}{2g} = \frac{a^2t^2}{2g}`], ["Add them and take out the common part.", R`y = \frac{1}{2}at^2 + \frac{1}{2}at^2\frac{a}{g}`]],
    R`y_{max} = \frac{1}{2}at^2(1 + \frac{a}{g})`, R`If $a = g$, the rocket coasts exactly as high again as it climbed with the engine on.`);
  d("2-5", "car", "Tilt of a hanging object in an accelerating car", R`An object hangs on a string at angle $θ$ from vertical and moves with the car.`, [
    ["Vertical: no acceleration.", R`F_T \cosθ = mg`], ["Horizontal: the string causes the acceleration.", R`F_T \sinθ = ma`], ["Divide the second equation by the first. Tension and mass cancel.", R`\tanθ = \frac{a}{g}`]],
    R`a = g \tanθ`, R`A string and a protractor make an accelerometer. The mass does not matter.`);
  d("2-7", "hands", "Squeezing something to hold it up", R`Two hands press on opposite sides of an object of mass $m$, each with force $F$.`, [
    ["Each side has a normal force F, so each side can give up to this much friction.", R`F_f = μ_sF`], ["Two friction forces hold up the weight.", R`2μ_sF = mg`]],
    R`F_{min} = \frac{mg}{2μ_s}`, R`Press harder than this and friction stays equal to the weight. It does not grow.`);
  d("2-7", "travel", "Uphill or downhill: which takes longer on a rough ramp?", R`A block is sent up a rough ramp, stops a distance $d$ up, and slides back. The ramp is steep enough for that: $μ_s$ is less than $\tanθ$.`, [
    ["Going up, friction and gravity both point down the ramp.", R`a_{up} = g(\sinθ + μ_k \cosθ)`], ["Coming down, friction points up the ramp.", R`a_{down} = g(\sinθ − μ_k \cosθ)`], ["Both trips are the same distance with one end at rest.", R`d = \frac{1}{2}at^2`, R`t = \sqrt{\frac{2d}{a}}`]],
    R`\frac{t_{down}}{t_{up}} = \sqrt{\frac{\sinθ + μ_k \cosθ}{\sinθ − μ_k \cosθ}}`, R`The result is always more than 1, so coming down takes longer. The block also returns slower than it left.`);
  d("2-8", "cut", "Cutting a spring in half", R`A spring of constant $k$ is really two equal halves joined end to end, each with constant $k_h$.`, [
    ["End to end, each half carries the full force and the stretches add.", R`\frac{F}{k} = \frac{F}{k_h} + \frac{F}{k_h}`], [R`Cancel $F$.`, R`\frac{1}{k} = \frac{2}{k_h}`]],
    R`k_h = 2k`, R`A shorter piece of the same spring is stiffer. In general, $k$ goes as one over the length.`, true);
  d("2-9", "side", "Normal force: sliding down a slope or circling on it", R`A frictionless surface tilted at $θ$. Only $F_g$ and $F_N$ act.`, [
    ["Sliding down: nothing accelerates at a right angle to the surface, so balance there.", R`F_N = mg \cosθ`], ["Circling at one height: nothing accelerates vertically, so balance there.", R`F_N \cosθ = mg`]],
    R`\t{slide: }mg \cosθ\t{,  circle: }\frac{mg}{\cosθ}`, R`The acceleration decides which direction you balance. That is why you cannot memorize one normal force for a slope.`);
  d("2-9", "t2r", "Straight-line graph for a slipping coin", R`A coin at distance $r$ on a turntable slips when static friction reaches its maximum.`, [
    ["At the limit, friction turns the coin.", R`μ_smg = \frac{mv^2}{r}`], [R`Use $v = 2πr/T$ and cancel $m$.`, R`μ_sg = \frac{4π^2r}{T^2}`], [R`Solve for $T²$.`]],
    R`T^2 = \frac{4π^2}{μ_sg}r`, R`Plot $T²$ against $r$. The slope is $4π²/(μ_sg)$, so the graph gives you $μ_s$. The mass never matters.`);
  d("3-2", "kx", "What the slope of a K against x graph means", R`The work-energy theorem over a small step $Δx$.`, [
    ["Net work is the change in kinetic energy.", R`F_{net}Δx = ΔK`], [R`Divide by $Δx$. The left side is a force and the right side is a slope.`]],
    R`F_{net} = \frac{ΔK}{Δx}`, R`Per meter means force. If the horizontal axis is time instead, the slope is power.`);
  d("3-3", "quarter", "What part of a spring's energy is left at a smaller stretch", R`A block on a frictionless floor, tied to a spring, is released from rest at stretch $A$.`, [
    ["Total energy, all in the spring at the start.", R`E = \frac{1}{2}kA^2`], [R`Spring energy at a stretch $x$, as a fraction of the total.`, R`\frac{U_s}{E} = \frac{\frac{1}{2}kx^2}{\frac{1}{2}kA^2} = \frac{x^2}{A^2}`], ["The rest is kinetic energy."]],
    R`\frac{K}{E} = 1 − \frac{x^2}{A^2}`, R`At half the stretch, one quarter is in the spring and three quarters is kinetic. The force there is one half, because force is not squared.`);
  d("3-3", "gen", "Gravitational potential energy, far-away form", R`Move a mass $m$ from $r_1$ out to $r_2$. Gravity weakens on the way.`, [
    [R`Find the one steady force that would do the same work over this trip. It has $r_1r_2$ on the bottom. It is not just the average of the first and last force. Showing why takes calculus, so take this step as given.`, R`F_{\t{same work}} = \frac{GMm}{r_1r_2}`], ["Gravity pulls in while the mass moves out, so its work is negative.", R`W_g = −\frac{GMm}{r_1r_2}(r_2 − r_1)`], ["Split the fraction.", R`W_g = −(\frac{GMm}{r_1} − \frac{GMm}{r_2})`], [R`Gravity is conservative, so $ΔU = −W_g$.`, R`U_2 − U_1 = (−\frac{GMm}{r_2}) − (−\frac{GMm}{r_1})`]],
    R`U_g = −\frac{GMm}{r}`, R`The zero is infinitely far away, so every closer place is negative, like being down a well.`);
  d("3-4", "esc", "Escape speed", R`An object leaves the surface of a planet (mass $M$, radius $R$) and just barely never returns.`, [
    [R`Very far away $U_g = 0$, and "just barely" means $K = 0$ there.`, R`E = 0`], ["Energy is conserved, so it is also zero at launch.", R`\frac{1}{2}mv^2 − \frac{GMm}{R} = 0`], [R`Cancel $m$ and solve for $v²$.`, R`v^2 = \frac{2GM}{R}`]],
    R`v_{esc} = \sqrt{\frac{2GM}{R}}`, R`It is $\sqrt{2}$ times the speed of a circular orbit at the same distance. The object's mass does not matter.`);
  d("3-4", "far", "Landing speed after a fall from far away", R`Released from rest at distance $r$ from a planet's center. The planet has radius $R$.`, [
    ["Conserve energy.", R`−\frac{GMm}{r} = \frac{1}{2}mv^2 − \frac{GMm}{R}`], [R`Cancel $m$ and collect.`, R`v^2 = 2GM(\frac{1}{R} − \frac{1}{r})`]],
    R`v = \sqrt{2GM(\frac{1}{R} − \frac{1}{r})}`, R`From infinitely far, $1/r$ is zero and this becomes the escape speed. Falling in is escaping run backward.`);
  d("3-4", "hm", "Straight-line graph for a spring launcher", R`A spring compressed $x$ shoots a mass $m$ straight up to height $h$, measured from the release point.`, [
    ["All the spring energy becomes gravitational energy.", R`\frac{1}{2}kx^2 = mgh`], [R`Solve for $h$ and put $1/m$ on its own.`]],
    R`h = \frac{kx^2}{2g} · \frac{1}{m}`, R`Plot $h$ against $1/m$. The line goes through zero, and its slope gives $k$: multiply the slope by $2g$ and divide by $x²$.`);
  d("3-4", "keep", "Finding the energy loss from a slope", R`A cart rolls down from height $h$. Only a fraction $e$ of the energy is kept as kinetic energy.`, [
    ["Write that fraction into the energy equation.", R`\frac{1}{2}mv^2 = e(mgh)`], ["Cancel m and multiply by 2.", R`v^2 = (2ge)h`]],
    R`e = \frac{\t{slope}}{2g}`, R`The slope of $v²$ against $h$ is $2g$ only when nothing is lost. A smaller slope tells you how much became thermal energy.`);
  d("3-5", "avgf", "Average power from a constant net force", R`A constant net force $F$ acts on a mass $m$ from rest for a time $t$.`, [
    ["Speed at the end.", R`v = \frac{F}{m}t`], ["Kinetic energy at the end.", R`K = \frac{1}{2}m\frac{F^2t^2}{m^2} = \frac{F^2t^2}{2m}`], ["Divide by the time."]],
    R`P_{avg} = \frac{F^2t}{2m}`, R`The power at the end is $Fv = F²t/m$, which is twice as much. If your answer has no ½, you found the final power.`);
  d("3-5", "rampp", "Power to pull something up a ramp", R`Steady speed $v$ up a ramp at angle $θ$, with kinetic friction $μ_k$.`, [
    ["Steady speed: the pull balances gravity's part and friction.", R`F = mg \sinθ + μ_kmg \cosθ`], ["Multiply by the speed.", R`P = Fv`]],
    R`P = mgv(\sinθ + μ_k \cosθ)`, R`The length of the ramp is not in the formula. With no friction it becomes $mgv \sinθ$, which is $mg$ times how fast you gain height.`);
})();

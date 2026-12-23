/* derive.js: every derivation for Units 1 to 3, step by step.
   t: topic, title, start: what we begin with, steps: [words, math, math...], res: result, note: what it tells you, x: goes past the exam */
(function () {
  "use strict";
  const L = [];
  const d = (t, id, title, start, steps, res, note, x) => L.push({ t, id: "d-" + id, title, start, steps, res, note, x });

  /* ===== 1.2 ===== */
  d("1-2", "vavg", "Average velocity when acceleration is constant", R`The velocity graph is a straight line from $v_0$ to $v$.`, [
    ["The average height of a straight line is halfway between its two ends.", R`v_{avg} = \frac{v_0 + v}{2}`],
    ["The definition of average velocity must agree with it.", R`v_{avg} = \frac{Δx}{Δt}`]],
    R`\frac{Δx}{Δt} = \frac{v_0 + v}{2}`, R`[o:This works only for constant acceleration.] For any other motion, use $Δx/Δt$.`);
  d("1-2", "trip", "Average speed for two equal distances at different speeds", R`A trip out at speed $v_1$ and back at speed $v_2$, each a distance $d$.`, [
    ["Find the time for each half.", R`t_1 = \frac{d}{v_1}`, R`t_2 = \frac{d}{v_2}`],
    ["Average speed is the total distance over the total time.", R`v = \frac{2d}{\frac{d}{v_1} + \frac{d}{v_2}}`],
    [R`Every term has a $d$, so it cancels. Then multiply top and bottom by $v_1v_2$.`]],
    R`v = \frac{2v_1v_2}{v_1 + v_2}`, R`It is always less than the ordinary average of the two speeds, because you spend more time going slowly.`);

  /* ===== 1.3 ===== */
  d("1-3", "v", "First equation: velocity after a time", R`The definition of acceleration, starting the clock at 0. The acceleration is constant.`, [
    ["Write the definition.", R`a = \frac{v − v_0}{t}`], [R`Multiply both sides by $t$, then add $v_0$.`, R`at = v − v_0`]],
    R`v = v_0 + at`, R`It is the equation of a straight line on a velocity graph. The slope is $a$ and the starting height is $v_0$.`);
  d("1-3", "half", "Displacement from the average velocity", R`Displacement is the area under the velocity graph. The acceleration is constant, so the graph is a straight line.`, [
    ["Under a sloped line the area is a trapezoid: average height times width.", R`Δx = \frac{v_0 + v}{2} t`]],
    R`Δx = \frac{1}{2}(v_0 + v)t`, R`Use it when the acceleration is not given and not wanted.`);
  d("1-3", "x", "Second equation: position after a time", R`Displacement from the average velocity, and $v = v_0 + at$.`, [
    [R`Replace $v$ in the area equation.`, R`Δx = \frac{1}{2}(v_0 + v_0 + at)t`], ["Add the like terms and multiply out.", R`Δx = \frac{1}{2}(2v_0 + at)t`, R`Δx = v_0t + \frac{1}{2}at^2`], [R`Write $Δx$ as $x − x_0$.`]],
    R`x = x_0 + v_0t + \frac{1}{2}at^2`, R`On the graph, $v_0t$ is the rectangle and $\frac{1}{2}at^2$ is the triangle on top of it.`);
  d("1-3", "v2", "Third equation: velocity without time", R`$v = v_0 + at$ and $Δx = \frac{1}{2}(v_0 + v)t$.`, [
    ["Solve the first equation for the time.", R`t = \frac{v − v_0}{a}`], ["Put it into the second.", R`Δx = \frac{(v_0 + v)(v − v_0)}{2a}`], ["The top is a difference of two squares.", R`Δx = \frac{v^2 − v_0^2}{2a}`], [R`Multiply by $2a$ and add $v_0^2$.`]],
    R`v^2 = v_0^2 + 2aΔx`, R`Use it when time is not given and not wanted. [o:It gives $v^2$, so take the square root at the end.]`);
  d("1-3", "v0free", "Displacement without the starting velocity", R`$v = v_0 + at$ and $Δx = v_0t + \frac{1}{2}at^2$.`, [
    ["Solve the first equation for the starting velocity.", R`v_0 = v − at`], ["Put it into the second.", R`Δx = (v − at)t + \frac{1}{2}at^2`, R`Δx = vt − at^2 + \frac{1}{2}at^2`]],
    R`Δx = vt − \frac{1}{2}at^2`, R`Useful when you know the final velocity and not the starting one.`);
  d("1-3", "drop", "Fall time and landing speed for a drop", R`An object dropped from rest at height $h$. Take down as positive, so $a = g$ and $v_0 = 0$.`, [
    ["Use the position equation for the time.", R`h = \frac{1}{2}gt^2`, R`t^2 = \frac{2h}{g}`, R`t = \sqrt{\frac{2h}{g}}`], ["Use the equation without time for the speed.", R`v^2 = 0 + 2gh`]],
    R`t = \sqrt{\frac{2h}{g}}, v = \sqrt{2gh}`, R`There is no mass in either one. A drop from 4 times the height takes only 2 times as long.`);
  d("1-3", "up", "Greatest height, time up and time back down", R`A ball thrown straight up at $v_0$. Take up as positive, so $a = −g$.`, [
    [R`At the top $v = 0$. Find the time up.`, R`0 = v_0 − gt_{up}`, R`t_{up} = \frac{v_0}{g}`], ["Find the height.", R`0 = v_0^2 − 2gH`, R`H = \frac{v_0^2}{2g}`], ["Set the position back to the start to find the whole time.", R`0 = v_0t − \frac{1}{2}gt^2 = t(v_0 − \frac{1}{2}gt)`, R`t = \frac{2v_0}{g}`], ["Find the velocity at that time.", R`v = v_0 − g(\frac{2v_0}{g}) = −v_0`]],
    R`H = \frac{v_0^2}{2g}, t_{total} = \frac{2v_0}{g}, v = −v_0`, R`Time up equals time down, and it comes back at the same speed it left with. [o:At the top the velocity is zero but the acceleration is still $g$ down.]`);
  d("1-3", "stop", "Stopping distance", R`An object at $v_0$ slows steadily to rest. The size of the acceleration is $a$.`, [
    [R`Use the equation without time, with $v = 0$.`, R`0 = v_0^2 − 2aΔx`], [R`Solve for $Δx$.`]],
    R`Δx = \frac{v_0^2}{2a}`, R`With the same braking, twice the speed needs 4 times the distance.`);
  d("1-3", "odd", "Distances in equal time steps go 1 : 3 : 5", R`An object starts from rest with constant $a$. Each time step lasts $T$.`, [
    [R`Find the position after 1, 2 and 3 steps.`, R`x_1 = \frac{1}{2}aT^2`, R`x_2 = \frac{1}{2}a(2T)^2 = 4x_1`, R`x_3 = \frac{1}{2}a(3T)^2 = 9x_1`], ["Subtract to get the distance covered in each step.", R`x_1 = x_1`, R`x_2 − x_1 = 3x_1`, R`x_3 − x_2 = 5x_1`]],
    R`1 : 3 : 5 : 7 …`, R`This is why the gaps in a strobe photograph of a falling ball keep growing by the same amount.`);

  /* ===== 1.4 ===== */
  d("1-4", "rel", "Adding relative velocities", R`Position of A measured from C is the position of A from B plus the position of B from C.`, [
    ["Write that as an equation of positions along a line.", R`x_{AC} = x_{AB} + x_{BC}`], ["Take the change in each and divide by the same time.", R`\frac{Δx_{AC}}{Δt} = \frac{Δx_{AB}}{Δt} + \frac{Δx_{BC}}{Δt}`]],
    R`v_{AC} = v_{AB} + v_{BC}`, R`The inner letters match (B and B) and drop out.`);
  d("1-4", "sameA", "Everyone moving steadily measures the same acceleration", R`Frame B moves at a constant velocity past frame C.`, [
    ["Take the change in the velocity equation.", R`Δv_{AC} = Δv_{AB} + Δv_{BC}`], ["B's velocity is constant, so its change is zero.", R`Δv_{BC} = 0`], [R`Divide by $Δt$.`]],
    R`a_{AC} = a_{AB}`, R`Because the accelerations agree, Newton's laws work the same in every inertial (non-accelerating) frame.`);
  d("1-4", "meet", "Time for two objects to meet", R`Two objects a distance $d$ apart move toward each other at speeds $v_1$ and $v_2$.`, [
    ["Stand on object 2. Object 1 comes at you at the relative velocity.", R`v_{12} = v_1 − (−v_2) = v_1 + v_2`], ["It has to cover the whole gap.", R`d = (v_1 + v_2)t`]],
    R`t = \frac{d}{v_1 + v_2}`, R`If both move the same way, the closing speed is the difference of the speeds instead.`);

  /* ===== 1.5 ===== */
  d("1-5", "comp", "Components of a vector", R`A vector of size $v$ at angle $θ$ above the horizontal is the long side of a right triangle.`, [
    ["Use the definitions of cosine and sine.", R`\cosθ = \frac{v_x}{v}`, R`\sinθ = \frac{v_y}{v}`], ["Use the Pythagorean theorem and the tangent to go back.", R`v^2 = v_x^2 + v_y^2`, R`\tanθ = \frac{v_y}{v_x}`]],
    R`v_x = v \cosθ, v_y = v \sinθ, v = \sqrt{v_x^2 + v_y^2}`, R`[o:Cosine goes with the side touching the angle.] If the angle is measured from the vertical, sine and cosine swap.`);
  d("1-5", "horiz", "Horizontal launch: time and range", R`An object leaves height $h$ moving horizontally at $v_0$, so $v_{0y} = 0$.`, [
    ["Vertical motion sets the time.", R`h = \frac{1}{2}gt^2`, R`t = \sqrt{\frac{2h}{g}}`], ["Horizontal motion has no acceleration.", R`Δx = v_0t`]],
    R`Δx = v_0\sqrt{\frac{2h}{g}}`, R`The time does not depend on the launch speed. A dropped ball and a sideways-thrown ball land together.`);
  d("1-5", "flight", "Time in the air on level ground", R`Launch at $v_0$ and angle $θ$, landing at the same height, so $Δy = 0$.`, [
    ["Write the vertical equation and factor it.", R`0 = v_{0y}t − \frac{1}{2}gt^2`, R`0 = t(v_{0y} − \frac{1}{2}gt)`], [R`One answer is $t = 0$, the launch. The other is the landing.`, R`t = \frac{2v_{0y}}{g}`]],
    R`T = \frac{2v_0 \sinθ}{g}`, R`Only the vertical part of the launch velocity matters.`);
  d("1-5", "peak", "Greatest height of a projectile", R`At the top the vertical velocity is zero. The horizontal velocity is not.`, [
    ["Use the vertical equation without time.", R`0 = v_{0y}^2 − 2gH`, R`H = \frac{v_{0y}^2}{2g}`], [R`Replace $v_{0y}$ with $v_0 \sinθ$.`]],
    R`H = \frac{v_0^2 \sin^2θ}{2g}`, R`This is the height gained above the launch point. Add the launch height if there is one.`);
  d("1-5", "range", "Range on level ground", R`The time in the air and the horizontal velocity.`, [
    ["Multiply them.", R`R = v_{0x}T = (v_0 \cosθ)\frac{2v_0 \sinθ}{g}`], ["Use the identity for twice an angle.", R`2 \sinθ \cosθ = \sin(2θ)`]],
    R`R = \frac{v_0^2 \sin(2θ)}{g}`, R`[o:Only for landing at the launch height.] For any other height, find the time first.`);
  d("1-5", "forty", "Why 45° goes farthest, and why two angles tie", R`The range equation.`, [
    ["The largest a sine can be is 1, and that happens at 90°.", R`\sin(2θ) = 1`, R`2θ = 90°`, R`θ = 45°`], [R`A sine is the same for an angle and for 180° minus it.`, R`\sin(2θ) = \sin(180° − 2θ) = \sin(2(90° − θ))`]],
    R`θ_{best} = 45°, R(θ) = R(90° − θ)`, R`So 30° and 60° land in the same place, although 60° stays up longer.`);
  d("1-5", "parab", "The path is a parabola", R`Horizontal and vertical positions, starting at the origin.`, [
    ["Solve the horizontal equation for the time.", R`t = \frac{x}{v_0 \cosθ}`], ["Put it into the vertical equation.", R`y = (v_0 \sinθ)\frac{x}{v_0 \cosθ} − \frac{1}{2}g(\frac{x}{v_0 \cosθ})^2`]],
    R`y = x \tanθ − \frac{gx^2}{2v_0^2 \cos^2θ}`, R`It has the form $y = bx − cx^2$, which is a parabola. It is handy for asking "does it clear the wall?"`);
  d("1-5", "roof", "Landing time from a height", R`Launch from height $h$ with vertical velocity $v_{0y}$. The ground is $y = 0$.`, [
    ["Write the vertical equation.", R`0 = h + v_{0y}t − \frac{1}{2}gt^2`], ["Put it in standard form.", R`\frac{1}{2}gt^2 − v_{0y}t − h = 0`], [R`Use the quadratic formula. The minus root gives a time before launch, so keep the plus root.`]],
    R`t = \frac{v_{0y} + \sqrt{v_{0y}^2 + 2gh}}{g}`, R`The square root is the size of the vertical velocity at landing.`);
  d("1-5", "land", "Landing speed does not depend on the angle", R`Launch at $v_0$ and any angle from height $h$.`, [
    ["Find the vertical velocity at the ground.", R`v_y^2 = v_{0y}^2 + 2gh`], ["Combine it with the unchanged horizontal velocity.", R`v^2 = v_x^2 + v_y^2 = v_{0x}^2 + v_{0y}^2 + 2gh`], ["The first two terms are the launch speed squared."]],
    R`v = \sqrt{v_0^2 + 2gh}`, R`The direction at landing does depend on the angle. Energy conservation (topic 3.4) gives the same result in one line.`);

  /* ===== 2.1 ===== */
  d("2-1", "cm", "Center of mass of two objects", R`The center of mass is the balance point, where each mass times its distance is equal.`, [
    [R`Put masses at $x_1$ and $x_2$ with the balance point between them.`, R`m_1(x_{cm} − x_1) = m_2(x_2 − x_{cm})`], [R`Multiply out and collect the $x_{cm}$ terms.`, R`(m_1 + m_2)x_{cm} = m_1x_1 + m_2x_2`]],
    R`x_{cm} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}`, R`More objects just add more terms on the top and bottom. For a flat layout, do the same thing again for $y$.`);
  d("2-1", "cmdist", "The center of mass sits closer to the heavier object", R`Two masses a distance $d$ apart, at distances $r_1$ and $r_2$ from the center of mass.`, [
    ["Balance, and the two distances add up to the total.", R`m_1r_1 = m_2r_2`, R`r_1 + r_2 = d`], [R`Replace $r_2$ with $d − r_1$ and solve.`, R`m_1r_1 = m_2d − m_2r_1`]],
    R`r_1 = \frac{m_2}{m_1 + m_2}d`, R`Object 1's distance has the other mass on top.`);
  d("2-1", "cmacc", "Only outside forces move the center of mass", R`Two objects that push on each other, each with an outside force on it.`, [
    ["Write Newton's second law for each.", R`F_1 + F_{\t{2 on 1}} = m_1a_1`, R`F_2 + F_{\t{1 on 2}} = m_2a_2`], ["Add them. The inside forces are equal and opposite, so they cancel.", R`F_1 + F_2 = m_1a_1 + m_2a_2`], ["The center of mass definition turns the right side into one term.", R`m_1a_1 + m_2a_2 = (m_1 + m_2)a_{cm}`]],
    R`ΣF_{ext} = m_{total}a_{cm}`, R`If the outside forces add to zero, the center of mass keeps its velocity, whatever the parts do to each other.`);

  /* ===== 2.2 ===== */
  d("2-2", "ramp", "Splitting weight on a ramp", R`Weight points straight down. The ramp is tilted by $θ$. Use one axis along the ramp and one perpendicular to it.`, [
    ["The ramp turned by θ from level, so the perpendicular line turned by θ from vertical. The angle between the weight and the perpendicular line is θ."], ["The perpendicular part touches the angle, so it uses cosine. The part along the ramp is across from it, so it uses sine.", R`F_{g⊥} = mg \cosθ`, R`F_{g∥} = mg \sinθ`]],
    R`F_{g∥} = mg \sinθ, F_{g⊥} = mg \cosθ`, R`Check with a flat floor: at $θ = 0$ the part along the surface is 0 and the perpendicular part is the full weight.`);
  d("2-2", "angN", "Normal force with an angled pull or push", R`A box on a level floor with a force $F$ at angle $θ$ to the horizontal. It does not leave the floor.`, [
    ["Pulling up at an angle: vertical forces balance.", R`F_N + F \sinθ = mg`, R`F_N = mg − F \sinθ`], ["Pushing down at an angle: the vertical part now adds to the weight.", R`F_N = mg + F \sinθ`]],
    R`F_{N,pull} = mg − F \sinθ, F_{N,push} = mg + F \sinθ`, R`[o:The normal force is not always $mg$.] This is why pulling a suitcase is easier than pushing it.`);

  /* ===== 2.3 ===== */
  d("2-3", "rope", "Why a light rope has the same tension everywhere", R`A piece of rope of mass $m$ is pulled by $F_{T1}$ on one end and $F_{T2}$ on the other.`, [
    ["Write Newton's second law for the rope.", R`F_{T1} − F_{T2} = ma`], ["An ideal rope has no mass.", R`F_{T1} − F_{T2} = 0`]],
    R`F_{T1} = F_{T2}`, R`For a heavy hanging chain this fails: each link holds up everything below it, so the tension is greatest at the top.`);
  d("2-3", "recoil", "Two objects pushing apart", R`A and B push only on each other.`, [
    ["The forces are equal in size and opposite in direction.", R`F_{\t{A on B}} = −F_{\t{B on A}}`], ["Use Newton's second law on each side.", R`m_Ba_B = −m_Aa_A`]],
    R`\frac{a_A}{a_B} = −\frac{m_B}{m_A}`, R`Equal forces, unequal accelerations. The lighter one accelerates more.`);
  d("2-3", "contact", "Contact force between two pushed blocks", R`A force $F$ pushes block 1, which pushes block 2, on a frictionless floor.`, [
    ["Treat both as one system.", R`a = \frac{F}{m_1 + m_2}`], ["Look at block 2 alone. The contact force is the only horizontal force on it.", R`F_c = m_2a`]],
    R`F_c = \frac{m_2}{m_1 + m_2}F`, R`The contact force only has to move what is in front of it. A train of blocks tied by ropes works the same way: each rope pulls only what is behind it.`);

  /* ===== 2.4 ===== */
  d("2-4", "sym", "Two matching cables holding a sign", R`A weight hangs from two cables, each at angle $θ$ above the horizontal.`, [
    ["The horizontal parts are equal and opposite, so the tensions match."], ["The two vertical parts together hold the weight.", R`2F_T \sinθ = mg`]],
    R`F_T = \frac{mg}{2 \sinθ}`, R`As the cables get flatter, $\sinθ$ shrinks and the tension grows without limit. A cable can never be pulled perfectly level with a weight on it.`);
  d("2-4", "two", "Two cables at different angles", R`Cable 1 at angle $θ_1$ and cable 2 at angle $θ_2$ above the horizontal, on opposite sides.`, [
    ["Horizontal balance.", R`F_{T1} \cosθ_1 = F_{T2} \cosθ_2`, R`F_{T2} = F_{T1}\frac{\cosθ_1}{\cosθ_2}`], ["Vertical balance.", R`F_{T1} \sinθ_1 + F_{T2} \sinθ_2 = mg`], [R`Replace $F_{T2}$ and multiply through by $\cosθ_2$.`, R`F_{T1}(\sinθ_1 \cosθ_2 + \cosθ_1 \sinθ_2) = mg \cosθ_2`], ["The bracket is the sine of a sum."]],
    R`F_{T1} = \frac{mg \cosθ_2}{\sin(θ_1 + θ_2)}`, R`Swap the 1 and the 2 for the other cable. The steeper cable carries more.`);
  d("2-4", "hold", "Rope holding a block on a frictionless ramp", R`A block at rest on a ramp at angle $θ$, with a rope along the ramp.`, [
    ["Along the ramp the forces balance.", R`F_T − mg \sinθ = 0`], ["Perpendicular to the ramp they balance too.", R`F_N − mg \cosθ = 0`]],
    R`F_T = mg \sinθ, F_N = mg \cosθ`, R`The same answer holds if the block moves up or down the ramp at a constant velocity.`);

  /* ===== 2.5 ===== */
  d("2-5", "elev", "Scale reading in an elevator", R`A person of mass $m$ stands on a scale. The acceleration is $a$, with up positive.`, [
    ["Only the normal force and the weight act.", R`F_N − mg = ma`]],
    R`F_N = m(g + a)`, R`Put in a negative $a$ when the acceleration is down. If $a = −g$ (free fall), the scale reads zero. [o:Direction of travel does not matter, only the acceleration.]`);
  d("2-5", "slide", "Sliding down a frictionless ramp", R`Weight and normal force only.`, [
    ["Along the ramp, only part of the weight acts.", R`mg \sinθ = ma`], ["Every term has an m, so divide it out."]],
    R`a = g \sinθ`, R`[o:The mass cancels.] At 90° it gives $g$, which is free fall. At 0° it gives 0.`);
  d("2-5", "atwood", "Atwood machine", R`Masses $m_1$ and $m_2$ hang over an ideal pulley, with $m_2 > m_1$. One rope means one acceleration $a$ and one tension $F_T$.`, [
    [R`The light one goes up.`, R`F_T − m_1g = m_1a`], ["The heavy one goes down.", R`m_2g − F_T = m_2a`], ["Add the equations. The tension cancels.", R`m_2g − m_1g = (m_1 + m_2)a`], [R`Solve for $a$, then put it into the first equation.`, R`F_T = m_1(g + a) = m_1g\frac{(m_1 + m_2) + (m_2 − m_1)}{m_1 + m_2}`]],
    R`a = \frac{(m_2 − m_1)g}{m_1 + m_2}, F_T = \frac{2m_1m_2g}{m_1 + m_2}`, R`If the masses are equal, $a = 0$ and the tension is $mg$. The tension is always between the two weights.`);
  d("2-5", "table", "Block on a table with a hanging block", R`$m_1$ slides on the table, $m_2$ hangs and moves down. Include friction $μ_k$ now, and set it to 0 for a smooth table.`, [
    ["Block on the table.", R`F_T − μ_km_1g = m_1a`], ["Hanging block, with down positive.", R`m_2g − F_T = m_2a`], ["Add them.", R`m_2g − μ_km_1g = (m_1 + m_2)a`], ["Put the acceleration into the hanging block's equation.", R`F_T = m_2(g − a) = \frac{m_1m_2g(1 + μ_k)}{m_1 + m_2}`]],
    R`a = \frac{m_2g − μ_km_1g}{m_1 + m_2}, F_T = \frac{m_1m_2g(1 + μ_k)}{m_1 + m_2}`, R`The tension is less than $m_2g$ whenever the hanging block speeds up downward.`);
  d("2-5", "ramphang", "Block on a ramp tied to a hanging block", R`$m_1$ on a ramp at $θ$, $m_2$ hanging, with $m_2$ moving down.`, [
    ["Block on the ramp. Gravity and friction both point down the ramp.", R`F_T − m_1g \sinθ − μ_km_1g \cosθ = m_1a`], ["Hanging block.", R`m_2g − F_T = m_2a`], ["Add them and solve."]],
    R`a = \frac{m_2g − m_1g \sinθ − μ_km_1g \cosθ}{m_1 + m_2}`, R`Compare $m_2$ with $m_1 \sinθ$ first to see which way it wants to go. [o:If it moves the other way, friction flips too.]`);
  d("2-5", "tworamps", "Two blocks on two ramps", R`Frictionless ramps at $θ_1$ and $θ_2$, one rope over the top, with $m_2$ sliding down.`, [
    ["Write one equation for each block along its own ramp.", R`F_T − m_1g \sinθ_1 = m_1a`, R`m_2g \sinθ_2 − F_T = m_2a`], ["Add them."]],
    R`a = \frac{m_2g \sinθ_2 − m_1g \sinθ_1}{m_1 + m_2}`, R`This one formula covers the other frictionless setups with two blocks on one rope. Set both angles to 90° for an Atwood machine. Set $θ_1 = 0$ and $θ_2 = 90°$ for the table and hanging block.`);

  /* ===== 2.6 ===== */
  d("2-6", "g", "Gravitational field strength", R`Newton's law of gravitation, for a mass $m$ at distance $r$ from the center of a planet of mass $M$.`, [
    ["The gravitational force is the weight.", R`mg = \frac{GMm}{r^2}`], [R`Divide both sides by $m$.`]],
    R`g = \frac{GM}{r^2}`, R`[o:$r$ is measured from the center, not from the surface.] The small mass cancels, so every object falls with the same acceleration.`);
  d("2-6", "alt", "Gravity at a height above the surface", R`A height $h$ above a planet of radius $R$ whose surface field is $g_0$.`, [
    ["Write the field at both places.", R`g_0 = \frac{GM}{R^2}`, R`g = \frac{GM}{(R + h)^2}`], [R`Divide one by the other. $GM$ cancels.`]],
    R`g = g_0(\frac{R}{R + h})^2`, R`At one radius up, $g$ drops to one fourth. In low orbit, $h$ is small, so $g$ is still about 90% of the surface value.`);
  d("2-6", "planet", "Surface gravity from mass and radius ratios", R`A planet with $a$ times Earth's mass and $b$ times Earth's radius.`, [
    ["Write the field and pull the factors out.", R`g_p = \frac{G(aM)}{(bR)^2} = \frac{a}{b^2} \frac{GM}{R^2}`]],
    R`g_p = \frac{a}{b^2}g`, R`The radius factor is squared, the mass factor is not. No big numbers needed.`);
  d("2-6", "dens", "Surface gravity from density", R`A uniform sphere of density $ρ$ and radius $R$.`, [
    ["Mass is density times volume.", R`M = ρ\frac{4}{3}πR^3`], [R`Put it into $g = GM/R^2$ and cancel $R^2$.`]],
    R`g = \frac{4}{3}πGρR`, R`Two planets made of the same material: the one with twice the radius has twice the surface gravity.`);
  d("2-6", "null", "The point where two gravitational pulls cancel", R`Masses $M_1$ and $M_2$ a distance $d$ apart. The point is a distance $x$ from $M_1$, between them.`, [
    ["Set the two fields equal in size.", R`\frac{GM_1}{x^2} = \frac{GM_2}{(d − x)^2}`], ["Cancel G and take the square root of both sides.", R`\frac{d − x}{x} = \sqrt{\frac{M_2}{M_1}}`]],
    R`x = \frac{d}{1 + \sqrt{M_2/M_1}}`, R`The point is closer to the smaller mass.`);
  d("2-6", "equiv", "Why everything falls at the same rate", R`Newton's second law uses inertial mass. The law of gravitation uses gravitational mass.`, [
    ["Gravity is the only force.", R`m_{inertial}a = m_{gravitational}g`, R`a = \frac{m_{gravitational}}{m_{inertial}}g`], ["Experiments find that the two masses are equal, so the fraction is 1."]],
    R`a = g`, R`A heavier object is pulled harder and is also harder to accelerate, by exactly the same factor.`);

  /* ===== 2.7 ===== */
  d("2-7", "angle", "The angle where a block slips", R`A block at rest on a ramp that is slowly tilted. At the limit, static friction is at its maximum and $a$ is still 0.`, [
    ["Balance along the ramp and perpendicular to it.", R`mg \sinθ = F_{fs,max}`, R`F_N = mg \cosθ`], ["Use the friction limit.", R`mg \sinθ = μ_smg \cosθ`], [R`Cancel $mg$ and divide by $\cosθ$.`]],
    R`μ_s = \tanθ_{max}`, R`[o:The mass cancels], so a full box and an empty one slip at the same angle. This is the easiest way to measure $μ_s$.`);
  d("2-7", "const", "Sliding down at constant velocity", R`A block sliding down a ramp at a steady speed, so $a = 0$.`, [
    ["Kinetic friction balances the pull along the ramp.", R`mg \sinθ = μ_kmg \cosθ`]],
    R`μ_k = \tanθ`, R`Same shape as the slip angle, but for the kinetic coefficient. $μ_k$ is usually less than $μ_s$, so this angle is usually smaller.`);
  d("2-7", "down", "Acceleration sliding down with friction", R`A block sliding down. Friction points up the ramp.`, [
    ["Newton's second law along the ramp.", R`mg \sinθ − μ_kmg \cosθ = ma`], [R`Divide by $m$.`]],
    R`a = g(\sinθ − μ_k \cosθ)`, R`If the bracket is negative, a moving block slows down.`);
  d("2-7", "rampup", "Acceleration sliding up with friction", R`A block sent up the ramp. Now friction points down the ramp, the same way as gravity's pull.`, [
    ["Both point down the ramp, so they add.", R`mg \sinθ + μ_kmg \cosθ = ma`]],
    R`a = g(\sinθ + μ_k \cosθ)\t{, down the ramp}`, R`It slows down faster on the way up than it speeds up on the way back, so if it slides back, the trip up takes less time.`);
  d("2-7", "skid", "Sliding to a stop on a level floor", R`A block moving at $v_0$ with only kinetic friction along the floor.`, [
    ["Find the acceleration.", R`μ_kmg = ma`, R`a = μ_kg`], ["Use the stopping distance.", R`Δx = \frac{v_0^2}{2a}`]],
    R`Δx = \frac{v_0^2}{2μ_kg}`, R`The mass cancels. From the same speed, a loaded truck and an empty one skid the same distance if $μ_k$ is the same.`);
  d("2-7", "pull", "Angled pull on a rough floor", R`A force $F$ at $θ$ above the horizontal pulls a sliding box.`, [
    ["Vertical balance gives the normal force.", R`F_N = mg − F \sinθ`], ["Horizontal.", R`F \cosθ − μ_k(mg − F \sinθ) = ma`]],
    R`a = \frac{F \cosθ − μ_k(mg − F \sinθ)}{m}`, R`For a push that points down at $θ$, change $−F \sinθ$ to $+F \sinθ$.`);
  d("2-7", "wall", "Holding a block against a wall", R`You push horizontally with $F$ on a block against a vertical wall.`, [
    ["Horizontal balance: your push sets the normal force.", R`F_N = F`], ["Vertical balance: friction holds the weight. At the smallest push it is at its maximum.", R`μ_sF = mg`]],
    R`F_{min} = \frac{mg}{μ_s}`, R`Friction points up here. The normal force is horizontal and has nothing to do with $mg$ directly.`);
  d("2-7", "stack", "Greatest acceleration before a stacked box slips", R`A box rides on a truck bed or on another block. Static friction is the only horizontal force on it.`, [
    ["Friction gives the top box its acceleration.", R`F_{fs} = ma`], ["The most it can give.", R`μ_smg = ma_{max}`]],
    R`a_{max} = μ_sg`, R`Friction points forward here, the same way the box accelerates. For blocks stacked on a frictionless floor, the greatest push on the bottom one is $(m_1 + m_2)μ_sg$.`);

  /* ===== 2.8 ===== */
  d("2-8", "hang", "Stretch of a hanging spring", R`A mass hangs at rest from a spring.`, [
    ["The spring force balances the weight.", R`kΔx = mg`]], R`Δx = \frac{mg}{k}`, R`A graph of force against stretch is a straight line with slope $k$. A stiffer spring has a steeper line.`);
  d("2-8", "acc", "Hanging spring in an accelerating elevator", R`The spring must hold the mass and accelerate it upward at $a$.`, [
    ["Newton's second law, up positive.", R`kΔx − mg = ma`]], R`Δx = \frac{m(g + a)}{k}`, R`It is the elevator scale again, with the spring as the scale.`);
  d("2-8", "par", "Two springs side by side", R`Two springs share a load and stretch by the same $Δx$.`, [
    ["The forces add.", R`F = k_1Δx + k_2Δx = (k_1 + k_2)Δx`]], R`k_{both} = k_1 + k_2`, R`Side by side is stiffer than either spring alone.`, true);
  d("2-8", "ser", "Two springs end to end", R`Each spring carries the same force $F$, and the stretches add.`, [
    ["Add the stretches.", R`Δx = \frac{F}{k_1} + \frac{F}{k_2}`], [R`Compare with $Δx = F/k_{both}$ and cancel $F$.`]], R`\frac{1}{k_{both}} = \frac{1}{k_1} + \frac{1}{k_2}`, R`End to end is softer than either spring alone. Cutting a spring in half does the opposite: each half has twice the $k$.`, true);

  /* ===== 2.9 ===== */
  d("2-9", "ac", "Centripetal acceleration", R`An object moves at steady speed $v$ around a circle of radius $r$. In a short time $Δt$ it turns through a small angle.`, [
    ["The two position arrows and the short path between them make a thin triangle. So do the two velocity arrows and the change in velocity."], ["Velocity is always perpendicular to the radius, so both arrows turn through the same angle. The triangles have the same shape.", R`\frac{|Δv|}{v} = \frac{|Δr|}{r}`], ["In a very short time, the path is nearly straight.", R`|Δr| = vΔt`, R`|Δv| = \frac{v^2Δt}{r}`], [R`Divide by $Δt$.`]],
    R`a_c = \frac{v^2}{r}`, R`The change in velocity points toward the center, so the acceleration does too, even though the speed never changes.`);
  d("2-9", "per", "Acceleration from the period", R`One full circle takes a time $T$.`, [
    ["Speed is the distance around over the time.", R`v = \frac{2πr}{T}`], [R`Put it into $a_c = v^2/r$.`, R`a_c = \frac{4π^2r^2}{T^2r}`]], R`a_c = \frac{4π^2r}{T^2} = 4π^2f^2r`, R`On one spinning disk every point has the same $T$, so points farther out have more acceleration. This is not a conflict with $v^2/r$, because $v$ also grows with $r$.`);
  d("2-9", "flat", "Fastest speed on a flat curve", R`Static friction is the only force toward the center.`, [
    ["Vertical balance.", R`F_N = mg`], ["At the fastest speed friction is at its maximum.", R`μ_smg = \frac{mv^2}{r}`], ["Cancel m and take the square root."]], R`v_{max} = \sqrt{μ_sgr}`, R`[o:The mass cancels.] A curve with 4 times the radius allows 2 times the speed.`);
  d("2-9", "bank", "Banked curve without friction", R`The normal force tilts toward the center by the bank angle $θ$. The acceleration is horizontal, so use level axes.`, [
    ["Vertical balance.", R`F_N \cosθ = mg`], ["Toward the center.", R`F_N \sinθ = \frac{mv^2}{r}`], [R`Divide the second by the first. $F_N$ and $m$ cancel.`]], R`\tanθ = \frac{v^2}{rg}`, R`Go faster than this and the car needs friction down the bank. Go slower and it needs friction up the bank. On the exam, those two cases are in words only.`);
  d("2-9", "cone", "Conical pendulum: speed and period", R`A ball on a string of length $L$ circles horizontally, with the string at $θ$ from the vertical. The radius is $r = L \sinθ$.`, [
    ["Vertical balance.", R`F_T \cosθ = mg`], ["Toward the center.", R`F_T \sinθ = \frac{mv^2}{r}`], ["Divide.", R`v^2 = rg \tanθ`], [R`Use $T = 2πr/v$, square it, and put in $v^2$ and $r$.`, R`T^2 = \frac{4π^2r^2}{rg \tanθ} = \frac{4π^2L \sinθ}{g \tanθ}`]], R`v = \sqrt{rg \tanθ}, T = 2π\sqrt{\frac{L \cosθ}{g}}`, R`It is the banked curve again, with tension in place of the normal force.`);
  d("2-9", "top", "Slowest speed at the top of a vertical circle", R`At the top, gravity and tension (or the track's push) both point down, toward the center.`, [
    ["Newton's second law toward the center.", R`F_T + mg = \frac{mv^2}{r}`], ["Going slower needs less total force, so the tension shrinks. The slowest speed is when it reaches zero.", R`mg = \frac{mv_{min}^2}{r}`]], R`F_{T,top} = \frac{mv^2}{r} − mg, v_{min} = \sqrt{gr}`, R`At this speed gravity alone turns the ball. Slower than this and the string goes slack.`);
  d("2-9", "bot", "Tension at the bottom, and the 6mg rule", R`At the bottom, tension points up toward the center and gravity points away.`, [
    ["Newton's second law toward the center.", R`F_{T,bot} = \frac{mv_{bot}^2}{r} + mg`], ["Subtract the tension at the top.", R`F_{T,bot} − F_{T,top} = \frac{m(v_{bot}^2 − v_{top}^2)}{r} + 2mg`], [R`Energy conservation over the height $2r$ (topic 3.4).`, R`v_{bot}^2 − v_{top}^2 = 4gr`]], R`F_{T,bot} − F_{T,top} = 6mg`, R`The difference is 6 times the weight at any speed, as long as the ball swings freely and goes fast enough to keep the string tight all the way around.`);
  d("2-9", "hill", "Normal force over a hill and through a dip", R`A car on a round hill or dip of radius $r$.`, [
    ["Top of a hill: the center is below, so down is positive.", R`mg − F_N = \frac{mv^2}{r}`, R`F_N = mg − \frac{mv^2}{r}`], ["Bottom of a dip: the center is above, so up is positive.", R`F_N − mg = \frac{mv^2}{r}`, R`F_N = mg + \frac{mv^2}{r}`], [R`The car leaves the hill when $F_N = 0$.`, R`mg = \frac{mv^2}{r}`]], R`F_{N,hill} = mg − \frac{mv^2}{r}, F_{N,dip} = mg + \frac{mv^2}{r}, v_{lift} = \sqrt{gr}`, R`You feel light over a hill and heavy in a dip.`);
  d("2-9", "rotor", "Riders stuck to a spinning wall", R`A round room of radius $r$ spins and the floor drops away. The wall pushes in on the rider and friction holds the rider up.`, [
    ["The wall's push turns the rider.", R`F_N = \frac{mv^2}{r}`], ["Friction holds the weight. At the slowest speed it is at its maximum.", R`μ_s\frac{mv^2}{r} = mg`]], R`v_{min} = \sqrt{\frac{gr}{μ_s}}`, R`The mass cancels, so heavy and light riders with the same $μ_s$ stick at the same speed.`);
  d("2-9", "total", "Total acceleration when the speed is also changing", R`$a_c$ points to the center. The tangential acceleration $a_t = Δv/Δt$ points along the path.`, [
    ["They are perpendicular, so use the Pythagorean theorem.", R`a^2 = a_c^2 + a_t^2`]], R`a = \sqrt{(\frac{v^2}{r})^2 + a_t^2}`, R`$a_t$ changes the speed and $a_c$ changes the direction.`);
  d("2-9", "orbit", "Orbital speed", R`Gravity is the only force on a satellite in a circular orbit.`, [
    ["Set gravity equal to what the circle needs.", R`\frac{GMm}{r^2} = \frac{mv^2}{r}`], [R`Cancel $m$ and one $r$.`, R`v^2 = \frac{GM}{r}`]], R`v = \sqrt{\frac{GM}{r}}`, R`Higher orbits are slower. The satellite's mass does not matter.`);
  d("2-9", "kepler", "Kepler's third law, and weighing a planet", R`The orbital speed, and $v = 2πr/T$.`, [
    ["Set the two expressions for the speed squared equal.", R`\frac{4π^2r^2}{T^2} = \frac{GM}{r}`], [R`Solve for $T^2$.`, R`T^2 = \frac{4π^2}{GM}r^3`], ["Or solve for the mass of the planet.", R`M = \frac{4π^2r^3}{GT^2}`]], R`T^2 = \frac{4π^2}{GM}r^3`, R`For two satellites of the same planet, $(T_1/T_2)^2 = (r_1/r_2)^3$. One moon's orbit is enough to find the planet's mass.`);

  /* ===== 3.1, 3.2 ===== */
  d("3-1", "ratio", "How kinetic energy scales", R`$K = \frac{1}{2}mv^2$, with the mass multiplied by $a$ and the speed by $b$.`, [
    ["Put the factors in and pull them out.", R`K_2 = \frac{1}{2}(am)(bv)^2 = ab^2 \frac{1}{2}mv^2`]], R`K_2 = ab^2K_1`, R`Doubling the speed gives 4 times the energy. Doubling the mass gives only 2 times.`);
  d("3-2", "we", "Work-energy theorem", R`A constant net force along the motion, Newton's second law, and $v^2 = v_0^2 + 2aΔx$.`, [
    ["Solve the motion equation for the acceleration.", R`a = \frac{v^2 − v_0^2}{2Δx}`], [R`Put it into $F_{net} = ma$.`, R`F_{net} = m\frac{v^2 − v_0^2}{2Δx}`], [R`Multiply both sides by $Δx$.`, R`F_{net}Δx = \frac{1}{2}mv^2 − \frac{1}{2}mv_0^2`]], R`W_{net} = ΔK`, R`This is where the $\frac{1}{2}mv^2$ comes from. The theorem is also true when the force changes.`);
  d("3-2", "cos", "Work by a force at an angle", R`A constant force $F$ at angle $θ$ to the displacement $d$.`, [
    ["Split the force. The part perpendicular to the motion does no work.", R`F_∥ = F \cosθ`]], R`W = Fd \cosθ`, R`At 0° the work is $+Fd$, at 90° it is 0, and at 180° it is $−Fd$. That is why friction on a block sliding across a floor does negative work and the normal force on a level floor does none.`);
  d("3-2", "grav", "Work by gravity depends only on height", R`A block slides a distance $d$ down a ramp at angle $θ$, dropping a height $h$.`, [
    ["The part of the weight along the ramp.", R`W_g = (mg \sinθ)d`], ["Trigonometry on the ramp.", R`h = d \sinθ`]], R`W_g = mgh`, R`The angle disappeared. Steep or shallow, or a curved track, the work is the same. That is what makes gravity a conservative force.`);
  d("3-2", "skidenergy", "Stopping distance from energy", R`A block at $v_0$ slides to rest on a level floor.`, [
    ["Friction is the only force that does work.", R`−μ_kmgd = 0 − \frac{1}{2}mv_0^2`], ["Cancel m and solve."]], R`d = \frac{v_0^2}{2μ_kg}`, R`Same result as in topic 2.7, without finding the acceleration.`);

  /* ===== 3.3 ===== */
  d("3-3", "ug", "Gravitational potential energy near the ground", R`Change in potential energy is minus the work done by the conservative force.`, [
    [R`Lift an object by $Δy$. Gravity points down.`, R`W_g = −mgΔy`], ["Change the sign.", R`ΔU = −W_g`]], R`ΔU_g = mgΔy`, R`Only the change matters, so you may put the zero level anywhere.`);
  d("3-3", "us", "Energy stored in a spring", R`The force needed to stretch a spring grows from 0 to $kΔx$.`, [
    ["The work is the area under the force graph, which is a triangle.", R`W = \frac{1}{2}(\t{base})(\t{height}) = \frac{1}{2}(Δx)(kΔx)`]], R`U_s = \frac{1}{2}k(Δx)^2`, R`Twice the stretch stores 4 times the energy. Stretching and squeezing by the same amount store the same.`);
  d("3-3", "near", "Why mgh is the close-up version of −Gm₁m₂/r", R`$U = −GMm/r$, moving from the surface at $R$ up to $R + h$.`, [
    ["Subtract the starting energy from the final energy.", R`ΔU = −\frac{GMm}{R + h} + \frac{GMm}{R}`], ["Use a common denominator.", R`ΔU = \frac{GMmh}{R(R + h)}`], [R`Near the ground $h$ is tiny next to $R$, so $R + h$ is almost $R$.`, R`ΔU ≈ \frac{GM}{R^2}mh`], [R`$GM/R^2$ is $g$.`]], R`ΔU ≈ mgh`, R`Far from the surface the approximation fails, and you must use the $1/r$ form.`);

  /* ===== 3.4 ===== */
  d("3-4", "mech", "Conservation of mechanical energy", R`The work-energy theorem, when only conservative forces do work.`, [
    ["Net work is the change in kinetic energy.", R`W = K_2 − K_1`], ["Conservative work is minus the change in potential energy.", R`W = −(U_2 − U_1)`], ["Set them equal and collect."]], R`K_1 + U_1 = K_2 + U_2`, R`If friction acts, $F_{fk}d$ joins the right side as heat.`);
  d("3-4", "gh", "Speed at the bottom of any frictionless track", R`Starts from rest at height $h$.`, [
    ["Energy at the top equals energy at the bottom.", R`mgh = \frac{1}{2}mv^2`], ["Cancel m, multiply by 2, and take the square root."]], R`v = \sqrt{2gh}`, R`The shape of the track and the mass do not matter. It is the same speed as a straight drop.`);
  d("3-4", "pend", "Pendulum speed at the bottom", R`A pendulum of length $L$ is released from rest at angle $θ$ from the vertical.`, [
    [R`At angle $θ$ the bob is a distance $L \cosθ$ below the pivot. At the bottom it is $L$ below.`, R`h = L − L \cosθ`], ["Use the speed from a drop."]], R`v = \sqrt{2gL(1 − \cosθ)}`, R`Tension does no work, because it is always perpendicular to the motion.`);
  d("3-4", "threemg", "Tension at the bottom of a swing from level", R`A pendulum released from horizontal, so $θ = 90°$.`, [
    ["Speed at the bottom.", R`v^2 = 2gL`], ["Forces at the bottom.", R`F_T − mg = \frac{mv^2}{L} = 2mg`]], R`F_T = 3mg`, R`The length cancels. Every pendulum released from level pulls with 3 times its weight.`);
  d("3-4", "circ", "Speed at the top and bottom of a vertical circle", R`A ball on a string, or a block sliding on the inside of a loop, no friction. The top is $2r$ above the bottom.`, [
    ["Energy at the bottom equals energy at the top.", R`\frac{1}{2}mv_{bot}^2 = \frac{1}{2}mv_{top}^2 + mg(2r)`], ["Cancel m and multiply by 2."]], R`v_{bot}^2 = v_{top}^2 + 4gr`, R`To just make it around, $v_{top}^2 = gr$, so $v_{bot} = \sqrt{5gr}$.`);
  d("3-4", "loop", "Lowest starting height for a loop", R`A block starts from rest at height $h$ and must stay on a loop of radius $r$.`, [
    ["At the slowest safe speed, gravity alone turns it at the top.", R`v_{top}^2 = gr`], ["Energy from the start to the top of the loop.", R`mgh = \frac{1}{2}m(gr) + mg(2r)`], [R`Cancel $mg$.`]], R`h = \frac{5}{2}r`, R`A start at the height of the loop's top ($2r$) is not enough. The block would need all of its energy just to reach that height, so it falls off the track before it gets to the top.`);
  d("3-4", "spr", "Launch speed from a spring", R`A block $m$ against a spring squeezed by $Δx$, on a frictionless level floor.`, [
    ["Spring energy becomes kinetic energy.", R`\frac{1}{2}k(Δx)^2 = \frac{1}{2}mv^2`], ["Cancel the halves and take the square root."]], R`v = Δx\sqrt{\frac{k}{m}}`, R`The speed grows in step with the squeeze, but the energy grows with its square.`);
  d("3-4", "sprup", "How high a spring can shoot", R`A spring squeezed by $Δx$ launches $m$ straight up. Measure $h$ from the squeezed position.`, [
    ["All the spring energy becomes height.", R`\frac{1}{2}k(Δx)^2 = mgh`]], R`h = \frac{k(Δx)^2}{2mg}`, R`You can skip the speed at the middle completely, because energy only needs a start and an end.`);
  d("3-4", "fric", "Speed at the bottom of a rough ramp", R`A block starts from rest and slides a distance $d$ down a ramp at $θ$.`, [
    ["Potential energy becomes kinetic energy and heat.", R`mgd \sinθ = \frac{1}{2}mv^2 + μ_kmg \cosθ d`], ["Cancel m and solve."]], R`v = \sqrt{2gd(\sinθ − μ_k \cosθ)}`, R`It matches $v^2 = 2ad$ with the ramp acceleration from topic 2.7.`);
  d("3-4", "upramp", "How far a block slides up a rough ramp", R`A block starts up the ramp at $v_0$ and stops after a distance $d$.`, [
    ["Kinetic energy becomes height and heat.", R`\frac{1}{2}mv_0^2 = mgd \sinθ + μ_kmg \cosθ d`]], R`d = \frac{v_0^2}{2g(\sinθ + μ_k \cosθ)}`, R`With no friction it rises to $v_0^2/2g$, whatever the angle.`);
  d("3-4", "off", "Ramp, then off a table", R`A block slides from rest down a frictionless ramp of height $H$ and leaves a table of height $h$ horizontally.`, [
    ["Speed at the edge.", R`v = \sqrt{2gH}`], ["Time to fall.", R`t = \sqrt{\frac{2h}{g}}`], ["Multiply.", R`Δx = \sqrt{2gH} \sqrt{\frac{2h}{g}} = \sqrt{4Hh}`]], R`Δx = 2\sqrt{Hh}`, R`Both $g$ and the mass cancel. The same setup lands in the same spot on the Moon.`);
  d("3-4", "atw", "Connected blocks by energy", R`An Atwood machine or a table and hanging block starts from rest. $m_2$ drops a distance $h$.`, [
    ["Both blocks have the same speed. Block 1 rises (Atwood).", R`m_2gh = m_1gh + \frac{1}{2}(m_1 + m_2)v^2`], [R`For a table, block 1 does not rise. Replace $m_1gh$ with the heat $μ_km_1gh$, or with 0 if there is no friction.`]], R`\t{Atwood: }v = \sqrt{\frac{2(m_2 − m_1)gh}{m_1 + m_2}}`, R`Tension never appears. For the whole system it does equal positive and negative work.`);
  d("3-4", "dome", "Where a block leaves a frictionless dome", R`A block slides from rest at the top of a dome of radius $r$. $θ$ is measured from the vertical.`, [
    [R`It has dropped $r(1 − \cosθ)$.`, R`v^2 = 2gr(1 − \cosθ)`], ["Toward the center, with the normal force just reaching zero.", R`mg \cosθ = \frac{mv^2}{r}`], ["Combine.", R`\cosθ = 2 − 2 \cosθ`]], R`\cosθ = \frac{2}{3}, θ ≈ 48°`, R`It does not depend on the mass, the radius or $g$. This is a classic mix of energy and circular motion.`, true);

  /* ===== 3.5 ===== */
  d("3-5", "fv", "Power from force and velocity", R`Average power is work over time.`, [
    ["Write the work done by a force along the motion.", R`P = \frac{W}{Δt} = \frac{F_∥Δx}{Δt}`], [R`$Δx/Δt$ is the velocity.`]], R`P = F_∥v = Fv \cosθ`, R`With the velocity at one instant, this is the power at that instant.`);
  d("3-5", "lift", "Power to lift or climb at a steady speed", R`Constant velocity, so the forces balance.`, [
    ["Straight up: the pull equals the weight.", R`P = mgv`], ["Up a rough ramp: the pull holds back gravity's part and friction.", R`F = mg \sinθ + μ_kmg \cosθ`]], R`P = mgv, P_{ramp} = mg(\sinθ + μ_k \cosθ)v`, R`Turn it around to find the top speed of an engine: $v_{max} = P/F_{needed}$.`);
  d("3-5", "grow", "Power while speeding up from rest", R`A constant net force $F = ma$ on an object starting from rest.`, [
    ["The speed grows with time.", R`v = at`], ["Power at that instant.", R`P_{inst} = Fv = ma^2t`], ["Average power up to that time.", R`P_{avg} = \frac{\frac{1}{2}mv^2}{t} = \frac{1}{2}ma^2t`]], R`P_{inst} = 2P_{avg}`, R`At the end of the push, the instantaneous power is twice the average.`);

  window.DERIV = L;
})();

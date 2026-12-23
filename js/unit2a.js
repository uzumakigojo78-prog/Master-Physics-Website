/* unit2a.js: Unit 2, Force and Translational Dynamics, topics 2.1 to 2.5. First quiz option is the right one. */
(function () {
  "use strict";
  const { svg, txt, line, rect, circ, path, arr, ground, fbd, rad } = D;

  /* ---------- 2.1 ---------- */
  LESSONS.push({
    id: "2-1", unit: 2, n: "2.1", title: "Systems and center of mass",
    idea: R`A system is the set of objects you decide to study. Its center of mass moves as if all the mass were at that one point and all the outside forces pushed there.`,
    figs: [{
      draw() {
        const X = v => 90 + v * 100;
        let s = line(X(0), 80, X(4), 80, "thick") + circ(X(0), 80, 20, "obj") + circ(X(4), 80, 32, "obj");
        s += txt(X(0), 85, "2 kg", { b: true }) + txt(X(4), 85, "6 kg", { b: true });
        s += `<polygon points="${X(3)},84 ${X(3) - 14},112 ${X(3) + 14},112" class="obj ink"/>` + txt(X(3), 50, "center of mass", { b: true });
        s += line(X(0), 140, X(4), 140, "axis");
        for (let v = 0; v <= 4; v++) s += line(X(v), 135, X(v), 145, "ln") + txt(X(v), 162, v + " m", { c: "tick" });
        return svg(580, 172, s, "A 2 kilogram ball at 0 meters and a 6 kilogram ball at 4 meters on a light rod. The center of mass is at 3 meters, closer to the heavier ball.");
      },
      cap: R`The rod balances at the center of mass, 3 m from the light ball and 1 m from the heavy one. It always sits closer to the heavier side.`
    }],
    points: [
      R`A **system** is the object or group of objects you choose to analyze. Everything else is the **environment**.`,
      R`An **internal force** is one part of the system pushing on another part. An **external force** comes from outside the system.`,
      R`[o:Only external forces can change how the center of mass moves.] Internal forces come in pairs that cancel.`,
      R`The **center of mass** is the average position of the mass, where heavier parts count for more.`,
      R`A uniform, symmetric object has its center of mass at its geometric center. For a ring or a donut, that point is in the empty hole.`,
      R`If the parts of a system all move together, you can treat the whole system as a single object. That is a fast way to find an acceleration.`,
      R`In two dimensions, do the same calculation twice: once for $x$ and once for $y$.`
    ],
    analogy: R`**Throwing a hammer.** A spinning hammer looks messy in the air, but one point on it, close to the heavy head, follows a perfectly smooth projectile curve. That point is the center of mass. You can find it by balancing the hammer on one finger.`,
    formulas: [
      { f: R`x_{cm} = \frac{Σm_ix_i}{Σm_i} = \frac{m_1x_1 + m_2x_2 + …}{m_1 + m_2 + …}`, m: R`Multiply each mass by its position, add them up, then divide by the total mass. The symbol Σ means "add them all".`, w: R`Finding the balance point of separate objects.`, ap: true },
      { f: R`a_{cm} = \frac{ΣF_{ext}}{m_{total}}`, m: R`The center of mass accelerates according to the outside forces and the total mass.`, w: R`Several objects that you treat as one system.`, ap: true }
    ],
    mistakes: [
      { x: R`Dividing a mass by its position, or forgetting the last division.`, ok: R`Order: multiply each $m × x$, add, then divide once by the total mass. The unit check is (kg·m) ÷ kg = m.`, mine: true },
      { x: R`Averaging the positions and ignoring the masses.`, ok: R`You can count on that only when all the masses are equal.` },
      { x: R`Including a rope between two boxes as a force on the two-box system.`, ok: R`The rope is inside the system, so its pulls cancel. It appears only when you study one box alone.` }
    ],
    problems: [
      {
        title: "Three carts on a line",
        q: R`Three small carts sit on a straight track: 2.0 kg at 0 m, 3.0 kg at 4.0 m, and 5.0 kg at 10 m. Where is the center of mass?`,
        given: [R`$m_1 = 2.0~kg$ at $x_1 = 0~m$`, R`$m_2 = 3.0~kg$ at $x_2 = 4.0~m$`, R`$m_3 = 5.0~kg$ at $x_3 = 10~m$`, R`$g = 10~m/s²$`],
        find: [R`the center of mass position $x_{cm}$`],
        fbd: () => fbd("the 5.0 kg cart", [["F_g = 50 N", -90, 50, "f-w"], ["F_N = 50 N", 90, 50, "f-n"]]),
        steps: [
          ["Multiply each mass by its position", R`$m_1x_1 = (\b{2.0~kg})(\b{0~m}) = 0~kg·m$`, R`$m_2x_2 = (\b{3.0~kg})(\b{4.0~m}) = 12~kg·m$`, R`$m_3x_3 = (\b{5.0~kg})(\b{10~m}) = 50~kg·m$`],
          ["Add the masses", R`$Σm = \b{2.0~kg} + \b{3.0~kg} + \b{5.0~kg} = 10~kg$`],
          ["Divide", R`$\p{x_{cm} = \frac{Σm_ix_i}{Σm_i}}$`, R`$\r{x_{cm}} = \frac{0~kg·m + 12~kg·m + 50~kg·m}{10~kg}$`, R`$\r{x_{cm}} = \frac{62~kg·m}{10~kg} = 6.2~m$`]
        ],
        ans: R`$x_{cm} = 6.2~m$`,
        why: R`The simple average of the positions is 4.7 m. The answer is farther right because half of the total mass is at 10 m, and the formula lets heavier objects pull the average toward themselves.`
      },
      {
        title: "Two boxes, one system",
        q: R`A 4.0 kg box and a 6.0 kg box are joined by a light rope on a frictionless floor. The 6.0 kg box is pulled to the right with 30 N. Find (a) the acceleration of the center of mass and (b) the tension in the rope between the boxes.`,
        given: [R`$m_1 = 4.0~kg$ (the back box)`, R`$m_2 = 6.0~kg$ (the front box)`, R`$F_{pull} = 30~N$ to the right`, R`no friction`, R`$g = 10~m/s²$`],
        find: [R`(a) the acceleration $a$`, R`(b) the tension $F_T$ between the boxes`],
        fbd: () => fbd("the two-box system", [["F_g = 100 N", -90, 100, "f-w"], ["F_N = 100 N", 90, 100, "f-n"], ["F_{pull} = 30 N", 0, 30, "f-t"]]) +
          fbd("the 4.0 kg box alone", [["F_g = 40 N", -90, 40, "f-w"], ["F_N = 40 N", 90, 40, "f-n"], ["F_T", 0, 12, "f-t"]]),
        steps: [
          ["(a) Choose both boxes as the system", R`The rope is now internal, so it is not on the first diagram. The total weight is $\p{F_g = mg}$.`, R`$F_g = (\b{4.0~kg} + \b{6.0~kg})(\b{10~m/s²}) = 100~N$`, R`The floor balances it with $F_N = 100~N$. The only sideways force is the pull.`, R`$\p{a = \frac{ΣF_{ext}}{m_{total}}}$`, R`$\r{a} = \frac{\b{30~N}}{\b{4.0~kg} + \b{6.0~kg}}$`, R`$\r{a} = \frac{30~N}{10~kg} = 3.0~m/s²$`],
          ["(b) Now choose only the back box", R`For this system the rope is external, so the tension appears. The boxes move together, so the back box also has $a = 3.0~m/s²$.`, R`$\p{F_T = m_1a}$`, R`$\r{F_T} = (\b{4.0~kg})(3.0~m/s²)$`, R`$\r{F_T} = 12~N$`]
        ],
        ans: R`(a) $a = 3.0~m/s²$ to the right. (b) $F_T = 12~N$`,
        why: R`Choosing the big system hid the tension and gave the acceleration in one line. Choosing the small system brought the tension back. Picking a system is a tool: choose it so the thing you do not want disappears.`
      }],
    quiz: [
      { q: R`A 1 kg ball is at 0 m and a 3 kg ball is at 8 m. Where is the center of mass?`, o: [
        [R`6 m`, R`(1 × 0 + 3 × 8) ÷ (1 + 3) = 24 ÷ 4 = 6 m.`],
        [R`4 m`, R`That is the midpoint. It would be right only for equal masses.`],
        [R`2 m`, R`This puts it near the light ball. The center of mass sits closer to the heavier one.`],
        [R`24 m`, R`This forgets to divide by the total mass. It is also outside the space between the balls, which is impossible.`]] },
      { q: R`Two skaters stand still on frictionless ice, then push each other apart. What does the center of mass of the pair do?`, o: [
        [R`It stays where it was`, R`The pushes are internal. With no outside horizontal force, the center of mass does not accelerate.`],
        [R`It moves with the lighter skater`, R`The lighter skater moves faster, but the heavier one balances that exactly.`],
        [R`It moves with the heavier skater`, R`The heavier skater moves more slowly in the other direction, and the two effects cancel.`],
        [R`It speeds up in the direction of the stronger push`, R`Neither push is stronger. They are equal and opposite.`]] },
      { q: R`A firework shell flying through the air bursts into pieces. Ignore air resistance. Until a piece hits the ground, what does the center of mass of all the pieces do?`, o: [
        [R`It continues along the same projectile path`, R`The explosion forces are internal. Gravity is still the only external force.`],
        [R`It stops and falls straight down`, R`Nothing outside pushed backward on the system, so its horizontal velocity cannot vanish.`],
        [R`It moves upward because the pieces fly outward`, R`Pieces fly in all directions, and their pushes on each other cancel.`],
        [R`It follows the largest piece`, R`The largest piece got pushed too. Only the average position of all the mass keeps to the old path.`]] }
    ]
  });

  /* ---------- 2.2 ---------- */
  LESSONS.push({
    id: "2-2", unit: 2, n: "2.2", title: "Forces and free body diagrams",
    idea: R`A free body diagram shows one object by itself, with an arrow for every real push or pull that something else gives it.`,
    figs: [{
      draw() {
        const cx = 180, cy = 130, t = 30;
        let s = `<polygon points="30,216 330,216 330,43" class="obj"/>` + txt(92, 208, "θ", { b: true });
        s += `<g transform="rotate(-30 ${cx} ${cy})">${rect(cx - 30, cy - 41, 60, 40, "obj ink2")}</g>`;
        const bx = cx - 10.5, by = cy - 18.2;
        s += arr(bx, by, bx, by + 96, "f-w", "F_g = mg", { lx: bx + 8, ly: by + 92, a: "start" });
        s += arr(bx, by, bx - 83 * Math.sin(rad(t)), by - 83 * Math.cos(rad(t)), "f-n", "F_N", { lx: bx - 50, ly: by - 74, a: "end" });
        s += arr(bx, by, bx + 48 * Math.cos(rad(t)), by - 48 * Math.sin(rad(t)), "f-f", "F_f", { lx: bx + 52, ly: by - 32, a: "start" });
        s += circ(bx, by, 4, "dot");
        const ox = 470, oy = 60;
        s += txt(ox + 20, 28, "Splitting the weight", { b: true });
        s += arr(ox, oy, ox, oy + 130, "f-w", "mg", { lx: ox + 12, ly: oy + 72, a: "start" });
        const px = ox + 65 * Math.cos(rad(210)), py = oy + 65 * Math.sin(rad(30));
        s += arr(ox, oy, px, py, "comp", "mg sin θ", { lx: px - 4, ly: py - 14, a: "end" });
        s += arr(px, py, ox, oy + 130, "comp", "mg cos θ", { lx: px + 6, ly: py + 66, a: "end" });
        s += txt(ox + 20, 216, "dashed parts: math only,", { s: 13 }) + txt(ox + 20, 232, "not extra forces", { s: 13 });
        return svg(640, 240, s, "Left: a block on a ramp with weight straight down, normal force perpendicular to the ramp, and friction up the ramp. Right: the weight split into m g sine theta along the ramp and m g cosine theta into the ramp.");
      },
      cap: R`Three real forces act on this block. On a ramp, split the weight: $mg \sinθ$ pulls it down the slope and $mg \cosθ$ presses it into the surface.`
    }],
    points: [
      R`A **force** is a push or a pull between two objects. It is a vector, measured in newtons (N). 1 N = 1 kg·m/s².`,
      R`**Weight** ($F_g$) is gravity's pull. It always points straight down, even on a ramp.`,
      R`The **normal force** ($F_N$) is the push from a surface. "Normal" means perpendicular, so it points straight out of the surface. [o:It does not always equal mg.]`,
      R`**Tension** ($F_T$) is the pull from a rope or string. Ropes can only pull, never push.`,
      R`**Friction** ($F_f$) acts along the surface and opposes sliding.`,
      R`A **contact force** needs touching. Gravity is a **long-range force** and works without touching.`,
      R`Recipe: choose the object, draw a dot, draw the weight, then go around the edge and add the forces from each thing that touches it. A rough surface can give two: a normal force and friction.`,
      R`[o:Test every arrow: "What object is giving this force?"] If you cannot name one, delete the arrow. That is why "ma" and "centripetal force" never appear.`,
      R`On the AP exam, draw straight arrows that start on the dot, and do not draw components on the diagram.`
    ],
    analogy: R`**Unplugging your PC.** To list everything your PC is connected to, you go around the case and check each port: power, monitor, mouse, headphones. Each cable is a contact force. Then you remember the one connection with no cable at all, the Wi-Fi. That is gravity.`,
    formulas: [
      { f: R`F_g = mg`, m: R`Weight is mass times gravitational field strength.`, w: R`Every object near a planet's surface.` },
      { f: R`F_{g∥} = mg \sinθ`, m: R`The part of the weight that pulls along a ramp, down the slope. $θ$ is the ramp's angle from horizontal.`, w: R`Any ramp problem, along the slope.` },
      { f: R`F_{g⊥} = mg \cosθ`, m: R`The part of the weight that presses into the ramp.`, w: R`Finding the normal force on a ramp.` },
      { f: R`F_x = F \cosθ, F_y = F \sinθ`, m: R`The components of a force at angle $θ$ from the horizontal.`, w: R`A push or pull at an angle.` }
    ],
    mistakes: [
      { x: R`Drawing "ma" or "force of motion" on the diagram.`, ok: R`No object gives those forces. $ma$ is what the real forces add up to.` },
      { x: R`Writing $F_N = mg$ every time.`, ok: R`That is true only on a level surface with no other vertical force and no vertical acceleration. Otherwise, find it by adding the perpendicular forces.` },
      { x: R`Drawing the weight and also its two components.`, ok: R`That counts gravity twice. Draw the weight on the diagram, and split it on the side.` },
      { x: R`Swapping sin and cos on a ramp.`, ok: R`Imagine the ramp going flat, so $θ = 0$. Nothing should pull it along the slope, and sin 0 = 0, so the "along" part must use sin.` }
    ],
    problems: [
      {
        title: "Pulling a box at an angle",
        q: R`A 10 kg box on a frictionless, level floor is pulled by a rope with 50 N at 37° above the horizontal. Use sin 37° = 0.60 and cos 37° = 0.80. Find (a) the normal force and (b) the acceleration.`,
        given: [R`$m = 10~kg$`, R`$F_T = 50~N$ at $θ = 37°$`, R`$\sinθ = 0.60$, $\cosθ = 0.80$`, R`no friction`, R`$g = 10~m/s²$`],
        find: [R`(a) the normal force $F_N$`, R`(b) the acceleration $a$`],
        fbd: () => fbd("the box", [["F_g = 100 N", -90, 100, "f-w"], ["F_N", 90, 70, "f-n", { lx: -12, ly: 4, a: "end" }], ["F_T = 50 N", 37, 50, "f-t"]]),
        steps: [
          ["Find the weight", R`$\p{F_g = mg}$`, R`$F_g = (\b{10~kg})(\b{10~m/s²}) = 100~N$, down`],
          ["Split the pull into components", R`Do this beside the diagram, not on it.`, R`$\p{F_{Tx} = F_T \cosθ}$`, R`$F_{Tx} = (\b{50~N})(\b{0.80}) = 40~N$, right`, R`$\p{F_{Ty} = F_T \sinθ}$`, R`$F_{Ty} = (\b{50~N})(\b{0.60}) = 30~N$, up`],
          ["(a) Balance the vertical forces", R`The box stays on the floor, so the vertical forces add to zero.`, R`$\p{F_N + F_{Ty} − F_g = 0}$`, R`$\r{F_N} + 30~N − 100~N = 0~N$`, R`$\r{F_N} = 70~N$`],
          ["(b) Use the horizontal force", R`$\p{a = \frac{ΣF_x}{m}}$`, R`$\r{a} = \frac{40~N}{\b{10~kg}}$`, R`$\r{a} = 4.0~m/s²$`]
        ],
        ans: R`(a) $F_N = 70~N$, up. (b) $a = 4.0~m/s²$ to the right`,
        why: R`The rope helps lift the box, so the floor does not have to push as hard. The normal force is whatever is needed to stop the box going through the floor, and here that is less than the weight.`
      },
      {
        title: "A box resting on a ramp",
        q: R`A 4.0 kg box rests without sliding on a rough 30° ramp. Find (a) the normal force and (b) the friction force on it.`,
        given: [R`$m = 4.0~kg$`, R`$θ = 30°$, with $\sin30° = 0.500$ and $\cos30° = 0.866$`, R`at rest, so $a = 0~m/s²$`, R`$g = 10~m/s²$`],
        find: [R`(a) the normal force $F_N$`, R`(b) the friction force $F_f$`],
        fbd: () => fbd("the box on the ramp", [["F_g = 40 N", -90, 40, "f-w"], ["F_N", 120, 34.6, "f-n"], ["F_f", 30, 20, "f-f"]], { ramp: 30 }),
        steps: [
          ["Tilt the axes", R`Let one axis run along the ramp and the other point straight out of it. Then only the weight needs splitting.`, R`$\p{F_g = mg}$`, R`$F_g = (\b{4.0~kg})(\b{10~m/s²}) = 40~N$`],
          ["(a) Balance the forces perpendicular to the ramp", R`$\p{F_N − mg \cosθ = 0}$`, R`$\r{F_N} = (40~N)(\b{0.866})$`, R`$\r{F_N} = 34.6~N$`],
          ["(b) Balance the forces along the ramp", R`Gravity pulls the box down the slope, so friction must point up the slope.`, R`$\p{F_f − mg \sinθ = 0}$`, R`$\r{F_f} = (40~N)(\b{0.500})$`, R`$\r{F_f} = 20~N$`]
        ],
        ans: R`(a) $F_N = 34.6~N$, out of the ramp. (b) $F_f = 20~N$, up the ramp`,
        why: R`Tilting the axes makes two of the three forces line up with an axis. The box is at rest, so each axis balances by itself.`
      }],
    quiz: [
      { q: R`A 2.0 kg book lies on a level table. You press straight down on it with 10 N. How large is the normal force from the table?`, o: [
        [R`30 N`, R`The table must balance the weight (20 N) and your push (10 N).`],
        [R`20 N`, R`That is only the weight. The normal force does not always equal $mg$.`],
        [R`10 N`, R`This subtracts your push or counts only your push. Both the weight and your push point down, so they add.`],
        [R`2.0 N`, R`This is the mass in kg, not a force.`]] },
      { q: R`A ball on a string is swung in a horizontal circle. Which of these should not appear on its free body diagram?`, o: [
        [R`centripetal force`, R`It is not a separate force. It is the name for the inward sum of the real forces, such as tension.`],
        [R`tension`, R`The string touches the ball and pulls on it, so it belongs.`],
        [R`weight`, R`Earth pulls on the ball all the time, so it belongs.`],
        [R`air resistance, if there is air`, R`The air touches the ball and pushes against its motion, so it is a real force.`]] },
      { q: R`A hockey puck glides across level, frictionless ice after it leaves the stick. What forces act on it?`, o: [
        [R`weight and normal force only`, R`Gravity pulls down and the ice pushes up. Nothing else touches it.`],
        [R`weight, normal force, and a forward force that keeps it moving`, R`Nothing is pushing it forward any more. Moving does not need a force.`],
        [R`weight only`, R`The ice also touches the puck and holds it up.`],
        [R`no forces, because it moves at constant velocity`, R`Constant velocity means the forces add to zero, not that there are none.`]] }
    ]
  });

  /* ---------- 2.3 ---------- */
  LESSONS.push({
    id: "2-3", unit: 2, n: "2.3", title: "Newton's third law",
    idea: R`Forces always come in pairs. If A pushes on B, then B pushes on A just as hard in the opposite direction.`,
    figs: [{
      draw() {
        let s = ground(10, 290, 150) + ground(350, 610, 150);
        s += txt(150, 26, "What happens", { b: true }) + rect(70, 60, 90, 90, "obj") + txt(115, 110, "truck", { b: true }) + rect(160, 100, 62, 50, "obj") + txt(191, 130, "car", { b: true });
        s += txt(480, 26, "The pair, one force on each", { b: true });
        s += rect(372, 60, 90, 90, "obj") + txt(417, 142, "truck", {}) + rect(520, 100, 62, 50, "obj") + txt(551, 143, "car", {});
        s += arr(462, 100, 392, 100, "f-t", "F_{truck by car}", { lx: 417, ly: 84 }) + arr(520, 122, 590, 122, "f-t", "F_{car by truck}", { lx: 556, ly: 90 });
        return svg(620, 165, s, "A truck pushes a car. The force on the car by the truck and the force on the truck by the car are the same size and point in opposite directions.");
      },
      cap: R`Same size, opposite directions, and always on two different objects. The heavy truck does not push harder than the light car.`
    }],
    points: [
      R`A **third-law pair** (or action–reaction pair) is the two forces in one interaction: A on B, and B on A.`,
      R`The two forces are always equal in size, opposite in direction, the same type, and they happen at the same time.`,
      R`[o:They act on two different objects, so they never cancel on either object.] They add to zero only when both objects are inside the system you chose.`,
      R`To name the partner, swap the two names. "Earth pulls the book down" becomes "the book pulls Earth up".`,
      R`This holds whatever the masses are, and whether things are still, moving or accelerating.`,
      R`Equal forces do not mean equal accelerations. The smaller mass accelerates more, because $a = F/m$.`,
      R`You walk by pushing the ground backward. The ground pushes you forward.`,
      R`An **ideal string** has almost no mass and does not stretch. Because it has almost no mass, the tension is the same along its whole length.`
    ],
    analogy: R`**Pushing off a pool wall.** You push the wall one way and shoot off the other way. The wall did not decide to push you. Your push and its push are the same event, seen from two sides. You move and the wall does not because the wall is attached to the whole Earth.`,
    formulas: [
      { f: R`\vec{F}_{A\t{ on }B} = −\vec{F}_{B\t{ on }A}`, m: R`The two forces in one interaction have equal sizes and opposite directions.`, w: R`Two objects touch, pull or collide.` },
      { f: R`m_Aa_A = m_Ba_B`, m: R`With equal force sizes, mass times acceleration matches for both objects (sizes only).`, w: R`Two objects push each other and no other horizontal force acts.` }
    ],
    mistakes: [
      { x: R`Saying the bigger or faster object pushes harder.`, ok: R`The forces are equal every time. If the masses are different, the accelerations are different. Damage also depends on how each object is built.` },
      { x: R`Calling the weight and the normal force on a book a third-law pair.`, ok: R`Both act on the same book, so they cannot be a pair. They are equal because the book is not accelerating (first law).` },
      { x: R`Asking "if the forces are equal and opposite, how does anything move?"`, ok: R`Look at one object at a time. Only one force of each pair acts on it.` }
    ],
    problems: [{
      title: "Two boxes in contact",
      q: R`Box A (3.0 kg) and box B (2.0 kg) sit touching on a frictionless floor. You push box A with 20 N to the right, and A pushes B. Find (a) the acceleration and (b) the force A puts on B. Then (c) check that B pushes back on A with the same size.`,
      given: [R`$m_A = 3.0~kg$`, R`$m_B = 2.0~kg$`, R`$F_{push} = 20~N$ to the right, on A`, R`no friction`, R`$g = 10~m/s²$`],
      find: [R`(a) the acceleration $a$`, R`(b) the force $F_{BA}$ on B by A`, R`(c) the force $F_{AB}$ on A by B`],
      fbd: () => fbd("box A", [["F_g = 30 N", -90, 30, "f-w"], ["F_N = 30 N", 90, 30, "f-n"], ["F_{push} = 20 N", 0, 20, "f-t"], ["F_{AB}", 180, 8, "f-t"]]) +
        fbd("box B", [["F_g = 20 N", -90, 20, "f-w"], ["F_N = 20 N", 90, 20, "f-n"], ["F_{BA}", 0, 8, "f-t"]], { max: 30 }),
      steps: [
        ["(a) Treat both boxes as one system", R`They move together, and the forces between them are internal.`, R`$\p{a = \frac{F_{push}}{m_A + m_B}}$`, R`$\r{a} = \frac{\b{20~N}}{\b{3.0~kg} + \b{2.0~kg}}$`, R`$\r{a} = 4.0~m/s²$`],
        ["(b) Look at box B alone", R`Vertically, $\p{F_g = mg}$.`, R`$F_g = (\b{2.0~kg})(\b{10~m/s²}) = 20~N$, balanced by the floor`, R`The only horizontal force on B is the push from A.`, R`$\p{F_{BA} = m_Ba}$`, R`$\r{F_{BA}} = (\b{2.0~kg})(4.0~m/s²) = 8.0~N$, right`],
        ["(c) Look at box A alone as a check", R`Your push points right and B's push points left.`, R`$\p{F_{push} − F_{AB} = m_Aa}$`, R`$\b{20~N} − \r{F_{AB}} = (\b{3.0~kg})(4.0~m/s²)$`, R`$\b{20~N} − \r{F_{AB}} = 12~N$`, R`$\r{F_{AB}} = 8.0~N$, left`]
      ],
      ans: R`(a) $a = 4.0~m/s²$ to the right. (b) $F_{BA} = 8.0~N$ to the right. (c) $F_{AB} = 8.0~N$ to the left`,
      why: R`We found the two contact forces from two separate diagrams and got the same size, exactly as the third law promises. Notice that B gets 8 N, not the full 20 N, because the other 12 N is needed to accelerate A.`
    }],
    quiz: [
      { q: R`A 4000 kg truck collides with a 1000 kg car. How do the forces compare during the collision?`, o: [
        [R`The truck and car push on each other with equal force`, R`This is one interaction, so the two forces are equal in size.`],
        [R`The truck pushes the car 4 times harder`, R`Mass does not change the size of the pair. It changes the accelerations.`],
        [R`The car pushes harder, because it is damaged more`, R`The damage comes from the car being less able to resist, not from a bigger force.`],
        [R`The car pushes on the truck only if the car was moving`, R`Any contact makes a pair, whether or not an object was moving before.`]] },
      { q: R`A book rests on a table. Which force is the third-law partner of the book's weight?`, o: [
        [R`The gravitational pull of the book on Earth`, R`Swap the names: "Earth pulls book" becomes "book pulls Earth". The type stays gravity.`],
        [R`The normal force of the table on the book`, R`It acts on the same object and is a different type of force, so it is not the partner.`],
        [R`The force of the book pushing down on the table`, R`This is the partner of the normal force, not of the weight.`],
        [R`There is none, because the book is not moving`, R`Every force has a partner, whether things move or not.`]] },
      { q: R`Skater A (50 kg) and skater B (75 kg) push off each other on frictionless ice. While they push, A accelerates at 3.0 m/s². What is B's acceleration?`, o: [
        [R`2.0 m/s²`, R`The force on A is (50 kg)(3.0 m/s²) = 150 N. The same 150 N acts on B, and 150 N ÷ 75 kg = 2.0 m/s².`],
        [R`3.0 m/s²`, R`The forces are equal, but the masses are not, so the accelerations are different.`],
        [R`4.5 m/s²`, R`This multiplies by 75/50 instead of dividing. The heavier skater must accelerate less.`],
        [R`0 m/s²`, R`B feels a 150 N push with nothing to balance it, so B must accelerate.`]] }
    ]
  });

  /* ---------- 2.4 ---------- */
  LESSONS.push({
    id: "2-4", unit: 2, n: "2.4", title: "Newton's first law",
    idea: R`If the forces on an object add to zero, its velocity does not change. It stays at rest, or it keeps moving in a straight line at a steady speed.`,
    figs: [{
      draw() {
        let s = ground(14, 606, 130);
        [0, 1, 2, 3].forEach(k => { s += rect(30 + k * 125, 104, 56, 26, k === 3 ? "obj" : "ghostball g" + (k + 1), 6); });
        const cx = 30 + 3 * 125 + 28, cy = 117;
        s += arr(cx, cy, cx, cy - 62, "f-n", "F_N") + arr(cx, cy, cx, cy + 62, "f-w", "F_g") + circ(cx, cy, 4, "dot");
        s += arr(cx + 34, cy, cx + 100, cy, "mv", "v stays the same", { lx: cx + 100, ly: cy - 14 });
        [0, 1, 2].forEach(k => { s += line(58 + k * 125, 160, 58 + (k + 1) * 125, 160, "ln") + line(58 + k * 125, 155, 58 + k * 125, 165, "ln") + line(58 + (k + 1) * 125, 155, 58 + (k + 1) * 125, 165, "ln"); });
        s += txt(58 + 62, 180, "equal gaps", { c: "lab" }) + txt(58 + 187, 180, "equal gaps", { c: "lab" });
        return svg(620, 192, s, "A puck on frictionless ice photographed at equal times. The gaps are equal. The normal force up and the weight down are the same length.");
      },
      cap: R`A puck on frictionless ice, one flash per second. The forces balance, so the gaps never change. No forward force is needed.`
    }],
    points: [
      R`The **net force** ($ΣF$ or $F_{net}$) is the vector sum of all the forces on an object.`,
      R`**Inertia** is an object's resistance to changing its velocity. Mass measures inertia. More mass means it is harder to start, stop or turn.`,
      R`**Translational equilibrium** means the net force is zero.`,
      R`[o:Equilibrium does not mean "at rest".] A car cruising at a steady 30 m/s on a straight road is in equilibrium.`,
      R`Constant velocity means constant speed and constant direction. Going around a corner at steady speed does not count.`,
      R`Forces can balance along one axis and not the other. Always check each axis separately.`,
      R`To solve these problems, write $ΣF_x = 0$ and $ΣF_y = 0$ and work with components.`
    ],
    analogy: R`**A Python variable.** After you run ${"`"}velocity = 5${"`"}, it stays 5 on every loop until some line of code changes it. You do not need a line that keeps it at 5. A net force is the line of code that changes velocity. No net force, no change.`,
    formulas: [
      { f: R`ΣF = 0`, m: R`All the forces add to zero, so $a = 0$ and the velocity stays constant.`, w: R`Objects at rest, or moving in a straight line at a steady speed.` },
      { f: R`ΣF_x = 0, ΣF_y = 0`, m: R`Left balances right, and up balances down.`, w: R`Hanging signs, ropes at angles, and boxes resting on ramps.` }
    ],
    mistakes: [
      { x: R`Believing that motion needs a force to keep going.`, ok: R`Things on Earth slow down because friction is a force. Take it away and they coast forever.` },
      { x: R`Assuming two ropes each hold half the weight.`, ok: R`True only if they hang straight down with the weight centered between them. Ropes tilted at equal angles also pull against each other, so each tension is more than half the weight. At unequal angles the two tensions are different.` },
      { x: R`Thinking "just about to slip" means it is already accelerating.`, ok: R`If the object is at rest on a surface that is not accelerating, the forces still balance right at the limit of static friction, so $a = 0$. Topic 2.7 covers this in detail.`, mine: true }
    ],
    problems: [{
      title: "A sign on two cables",
      q: R`A 6.0 kg sign hangs at rest from two cables. Cable A goes up to the left at 37° above the horizontal. Cable B is horizontal and goes to the right. Use sin 37° = 0.60 and cos 37° = 0.80. Find the tension in each cable.`,
      given: [R`$m = 6.0~kg$`, R`cable A at $θ = 37°$, with $\sinθ = 0.60$ and $\cosθ = 0.80$`, R`cable B horizontal`, R`at rest, so $a = 0~m/s²$`, R`$g = 10~m/s²$`],
      find: [R`the tension $F_A$`, R`the tension $F_B$`],
      fbd: () => fbd("the sign", [["F_g = 60 N", -90, 60, "f-w"], ["F_A", 143, 100, "f-t"], ["F_B", 0, 80, "f-t"]], { shape: "none", len: 95 }),
      steps: [
        ["Find the weight", R`$\p{F_g = mg}$`, R`$F_g = (\b{6.0~kg})(\b{10~m/s²}) = 60~N$, down`],
        ["Balance the vertical forces", R`Only cable A has an upward part.`, R`$\p{ΣF_y = F_A \sinθ − F_g = 0}$`, R`$\r{F_A}(\b{0.60}) − 60~N = 0~N$`, R`$\r{F_A} = \frac{60~N}{0.60} = 100~N$`],
        ["Balance the horizontal forces", R`Cable A pulls left with $F_A \cosθ$, and cable B pulls right.`, R`$\p{ΣF_x = F_B − F_A \cosθ = 0}$`, R`$\r{F_B} = (100~N)(\b{0.80})$`, R`$\r{F_B} = 80~N$`]
      ],
      ans: R`$F_A = 100~N$ and $F_B = 80~N$`,
      why: R`Starting with the axis that has only one unknown (vertical) gives one tension right away, and that unlocks the other axis. Cable A pulls with more than the sign's weight because only part of its pull points up.`
    }],
    quiz: [
      { q: R`A car drives along a straight, level road at a steady 30 m/s. What is the net force on it?`, o: [
        [R`Zero`, R`The velocity is constant, so the forward force and the drag balance.`],
        [R`Forward, because it is moving forward`, R`A net forward force would make it speed up.`],
        [R`Backward, because of air resistance`, R`Air resistance exists, but the forward force on the tires balances it.`],
        [R`Forward, and equal to $mv$`, R`$mv$ is not a force. A net force shows up as a change in velocity.`]] },
      { q: R`A cable lifts an elevator upward at constant speed. How does the tension compare with the elevator's weight?`, o: [
        [R`The tension equals the weight`, R`Constant velocity means zero net force, so up balances down.`],
        [R`The tension is greater, because it is moving up`, R`Moving up does not need extra tension. The tension is greater only when the acceleration points up.`],
        [R`The tension is less, because it is already moving`, R`If it were less, the elevator would slow down.`],
        [R`You need the speed to decide`, R`Any constant speed gives the same result, zero net force.`]] },
      { q: R`A 40 N picture hangs from two cables. Each cable makes a 30° angle with the horizontal. What is the tension in each cable? (sin 30° = 0.50)`, o: [
        [R`40 N`, R`$2F_T \sin30° = 40$ N, so $F_T = 40$ N ÷ (2 × 0.50) = 40 N.`],
        [R`20 N`, R`This splits the weight in half and ignores the angle. It works only for vertical cables.`],
        [R`80 N`, R`This uses 40 ÷ sin 30° and forgets that two cables share the load.`],
        [R`23 N`, R`This uses cos 30° in place of sin 30°. The upward part of a cable 30° above horizontal uses sin.`]] }
    ]
  });

  /* ---------- 2.5 ---------- */
  function atwoodTypes() {
    const P = (x, y) => circ(x, y, 13, "obj") + circ(x, y, 2.5, "dot");
    let s = "";
    /* classic */
    s += txt(140, 20, "1. Classic", { b: true }) + line(90, 34, 190, 34, "thick") + line(140, 34, 140, 56, "ln") + P(140, 56);
    s += line(127, 56, 127, 118, "ln") + line(153, 56, 153, 100, "ln") + rect(110, 118, 32, 26, "obj") + rect(143, 100, 38, 34, "obj") + txt(126, 135, "m_1", { s: 13 }) + txt(162, 121, "m_2", { s: 13 });
    s += txt(140, 172, "a = (m_2 − m_1)g / (m_1 + m_2)", { c: "c-p" });
    /* table */
    s += txt(450, 20, "2. Table, no friction", { b: true }) + ground(330, 512, 80) + line(512, 80, 512, 140, "ln") + rect(370, 50, 46, 30, "obj") + txt(393, 70, "m_1", { s: 13 }) + P(524, 70) + line(416, 57, 524, 57, "ln") + line(537, 70, 537, 104, "ln") + rect(521, 104, 34, 30, "obj") + txt(538, 124, "m_2", { s: 13 });
    s += txt(450, 172, "a = m_2g / (m_1 + m_2)", { c: "c-p" });
    /* friction */
    s += txt(140, 212, "3. Table with friction", { b: true }) + ground(22, 204, 272) + line(204, 272, 204, 332, "ln") + rect(70, 242, 46, 30, "obj") + txt(93, 262, "m_1", { s: 13 }) + P(216, 262) + line(116, 249, 216, 249, "ln") + line(229, 262, 229, 296, "ln") + rect(213, 296, 34, 30, "obj") + txt(230, 316, "m_2", { s: 13 });
    s += arr(70, 264, 34, 264, "f-f", "F_f", { lx: 40, ly: 254 });
    s += txt(140, 364, "a = (m_2g − μ_km_1g) / (m_1 + m_2)", { c: "c-p" });
    /* ramp */
    s += txt(450, 212, "4. Ramp", { b: true }) + `<polygon points="340,332 512,332 512,246" class="obj"/>` + txt(378, 327, "θ", { s: 13 });
    s += `<g transform="rotate(-26.57 440 282)">${rect(418, 252, 44, 30, "obj")}</g>` + txt(434, 274, "m_1", { s: 13 }) + P(524, 234) + line(454, 258, 518, 223, "ln") + line(537, 234, 537, 290, "ln") + rect(521, 290, 34, 30, "obj") + txt(538, 310, "m_2", { s: 13 });
    s += txt(450, 364, "a = (m_2g − m_1g sin θ) / (m_1 + m_2)", { c: "c-p" });
    return svg(610, 378, s, "Four kinds of Atwood machine: classic with two hanging masses, a block on a frictionless table with a hanging block, the same with friction, and a block on a ramp with a hanging block.");
  }
  LESSONS.push({
    id: "2-5", unit: 2, n: "2.5", title: "Newton's second law",
    idea: R`A net force makes an object accelerate. A bigger net force gives more acceleration, and a bigger mass gives less.`,
    lab: "atwood",
    figs: [{ draw: atwoodTypes, cap: R`Every Atwood machine is one idea: the forces trying to move the rope, minus the forces fighting it, divided by all the mass that moves.` }],
    points: [
      R`**Newton's second law**: $ΣF = ma$. The acceleration always points the same way as the net force.`,
      R`Double the net force and the acceleration doubles. Double the mass and the acceleration is cut in half.`,
      R`Method: draw the free body diagram, choose the direction of the acceleration as positive, then write $ΣF = ma$ for each axis.`,
      R`**Elevators:** the scale under your feet reads the normal force, which is called your **apparent weight**. It is larger than $mg$ when the acceleration points up and smaller when it points down.`,
      R`[o:Use the direction of the acceleration, not the direction of motion.] An elevator going down but slowing has an upward acceleration.`,
      R`In free fall $a = g$ downward and the scale reads zero.`,
      R`An **Atwood machine** is two masses joined by a rope over a pulley. The rope does not stretch, so both masses have the same size of acceleration.`,
      R`With an ideal rope and pulley (no mass, no friction), the tension is the same on both sides.`,
      R`Fast way: treat both masses as one system to get $a$. Then use one mass alone to get the tension.`,
      R`[o:A hanging mass that accelerates down has a tension smaller than its weight.] If the tension equaled the weight, it would not accelerate.`
    ],
    analogy: R`**Shopping carts.** Push an empty cart and it takes off. Push a full cart with the same force and it barely speeds up. Same net force, more mass, less acceleration. An elevator is the same idea felt from inside: your stomach drops when it starts down because the floor is pushing on you less.`,
    formulas: [
      { f: R`a = \frac{ΣF}{m}`, m: R`Acceleration is net force divided by mass. It is the same law as $ΣF = ma$.`, w: R`Any time the forces do not balance.`, ap: true },
      { f: R`F_N = m(g + a)`, m: R`Scale reading in an elevator, with up as positive. Put in a negative $a$ if the acceleration points down.`, w: R`Standing on a scale or a floor that accelerates vertically.` },
      { f: R`a = \frac{(m_2 − m_1)g}{m_1 + m_2}`, m: R`Classic Atwood machine, with $m_2$ the heavier mass.`, w: R`Both masses hang.` },
      { f: R`F_T = \frac{2m_1m_2g}{m_1 + m_2}`, m: R`Tension in the classic Atwood machine.`, w: R`Both masses hang and you want the tension in one step.` },
      { f: R`a = \frac{m_2g}{m_1 + m_2}`, m: R`Block $m_1$ on a frictionless table pulled by a hanging block $m_2$.`, w: R`One on a smooth table, one hanging.` },
      { f: R`a = \frac{m_2g − μ_km_1g}{m_1 + m_2}`, m: R`The same setup with kinetic friction on the table.`, w: R`One sliding toward the pulley on a rough table, one hanging.` },
      { f: R`a = \frac{m_2g − m_1g \sinθ}{m_1 + m_2}`, m: R`Block $m_1$ on a frictionless ramp, $m_2$ hanging. If $a$ is negative, $m_1$ accelerates down the ramp.`, w: R`One on a smooth ramp, one hanging.` },
      { f: R`a = \frac{m_2g − m_1g \sinθ − μ_km_1g \cosθ}{m_1 + m_2}`, m: R`The ramp version with kinetic friction, when $m_1$ moves up the ramp.`, w: R`One sliding up a rough ramp, one hanging.` }
    ],
    mistakes: [
      { x: R`Setting the tension equal to $m_2g$ for a falling block.`, ok: R`If it accelerates down, then $m_2g − F_T = m_2a$, so $F_T$ is less than $m_2g$.` },
      { x: R`Dividing by only one of the masses.`, ok: R`The net force on the whole system moves both blocks, so divide by $m_1 + m_2$.` },
      { x: R`Multiplying force by mass to get acceleration.`, ok: R`Check units: N ÷ kg = m/s². N × kg is not an acceleration.`, mine: true },
      { x: R`Adding $ma$ as another force in the elevator problem.`, ok: R`Real forces go on the left side of $ΣF = ma$. The $ma$ is the result, on the right.` }
    ],
    problems: [
      {
        title: "Reading a scale in an elevator",
        q: R`A 60 kg student stands on a scale in an elevator. What does the scale read when the elevator (a) is moving up and speeding up at 2.0 m/s², and (b) is moving up and slowing down at 2.0 m/s²?`,
        given: [R`$m = 60~kg$`, R`(a) acceleration $2.0~m/s²$ up`, R`(b) acceleration $2.0~m/s²$ down (slowing while going up)`, R`$g = 10~m/s²$`],
        find: [R`(a) the scale reading $F_N$`, R`(b) the scale reading $F_N$`],
        fbd: () => fbd("the student in (a)", [["F_g = 600 N", -90, 600, "f-w"], ["F_N", 90, 720, "f-n"]], { max: 720 }) + fbd("the student in (b)", [["F_g = 600 N", -90, 600, "f-w"], ["F_N", 90, 480, "f-n"]], { max: 720 }),
        steps: [
          ["Find the weight", R`$\p{F_g = mg}$`, R`$F_g = (\b{60~kg})(\b{10~m/s²}) = 600~N$, down`],
          ["Write the second law with up as positive", R`$\p{F_N − F_g = ma}$, so $\p{F_N = F_g + ma}$`],
          ["(a) The acceleration points up, so a is positive", R`$\r{F_N} = 600~N + (\b{60~kg})(\b{+2.0~m/s²})$`, R`$\r{F_N} = 600~N + 120~N = 720~N$`],
          ["(b) Slowing while going up means the acceleration points down", R`$\r{F_N} = 600~N + (\b{60~kg})(\b{−2.0~m/s²})$`, R`$\r{F_N} = 600~N − 120~N = 480~N$`]
        ],
        ans: R`(a) $F_N = 720~N$. (b) $F_N = 480~N$`,
        why: R`The elevator moves up in both cases, but the readings differ because the accelerations differ. The scale tells you about acceleration, not about motion.`
      },
      {
        title: "Classic Atwood machine",
        q: R`A 2.0 kg mass and a 3.0 kg mass hang on opposite sides of an ideal pulley. They are released from rest. Find (a) the acceleration and (b) the tension.`,
        given: [R`$m_1 = 2.0~kg$`, R`$m_2 = 3.0~kg$`, R`ideal rope and pulley`, R`$g = 10~m/s²$`],
        find: [R`(a) the acceleration $a$`, R`(b) the tension $F_T$`],
        fbd: () => fbd("the 2.0 kg mass", [["F_g = 20 N", -90, 20, "f-w"], ["F_T", 90, 24, "f-t"]], { max: 30 }) + fbd("the 3.0 kg mass", [["F_g = 30 N", -90, 30, "f-w"], ["F_T", 90, 24, "f-t"]], { max: 30 }),
        steps: [
          ["Find both weights", R`$\p{F_g = mg}$`, R`$F_{g1} = (\b{2.0~kg})(\b{10~m/s²}) = 20~N$`, R`$F_{g2} = (\b{3.0~kg})(\b{10~m/s²}) = 30~N$`],
          ["(a) Treat both masses as one system", R`The 3.0 kg side pulls the rope one way and the 2.0 kg side pulls the other way. The tension is internal.`, R`$\p{a = \frac{m_2g − m_1g}{m_1 + m_2}}$`, R`$\r{a} = \frac{30~N − 20~N}{\b{2.0~kg} + \b{3.0~kg}}$`, R`$\r{a} = \frac{10~N}{5.0~kg} = 2.0~m/s²$`],
          ["(b) Use one mass alone for the tension", R`The 2.0 kg mass accelerates up, so up is positive for it.`, R`$\p{F_T − m_1g = m_1a}$`, R`$\r{F_T} = 20~N + (\b{2.0~kg})(2.0~m/s²)$`, R`$\r{F_T} = 24~N$`],
          ["Check with the other mass", R`$\p{m_2g − F_T = m_2a}$`, R`$30~N − 24~N = 6.0~N$ and $(3.0~kg)(2.0~m/s²) = 6.0~N$. They match.`]
        ],
        ans: R`(a) $a = 2.0~m/s²$, with the 3.0 kg mass moving down. (b) $F_T = 24~N$`,
        why: R`The tension lands between the two weights, 20 N and 30 N. It has to be more than the light weight to lift it, and less than the heavy weight to let it fall.`
      },
      {
        title: "Table with friction and a hanging block",
        q: R`A 5.0 kg block sits on a level table and is tied over an ideal pulley to a hanging 3.0 kg block. The 5.0 kg block is sliding toward the pulley, and the coefficient of kinetic friction is 0.20. Find (a) the acceleration and (b) the tension.`,
        given: [R`$m_1 = 5.0~kg$ (on the table)`, R`$m_2 = 3.0~kg$ (hanging)`, R`$μ_k = 0.20$`, R`$g = 10~m/s²$`],
        find: [R`(a) the acceleration $a$`, R`(b) the tension $F_T$`],
        fbd: () => fbd("the 5.0 kg block", [["F_g = 50 N", -90, 50, "f-w"], ["F_N = 50 N", 90, 50, "f-n"], ["F_T", 0, 22.5, "f-t"], ["F_f = 10 N", 180, 10, "f-f"]]) + fbd("the 3.0 kg block", [["F_g = 30 N", -90, 30, "f-w"], ["F_T", 90, 22.5, "f-t"]], { max: 50 }),
        steps: [
          ["Find the friction force", R`The table is level and nothing else pushes vertically, so the normal force equals the weight of the 5.0 kg block.`, R`$\p{F_N = m_1g}$`, R`$F_N = (\b{5.0~kg})(\b{10~m/s²}) = 50~N$`, R`$\p{F_f = μ_kF_N}$`, R`$F_f = (\b{0.20})(50~N) = 10~N$`],
          ["(a) System of both blocks", R`The hanging weight pulls the system forward.`, R`$\p{m_2g = F_{g2}}$`, R`$F_{g2} = (\b{3.0~kg})(\b{10~m/s²}) = 30~N$`, R`$\p{a = \frac{m_2g − F_f}{m_1 + m_2}}$`, R`$\r{a} = \frac{30~N − 10~N}{\b{5.0~kg} + \b{3.0~kg}}$`, R`$\r{a} = \frac{20~N}{8.0~kg} = 2.5~m/s²$`],
          ["(b) Hanging block alone, down positive", R`$\p{m_2g − F_T = m_2a}$`, R`$30~N − \r{F_T} = (\b{3.0~kg})(2.5~m/s²)$`, R`$\r{F_T} = 30~N − 7.5~N = 22.5~N$`],
          ["Check with the table block", R`$\p{F_T − F_f = m_1a}$`, R`$22.5~N − 10~N = 12.5~N$ and $(5.0~kg)(2.5~m/s²) = 12.5~N$. They match.`]
        ],
        ans: R`(a) $a = 2.5~m/s²$. (b) $F_T = 22.5~N$`,
        why: R`Gravity on the hanging block is the only thing driving the system, friction fights it, and all 8.0 kg has to be accelerated. The 50 N weight of the table block matters only because it sets the friction.`
      },
      {
        title: "Exam level: ramp and hanging block",
        q: R`A 6.0 kg block on a frictionless 30° ramp is tied over an ideal pulley at the top to a hanging 4.0 kg block. The blocks are released from rest. Find (a) the size and direction of the acceleration and (b) the tension.`,
        given: [R`$m_1 = 6.0~kg$ (on the ramp)`, R`$m_2 = 4.0~kg$ (hanging)`, R`$θ = 30°$, with $\sin30° = 0.500$`, R`no friction`, R`$g = 10~m/s²$`],
        find: [R`(a) the acceleration $a$ and its direction`, R`(b) the tension $F_T$`],
        fbd: () => fbd("the 6.0 kg block", [["F_g = 60 N", -90, 60, "f-w"], ["F_N", 120, 52, "f-n"], ["F_T", 30, 36, "f-t"]], { ramp: 30 }) + fbd("the 4.0 kg block", [["F_g = 40 N", -90, 40, "f-w"], ["F_T", 90, 36, "f-t"]], { max: 60 }),
        steps: [
          ["Compare the two forces that drive the system", R`The whole weight of the hanging block drives the system one way.`, R`$\p{F_{g2} = m_2g}$`, R`$F_{g2} = (\b{4.0~kg})(\b{10~m/s²}) = 40~N$`, R`Only the part of the ramp block's weight along the ramp drives it the other way.`, R`$\p{F_{g∥} = m_1g \sinθ}$`, R`$F_{g∥} = (\b{6.0~kg})(\b{10~m/s²})(\b{0.500}) = 30~N$`, R`40 N beats 30 N, so the hanging block goes down and the ramp block goes up the ramp.`],
          ["(a) System acceleration", R`$\p{a = \frac{m_2g − m_1g \sinθ}{m_1 + m_2}}$`, R`$\r{a} = \frac{40~N − 30~N}{\b{6.0~kg} + \b{4.0~kg}}$`, R`$\r{a} = \frac{10~N}{10~kg} = 1.0~m/s²$`],
          ["(b) Hanging block alone, down positive", R`$\p{m_2g − F_T = m_2a}$`, R`$40~N − \r{F_T} = (\b{4.0~kg})(1.0~m/s²)$`, R`$\r{F_T} = 40~N − 4.0~N = 36~N$`],
          ["Check with the ramp block", R`$\p{F_T − m_1g \sinθ = m_1a}$`, R`$36~N − 30~N = 6.0~N$ and $(6.0~kg)(1.0~m/s²) = 6.0~N$. They match.`]
        ],
        ans: R`(a) $a = 1.0~m/s²$, with the hanging block moving down. (b) $F_T = 36~N$`,
        why: R`The lighter block wins because the ramp supports part of the heavier block's weight. Compare these driving forces, not the masses.`
      }],
    quiz: [
      { q: R`A 50 kg person stands on a scale in an elevator that is moving down and slowing at 2.0 m/s². What does the scale read?`, o: [
        [R`600 N`, R`Slowing while going down means the acceleration points up: 50(10 + 2.0) = 600 N.`],
        [R`400 N`, R`This uses a downward acceleration. The elevator moves down, but its acceleration points up because it is slowing.`],
        [R`500 N`, R`That is the reading at constant velocity, when $a = 0$.`],
        [R`100 N`, R`This is $ma$ alone. It is the extra force, not the full reading.`]] },
      { q: R`A 3.0 kg block on a frictionless table is tied over a pulley to a hanging 1.0 kg block. What is the acceleration?`, o: [
        [R`2.5 m/s²`, R`(1.0 kg)(10 m/s²) ÷ (3.0 kg + 1.0 kg) = 10 N ÷ 4.0 kg = 2.5 m/s².`],
        [R`10 m/s²`, R`This is free fall. The hanging block also has to drag the 3.0 kg block along.`],
        [R`3.3 m/s²`, R`This divides 10 N by the table block alone. Both blocks accelerate, so use 4.0 kg.`],
        [R`7.5 m/s²`, R`This uses the table block's weight as the pull. On a level table, that weight points down and does not pull along the rope.`]] },
      { q: R`A hanging block with weight $W$ accelerates downward while pulling a cart along a table. What is the tension in the string?`, o: [
        [R`Less than $W$ but more than zero`, R`The net force on the block is down, so $W$ must beat the tension. The cart still needs a pull, so it is not zero.`],
        [R`Equal to $W$`, R`Then the net force would be zero and the block could not accelerate.`],
        [R`Greater than $W$`, R`Then the block would accelerate upward.`],
        [R`Zero`, R`The block would then be in free fall and nothing would pull the cart.`]] },
      { q: R`The net force on a cart is doubled and its mass is cut in half. What happens to its acceleration?`, o: [
        [R`It becomes 4 times as large`, R`$a = 2F ÷ (m/2) = 4F/m$.`],
        [R`It becomes 2 times as large`, R`This counts only one of the two changes. Each one doubles $a$.`],
        [R`It stays the same`, R`The two changes do not cancel. Both increase the acceleration.`],
        [R`It becomes one fourth as large`, R`This turns the ratio upside down. More force and less mass both increase $a$.`]] }
    ]
  });
})();

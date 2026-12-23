/* testbank.js: questions that only appear on the Tests page. In o, each choice is [text, explanation].
   one(): one right answer, and it is the first choice. all(): "choose every true statement", and the third value says whether the choice is true. */
(function () {
  "use strict";
  const { svg, line, plot } = D;
  const B = window.TESTBANK = [];
  const one = (topic, q, o, fig) => B.push({ id: "b" + (B.length + 1), topic, q, o, fig });
  const all = (topic, q, o, fig) => B.push({ id: "b" + (B.length + 1), topic, q, o, fig, multi: true });

  one("1-1", R`A ball moving left at 5.0 m/s is hit and moves right at 7.0 m/s. Right is positive. What is its change in velocity?`, [
    [R`+12 m/s`, R`Final minus initial: +7.0 − (−5.0) = +12 m/s.`],
    [R`+2.0 m/s`, R`This subtracts the speeds and ignores that the ball turned around.`],
    [R`−12 m/s`, R`The size is right, but the change points right, which is positive.`],
    [R`−2.0 m/s`, R`This ignores the reversal and also gets the sign wrong.`]]);
  all("1-1", R`Which of these are vectors? Choose every one.`, [
    [R`Displacement`, R`It has a direction: from start to finish.`, true],
    [R`Acceleration`, R`It has a direction, which can differ from the velocity's.`, true],
    [R`Speed`, R`It is only a size. Velocity is the vector.`, false],
    [R`Kinetic energy`, R`Energy never has a direction, even though it comes from a moving object.`, false]]);

  one("1-2", R`You drive 60 km at 30 km/h, then 60 km at 60 km/h. What is your average speed?`, [
    [R`40 km/h`, R`The times are 2.0 h and 1.0 h. 120 km ÷ 3.0 h = 40 km/h.`],
    [R`45 km/h`, R`This averages the two speeds. You spent more time at the slow one, so that does not work.`],
    [R`50 km/h`, R`This would need more time at the fast speed than at the slow one. You had less.`],
    [R`90 km/h`, R`This adds the speeds. An average cannot be more than the largest value.`]]);
  all("1-2", R`Right is positive. A cart has v = −4 m/s and a constant a = +2 m/s². Choose every true statement.`, [
    [R`It is moving left`, R`The sign of v gives the direction of motion.`, true],
    [R`It is slowing down`, R`v and a have opposite signs.`, true],
    [R`It is speeding up, because a is positive`, R`The sign of a alone does not tell you. Compare it with the sign of v.`, false],
    [R`It will be at rest for an instant 2 s later`, R`−4 + (2)(2) = 0.`, true]]);

  one("1-3", R`A car starts from rest with constant acceleration. It covers 5 m in the first second. How far has it gone after 3 s?`, [
    [R`45 m`, R`Distance goes with t² from rest. Three times the time is nine times the distance.`],
    [R`15 m`, R`This would be right at constant velocity.`],
    [R`25 m`, R`This is the distance during the third second only (5 times the first).`],
    [R`30 m`, R`This multiplies by 6. The factor is 3², which is 9.`]]);
  all("1-3", R`The graph shows a cart's velocity. Choose every true statement.`, [
    [R`The cart turns around at t = 3 s`, R`The velocity changes from positive to negative there.`, true],
    [R`The acceleration is −2 m/s² the whole time`, R`One straight line has one slope: (−6 − 6) ÷ 6 = −2 m/s².`, true],
    [R`The acceleration is zero at t = 3 s`, R`The velocity is zero there. The slope is not.`, false],
    [R`The displacement from 0 to 6 s is zero`, R`The area above the axis (+9 m) cancels the area below it (−9 m).`, true]],
    () => { const p = plot({ x: 50, y: 34, w: 270, h: 160, xr: [0, 6], yr: [-6, 6], xt: [1, 2, 3, 4, 5, 6], yt: [-6, -3, 0, 3, 6], xtBottom: true, xl: "t (s)", yl: "v (m/s)" }); return svg(350, 240, p.s + line(p.X(0), p.Y(6), p.X(6), p.Y(-6), "thick"), "Velocity against time: a straight line from 6 meters per second at 0 seconds to minus 6 meters per second at 6 seconds."); });

  one("1-4", R`A train moves east at 15 m/s. A passenger walks toward the back of the train at 2 m/s. What is the passenger's velocity seen from the ground?`, [
    [R`13 m/s east`, R`+15 + (−2) = +13 m/s.`],
    [R`17 m/s east`, R`That is for walking toward the front.`],
    [R`2 m/s west`, R`That is the velocity seen from inside the train.`],
    [R`13 m/s west`, R`The train carries the passenger east much faster than they walk west.`]]);
  all("1-4", R`A ball is dropped inside a bus that moves at a constant 10 m/s. Choose every true statement.`, [
    [R`A rider sees the ball fall straight down`, R`The ball and the rider share the same horizontal velocity.`, true],
    [R`Someone on the sidewalk sees a curved path`, R`They see the fall plus the bus's horizontal motion.`, true],
    [R`Both measure the same acceleration`, R`Observers moving at constant velocity agree on acceleration.`, true],
    [R`The ball lands behind the spot below the hand`, R`Nothing slows it down horizontally, so it keeps up with the bus.`, false]]);

  one("1-5", R`A ball rolls off a table with speed v and lands a distance D from it. How far does it land from the same table with speed 2v?`, [
    [R`2D`, R`The fall time depends only on the height, so the distance goes with the speed.`],
    [R`4D`, R`Four times is right for a launch at an angle from level ground, where the time also doubles. Here the time stays the same.`],
    [R`D`, R`The time is the same, but the ball moves sideways twice as fast.`],
    [R`$\sqrt{2}D$`, R`The square root appears when you change the height, not the speed.`]]);
  all("1-5", R`A ball launched at an angle is at the top of its path. Ignore air resistance. Choose every true statement.`, [
    [R`Its vertical velocity is zero`, R`It is switching from rising to falling.`, true],
    [R`Its acceleration is 10 m/s² downward`, R`Gravity never turns off.`, true],
    [R`Its velocity is zero`, R`It still has all of its horizontal velocity.`, false],
    [R`The net force on it points forward`, R`The only force is gravity, straight down. Moving forward does not need a force.`, false]]);

  one("2-1", R`A 1 kg cart and a 3 kg cart sit 4 m apart. How far is the center of mass from the 3 kg cart?`, [
    [R`1 m`, R`(1 × 4 + 3 × 0) ÷ 4 = 1 m from the heavy cart.`],
    [R`3 m`, R`That is the distance from the light cart. The center of mass is closer to the heavy one.`],
    [R`2 m`, R`Halfway is right only when the masses are equal.`],
    [R`1.33 m`, R`This divides 4 by 3. You have to divide by the total mass, 4 kg.`]]);
  all("2-1", R`Two skaters at rest push each other apart on frictionless ice. The system is both skaters. Choose every true statement.`, [
    [R`Their center of mass stays at rest`, R`There is no net force from outside the system.`, true],
    [R`The pushes are internal forces`, R`Each push comes from inside the system.`, true],
    [R`The center of mass moves toward the heavier skater`, R`Only an outside net force could move it.`, false],
    [R`The kinetic energy of the system goes up`, R`Their muscles turn chemical energy into kinetic energy.`, true]]);

  one("2-2", R`You pull a sled across level snow with a rope that points up at an angle. How does the normal force compare with the weight?`, [
    [R`It is less than the weight`, R`Your rope lifts a little, so the snow has less to hold: $F_N = mg − F \sinθ$.`],
    [R`It equals the weight`, R`That is only true when no other force has a vertical part.`],
    [R`It is more than the weight`, R`That happens when you push down at an angle.`],
    [R`It is zero`, R`Only if the upward part of your pull equals the whole weight. Then the sled would be off the snow.`]]);
  all("2-2", R`A box slides up a rough ramp after a quick push. Your hand is no longer touching it. Which forces belong in its FBD? Choose every one.`, [
    [R`Weight, straight down`, R`Earth always pulls it.`, true],
    [R`Normal force, at a right angle to the ramp`, R`The ramp touches it and pushes.`, true],
    [R`Friction, down the ramp`, R`It slides up, so kinetic friction points down the ramp.`, true],
    [R`The force of the push, up the ramp`, R`The hand let go. The box keeps moving because of inertia, not because of a force.`, false]]);

  one("2-3", R`A bug hits the windshield of a moving truck. Which one feels the larger force during the hit?`, [
    [R`They feel the same size of force`, R`Third-law partners are always equal. The bug has far less mass, so its acceleration is far larger.`],
    [R`The bug`, R`The bug gets the larger acceleration, not the larger force.`],
    [R`The truck, because it has more mass`, R`Mass changes the acceleration, not the size of the shared force.`],
    [R`The bug, because the truck is moving faster`, R`Speed does not break Newton's third law.`]]);
  all("2-3", R`A book rests on a table. Choose every true statement.`, [
    [R`The partner of the book's weight is the book pulling up on Earth`, R`Swap the two objects: Earth on book, book on Earth.`, true],
    [R`The table's push on the book and the book's push on the table are partners`, R`Same two objects, same type of force, opposite directions.`, true],
    [R`The book's weight and the normal force on it are partners`, R`Both act on the book, so they cannot be partners. They are equal here because the book is not accelerating.`, false],
    [R`In an elevator that speeds up, the book and table still push on each other equally`, R`The third law holds whether or not things accelerate.`, true]]);

  one("2-4", R`A sign hangs at rest from two ropes that make equal angles with the ceiling. The ropes are moved closer to horizontal. What happens to the tension?`, [
    [R`It increases`, R`Each rope's vertical part must still hold half the weight. A flatter rope needs more tension to do that.`],
    [R`It decreases`, R`That happens when the ropes get closer to vertical.`],
    [R`It stays the same, because the weight is the same`, R`The vertical parts stay the same. The tensions do not.`],
    [R`It becomes equal to half the weight`, R`That is true only when both ropes are vertical.`]]);
  all("2-4", R`The net force on an object is zero. Which of these could be true? Choose every one.`, [
    [R`It is at rest`, R`Zero net force allows it.`, true],
    [R`It moves in a straight line at 30 m/s`, R`Constant velocity also means zero acceleration.`, true],
    [R`It moves in a circle at constant speed`, R`Its direction changes, so it accelerates toward the center.`, false],
    [R`Several forces act on it`, R`They just have to cancel.`, true]]);

  one("2-5", R`Case 1: a hand pulls a frictionless 4 kg cart with 10 N. Case 2: a string over a pulley ties the same cart to a hanging 1 kg mass, which weighs 10 N. In which case does the cart accelerate more?`, [
    [R`Case 1, the hand`, R`10 N moves 4 kg (2.5 m/s²). In case 2 the same 10 N has to move 5 kg (2 m/s²).`],
    [R`Case 2, the hanging mass`, R`Gravity's 10 N has to speed up the hanging mass too, so the cart gets less.`],
    [R`Neither, because both are pulled with 10 N`, R`In case 2 the tension on the cart is only 8 N.`],
    [R`Neither, because the carts have the same mass`, R`The carts match, but the systems do not have the same mass.`]]);
  all("2-5", R`An elevator moves up and slows down. A person stands on a scale inside. Choose every true statement.`, [
    [R`The acceleration points down`, R`It moves up and slows down, so a is opposite to v.`, true],
    [R`The scale reads less than the person's weight`, R`$F_N$ is smaller than $mg$, so that the net force points down.`, true],
    [R`The person's weight gets smaller`, R`mg does not change. Only the scale reading does.`, false],
    [R`The net force on the person points down`, R`Net force always points the same way as acceleration.`, true]]);

  one("2-6", R`A planet has twice Earth's mass and twice Earth's radius. What is the field strength at its surface?`, [
    [R`Half of Earth's`, R`2 ÷ 2² = ½.`],
    [R`The same as Earth's`, R`This forgets to square the radius.`],
    [R`Twice Earth's`, R`This uses only the mass.`],
    [R`A quarter of Earth's`, R`This uses only the radius.`]]);
  all("2-6", R`The distance between two satellites triples. Nothing else changes. Choose every true statement about the gravity between them.`, [
    [R`The force becomes 1/9 as large`, R`The distance is squared: 1 ÷ 3².`, true],
    [R`Each still pulls the other with the same size of force`, R`That is Newton's third law.`, true],
    [R`The force becomes 1/3 as large`, R`The square is missing.`, false],
    [R`The heavier one now pulls harder`, R`Both masses are in the one force they share.`, false]]);

  one("2-7", R`A 10 kg box is at rest on a floor with $μ_s = 0.50$. You push it sideways with 30 N. How big is the friction force?`, [
    [R`30 N`, R`The limit is 50 N, so the box stays put, and friction exactly matches the push.`],
    [R`50 N`, R`That is the greatest possible static friction. It is only that large when the push is 50 N.`],
    [R`20 N`, R`This subtracts the push from the limit, which has no meaning here.`],
    [R`0 N`, R`Then the net force would be 30 N and the box would move.`]]);
  all("2-7", R`A box slides down a rough ramp at a constant velocity. Choose every true statement.`, [
    [R`The net force is zero`, R`Constant velocity means no acceleration.`, true],
    [R`$μ_k = \tanθ$`, R`Gravity's part down the ramp equals kinetic friction.`, true],
    [R`A heavier box of the same material would also slide at constant velocity`, R`Mass cancels from every term.`, true],
    [R`Gravity's part down the ramp is a bit larger than friction, since the box is moving`, R`If it were larger, the box would speed up. Moving does not need a net force.`, false]]);

  one("2-8", R`A 6 N load hangs from two identical springs side by side, each with k = 50 N/m. How far do they stretch?`, [
    [R`0.06 m`, R`Side by side, k adds up to 100 N/m. 6 ÷ 100 = 0.06 m.`],
    [R`0.12 m`, R`That is the stretch with only one spring.`],
    [R`0.24 m`, R`That is the total for the springs end to end.`],
    [R`0.03 m`, R`This halves the stretch twice. Each spring holds 3 N, and 3 ÷ 50 = 0.06 m.`]]);
  all("2-8", R`A block on a frictionless floor is tied to a spring, pulled to the right and released. Choose every statement that is true at the moment of release.`, [
    [R`The spring force points left`, R`It always points back toward the rest position.`, true],
    [R`The acceleration points left`, R`It points the same way as the net force, which is the spring force.`, true],
    [R`The acceleration is zero, because the speed is zero`, R`The speed is zero for an instant, but the force is at its largest.`, false],
    [R`The acceleration is the largest it will ever be`, R`The stretch is the largest here, so the force is too.`, true]]);

  one("2-9", R`A car drives over the top of a hill. The normal force on it is 7000 N and its weight is 10,000 N. What is the net force?`, [
    [R`3000 N, down`, R`10,000 − 7000 = 3000 N, toward the center of the circle, which is below the car.`],
    [R`3000 N, up`, R`The size is right. The center of the circle is below, so the net force must point down.`],
    [R`17,000 N, down`, R`The two forces are opposite, so they subtract.`],
    [R`0 N, because the car stays on the road`, R`It is turning, so it needs a net force toward the center.`]]);
  all("2-9", R`A ball on a string moves in a level circle at constant speed. Choose every true statement.`, [
    [R`Its acceleration points toward the center`, R`The direction of the velocity keeps turning inward.`, true],
    [R`Doubling the speed in the same circle makes the inward force four times as large`, R`$F = mv²/r$ with the same $r$, and the speed is squared.`, true],
    [R`An outward force balances the inward one`, R`If the forces balanced, the ball would go straight.`, false],
    [R`If the string breaks, the ball leaves along the tangent`, R`With no inward force it keeps the velocity it had.`, true]]);

  one("3-1", R`Cart A has mass m and speed 2v. Cart B has mass 2m and speed v. How do their kinetic energies compare?`, [
    [R`A has twice as much as B`, R`A: ½m(2v)² = 2mv². B: ½(2m)v² = mv².`],
    [R`They are equal`, R`This treats speed and mass the same way. Speed is squared.`],
    [R`A has four times as much as B`, R`The speed gives a factor of 4, but B has twice the mass.`],
    [R`B has twice as much as A`, R`The mass matters less than the squared speed.`]]);
  all("3-1", R`A car's speed goes from 10 m/s to 30 m/s. Choose every true statement.`, [
    [R`Its kinetic energy is now 9 times as large`, R`3² = 9.`, true],
    [R`Its kinetic energy is now 3 times as large`, R`The square is missing.`, false],
    [R`The change in kinetic energy is ½m(30² − 10²)`, R`Square each speed first, then subtract.`, true],
    [R`The change in kinetic energy is ½m(30 − 10)²`, R`That gives ½m(400). The correct value is ½m(800).`, false]]);

  one("3-2", R`A graph shows a cart's kinetic energy against its position. What does the slope tell you?`, [
    [R`The net force on the cart`, R`ΔK/Δx is net work per meter. Its unit is J/m, which is N.`],
    [R`The power given to the cart`, R`Power needs joules per second. There is no time on this graph.`],
    [R`The cart's velocity`, R`Velocity is the slope of position against time.`],
    [R`The work done on the cart`, R`Net work is the change in height of the graph, not its slope.`]]);
  all("3-2", R`You carry a box across a level floor at a constant velocity. Choose every true statement.`, [
    [R`Your upward force does no work on the box`, R`It is at a right angle to the motion.`, true],
    [R`The net work on the box is zero`, R`Its kinetic energy does not change.`, true],
    [R`Gravity does negative work on the box`, R`Gravity is also at a right angle to the motion, so it does zero work.`, false],
    [R`Your force does positive work, because you get tired`, R`Your muscles use energy, but none of it goes into the box.`, false]]);

  one("3-3", R`A spring stores 12 J at a stretch of x. How much more energy does it take to stretch it from x to 2x?`, [
    [R`36 J`, R`At 2x it stores 4 × 12 = 48 J. 48 − 12 = 36 J more.`],
    [R`12 J`, R`The second part is harder, because the spring already pulls back.`],
    [R`24 J`, R`This doubles the energy. Energy goes with x².`],
    [R`48 J`, R`That is the total at 2x, not the extra.`]]);
  all("3-3", R`You move a book from the floor to a shelf. The system is the book and Earth. Choose every true statement.`, [
    [R`$ΔU_g$ is the same whether you call the floor or the ceiling zero`, R`Only the change in height matters.`, true],
    [R`$U_g$ can be negative`, R`It is negative anywhere below the level you call zero.`, true],
    [R`A longer path to the shelf gives the book more $U_g$`, R`Gravity is conservative, so the path does not matter.`, false],
    [R`The book alone has gravitational potential energy`, R`It belongs to the book and Earth together. One object alone cannot have it.`, false]]);

  one("3-4", R`A sled slides to a stop on level snow. The system is the sled, the snow and Earth. What does the energy bar chart show?`, [
    [R`K at the start, thermal energy at the end, and no outside work`, R`The snow is inside the system, so friction only changes the form of the energy.`],
    [R`K at the start, nothing at the end, and negative outside work`, R`That is right if the system is only the sled.`],
    [R`Nothing at the start and thermal energy at the end`, R`The sled is moving at the start, so it has K.`],
    [R`K at the start, $U_g$ at the end, and no outside work`, R`The snow is level, so the height does not change.`]]);
  all("3-4", R`Two identical boxes slide from rest at the same height, one down a straight frictionless ramp and one down a frictionless ramp that is steep at the top and flat near the bottom. Both ramps end at the same place. Choose every true statement.`, [
    [R`They reach the bottom with the same speed`, R`Both lose the same mgh.`, true],
    [R`Both have the same kinetic energy at the bottom`, R`Same mass and same speed.`, true],
    [R`They must take the same time, because they have the same energy`, R`Energy tells you the speed. It does not tell you the time.`, false],
    [R`The normal force does no work on either box`, R`It is always at a right angle to the motion.`, true]]);

  one("3-5", R`A constant net force F pushes a cart of mass m from rest for a time t. What is the average power?`, [
    [R`$\frac{F^2t}{2m}$`, R`K = ½m(Ft/m)² = F²t²/2m. Divide by t.`],
    [R`$\frac{F^2t}{m}$`, R`This is the power at the end, Fv. The average is half of it.`],
    [R`$\frac{Ft}{2m}$`, R`This is the average velocity, not a power.`],
    [R`$\frac{F^2t^2}{2m}$`, R`This is the kinetic energy. You still have to divide by the time.`]]);
  all("3-5", R`The graph shows the power of a motor. Choose every true statement.`, [
    [R`The motor delivers 160 J in 4 s`, R`The area is a triangle: ½ × 4 s × 80 W.`, true],
    [R`The average power is 40 W`, R`160 J ÷ 4 s = 40 W.`, true],
    [R`The power is increasing`, R`The line goes up.`, true],
    [R`The motor delivers 320 J in 4 s`, R`This leaves out the ½ in the area of a triangle.`, false]],
    () => { const p = plot({ x: 54, y: 34, w: 260, h: 150, xr: [0, 4], yr: [0, 80], xt: [0, 1, 2, 3, 4], yt: [20, 40, 60, 80], xl: "t (s)", yl: "P (W)" }); return svg(350, 230, p.s + line(p.X(0), p.Y(0), p.X(4), p.Y(80), "thick"), "Power against time: a straight line from zero up to 80 watts at 4 seconds."); });
})();

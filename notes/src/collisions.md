---
title: Collisions, Impulse and Center of Mass
level: Intro mechanics (momentum, impulse, energy, center of mass)
time: 20 to 40 minutes a view (three views)
---
## What students should come away with

- In every collision the bodies push on each other with equal and opposite forces for the same time, so the momentum one gains the other loses. Total momentum is conserved, elastic or not.
- Kinetic energy is kept only when e = 1. The loss is ½μ(1 − e²)v_rel², with μ = m₁m₂/(m₁ + m₂): only the energy of motion relative to the center of mass can be lost, and when the bodies stick (e = 0) all of it goes.
- In the center of mass frame the bodies arrive with equal and opposite momenta and leave with them reversed and scaled by e.
- Impulse J = ∫F dt = Δp, and the two bodies get equal and opposite impulses. (The force during contact, and soft against stiff bumpers, are in the Impulse view.)
- In two dimensions momentum is a vector and each component is conserved. For equal masses, an elastic collision with a target at rest sends the two off at 90° to each other.

- Impulse J = ∫F dt, the area under a force against time graph, equals the change of momentum Δp.
- A bounce reverses the velocity, so the momentum change is bigger than for a stop: Δp = m(1 + e)v₀.
- A softer bumper spreads the same impulse over a longer time with a smaller peak force: the idea behind airbags, crumple zones and bending your knees.
- A measured impulse depends on how well the sensor samples a short pulse.

- The center of mass is the mass weighted average position, x_cm = Σmᵢxᵢ/Σmᵢ, pulled toward the heavier masses.
- The center of mass moves as if all the mass were concentrated there and all the external forces acted on it: M a_cm = F_external. Internal forces, however violent, cannot change its motion.
- An exploding firework's pieces follow different parabolas, but their center of mass carries on along the original one until a piece hits the ground (a new external force).
- With no horizontal external force, walking on a boat cannot move the center of mass of you and the boat: the boat slides back by mL/(m + M).
- For calculus based courses: a flat plate's balance point comes from cutting it into strips. Each strip's mass sits at its own middle, so the sums of strip moments become M_y = σ∫x(f − g) dx and M_x = σ∫½(f² − g²) dx, and x̄ = M_y/M, ȳ = M_x/M. Pappus' theorem turns the balance point into volumes of revolution.

## Before class

The demo has three views (**View**, at the top of the sidebar): **Collisions: momentum before and after** (the default), **Impulse: the force during contact** and **Center of mass**. Each has its own worksheet, readings and Blind.

### Collisions view

Students should know p = mv, kinetic energy and Newton's third law. The **Scene** buttons pick **1D track**, **2D table**, **Explosion**, or **Newton's cradle**; each preset loads one. Drag the round grip on a velocity arrow to set a velocity and the square grips to change a mass or the stored energy, or use the sliders. The bars show momentum and energy (outline before, filled after). **0.25×** and **0.1×** slow the playback; **Reduce motion** starts every setup paused.

For a measurement lab, the 1D track and the Explosion have two photogates (**Gate A position**, **Gate B position**, or drag the gate grips). Each cart carries a 5.0 cm flag; a gate shows the time its beam is blocked, to 0.1 ms, and the speed flag length ÷ Δt. **Place gates for this run** puts them where each cart passes one before and after the collision. When a run has played to the end, **Record reading** stores the masses and the four velocities u₁, u₂, v₁′, v₂′; **Export to worksheet** sends the rows to the student worksheet's Data table. The plot under the table fits a line to the rows: **p′ vs p** (slope 1), **Separation vs approach** (slope e) or **K lost vs ½μu²** (slope 1 − e²), with residuals; **Show data table** lists the points. **Blind: hide predictions and answers** (in the Lab section) hides the Results panel, the predicted values on the drawing, the after bars and the setup hints, and swaps the e slider for **Bumper** A to D, each with a fixed e for students to measure.

### Impulse view

Students need momentum p = mv as a vector. Velocities are positive toward the sensor; the sensor reads the size of the force on it, which is equal and opposite to the force on the cart. Playback slows to 1/20 near the hit (the timer is real time). **Blind** hides the area, the momentum change and the peak force.

### Center of mass view

Students need momentum conservation. In **Masses on a plate** drag the masses (keyboard: 1 to 4 to select, arrows to move); the slider sets the selected mass. In **Exploding firework** the firework is launched at 20 m/s and 60° and splits at the top; the dashed curve is the unexploded path. In **Walking on a boat** the person walks the 4.0 m boat from back to front. **Blind** hides the center of mass.

## Running it in class

### Collisions view

1. **Elastic, equal masses.** Ask Q1 first. Cart 1 stops dead; cart 2 leaves at 1.00 m/s. Switch **Frame** to **Center of mass**: the carts come in at ±0.50 m/s and leave reversed.
2. **Perfectly inelastic.** The carts stick and move off at 0.50 m/s. Total momentum stays 1.00 kg·m/s, but K drops from 0.500 J to 0.250 J. Then do Q2 with the mass sliders.
3. **Heavy hits light.** Ask how fast the light cart leaves (Q3). The 4.0 kg cart slows only to 0.62 m/s; the 0.5 kg cart leaves at 1.42 m/s. Swap the masses and the light cart bounces back.
4. **Explosion.** From rest, the spring's 1.00 J pushes for 45.3 ms. The 2 kg piece leaves at −0.58 m/s and the 1 kg piece at 1.15 m/s: equal and opposite momenta, but K₁/K₂ = 0.5. Then **Gun and bullet** (Q4).
5. **Glancing 2D collision: 90°.** Puck 1 leaves at 0.50 m/s at −60°, puck 2 at 0.87 m/s at 30°. Change **Impact parameter b**: the angle stays 90° (Q5). Show the momentum triangle.
6. **Impulse.** Back in **Explosion**, each piece gets 1.15 N·s, equal and opposite, over the 45.3 ms push (Q6). For the force against time during a collision, and soft against stiff bumpers, switch to the **Impulse** view (View, at the top of the sidebar).
7. **Newton's cradle** (scene button). Pull back one ball, then two. The lower pane asks what would happen if n balls came out and shows that only n = k keeps the energy (Q7).
8. **Ballistic pendulum: rifle bullet** (scene button **Ballistic pendulum**). A 10 g bullet at 300 m/s stops in a 2.0 kg block hung on 1.0 m parallel rods. Ask how high it swings before pressing **Play** (Q8). The block leaves at 1.49 m/s, rises 11.4 cm (the marker on the scale stays at the top) and swings out 27.6°; 447.8 J of the 450 J is gone in the catch. **Ball into a catcher** is the lab version (25 g at 5 m/s, 250 g catcher, 1.05 cm rise); **Over the top** shows why a ballistic pendulum is made heavy. **New mystery bullet** fires an unknown speed with Blind on: students read h and find u = ((m + M)/m)√(2gh).

### Impulse view

1. **Stiff spring.** 0.50 kg at 0.600 m/s bounces back at −0.540 m/s. The force spike lasts 33.4 ms with a peak of 26.8 N. Area 0.570 N·s; m(v₂ − v₁) = −0.570 kg·m/s.
2. **Soft spring.** Same cart: the contact lasts √10 = 3.16 times longer, the peak is √10 times lower (8.49 N), and the area is the same.
3. **Clay.** The cart barely bounces (−0.060 m/s): the impulse drops to 0.330 N·s. A bounce needs more impulse than a stop.
4. **Sample rate.** At 200 Hz the stiff spring's 33 ms pulse is only 6 or 7 points: the trapezoid area can miss by about 2% low to 1.4% high over the demo's ranges, depending on where the samples fall (0.45% low for this run). At 1 kHz it agrees to about 0.01%.
5. **Lab.** Vary m and v₁ for one bumper, capture the area and m(v₂ − v₁) each time, and plot one against the other.

### Center of mass view

1. **Plate.** Blind on: ask for the center of mass of 2.0 kg at (0.25, 0.30), 1.0 kg at (0.75, 0.45) and 1.0 kg at (0.60, 0.12). It is (0.463, 0.292) m. Double one mass and predict which way it moves.
2. **Firework.** Default split: equal halves thrown apart horizontally at 8 m/s. They land together at 28.25 and 42.37 m; their midpoint is 35.31 m, the unexploded range.
3. **Unequal pieces.** Front piece 0.3 of the mass: it flies farther, the heavy piece less, and the mass weighted average is still 35.31 m.
4. **Throw a piece upward.** Then the pieces land at different times and the center of mass leaves the parabola as soon as the first one lands: the ground's force is external.
5. **Boat.** 70 kg person, 150 kg boat: the boat moves back 1.27 m while the person walks 4.0 m along it; the center of mass stays at −0.636 m.
6. **Plate bounded by curves** (for calculus based courses; OpenStax Calculus Vol 1, 6.6). Open **Between y = x and y = x²**: a steel sheet 1 mm thick (σ = 7.85 kg/m²) cut to the region between the curves for 0 ≤ x ≤ 1 m. Blind on: ask where it balances, then drag the pin there and press **Release**. The side view shows it tipping toward the balance point unless the pin is within 1 mm of it. With 8 strips the sums give (0.5000, 0.4008) m; the integrals give A = 1/6 m², M = 1.308 kg, M_y = 0.6542 kg·m, M_x = 0.5233 kg·m and the balance point (0.5000, 0.4000) m, inside the plate just below the line y = x (Q19). **Semicircle** (radius 0.3 m) puts it at ȳ = 4r/(3π) = 0.1273 m, and **Triangle** at a third of each leg, (0.200, 0.133) m. Type your own curves too: the boxes take sqrt, sin, ln, pi and so on.
7. **Pappus.** Turn on **Spin it about an axis (Pappus)**. Spinning the semicircle about the x axis sweeps a sphere: 2πȳ·A = 0.1131 m³, the same as the washer method and (4/3)πr³ (Q20). Spinning the triangle about either axis sweeps a cone (Q21).

## Questions

**Q1.** Predict: a cart moving at 1 m/s hits an identical cart at rest, and the collision is perfectly elastic. What does each cart do afterward? Then predict what would change if the collision were perfectly inelastic. Check with the first two presets.

**Q2.** A 1.0 kg cart at 1.0 m/s hits a 3.0 kg cart at rest and they stick. Find the final velocity and the fraction of the kinetic energy lost, then check with **Perfectly inelastic** and the mass sliders. What fraction is lost in general when a moving m₁ sticks to m₂ at rest?

**Q3.** In **Heavy hits light**, a 4.0 kg cart at 0.80 m/s hits a 0.50 kg cart at rest elastically. Find both velocities after the collision. What is the largest speed the light cart could ever get from a much heavier cart moving at v? Explain the answer in the center of mass frame.

**Q4.** A spring storing 1.00 J pushes apart a 2.0 kg piece and a 1.0 kg piece that start at rest. Find their velocities and kinetic energies. Why do they get equal momenta but not equal energies? Use **Gun and bullet** to explain why a rifle's recoil is survivable while the bullet is deadly.

**Q5.** Explain why: two equal mass pucks collide elastically, with one at rest. Using p₁ = p₁′ + p₂′ and energy conservation, show that the two pucks leave at right angles, whatever the impact parameter. Then set **Coefficient of restitution e** to 0.5 in **Glancing 2D collision: 90°**. Is the angle now more or less than 90°?

**Q6.** In **Explosion**, the spring (compressed 5.0 cm, storing 1.00 J) pushes the 2.0 kg and 1.0 kg pieces apart for 45.3 ms. Find the impulse on each piece from its velocity, and the average force on each. Find the spring's force at the start, kx, from E = ½kx². Why is the average force smaller?

**Q7.** In **Newton's cradle**, one ball comes in at speed v. Why can't two balls go out at v/2 each? Check both momentum and kinetic energy. Use the chart in the lower pane, then test with **Balls pulled back** set to 2.

**Q8.** In **Ballistic pendulum: rifle bullet**, a 10 g bullet at 300 m/s stops inside a 2.0 kg block hung on 1.0 m rods. Find the block's speed just after the catch, how high it rises, the largest angle of the rods and the share of the bullet's kinetic energy left. Why can't you set ½mu² equal to (m + M)gh? Then press **New mystery bullet**, read the rise and find the bullet's speed.

**Q9.** A 0.50 kg cart hits the stiff bumper at 0.600 m/s and leaves at 0.540 m/s. Find the impulse on the cart (size and direction) and the average force over the 33.4 ms contact.

**Q10.** Why is the impulse smaller with clay, even though the cart arrives with the same momentum?

**Q11.** The soft bumper has one tenth the stiffness. How do the contact time, the peak force and the impulse compare with the stiff bumper?

**Q12.** Explain with the impulse–momentum theorem why an airbag reduces injuries.

**Q13 (lab).** Export one run's F(t) and integrate it yourself (trapezoids). Compare with m(v₂ − v₁). How does the agreement depend on the sample rate?

**Q14.** Find the center of mass of the three masses in step 1 of the Center of mass view.

**Q15.** Why does the center of mass of the firework's pieces follow the original parabola after the explosion?

**Q16.** The firework splits horizontally into a 0.3 piece and a 0.7 piece. With the explosion speed at 10 m/s the light piece lands 12.36 m beyond the unexploded landing point. Where does the heavy piece land?

**Q17.** Show that the boat moves back by mL/(m + M). How far does a 150 kg boat move when a 70 kg person walks 4.0 m along it?

**Q18.** What happens to the center of mass of the firework after the first piece lands, and why?

**Q19.** In **Between y = x and y = x²**, set up the integrals for the mass and the two moments and find the balance point. With 8 strips the strip sums put x̄ at exactly 0.5000 m but ȳ at 0.4008 m. Why is x̄ exact for any number of strips?

**Q20.** Use Pappus' theorem and the volume of a sphere to find the balance point of a semicircular plate of radius r, without integrating. Check it against **Semicircle** (r = 0.3 m).

**Q21.** In **Triangle** (legs 0.6 m along x and 0.4 m along y), find the balance point with strips, then use Pappus to find the volume of the cone swept about the x axis and about the y axis. Check both against (1/3)πR²h.

## Common misconceptions

### Collisions view

- **"Momentum is conserved only in elastic collisions."** Momentum is conserved in every collision, because the forces are internal and equal and opposite. It is kinetic energy that may or may not be conserved.
- **"In a crash the heavier object pushes harder."** The forces on the two are equal in size at every instant (Newton's third law). The lighter object changes velocity more because the same impulse divided by a smaller mass is a bigger Δv.
- **"A soft bumper reduces the impulse."** For the same speeds in and out, the impulse is the same, fixed by Δp. A soft bumper only spreads it over a longer time, which lowers the peak force.

### Impulse view

- **"The bigger force gives the bigger impulse."** Impulse is force times time; soft and stiff bumpers here give the same impulse.
- **"Bouncing off takes less force than stopping."** It takes more impulse: the momentum must be reversed, not just removed.
- **"The force on the sensor and the force on the cart are different sizes."** They are a third law pair, equal and opposite at every instant.

### Center of mass view

- **"The center of mass is the middle of the object."** Only for symmetric mass distributions.
- **"An explosion changes where the system goes."** Internal forces come in third law pairs and cancel; only external forces change the center of mass motion.
- **"Walking forward on a boat doesn't move the boat."** Your push on the boat moves it backward; the total momentum stays zero.
- **"There must be mass at the center of mass."** A ring's center of mass is in empty space.

## Physics behind the demo

### Collisions view

- 1D track: frictionless air track, rigid carts, instant collisions. Momentum is conserved and v₂′ − v₁′ = −e(v₂ − v₁), giving v₁′ = ((m₁ − e m₂)v₁ + (1 + e)m₂v₂)/(m₁ + m₂), and similarly for v₂′. Energy lost: ½μ(1 − e²)v_rel².
- 2D table: smooth hard discs with no spin and no table edges. The impulse J = (1 + e)μ(v₁ − v₂)·n acts along the line of centers n at contact; the velocity components along the contact tangent do not change.
- Explosion: an ideal massless spring, compressed 5 cm and held by a thread, is released. Its force is internal, so momentum stays MV, and E = ½μv_rel². The pieces move in simple harmonic motion relative to each other for a quarter period.
- Ballistic pendulum: the block hangs from two light rigid rods of length L that stay parallel, so it swings without turning and its center moves on a circle of radius L, a simple pendulum swung by RK4 (no friction or drag). The bullet stops in the block before the block has moved, so momentum is kept through the catch, V = mu/(m + M), and only m/(m + M) of the kinetic energy is left; then h = V²/2g, or over the top when V² ≥ 4gL. The bullet arrives within 10 ms of leaving the muzzle (at most 50 cm away), so it drops less than 0.5 mm. Block drawn as 600 kg/m³ wood; bullet drawn larger.
- Newton's cradle: 0.25 kg balls on 30 cm strings, each a full pendulum; a collision is an instant elastic exchange of velocity between touching neighbors, one pair at a time. A real cradle slowly fades and mixes.

### Impulse view

- Frictionless cart. The bumper pushes with F = kx while compressing (simple harmonic, ω = √(k/m)), then unloads along a steeper line of stiffness k/e², so the cart leaves at e times its speed. Each phase is a quarter of a simple harmonic oscillation, so F(t) and the motion are exact; the contact time is (π/2)√(m/k)(1 + e).
- Stiff spring k = 4000 N/m and soft spring 400 N/m, both e = 0.90; clay 1500 N/m, e = 0.10. Some energy is lost in the unloading, as in real bumpers.
- The sensor samples at the chosen rate with a clock not synchronized to the hit and rounds to 0.01 N. The motion detector rounds the velocities to 0.001 m/s. No noise is added.

### Center of mass view

- Point masses on a massless 1.0 m × 0.6 m plate; positions to 0.01 m.
- The firework is a point that splits at the top of its flight into pieces with fractions f and 1 − f of the mass. The explosion gives them a relative speed u along the chosen direction with zero total momentum change: the front piece gains (1 − f)u, the back piece −fu. No air drag. Each piece stops when it reaches the ground.
- The boat floats with no water drag (real water would slowly stop it). The person walks at 1.0 m/s relative to the boat.
- Plate bounded by curves: a uniform steel sheet 1 mm thick, σ = (7850 kg/m³)(0.001 m) = 7.85 kg/m², between g(x) ≤ y ≤ f(x) for a ≤ x ≤ b, in meters. The strips are vertical, each taken at its middle x_i, with its mass at (x_i, (f + g)/2). The integrals use adaptive Simpson's rule. Pappus is checked against washers π∫(f² − g²) dx about the x axis and shells 2π∫x(f − g) dx about the y axis, and only for a plate on one side of the axis.
- On the pin the plate stays level when the balance point is within 1 mm of the pin (the size of its tip). Otherwise it tips about the line through the pin at right angles to the line to the balance point, θ'' = Mgd cos θ / I, with I worked out by integration and the products of inertia neglected, until it slides off at 30°. That takes about a tenth of a second, so this setup opens in slow motion (×⅒).

## Going further

- Lab: turn on Blind, pick a bumper, and capture five or more runs with different masses and speeds. The slope of **Separation vs approach** recovers e, **p′ vs p** tests momentum conservation, and **K lost vs ½μu²** tests ΔK = ½μ(1 − e²)v_rel². The scatter about each line comes only from the 0.1 ms timer and the display rounding, so it is small; ask students how a real air track (friction, flag width, gate placement) would change it.

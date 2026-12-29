---
title: Kepler's Laws
level: Intro astronomy (majors and non majors); intro mechanics (gravitation, angular momentum, energy); precalculus conic sections
time: 20 to 30 minutes for the orbits; 15 to 25 more for Draw the ellipse
---
## What students should come away with

- An ellipse is the set of points whose distances to two fixed points, the foci, add to the same total, 2a (the string in **Draw the ellipse**). The semimajor axis a, the semiminor axis b and the center to focus distance c make a right triangle, a² = b² + c², and e = c/a runs from 0 (a circle) toward 1.
- First law: a bound planet moves on an ellipse with the star at one focus, not at the center. A circle is the special case e = 0.
- Second law: the line from the star to the planet sweeps equal areas in equal times. This is conservation of angular momentum, so the planet is fastest at perihelion: v_p/v_a = r_a/r_p = (1 + e)/(1 − e).
- Third law: P² = a³/M, with P in years, a in AU and M in solar masses. The period depends only on the semi major axis and the star's mass, not on the eccentricity or the planet's mass.
- The launch speed decides the shape. At the circular speed √(GM/r) the orbit is a circle; at the escape speed √2 times larger the energy is zero, and faster launches give hyperbolas.

## Before class

Students should know what an ellipse, its foci and its semi major axis are; the **Draw the ellipse** view (under **View** at the top of the sidebar) is the string and two pins on a board, and its steps are below. Majors and physics students should know Newton's law of gravity and the idea of angular momentum. The demo opens on **Mercury** and plays. Turn on **Projector** for a large room. The arrow tip snaps to the gold circular speed circle and the red escape speed circle; hold **Shift** to place it freely. Focus the view and press **F** to fit the orbit. Under **Arrow keys move** you choose what the arrow keys move: **Arrow tip**, **Launch point**, **View** or **Ruler point** (**M** switches, **+** and **−** zoom).

For a lab, **Measure** has **Start timer** / **Stop timer**, **Zero timer** (simulated time) and **Ruler** (click two points in the view). **Readings** has **Record reading**, **Export to worksheet** (sends the rows to the student worksheet's Data table) and **Clear**. **Lab** has **Blind: hide predictions and answers**, **Chart shows** (**Third law** or **Your readings**, T² against a³ with a fit through the origin and a residual strip), **Reduce motion** and **Show data table**.

## Running it in class

1. **Circular orbit.** The tip sits on the gold circle and the two foci merge at the star. Ask Q1, then focus the view and press the up arrow six times (+3.0 km/s) to launch at 1.1 times the circular speed. Students see the orbit grow outward from the launch point, which becomes perihelion.
2. **Earth**, then **Mars**, then **Mercury.** The empty focus moves away from the star as e grows: 0.017, 0.093, 0.206. With Mercury, watch the **Sweep wedges**: long and thin near aphelion, short and wide near perihelion, but the area readouts agree. Compare **Perihelion speed** and **Aphelion speed** (Q2).
3. **Halley's comet.** Launched at aphelion, 35 AU out, at 0.914 km/s. Play it: most of the 75 years are spent far out, and perihelion passes in a few months. Point at the dot on the **third law chart**: it falls on the same line as the planets.
4. **Star mass.** With **Keep the orbit's shape when M changes** on, raise the star mass to 2 M☉. The orbit stays the same; only the period changes (Q3). Return the slider to 1.00 M☉.
5. **Escape.** Launch at 1.2 times the escape speed: positive energy, a hyperbola, and a final speed v∞ (Q5).
6. **Race two planets.** Load **Circular orbit**, press **Keep as second planet**, then drag the arrow tip around the gold circle to point the launch in a new direction. Ask for a prediction, then play (Q6).
7. **Sandbox, Rendezvous: catch the target ahead.** The target is 30° ahead on the same 1 AU circle. Ask Q7 first, then press **Burn forward** and **Coast to the closest approach**: the ship rises into a slower orbit and the gap grows. **Reset**, **Burn backward** 0.903 km/s, **Coast to the farthest point** (one lap, 11/12 of a year) and **Burn forward** 0.903 km/s: the ship is alongside. **Rendezvous: a target in an outer orbit** is the Hohmann transfer to Mars's distance: forward 2.94 km/s, coast to the farthest point (259 days), forward 2.65 km/s.
8. **Bound and unbound.** Newton's laws and energy in one picture. The green arrow is the only force, gravity, pointing at the star; the dashed line is where the planet would go with no force. The chart switches to energy per kilogram: bars for kinetic K = v²/2, potential U = −GM/r and the total E = K + U, and the three against time. Press **Circle**, **Ellipse**, **Parabola** and **Hyperbola** on the strip in the view, or slide **Launch speed ÷ escape speed**: K and U trade back and forth while E stays flat, and the sign of E sets the shape (E = (f² − 1)GM/r at f times the escape speed). Launched sideways, e = |2f² − 1|.
9. **Sandbox, Gravity assist past Jupiter.** A probe starts out bound to the Sun (ε about −89 MJ/kg) on an orbit that would turn back at 9 AU, passes 449,000 km behind Jupiter a year later, and leaves the solar system (ε about +110 MJ/kg). Point at the readout **Probe speed relative to Jupiter**: at the same distance from Jupiter it is the same going out as coming in. The probe's gain is Jupiter's loss, and the total energy of the system stays put.

### Draw the ellipse view

Under **View**, press **Draw the ellipse**: two thumbtacks, a loop of string and a pencil on graph paper, in cm. It opens on **Tacks apart: a 3, 4, 5 ellipse**: a 40 cm string on tacks 24 cm apart. The text under **About this setup** gives b and e, so close it before asking for predictions; in the **Lab** fold, **Blind: hide b and e (measure them on the graph paper first)** hides them in the readouts. A real pair of thumbtacks, a loop of string and a sheet of cardboard make a good companion demonstration.

1. **What shape will it be?** Before pressing **Play**, ask what curve a pencil will trace if it keeps the string tight. Press **Play**: the pencil goes once around in 8 s. Point at the line in the corner of the paper, d₁ + d₂, while it moves: the two pieces change and the sum does not.
2. **By hand.** Press **Reset** and drag the pencil around (or use the left and right arrow keys with the drawing in focus). Pull the pencil inward: the string goes slack and no line is drawn.
3. **Find b.** Check **The a, b, c triangle** and ask Q8. Turn on **Blind: hide b and e (measure them on the graph paper first)** first, then count squares on the 1 cm grid from the center straight up to the curve. **Lengths a, b and c** adds the dimension lines.
4. **Change one thing.** Move the slider **Distance between the tacks 2c** to zero, then toward its maximum. Then set it back to 24 cm and shorten **String length 2a** to 30 cm (Q9). Earlier drawings stay on the paper in a fainter line, so the family of shapes can be compared.
5. **Put the Sun on a tack.** Press **Earth's orbit, e = 0.017**, then check **Sun at one focus (an orbit)**, which stays on as you change setups. Go on to **Mars's orbit, e = 0.093** and ask Q10 before showing the numbers. Then **Mercury's orbit, e = 0.206** (Q11), **Pluto's orbit, e = 0.249** and **Halley's Comet, e = 0.967** (Q12).
6. **The circle.** Press **Tacks together: a circle**. A circle is the special ellipse with both foci at the center.
7. **Name the parts.** Check **Drag the names onto the ellipse** and let a student drag the ten names from the tray while the class directs. A wrong name goes back to the tray. With the Sun on, the names change to the orbit words. Keyboard: N picks the next name, the left and right arrows pick a circle, Enter drops it. If the eccentricity is below 0.45 or above 0.8, the demo first returns to the 3, 4, 5 ellipse so that the circles have room.
8. **Make it an orbit.** Press **Make it an orbit**: the page switches to **Orbits** in the flat view, with the Sun where tack F₁ was and a planet sent around the same ellipse. A named orbit (Earth, Mars, Mercury, Pluto, Halley's comet, the circle) becomes that Orbits setup at its true size; any other drawing keeps its e and takes 20 cm of semimajor axis as 1 AU, so the 3, 4, 5 ellipse becomes a = 1 AU, e = 0.6, P = 1 yr. Unlike the pencil, the planet speeds up near the Sun: the second law.

## Questions

**Q1.** Predict: a planet on a circular orbit at 1 AU gets a sudden push forward at one point, so it now moves at 1.1 times the circular speed. Does it move farther from the star or closer? Where on the new orbit is the point where it got the push? Will its period be longer or shorter than a year?

**Q2.** Mercury's distance from the Sun ranges from 0.3075 AU to 0.4667 AU. Use the second law, in the form r_p v_p = r_a v_a, to find the ratio of its perihelion and aphelion speeds. Check against the readouts.

**Q3.** Halley's comet has a semi major axis of 17.8 AU and e = 0.967. Find its period and its aphelion distance. If the same orbit went around a star of 2 M☉, what would the period be? Check both with the demo.

**Q4.** Explain why a planet must speed up as it falls toward perihelion and slow down as it climbs to aphelion. Give two explanations: one from the equal areas law, and one from energy.

**Q5.** At 1 AU from the Sun the circular speed is 29.8 km/s. Find the escape speed there. In the **Escape** preset the planet is launched at 1.2 times the escape speed. Use energy conservation to find its speed far from the Sun, and compare with the **Speed far away v∞** readout.

**Q6.** Two planets start at the same point, 1 AU from the star, with the same speed, 29.8 km/s, but one moves sideways (a circle) and the other is aimed partly outward. Predict which one returns to the starting point first. Then race them with **Keep as second planet** and explain the result with the third law.
**Q7.** A ship and a space station share a circular orbit around the Sun at 1 AU, with the station 30° ahead. The pilot fires the engine forward to catch up. Predict what happens to the gap over the next year, and explain with the third law. What should the pilot do instead, and how large a backward burn makes the ship meet the station after exactly one of its own orbits?

**Q8.** A 40 cm string is tied to tacks 24 cm apart. How far from the center does the pencil get along the line through the tacks, and how far straight out at right angles to that line? What is e?

**Q9.** Keep the tacks 24 cm apart and shorten the string to 30 cm. Predict b and e. Is the new ellipse rounder or thinner?

**Q10.** Mars's orbit has e = 0.0934. Draw it with a 40 cm string. By how much does b differ from a, and how far is the Sun from the center? Which would you notice by eye?

**Q11.** For Mercury, e = 0.206. Find the ratio of the aphelion distance to the perihelion distance. How does the intensity of sunlight at perihelion compare with that at aphelion?

**Q12.** Halley's Comet has e = 0.967. Find b/a and the ratio of aphelion to perihelion distance. Why should you not use the demo's **Play** button to say how long the comet spends near the Sun?

**Q13.** Why is the string length equal to the long axis, 2a? Hint: put the pencil at one end of that axis and add the two pieces.

## Common misconceptions

- **"The Sun is at the center of the ellipse."** It sits at one focus. The other focus is empty. For Earth they are so close together that the orbit looks like a circle centered on the Sun.
- **"Planets are closest to the Sun in summer."** Earth's eccentricity is small, and perihelion comes in early January. Distance does not set the seasons.
- **"A heavier planet orbits more slowly."** The planet's mass cancels out of the motion. Only the star's mass enters the third law.
- **"Planetary orbits are very elongated."** Most planets have small e; drawings in textbooks often exaggerate them, or show them tilted in perspective. Seen face on, Earth's orbit has b equal to 99.986% of a. Comets are the elongated ones.
- **"An ellipse is an oval, any stretched circle shape."** An ellipse has a definite rule, d₁ + d₂ = 2a. An egg shape or a running track does not obey it.
- **"A planet moves at a steady rate, like the pencil."** It moves fastest at perihelion and slowest at aphelion (Kepler's second law): press **Make it an orbit** after a drawing.
- **"To escape you have to point straight away from the star."** Escape depends on speed, not direction: any launch at or above √2 times the circular speed escapes, unless it hits the star.
- **"To catch something ahead in orbit, speed up."** A forward burn raises the far side of the orbit; the larger orbit has a longer period, so the ship drops behind. Slowing down drops it into a quicker, lower orbit.

## Physics behind the demo

- Units: AU, years and solar masses, so GM = 4π² M AU³/yr². Speeds are shown in km/s, with 1 AU/yr = 4.74 km/s.
- The star is fixed and the planet's mass is neglected, so P² = a³/M holds exactly. Planets do not pull on each other, and the star does not move around the common center of mass.
- The motion is integrated with velocity Verlet, with a time step that shrinks near the star. The **Energy drift** readout shows how well the integrator keeps the energy constant. The predicted orbit path, a and e come from the launch position and velocity through the energy ε = v²/2 − GM/r and the angular momentum h = |r × v|.
- The wedge areas are summed from the integrated path, not taken from a formula, and compared with ½·h·Δt.
- A path that comes within 0.005 AU (about one solar radius) of the star counts as a hit.
- Rendezvous (Sandbox): the ship and the target are 20 t each, too light to pull on anything, and move with the same n body steps as the rest of the Sandbox. A burn is an instant Δv forward, backward, outward or inward relative to the ship's motion around the star. The forecast runs a copy of the system ahead (two years, or one orbit of the target if longer) and refines the closest approach between samples. Hohmann transfer: Δv₁ = √(GM/r₁)(√(2r₂/(r₁ + r₂)) − 1), Δv₂ = √(GM/r₂)(1 − √(2r₁/(r₁ + r₂))), coast π√(a_t³/GM), lead 180° − 360° t/P₂ (Hohmann 1925). "Alongside" means within 0.005 AU at under 0.1 km/s.
- Bound and unbound: the launch keeps its point and direction and gets f times the escape speed √(2GM/r); the shape buttons launch sideways (Circle f = 1/√2, Ellipse f = 0.85) or keep the direction (Parabola f = 1, Hyperbola f = 1.2). The gravity arrow is GM/r² per kilogram on one scale for the run, held to at most 0.7 of the way to the star. The energy bars share one scale: the larger of K and |U| anywhere on the orbit.
- Gravity assist (Sandbox): the Sun, Jupiter on a circle at 5.2029 AU and the probe all pull on one another. The start is found by setting up the flyby at closest approach (0.003 AU from Jupiter's center) from the two body hyperbola in Jupiter's frame, turning angle δ with sin(δ/2) = 1/(1 + r_p u∞²/GM_J), then running the system back one year with the velocities reversed. The probe's ε counts only the Sun, so it spikes during the few days near Jupiter.


Draw the ellipse:

- The pencil's position is computed from the geometry: with foci F₁ and F₂ and string length 2a, a = half the string, c = half the tack separation and b = √(a² − c²). Seen from the center at angle ψ from the long axis, the distance to the curve is ab/√((b cos ψ)² + (a sin ψ)²).
- **Play** turns the pencil around the center at a steady angle. It is a way of drawing, not the motion of a planet; for that, press **Make it an orbit**.
- The string does not stretch, and the tacks and pencil have no width. Real tacks and pencils have some width, which changes the curve slightly. A tack dragged too far is stopped at 98% of the string length, so the ellipse never collapses to a line.
- The orbit setups use the true eccentricity drawn at a size of a = 20 cm, so only the shape is to scale, not the size of one orbit against another.
- Eccentricities: E. M. Standish, JPL approximate Keplerian elements (J2000) for the planets and Pluto, and the JPL Small Body Database for Halley's Comet.

## Going further

- Homework: Newton's form of the third law, P² = 4π²a³/(G(M + m)), lets you weigh a star from a planet's orbit. Use it for an exoplanet with a = 0.05 AU and P = 4.2 days.
- History: Kepler found the first two laws from Tycho Brahe's observations of Mars and published them in 1609; the third law followed in 1619.

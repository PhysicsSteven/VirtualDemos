# Finding Planets Around Other Stars
Student worksheet · Astro 2203

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/exoplanets.html?ws=intro-exoplanets)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Hot Jupiter"; "Earth and Sun"; "Jupiter and Sun"; "Eccentric planet"; "Not edge on"; "TRAPPIST-1 like"; and a Mystery system with its own button.

**Using the demo.**

- One planet orbits its star. The top view shows the orbit from above, the telescope view what a distant observer would see, and below them two graphs through one orbit: the star's brightness, and the star's speed toward or away from us. Drag the planet or either graph to move the cursor in time; Zoom on transit spreads the transit across the graph.
- The cards set the star's mass and radius, the planet's mass and radius, and the orbit. The planet's sizes read in Earth units, the star's in Sun units.
- Noise adds random scatter to each measurement, as a real telescope would. With noise, the readouts and Record reading give the measurement nearest the cursor.
- New mystery system draws a star with a planet that crosses in front of it. The planet's size, mass and orbit are hidden and every measurement has noise; only the star's mass and radius are given. Reveal the planet shows the answers.
- Record reading stores the system, the star's mass and radius, the planet's radius and mass (hidden for a mystery planet), the period, the cursor's time from the middle of the transit, the drop in brightness and the star's speed there. Export to worksheet sends the readings to the Data table below; Clear starts a new series, which goes into a new copy of the table.

</details>

## Goal

Find a planet around another star from the two signals it makes: the small dip in the star's light when the planet passes in front, and the star's small wobble as the planet pulls it around. From them, work out the planet's size, its mass, its orbit, what it is made of, and whether it could have liquid water.

## Background

**We almost never see the planet itself.** A planet is billions of times fainter than its star and, from light years away, sits right beside it. So astronomers watch the star instead.

**Transits measure size.** If we see the orbit edge on, the planet passes in front of the star once every orbit and blocks a little of its light. The share of light blocked is about the planet's area over the star's area: (planet radius ÷ star radius) squared. A star's middle is a little brighter than its edge, so the dip at the middle of a transit is about 1.2 times that ratio. Brightness drops are given in parts per million (ppm): 10,000 ppm is 1%. The Sun's radius is 109.2 Earth radii.

**The wobble measures mass.** The planet does not simply orbit the star: both go around their shared center of mass. The star swings toward us and away from us once each orbit, and its light shifts slightly blue, then red (the Doppler effect). The top speed of the star, $$K$$, is bigger for a heavier planet and for a closer one. Earth moves the Sun at only 0.0895 m/s (9 cm/s, a slow crawl), Jupiter at about 12 m/s.

**Recipes, one step at a time.** These hold for a planet that transits, on a nearly circular orbit, and much lighter than its star (all true here). Each one is a few calculator steps; do them in the order shown and write down each result. Two calculator skills are all you need:

- A **square root** is the √ key.
- A **cube root** ($$x^{1/3}$$) is the number that, multiplied by itself three times, gives $$x$$. On most calculators press $$x$$, then the power key (^, $$y^x$$ or $$x^y$$), then (1 ÷ 3). Check: the cube root of 8 is 2, because 2 × 2 × 2 = 8. For $$x^{2/3}$$, square $$x$$ first, then take the cube root.

1. **Planet radius** (Earth radii), from the brightness drop at the middle of the transit:
   change the drop from ppm to a fraction (divide by 1,000,000); divide by 1.21; take the square root; multiply by 109.2 and by the star's radius in Sun radii.
2. **Planet mass** (Earth masses), from the star's top speed $$K$$ (m/s) and the period:
   change the period to years (days ÷ 365.25); take its cube root; separately take the cube root of (star mass)²; then multiply $$K$$ ÷ 0.0895 by both cube roots. As one formula: mass = ($$K$$ ÷ 0.0895) × $$P^{1/3}$$ × $$M_s^{2/3}$$, with $$P$$ in years and $$M_s$$ in Sun masses.
3. **Orbit size** $$a$$ (AU), from Kepler's third law: square the period in years; multiply by the star's mass; take the cube root. As one formula: $$a = (M_s \times P^2)^{1/3}$$.
4. **Density** (g/cm³): cube the radius from step 1 (radius × radius × radius); divide the mass from step 2 by it; multiply by 5.51. Earth is 5.51, rock about 3 to 5, water 1.0, Jupiter 1.33, Saturn 0.69.

**Worked example: the Hot Jupiter** (the demo's readings at the middle of the transit and at the top of the velocity curve, no noise). The star has $$M_s$$ = 1.11 and radius 1.15 Sun radii; the period is 4.1934 days; the drop is 13,949.5 ppm and $$K$$ = 55.24 m/s.

- Step 1, radius: 13,949.5 ÷ 1,000,000 = 0.0139495; ÷ 1.21 = 0.011529; √ = 0.10737; × 109.2 × 1.15 = **13.48 Earth radii**.
- Step 2, mass: 4.1934 ÷ 365.25 = 0.011481 years, whose cube root is 0.22559; 1.11² = 1.2321, whose cube root is 1.07205; 55.24 ÷ 0.0895 = 617.2; 617.2 × 0.22559 × 1.07205 = **149.3 Earth masses**.
- Step 3, orbit: 0.011481² = 0.00013181; × 1.11 = 0.00014631; cube root = **0.0527 AU**.
- Step 4, density: 13.48³ = 2451; 149.3 ÷ 2451 = 0.06091; × 5.51 = **0.336 g/cm³**, a gas planet like Saturn.

The demo's true values are 13.47 Earth radii, 149.4 Earth masses and 0.0527 AU, so the recipes are good to about 0.1%.

**Could it have liquid water?** The starlight a planet gets, compared with Earth, is the star's luminosity $$L$$ (its power, Sun = 1) divided by $$a^2$$. For stars near the Sun's mass a rough rule is $$L \approx M_s^4$$. A planet like Earth could keep liquid water if it gets between about 0.36 and 1.11 times Earth's starlight: that is the habitable zone (Kopparapu and others, 2014, for a Sun like star). With no greenhouse and an albedo like Earth's, a planet's temperature is about 255 K × (starlight compared with Earth)$$^{1/4}$$; the power 1/4 is the square root taken twice.

**Step 5, starlight and temperature:** luminosity $$L$$ = star mass to the fourth power ($$M_s \times M_s \times M_s \times M_s$$); starlight = $$L$$ ÷ $$a^2$$, with $$a$$ from step 3; temperature = 255 K × √(√(starlight)).

For the Hot Jupiter: $$L$$ = 1.11⁴ = 1.518; starlight = 1.518 ÷ 0.0527² = 547 times Earth's, far too close for liquid water; temperature 255 K × √(√547) = 255 K × 4.836 = 1233 K.

## Before the lab

1. Jupiter's radius is 11.2 Earth radii. What fraction of the Sun's light does Jupiter block when it crosses the Sun? What fraction does Earth block? Give both in ppm.
2. A Jupiter and an Earth orbit the same star at the same distance. Which makes the star wobble more, and roughly how many times more?
3. Most of the first planets found around other stars were giants orbiting very close to their stars, far closer than Mercury is to the Sun. Does that show that most planets in the galaxy are close giants and that planets like Earth are rare: yes, no, or cannot tell? Give your reason.

## Safety

No hazards in the virtual lab.

## Procedure

**Part 1: transits and size.** (1) Press the "Earth and Sun" setup, check that the Noise slider (under Measurement noise) is at 0, and press Pause. (2) Press Zoom on transit, then drag along the brightness graph until the readout Cursor: time from mid transit is as close to 0 h as you can get (click the graph, then the arrow keys fine tune). (3) Press Record reading. (4) Do the same for Jupiter and Sun, "TRAPPIST-1 like" and "Hot Jupiter". (5) Press Export to worksheet, then Clear.

**Part 2: the wobble and mass.** Press the same four setups again, with Noise at 0 and Full orbit pressed. For each, drag along the star velocity graph to the top of the curve, where the star moves away from us fastest and Star velocity now is largest, and press Record reading. Press Export to worksheet, then Clear.

**Part 3: a mystery planet.** (1) Press New mystery system. Its star's mass and radius are given and go into the Star mass and Star radius columns. (2) Press Zoom on transit, then move the cursor to four places spread across the flat bottom of the transit and press Record reading at each; then do the same at four places well before or after the transit. (3) Press Full orbit and record two readings near the top of the velocity curve and two near the bottom. (4) Press Export to worksheet to send the twelve readings. Do not press Reveal the planet until you have finished the analysis.

## Data

| Reading | System | Star mass $$M_s$$ (Sun = 1) | Star radius (Sun = 1) | Planet radius (Earth = 1) | Planet mass (Earth = 1) | Period $$P$$ (days) | Time from mid transit (h) | Brightness drop (ppm) | Star velocity (m/s) | (planet radius ÷ star radius)² (ppm) |
|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | |
| | | | | | | | | | | |
| | | | | | | | | | | |

## Analysis

1. For each Part 1 reading, find the planet radius divided by the star radius (remember the star's radius is in Sun radii: multiply it by 109.2 first), square it and write it in ppm in the last column. Then divide the brightness drop by it. Is the answer about the same for all four systems? Why is it a little more than 1?
2. From Part 2, how many times bigger is the star's top speed $$K$$ for Jupiter and Sun than for Earth and Sun? Jupiter has 318 times Earth's mass. Explain why it is less than 318 times. (Hint: which planet is farther out, and so moves more slowly?)
3. Mystery planet, size: average the brightness drops of your readings inside the transit, and of those outside it. The transit depth is the difference. Use recipe step 1 to find the planet's radius in Earth radii.
4. Mystery planet, mass: $$K$$ is half the difference between your average top velocity and your average bottom velocity. Use recipe step 2 (the period changed to years) to find the planet's mass in Earth masses.
5. Mystery planet, orbit and makeup: find the orbit size $$a$$ in AU (step 3) and the planet's density (step 4). Is it rocky like Earth, mostly water and ice, or mostly gas like Jupiter?
6. Mystery planet, water: estimate the star's luminosity and the starlight the planet gets compared with Earth (step 5). Is the planet inside the habitable zone, too close or too far? Estimate its temperature with no greenhouse.
7. Now reveal the planet. Compare your radius, mass, orbit and density with the true values.

## Questions

1. Go back to your answer to Before the lab 3. From your Part 1 and Part 2 readings, give the Hot Jupiter's brightness drop, star velocity and period next to those of Earth and Sun. Which planet would a search find first, and why? Use the Background's two signals to explain what the planets found so far can and cannot tell us about how common planets like Earth are.

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

Each mystery reading is scattered by the noise the demo states. For the transit depth and for $$K$$, look at how far your readings spread on either side of their average. Averaging several readings shrinks the scatter: the average of 4 readings scatters half as much as one reading. Which of your results, radius or mass, do you think is less certain, and why? Since the density uses the radius cubed, what does a 5% error in the radius do to the density?

## What to hand in

Prelab answers, the three copies of the Data table, the mystery planet's radius, mass, orbit, density and habitable zone check with the comparison to the revealed values, the answers to the analysis section and the question (and to Uncertainty, if assigned). Identify simulated data.

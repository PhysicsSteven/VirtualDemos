# Tidal Forces
Student laboratory · Physics I

Textbook: OpenStax *University Physics*, Vol. 1, §13.6. Access for free at https://openstax.org/details/books/university-physics-volume-1.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/tides.html)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Total pull vs tidal pull"; "Two bulges"; "A day at the beach"; "Spring and neap"; "Moon closer (1/d³)"; "Sun vs Moon".

**Using the demo.**

- The **Pull on Earth** view shows the Moon's pull at points around Earth, or the tidal pull (the pull at a point minus the pull at Earth's center). The Moon's distance runs from 40 to 120 Earth radii; today it is 60.34 Earth radii (384,400 km).
- Its readouts give the pull at Earth's center, the tidal acceleration along the Earth–Moon line from the formula $$2GM_\text{Moon}R_E/d^3$$, the exact values on the near and far sides, and the tidal acceleration across (at the sides).
- The **Ocean bulges** view shows an ocean covering the whole Earth, a city on the equator and the water level there over two days and over a month. Its readouts give the height of each body's tide, the city's water level, the day's range and when the next high tide comes. Time runs from the clock and the days since new moon.
- Record reading works in the Pull on Earth view. It stores the Moon's distance and the accelerations in μm/s² (1 μm/s² = 10⁻⁶ m/s²) to four significant figures. Export to worksheet sends the readings to the Data table below; Clear starts a new series, which goes into a new copy of the table. Read the water levels in the Ocean bulges view from the panel.

**What the demo models.**

- Point masses, with G = 6.674 × 10⁻¹¹ N·m²/kg² (CODATA 2022) and standard astronomical values (the textbook's tables give them to three figures): M_Moon = 7.346 × 10²² kg, M_Sun = 1.988 × 10³⁰ kg, M_E = 5.972 × 10²⁴ kg, R_E = 6371 km, Moon 384,400 km and Sun 1.496 × 10⁸ km away. The exact pulls come from $$GM/r^2$$ at each point.
- The ocean is the equilibrium tide: the water surface follows the tidal pull at once, with height $$h = A(3\cos^2\theta - 1)/2$$ and $$A = (M/M_E)(R_E/d)^3 R_E$$, where $$\theta$$ is measured from the point under the Moon or Sun. It leaves out the water's own gravity, Earth's elastic stretch, continents and ocean basins, and the time the water takes to respond. The Moon and Sun move in circles in the plane of Earth's equator. The synodic month is 29.53 days.

</details>

## Goal

Measure how the Moon's pull and its tidal pull fall off with distance, see why the tide falls off faster, and compare the tides raised by the Moon and the Sun.

## Background

The Moon pulls every part of Earth toward it, but not equally: the near side is pulled more than the center, and the center more than the far side. Relative to Earth's center, the near side is pulled toward the Moon and the far side away from it, which stretches the oceans into two bulges (§13.6). Along the Earth–Moon line, the difference between the pull on the near side and the pull at the center is

$$a_\text{tidal} = GM\left[\frac{1}{(d - R_E)^2} - \frac{1}{d^2}\right] \approx \frac{2GMR_E}{d^3} \quad (R_E \ll d),$$

while the pull at the center is $$GM/d^2$$. So the tidal acceleration is the pull times $$2R_E/d$$, and it falls off as $$1/d^3$$. At the sides the tidal acceleration points toward Earth's center with half that size. Written with the pure numbers $$(R_E/d)^2$$ and $$(R_E/d)^3$$, the pull is $$(GM/R_E^2)(R_E/d)^2$$ and the tidal acceleration is $$(2GM/R_E^2)(R_E/d)^3$$, so a graph of the pull against $$(R_E/d)^2$$ has slope $$GM/R_E^2$$, and a graph of the tidal acceleration against $$(R_E/d)^3$$ has slope $$2GM/R_E^2$$, both in the units of the acceleration. With $$d$$ in Earth radii, $$R_E/d$$ is just $$1/d$$.

For an ocean that follows the tidal pull, the water stands highest under the body and opposite it, a height $$A$$ above the mean, and lowest at the sides, $$A/2$$ below it, so one body gives a daily range of $$1.5A$$. The Sun's tide adds to the Moon's at new and full moon (spring tides) and partly cancels it at the quarters (neap tides).

## Before the lab

1. If the Moon were half as far away, by what factor would its pull on Earth change? Its tidal pull?
2. The Sun pulls on Earth about 180 times as hard as the Moon does. Predict, with a reason, whether the Sun's tide is bigger or smaller than the Moon's.
3. Why are there two high tides a day and not one?
4. At a city on the coast a high tide comes at noon. When does the next high tide come: exactly 12 h later, exactly 24 h later, or after some other time?

## Safety

No physical apparatus is used. At a real shore, check tide tables before walking on tidal flats: the water can come in faster than you can walk.

## Procedure

**Distance scan.** Choose the **Pull on Earth** view at the top of the picture. Set the **Moon's distance** slider (0.1 steps; the arrow keys move one step) to 40, 80, 100 and 120 Earth radii, and press **Real distance (384,400 km)** for 60.34 (today); press **Record reading** at each. Record reading fills the first five columns (the near and far side values are the readouts **Exact, near side** and **Exact, far side**). Press **Export to worksheet**.

**Sun and Moon.** Press **Real distance (384,400 km)** again and choose the **Ocean bulges** view. Under **Water levels**, read the readouts **Moon's tide** and **Sun's tide**. Tick **Include the Sun's tide**, set the **Days since new moon** slider to 0 (new moon), 7.38 (first quarter), 14.77 (full moon) and 22.15 (third quarter), and at each write the readout **Range today** in the second table by hand.

**Timing.** Untick Include the Sun's tide, so the Moon's tide is alone. Read **Next high tide**, then let the clock run (Play; the demo opens running) until just past that time and read Next high tide again; do this until you have the times of two successive high tides at the city, and write down the interval between them. The two times and the interval go in your answer to Question 2.

## Data

| Reading | Moon's distance d (Earth radii) | Pull at Earth's center (μm/s²) | Tidal pull, near side (μm/s²) | Tidal pull, far side (μm/s²) | Mean of near and far (μm/s²) | (R_E/d)² | (R_E/d)³ |
|---|---|---|---|---|---|---|---|
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |

Fill in the last three columns yourself.

| Days since new moon | Moon phase | Range today (m) |
|---|---|---|
| | | |
| | | |
| | | |
| | | |

Record the Moon's tide $$A_\text{Moon}$$, the Sun's tide $$A_\text{Sun}$$ and the times of the two high tides in the notes.

## Analysis

1. Fit the pull at Earth's center against $$(R_E/d)^2$$. The slope is $$GM_\text{Moon}/R_E^2$$ in μm/s²; from it find $$GM_\text{Moon}$$ and then the Moon's mass (use $$R_E$$ = 6371 km and $$G$$ from About the demo). Compare it with $$7.342 \times 10^{22}$$ kg.
2. Fit the mean of the near and far side tidal pulls against $$(R_E/d)^3$$. Compare the slope with twice the slope from Analysis 1, and explain why it should be twice.
3. At each distance, find the ratio of the near side to the far side tidal pull. Show that it is close to $$1 + 3R_E/d$$, and say why the near side is larger.
4. Find $$A_\text{Sun}/A_\text{Moon}$$ from your readings and compare it with $$(M_\text{Sun}/M_\text{Moon})(d_\text{Moon}/d_\text{Sun})^3$$. Then find the ratio of the Sun's pull to the Moon's, $$(M_\text{Sun}/M_\text{Moon})(d_\text{Moon}/d_\text{Sun})^2$$. Explain how the Sun can pull harder but raise the smaller tide.
5. Compare your spring and neap ranges with $$1.5(A_\text{Moon} + A_\text{Sun})$$ and $$1.5(A_\text{Moon} - A_\text{Sun})$$.

## Questions

1. Real tidal ranges run from a few centimeters to over 15 m, while the model gives under 1 m everywhere. What does the model leave out that can make real tides so much larger in some places?
2. How long after one high tide did the next one come, and how does that interval compare with your answer to Before the lab 4? Explain why it is not exactly 12 h, using how the Moon moves along its orbit while Earth turns.

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

The accelerations are recorded to four significant figures and the distances are exact settings, so the scatter about your fits comes from rounding; use the standard error of each slope. The formula $$2GMR_E/d^3$$ is the first term of a series in $$R_E/d$$; the mean of the near and far sides differs from it by about $$2(R_E/d)^2$$ of itself, which is 0.1% at 40 Earth radii. Say whether your fit can see that. The ocean model is an idealization: say which of its simplifications most limits it as a prediction of real tides. Give the Moon's mass with its uncertainty from the standard error of the pull slope.

## What to hand in

Prelab answers, both tables with the distance scan's graphs and fits, the Moon's mass, the near and far side comparison, the Sun and Moon ratios, the spring and neap ranges, the tide timing and answers to the questions (and to Uncertainty, if assigned). Identify simulated data.

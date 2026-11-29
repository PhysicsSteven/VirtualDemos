# Gyroscope Precession
Student laboratory · Physics I

Textbook: OpenStax *University Physics*, Vol. 1, §§11.2–11.4. Access for free at https://openstax.org/details/books/university-physics-volume-1.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/gyroscope.html)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Using the demo.**

- A wheel spins on a light axle whose far end rests in a cup on top of a post. Set the spin rate, the distance $$d$$ from the pivot to the wheel's center and the axle's tilt at release, then release it. Put back returns it to the release position.
- A gate on the floor times each full turn of the axle round the post, to 0.01 s. It needs two passes, so the first period appears after the second full turn. Record reading stores the wheel, the start, the tilt, the spin, $$d$$ and the last period $$P$$; Export to worksheet sends the captured rows here, with $$\Omega = 2\pi/P$$ and $$1/\omega_s$$ worked out for each row.
- The wheel can be released from rest (it dips and wobbles first) or given a sideways push at exactly the steady precession rate (no dip, no wobble).
- While it runs, the spin rate and $$d$$ can be changed and act on the moving gyroscope at once (the tilt at release and the steady start only apply at release). The strip marks each change with a dashed line and shows the steady tilt for the present angular momentum as a gold line, which the axle wobbles about. The gate starts timing afresh after a change. While it is held, a change puts it back at the release position, as before.
- The Mystery wheel has the same mass and radius as the others but hides its moment of inertia. Turning it off shows its value; turning it on again makes a new mystery wheel, so finish its readings first. Blind hides the moments of inertia, $$L$$, the predicted rate and the $$I_s$$ from the demo's own fit.

**What the demo models.**

- A rigid wheel of mass $$M = 0.500\ \text{kg}$$ and radius $$R = 0.060\ \text{m}$$ on a massless axle, a pivot without friction (Friction at the pivot stays at zero in this worksheet), and a spin about the axle that stays constant. Solid disk $$I_s = \tfrac12 MR^2$$; the wheel with its mass near the rim $$I_s = 0.905\,MR^2$$; about a diameter, $$I_s/2$$. $$g = 9.81\ \text{m/s}^2$$.
- The motion is computed from the exact equations of a heavy symmetric top, so the dip and the wobble (nutation) after a release from rest are real, not added. There is no noise; the only rounding is the gate's 0.01 s.

</details>

## Goal

Measure how the precession rate of a gyroscope depends on its spin, and use the measurements to find the wheel's moment of inertia about its axle. Find the moment of inertia of an unknown wheel. Test where the simple formula for the precession rate stops working.

## Background

A wheel spinning at angular speed $$\omega_s$$ about its axle has angular momentum $$L = I_s\omega_s$$ along the axle. With the axle level and its end on a pivot, the weight $$Mg$$ acting at distance $$d$$ from the pivot exerts a torque of size $$\tau = Mgd$$, horizontal and perpendicular to the axle. Since

$$\vec\tau = \frac{d\vec L}{dt},$$

in a short time $$dt$$ the angular momentum gains a small piece $$\vec\tau\,dt$$ at right angles to itself. Its size does not change, but the axle turns about the post through the angle $$d\varphi = \tau\,dt/L$$. The precession rate is therefore

$$\Omega = \frac{d\varphi}{dt} = \frac{\tau}{L} = \frac{Mgd}{I_s\,\omega_s},$$

and the time for one full turn round the post is $$P = 2\pi/\Omega$$. A plot of $$\Omega$$ against $$1/\omega_s$$ at fixed $$d$$ is a line through the origin with slope $$Mgd/I_s$$; a plot of $$\Omega$$ against $$d$$ at fixed spin is a line through the origin with slope $$Mg/(I_s\omega_s)$$. The spin rate is set in revolutions per minute: $$\omega_s = 2\pi\,(\text{rpm})/60$$.

The formula describes steady precession with the axle level. For a level axle it is exact when the wheel starts with the right sideways speed. A gyroscope released from rest first dips and wobbles; with fast spin the dip is tiny and the average rate is very close to the formula, but with slow spin the wobble is large and the average rate falls below it.

## Before the lab

1. Sketch the wheel, the post and the pivot seen from above, with the axle pointing away from the post. Draw $$\vec L$$, the torque from the weight, and $$d\vec L$$ for a short time. Which way does the axle go round?
2. For the solid disk ($$M = 0.500\ \text{kg}$$, $$R = 0.060\ \text{m}$$) spinning at 3000 rpm with $$d = 0.10\ \text{m}$$, calculate $$I_s$$, $$L$$, $$\tau$$, $$\Omega$$ and $$P$$.
3. Now spin the same wheel, with the same $$d$$, at 1000 rpm and then at 2000 rpm. At twice the spin, does the axle go round the post faster, slower or at the same rate?

## Safety

On a real bench, a fast wheel stores a lot of energy. Keep fingers, hair and loose clothing away from the rim, spin it up only with the axle supported, and keep the space round the post clear so the axle can swing freely. Catch the axle before it falls off the pivot.

## Procedure

For every reading: press **Put back**, set the controls, press **Release**, wait until the **Gate: last full turn** readout shows a period (after the second full turn round the post), then press **Record reading**. Change a slider only while the gyroscope is held: a change while it runs acts on the moving wheel and is recorded with Start "changed". At the end of each part press **Export to worksheet**, then **Clear**.

**Part 1: spin scan, steady start.** Press **Solid disk**, set **Pivot to wheel center d** to 0.10 m and **Axle tilt above horizontal at release** to 0°, and check **Start it precessing at the steady rate (no wobble)**. Set the **Spin rate** slider to 1000, 2000, 3000 and 6000 rpm in turn and record a reading at each. Send these readings to the worksheet as one series, then clear the demo's readings.

**Part 2: released from rest.** Uncheck **Start it precessing at the steady rate**, so the wheel is released from rest, and repeat three of the spins, 1000, 2000 and 6000 rpm, with the same wheel and $$d$$. Watch the tilt trace under the picture (axle tilt above level) for the dip and the wobble at each spin. Capture the first period the gate shows at each spin, then read the next two periods from **Gate: last full turn** as the axle comes round again and write them in the table's notes: at low spin they change from turn to turn. Send this series, then clear.

**Part 3: mystery wheel.** Check **Mystery wheel: hide its moment of inertia**, steady start, level axle, $$d = 0.10\ \text{m}$$. Do not press a wheel button now: that turns the mystery wheel off. Measure the period at 1000, 2000, 4000 and 6000 rpm. Send this series before you turn the mystery wheel off; then uncheck the box and note the value the line under the Readings buttons shows.

**Part 4: no spin.** Set **Spin rate** to 0 (or press the setup **"No spin: it falls"**) and release it. Describe what happens.

## Data

| Trial | Wheel | Start | Tilt (°) | Spin (rpm) | $$d$$ (m) | $$P$$ (s) | $$\Omega$$ (rad/s) | $$1/\omega_s$$ (s) |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |
| | | | | | | | | |
| | | | | | | | | |

Keep each part in its own copy of the table, labeled with the part. For Part 3 write the value the mystery wheel showed when you turned it off in the table's notes.

## Analysis

1. Part 1: plot $$\Omega$$ against $$1/\omega_s$$ and fit a line with a free intercept. Is the intercept close to zero? Find $$I_s$$ from the slope and compare it with $$\tfrac12 MR^2$$.
2. Part 2: add the released from rest points to the same plot (or fit them separately). At which spins do they agree with the Part 1 line, and at which do they fall below it? Use the tilt traces to explain why.
3. Part 3: find the mystery wheel's $$I_s$$ and the ratio $$I_s/(MR^2)$$. Where would its mass have to be to give that ratio? Compare with the value shown when you turned it off.

## Questions

1. The spinning wheel does not fall. What holds it up? Find the vertical force from the pivot during steady precession.
2. The wheel's center moves in a circle of radius $$d$$ round the post. What supplies the force for this, and how big is it at 3000 rpm with $$d = 0.10\ \text{m}$$?
3. How did the precession period change from 1000 to 2000 rpm in Part 1? Give both periods with their $$\Omega$$, and say whether that is what you expected in Before the lab 3. Use $$d\varphi = \tau\,dt/L$$ from the Background to explain how the spin rate changes the precession rate when the torque stays the same.

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

The gate rounds each period to 0.01 s, so the largest error in $$P$$ is 0.005 s and the fractional error in $$\Omega$$ is at most $$0.005\ \text{s}/P$$. Which of your readings is affected most? Use the standard error of the fitted slope to give an uncertainty for $$I_s$$. On a real bench you would also need the spin rate (it slowly falls through bearing friction), $$d$$, the wheel's mass and the pivot friction. Is the Part 1 intercept zero within its uncertainty? Give the mystery wheel's $$I_s$$ and $$I_s/(MR^2)$$ with uncertainties.

## What to hand in

Prelab answers, the three data tables, the fits with their residuals, $$I_s$$ from Part 1 compared with $$\tfrac12 MR^2$$, the mystery wheel's $$I_s$$ and $$I_s/(MR^2)$$, your Part 2 and Part 4 observations, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data.

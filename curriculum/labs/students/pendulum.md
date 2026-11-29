# Measuring Gravity with a Pendulum
Student laboratory · Physics I

Textbook: OpenStax *University Physics*, Vol. 1, §15.4, with the rotational dynamics of §§10.6–10.7. Access for free at https://openstax.org/details/books/university-physics-volume-1.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/pendulum.html)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Simple pendulum"; "Does mass matter?"; "Large swings"; "Swinging rod"; "On the Moon". These are in the **Photogate lab** scene of the Pendulums demo, the scene it opens on; its other two scenes (**Exact period** and **Double pendulum**) go with the Normal Modes and Chaos worksheet.

**Using the demo.**

- Drag the bob sideways to set the **Release angle θ₀**, or up and down along the string to set the **Length L (pivot to bob center, or rod length)**; pick the **Mass** from the rack of bobs. Keys on the picture: ← → θ₀, ↑ ↓ L. The Set up card on the picture has sliders and step buttons for exact values; it fades away while the pendulum swings and comes back when you pause, and you can drag it by its title to anywhere on the picture.
- Record reading stores $$L$$, $$\theta_0$$ and the last full period from the photogate. $$T^2$$ against $$L$$ uses bob rows with $$\theta_0 \le 10°$$: slope $$4\pi^2/g$$. $$T$$ against $$\theta_0$$ shows how far large swings depart from $$T_0$$.
- Blind hides the predicted periods and g from the fit; the photogate, the settings and the trace stay. The Mystery planet always hides its g.

**What the demo models.**

- Bob: $$T_0 = 2\pi\sqrt{L/g}$$; rod: $$T_0 = 2\pi\sqrt{2L/3g}$$; any amplitude: $$T = T_0\,\frac{2}{\pi}\,K\!\left(\sin\frac{\theta_0}{2}\right)$$, with $$K$$ the complete elliptic integral of the first kind.
- Model: a point bob on a massless, inextensible string (or a thin uniform rod). A string can only pull, so the bob on a string is released from at most 90° (above horizontal it would go slack and fall); the rod can start from up to 170° about a frictionless pivot, integrated exactly enough (fourth order Runge–Kutta, 1 ms steps) that the photogate's 0.001 s readings are reliable. Air drag, when on, is a small force in proportion to speed. The photogate times every second pass of the bottom.

</details>

## Goal

Determine gravitational acceleration from pendulum timing, test whether mass matters, and measure when the small angle approximation becomes inadequate.

## Background

For a point bob on a light string of length $$L$$, measured from pivot to bob center, the tangential equation is

$$\ddot\theta=-\frac{g}{L}\sin\theta.$$

For small angles in radians, $$\sin\theta \approx \theta$$, giving

$$T_0=2\pi\sqrt{\frac{L}{g}},\qquad T_0^2=\frac{4\pi^2}{g}L.$$

Thus the slope $$k$$ of $$T^2$$ against $$L$$ gives an approximate $$g = 4\pi^2/k$$. Finite amplitude increases the period. The first correction is $$T/T_0 \approx 1 + \theta_0^2/16$$, where $$\theta_0$$ is in radians. A uniform rod pivoted at one end instead has small angle period $$2\pi\sqrt{2L/(3g)}$$, with $$L$$ the full rod length. The mass distribution matters even when total mass cancels.

## Before the lab

1. Predict how period changes if length is multiplied by four.
2. Why does timing every other bottom crossing measure a full period?
3. If a large angle period is used in the small angle formula, will the inferred $$g$$ be too high or too low?
4. What happens to the period if you swap a 0.10 kg bob for a 1.00 kg bob of the same size, on the same 1.00 m string and released from the same 5°: does it get longer, get shorter or stay the same?

## Safety

On a real bench, secure the pivot and keep people and fragile equipment out of the swing. Use a light bob, release without pushing and follow the instructor's angle limit. Do not let the bob strike the photogate.

## Procedure

**Length scan.** Measure length from the pivot to the bob center. Release from 5° without a push, keeping the same angle and mass for every length. Measure a full period at six lengths: 0.40, 0.60, 0.80, 1.00, 1.20 and 1.40 m. On a real bench, timing several complete oscillations can reduce reaction time error; record both the count and total time.

**Mass check.** At $$L = 1.00\ \text{m}$$ and the same small angle, compare periods for at least three masses (three bobs from the Mass rack), including the 0.10 kg and 1.00 kg bobs; their two **Photogate period (last full swing)** readings go in your answer to Question 1. Keep bob geometry fixed on real equipment so the effective length does not change.

**Amplitude scan.** Keep $$L = 1.00\ \text{m}$$ and one mass. Measure periods at release angles of 5°, 15°, 30°, 45°, 60°, 75° and 90°, with drag off in the simulation. Use the same planet throughout. Record the first completed period after each release. Limit the string bob investigation to 90° or less: above that, a real string released from rest would go slack, while this simulation continues to impose a fixed length constraint.

**Distributed mass.** Compare a uniform rod with a point bob at the same nominal length, small release angle and gravity. Use the rod's full length, not pivot to center distance, in its formula.

**Using the virtual apparatus.** Press the **"Simple pendulum"** setup: a bob on a string on Earth (**Bob on a string** and **Earth** in the Set up card). It opens at 8°, so set **Release angle θ₀** to 5° (slider, or the θ₀ −1° and θ₀ +1° buttons). Leave **Air drag (slow decay)** unchecked and check **Blind: hide predictions and answers** (under Lab). Set lengths with the **Length L** slider and the L −1 cm and L +1 cm buttons, and the mass by clicking a bob in the Mass rack. For each trial:

1. Press **Hold at release angle** (pausing alone does not reset the motion), change the setting, then press **Release**.
2. Wait until **Photogate period (last full swing)** shows a period, after at least three bottom crossings, and press **Record reading**.

Send each scan to the worksheet before clearing (**Export to worksheet**, then **Clear**), so each scan gets its own copy of the Data table, and graph $$T^2$$ against $$L$$ and $$T$$ against $$\theta_0$$. Keep the release angle at 5° for the length fit, even though the fit accepts other angles up to 10°. For the rod, press **Uniform rod** and use the same nominal length. If you investigate a mystery planet, keep the same planet throughout the scan; choosing it again generates a new gravity value.

## Data

| Scan | Type | $$L$$ (m) | $$\theta_0$$ (°) | Mass (kg) | Full period $$T$$ (s) | $$T^2$$ (s²) | Observation |
|---|---|---|---|---|---|---|---|
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |

Record planet, drag setting and the number of oscillations timed. Keep length, mass, amplitude and rod comparisons in separate copies of the table.

## Analysis

1. Fit $$T^2$$ against $$L$$ with a free intercept. Infer $$g$$ and inspect residuals. Explain what length zero error would do to the intercept on a real bench.
2. Estimate the finite amplitude bias using the first correction above. State whether it matters at your precision, then correct your inferred $$g$$ by that factor and give the corrected value.
3. Compare the mass trials without claiming that identical rounded readings prove exact independence in nature.
4. Plot $$T$$ against $$\theta_0$$. Compare with the small angle prediction and calculate the fractional period increase at each angle. Decide what angle range satisfies a stated tolerance, such as 1%.
5. Compare rod and bob periods. Explain the result using moment of inertia and gravitational torque rather than total mass alone.

## Questions

1. Your Mass check gives the periods of the 0.10 kg and 1.00 kg bobs. Did the heavier bob swing more slowly, more quickly or at the same rate, and was your answer to Before the lab 4 right? Use the tangential equation in the Background to explain why the bob mass cancels: what grows with the mass, and what grows with it in the same proportion?
2. Why is a turning point to bottom time not a full period?
3. Why does a uniform rod differ from a point bob with the same total mass and nominal length?
4. Why is the fixed length model unsuitable for a string bob released from rest above horizontal?

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

The virtual photogate rounds period to 0.001 s; length and angle are prescribed model settings, not random readings. On a real bench include length measurement, pivot location, bob size, timing and release angle uncertainty. Since $$T^2$$ is plotted, its uncertainty is approximately $$2T$$ times the period uncertainty. Propagate fit slope uncertainty to $$g$$, but also include finite amplitude, drag and length zero effects. Repeated identical simulated runs do not create independent noise. With drag on, amplitude changes during timing, so the conservative fixed amplitude curve is no longer an exact comparison.

Give the slope and intercept of your length fit with their standard errors, and say whether the intercept is zero within its uncertainty. Report $$g$$ with its uncertainty, compare the size of the amplitude correction with that uncertainty, and say whether the corrected $$g$$ agrees with the demo's value within about two standard errors.

## With calculus

For courses that use calculus. This section is not counted in the 75 minutes; do it when your instructor assigns it.

1. A uniform rod of mass $$m$$ and length $$L$$ swings about one end. Find its moment of inertia about the pivot, $$I = \int r^2\,dm$$ with $$dm = (m/L)\,dr$$, and the gravitational torque on it by adding up the torque $$-g\,r\sin\theta\,dm$$ on each piece. Put both in $$\tau = I\ddot\theta$$, make the small angle approximation and derive $$T = 2\pi\sqrt{2L/(3g)}$$. Compare it with your rod reading.
2. For small angles, show that $$\theta = \theta_0\cos(\sqrt{g/L}\,t)$$ solves $$\ddot\theta = -(g/L)\theta$$, and differentiate it to find the bob's largest speed $$L\,\lvert\dot\theta\rvert$$, at the bottom. Energy conservation gives the exact speed there, $$\sqrt{2gL(1-\cos\theta_0)}$$. Compare the two for $$L = 1.00$$ m at 5° and at 90°. How does this fit with your amplitude scan?

## What to hand in

Prelab answers, settings and separate data/CSV files, length fit with residuals, $$g$$ with an amplitude bias estimate, mass and amplitude comparisons, rod interpretation, and answers to the questions (and to Uncertainty and With calculus, if assigned). Identify simulated data.

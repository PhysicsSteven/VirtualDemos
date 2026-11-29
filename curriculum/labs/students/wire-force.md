# Measuring a Magnetic Field with a Current Balance
Student laboratory · Physics II

Textbook: OpenStax *University Physics*, Vol. 2, §§11.4–11.5 and 11.7. Access for free at https://openstax.org/details/books/university-physics-volume-2.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/wire-force.html)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Current balance"; "Wire at an angle to B"; "Loop: torque"; "DC motor".

**Using the demo.**

- Turn the knobs on the panel in the picture (or focus one and use the arrow keys).
- The balance was zeroed with no current, so it reads the magnet's apparent change in mass $$\Delta m = F/g$$ (to 0.01 g). Record reading stores $$I$$, $$L$$ and the reading; the fit is $$F = \Delta m\,g$$ against $$I$$, with the size of the slope $$BL\sin\theta$$.
- Blind hides the predicted force, torque and B from the fit, and draws arrows equal length. The balance reading, the meters and the settings stay.

**What the demo models.**

- Model: uniform field between the poles and zero outside (no fringing); the balance sees the reaction force on the magnet, which equals the force on the wire (Newton's third law). The loop is rectangular, 4 cm by 4 cm, mass 20 g, with a little friction at its axle; the supply holds the current fixed, so back emf is ignored (a real motor's speed is limited mainly by back emf). The loop is shown slowed by the factor given on the picture (at least 4 times for the swinging loop and 20 times for the motor), chosen so the motion is easy to follow; the rotation rate readout is real.

</details>

## Goal

Determine an unknown magnetic field from a balance reading. Test the dependence of magnetic force on current, wire length and angle, then connect that force to a current loop's torque.

## Background

A straight current carrying wire in a uniform magnetic field experiences

$$\mathbf F_{\rm wire}=I\mathbf L\times\mathbf B,\qquad
\lvert F_{\rm wire}\rvert=\lvert I\rvert LB\sin\theta.$$

Here $$\theta$$ is the angle between the positive current direction and the field. The magnet feels the opposite force. A balance supporting the magnet is zeroed at $$I = 0$$; its signed mass change gives the force inferred from the balance,

$$F_{\rm bal}=\Delta m\,g.$$

A negative reading means the magnet has become lighter. It does not mean the field magnitude is negative. With $$L$$ and $$\theta$$ fixed, plot $$F_{\rm bal}$$ against signed current $$I$$. If its slope is $$k$$,

$$B=\frac{\lvert k\rvert}{L\sin\theta}.$$

Convert grams to kilograms and centimeters to meters. At $$\theta = 0$$, the force vanishes, so this method cannot determine $$B$$. For a loop, the magnetic moment is $$NIA\,\hat{\mathbf n}$$ and torque magnitude is $$NIAB\sin\psi$$, where $$\psi$$ is the angle between the loop normal and $$B$$. This $$\psi$$ is different from the straight wire angle $$\theta$$.

## Before the lab

1. What should happen to the balance reading when current is reversed?
2. Predict how the current fit slope changes if the wire length doubles.
3. Why must the force on the magnet and the force on the wire be distinguished when interpreting the sign?
4. A wire carrying 2.0 A sits in the magnet's field and is turned in steps from crossing the field lines at right angles (90°) to lying along them (0°). At which angle is the force on the wire largest: along the field lines, across them at right angles, or is it the same at every angle? Answer before you run the angle scan, and give a reason.

## Safety

On a real bench, zero the balance before energizing the wire and keep the wire from touching the magnet. Observe current limits and switch off before moving the conductor. Keep strong magnets away from sensitive devices and follow the laboratory's magnet precautions.

## Procedure

In the virtual apparatus, start from the "Current balance" setup (2.0 A, 4.0 cm, 90°), then tick Mystery magnet: hide B in the Settings section and Blind: hide predictions and answers in the Lab fold at the bottom of the side panel. Set values with the knobs on the panel in the picture: Current I (0.1 A steps), Length of wire in the field L (0.5 cm steps) and Angle between the wire and B (5° steps); drag a knob, or click it and use the arrow keys. The balance reading is $$\Delta m$$. Press Record reading for each row, and Export to worksheet then Clear at the end of each scan.

**Current scan.** Zero the balance with no current. Keep the field, angle and length fixed; use a wire perpendicular to $$B$$. Record the balance change for at least seven signed currents, including zero and both polarities. In the simulation use −3, −2, −1, 0, 1, 2 and 3 A, with length 4.0 cm. Fit signed balance force against signed current to infer $$B$$.

**Length and angle checks.** Repeat the current scan at 6.0 cm on the Length of wire in the field L knob, with the same magnet. Compare the slopes and inferred fields. Then fix $$I = 2.0\ \text{A}$$ and $$L = 4.0\ \text{cm}$$ and measure the balance change at 0°, 15°, 30°, 45°, 60°, 75° and 90° on the Angle between the wire and B knob. Plot force against $$\sin\theta$$. Use the zero angle point as a zero force test, not as a field estimate.

**From force to torque.** Observe a current loop held at different orientations, in the lab or in the virtual apparatus (the **"Loop: torque"** setup). Sketch the opposite forces on two sides of the loop. Explain how zero net force can coexist with a turning effect. Press Release the loop (above the picture) and describe its equilibrium orientation. Use this as a short interpretation activity; the balance CSV does not measure loop torque.

**Using the virtual apparatus.** Investigate one Mystery magnet with predictions and answers hidden. First measure the balance change for signed currents from −3 A to +3 A, including zero, with 4.0 cm of wire perpendicular to the field. Repeat at 6.0 cm using the same magnet. For the angle scan, keep 2.0 A and 4.0 cm and measure from 0° to 90° in 15° steps. Check the current and length after changing the experimental setup, because presets can reset both values. Send each scan to the worksheet before clearing, so each gets its own copy of the Data table. Do not switch the Mystery magnet off and on between scans: doing so chooses a different field. Finally, investigate a current loop, sketch the forces on opposite sides and observe its released and held orientations. Record the loop observations separately from the balance data.

## Data

| Scan | $$I$$ (A) | $$L$$ (cm) | $$\theta$$ (°) | $$\Delta m$$ (g) | $$F_{\rm bal}$$ (N) | Observation | $$\sin\theta$$ |
|---|---|---|---|---|---|---|---|
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |

Note that all scans used the same Mystery magnet (it was never switched off) and whether the balance was zeroed. Keep loop sketches separate from the balance data. Fill in the last column yourself for the angle scan.

## Analysis

1. Graph $$F_{\rm bal}$$ (vertical) against $$I$$ (horizontal) and fit a straight line at each length, including a free intercept. Calculate $$B$$ and compare the two estimates. Interpret the slope sign using the drawn field and current directions.
2. Compare the measured slope ratio with the length ratio. Inspect residuals and discuss whether the zero current reading supports the balance zero.
3. For the angle scan, graph $$F_{\rm bal}$$ (vertical) against $$\sin\theta$$ (horizontal) at fixed $$I$$ and $$L$$ and fit a straight line. Infer $$B$$ from the slope magnitude and compare with the current scans. Explain why near zero angles make individual $$B$$ estimates unreliable.
4. Use the loop force diagram to explain torque, equilibrium and the role of current direction. Keep wire angle and loop normal angle distinct.

## Questions

1. Why can reversing current make the magnet heavier instead of lighter?
2. Which force is represented by $$\Delta m\,g$$, and how is it related to the magnetic force on the wire?
3. Does zero net magnetic force on a loop imply zero torque?
4. How did the balance readings $$\Delta m$$ at 0° and at 90° in your angle scan compare, and which answer to Before the lab 4 do they support? Use $$\mathbf F = I\mathbf L\times\mathbf B$$ to explain why the force depends on the angle this way, and why a measurement with the wire parallel to the field cannot give $$B$$.

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

The virtual balance rounds to 0.01 g. Current, length and angle are prescribed settings, adjustable in steps of 0.1 A, 0.5 cm and 5°. Their step sizes describe available settings, not random scatter. On a real bench, include calibration, zero drift, field nonuniformity and uncertainty in the length actually inside the field. In $$B = \lvert k\rvert/(L\sin\theta)$$, angle sensitivity grows as $$\cot\theta$$; use radians when propagating angle uncertainty. Near 90° the leading angle effect is second order. Repeat identical virtual states only to check consistency, not to create statistical precision. Give $$B$$ from each fit with its uncertainty, using the standard errors of the slopes, and say whether the fitted intercepts are zero within their standard errors.

## What to hand in

Prelab answers, settings and CSV files, both current fits and the angle fit with residuals, field estimates, sign and length scaling checks, the loop force sketch, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data.

# Electric Flux and Gauss's Law
Student laboratory · Physics II

Textbook: OpenStax *University Physics*, Vol. 2, §§6.1–6.4. Access for free at https://openstax.org/details/books/university-physics-volume-2.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/gauss-law.html)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Charge inside"; "Charge outside"; "Dipole inside"; "Uniform sphere"; "Line of charge"; "Plane of charge".

**Using the demo.**

- Record reading freezes the surface, the charges and the numerical flux in a row (flux in N·m²/C). The CSV holds every row in SI units, with the closest charge distance and the quadrature status.
- In Symmetry, Record reading stores the distribution, the Gaussian radius r, $$Q_{\rm enc}$$, $$Q_{\rm enc}/\varepsilon_0$$ and the field $$E$$ from Gauss's law (positive pointing outward); on the conductor's charged surface it stores the two one sided limits. Export to worksheet sends these rows to the same Data table.
- 3D view: the whole closed surface, with its area elements drawn as tiles. Field lines leave each charge evenly in all directions, three times as many per nC as set above, so lines out minus lines in follows $$Q_{\text{enc}}$$. Drag empty space to turn the view.
- 3D view: charge dots inside the Gaussian surface are bright, the rest faint. With flux patches on, the caps of the line's cylinder and the side of the pillbox stay gray: $$\mathbf{E}$$ runs along them, so $$\mathbf{E}\cdot d\mathbf{A} = 0$$.

**What the demo models.**

- Model: point charges in empty space, all in the plane $$z = 0$$, which is the slice you see. Their field lines in that plane stay in the plane, so the drawn lines are exact field lines. Lines are drawn in proportion to charge, but in a slice the spacing of lines does not show the field strength the way it does in 3D. The surface color fades where $$\mathbf{E}\cdot\hat{\mathbf{n}}$$ is small. Arrows on the surface show the direction of $$\mathbf{E}$$; their length grows with $$E$$ and levels off for strong fields.

</details>

## Goal

Test how enclosed charge, surface shape and charge position affect electric flux. Use symmetry to connect total flux with electric field.

## Background

Electric flux uses the outward area normal (§6.1):

$$\Phi_E=\oint\mathbf E\cdot d\mathbf A.$$

Gauss's law relates net outward flux to enclosed charge (§6.2):

$$\Phi_E=\frac{Q_{\rm enc}}{\epsilon_0}.$$

It holds for every closed surface. Extracting $$E$$ from the integral requires sufficient symmetry (§6.3). A drawing's field line count is a visual aid, not a measurement of the continuous integral.

## Before the lab

1. Predict net flux when a +1 nC charge is moved within a closed surface without crossing it.
2. Can an external charge change the field on the surface without changing its net flux?
3. Why can a spherical Gaussian surface simplify a spherically symmetric problem?
4. A +1 nC charge sits at the center of a Gaussian sphere of radius 6.0 cm. If the radius doubles to 12.0 cm, does the net flux through the sphere double, quadruple, halve, fall to a quarter, or stay the same? Give a reason.

## Safety

For a real electrostatics bench, follow the instructor's high voltage and discharge procedures. Do not touch charged conductors or move leads with the supply on.

## Procedure

**Shape and position.** Press the "Charge inside" setup (one +1 nC charge). Press Sphere, Box and Cylinder under Gaussian surface in turn and press Record reading for each, keeping the charge clearly inside. Then click the charge, type a new x and y (in cm) in its boxes under Charges to move it away from the center (still inside), and record the three shapes again. Predict flux before consulting a theoretical readout.

**Size.** Press Pause, click the charge and type 0 in its x and y boxes, and press Sphere. Read Numerical ∮E·dA over the 3D surface (in the Gauss's law fold) with the Radius R slider (under Gaussian surface) at 6.0 cm and again at 12.0 cm, and write both in your answer to Question 2. Set R back to 6.0 cm.

**Superposition.** Press the "Dipole inside" setup, click each charge and set it with the Selected charge q slider so the two are +2 nC and −1 nC, both inside the same surface. Record flux. Move only the negative charge outside (type its x and y) and repeat. Then set the charges to +1 nC and −1 nC and record with both inside and with both outside. Each reading stores every charge's position, so the table holds what you need to reconstruct them.

**Symmetry.** Press Symmetry above the picture, then Sphere and Ball under Charge distribution. Set Total charge Q and Sphere radius R, move the Gaussian radius r slider to several radii inside and outside, and press Record reading (under Readings in Symmetry) at each: it stores r, $$Q_{\rm enc}$$, $$Q_{\rm enc}/\varepsilon_0$$ and the field $$E$$ from the Result line of Gauss's law, step by step. Press Export to worksheet, then Clear. Then press Conductor, keep the same $$Q$$ and $$R$$, repeat at the same radii, and export again. Use the conductor's one sided surface limits rather than assigning one field value to the ideal charged surface (§6.4).

**Using the virtual apparatus.** Untick Show predicted flux $$Q_{\rm enc}/\varepsilon_0$$ (in Readings) while you measure. Start from one charge inside a surface, pause, and set the charge and its position; compare the sphere, the box and the cylinder. Start from the dipole for the charge combinations. Record every charge's position with each reading; the worksheet also gets the geometry and the numerical status of each row. Keep each charge at least 0.03 cm from the surface: this is a numerical exclusion zone, not physics. Flag any row marked **Quadrature tolerance not met** rather than treating it as a reliable measurement. For the last part, switch modes to Symmetry with a sphere, first a uniformly charged ball (Ball) and then a conductor (Conductor). Press Export to worksheet, then Clear, at the end of each investigation so each gets its own table copy.

## Data

| Geometry/distribution | Charge positions or $$r$$ (m) | $$Q_{\rm enc}$$ (C) | Numerical flux (N·m²/C) | Predicted flux (N·m²/C) | $$E$$ (N/C), if used | Numerical status/evaluations |
|---|---|---|---|---|---|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |

Record all shape dimensions and $$Q$$, $$R$$ above the relevant table. Keep separate copies for each investigation.

## Analysis

1. Calculate $$Q_{\rm enc}/\epsilon_0$$ independently for every flux row. Compare shapes and charge positions.
2. For the rows whose predicted flux is zero (no net charge inside), a percent difference has no meaning. Instead divide the numerical flux by $$\lvert q \rvert/\epsilon_0$$, with $$q$$ the size of one charge in that row (1 nC gives 112.94 N·m²/C), and report that fraction. Compare it with the relative differences (numerical minus predicted, over predicted) of the rows with charge inside.
3. Derive $$E(r)$$ inside/outside a uniform ball and a conductor using symmetry. Compare with the radial measurements and discuss continuity or a jump at $$R$$.

## Questions

1. Does zero net flux imply zero electric field on the surface?
2. What flux did you read at 6.0 and 12.0 cm, and was Before the lab 4 right? Explain it from how the field on the sphere and the sphere's area each change with its radius. Why can changing shape alter outward and inward contributions while leaving their sum unchanged?

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

Include coordinate and surface size resolution when deciding whether a charge is inside. Omit positions whose classification is uncertain. Numerical quadrature error is different from measurement rounding. Near a charge, the field changes rapidly and cancellation can be difficult; an integration warning is not a physical violation of Gauss's law. Only an exact point charge on the surface creates the mathematical singularity.

## With calculus

For courses that use calculus. This section is not counted in the 75 minutes; do it when your instructor assigns it.

1. In your Cylinder row with the charge at the center, each flat end of the cylinder is a disk of radius $$a = 5.0$$ cm a distance $$d = 8.0$$ cm from the charge. Split one end into rings of radius $$s$$ and width $$ds$$, and integrate the field's component along the outward normal over them to show that the flux through that end is $$\Phi_{\rm end}=\frac{q}{2\epsilon_0}\big(1-d/\sqrt{d^2+a^2}\,\big)$$. What fraction of your recorded flux leaves through the curved side?
2. Integrate $$E$$ inward from far away, $$V(r) = -\int_\infty^r E\,dr$$, to show that $$V = kQ/r$$ outside the uniform ball and $$V = kQ(3R^2 - r^2)/(2R^3)$$ inside it, so the center is at $$\tfrac32$$ times the surface potential. Then estimate $$V(r_1) - V(r_2) = \int_{r_1}^{r_2} E\,dr$$ between your first and last ball readings outside the sphere (for example 5.1 and 10 cm) with the trapezoid rule: for each pair of neighboring readings, multiply the average of their $$E$$ by the step in $$r$$, and add. Compare with $$kQ(1/r_1 - 1/r_2)$$. Why is the trapezoid estimate high?

## What to hand in

Prelab answers, configurations and CSV, calculated fluxes, radial field comparison, and answers to the questions (and to Uncertainty and With calculus, if assigned). Identify simulated data.

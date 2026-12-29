---
title: Superconductors in a Magnetic Field
level: Intro modern physics (condensed matter)
time: 15 to 25 minutes a view (three views)
---
The demo has three views of a superconductor in a magnetic field: below its critical temperature it pushes a weak field out, lets a stronger one in only as single threads of flux, and threads pinned in the metal can hold a magnet in place. **Field pushed out** (a type I sphere and the Meissner effect) comes first; **Field in threads** (vortices in a type II slab) and **Magnet held in place** (a levitating magnet over a type II puck) build on it. Each view can be taught on its own.

## What students should come away with

**Field pushed out**

- A superconductor is more than a perfect conductor. Zero resistance alone freezes the flux inside a metal; a superconductor pushes the field out, even a field that was there before it was cooled (the Meissner effect).
- Superconductivity survives only below a critical field, and the critical field falls to zero at T_c: B_c(T) = B_c(0)[1 − (T/T_c)²].
- Field that is pushed out crowds around the sample. Around a sphere the field at the equator is 1.5 times the applied field, so the field starts to get in at two thirds of B_c.

**Field in threads**

- In a type II superconductor a magnetic field gets in only as vortices: tiny whirlpools of supercurrent, each carrying exactly one flux quantum, Φ0 = h/2e = 2.0678 × 10⁻¹⁵ Wb. The 2e is the charge of a Cooper pair.
- Vortices repel each other. With nothing to hold them they settle into a triangular lattice (the Abrikosov lattice) whose spacing is fixed by one flux quantum per cell.
- Defects pin vortices. Then the field can only get in so far, and it slopes down from each face. By Ampère's law that slope is a current density, the critical current density jc. Pinned vortices also trap flux when the field is removed, which is what holds a levitating magnet in place.

**Magnet held in place**

- A superconducting puck floats a magnet because currents in the puck keep the magnet's flux from changing inside it. Bring the magnet closer and the currents grow, so the push grows.
- A real (type II) superconductor can only carry so much current per area, the critical current density jc. Where it reaches jc, flux moves into the puck and energy is lost; that is what damps a bouncing magnet.
- Cool the puck with the magnet already near it and the flux is pinned where it is: the magnet is held at that spot from above or below, and can hang under the puck.

## Before class

Students should know Faraday's and Lenz's laws, magnetic flux and Ampère's law. Pick a view with the View switch at the top of the sidebar.

**Field pushed out** shows a sphere 10.00 mm across in a cryostat inside a solenoid, with the field lines drawn exactly at equal steps of flux. Choose lead, tin, indium, mercury, aluminum, gallium, zinc or a mystery metal (Table 9.5 values), the temperature (0.30 to 10.00 K) and the applied field (0 to 100 mT). A magnetometer reads the sphere's moment and a Hall probe the field at its equator. A "perfect conductor" option shows what zero resistance alone would do. The graph shows the applied field against temperature with the critical field curve, or the moment against the field.

**Field in threads** shows a slab of YBCO 2.8 µm thick seen along the field (the field points out of the screen), with the applied field shown outside both faces. Each white dot is a vortex. The faint rings are defects (pins). The graph shows the field inside across the slab (vortices per area times Φ0) or the average field inside against the applied field. The applied field changes steadily toward the value set on the slider.

**Magnet held in place** shows a NdFeB magnet 10 mm across and 5 mm long (Br = 1.30 T, 2.95 g, weight 28.9 mN) on the axis of a YBCO puck 30 mm across and 10 mm thick in liquid nitrogen. The flat view is a cross section through the axis: each square in the puck is a ring of current, shaded by its current and outlined when it carries jc. The graph is the force on the magnet against the gap. A hand holds the magnet; Let go releases it. The Temperature button warms the puck or pours in nitrogen. The magnet's and the puck's sizes are in folds under the shelf.

## Running it in class

**Field pushed out**

1. **Lead above T_c.** At 9 K in 20 mT the field lines go straight through. Ask Q1, then cool to 4.20 K: the lines bend around the sphere, the moment is −12.500 mA·m² and the equator field is 30.00 mT.
2. **Perfect conductor.** Same steps: nothing happens at 7.2 K. Then lower the field to zero (Q2): the perfect conductor keeps 20 mT inside and becomes a magnet (+12.500 mA·m²), while the superconductor is left with nothing.
3. **Raising the field.** Lead at 4.20 K, raise the field from zero (Q3). The moment grows as −0.625 mA·m² per mT up to 35.19 mT, then shrinks to zero at the critical field, 52.78 mT. In between the equator field sits at 52.78 mT.
4. **Critical field of tin.** At 2.00 K tin's critical field is 21.94 mT. Repeat at a few temperatures and plot B_c against T² (Q4).
5. **Mystery metal.** Students map its critical field, fit B_c against T² and identify it from Table 9.5 (Q5).

**Field in threads**

1. **No defects: a perfect lattice.** Ask Q6, then watch the vortices come in from both faces and spread out evenly. Count the neighbors of a vortex: six.
2. **Raise the field: vortices pile up at the faces.** With defects the field falls off from each face in straight slopes; the middle stays nearly empty at 90 mT. Read the current density from the slopes (about 6 × 10¹⁰ A/m²) and ask Q8. Then raise the Pin strength slider: steeper slopes, a larger current density, and the field gets less far in.
3. **Lower the field: flux stays trapped.** Vortices leave only near the faces (Q9).
4. **Cooled in the field, then the field removed.** The trapped field is highest in the middle: the roof shape of the Bean model.
5. **Up and down: a loop.** Switch the graph to field inside against applied (Q10).

**Magnet held in place**

1. **Cooled first, then drop the magnet.** Ask Q11, then let go from a 30 mm gap. The magnet falls, is caught, and bounces between about 11 and 30 mm around a balance point near 17 mm; no ring reaches jc, so nothing is lost and it keeps bouncing (there is no air drag in the model).
2. **Push it down hard, then let go** (a puck with jc ten times smaller). Pushed to 3 mm, flux is forced deep into the puck; let go and the magnet springs up, the force on the way up is smaller than on the way down, the force curve goes round a loop, and the magnet settles (Q12).
3. **Cooled with the magnet in place.** The puck was cooled with the magnet 5 mm above it. Now there is no force at 5 mm; raise it and it is pulled back, lower it and it is pushed back (Q13). Let go: it sags by about 0.2 mm.
4. **Hanging underneath.** The same pinning holds the magnet 5 mm under the puck against gravity (Q14).
5. **Floating, then warm the puck.** Above the critical temperature the currents die out and the magnet drops (Q15).

## Questions

**Q1.** What will happen to the field lines when lead is cooled from 9 K to 4.2 K in a field of 20 mT? Would a perfect conductor do the same?

**Q2.** After cooling in 20 mT, the applied field is switched off. What field is left inside a perfect conductor, and inside a superconductor?

**Q3.** For lead at 4.20 K, predict the applied field at which the field first gets into the sphere, and the field at which the sphere is entirely normal.

**Q4.** Tin has T_c = 3.7 K and B_c(0) = 31 mT. What is its critical field at 2.00 K, and what are the slope and intercept of B_c against T²?

**Q5.** A mystery sphere loses its superconductivity at 4.67 mT at 0.30 K and at 1.87 mT at 0.70 K. Find T_c and B_c(0). Which metal is it?

**Q6.** How far apart will the vortices be in an applied field of 80 mT, if each triangle of the lattice holds one half flux quantum (each cell, one)?

**Q7.** How many vortices pass through one square micrometer of the slab when the field inside is 90 mT?

**Q8.** At 90 mT the field falls from 90 mT at a face to almost zero 1.4 µm in. Use Ampère's law to estimate the current density flowing near the face.

**Q9.** After the field is raised to 90 mT and lowered back to zero, vortices are still inside. Why don't they all leave, and where is the trapped field largest?

**Q10.** In the loop, the field inside on the way down is larger than on the way up at the same applied field. What does the area between the two paths mean?

**Q11.** The puck is cooled with no magnet near it, then the magnet is let go 30 mm above it. Will it land on the puck, float, or bounce? Why does the puck push on it at all?

**Q12.** Why does the magnet keep bouncing after a gentle drop but settle after a hard push? Where does the energy go?

**Q13.** After cooling with the magnet 5 mm above the puck, raising it 1 mm takes a pull of 181 mN. About how far does the magnet sag when it is let go?

**Q14.** How can a superconductor, which pushes field out, hold a magnet hanging underneath it?

**Q15.** Treat the puck as a perfect mirror: a magnet with moment m at height h above a large ideal superconductor feels F = 3μ0m²/(32πh⁴). With m = BrV/μ0, at what height h would it float? Compare with the demo and say why they differ.

## Common misconceptions

- **"A superconductor is just a very good conductor."** A perfect conductor would trap flux, not expel it. The Meissner effect is a separate property, and it makes the superconducting state a true thermodynamic phase.
- **"The field is zero everywhere near a superconductor."** It is zero inside; outside it is pushed aside and is stronger at the sides (1.5 times at a sphere's equator).
- **"A superconductor keeps out all field."** Only below a small field (the lower critical field). Above it, a type II superconductor lets field in as vortices and stays superconducting between them, up to fields of many tesla. Type I metals fail in fields of a few to 80 mT, so strong magnets need type II materials.
- **"Above T_c a superconductor's resistance jumps."** It returns to its ordinary normal value; nothing jumps above it.
- **"Field inside a superconductor can take any value at a point."** The flux comes in whole quanta, h/2e each; what varies is how closely the vortices are packed.
- **"Pinning is a flaw."** Without it, vortices move whenever current flows, and moving vortices dissipate energy. Pinning is what lets a type II wire carry large currents with no loss.
- **"It floats because superconductors repel magnets (the Meissner effect)."** In a type II puck in a strong field, flux gets in; the force comes from currents that stop the flux in the puck from changing. Pinned flux can also pull.
- **"Superconductors have no losses."** A steady current has no resistance, but flux moving through a puck at jc dissipates energy.
- **"The magnet floats at the height where the field is weakest."** It floats where the push of the induced currents equals its weight; field cooled, it stays wherever it was cooled.

## Physics behind the demo

**Field pushed out**

- The sphere is uniformly magnetized, so inside the field is uniform, B_in = B + (2/3)μ0M, and outside it is the applied field plus a point dipole m = (4π/3)R³M at the center; field lines are contours of the Stokes stream function and are exact for this model.
- Meissner state (B ≤ 2B_c/3): B_in = 0, μ0M = −1.5B, m = −2πR³B/μ0. Intermediate state (2B_c/3 < B < B_c): the equator field stays at B_c, B_in = 3B − 2B_c on average (really normal and superconducting layers). Normal for B ≥ B_c.
- Tc and B_c(0) are the textbook's Table 9.5 values (two or three figures), with Equation 9.39 for B_c(T). The state is taken in equilibrium, so the order of cooling and raising the field does not matter (no hysteresis or supercooling). A normal metal's own weak magnetism is left out.
- The perfect conductor keeps B_in fixed at the applied field it had when cooled through T_c.

**Field in threads**

- London model: each vortex's field is (Φ0/2πλ²)K0(r/λ), and two vortices repel with force per length f0·K1(r/λ), f0 = Φ0²/(2πμ0λ³). The penetration depth λ = 141.5 nm is YBCO's in plane value at low temperature (Harshman et al., Phys. Rev. B 39, 851, 1989). The cores (a few nanometers) are much smaller than λ.
- Vortices move against a drag proportional to speed (no inertia), so time is shown only as a rate. Forces are cut off smoothly at 5λ.
- The applied field enters and leaves at the faces so that the field just inside each face equals the applied field (the Bean model's boundary condition); a vortex that a pin holds stays. Left out: the lower critical field, the surface barrier, demagnetizing effects, thermal activation (flux creep) and temperature.
- Pins are random wells 0.2λ across with a set largest pull. Their strength and density are model choices, not measured values for YBCO.

**Magnet held in place**

- The puck is 15 rings across and enough rings through its thickness that each cell is about square. Every ring's flux (its own current, the other rings, the magnet) stays at the value it had when the puck was cooled, unless the ring would need more than jc times its cross section: then it carries jc and the extra flux moves through it (the Bean critical state model, Bean 1964), and the loss is the current times the flux that crossed it. The model averages over the pinned vortices of the second view.
- Mutual inductances are Maxwell's formula for coaxial circles (complete elliptic integrals); a ring's own inductance is that of two circles a geometric mean distance apart. The magnet is a uniformly magnetized cylinder, the same as a sheet of current Br/μ0 per meter around its side. The force is the sum over rings of the current times the rate of change of the magnet's flux through it.
- The ring model's error is first order in the cell size: against the exact mirror image for a large ideal puck it is 10 % low with 80 rings across and 18 % low with 40, so doubling the rings halves the error. The default puck changes by under 5 % with twice as many rings each way.
- Approximations, stated on the page: the magnet stays on the axis and upright; jc does not depend on the field; no flux creep, grain structure or lower critical field; no air drag; cooling and warming are instant.

## Going further

- Pair with **Resistivity of a Wire** (Cold stage: the resistance drops to zero at T_c) and **Magnetism in Matter** (a superconductor is a perfect diamagnet, χ = −1).
- Homework: the largest current a lead wire of radius 0.50 mm can carry at 4.20 K (the surface field reaches B_c at 132 A).
- Why is the flux quantum h/2e and not h/e? (The current is carried by pairs of electrons.)
- Why do the pinned magnet's sideways movements also come back? (The demo keeps the magnet on the axis, so it does not show this.)

---
title: Bose–Einstein Condensation
level: Intro modern physics or thermodynamics
time: 15 to 25 minutes a view (two views)
---
The demo has two views. **A gas cools into one wave** (an ideal Bose gas in a box or a trap: the packets grow, overlap and pile into one ground state) comes first and is the worksheet's view. **The condensate as a wave** (the Gross–Pitaevskii equation: two condensates interfere, vortices, breathing and sloshing) builds on it. Each can be taught on its own; choose one with the View switch at the top of the sidebar.

## What students should come away with

**A gas cools into one wave**

- A particle at temperature T has a thermal de Broglie wavelength λ_T = h/√(2πmkT), and that is the size of the wave packet it can be squeezed into without violating the uncertainty principle. Cold means long wavelength: λ_T grows as 1/√T.
- A gas is classical while λ_T is much smaller than the spacing between atoms. Once Nλ_T²/L² (in two dimensions) is about 1, the packets overlap and quantum statistics take over.
- Bosons can share a state. Below the overlap temperature a growing share of the atoms drops into the single lowest level, and that share is one wavefunction with one phase: a Bose–Einstein condensate. The condensate has almost no spread in velocity, which is how the first one was seen in 1995.

**The condensate as a wave**

- A Bose–Einstein condensate is one wavefunction shared by all its atoms, so two condensates interfere like two coherent light beams. The stripes are a few micrometers apart because rubidium atoms that have fallen for a few hundredths of a second have de Broglie wavelengths that long.
- A condensate cannot rotate like a bucket of water. Its velocity is set by the slope of the phase, v = (ħ/m)∇φ, so the flow has no curl wherever there are atoms. It turns by threading in vortices: holes around which the phase winds once, each carrying circulation h/m. Stirred fast enough, it fills with a lattice of them, one per area πħ/(mΩ).
- In a harmonic trap some motions do not care about the interactions at all: the center of mass sloshes at the trap frequency ω (Kohn's theorem), and in a flat trap the cloud breathes at exactly 2ω.

## Before class

**A gas cools into one wave.** Students should know the de Broglie wavelength, the particle in a box levels E = (h²/8mL²)(nx² + ny²), and the idea of a Maxwell–Boltzmann speed distribution. This view is an ideal (noninteracting) gas of N atoms in a square box in two dimensions, with the exact Bose–Einstein occupation of every level (the chemical potential is solved so the occupations add up to N). The **Atoms in the box** view draws each excited atom as a packet the size of its thermal spread, moving at the speed of its level, with the condensate drawn as the exact ground state wavefunction; an energy ladder on the left shows which level each atom is in, and a thermometer on the right the temperature (1 nK to 1 µK, logarithmic). **Velocities** draws how many atoms move at each velocity, the picture a time of flight image gives. **Condensate fraction** graphs the ground state share against temperature. Play runs time 10,000 times slower than the atoms and, with Cool down pressed, lowers the temperature a factor of ten every 8 seconds.

**The condensate as a wave.** Students should have seen the first view (or the condensate as one shared wavefunction), the de Broglie wavelength, and two slit interference. This view solves the Gross–Pitaevskii equation, the Schrödinger equation for one wavefunction ψ shared by N atoms plus a term g|ψ|² for their repulsion, for rubidium 87 in a flat trap (20 Hz in the plane, 1 kHz across it). **3D** draws the square root of the density as a surface; **Flat** is the view from above, like an absorption image. **Color** shows the density or the phase of ψ (a hue wheel: a vortex is a point where every color meets). Rings mark the vortices, orange for counterclockwise and teal for clockwise. **Graph against time** follows the quantity that matters in each setup. The readouts give the fringe spacing, the periods and the vortex count as measured from the wavefunction.

## Running it in class

**A gas cools into one wave**

1. **Cool a hot gas to a condensate.** Ask Q1 and Q2 first. Press Play. At 1 µK the 100 rubidium atoms are dots (packets 0.19 µm across, spacing 1 µm) spread over thousands of levels. Near 35 nK the packets are as big as the spacing and touch; below about 20 nK the ladder empties into its bottom rung, and at 1 nK about 98 of the 100 atoms are in the ground state, one broad bump filling the box.
2. **Where the packets touch.** Hold the gas at 35 nK. Only 2 of 100 atoms are condensed: in a finite box the pile up is gradual (Q3). Drag the temperature slider down slowly and watch the readout.
3. **Almost all condensed, with phase as color.** One color across the whole condensate; the few excited packets carry their own colors and stripes. Switch the color to Density and back.
4. **A lighter atom: sodium.** Ask Q4. The ladder empties at about 130 nK instead of 35 nK.
5. **Few atoms, big box.** A dilute gas must be colder: 20 atoms in a 20 µm box touch at 1.8 nK.
6. **The velocity picture of 1995.** Ask Q5. Press Play and watch the spike grow out of the thermal hill as the gas cools, then switch to Flat for the image a camera gives.
7. **Condensate fraction.** The curve for this box, with the overlap temperature marked. Change N and L and see the curve slide.
8. **In a harmonic trap, like the real experiments.** Switch the container to Harmonic trap (or pick the setup). Ask Q7. The cloud shrinks as it cools and a small dense bump, the trap's ground state, appears in the middle: in a trap the condensate is smaller than the thermal cloud, which is how it was first seen. **The 1995 picture, from a trap** shows the same in velocity.

**The condensate as a wave**

1. **Two condensates interfere.** Ask Q8 first. Press Play: the trap and the barrier switch off and the two clouds fly apart and overlap in stripes. Pause near 24 ms and compare the measured spacing with ht/(md) in the readouts. Then turn off **Atoms repel each other** and run it again (Q9).
2. **Two condensates collide in the trap.** The halves slide into the middle and run through each other. The stripes are finest where they meet fastest. The dark grooves left behind break up into vortex pairs.
3. **One vortex goes around.** Switch the color to Phase: every color meets at the hole. Ask Q10. Press Play and watch the vortex circle the center; the graph shows its angle, and the readout the time for one lap.
4. **A vortex and an antivortex.** The pair travels in a straight line, each carried by the other's flow. Ask students to predict which way it goes from the two directions of rotation.
5. **Stir it: a vortex lattice forms.** Ask Q11. Press Play (4× helps). The cloud stretches, its edge ripples, vortices enter from outside and settle into a triangular lattice, all turning the same way. The angular momentum per atom on the graph steps up as each one enters.
6. **Tighten the trap** and **Shift the trap.** Ask Q12 before Play. Turn on Blind in the Lab to hide the measured periods while students predict.

## Questions

**Q1.** Rubidium 87 has a mass of 86.909 u. Find its thermal de Broglie wavelength at 1.00 µK, and at 35 nK. By what factor does it grow?

**Q2.** 100 atoms sit in a square box 10.0 µm on a side. What is the mean spacing between neighbors, L/√N? At what temperature does the thermal wavelength of rubidium 87 equal that spacing?

**Q3.** The demo shows only 2 of the 100 atoms in the ground state at 35 nK, where the packets just touch, but 37 at 10 nK and 98 at 1 nK. In this box the lowest level is at E₀/k = 0.55 nK and the next at 1.38 nK. Why is the pile up gradual rather than a sharp transition at one temperature?

**Q4.** Sodium 23 is 3.78 times lighter than rubidium 87. For the same 100 atoms in the same box, at what temperature do sodium's packets touch? Check it against the thermometer mark in the sodium setup.

**Q5.** In the velocity view at 170 nK (the temperature where the 1995 JILA condensate appeared), how fast do the thermal rubidium atoms move, √(2kT/m)? The ground state of a 10 µm box has a velocity spread of about h/(2mL) along each axis. Find it, and explain why the condensate shows up as a sharp spike.

**Q6.** For a uniform three dimensional ideal Bose gas the condensation temperature is kT_c = (2πħ²/m)(n/2.612)^(2/3). Liquid helium 4 has a density of 0.1451 g/cm³. Find T_c and compare it with the measured lambda point, 2.17 K. Why is the agreement only rough?

**Q7.** In a round two dimensional harmonic trap the levels are evenly spaced, ħω apart, and for many atoms the gas condenses below kT_c = ħω√(6N)/π, with a share 1 − (T/T_c)² in the ground state. Find T_c for 100 rubidium atoms in a 50 Hz trap. At 10 nK, what share does the formula predict, and what does the demo's exact count give?

**Q8.** In the Two condensates interfere setup of The condensate as a wave the clouds start d = 14.8 µm apart. Two waves from sources d apart, observed after a time of flight t, make stripes ht/(md) apart. Find the spacing for rubidium 87 (86.909 u) after 23.9 ms, and compare with what the demo measures.

**Q9.** With the repulsion turned off, the demo measures stripes much closer to ht/(md) (d is 13.2 µm then). Why does the repulsion between the atoms make the stripes wider?

**Q10.** The fluid circles a vortex at speed v = ħ/(mr). Find the speed 1.0 µm from the core of a rubidium vortex, and the circulation ∮v·dl around any loop that encloses the core. Why does the speed not depend on how fast anything was stirred?

**Q11.** Feynman's rule says a stirred superfluid holds one vortex per area πħ/(mΩ), so that on average it turns like a solid body. Find that area for rubidium stirred at Ω = 0.75 × (2π × 20 Hz). The stirred cloud is about 26 µm across. How many vortices does the rule predict, and how many does the demo show?

**Q12.** The trap frequency is 20 Hz. Predict the sloshing period of a displaced cloud and the breathing period after the trap is tightened. Then measure both. Why does the sloshing period not depend on the number of atoms or on their repulsion?

## Common misconceptions

- **"The atoms slow down and stop at the bottom of the box."** They drop into the lowest quantum state, whose wavefunction fills the whole box; the condensate is as spread out as the box allows, not a puddle in one corner.
- **"A condensate forms when the atoms get close together."** The density does not change as the gas cools here. What changes is the size of each atom's wave packet, which grows until the packets overlap.
- **"Any particle would do this."** Only bosons (integer total spin, an even number of neutrons plus protons plus electrons) can share a level. Fermions such as helium 3 or lithium 6 fill the levels one each, like the electrons in a metal.
- **"Each atom still has its own wavefunction inside the condensate."** The condensed atoms are described by one wavefunction with one phase, which is why two condensates interfere like two coherent light beams (The condensate as a wave view, Q8).
- **"Cooling is the whole story."** The gas must also stay a gas: at these densities it would rather be a solid, so real experiments use dilute vapors (far fewer atoms per volume than air) that take a long time to find their true state.
- **"The stripes come from atoms bumping into each other."** The stripes are interference of two waves, and they are there with the repulsion turned off too. Each atom is in both clouds at once; a single atom detected lands on a bright stripe.
- **"A stirred condensate rotates like a solid body."** It cannot: wherever there are atoms the flow has no curl. Between the vortices the fluid is irrotational; the rotation lives entirely in the cores.
- **"A vortex can carry any amount of circulation."** The phase must come back to itself around any loop, so the circulation is a whole number times h/m. Here every vortex carries one quantum.
- **"Atoms that repel each other must change every frequency."** The center of mass moves as if there were no interactions in a harmonic trap, because the internal forces cancel in pairs (Newton's third law). The breathing frequency of a flat cloud is also fixed, by a symmetry of the two dimensional equation.

## Physics behind the demo

**A gas cools into one wave**

- Levels E = (h²/8mL²)(nx² + ny²) with nx, ny ≥ 1; each holds ⟨n⟩ = 1/(e^((E − μ)/kT) − 1) atoms; μ is solved so that Σ⟨n⟩ = N, exactly over every level with nx² + ny² ≤ 200,000 and with Weyl's density of states beyond that (the correction is below one part in 10⁵).
- The condensate density is N₀(4/L²) sin²(πx/L) sin²(πy/L). Each excited atom is drawn as a minimum uncertainty packet whose momentum spread is the thermal √(mkT) per axis, so its position spread is σ = λ_T/(2√2π); it moves at ħπ√(nx² + ny²)/(mL) and bounces off the walls. The height of the surface is the square root of the density.
- The ladder samples the occupations once per atom with a fixed random number per atom, so the same atoms sink as the gas cools; the readouts are the averages.
- Velocity view: the condensate's exact momentum spread (the Fourier transform of the box ground state) plus the thermal atoms as the semiclassical Bose distribution 1/(e^(mv²/2kT + x) − 1), normalized to N − N₀.
- Left out: interactions between atoms (which widen a real condensate and shift the transition by a few percent), the third dimension (an infinite two dimensional ideal gas would not condense; a finite one crosses over gradually, as shown), and the shape of a real trap: the Harmonic trap container is round and two dimensional (levels ħω(nx + ny + 1), kT_c = ħω√(6N)/π for many atoms, Bagnato and Kleppner 1991), while real traps are three dimensional, where kT_c = 0.94 ħω N^(1/3).
- Constants: h, k and u from CODATA 2022; atomic masses from AME2020. The 1995 rubidium numbers (about 2000 atoms, 170 nK, 2.5 × 10¹² per cm³) are from Anderson et al., Science 269, 198 (1995).

**The condensate as a wave**

- The two dimensional Gross–Pitaevskii equation, iħ ∂ψ/∂t = [−(ħ²/2m)∇² + V + g₂|ψ|² − ΩL_z]ψ with ∫|ψ|² = N and g₂ = √(8π)ħ²a/(m a_z), a_z = √(ħ/mω_z) = 0.341 µm, a = 98.98 a₀ (van Kempen et al. 2002). Valid while μ < ħω_z, which holds in every setup.
- Split step Fourier on a 128 × 128 grid (256 × 256 for free flight), second order in the time step; the rotation term splits exactly between the x and y transforms. Energy is conserved to about one part in 10⁷ and the atom number exactly. Ground states come from imaginary time; vortex states hold the phase winding while they settle.
- Stir: an elliptical trap (ellipticity ε = 0.1) turning at 0.75ω, solved in the turning frame with damping γ = 0.1, (i − γ)ħ ∂ψ/∂t = Hψ, a standard stand in for the thermal cloud (Tsubota, Kasamatsu and Ueda 2002). Without damping the vortices still enter but never settle.
- Breathing at exactly 2ω for any coupling in two dimensions: Pitaevskii and Rosch, Phys. Rev. A 55, R853 (1997). Sloshing at ω: Kohn's theorem.
- Experiments: interference of two condensates, Andrews et al., Science 275, 637 (1997); vortex lattices, Madison et al. (2000) and Abo-Shaeer et al., Science 292, 476 (2001).
- Left out: temperature (no thermal cloud except through γ), the third dimension, and the gravity and imaging optics of a real time of flight.

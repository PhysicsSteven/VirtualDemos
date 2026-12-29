---
title: Charged Particles and the Bragg Peak
level: Medical Physics, charged particles in matter and proton therapy (upper level, calculus)
time: 15 to 50 minutes a half (two halves, seven views)
---
The demo has two halves, picked in the View list at the top of the sidebar. **Particles in matter** fires single protons, alpha particles or carbon ions into water and builds the Bragg peak from their tracks, then graphs the stopping power and the range. **The Bragg peak in therapy** takes the broad beam a clinic uses: one energy in water or tissue, a spread out peak over a target, protons against 6 MV photons, and why the dose peaks. (Until 2026-12-29 these were two demos, Charged Particles in Matter and The Bragg Peak.)

## What students should come away with

**Particles in matter**

- A charged particle loses energy mostly to electrons, at a rate set by its charge and speed and by the material's electrons per gram (Z/A) and mean excitation energy I: the Bethe formula. Below a few hundred MeV the 1/β² factor dominates, so the slower the particle, the faster it loses energy.
- The CSDA range is the integral R = ∫ dE/S. For protons in water over the therapy range it follows R = αE^p with p near 1.75.
- The Bragg peak comes from S rising as the protons slow. Range straggling (about 1.1 % of the range), the beam's energy spread and nuclear reactions give the real peak its finite height and width; the distal 80 % point sits at the CSDA range.
- A slab moves the peak by its water equivalent thickness less its own thickness; the water equivalent thickness is its thickness times its stopping power relative to water.

**The Bragg peak in therapy**

- The beam energy sets the depth: from about 4.1 cm at 70 MeV to 33 cm at 230 MeV in water, the energies of the IBA Proteus ONE. The peak widens with depth, since straggling grows with the range.
- The same beam stops sooner in bone and later in fat. Plans convert every tissue to water equivalent depth, and the conversion is why they add range margins.
- One peak is a few millimeters wide. A spread out Bragg peak covers a target with weighted energy layers, the deepest one weighted most. The price is an entrance dose that rises with the width of the target.
- Against a single 6 MV photon field, which peaks 1.5 cm deep and keeps going, a single proton field gives about half the dose in front of the target and almost none behind it.

## Before class

**Particles in matter** has three views. **Beam in water**: a side view of a water tank with or without a slab in front (bone, lung, adipose, muscle, PMMA, graphite, aluminum, copper or lead), particle tracks fired one at a time and drawn colored by energy, and under it the depth dose curve, the model's broad beam curve with the dose the drawn tracks have put down. A detector chamber reads the dose (% of the peak), mean energy, stopping power and fluence at its depth. **Stopping power** and **Range**: mass stopping power and CSDA range against energy on log scales for any particle and material, with the NIST PSTAR ranges of protons in water and a power law fitted to them; electrons can be added to the stopping power graph (collision stopping only). Particles: protons, alpha particles and carbon 12 ions, 1 to 250 MeV per nucleon (430 for carbon). Range straggling and nuclear reactions can be turned off, and the tracks stretched sideways ×5 to see the scattering. Blind hides the model's ranges, peak and widths.

**The Bragg peak in therapy** has four views. **One energy**: a single proton energy from 70 to 230 MeV in water, muscle, adipose tissue or compact bone, with or without an energy spread. **Spread out peak**: a target set by its two depths, energy layers 0.3 to 1.0 cm apart in range, and weights fitted for a flat dose or all equal; each weighted layer can be shown on the graph. **Protons and photons**: the same spread out peak and a measured 6 MV beam (10 × 10 cm², SSD 100 cm), both scaled to the same mean dose over the target, with the phantom showing either beam. **Why it peaks** follows one proton past the electrons it kicks. The phantom shows the dose as a clinical color wash. Beam on animates the particles: protons slow and stop, and photons keep going. A Bragg peak chamber on a scanning carriage reads the dose at its depth on the electrometer. Blind hides the ranges, widths and dose ratios.

## Running it in class

**Particles in matter**

1. **Proton 150 MeV.** Ask Q1. Fire a few dozen tracks, then a few hundred: the orange bars build the same Bragg curve as the model line (R80 at 15.76 cm, the PSTAR range 15.77 cm).
2. **No straggling.** Ask Q2. The peak grows to about 19 times the entrance dose and sits at the end of range, 15.74 cm.
3. **Proton 70 MeV** and **Proton 230 MeV.** The peak to entrance ratio falls from 6.5 to 3.8 and the distal edge widens.
4. **Bone in the way.** Ask Q3. The peak moves 1.45 cm toward the surface.
5. **Carbon 290 MeV/u.** Ask Q4.
6. **Stopping power curves**, then **Range against PSTAR.** Ask Q5. Add bone and lead to compare.

**The Bragg peak in therapy**

1. **150 MeV in water.** The broad beam of step 1 above: the peak is at 15.63 cm, R80 at 15.77 cm, and the peak is 5.1 times the entrance dose. **70 MeV, lowest**, then **230 MeV, highest**: the 80 % to 20 % falloff widens from 0.6 mm to 4.5 mm.
2. **150 MeV in bone**, then **in fat.** Ask Q6. R80 is 9.17 cm in bone, 15.33 cm in muscle and 16.67 cm in fat.
3. **Spread out peak, 10 to 15 cm.** Ask Q7. It takes 18 layers, 146.7 down to 116.2 MeV. The deepest carries 28.5 % of the weight, and the entrance dose is 61.1 % of the target dose.
4. **Equal weights**, then **Layers too far apart.** The dose tilts toward the front, then ripples between 80 % and 137 %.
5. **Protons against photons.** Ask Q8. Before the target the mean dose is 70.3 % for protons against 144.6 % for photons. In the 5 cm past it, it's 5 % against 75 %.

## Questions

**Particles in matter**

**Q1.** Why does the dose rise slowly at first and then peak sharply just before the protons stop?

**Q2.** With straggling and nuclear reactions off, why does the peak become so tall and narrow? What sets the height of a real peak?

**Q3.** Two centimeters of compact bone stop protons 1.72 times as fast as water. How far does the peak move, and which way?

**Q4.** Carbon ions of 290 MeV per nucleon reach about the same depth as 150 MeV protons. Why is their peak so much sharper?

**Q5.** Per gram, lead stops protons only half as well as water. Why, when lead is so much denser?

**The Bragg peak in therapy**

**Q6.** The same 150 MeV beam stops 6.6 cm sooner in bone than in water. What does a planning system need to know about the tissue in front of a tumor?

**Q7.** Why does the deepest energy layer need the largest weight?

**Q8.** Both beams give the target the same dose. Where does each give its highest dose, and which gives more outside the target?

## Common misconceptions

- **"The dose is largest where the beam enters, as for X rays."** A proton beam's dose rises with depth, because each proton loses energy faster as it slows; most of it is put down near the end of range.
- **"Protons put their dose only in the peak."** The plateau in front of the peak gets 16 to 26 % of the peak dose for one energy. A spread out peak's entrance dose is 40 to 80 % of the target dose, depending on its width.
- **"All protons of one energy stop at exactly the same depth."** Energy loss is random; protons of one energy stop over a spread of about 1 % of the range, so deep peaks are wider and their distal edges less steep.
- **"A higher energy means a stronger beam."** The energy sets the depth; the number of protons (the monitor units) sets the dose.
- **"Denser always means better at stopping."** Per gram, materials with fewer electrons per nucleon and more tightly bound electrons (high Z) stop protons less well; per centimeter, density usually wins.

## Physics behind the demo

- Electronic stopping: the Bethe formula with the full maximum energy transfer, S/ρ = K z²(Z/A)(1/β²)[½ ln(2mₑc²β²γ²W_max/I²) − β²], K = 0.307075 MeV cm²/mol, with no shell, Barkas, Bloch or density corrections, and the NIST PSTAR material data (density, I, composition; Z/A from the composition by weight). For protons in water (I = 75.0 eV) the CSDA ranges are within 0.2 mm of PSTAR from 10 to 250 MeV (curriculum/validation/test_vdstop.cjs). It is used down to 1 MeV per nucleon; a proton's last 1 MeV in water takes less than 0.04 mm. The core is shared with the other Medical Physics demos in demos/lib/vdstop.js.
- Range straggling: Bohr's energy straggling with the relativistic factor (1 − β²/2)/(1 − β²), integrated as σ_R² = ∫ (dσ_E²/dx)/S³ dE; it comes out about 7 % larger than Bortfeld's fit σ = 0.012 R^0.935 cm.
- Broad beam curve (both halves): the end points spread as a Gaussian of the straggling and the beam's energy spread; the dose is ∫ p(w + r) S(r) dr over the residual range r. Nuclear reactions (protons only): the primaries fall by 0.012 per cm of water and 60 % of the energy they carried is put down locally (Bortfeld 1997, Med. Phys. 24, 2024). Ions: nuclear reactions and fragments are left out, so the carbon fragment tail is missing.
- Slabs, and a whole tissue medium: turned into water equivalent depth with their stopping power ratio to water at the energy there; the dose in the slab is scaled to that material. R80 in each tissue is within 0.2 mm of its CSDA range.
- Tracks: Monte Carlo steps of up to 0.5 mm with Gaussian energy loss straggling, Highland multiple scattering (good to about 11 %, PDG), and nuclear removal; a dot marks a proton lost to a nuclear reaction, whose local share of energy goes into the bin where it was lost (hence the spikes in the orange bars with few tracks).
- Electrons (Stopping power view): collision stopping from the ICRU 37 formula, with Sternheimer's density effect for water only; radiative losses are left out.
- Machine: the IBA Proteus ONE at Willis-Knighton, which has an S2C2 superconducting synchrocyclotron that extracts 230 MeV, 70 to 226.7 MeV at the patient, a variable degrader of beryllium, graphite and aluminum, and a 4.1 cm water equivalent range shifter (Pidikiti et al., J. Appl. Clin. Med. Phys. 19(1), 94, 2018).
- Spread out peak: layers evenly spaced in range from one range straggling width past the target's end, energies from the CSDA range. Weights come from non negative least squares over the target (Lee and Seung's multiplicative update, 3000 passes), scaled to a mean of 100 % over the target.
- Photons: a four parameter curve (buildup, attenuation, a slow scatter term, inverse square from SSD 100 cm) fitted through the measured VitalBeam points of Chowdhury et al., Int. J. Radiol. Radiat. Ther. 11(4), 100 (2024). The points are surface 50.7 %, d_max 1.5 cm, d80 6.6 cm, D10 66.8 % and d50 15.2 cm, and the curve passes within 0.05 % of each. Past 15.2 cm it is extrapolated (37.7 % at 20 cm), so the photon dose behind deep targets is uncertain by a few percent.
- Dose wash: the central axis curve with field edges. The edges use the Fermi–Eyges lateral spread for protons and a fixed 3 mm blur for a diverging photon field (a picture). The moving particles are a picture too, with end depths drawn from the model's distribution. Dose is physical dose; clinical proton doses use an RBE of 1.1.

## Going further

- Pair with **Rutherford Scattering** for the single Coulomb collision that multiple scattering adds up, and with **Proton Therapy QA** for how a clinic checks the range and output of these layers every day.
- Compare graphite, beryllium and aluminum at 230 MeV: why therapy degraders are made of low Z material.
- Ask for a target from 1 to 3 cm deep. The spread out peak stops at the 70 MeV range, which leads to range shifters.

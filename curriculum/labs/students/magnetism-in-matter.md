# Magnetism in Matter
Student laboratory · Physics II

Textbook: OpenStax *University Physics*, Vol. 2, §12.7. Access for free at https://openstax.org/details/books/university-physics-volume-2.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/magnetism-in-matter.html)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Aluminum core"; "Bismuth core"; "Liquid oxygen"; "Floating water"; "Iron, Example 12.10"; "Iron hysteresis loop".

**Using the demo.** A long solenoid with a core of one material. The Core material list has the materials of OpenStax Table 12.2 and a model iron. The Coil section sets the current (−1 to +1 A, in steps of 5 mA) and the turns per centimeter, and has Sweep the current (between +1 and −1 A, over and over), Demagnetize (iron only) and Clear the trace. The plot shows $$B$$ against $$B_0$$. Readouts give $$B_0$$, $$B$$ and $$B - B_0$$, the susceptibility of a linear material, and for iron the magnetization, the field left when the current last crossed zero, and the reverse current that last brought $$B$$ to zero. Blind hides $$B$$, $$B - B_0$$ and the plot.

**What the demo models.** The solenoid is long, so $$B_0 = \mu_0 nI$$ inside it, and a linear core gives $$B = (1 + \chi)B_0$$ with $$\chi$$ from OpenStax Table 12.2. Iron is not linear: it follows the Jiles and Atherton model of hysteresis with the saturation magnetization of iron, $$1.707\times10^6$$ A/m, and four values chosen so its first magnetization curve passes near OpenStax Figure 12.25 (1.41 T at the 0.20 A of Example 12.10, where the book reads 1.4 T). It is a model of a soft iron, not measured data. Simulated data.

</details>

## Goal

Measure the magnetic susceptibility of paramagnetic and diamagnetic materials, and follow the magnetization curve and hysteresis loop of iron.

## Background

A long solenoid with $$n$$ turns per meter and current $$I$$ has the field $$B_0 = \mu_0 nI$$ inside it. Filling it with a material changes the field to

$$B = (1 + \chi)B_0 = \mu B_0/\mu_0,$$

where $$\chi$$ is the material's magnetic susceptibility. In a paramagnet, atomic magnetic moments line up a little with the field and $$\chi$$ is small and positive (about $$10^{-5}$$ to $$10^{-3}$$). In a diamagnet, the field induces moments that oppose it and $$\chi$$ is small and negative (about $$-10^{-5}$$). The change $$B - B_0 = \chi B_0$$ is tiny for both. A ferromagnet such as iron has domains that line up with the field, and $$B$$ can be thousands of times $$B_0$$; but it is not proportional to $$B_0$$, it saturates, and it depends on the history. When the current is brought back to zero, iron keeps a field (the remanence), and a reverse current is needed to bring $$B$$ to zero (the coercive field).

## Before the lab

1. Find $$B_0$$ for 20 turns per centimeter and 1.00 A.
2. Aluminum has $$\chi = 2.2\times10^{-5}$$ and bismuth $$\chi = -1.7\times10^{-5}$$. Find $$B - B_0$$ for each in that solenoid.
3. OpenStax Example 12.10: with 20 turns per centimeter and 0.20 A, an iron core gives about 1.4 T. Find $$B_0$$ and the effective $$B/B_0 - 1$$.
4. Why can a single number $$\chi$$ not describe iron?
5. Without looking them up: the solenoid of Before the lab 1 is filled first with a copper core and then with water. Does each make the field inside much stronger (as iron does), slightly stronger, slightly weaker or leave it exactly the same? Give a reason for each.

## Safety

Real solenoids carrying a few amperes get warm; let them cool before handling. Liquid oxygen supports violent burning and causes frostbite: it is handled only by trained staff.

## Procedure

**Part 1: linear materials.** Choose the setup "Aluminum core" and check that the Coil section shows Turns per centimeter 20 and Current I 1.00 A. Press each button under Core material in turn (Empty, Aluminum, Tungsten, Liquid oxygen, 90 K, Copper, Water, Bismuth) and press Record reading for each. Export to worksheet, then Clear.

**Part 2: field against current.** With Bismuth as the core, set the Current I slider to −1.00, −0.50, 0, +0.50 and +1.00 A and record at each (the arrow keys move it 5 mA). Export to worksheet, then Clear.

**Part 3: iron's first magnetization curve.** Start from unmagnetized iron: press Iron (model) under Core material, press Demagnetize, and wait until the current has settled at zero (the iron preset alone leaves the iron magnetized at 0.20 A). Raise the current in steps, never going back down, and press Record reading at 0, 0.02, 0.05, 0.10, 0.20, 0.40, 0.70 and 1.00 A. Export to worksheet, then Clear.

**Part 4: the hysteresis loop.** From 1.00 A, bring the current down to 0 and press Record reading. Then make it negative with the left arrow key (5 mA a press) until the With the core, B readout reaches zero and record; the Reverse current that last brought B to 0 readout gives that current too. Go on to −1.00 A, then back up to 0 and record again. Export to worksheet.

**Using the virtual apparatus.** Iron remembers its history: only raise the current in Part 3, and only lower it in the first half of Part 4. Send each part to the worksheet before clearing, so each part gets its own copy of the Data table.

## Data

| Trial | Core | Turns per cm | Current $$I$$ (A) | $$B_0$$ (T) | $$B$$ (T) | $$B - B_0$$ (T) | Notes |
|---|---|---|---|---|---|---|---|
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |

## Analysis

1. For Part 1, find $$\chi = (B - B_0)/B_0$$ for each material and compare it with OpenStax Table 12.2. Sort them into paramagnets and diamagnets. Why does liquid oxygen have a much larger $$\chi$$ than aluminum?
2. For Part 2, graph the $$B - B_0$$ column against $$I$$. From the slope, find $$\chi$$ for bismuth, using $$\mu_0 n$$.
3. For Part 3, graph $$B$$ (vertical) against $$B_0$$ (horizontal). Find $$B/B_0 - 1$$ at 0.20 A and compare it with Example 12.10. How does $$B/B_0$$ change as the current rises, and why does the curve level off?
4. For Part 4, give the remanence ($$B$$ at 0 A on the way down) and the current that brings $$B$$ to zero, and the coercive field $$H_c = nI$$ in A/m. Is the model's iron a soft or a hard magnetic material?

## Questions

1. A frog can be floated in a very strong magnetic field. Why does this need a field that changes strongly with height, and not just a strong field?
2. In Part 1, which way did copper and water change the field, and by how much? Set that against your answer to Before the lab 5, then explain what the atoms or molecules of each do in the field to give that sign and that size of change. Why is every material diamagnetic, even those that end up paramagnetic overall?

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

The model has no noise. For paramagnets and diamagnets $$B - B_0$$ is about a hundred thousandth of $$B$$, so $$B$$ must be known to many figures to see it; a reading records $$B$$ to nine figures for that reason. A real measurement of $$\chi$$ uses the force on a sample in a varying field (a Gouy balance) instead. The iron is a model fitted to two points of a textbook figure; real irons vary greatly with purity and heat treatment.

## What to hand in

Prelab answers, a Data table copy for each part, the graphs, your values of $$\chi$$, the remanence and coercive field, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data.

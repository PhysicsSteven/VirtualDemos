# Chain Reactions and the Critical Size
Student laboratory · Modern Physics

Textbook: OpenStax *University Physics*, Vol. 3, §10.5. Access for free at https://openstax.org/details/books/university-physics-volume-3.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/nuclear-reactions.html?setup=chSphere)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Bare ²³⁵U sphere"; "Generations" (these two use the Chain reaction view, the subject of this worksheet); "Rutherford 1919"; "Fission of ²³⁵U" (the Nuclear Reactions worksheet); "The Sun's core"; "D–T reactor" (the Fusion worksheet); "¹³⁷Cs source"; "⁹⁹ᵐTc patient" (the Radiation Dose worksheet).

**Using the demo.**

- The Chain reaction view has two models. **Generations with factor k:** each neutron causes a fission with probability $$k/\bar\nu$$, and each fission releases a random number $$\nu$$ of neutrons, $$\bar\nu = 2.44$$ on average for slow neutrons in ²³⁵U. The picture is the family tree of the first neutrons of each generation; the graphs show the neutrons in each generation and the share of fissions giving each $$\nu$$.
- **Sphere of metal:** a bare sphere of pure ²³⁵U or ²³⁹Pu of radius $$R$$. The demo follows thousands of fast neutrons one at a time: each travels a random distance, then either causes a fission (its new neutrons start the next generation) or bounces off in a random direction, until it causes a fission or escapes through the surface. This is a simulation of a simplified teaching model; the About text gives its numbers. The picture shows chains as they happen, with the same rules: a source fires a neutron in every 1.5 s, and each fission splits a nucleus and sends out new neutrons that go on to strike other nuclei. It is one sample of a chain, not the measurement. The 3D switch shows it inside a see through sphere that you can turn; the flat view shows it from the side.
- $$k$$ for a generation is the number of new neutrons divided by the number followed. Play runs it, One generation steps it, Reset begins a new run. The meters show $$k$$ for this generation, its mean over the generations after the fifth, and the share of neutrons that leaked out.
- Record reading (Sphere model) stores the material, $$R$$, the mass, the generations run, the mean $$k$$ with its uncertainty, and the share leaked. Export to worksheet sends the readings to the Data table below; Clear starts a new series, which goes into a new copy of the table. In the Generations model, read the numbers from the meters and the graph.
- Blind hides the model's constants, the theory curves and the result of a full calculation.

</details>

## Goal

Watch a chain reaction grow or die out, and find the radius and mass at which a bare sphere of fissile metal becomes critical.

## Background

Each fission of ²³⁵U releases about 200 MeV and two or three neutrons (§10.5). If on average each neutron leads to $$k$$ new neutrons, a generation of $$N$$ neutrons is followed by about $$kN$$, so after $$g$$ generations

$$N_g = N_0 k^g, \qquad \ln N_g = \ln N_0 + g\ln k.$$

The reaction dies out if $$k < 1$$ (subcritical), holds steady at $$k = 1$$ (critical) and grows if $$k > 1$$ (supercritical). In a lump of metal a neutron can be lost by escaping through the surface. Fissions happen throughout the volume, which grows as $$R^3$$, while escape happens through the surface, which grows as $$R^2$$; so a bigger sphere loses a smaller share, and above a critical radius $$k > 1$$. The mass of that sphere is the critical mass (§10.5).

## Before the lab

1. With $$k = 1.05$$, how many neutrons are there after 20 generations, starting from 1000? After 100? With $$k = 0.95$$?
2. In the demo's sphere model no neutron is captured, so every neutron that does not escape causes a fission. If a share $$L$$ of the neutrons escape, show that $$k = \bar\nu(1 - L)$$. What share must escape at the critical size if $$\bar\nu = 2.57$$ (the sphere model's value for the fast, 1.5 MeV neutrons in ²³⁵U)?
3. A ²³⁵U sphere has density 18.9 g/cm³. What is its mass for $$R$$ = 8.0 cm?
4. Start a chain with only 10 neutrons and k = 1.00 exactly, and let it run for up to 80 generations. What do you expect in most runs: the count stays close to 10, it wanders but most runs still have neutrons at the end, or most runs die out? Give your reason.

## Safety

No hazards in the virtual lab.

## Procedure

**Generations.** On the card titled Neutrons from each fission go on to cause more fissions, choose "Generations" with factor k under Model and 1000 under Neutrons to start. Set the Multiplication factor k slider to 0.95 (click it; each arrow key press moves it 0.01), press Reset, then press One generation twenty times, writing Neutrons now from the readouts at Generation 0, 10 and 20 in the second table. Repeat for k = 1.00 and 1.05. Then choose 10 under Neutrons to start with k = 1.00 and press Play; a run stops by itself when the chain dies out (Neutrons now reads 0) or after 80 generations. Do five runs (Reset, then Play, for each) and write in your answer to Question 2 how many of the five died out.

**Critical size of ²³⁵U.** Choose Sphere of metal under Model, ²³⁵U under Material and 4000 under Neutrons followed per generation. For each Radius of the sphere R from 6 cm to 11 cm in 1 cm steps (each arrow key press moves the slider 0.05 cm; a new radius starts a new run), press Play, let "Generations" run reach at least 30, press Pause and press Record reading.

**Critical size of ²³⁹Pu.** Press Export to worksheet and Clear, choose ²³⁹Pu, and repeat for radii from 3.5 cm to 6.5 cm in 0.5 cm steps. Export to worksheet: this goes to a new copy of the first table.

## Data

| Reading | Material | Radius R (cm) | Mass M (kg) | Generations | k | Uncertainty in k | Leaked (%) |
|---|---|---|---|---|---|---|---|
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |

| Generation | Neutrons, k = 0.95 | Neutrons, k = 1.00 | Neutrons, k = 1.05 | ln N, k = 0.95 | ln N, k = 1.00 | ln N, k = 1.05 |
|---|---|---|---|---|---|---|
| 0 | | | | | | |
| 10 | | | | | | |
| 20 | | | | | | |

Fill in the natural log of each neutron count in the last three columns.

## Analysis

1. Plot $$\ln N$$ (vertical) against generation (horizontal) for the three values of $$k$$ (second table). Find each slope and compare it with $$\ln k$$.
2. Plot $$k$$ (vertical) against $$R$$ (horizontal) for ²³⁵U (first copy of the first table). Find the critical radius $$R_c$$ where $$k = 1$$ by interpolating between the two readings on either side, and the critical mass $$M_c$$.
3. Do the same for ²³⁹Pu. Which needs less metal, and why?
4. At the critical radius, compare the share of neutrons that leaked with $$1 - 1/\bar\nu$$ from Before the lab question 2. For ²³⁹Pu the sphere model's $$\bar\nu$$ is 3.09.
5. A full calculation (MCNP6, quoted by M. B. Chadwick, 2021) gives bare critical masses of 46 kg for ²³⁵U and 10.2 kg for ²³⁹Pu. Like the demo, it takes ²³⁹Pu at 19.6 g/cm³; handbook α plutonium is 19.86 g/cm³, which would lower every plutonium critical mass here by about 3%, since the critical mass scales as 1/ρ². Compare your values and suggest which simplifications of the model matter.

## Questions

1. Surrounding the sphere with a material that reflects neutrons lowers the critical mass. Why?
2. How many of your five runs with 10 neutrons at $$k = 1.00$$ died out, and how does that compare with your answer to Before the lab 4? Explain why a chain with k = 1 so often dies when it starts small, even though on average each neutron is replaced by exactly one, and why that does not happen with $$10^{20}$$ neutrons.

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

Use the uncertainty in $$k$$ near the crossing and the slope $$dk/dR$$ of your graph to estimate the uncertainty in $$R_c$$, and from it the uncertainty in $$M_c$$ (note that $$M \propto R^3$$).

## What to hand in

Prelab answers, both tables, the graphs of $$\ln N$$ against generation and of $$k$$ against $$R$$, your critical radii and masses, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data.

# Thermal Equilibrium
Student laboratory · Thermodynamics

Textbook: OpenStax *University Physics*, Vol. 2, §§1.1, 1.4 and 1.6. Access for free at https://openstax.org/details/books/university-physics-volume-2.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/temperature.html?setup=hotmetal)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Hot metal, cool water"; "Mystery block" (these two use the Equilibrium view, the subject of this worksheet); "Gas thermometer"; "Rod in a water bath"; "Water near 4 °C"; "House wall in winter" (the other three worksheets; a fifth worksheet, on cooling, uses the Cooling view).

**Using the demo.**

- The Equilibrium view has two bodies, A and B, in a perfectly insulated box, joined by a bar 2.00 cm across. You choose each body's material, mass and starting temperature, and the bar's material and length.
- Heat flows through the bar at $$P = kA(T_A - T_B)/L$$, with the thermal conductivity $$k$$ from the textbook's Table 1.5. The bar's own heat capacity and the box's are neglected, so all the heat that leaves one body enters the other.
- Each body changes temperature as $$Q = mc\,\Delta T$$, with $$c$$ from Table 1.3. A liquid sits in a can whose heat capacity is neglected.
- The thermometers read to 0.01 °C and the clock to 1 s. The speed buttons run the clock 1, 10 or 60 times faster than real time; the clock always shows the time in the experiment.
- Record reading stores the time and both temperatures, with the settings. Export to worksheet sends the readings to the Data table below; Clear starts a new series, which goes into a new copy of the table.
- Mystery block hides the block's material and specific heat. New mystery block picks another.
- Blind hides the graph and the predicted final temperature, so you can make your own.

</details>

## Goal

Watch two bodies come to thermal equilibrium, check that the heat one loses is the heat the other gains, and use that to find an unknown specific heat.

## Background

Two bodies in thermal contact exchange heat until they reach the same temperature; then nothing more changes. That shared temperature is **thermal equilibrium**, and the **zeroth law** says two bodies each in equilibrium with a third are in equilibrium with each other (§1.1). That is why a thermometer works.

With no heat lost to the surroundings, the heat body A gives up is the heat body B takes in (§1.4):

$$m_A c_A (T_{A0} - T_f) = m_B c_B (T_f - T_{B0}) \quad\Rightarrow\quad T_f = \frac{m_A c_A T_{A0} + m_B c_B T_{B0}}{m_A c_A + m_B c_B}.$$

Heat flows through the bar at a rate set by conduction (§1.6), $$P = kA\,(T_A - T_B)/L$$. As the difference shrinks, so does the flow, and the difference dies away exponentially:

$$T_A - T_B = (T_{A0} - T_{B0})\,e^{-t/\tau}, \qquad \frac{1}{\tau} = \frac{kA}{L}\left(\frac{1}{m_A c_A} + \frac{1}{m_B c_B}\right).$$

## Before the lab

1. A 0.50 kg aluminum block at 90 °C is joined to 0.25 kg of water at 20 °C. Without calculating, will the final temperature be nearer 90 °C, nearer 20 °C, or about halfway, at 55 °C? Why?
2. Use the textbook's specific heats to predict the final temperature.
3. Sketch both temperatures against time on one graph.
4. If the copper bar were twice as long, what would change: the final temperature, the time to get there, or both?

## Safety

Hot metal blocks and hot water can burn. In a real lab use tongs and an insulated container, and let samples cool before handling.

## Procedure

**Hot metal, cool water.** (1) Press the "Hot metal, cool water" setup (Block A is 0.50 kg of aluminum at 90 °C, Block B is 0.25 kg of water at 20 °C, joined by a 10 cm copper bar). (2) Press Record reading at $$t$$ = 0, pick the 1× speed and press Play. (3) Press Record reading about every 60 s of clock time for the first two minutes, then switch to 10× and record about every 240 s until $$T_A - T_B$$ is below about 1 °C (about 1,100 s), and once more when the two thermometers agree to 0.01 °C. Record reading works while the clock runs. (4) Press Export to worksheet.

**A longer bar.** Press Clear. Press the setup again, set the bar's Length slider (under Bar between them) to 0.20 m, and repeat the readings at twice the spacing (every 120 s for the first four minutes, then every 480 s) until $$T_A - T_B$$ is below about 1 °C, and once more at equilibrium. Press Export to worksheet, which sends this run to a new copy of the table.

**Mystery block.** (1) Press Clear, then the "Mystery block" setup (0.50 kg of an unknown metal at 95 °C, 0.50 kg of water at 20 °C). (2) Press Record reading at $$t$$ = 0, play it at 60× until the two temperatures agree to 0.01 °C, and record the final temperature. (3) Repeat with a different water mass (Block B Mass) or starting temperature to check your result. (4) If your specific heat sits close to two values in Table 1.3, repeat with much less water, such as 0.10 kg: the block then warms the water more, and the two metals give final temperatures you can tell apart.

## Data

| Reading | Time $$t$$ (s) | $$T_A$$ (°C) | $$T_B$$ (°C) | $$T_A - T_B$$ (°C) | $$\ln(T_A - T_B)$$ (difference in °C) |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |

Record each body's material, mass and starting temperature, and the bar's material and length, for each run.

## Analysis

1. Compare the final temperature of the "Hot metal, cool water" run with your prediction from Before the lab question 2.
2. Using your final temperature, work out the heat the aluminum lost and the heat the water gained. How well do they agree?
3. Fit $$\ln(T_A - T_B)$$ against $$t$$. From the slope find the time constant $$\tau$$, and compare it with $$\tau$$ worked out from the formula in the Background (the bar is 2.00 cm across).
4. Find $$\tau$$ for the longer bar the same way. By what factor did it change, and why?
5. From the mystery runs, find the mystery metal's specific heat, $$c = m_w c_w (T_f - T_{w0}) / [\,m\,(T_0 - T_f)\,]$$, and name the metal from Table 1.3.

## Questions

1. A thermometer is put in a cup of coffee. Why must you wait before reading it, and what is the thermometer in equilibrium with when you do?
2. Look back at your guess in Before the lab 1 and at the final temperature of your "Hot metal, cool water" run. Which body's temperature changed more? Explain why from $$mc$$ for each body and the heat each gave or took, and use the same idea to say why coastal towns have milder temperature swings than inland towns.

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

The thermometers read to 0.01 °C. As the two temperatures close in, $$T_A - T_B$$ becomes small, so its relative uncertainty grows; say which readings you left out of the fit in Analysis 3 and why. For the mystery metal, propagate the 0.01 °C reading uncertainty through the formula for $$c$$. In a real lab, heat lost to the container and the air would make your $$c$$ come out wrong; say in which direction.

Give each fitted slope and each time constant from Analysis 3 and 4 with its uncertainty. Say whether the heat the aluminum lost and the heat the water gained in Analysis 2 agree within the 0.01 °C reading uncertainty.

## What to hand in

Prelab answers, the settings for each run, the table copies with their graphs and fits, the final temperatures, time constants and mystery specific heat with comparisons, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data.

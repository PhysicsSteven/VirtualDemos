# Spacetime Diagrams and the Lorentz Transformation
Student laboratory · Modern Physics

Textbook: OpenStax *University Physics*, Vol. 3, §§5.1 to 5.5. Access for free at https://openstax.org/details/books/university-physics-volume-3.

[Open the virtual apparatus](https://physicssteven.github.io/VirtualDemos/demos/spacetime.html)

<details class="about" markdown="1">
<summary>About the demo</summary>

**Setups in the demo:** "Light cone basics"; "Relativity of simultaneity"; "Time dilation"; "Length contraction"; "Twin paradox"; "Causality".

**Using the demo.**

- The diagram has time going up and position going across, in one space dimension. Time is drawn as $$ct$$ in light years (ly) and position $$x$$ in light years, so light travels along the 45° lines and one year of time is one light year up the diagram.
- Frame S is drawn in blue. A second observer, S′, moves along $$x$$ at speed $$v = \beta c$$, set from −0.95 to 0.95 in steps of 0.01; its axes are drawn in red. "Moving frame's view" redraws the diagram in S′.
- Read in S or S′ picks the frame whose graph paper and numbered axes are shown; the other frame's axes fade. Short dashed lines run from the selected event, parallel to that frame's axes, to each axis, and tags give the event's coordinates in that frame to 0.01 ly.
- Click empty space to add an event; it snaps to a grid of 0.25 ly in the frame drawn. Drag an event to move it. The readouts give the last event you selected in S, $$(ct, x)$$, to 0.01 ly, and in S′, $$(ct', x')$$, to 0.001 ly. All coordinates come from the exact Lorentz transformation.
- Worldlines can be switched on for a home clock at rest in S, a rocket at rest in S′, a traveling twin and a rod at rest in S′. Ticks on a worldline mark each year on that clock.
- Record reading stores the selected event, $$\beta$$, and its coordinates in both frames. Export to worksheet sends the readings to the Data table below; Clear (under Readings) starts a new series, which goes into a new copy of the table.
- Blind (under Moving observer S′) hides $$\gamma$$, the interval $$s^2$$, the type of separation and the proper time, the clock, twin and rod results, and the rod length in S on the diagram.

</details>

## Goal

Use the Lorentz transformation to find the coordinates of events in a moving frame, and show from your measurements that the spacetime interval is the same in every frame, that moving clocks run slow, that simultaneity depends on the frame, and that moving rods are short.

## Background

Einstein's two postulates (§5.1) say the laws of physics, and the speed of light $$c$$, are the same for every inertial observer. The Lorentz transformation (§5.5) follows from them. For a frame S′ moving at $$v = \beta c$$ along $$x$$,

$$ct' = \gamma\,(ct - \beta x), \qquad x' = \gamma\,(x - \beta\, ct), \qquad \gamma = \frac{1}{\sqrt{1 - \beta^2}}.$$

Two observers disagree about the time and the place of an event, but they agree on the spacetime interval from the origin,

$$s^2 = (ct)^2 - x^2 = (ct')^2 - (x')^2 .$$

So for one event seen from frames at many speeds, a graph of $$(ct')^2$$ against $$(x')^2$$ is a straight line of slope 1 whose intercept is $$s^2$$. If $$s^2 > 0$$ the separation is timelike, and $$\sqrt{s^2}/c$$ is the proper time read by a clock that moves at constant velocity from the origin to the event (any other path reads less). If $$s^2 < 0$$ it is spacelike, and $$\sqrt{-s^2}$$ is the distance between the events in the frame where they are simultaneous.

A clock at rest in S that reads $$t$$ is read at time $$t' = \gamma t$$ in S′ (time dilation, §5.3). A rod of proper length $$L_0$$ moving along its length measures $$L = L_0/\gamma$$ (length contraction, §5.4). Events simultaneous in S are not simultaneous in S′ unless they are at the same place (§5.2).

## Before the lab

1. Event E is at $$(ct, x) = (10\ \text{ly}, 0)$$: a clock at rest at the origin of S reads 10 years. Find $$ct'$$ and $$x'$$ for $$\beta = 0.6$$. Which clock runs slow according to S′?
2. Events O at $$(0, 0)$$ and B at $$(0, 4\ \text{ly})$$ happen at the same time in S. Find $$ct'$$ of B for $$\beta = 0.5$$. Which happens first in S′?
3. Use the Lorentz transformation to show that $$(ct')^2 - (x')^2 = (ct)^2 - x^2$$ for every $$\beta$$.
4. The Causality scenario has its own events A, B and C. Measured in S, its B happens 1 year after A and 4 ly from it, and C happens 4 years after A and 1 ly from it. Could an observer moving at some speed below c see B happen before A? Could one see C happen before A? Answer yes or no for each, and give your reasoning.

## Safety

None.

## Procedure

Check Blind (under Moving observer S′) before you start. Record reading always records the event shown as Event under Selected, the last one you clicked.

**A clock at rest in S.** Press the "Time dilation" scenario. Click the home worldline (the vertical line at $$x = 0$$) where the home clock reads 10 years to add an event at $$(ct, x) = (10\ \text{ly}, 0)$$; events snap to a 0.25 ly grid, so check that In S: (ct, x) under Selected reads (10.00, 0.00) and drag the event if not. Set the Speed β = v/c slider to each of $$\beta$$ = 0, 0.30, 0.60 and 0.90 and press Record reading (under Readings) at each. Press Export to worksheet, then Clear.

**Two events at the same time in S.** Press the "Relativity of simultaneity" scenario. Click event B, at $$(0, 4\ \text{ly})$$, so that Event under Selected shows B, and record it at the same four values of Speed β. Press Export to worksheet (a new copy of the table), then Clear.

**Order of events.** Press the "Causality" scenario; A and B are selected, and the readouts under Selected compare them. Move Speed β until In S′: cΔt′, Δx′ shows cΔt′ = 0, and write down that β. Then click A and then C, slide β across its whole range from −0.95 to 0.95, and watch whether cΔt′ ever changes sign. Write your findings in the answer box below Analysis 4.

**Length.** Press the "Length contraction" scenario ($$\beta = 0.60$$, a rod 5 ly long in its own frame; the shaded strip is the rod). Click the two edges of the strip on the $$x$$ axis to add an event at each end at $$ct = 0$$ (check that In S shows ct = 0.00 for each), then click one and then the other: In S: cΔt, Δx under Selected gives the rod's length in S as Δx. Set Speed β to 0.80, drag the two events to the new edges at $$ct = 0$$ and read Δx again. Write the lengths below Analysis 5.

## Data

| Reading | Event | Speed β | ct (ly) | x (ly) | ct′ (ly) | x′ (ly) | (ct′)² (ly²) | (x′)² (ly²) |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |
| | | | | | | | | |
| | | | | | | | | |

## Analysis

1. Fill the (ct′)² and (x′)² columns. For the clock at rest in S, graph $$(ct')^2$$ (vertical) against $$(x')^2$$ (horizontal). Give the slope and the intercept. What is $$s^2$$, and what does $$\sqrt{s^2}$$ mean for this event?
2. For each speed, find $$ct'/ct$$ and compare it with $$\gamma$$ from $$\beta$$. Find $$x'/ct'$$ as well. What does S′ say about the clock at rest in S: how fast does it move, and how long did its 10 years take?
3. For event B, graph $$(ct')^2$$ against $$(x')^2$$. What are the slope and intercept, and what kind of separation is this? Is B simultaneous with O in S′? Which happens first for $$\beta > 0$$?
4. At what speed are A and B of the "Causality" setup simultaneous? Compare with $$\beta = c\Delta t/\Delta x$$.
5. How long is the rod in S at 0.6c and at 0.8c? Compare with $$L_0/\gamma$$.

## Questions

1. S says the clock in S′ runs slow, and S′ says the clock in S runs slow. How can both be right? Use the lines of simultaneity in your answer.
2. Look back at Before the lab 4. In the Causality scenario, what did cΔt′ do for A and B, and for A and C, as β went across its whole range? Use $$s^2$$ for each pair and the light cone of A to explain why one order can be reversed and the other cannot, and what a reversal of A and C would mean if A caused C.

## Uncertainty

For courses that treat measurement uncertainty. This section is not counted in the 75 minutes; do it when your instructor assigns it.
{: .ws-assigned}

The S′ coordinates are given to 0.001 ly. How large an uncertainty does that put on $$(ct')^2$$ for your largest value of $$ct'$$? Compare it with the scatter of your points about the line and with the uncertainty of the intercept. Give $$s^2$$ for each event with its uncertainty.

## What to hand in

Prelab answers, the table copies with their graphs and fits, $$s^2$$ for each event, the dilation, order and length results, and answers to the questions (and to Uncertainty, if assigned). Identify simulated data.

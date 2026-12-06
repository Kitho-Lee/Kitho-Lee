# Jiehao Li

Macau University of Science and Technology

I'm an undergraduate working on statistical learning theory and probabilistic forecasting. I also build tools for inspecting how models handle language and visual detail.

## Current research

### Statistical learning theory

#### Sequential inference

*Three betting directions in a shared plane.*

How many betting directions can sequential mean tests share across different null radii? I study how much pilot data it takes for an extra direction to improve the evidence a test collects.

#### Bounded reweighting

*A target outside the set of reachable means.*

Which means can a fixed sample represent? If each of three observations gets at most half the weight, the mean must lie in the shaded triangle. The target marked × is out of reach.

#### Forecast trajectories

*Identical marginal distributions with two different pairings.*

Two forecasts can agree at each time step yet trace different paths. Which features can we repair while preserving the mean forecast? How much variation remains after repair?

### Detail Drift

Product fidelity in generated video

- Before intervention — CAR CUP
- After intervention — CARI CUP

In one of our videos, a repair added a letter to a previously correct package label. When a product returns after an occlusion, can we verify its print? When an editor changes a scene, did the change land on the intended object?

Our team has completed controlled studies on both questions. Our next step is to use those checks to decide what to do with each clip and measure the effort needed to deliver an acceptable video.

[Explore Detail Drift](https://github.com/Kitho-Lee/detail-drift) · [Progress report](https://github.com/Kitho-Lee/detail-drift/blob/main/docs/BEIE-Progress-Report.pdf)

## Selected projects

### Embedding Microscope

Original question · English translation

Who did Li Ming borrow from?

Paraphrase · English translation

Who lent money to Li Ming?

Rank of the correct passage

| Model | Original | Paraphrase |
| --- | --- | --- |
| E5 | 1 | 1 |
| MiniLM | 1 | 2 |

In this three-passage Chinese experiment, the rewrite made MiniLM prefer a passage in which Li Ming was the lender. E5 still found the one in which he was the borrower. The browser lab lets you inspect the rankings, try your own examples, and turn a reviewed failure into a regression test.

[Open the browser lab](https://kitho-lee.github.io/embedding-microscope/) · [Inspect the experiment](https://github.com/Kitho-Lee/embedding-microscope#one-experiment-one-visible-failure)

### Beyond the Timetable

Faculty onboarding simulation

- Wednesday, 14:00–14:15 — Teaching clinic
- 14:15–17:00 — Lesson preparation

Could the department chair book Wednesday at two? The teaching calendar shows an opening. Try booking it and Maya's working plan reveals the conflict. Move the meeting to Tuesday and carry her protected preparation time into a first-week plan.

Developed with HRM D1 Group 12 for a proposed faculty orientation.

[Try the timetable](https://kitho-lee.github.io/beyond-the-timetable/#timetable) · [Read the case study](https://github.com/Kitho-Lee/beyond-the-timetable#design-case-study)

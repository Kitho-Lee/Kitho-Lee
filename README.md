<img src="./assets/ink-tech-ai-header-final-1200.png" width="100%" alt="Kitho Lee. An ink-wash mountain landscape." />

**Jiehao Li** · Macau University of Science and Technology

I'm an undergraduate working on statistical learning theory and probabilistic forecasting. I also build tools for inspecting how models handle language and visual detail.

## Current research

### Statistical learning theory

<p>
<picture>
  <source media="(max-width: 820px) and (prefers-color-scheme: dark)" srcset="./assets/research-compact-dark.png" />
  <source media="(max-width: 820px)" srcset="./assets/research-compact-light.png" />
  <source media="(prefers-color-scheme: dark)" srcset="./assets/research-wide-dark.png" />
  <img src="./assets/research-wide-light.png" width="100%" alt="Three research sketches. Several bets share a plane. A cap on sample weights leaves a target mean outside the shaded triangle. Two ways of pairing the same endpoints produce different forecast paths." />
</picture>
</p>

**Sequential inference.** How many betting directions can sequential mean tests share across different null radii? I study how much pilot data it takes for an additional direction to improve the evidence a test collects.

**The geometry of reweighting.** Which means can a fixed sample represent? In the sketch, each of three observations gets at most half the total weight. Their weighted mean must lie in the shaded triangle. The target marked × is out of reach.

**Probabilistic forecasting.** Two forecasts can agree at each time step yet trace different paths. Which features of those paths can we repair while preserving the mean forecast, and how much variation remains after repair?

### Detail Drift · Product fidelity in generated video

In one of our videos, a repair changed the correct package lettering **CAR CUP** to **CARI CUP**. That single extra letter captures the problem our team studies. When a product returns after an occlusion, can we verify its print? When an editor changes a scene, did the change land on the intended object?

We have completed controlled studies on both questions. Our next step is to connect those checks to a decision about each clip and measure the effort it takes to deliver an acceptable video.

[Explore Detail Drift](https://github.com/Kitho-Lee/detail-drift) · [Read the team's progress report](https://github.com/Kitho-Lee/detail-drift/blob/main/docs/BEIE-Progress-Report.pdf)

## Selected projects

### Embedding Microscope

<p>
<picture>
  <source media="(max-width: 820px)" srcset="./assets/retrieval-study-compact.png" />
  <img src="./assets/retrieval-study-wide.png" width="100%" alt="Rephrasing the same Chinese question changes the rank of the relevant passage from first to second for MiniLM. E5 ranks it first both times." />
</picture>
</p>

The questions above are English translations. In the original three-passage Chinese experiment, the rewrite made MiniLM prefer a passage in which Li Ming was the lender. E5 still found the passage in which he was the borrower. The browser lab lets you inspect both rankings, try your own examples, and turn a reviewed failure into a regression test.

**[Open the browser lab](https://kitho-lee.github.io/embedding-microscope/)** · [Inspect the experiment](https://github.com/Kitho-Lee/embedding-microscope#one-experiment-one-visible-failure)

### Beyond the Timetable · Faculty onboarding simulation

<p>
<picture>
  <source media="(max-width: 820px)" srcset="./assets/faculty-workday-compact.png" />
  <img src="./assets/faculty-workday-wide.png" width="100%" alt="Maya's Wednesday afternoon. A teaching clinic runs from 14:00 to 14:15, followed by protected lesson preparation until 17:00." />
</picture>
</p>

Could the department chair book Wednesday at two? The teaching calendar shows an opening. Try booking it and Maya's working plan reveals the conflict. Move the meeting to Tuesday and carry her protected preparation time into a first-week plan.

Developed with HRM D1 Group 12 for a proposed faculty orientation.

**[Try the scheduling decision](https://kitho-lee.github.io/beyond-the-timetable/#timetable)** · [Read the design case study](https://github.com/Kitho-Lee/beyond-the-timetable#design-case-study)

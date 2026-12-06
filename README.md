<img src="./assets/ink-tech-ai-header-final-1200.png" width="100%" alt="Kitho Lee. An ink-wash mountain landscape." />

**Jiehao Li** · Macau University of Science and Technology · [中文版](./README.zh-CN.md)

I'm an undergraduate working on statistical learning theory and probabilistic forecasting. I also build tools for inspecting how models handle language and visual detail.

## Theoretical research

<picture>
  <source media="(max-width: 820px) and (prefers-color-scheme: dark)" srcset="./assets/theory-en-compact-dark.png" />
  <source media="(max-width: 820px)" srcset="./assets/theory-en-compact-light.png" />
  <source media="(prefers-color-scheme: dark)" srcset="./assets/theory-en-wide-dark.png" />
  <img src="./assets/theory-en-wide-light.png" width="100%" alt="Three research sketches. Several bets share a plane. A cap on sample weights leaves a target mean outside the shaded triangle. Two ways of pairing the same endpoints produce different forecast paths." />
</picture>

**Sequential inference.** As observations arrive, a mean test accumulates evidence along chosen betting directions. How many directions can tests at several null radii share? How much pilot data does it take for one more direction to improve the test?

**The geometry of reweighting.** Which target means can we reach by changing the weights on a fixed sample? In the reweighting sketch, three observations form a triangle. If each gets at most half the total weight, only the shaded region is reachable. The cross marks a target beyond that limit.

**Probabilistic forecasting.** Two forecasts can agree at every individual time step and still imply different paths. I study which features of those paths can be repaired while preserving the mean forecast, and how much variation remains available after a repair.

## Selected projects

### Embedding Microscope

<picture>
  <source media="(max-width: 820px)" srcset="./assets/retrieval-en-compact.png" />
  <img src="./assets/retrieval-en-wide.png" width="100%" alt="Rephrasing the same Chinese question changes the rank of the relevant passage from first to second for MiniLM. E5 ranks it first both times." />
</picture>

Both questions ask who lent money to Li Ming. In this three-passage experiment, the rewrite made MiniLM prefer a passage in which Li Ming was the lender. E5 still found the passage in which he was the borrower. The browser lab lets you inspect both rankings, try your own examples, and turn a reviewed failure into a regression test.

**[Open the browser lab](https://kitho-lee.github.io/embedding-microscope/)** · [Inspect the experiment](https://github.com/Kitho-Lee/embedding-microscope#one-experiment-one-visible-failure)

### Detail Drift

How long does a product label stay legible and faithful to its reference as a generated video unfolds? This research plan outlines how to track changes in text, logos, and texture, and how to test whether a clean reference can restore detail.

[Read the research plan](https://github.com/Kitho-Lee/detail-drift)

### Beyond the Timetable

An interactive welcome for new lecturers, built with HRM D1 Group 12. Follow Maya through her first week and try to book a meeting without displacing her teaching or preparation time.

[Try the timetable](https://kitho-lee.github.io/beyond-the-timetable/#timetable) · [View the project](https://github.com/Kitho-Lee/beyond-the-timetable)

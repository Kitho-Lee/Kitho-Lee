<img src="./assets/ink-tech-ai-header-final-1200.png" width="100%" alt="Kitho Lee，水墨山景横幅。" />

**Jiehao Li（Kitho Lee）** · 澳门科技大学 · [English](./README.md)

我在澳门科技大学读本科，研究统计学习理论与概率预测，也做一些能直接上手的工具，用来观察模型怎样理解一句话，又会在什么时候丢失画面里的细节。

## 理论研究

<picture>
  <source media="(max-width: 820px) and (prefers-color-scheme: dark)" srcset="./assets/theory-zh-compact-dark.png" />
  <source media="(max-width: 820px)" srcset="./assets/theory-zh-compact-light.png" />
  <source media="(prefers-color-scheme: dark)" srcset="./assets/theory-zh-wide-dark.png" />
  <img src="./assets/theory-zh-wide-light.png" width="100%" alt="三幅研究示意图。多个下注方向共享一个平面。权重受限后，目标均值落在阴影三角形之外。同样的端点以不同方式配对，产生不同的预测轨迹。" />
</picture>

**序贯推断。** 做序贯均值检验时，每得到一个观测，就可以沿选定的下注方向累积证据。我关心的是，面对不同半径的原假设，这些检验能共用多少个方向？增加一个方向之后，需要多少先导样本，才能可靠地获得收益？

**有界重加权的几何。** 给定一批样本，只调整权重，哪些目标均值可达？图中三个观测点围成一个三角形。如果每个点最多分到一半权重，加权均值就只能落在阴影内。叉号处的目标再怎么调权重也够不到。

**概率预测的轨迹结构。** 两组预测可以在每个时刻给出相同的分布，却描绘出完全不同的变化过程。我研究在保持预测均值的前提下，轨迹的哪些结构可以修复，以及修复之后还给随机波动留下多少空间。

## 代表项目

### Embedding Microscope

<picture>
  <source media="(max-width: 820px)" srcset="./assets/retrieval-zh-compact.png" />
  <img src="./assets/retrieval-zh-wide.png" width="100%" alt="“李明向谁借钱？”改为“谁把钱借给了李明？”后，正确段落在 MiniLM 中从第一降到第二，在 E5 中仍居第一。" />
</picture>

两个问题问的是同一个出借人。在一个只有三段文字的实验里，改写问题后，MiniLM 把借贷方向相反的段落排到了第一，E5 仍把正确段落排在第一。你可以在浏览器里查看排名，换上自己的语料，也可以把确认过的错误保存成回归测试。

**[打开在线实验室](https://kitho-lee.github.io/embedding-microscope/)** · [查看实验记录](https://github.com/Kitho-Lee/embedding-microscope#one-experiment-one-visible-failure)

### Detail Drift

生成视频里的商品始终是同一件吗？即使画面连贯，瓶身上的字也可能慢慢变样。这项研究计划关注标签文字、商标和纹理何时偏离参考图，以及重新引入清晰的参考图能否找回丢失的细节。

[阅读研究计划](https://github.com/Kitho-Lee/detail-drift)

### Beyond the Timetable

与 HRM D1 第 12 组共同制作的新教师互动迎新体验。跟随 Maya 度过入职第一周，试着在她的课表里安排一次会面，同时留出上课和备课的时间。

[试排一次会议](https://kitho-lee.github.io/beyond-the-timetable/#timetable) · [查看项目](https://github.com/Kitho-Lee/beyond-the-timetable)

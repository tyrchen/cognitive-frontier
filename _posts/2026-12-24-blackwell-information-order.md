---
layout: article
issue: "001"
title: "信息越多，决策就越好吗？—— Blackwell 信息序"
description: "从信息降质到决策空间：为什么一个统一的准确率或排行榜，往往无法刻画信息的真实价值。"
topic: "决策理论"
minutes: 10
difficulty: 3
concepts: ["Blackwell Order", "Garbling", "偏序关系", "期望效用"]
---
**先修知识：** 基础概率、条件概率、期望值。本文是第一期学习文章的公开编辑版。

## 01 · 一个关于管理的思想实验

假设一家科技公司有两种获取信息的方式：通过各级管理者的汇报获得 Executive Summary，或者让 AI Agent 直接读取原始数据、项目进展、技术文档和讨论记录，按需生成不同维度的分析。

第二种方式一定更好吗？如果第一种方式提供的信息更加精准、有效，而第二种方式包含大量冗余信息呢？

一个拥有 100 项指标的 Dashboard 一定比拥有 10 项的好吗？一个准确率 90% 的 AI 模型一定比 85% 的模型更有决策价值吗？有没有一种不依赖具体业务目标的比较方式？

1953 年，数学家 David Blackwell 给出了一个深刻的答案。

## 02 · 重新定义信息的价值

**如果信息系统 A 能够通过某种不依赖真实状态的加工过程，模拟信息系统 B 的条件信号分布，那么 A 在所有标准期望效用决策问题中至少与 B 一样有价值。** 这种加工称为 Garbling（信息降质），可理解为粗粒化或有损压缩。

<figure class="diagram"><svg viewBox="0 0 500 175" role="img" aria-label="真实状态分别生成 A 与 B；A 可经随机映射生成 B"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="172" y="9" width="156" height="35" rx="5"/><rect x="26" y="86" width="156" height="44" rx="5"/><rect x="318" y="86" width="156" height="44" rx="5"/><path d="M250 44v21H104v21m146-21h146v21M182 109h136m-8-5 8 5-8 5"/></g><g fill="currentColor" font-size="15" text-anchor="middle"><text x="250" y="31">真实状态 θ</text><text x="104" y="113">信息系统 A</text><text x="396" y="113">信息系统 B</text><text x="250" y="98" font-size="12">Garbling</text><text x="250" y="158" font-size="12">A 可模拟 B，但 B 未必可模拟 A</text></g></svg><figcaption>信息价值取决于保留的决策能力，而不是数据数量。</figcaption></figure>

为什么？因为拥有 A 的人，即使不知道如何利用额外信息，也可以主动将 A 降质为 B，再采用 B 的最优决策策略。A 至少能够实现 B 所能实现的收益。

反向命题在标准有限信息结构下也成立：若 A 在所有决策问题中都至少与 B 一样有价值，则 B 可由 A 适当降质得到。[Blackwell, 1953](https://doi.org/10.1214/aoms/1177729032)。

## 03 · 数学案例：信号反转

假设需要判断一次软件发布是否存在严重缺陷。考虑两种状态，检测系统 A 对每种状态的识别准确率都是 90%，B 则都是 70%。对 A 的输出额外进行独立随机反转：75% 保留，25% 反转。新的准确率为

$$P(\text{正确})=0.9\times0.75+0.1\times0.25=0.7.$$

我们恰好构造出了 B 的条件信号分布。

<div class="experiment" data-garbling><strong>交互实验 · 信息降质</strong><p>改变独立随机反转的概率，观察正确率。</p><label>反转概率（0–50%）<input type="range" min="0" max="50" step="1" value="25"></label><output>25% → 70.0%</output><div class="bar"><span style="width:70%"></span></div></div>

当反转概率达到 50%，即使原始检测系统准确率为 100%，输出也与真实状态独立，不再提供关于状态的新信息。

## 04 · 信息不一定能排序

假设性能缺陷、安全漏洞是两个相互独立且各有 50% 概率发生的问题。检测系统 A 完美判断性能缺陷，完全不知安全漏洞；系统 B 恰好相反。此时 A 与 B 无法通过独立于真实状态的随机映射彼此模拟，因而在 Blackwell 意义下不可比较。

这就是**偏序**（Partial Order）而非全序。现实中的大学排名、人才评级、AI 排行榜等常将多维能力压缩成一个分数；但一个普遍适用的单一排序未必存在。

## 05 · 从决策理论到组织设计

传统组织层级不仅是权力和职责的分配结构，在一定程度上也是逐层压缩信息的系统。工程师的原始实验、异常和上下文，经项目汇报、重点问题筛选，最终提炼为核心指标。人类处理信息能力有限，这种设计有其合理性。

如果 AI 降低检索与综合信息的成本，是否可以把信息架构与管理架构分离？管理层继续承担责任分配、人才培养、战略协调和资源管理等职责，而信息可以根据决策问题按需访问，而非仅沿层级传递。

从软件工程角度看，这相当于将 Precomputed Summary 转向 On-demand Information Query。这并不意味着取消管理层，而是重新思考管理层存在的理由。此为基于理论的组织设计推论，不是 Blackwell 定理已经证明的管理学结论。

## 06 · 适用边界

理论并不要求收集一切信息：标准决策模型未自动计入信息获取和处理成本、延迟、隐私及利益冲突。现实中，净价值应同时考虑收益与各项成本。

$$\text{净价值}=\text{预期决策收益}-\text{信息获取成本}-\text{信息处理成本}.$$

AI 的作用可能是改变可行的信息结构，而非让每一种额外信息都变得值得获取。过去不得不丢弃的信息，现在可能值得保留；过去无法进行的分析，现在可能变得经济可行。

> 不要只衡量信息的数量，要衡量信息所保留的决策空间。

设计软件接口、组织架构、AI 模型评估体系或教育评价体系时，可以反问：我正在丢弃哪些信息？丢失是否可逆？今天无关紧要的信息，会不会在明天的决策中至关重要？

## 07 · 参考文献

- David Blackwell (1953). [Equivalent Comparisons of Experiments](https://doi.org/10.1214/aoms/1177729032). *Annals of Mathematical Statistics*, 24(2), 265–272.
- Henrique de Oliveira (2018). [Blackwell’s Informativeness Theorem Using Diagrams](https://doi.org/10.1016/j.geb.2017.12.008). *Games and Economic Behavior*, 109, 126–131.
- Lev Vygotsky (1978). [Mind in Society: The Development of Higher Psychological Processes](https://www.hup.harvard.edu/books/9780674576292). Harvard University Press, 第六章。最近发展区理论背景。

## 08 · 认知检验

<form class="quiz" data-quiz>
<fieldset><legend>1. 若 B 由 A 降质得到，忽略信息成本，哪项必然成立？</legend><label><input type="radio" name="Q1" value="A" required> A. A 在每个决策中严格优于 B</label><label><input type="radio" name="Q1" value="B"> B. A 的最优期望收益不低于 B</label><label><input type="radio" name="Q1" value="C"> C. B 在某些决策中严格优于 A</label><label><input type="radio" name="Q1" value="D"> D. 两者始终相同</label></fieldset>
<fieldset><legend>2. 两种状态识别准确率均为 95%，独立随机反转概率为 30%，最终准确率是多少？</legend><label><input type="number" name="Q2" min="0" max="100" step="any" required> %</label></fieldset>
<fieldset><legend>3. A 可访问原始经营数据，B 只有其确定性摘要。忽略成本及延迟，哪项正确？</legend><label><input type="radio" name="Q3" value="A" required> A. B 一定更有价值</label><label><input type="radio" name="Q3" value="B"> B. A 在所有具体决策中严格优于 B</label><label><input type="radio" name="Q3" value="C"> C. A 弱支配 B，但部分决策价值可能相同</label><label><input type="radio" name="Q3" value="D"> D. 两者不可比较</label></fieldset><button type="submit">整理我的答案</button><p class="result" role="status">答案不会上传或公开。</p></form>

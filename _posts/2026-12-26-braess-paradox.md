---
layout: article
issue: "002"
title: "为什么增加一条路，反而让所有人更慢？—— Braess 悖论"
description: "从交通拥堵到多 Agent 协作：理解个体最优、系统均衡与全局最优之间的鸿沟。"
topic: "复杂系统与博弈论"
minutes: 12
difficulty: 3
concepts: ["Braess 悖论", "Wardrop 均衡", "拥堵外部性", "Price of Anarchy"]
---
**先修知识：** 基础代数、网络图、最优化。**本期新意：** 第一期研究信息如何改变单个决策者的可行决策空间；本期研究增加多个决策者的行动空间，为什么反而可能降低系统性能。

## 01 · 一条免费高速路

想象你运营一个繁忙的城市，每小时有 4000 辆车从 S 出发前往 T。工程师发现两条既有线路之间缺少连接，于是建了一条几乎无需通行时间的单向捷径。

交通需求保持不变，原有道路没有变窄，没有施工干扰，新路完全免费。你预计通勤时间会下降吗？

1968 年，德国数学家 Dietrich Braess 发现，在某些网络结构和自主选路规则下，新路可以让所有司机的均衡通行时间上升。这不是普通的新增需求导致的拥堵，而是**固定需求下，决策者重新分配流量所引发的反直觉结果**。[Braess 原文英译，2005](https://doi.org/10.1287/trsc.1050.0127)。

## 02 · 用四个节点重建悖论

以下采用一个经典的简化教学网络。S 为起点，T 为终点，A、B 为中间节点。道路通行时间以分钟计，x 表示每小时使用该路段的车辆数。

<figure class="diagram"><svg viewBox="0 0 540 270" role="img" aria-label="S 到 A 和 B 到 T 的耗时为 x 除以 100；S 到 B 和 A 到 T 耗时45分钟；A 到 B 是新增的零耗时单向捷径"><defs><marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0 0L7 3L0 6" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)"><path d="M76 123L245 47"/><path d="M76 147L245 223"/><path d="M295 47L464 123"/><path d="M295 223L464 147"/><path d="M270 65V205" stroke="#22866b" stroke-width="2.5" stroke-dasharray="6 4"/></g><g fill="currentColor" font-size="15" text-anchor="middle"><text x="145" y="65">x / 100</text><text x="143" y="218">45</text><text x="398" y="65">45</text><text x="398" y="218">x / 100</text><text x="320" y="139" fill="#22866b">新路：0</text></g><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="50" cy="135" r="24"/><circle cx="270" cy="35" r="24"/><circle cx="270" cy="235" r="24"/><circle cx="490" cy="135" r="24"/></g><g fill="currentColor" font-size="19" text-anchor="middle"><text x="50" y="142">S</text><text x="270" y="42">A</text><text x="270" y="242">B</text><text x="490" y="142">T</text></g></svg><figcaption>教学模型：虚线为新增的单向捷径 A→B；实线为既有道路。</figcaption></figure>

| 道路 | 通行时间 |
|---|---:|
| S → A | x/100 |
| A → T | 45 |
| S → B | 45 |
| B → T | x/100 |

没有捷径时，司机有两条可选路线。假设每位司机都选择耗时最少的路线，并且单个司机相对于总流量足够小。两条路线对称，所以均衡时各有 2000 辆车。

$$T_0=2000/100+45=65.$$

如果其中一条路线有更多车辆，它就会变慢，部分司机会改走另一条路线，直至两条路线的时间相等。

这种稳定状态叫 **Wardrop 均衡**：所有实际被采用的路线都具有相同的最小通行成本，任何一个微小的单独改道都不能获得更低成本。它是连续流量模型中个体最优的均衡概念。

## 03 · 建成捷径之后，为什么反而恶化？

新增 A → B，耗时为零。现在多了一条路线 S → A → B → T。

先假设大部分司机仍走原路线，那么捷径的耗时约为 20+0+20=40 分钟，显著低于原来的 65 分钟。每个司机都很自然地想走捷径。

然而，这条路线同时使用两条拥堵敏感道路。随着更多司机选择它，两段道路都会变慢。

如果 4000 辆车全都选择捷径：

$$T_1=4000/100+0+4000/100=80.$$

此时如果某位司机单独改走 S → A → T，耗时为 40+45=85 分钟；改走 S → B → T，同样为 85 分钟。于是没有人愿意单独离开捷径。

这个均衡不是偶然：无论流量怎样分布，每条拥堵路段最多承担 4000 辆车，耗时至多 40 分钟。经过捷径、选择这两段拥堵道路，总是比用其中一段再加一段 45 分钟固定道路更有吸引力。均衡因此集中到捷径。

| 指标 | 建路前 | 建路后 |
|---|---:|---:|
| 总需求（辆/小时） | 4000 | 4000 |
| 每辆车均衡耗时 | 65 分钟 | 80 分钟 |
| 每批车辆总耗时 | 260,000 车·分钟 | 320,000 车·分钟 |

每个人的时间增加了约 23.1%。没有人做错个人决策，但系统却变差了。

## 04 · 真正的机制：均衡不是最优

注意一个微妙的区别：新增道路并没有使原来的 65 分钟方案变得不可行。只要所有人仍按原来方式选路，就依然可以实现 65 分钟。

变差的是**无协调的个体最优所形成的均衡**，而非整个系统可达到的最优值。

司机考虑自己走某段道路需要多久，却不会自动承担自己增加拥堵给其他人带来的额外时间。这叫拥堵外部性。

例如，某道路的总通行时间成本为：

$$C(x)=x\ell(x)=x^2/100.$$

单个微小单位流量感受到的平均道路耗时是 x/100，但增加流量对总成本的边际影响是：

$$C'(x)=2x/100.$$

两者的差值 x/100，就是这一模型中的边际外部成本。用适当的拥堵价格或调度约束让决策者面对这部分成本，就有可能使个体激励与全局目标一致。

算法博弈论进一步用 **Price of Anarchy（无政府状态代价）** 衡量均衡相对于全局最优的性能损失：

$$\mathrm{PoA}=\frac{\text{最坏均衡的总成本}}{\text{全局最优总成本}}.$$

在经典非原子 selfish routing 模型中，当所有道路延迟都是非负仿射函数、目标为总延迟时，PoA 上界为 4/3。[Roughgarden 的研究概述](https://www.timroughgarden.org/overview.html)。这不是所有复杂系统的通用上界。该网络新增道路后的最优流量也不必完全等于旧网络的最优流量，因此 80/65 是建路前后均衡成本的比值，不能直接当作新增道路后精确的 PoA。

## 05 · 迁移到软件架构与多 Agent 系统

假设多个服务或 AI Agent 都拥有自行选择执行资源的能力。调度器根据当前预估延迟寻找最短执行路径，新增一条看起来更快的调用链。

如果这条调用链同时占用了两个原本分别由不同流量使用的共享瓶颈，就可能出现相似机制：每个 Agent 的局部判断都是合理的，但群体决策叠加后，两个共享资源同时进入拥塞状态。

这给架构设计提出了一个不同的问题：**不是每个执行者是否足够聪明，而是每个执行者的目标函数是否反映了对系统其他部分的影响。**

可考虑的设计包括根据共享资源负载动态调整成本、设置预算或并发限制、用协调器分配流量，以及在增加执行路径前模拟策略变化后的稳定流量分布。它们不保证任何真实系统一定改善，必须用实际负载和延迟函数验证。

这种思维同样适用于公共资源和组织协作：一个对本团队完全合理的资源申请，可能增加其他团队的等待时间。局部指标若没有体现这种代价，优化就可能产生系统性冲突。

## 06 · 与第一期连接：更多选择为何不总是更好？

第一期的 Blackwell 信息序说明：在一个标准决策者能够自由忽略额外信息、成本不变的模型里，增加信息不会降低最优期望效用。

今天却看到：多个自主决策者的可行路线增加后，均衡可能变差。

两者不矛盾。单个最优化者可以保留旧策略；多主体系统即便保留旧策略，也未必能够让每个人都愿意遵守它。**可行集扩大意味着全局最优不会变差，但不意味着自利均衡不会变差。**

下次考虑给系统增加一项能力时，不妨反问：我们评估的是新能力本身，还是所有参与者开始使用新能力之后的世界？

## 07 · 参考文献

- Dietrich Braess (1968); Dietrich Braess, Anna Nagurney, Tina Wakolbinger (2005). [On a Paradox of Traffic Planning](https://doi.org/10.1287/trsc.1050.0127). *Transportation Science*, 39(4), 446–450. 原始论文英译；[作者学术主页](https://homepage.ruhr-uni-bochum.de/dietrich.braess/) 亦提供资料。
- Tim Roughgarden, Éva Tardos (2002). [How Bad Is Selfish Routing?](https://doi.org/10.1145/506147.506153). *Journal of the ACM*, 49(2), 236–259. 经典自利路由与效率损失研究；[作者研究概述](https://www.timroughgarden.org/overview.html)。
- Tim Roughgarden (2005). [Selfish Routing and the Price of Anarchy](https://mitpress.mit.edu/9780262182430/selfish-routing-and-the-price-of-anarchy/). MIT Press. 系统性的延伸阅读。

## 08 · 认知检验

<form class="quiz" data-quiz>
<fieldset><legend>1. 新增一条道路，但旧路线和成本函数不变，固定需求下，哪项必然成立？</legend><label><input type="radio" name="Q1" value="A" required> A. 自利均衡的总成本一定下降</label><label><input type="radio" name="Q1" value="B"> B. 全局最优总成本不可能上升</label><label><input type="radio" name="Q1" value="C"> C. 所有司机都会更快</label><label><input type="radio" name="Q1" value="D"> D. 均衡必然等于全局最优</label></fieldset>
<fieldset><legend>2. 本文网络中若总需求改为每小时 3000 辆车，其余条件不变，新增零耗时捷径后的均衡通行时间是多少分钟？</legend><label><input type="number" name="Q2" min="0" step="any" required> 分钟</label></fieldset>
<fieldset><legend>3. 某共享资源延迟为 l(x)=x/100，当前流量 x=1000。若使用与边际拥堵外部成本等价的附加价格，以分钟计，应附加多少？</legend><label><input type="radio" name="Q3" value="A" required> A. 0</label><label><input type="radio" name="Q3" value="B"> B. 5</label><label><input type="radio" name="Q3" value="C"> C. 10</label><label><input type="radio" name="Q3" value="D"> D. 20</label></fieldset><button type="submit">整理我的答案</button><p class="result" role="status">答案不会上传或公开。</p></form>

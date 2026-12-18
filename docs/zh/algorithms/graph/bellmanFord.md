# Bellman-Ford 算法 (Bellman-Ford Algorithm)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bellman-Ford 算法是通过对全图所有边反复执行最多 V - 1 轮松弛操作，来求解带负权边有向图或无向图单源最短路径的经典动态规划型最短路算法，时间复杂度为 O(VE)，空间复杂度为 O(V)。它直接遍历平铺的边列表即可工作，无需任何优先队列或堆数据结构。

相比 Dijkstra 碰到负权边立刻翻车，Bellman-Ford 不仅稳稳支持任意负数边权，还能在第 V 轮额外扫描中精准揪出总权为负的「负权环」；只需把松弛轮数改成 K + 1 轮并搭配上一轮快照数组，还能直接解出「最多经 K 站中转的最便宜路线」。

互联网距离矢量路由协议 RIP、跨币种外汇套利环路探测、带中转上限的航旅比价系统以及芯片时序差分约束求解，背后全都有 Bellman-Ford 的身影。新手最先要吃透的核心直觉，是第 k 轮松弛精确锁定「最多经过 k 条边」的最短距离，因此无负环的 V 点图最多 V - 1 轮就能彻底收敛。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(VE)` | `O(V)` | `O(VE)` |

![Bellman-Ford 算法 Whiteboard Diagram](../../../../assets/whiteboard/bellmanFord-zh.jpg)

## 从补贴航段和汇率套利认清负权边

鱼皮研究跨国航线比价和外汇牌价时，遇到过两种挺魔幻的真实场景。

第一种场景是航司为了拉新航线，给某个冷门中转航段发了大额里程补贴券，算下来飞完这一段净花费竟然是负数。换句话说，多绕这一脚不但不加钱，总账单反而变低了！

第二种场景更刺激，在外汇市场里把美元换成欧元、欧元换成日元、日元再换回美元，如果三段汇率乘积大于 `1`，绕一圈就能空手套白狼赚差价。数学上只要给每段汇率取负对数 `-ln(rate)`，乘积大于 `1` 瞬间就变成了一条总和小于 `0` 的**负权环**！

碰到带负权边甚至可能藏着负权环的图，[Dijkstra 算法](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的贪心锁定会当场失灵，因为你永远没法保证远处不会突然杀出一条负数抄近道。这时候就该请出稳扎稳打、专治负权边和负权环的 **Bellman-Ford 算法**。

## 为什么偏偏要对全部边松弛 $V - 1$ 轮

Bellman-Ford 的做法极其朴实，压根不需要 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，直接拿一份 [边列表](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 就能开工。它只做一件事，把起点 `dist[start]` 设为 `0`、其余全设为无穷大 `∞`，然后把全图全部 $E$ 条边从头到尾挨个尝试松弛一遍，这件事连续重复执行 $V - 1$ 轮。

![V 个顶点的最短简单路径最多含 V - 1 条边，第 V 轮仍能松弛必因抽屉原理重复经过负权环](../../../../assets/whiteboard/bellmanFord-v-minus-1-negcycle-zh.jpg)

很多同学第一次看代码都会嘀咕，为什么偏偏是 $V - 1$ 轮，少一轮不行、多一轮又会怎样？

用抽屉原理和动态规划思维一秒就能看透。假设图里一共有 $V$ 个顶点，且起点可达范围内**不存在负权环**。那么从起点到任意顶点的最短路径一定是一条「不重复经过任何顶点的简单路径」，因为哪怕绕了正权环或零权环，去掉那个环只会更短或一样短。

一条经过全部 $V$ 个顶点的简单路径，最多也只能包含 **$V - 1$ 条边**！而 Bellman-Ford 每完整扫完一轮全部边，最短路径的精确信息至少向外向前推进 `1` 条边（就像按边数递推的动态规划，第 $k$ 轮结束时已经保证算出「最多经过 $k$ 条边」的最短距离）。所以跑满 $V - 1$ 轮之后，所有可达顶点的全局最短距离铁定已经尘埃落定！

**更妙的还在后头，只要在跑完 $V - 1$ 轮后再多扫一遍全部边（第 $V$ 轮），如果竟然还有哪条可达边能继续把 `dist[v]` 刷得更小，就说明出现了一条包含 $V$ 条边却比所有简单路径更短的路线。**根据抽屉原理，$V$ 条边串起 $V + 1$ 个位置必然重复经过了某个顶点，那条重复绕回来的环路总权一定是严格负数，负权环当场落网！

工程里还会顺手加一个叫做**提前终止（Early Stop）**的免费优化。如果某一轮把所有 $E$ 条边全扫完了，却一条边都没触发更新，说明全图距离早已提前收敛完毕，直接 `break` 跳出循环就能省掉后面大量白忙活。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最坏时间复杂度 | $O(VE)$ | 最多执行 $V - 1$ 轮全边松弛，每轮扫描 $E$ 条边 |
| 最好时间复杂度 | $O(E)$ | 配合提前终止标记，首轮或次轮收敛即刻退出 |
| 额外空间复杂度 | $O(V)$ | 仅需一维距离数组 `dist`（K 站快照版多开一份 `prev`） |
| 负权边支持 | 完美支持 | 不做贪心提前锁定，所有松弛机会均等保留 |
| 负权环检测 | 完美支持 | 第 $V$ 轮仍能松弛即铁证存在起点可达负权环 |

## 手算含负权边松弛与第 V 轮负环抓捕

拿一张 4 顶点（`V = 4`）、5 条边的有向带权图走一遍真实计算。边按顺序排列为 `(0->1, 4)`、`(0->2, 5)`、`(1->2, -3)`、`(2->3, 2)`、`(3->1, 1)`，从 `0` 号点出发，最多跑 `V - 1 = 3` 轮。

| 轮次 | 本轮依次触发的有效松弛 | 轮末 `dist [0, 1, 2, 3]` | 是否有更新 |
| --- | --- | --- | --- |
| 初始 | 仅起点已知 | `[0, ∞, ∞, ∞]` | — |
| 第 1 轮 | `0->1` 刷 `1=4`；`0->2` 刷 `2=5`；`1->2` 刷 `2=4-3=1`；`2->3` 刷 `3=1+2=3` | `[0, 4, 1, 3]` | 有更新 |
| 第 2 轮 | 逐条检查全部 5 条边，无一能把距离刷得更小 | `[0, 4, 1, 3]` | 无更新，提前 `break`！ |

你看，哪怕 `1 -> 2` 是一条权重 `-3` 的负权边，把直达 `0 -> 2` 的 `5` 一举压成 `1`，Bellman-Ford 在第 2 轮发现零更新便优雅早停，干脆算出准确答案 `[0, 4, 1, 3]`。

现在把 `3 -> 1` 的权重从 `+1` 偷偷改成 `-2`，制造出一个环 `1 -> 2 -> 3 -> 1`，总权等于 `-3 + 2 + (-2) = -3 < 0`。

- 第 1 轮末尾得到 `[0, 4, 1, 3]`，紧接着 `3 -> 1` 立刻把 `dist[1]` 刷成 `3 - 2 = 1`。
- 第 2 轮顺着负环绕第二圈，把 `dist[2]` 刷成 `-2`、`dist[3]` 刷成 `0`、`dist[1]` 刷成 `-2`。
- 第 3 轮绕第三圈继续猛跌，`dist` 降到 `[0, -5, -5, -3]`。
- 来到验证阶段的第 4 轮（第 $V$ 轮），一扫边 `1 -> 2 (-3)` 发现 `-5 + (-3) = -8 < -5` 居然还能继续缩小，负权环警报瞬间拉响！

## 真实工程里的四个 Bellman-Ford 落地战场

虽然 $O(VE)$ 看起来比堆优化 Dijkstra 慢，但在下面四个工业和金融领域里，Bellman-Ford 的独特数学性质无可替代。

互联网早期的 **RIP（路由信息协议）** 以及现代 BGP 距离矢量路由的理论根基就是分布式 Bellman-Ford。每台路由器根本拿不到全网完整拓扑图，它只需要每隔几十秒和直接相连的邻居交换距离表，收到邻居报价后用 `dist[v] = min(dist[v], cost(u, w) + dist_w[v])` 异步松弛，整个自治网络就会自动收敛出最短转发路径。

跨币种外汇与加密货币套利监控系统会实时拉取上百个交易对汇率，把每条兑换边权重设为 `-log(rate)`。每当系统定时跑一遍 Bellman-Ford，只要第 $V$ 轮抓住负权环，再沿着 `parent` 指针逆向绕回环内节点，就能立刻打印出「买 A 换 B 再换 C 换回 A 净赚千分之三」的完整套利路径！

航旅比价与跨境物流系统里的「**最多中转 K 次最便宜路线**」（对应面试超高频题 LeetCode 787）更是 Bellman-Ford 的独家主场。只要把外层循环次数严格卡死在 `K + 1` 轮，并在每轮松弛前克隆一份上一轮的距离快照 `prev`，就能精确算出受跳数约束的最低票价。

在芯片物理设计（VLSI 静态时序分析）和项目排期系统里，经常出现大量形如「任务 B 必须在任务 A 启动后至少 3 小时、至多 10 小时内开始」的不等式组，这叫做**差分约束系统**。把每条不等式 $x_v - x_u \le w$ 画成一条带权有向边 $u \to v$（权重 $w$），从超级源点跑 Bellman-Ford 不仅能算出满足全部约束的合法排期方案，还能通过负环检测第一时间发现排期要求互相矛盾无解！

## Bellman-Ford、Dijkstra 与 SPFA 怎么选

单源最短路三大主力各有各的舒适区，面试被问到三者选型时直接按下面逻辑回答稳拿高分。

只要确认边权全部非负（$w \ge 0$），毫不犹豫选小根堆版 [Dijkstra](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，$O((V + E) \log V)$ 稳定高速，不怕任何刁钻测试图。

只要图里含负权边、需要检测负权环，或者题目明确限制「最多经过 $K$ 站中转」，**Bellman-Ford** 是最稳健、边界最清晰的首选，写起来还直接吃 [边列表](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 不用额外建邻接表，详细差异可见 [Dijkstra vs Bellman-Ford 深度对比](https://algo.codefather.cn/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

如果在稀疏带负权图里嫌 $O(VE)$ 每轮全扫太浪费（比如最小费用最大流残量网络），可以进一步升级成队列按需松弛的 [SPFA 算法](https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，但要牢记 SPFA 最坏复杂度依然是 $O(VE)$，切忌把它用在非负权图里替代 Dijkstra。

## 动手实现负环检测标准版与 K 站中转快照版

下面我们亲手实现两套必考模板。第一套是带提前终止与负环检测的标准 Bellman-Ford；第二套是面试官最爱拿来考细节的「K 站中转防串层快照版」。

### 1、带提前终止与负环检测的标准 Bellman-Ford

阅读代码时重点看两处关键防护，判断松弛前务必先写 `if (dist[u] === Infinity) continue`，防止不可达节点加上负数后把 `Infinity` 错算成奇怪数值（在 C++/Java 里更会引发整数溢出！）；另外第 $V$ 轮检查专门负责返回 `hasNegativeCycle` 标志。

#### 💻 带提前终止与负环检测的标准 Bellman-Ford

<details open>
<summary><b>Python</b></summary>

```python
def bellman_ford(
    n: int, edges: list[tuple[int, int, int]], start: int
) -> tuple[list[float], bool]:
    dist = [float("inf")] * n
    dist[start] = 0

    for _ in range(n - 1):
        updated = False
        for u, v, w in edges:
            if dist[u] != float("inf") and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
        if not updated:
            break

    for u, v, w in edges:
        if dist[u] != float("inf") and dist[u] + w < dist[v]:
            return dist, True
    return dist, False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bellmanFord(n, edges, start) {
  const dist = new Array(n).fill(Infinity);
  dist[start] = 0;

  // 1) 最多松弛 n - 1 轮，配合提前终止标志省去无效扫描
  for (let round = 0; round < n - 1; round++) {
    let updated = false;
    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        updated = true;
      }
    }
    if (!updated) break;
  }

  // 2) 第 n 轮验证：若仍有可达边可松弛，证明存在负权环
  let hasNegativeCycle = false;
  for (const [u, v, w] of edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
      hasNegativeCycle = true;
      break;
    }
  }
  return { dist, hasNegativeCycle };
}

// 运行演示与自测
const normalNegEdges = [
  [0, 1, 4],
  [0, 2, 5],
  [1, 2, -3],
  [2, 3, 2],
  [3, 1, 1],
];
const cycleEdges = [
  [0, 1, 4],
  [0, 2, 5],
  [1, 2, -3],
  [2, 3, 2],
  [3, 1, -2], // 环 1 -> 2 -> 3 -> 1 总权 = -3 < 0
];

const r1 = bellmanFord(4, normalNegEdges, 0);
const r2 = bellmanFord(4, cycleEdges, 0);
console.log("含负边无负环:", r1);
console.log("含负权环检测:", r2);
const ok =
  !r1.hasNegativeCycle &&
  r1.dist.join(",") === "0,4,1,3" &&
  r2.hasNegativeCycle === true;
console.log(ok ? "✅ 标准 Bellman-Ford 与负环检测自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface BellmanFordResult {
  dist: number[];
  hasNegativeCycle: boolean;
}

export function bellmanFord(
  n: number,
  edges: [number, number, number][],
  start: number
): BellmanFordResult {
  const dist = new Array<number>(n).fill(Infinity);
  dist[start] = 0;

  for (let round = 0; round < n - 1; round++) {
    let updated = false;
    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        updated = true;
      }
    }
    if (!updated) break;
  }

  for (const [u, v, w] of edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
      return { dist, hasNegativeCycle: true };
    }
  }
  return { dist, hasNegativeCycle: false };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BellmanFord {
    public static long[] shortestPaths(int n, int[][] edges, int start) {
        long INF = Long.MAX_VALUE / 4;
        long[] dist = new long[n];
        Arrays.fill(dist, INF);
        dist[start] = 0;

        for (int round = 0; round < n - 1; round++) {
            boolean updated = false;
            for (int[] e : edges) {
                int u = e[0], v = e[1], w = e[2];
                if (dist[u] != INF && dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    updated = true;
                }
            }
            if (!updated) break;
        }

        for (int[] e : edges) {
            int u = e[0], v = e[1], w = e[2];
            if (dist[u] != INF && dist[u] + w < dist[v]) {
                return null; // 检测到起点可达负权环
            }
        }
        return dist;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <limits>
#include <tuple>
#include <utility>
#include <vector>

std::pair<std::vector<long long>, bool> bellmanFord(
    int n, const std::vector<std::tuple<int, int, int>>& edges, int start) {
    const long long INF = std::numeric_limits<long long>::max() / 4;
    std::vector<long long> dist(n, INF);
    dist[start] = 0;

    for (int round = 0; round < n - 1; ++round) {
        bool updated = false;
        for (auto [u, v, w] : edges) {
            if (dist[u] != INF && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                updated = true;
            }
        }
        if (!updated) break;
    }

    for (auto [u, v, w] : edges) {
        if (dist[u] != INF && dist[u] + w < dist[v]) {
            return {dist, true};
        }
    }
    return {dist, false};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

import "math"

type BFEdge struct{ U, V, W int }

func BellmanFord(n int, edges []BFEdge, start int) ([]int, bool) {
	const inf = math.MaxInt / 4
	dist := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[start] = 0

	for round := 0; round < n-1; round++ {
		updated := false
		for _, e := range edges {
			if dist[e.U] != inf && dist[e.U]+e.W < dist[e.V] {
				dist[e.V] = dist[e.U] + e.W
				updated = true
			}
		}
		if !updated {
			break
		}
	}

	for _, e := range edges {
		if dist[e.U] != inf && dist[e.U]+e.W < dist[e.V] {
			return dist, true
		}
	}
	return dist, false
}
```

</details>


跑通标准版后，接着拆解一个大厂面试里十个人有八个会写错的经典细节，**为什么做 K 站中转题（LC 787）必须克隆上一轮的 `prev` 快照数组？**

### 2、升级成防串层快照版（最多经 K 站最便宜航班）

假设航班是 `0 -> 1 (100)`、`1 -> 2 (100)`、`2 -> 3 (200)` 和 `1 -> 3 (600)`，要求从 `0` 飞到 `3` **最多中转 `K = 1` 站（也就是最多飞 `2` 条边）**。合法最便宜路线是 `0 -> 1 -> 3`（总价 `700`），而 `0 -> 1 -> 2 -> 3`（总价 `400`）经过了 `3` 条边、中转了 `2` 站，根本不合规！

![K 站中转题中原地改 dist 会导致单轮偷跑多条航段，每轮拷贝 prev 快照即可严格对齐步数](../../../../assets/whiteboard/bellmanFord-k-stops-snapshot-zh.jpg)

如果你在一轮循环里**原地修改 `dist`**，同一轮里先松弛 `0 -> 1` 改写了 `dist[1] = 100`，紧接着同一轮后面的 `1 -> 2` 立马读到了刚改好的 `dist[1] = 100` 顺势把 `dist[2]` 也改成了 `200`，相当于**一轮就偷走了两条边（串层了）**！

解决办法只有一行极其精妙的代码，每轮开始前先拷贝一份快照 `const prev = dist.slice()`，本轮读源点距离一律读 `prev[u]`，写新距离一律写 `dist[v]`，彻底锁死每一轮严格只推进 `1` 条边！运行下方代码亲自验收 `k = 1` 返回 `700`、`k = 2` 返回 `400` 的精确表现。

#### 💻 防串层快照版 Bellman-Ford（最多经 K 站最便宜航班 LC 787）

<details open>
<summary><b>Python</b></summary>

```python
def find_cheapest_price(
    n: int, flights: list[tuple[int, int, int]], src: int, dst: int, k: int
) -> int:
    dist = [float("inf")] * n
    dist[src] = 0

    for _ in range(k + 1):
        prev = dist.copy()
        updated = False
        for u, v, price in flights:
            if prev[u] != float("inf") and prev[u] + price < dist[v]:
                dist[v] = prev[u] + price
                updated = True
        if not updated:
            break

    return -1 if dist[dst] == float("inf") else int(dist[dst])
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findCheapestPrice(n, flights, src, dst, k) {
  let dist = new Array(n).fill(Infinity);
  dist[src] = 0;

  // 最多中转 k 站 = 最多飞 k + 1 段航程
  for (let round = 0; round <= k; round++) {
    // 关键：拷贝上一轮快照，防止单轮内串层连飞多段！
    const prev = dist.slice();
    let updated = false;
    for (const [u, v, price] of flights) {
      if (prev[u] !== Infinity && prev[u] + price < dist[v]) {
        dist[v] = prev[u] + price;
        updated = true;
      }
    }
    if (!updated) break;
  }
  return dist[dst] === Infinity ? -1 : dist[dst];
}

// 运行演示与自测（经典 LC 787 防串层测试用例）
const flights = [
  [0, 1, 100],
  [1, 2, 100],
  [2, 0, 100],
  [1, 3, 600],
  [2, 3, 200],
];
const k1Price = findCheapestPrice(4, flights, 0, 3, 1); // 最多 2 段：0->1->3 = 700
const k2Price = findCheapestPrice(4, flights, 0, 3, 2); // 最多 3 段：0->1->2->3 = 400
const k0Price = findCheapestPrice(4, flights, 0, 3, 0); // 直飞不可达：-1

console.log("k=0 直飞:", k0Price, "| k=1 (1站中转):", k1Price, "| k=2 (2站中转):", k2Price);
const ok = k0Price === -1 && k1Price === 700 && k2Price === 400;
console.log(ok ? "✅ 防串层快照版 K 站中转最短路自测通过" : "❌ 检查快照逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function findCheapestPrice(
  n: number,
  flights: [number, number, number][],
  src: number,
  dst: number,
  k: number
): number {
  const dist = new Array<number>(n).fill(Infinity);
  dist[src] = 0;

  for (let round = 0; round <= k; round++) {
    const prev = dist.slice();
    let updated = false;
    for (const [u, v, price] of flights) {
      if (prev[u] !== Infinity && prev[u] + price < dist[v]) {
        dist[v] = prev[u] + price;
        updated = true;
      }
    }
    if (!updated) break;
  }
  return dist[dst] === Infinity ? -1 : dist[dst];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class CheapestFlightsKStops {
    public static int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
        int INF = Integer.MAX_VALUE / 4;
        int[] dist = new int[n];
        Arrays.fill(dist, INF);
        dist[src] = 0;

        for (int round = 0; round <= k; round++) {
            int[] prev = dist.clone();
            boolean updated = false;
            for (int[] f : flights) {
                int u = f[0], v = f[1], price = f[2];
                if (prev[u] != INF && prev[u] + price < dist[v]) {
                    dist[v] = prev[u] + price;
                    updated = true;
                }
            }
            if (!updated) break;
        }
        return dist[dst] == INF ? -1 : dist[dst];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <limits>
#include <tuple>
#include <vector>

int findCheapestPrice(
    int n, const std::vector<std::tuple<int, int, int>>& flights,
    int src, int dst, int k) {
    const int INF = std::numeric_limits<int>::max() / 4;
    std::vector<int> dist(n, INF);
    dist[src] = 0;

    for (int round = 0; round <= k; ++round) {
        std::vector<int> prev = dist;
        bool updated = false;
        for (auto [u, v, price] : flights) {
            if (prev[u] != INF && prev[u] + price < dist[v]) {
                dist[v] = prev[u] + price;
                updated = true;
            }
        }
        if (!updated) break;
    }
    return dist[dst] == INF ? -1 : dist[dst];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

import "math"

func FindCheapestPrice(n int, flights [][3]int, src, dst, k int) int {
	const inf = math.MaxInt / 4
	dist := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[src] = 0

	for round := 0; round <= k; round++ {
		prev := make([]int, n)
		copy(prev, dist)
		updated := false
		for _, f := range flights {
			u, v, price := f[0], f[1], f[2]
			if prev[u] != inf && prev[u]+price < dist[v] {
				dist[v] = prev[u] + price
				updated = true
			}
		}
		if !updated {
			break
		}
	}
	if dist[dst] == inf {
		return -1
	}
	return dist[dst]
}
```

</details>


## 常见变种与下一步学习路线

掌握 Bellman-Ford 的松弛和快照思维后，还能顺着它摸到几款重量级图论进阶算法。

如果遇到全图不连通、需要检测**全图任意角落**（不只起点可达部分）是否存在负权环，只需要开局把所有顶点的 `dist` 全部初始化为 `0`（等价于建立一个虚拟超级源点用 `0` 权边连向所有点），再照常跑 $V$ 轮松弛就能把任何隐蔽角落的负环一网打尽！而在稀疏带负权图上需要求任意两点全源最短路时，**Johnson 算法**会先跑一次 Bellman-Ford 算出每个点的势能值 `h[v]`，用 `w' = w + h[u] - h[v]` 把所有负权边安全「洗白」成非负权，再对每个顶点跑小根堆 Dijkstra，把复杂度压到 $O(VE \log V)$，比 [Floyd-Warshall](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的 $O(V^3)$ 快出一大截。

推荐按下面三步继续深入图论最短路专题。

1. 马上学习 Bellman-Ford 的队列加速兄弟 [SPFA 算法](https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看只把刚变短的点塞进队列为什么在随机图上极快，又为什么会在构造网格图里翻车。
2. 对比一次算出任意两点距离的 [Floyd-Warshall 全源最短路](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。
3. 复习平铺存图的 [边列表](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [Dijkstra vs Bellman-Ford 深度对比](https://algo.codefather.cn/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，并去 LeetCode 亲手刷完 787 K 站中转内最便宜的航班。

## 配套 LeetCode 真题

- [#787 K 站中转内最便宜的航班（快照版经典）](https://leetcode.cn/problems/cheapest-flights-within-k-stops/) (Medium)
- [#743 网络延迟时间](https://leetcode.cn/problems/network-delay-time/) (Medium)
- [#1334 阈值距离内邻居最少的城市](https://leetcode.cn/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) (Medium)
- [#1514 概率最大的路径](https://leetcode.cn/problems/path-with-maximum-probability/) (Medium)

## 常见问题 (FAQ)

**Q: Bellman-Ford 算法为什么能处理负权边，而 Dijkstra 却不行？**

Dijkstra 每轮贪心地永久锁定当前距离最小的点，再也不回头修改它，一旦后续出现负权边抄近道就会错失正解。而 Bellman-Ford 不做任何提前锁定，每轮老老实实对全图所有边重新尝试松弛，最多重复 V - 1 轮，哪怕负权边藏在路径深处也一定会被逐轮传播并刷新到位。

**Q: Bellman-Ford 怎么利用第 V 轮松弛来判断图里有没有负权环？**

在不含负权环的 V 顶点图里，最短路不会重复经过同一顶点，边数上限是 V - 1 条，所以前 V - 1 轮结束时所有最短距离就已经完全定型。如果第 V 轮再扫一遍全边时还有某条边能把 dist[v] 变得更小，说明存在一条边数达到 V 的更短路径，必然重复经过某个节点形成总权为负的环路。

**Q: 怎么用 Bellman-Ford 解决外汇汇率套利检测问题？**

套利本质是找一个环路，使沿途汇率连乘积 r1 × r2 × ... × rk > 1。对不等式两边取自然对数再加负号，乘法瞬间转化为加法：(-ln r1) + (-ln r2) + ... + (-ln rk) < 0！只要把每个币种当顶点、把 -ln(rate) 当有向边权，跑一遍全图初始化为 0 的 Bellman-Ford 检测负权环即可抓出套利机会。

**Q: K 站中转最便宜航班（LC 787）为什么规定跑 K + 1 轮，且每轮要备份 prev 数组？**

中转 K 站意味着起点和终点之间最多插入 K 个中转城市，整条路线最多包含 K + 1 段航程（边），所以外层循环执行 K + 1 轮。备份 prev = dist.slice() 并在松弛时只读取 prev[u]，是为了严格保证每一轮最多只在上一轮路线的基础上多飞 1 段，防止同轮原地更新把后面好几段航程顺手连在一起算进去。

**Q: 给 Bellman-Ford 加上无更新提前终止（early stop）后，最坏时间复杂度会变好吗？**

提前终止在绝大多数普通稀疏图和随机边序上能省掉大量多余轮次，实际跑得快很多（最好只需 O(E)）；但最坏时间复杂度依然是 O(VE)。只要构造一条含 V 个顶点的长链并把边列表按从终点到起点的逆序排列，每一轮都只能老老实实往前推进 1 条边，依然必须跑满全部 V - 1 轮。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

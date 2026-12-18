# SPFA 最短路算法 (SPFA Algorithm)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

SPFA（Shortest Path Faster Algorithm，最短路快速算法）本质上是 Bellman-Ford 的队列优化版本，由西南交通大学段凡丁教授在 1994 年系统提出。它不再傻傻地每轮把全图所有边重扫一遍，而是维护一个队列与在队标记 inQueue，只对刚刚把距离刷短的节点继续向下游松弛邻居。

在随机稀疏带负权图上，SPFA 的平均运行速度极其惊人，经验复杂度接近 O(kE)（常数 k 通常很小），同时保留了 Bellman-Ford 支持负权边与检测负权环的全部能力。但它也有一道必须看清的软肋，遇到专门构造的网格图或菊花图时，节点会被反复重复入队，最坏复杂度依然会退化回 O(VE)。

最小费用最大流的负权残量网增广、稀疏差分约束系统校验、含返现补贴的稀疏路径优化与快速判负环，都是 SPFA 发挥威力的舞台。新手最先要牢记的防呆规则有两条：非负权图一律老实用 Dijkstra 绝不赌 SPFA，带负权图跑 SPFA 务必配上路径边数 count[v] >= V 的负环熔断器。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(kE) / O(VE)` | `O(V)` | `O(kE) / O(VE)` |

![SPFA 最短路算法 Whiteboard Diagram](../../../../assets/whiteboard/spfa-zh.jpg)

## 从按需传话看懂队列优化 Bellman-Ford

鱼皮在鱼厂搞了一次跨部门采购比价，需要把最新最低报价传遍所有关联小组。

如果照搬标准 [Bellman-Ford](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的做法，就像每个整点都把全公司十几个部门拉进大会议室挨个重问一遍「你那边最低价降了没」，哪怕九成的部门上一小时压根没收到任何新报价，也得陪着白跑一趟。

稍微聪明一点的传话规矩其实非常直白，**只有刚刚收到更低报价的小组，才有资格站出来通知自己的下游合作小组，价格根本没动过的小组安安静静待着别添乱！**

把这套「按需传话」搬进代码里，拿一个 [队列](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 专门装「距离刚刚变短、正准备通知邻居的顶点」，再配一个布尔数组 `inQueue` 防止同一个顶点在队列里排两遍重复占坑，就诞生了大名鼎鼎的 **SPFA 算法（Shortest Path Faster Algorithm）**。

## 为什么稀疏随机图极快，却会在网格图上翻车

在普通的随机稀疏图里，绝大多数顶点一生只需要进出队列 `2` 到 `3` 次就稳稳收敛，所以 SPFA 在稀疏带负权图上的实测速度接近 $O(kE)$（$k$ 是极小的常数），经常比暴力扫满 $V - 1$ 轮的 Bellman-Ford 快上几十倍！

![SPFA 在随机稀疏图上每点仅入队两三次接近线性，但在对抗构造网格图上反复重算退化回 O(VE)](../../../../assets/whiteboard/spfa-grid-degradation-zh.jpg)

可为什么算法圈里一直流传着「关于 SPFA，它死了」这句名梗呢？

原因特别现实，一点都不玄乎。在非负权图里，[Dijkstra](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 靠小根堆严格按距离从小到大锁死节点，无论出题人把图画得多刁钻，时间复杂度都死死锁在 $O((V + E) \log V)$ 绝不崩盘。

而 SPFA 用的是普通队列，没有任何全局最小顺序保证！如果恶意测试数据构造一张**宽网格图**或者**带长捷径的菊花图**，让某个远端节点的距离被十条不同绕路一次比一次小 `1` 地轮番刷新，这个节点以及它下游的整片子图就会被反复踢出队列、又反复重新塞回队列！

**一旦遇上这类专门针对队列顺序构造的卡常网格图，每个节点可能被重复入队上千次，SPFA 的时间复杂度当场从近似线性崩回 $O(VE)$，在十万级非负权路网里直接超时。**

我们把三位单源最短路选手放在一张表里摊开讲清，以后选型再也不会踩坑。

| 算法 | 边权支持 | 随机稀疏图表现 | 对抗网格图最坏表现 | 典型工程定位 |
| --- | --- | --- | --- | --- |
| [Dijkstra](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 仅非负权（$w \ge 0$） | $O((V + E) \log V)$ | 稳如磐石 $O((V + E) \log V)$ | 所有非负权图绝对首选 |
| [Bellman-Ford](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 任意实数 & 判负环 | $O(VE)$（早停常更快） | $O(VE)$ | 负权图稳健基准、K 站中转 |
| **SPFA** | 任意实数 & 判负环 | 极快，经验近似 $O(kE)$ | 退化回 $O(VE)$ | 费用流负权残量网、稀疏判负环 |

## 手算队列按需松弛与重复入队全过程

很多刚学 SPFA 的同学看了一眼代码直挠头，这长相跟 [BFS](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 几乎一模一样啊，到底差在哪？

![BFS 永久锁死 visited，而 SPFA 出队立刻将 inQueue 置 false，让节点 1 被负权边刷新后成功二次入队](../../../../assets/whiteboard/spfa-inqueue-reenqueue-zh.jpg)

**核心区别全在一个开关上，BFS 的 `visited` 是一次性锁死、终身不再入队，而 SPFA 的 `inQueue` 在节点出队那一刻会立刻清回 `false`，只要后面有人把它的距离刷得更短，这个节点完全可以再次排进队列！**

我们拿一张带负权边的 4 节点有向图现场走一遍，亲眼看节点 `1` 如何二次入队完成二次传播：边是 `0 -> [1:4, 2:5]`、`2 -> [1:-3]`、`1 -> [3:2]`、`3 -> []`。

| 步骤 | 队头弹出 `u`（清 `inQueue[u]=false`） | 松弛动作与 `dist` 刷新 | 新入队节点 | 当前 `dist [0,1,2,3]` | 队列内容 |
| --- | --- | --- | --- | --- | --- |
| 初始 | — | 起点 `0` 设 `0` 入队 | `0` | `[0, ∞, ∞, ∞]` | `[0]` |
| 第 1 步 | 弹出 `0` | 刷 `1 = 4`、`2 = 5` | `1, 2` | `[0, 4, 5, ∞]` | `[1, 2]` |
| 第 2 步 | 弹出 `1`（此刻 `inQueue[1]=false`） | 刷 `3 = 4 + 2 = 6` | `3` | `[0, 4, 5, 6]` | `[2, 3]` |
| 第 3 步 | 弹出 `2` | `2->1 (-3)` 算出 `5 - 3 = 2 < 4`！刷 `1 = 2` | `1` **再次入队！** | `[0, 2, 5, 6]` | `[3, 1]` |
| 第 4 步 | 弹出 `3` | `3` 无出边 | 无 | `[0, 2, 5, 6]` | `[1]` |
| 第 5 步 | 再次弹出 `1` | `1->3 (+2)` 算出 `2 + 2 = 4 < 6`！刷 `3 = 4` | `3` 再次入队 | `[0, 2, 5, 4]` | `[3]` |
| 第 6 步 | 再次弹出 `3` | `3` 无出边，队空结束 | 无 | `[0, 2, 5, 4]` | 空 |

盯住第 3 步和第 5 步。如果换作 BFS 的永久 `visited`，节点 `1` 在第 2 步出队后就彻底关门谢客了；正因为 SPFA 出队立刻重置 `inQueue[1] = false`，第 3 步发现负权抄近道后才能把 `1` 重新请回队列，顺势把 `3` 的距离从 `6` 刷新到真正的最短距离 `4`！

接着思考一个非常危险的边界，万一图里藏着一条**负权环**，节点在环里每绕一圈距离就变小一次、每次出队又重新入队，标准 SPFA 岂不是要永远死循环下去？

没错！所以工程级 SPFA 必须装上**负环熔断器**。最经典的有两招，第一招在纯 FIFO 队列里统计每个顶点的累计入队次数 `inQueueCount[v]`，一旦 `>= V` 就触发警报；第二招更狠也更精确，直接维护到达 `v` 的当前最短路径所包含的边数 `count[v] = count[u] + 1`！根据抽屉原理，无负环图里任何简单最短路径最多只含 `V - 1` 条边，**所以不管队列用普通 FIFO 还是下面要讲的 SLF 双端队列加速，只要出现 `count[v] >= V`，100% 实锤存在负权环，立刻熔断退出绝不误判！**

## 真实工程里的四个 SPFA 落地战场

虽然在正权图里早已被 Dijkstra 全面接管，但只要进入带负权边的稀疏专业领域，SPFA 至今依然非常能打。

最硬核的主场是**最小费用最大流（Min-Cost Max-Flow，简称 MCMF）**引擎。在物流配载、外卖骑手全局派单和云集群资源调度里，网络流残量图为了支持「反悔退流」，每一条正向费用边都必须配套一条**负权反向费用边**。普通 Dijkstra 面对负权反向边束手无策，而 SPFA 天然兼容负权边，成了每次在残量网里找最低费用增广路的最经典算法。

第二个战场是稀疏**差分约束系统**求解。面对几万条任务时间窗限制（例如微服务链路里各节点超时阈值约束），每个变量只跟少数几个上下游节点有关，构成典型的超稀疏带负权有向图。用 SPFA 既能在接近线性时间内算出可行解，又能借助 `count[v] >= V` 瞬间定位互相冲突的死锁约束。

第三个战场是带返现补贴、碳积分抵扣或回程顺路奖励的稀疏路由优化。这类业务图往往天然存在少量负权边且高度稀疏（平均出度很小），没有人为构造的恶意网格卡常，SPFA 跑起来比全边硬扫的 Bellman-Ford 快出一大截。

第四个战场是带负环实时告警的稀疏金融清结算与教学原型。相比 Bellman-Ford 必须老实扫全图边列表，SPFA 借助 `count[v] >= V` 常常在刚绕进负环一两圈时就第一时间熔断报警，响应延迟明显更低。

## SPFA、Bellman-Ford、Dijkstra 与 BFS 怎么区分

把这四个名字贴在一起对照，每条分界线其实都清清楚楚。

看它和 [BFS](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的差别，BFS 用于无权图且节点终身最多进队列一次；SPFA 用于带权图（含负权），节点只要距离变短就能反复重进队列。

看它和 [Bellman-Ford](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的差别，SPFA 本质上就是「只松弛活跃节点」的队列优化版 Bellman-Ford，两者能解决的问题范围完全一致，区别只在稀疏随机图里 SPFA 更快，而 K 站中转或极稠密图里 Bellman-Ford 更直接可控。

看它和 [Dijkstra](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的差别，牢记一条铁律：**只要图里所有边权全部非负，无脑上小根堆 Dijkstra，绝不要心存侥幸拿 SPFA 赌测试数据不会构造网格图卡你！** 只有明确存在负权边或需要检测负环时，才在 Bellman-Ford 和 SPFA 之间做选择，完整对比也可参考 [Dijkstra vs Bellman-Ford 深度对比](https://algo.codefather.cn/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现标准 SPFA 与防负环 SLF 加速版

下面我们分两步敲出干净可靠的 SPFA 模板。第一份是带 `inQueue` 去重标记的标准队列版；第二份升级成带 `count[v] >= V` 负环熔断器与 **SLF（Small Label First）双端队列启发式加速** 的进阶工程版。

### 1、带在队标记的标准队列版 SPFA

注意写法里依然坚持用递增 `head` 指针避开 JavaScript 的 `shift()` 性能陷阱，每次弹出 `u` 的第一时间把 `inQueue[u]` 重置为 `false`，松弛邻居 `v` 成功后再判断 `if (!inQueue[v])` 决定是否推进队列。

#### 💻 带在队去重标记的标准队列版 SPFA

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def spfa_standard(n: int, adj: list[list[tuple[int, int]]], start: int) -> list[float]:
    dist = [float("inf")] * n
    in_queue = [False] * n
    dist[start] = 0

    q = deque([start])
    in_queue[start] = True

    while q:
        u = q.popleft()
        in_queue[u] = False
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                if not in_queue[v]:
                    q.append(v)
                    in_queue[v] = True
    return dist
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function spfaStandard(n, adj, start) {
  const dist = new Array(n).fill(Infinity);
  const inQueue = new Array(n).fill(false);
  dist[start] = 0;

  const queue = [start];
  inQueue[start] = true;
  let head = 0;

  while (head < queue.length) {
    const u = queue[head++];
    inQueue[u] = false; // 出队立刻复位，允许后续被更短路径再次入队

    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        if (!inQueue[v]) {
          queue.push(v);
          inQueue[v] = true;
        }
      }
    }
  }
  return dist;
}

// 运行演示与自测：节点 1 先以 4 入队传播 3=6，再被负权边 2->1(-3) 刷成 2 二次入队传播 3=4
const negAdj = [
  [[1, 4], [2, 5]],
  [[3, 2]],
  [[1, -3]],
  [],
];
const dists = spfaStandard(4, negAdj, 0);
console.log("带负权边 SPFA 最短距离:", dists);
console.log(dists.join(",") === "0,2,5,4" ? "✅ 标准队列版 SPFA 自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function spfaStandard(
  n: number,
  adj: [number, number][][],
  start: number
): number[] {
  const dist = new Array<number>(n).fill(Infinity);
  const inQueue = new Array<boolean>(n).fill(false);
  dist[start] = 0;

  const queue: number[] = [start];
  inQueue[start] = true;
  let head = 0;

  while (head < queue.length) {
    const u = queue[head++];
    inQueue[u] = false;

    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        if (!inQueue[v]) {
          queue.push(v);
          inQueue[v] = true;
        }
      }
    }
  }
  return dist;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SpfaStandard {
    public static long[] shortestPaths(int n, List<int[]>[] adj, int start) {
        long INF = Long.MAX_VALUE / 4;
        long[] dist = new long[n];
        boolean[] inQueue = new boolean[n];
        Arrays.fill(dist, INF);
        dist[start] = 0;

        Queue<Integer> q = new ArrayDeque<>();
        q.offer(start);
        inQueue[start] = true;

        while (!q.isEmpty()) {
            int u = q.poll();
            inQueue[u] = false;
            for (int[] e : adj[u]) {
                int v = e[0], w = e[1];
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    if (!inQueue[v]) {
                        q.offer(v);
                        inQueue[v] = true;
                    }
                }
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
#include <queue>
#include <utility>
#include <vector>

std::vector<long long> spfaStandard(
    int n, const std::vector<std::vector<std::pair<int, int>>>& adj, int start) {
    const long long INF = std::numeric_limits<long long>::max() / 4;
    std::vector<long long> dist(n, INF);
    std::vector<bool> inQueue(n, false);
    dist[start] = 0;

    std::queue<int> q;
    q.push(start);
    inQueue[start] = true;

    while (!q.empty()) {
        int u = q.front();
        q.pop();
        inQueue[u] = false;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (!inQueue[v]) {
                    q.push(v);
                    inQueue[v] = true;
                }
            }
        }
    }
    return dist;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

import "math"

type SpfaEdge struct{ To, W int }

func SPFAStandard(n int, adj [][]SpfaEdge, start int) []int {
	const inf = math.MaxInt / 4
	dist := make([]int, n)
	inQueue := make([]bool, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[start] = 0
	q := []int{start}
	inQueue[start] = true

	for len(q) > 0 {
		u := q[0]
		q = q[1:]
		inQueue[u] = false
		for _, e := range adj[u] {
			if dist[u]+e.W < dist[e.To] {
				dist[e.To] = dist[u] + e.W
				if !inQueue[e.To] {
					q = append(q, e.To)
					inQueue[e.To] = true
				}
			}
		}
	}
	return dist
}
```

</details>


标准版一遇到负权环就会停不下来，而且普通 FIFO 队列有时会把距离很短的优质节点排在队尾干等。

### 2、升级成负环熔断与双端队列 SLF 优化版

我们在标准版基础上加上两项升级。第一项是维护当前最短路径边数 `count[v] = count[u] + 1`，一旦 `count[v] >= n` 立刻触发熔断返回 `hasNegativeCycle: true`，连长度为 `1` 的负自环也能一秒抓出。第二项是把普通队列换成 [双端队列](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 实现 **SLF（Small Label First）** 启发式优化：每当准备把新松弛的节点 `v` 入队时，如果发现 `dist[v]` 比当前队头节点的距离更小，直接把 `v` 插到**队头**优先展开，让更优路径更早扩散全图！

#### 💻 负环熔断（count >= V）与双端队列 SLF 加速版 SPFA

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def spfa_guarded_slf(
    n: int, adj: list[list[tuple[int, int]]], start: int
) -> tuple[list[float], bool]:
    dist = [float("inf")] * n
    in_queue = [False] * n
    count = [0] * n
    dist[start] = 0

    dq: deque[int] = deque([start])
    in_queue[start] = True

    while dq:
        u = dq.popleft()
        in_queue[u] = False
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                count[v] = count[u] + 1
                if count[v] >= n:
                    return [], True
                if not in_queue[v]:
                    if dq and dist[v] < dist[dq[0]]:
                        dq.appendleft(v)
                    else:
                        dq.append(v)
                    in_queue[v] = True
    return dist, False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class SpfaDeque {
  constructor() {
    this.items = new Map();
    this.front = 0;
    this.back = 0;
  }
  pushFront(val) { this.items.set(--this.front, val); }
  pushBack(val) { this.items.set(this.back++, val); }
  popFront() {
    const val = this.items.get(this.front);
    this.items.delete(this.front++);
    return val;
  }
  peekFront() { return this.items.get(this.front); }
  get size() { return this.back - this.front; }
}

function spfaGuardedSLF(n, adj, start) {
  const dist = new Array(n).fill(Infinity);
  const inQueue = new Array(n).fill(false);
  const count = new Array(n).fill(0); // 记录到达 v 的当前最短路径边数
  dist[start] = 0;

  const dq = new SpfaDeque();
  dq.pushBack(start);
  inQueue[start] = true;

  while (dq.size > 0) {
    const u = dq.popFront();
    inQueue[u] = false;

    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        count[v] = count[u] + 1;
        // 路径边数达到 n（V）立即熔断：100% 实锤存在起点可达负权环
        if (count[v] >= n) {
          return { dist: [], hasNegativeCycle: true };
        }
        if (!inQueue[v]) {
          // SLF 优化：距离比队头更短就插到队头优先传播
          if (dq.size > 0 && dist[v] < dist[dq.peekFront()]) {
            dq.pushFront(v);
          } else {
            dq.pushBack(v);
          }
          inQueue[v] = true;
        }
      }
    }
  }
  return { dist, hasNegativeCycle: false };
}

// 运行演示与自测
const safeAdj = [
  [[1, 4], [2, 5]],
  [[3, 2]],
  [[1, -3]],
  [],
];
const negCycleAdj = [
  [[1, 4], [2, 5]],
  [[2, -3]],
  [[3, 2]],
  [[1, -2]], // 1 -> 2 -> 3 -> 1 总权 = -3 < 0
];

const resSafe = spfaGuardedSLF(4, safeAdj, 0);
const resCycle = spfaGuardedSLF(4, negCycleAdj, 0);
console.log("无负环 SLF 结果:", resSafe);
console.log("负环熔断结果:", resCycle);
const ok =
  !resSafe.hasNegativeCycle &&
  resSafe.dist.join(",") === "0,2,5,4" &&
  resCycle.hasNegativeCycle === true;
console.log(ok ? "✅ 负环熔断与 SLF 加速版 SPFA 自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class SpfaDeque {
  private items = new Map<number, number>();
  private front = 0;
  private back = 0;
  pushFront(val: number): void { this.items.set(--this.front, val); }
  pushBack(val: number): void { this.items.set(this.back++, val); }
  popFront(): number {
    const val = this.items.get(this.front)!;
    this.items.delete(this.front++);
    return val;
  }
  peekFront(): number { return this.items.get(this.front)!; }
  get size(): number { return this.back - this.front; }
}

export function spfaGuardedSLF(
  n: number,
  adj: [number, number][][],
  start: number
): { dist: number[]; hasNegativeCycle: boolean } {
  const dist = new Array<number>(n).fill(Infinity);
  const inQueue = new Array<boolean>(n).fill(false);
  const count = new Array<number>(n).fill(0);
  dist[start] = 0;

  const dq = new SpfaDeque();
  dq.pushBack(start);
  inQueue[start] = true;

  while (dq.size > 0) {
    const u = dq.popFront();
    inQueue[u] = false;
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        count[v] = count[u] + 1;
        if (count[v] >= n) return { dist: [], hasNegativeCycle: true };
        if (!inQueue[v]) {
          if (dq.size > 0 && dist[v] < dist[dq.peekFront()]) dq.pushFront(v);
          else dq.pushBack(v);
          inQueue[v] = true;
        }
      }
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

public class SpfaGuardedSLF {
    public static long[] shortestPaths(int n, List<int[]>[] adj, int start) {
        long INF = Long.MAX_VALUE / 4;
        long[] dist = new long[n];
        boolean[] inQueue = new boolean[n];
        int[] count = new int[n];
        Arrays.fill(dist, INF);
        dist[start] = 0;

        Deque<Integer> dq = new ArrayDeque<>();
        dq.addLast(start);
        inQueue[start] = true;

        while (!dq.isEmpty()) {
            int u = dq.pollFirst();
            inQueue[u] = false;
            for (int[] e : adj[u]) {
                int v = e[0], w = e[1];
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    count[v] = count[u] + 1;
                    if (count[v] >= n) return null; // 负权环熔断
                    if (!inQueue[v]) {
                        if (!dq.isEmpty() && dist[v] < dist[dq.peekFirst()]) dq.addFirst(v);
                        else dq.addLast(v);
                        inQueue[v] = true;
                    }
                }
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
#include <deque>
#include <limits>
#include <utility>
#include <vector>

std::pair<std::vector<long long>, bool> spfaGuardedSLF(
    int n, const std::vector<std::vector<std::pair<int, int>>>& adj, int start) {
    const long long INF = std::numeric_limits<long long>::max() / 4;
    std::vector<long long> dist(n, INF);
    std::vector<bool> inQueue(n, false);
    std::vector<int> count(n, 0);
    dist[start] = 0;

    std::deque<int> dq;
    dq.push_back(start);
    inQueue[start] = true;

    while (!dq.empty()) {
        int u = dq.front();
        dq.pop_front();
        inQueue[u] = false;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                count[v] = count[u] + 1;
                if (count[v] >= n) return {{}, true};
                if (!inQueue[v]) {
                    if (!dq.empty() && dist[v] < dist[dq.front()]) dq.push_front(v);
                    else dq.push_back(v);
                    inQueue[v] = true;
                }
            }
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

import (
	"container/list"
	"math"
)

func SPFAGuardedSLF(n int, adj [][]SpfaEdge, start int) ([]int, bool) {
	const inf = math.MaxInt / 4
	dist := make([]int, n)
	inQueue := make([]bool, n)
	count := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[start] = 0

	dq := list.New()
	dq.PushBack(start)
	inQueue[start] = true

	for dq.Len() > 0 {
		u := dq.Remove(dq.Front()).(int)
		inQueue[u] = false
		for _, e := range adj[u] {
			if dist[u]+e.W < dist[e.To] {
				dist[e.To] = dist[u] + e.W
				count[e.To] = count[u] + 1
				if count[e.To] >= n {
					return nil, true
				}
				if !inQueue[e.To] {
					if dq.Len() > 0 && dist[e.To] < dist[dq.Front().Value.(int)] {
						dq.PushFront(e.To)
					} else {
						dq.PushBack(e.To)
					}
					inQueue[e.To] = true
				}
			}
		}
	}
	return dist, false
}
```

</details>


## 启发式优化局限与下一步学习路线

必须坦诚交代一句关于 SLF（小标签插队头）和 LLL（大标签放队尾）这类 SPFA 启发式优化的真相。它们确实能让绝大多数真实随机稀疏图跑得更快，但在严谨的算法理论上，针对 SLF 同样可以构造出让它退回 $O(VE)$ 的对抗输入。所以如果在生产系统或最小费用最大流里要求严格无退化最坏复杂度，工业界通常会先用一次 Bellman-Ford / SPFA 算好 Johnson 势能把边权转成非负，后续每轮增广改跑小根堆 Dijkstra（即 Primal-Dual 原始对偶算法）。

至此，从无权搜索到单源带权最短路的核心主线已经全部贯通，推荐沿着下面路线继续拓展你的图论版图。

1. 回头把 [Bellman-Ford 算法](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的代码放在一起对照，彻底巩固非负权 vs 负权、贪心锁定 vs 动态松弛的分水岭。
2. 迈向全源最短路 [Floyd-Warshall](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与网络流经典 [Edmonds-Karp 最大流](https://algo.codefather.cn/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看 SPFA 如何在最小费用最大流里发光发热。
3. 顺手研读 [Dijkstra vs Bellman-Ford 深度对比](https://algo.codefather.cn/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，并在 LeetCode 上用 SPFA 与 Dijkstra 分别实现一遍 743 网络延迟时间和 787 K 站中转内最便宜的航班，亲身体验两套引擎的手感差异。

## 配套 LeetCode 真题

- [#787 K 站中转内最便宜的航班](https://leetcode.cn/problems/cheapest-flights-within-k-stops/) (Medium)
- [#743 网络延迟时间](https://leetcode.cn/problems/network-delay-time/) (Medium)
- [#1368 使网格图至少有一条有效路径的最小代价](https://leetcode.cn/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/) (Hard)
- [#1631 最小体力消耗路径](https://leetcode.cn/problems/path-with-minimum-effort/) (Medium)

## 常见问题 (FAQ)

**Q: SPFA 到底和 Bellman-Ford 是什么关系，为什么叫队列优化版 Bellman-Ford？**

Bellman-Ford 每一轮不管顶点距离变没变，都把全图所有边重扫一遍。SPFA 观察到一个简单事实：只有上一轮距离刚刚变短的顶点 u，它的出边才有可能在接下来把邻居刷得更短。用队列专门追踪这些「刚变短的活跃节点」，本质上和 Bellman-Ford 执行相同的松弛逻辑，却砍掉了随机稀疏图里绝大多数无效边扫描。

**Q: 为什么圈内常说「非负权图不要用 SPFA，因为网格图能把它卡死」？**

SPFA 缺乏小根堆按距离全局排序的能力。在一张人为构造的网格图（或者带小权主链加大量大权捷径的菊花图）里，队列会先把较差的路径一路传遍整张网格，随后更优的路径到达后又把整张网格重新刷新一遍、再刷新一遍，导致每个顶点反复入队上百上千次，时间复杂度退化成 O(VE)，远输给稳守 O((V + E) log V) 的 Dijkstra。

**Q: 什么是 SPFA 的 SLF（Small Label First）双端队列优化？**

SLF 把 SPFA 的普通队列替换成双端队列：当邻居 v 被松弛且需要入队时，比较 dist[v] 和当前队头节点 front 的距离 dist[front]。如果 dist[v] < dist[front]，就把 v 直接插到队头优先出队，否则插到队尾。这让较小的距离更接近 Dijkstra 的贪心推进顺序，在绝大多数稀疏图上明显减少重复松弛次数（但理论上依然存在对抗退化案例）。

**Q: 既然非负权图都该用 Dijkstra，学习 SPFA 还有什么实战价值？**

只要图里天然存在负权边，Dijkstra 就无法直接上场，此时 SPFA 价值巨大。最典型的实战场景是最小费用最大流（残量网必带负权反向费用边）、稀疏差分约束系统校验，以及带负权补贴的稀疏图判负环，在这些场景里 SPFA 往往比朴素 Bellman-Ford 快上一个数量级。

**Q: 用 SPFA 判负环时，统计入队次数 inQueueCount[v] >= V 和统计路径边数 count[v] >= V 哪个更好？**

推荐优先使用路径边数 count[v] = count[u] + 1 >= V。因为只要一条最短路径包含的边数达到 V，由抽屉原理必然重复经过了某个节点构成负环，这种写法不仅常常比等同一个点入队满 V 次更早触发熔断，而且在结合 SLF 双端队列优化时也能保持 100% 严谨、绝不误报。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

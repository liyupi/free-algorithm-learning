# Dijkstra 最短路径 (Dijkstra's Algorithm)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Dijkstra 算法是求解「所有边权均为非负数」的加权有向图或无向图单源最短路径的经典贪心算法。配合二叉小根堆实现时，时间复杂度为 O((V + E) log V)，空间复杂度为 O(V + E)；在稠密图里也常用零依赖的朴素数组扫描版，时间复杂度为 O(V²)。

它的核心机制是每轮从尚未锁定的候选节点中挑出当前累计代价最小的顶点永久定案，再顺着它的所有出边尝试松弛邻居距离。因为所有边权都大于等于 0，后续经过更远节点的绕路绝不可能反超当前最小值，这也正是负权边会直接击穿 Dijkstra 的根本原因。

互联网骨干网 OSPF 路由协议、地图导航和网约车实时派单、云原生多机房低延迟回源调度，以及游戏与物流分拨路网规划，底层都离不开 Dijkstra。新手最先要掌握的实战技巧，就是出堆后立刻加上一行 if (d > dist[u]) continue 懒惰跳过堆里的过期旧记录。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O((V+E) log V)` | `O(V)` | `O((V+E) log V)` |

![Dijkstra 最短路径 Whiteboard Diagram](../../../../assets/whiteboard/dijkstra-zh.jpg)

## 从城际急件白板看懂为什么绕路更快

鱼皮帮朋友在城际急件调度中心盯了一天白板，任务是把一份加急合同从总部 `A`（节点 `0`）送到城市 `D`（节点 `3`）。

公路网里每条路段的耗时差别很大。从 `A` 直达 `C` 的老国道正在修路堵车，光走这一段就得花 `5` 分钟；可要是先从 `A` 拐到 `B`（只需 `2` 分钟），再从 `B` 切上快速路去 `C`（只需 `1` 分钟），虽然多经过了一个中转城市，总耗时反而只要 `3` 分钟！

普通 [BFS](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 到这里就彻底没辙了。BFS 只会傻傻数「经过了多少条边」，把只要 `1` 步的 `A -> C`（`5` 分钟）错当成最快路线，白白错过只要 `3` 分钟的 `A -> B -> C`。一旦图上的每条边带上了不同的**非负权重**（耗时、公里数或过路费），就轮到单源最短路的绝对主角 **Dijkstra 算法** 登场。

## 贪心锁定的数学底气与松弛操作

Dijkstra 的核心操作干净得只有两步。调度员先在白板上列一张距离表 `dist`，除了起点 `dist[A] = 0`，其余所有城市全部初始化为无穷大 `∞`。

![三节点负权反例：Dijkstra 提前锁定 B=2 后，再也无法修正 C -> B (-10) 带来的更优解 -5](../../../../assets/whiteboard/dijkstra-negative-counterexample-zh.jpg)

每一轮，算法从所有还没盖章定案的顶点里，挑出**当前 `dist` 最小**的节点 `u`，直接宣布 `dist[u]` 永久锁定、再也不变；紧接着检查 `u` 的每一条出边 `(u -> v, 权重 w)`，只要发现 `dist[u] + w < dist[v]`，立刻把 `dist[v]` 刷新成更小的数值，并顺手记下 `parent[v] = u`。这种「借道中转把距离压短」的动作，就叫做**松弛操作（Relaxation）**。

很多同学学到这里都会心存疑虑，凭什么敢在还没走完所有路的时候，就拍板宣布当前最小点 `u` 的距离已经永久最优、绝不会被后续绕路反超呢？

用反证法三句话就能把底气讲透。假设后来真的存在另一条更短的路线绕回 `u`，那这条路线从已锁定区域跨出来时，必然要经过某个此刻还没锁定的边界点 `x`。既然本轮我们挑中的是全局最小点 `u`，那就铁定满足 `dist[x] >= dist[u]`；再加上图里**所有剩余边权全部大于等于 `0`**，从 `x` 再往 `u` 走只会让距离保持不变或者越走越大，总耗时绝不可能小于 `dist[u]`！

**也正是这条反证推导，一秒揭穿了 Dijkstra 的死穴，图里绝对不能出现负权边。**

看一个 3 节点最小反例就彻底明白。设 `A -> B` 耗时 `2`、`A -> C` 耗时 `5`，偏偏 `C -> B` 是一条权重 `-10` 的负权边。Dijkstra 第一步看完 `(2, B)` 和 `(5, C)`，会毫不犹豫弹出 `B` 并永久锁定 `dist[B] = 2`；等后面轮到 `C` 出堆时才发现 `A -> C -> B` 总和只有 `5 + (-10) = -5`，可 `B` 早就盖章封板了！只要图里存在负权边，必须果断切换成 [Bellman-Ford](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [SPFA](https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

另外，不同底层实现会让 Dijkstra 的时间复杂度拉开明显差距，我们把三种常见版本汇总在一张表里方便选型。

| 实现方式 | 时间复杂度 | 空间复杂度 | 适用图特征 |
| --- | --- | --- | --- |
| 朴素数组扫描版 | $O(V^2)$ | $O(V)$ | 边数接近 $V^2$ 的小型稠密图，零堆依赖 |
| 二叉小根堆 + 懒惰删除 | $O((V + E) \log V)$ | $O(V + E)$ | 99% 稀疏图、路网和面试题的绝对主力 |
| 斐波那契堆（理论版） | $O(E + V \log V)$ | $O(V + E)$ | 理论最优，但指针常数太大，工程极少采用 |

## 手算四城公路网与堆懒惰删除细节

我们拿刚才那张 4 城有向带权图把小根堆版 Dijkstra 完整跑一遍。边是 `A(0) -> [B:2, C:5]`、`B(1) -> [C:1, D:6]`、`C(2) -> [D:2]`、`D(3) -> []`。小根堆 `pq` 按距离从小到大弹出 `[当前距离, 顶点]`。

![小根堆懒惰删除：松弛刷新 C 为 3 时直接入堆，旧记录 (5, C) 出堆时凭 d > dist(C) 一行跳过](../../../../assets/whiteboard/dijkstra-lazy-deletion-zh.jpg)

| 执行步骤 | 从小根堆弹出 | 是否过期跳过 | 松弛动作与前驱更新 | 最新 `dist [A,B,C,D]` | 堆内剩余候选记录 |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `(0, A)` | 有效，锁定 `A = 0` | 更新 `B = 2 (父 A)`，`C = 5 (父 A)` | `[0, 2, 5, ∞]` | `(2, B), (5, C)` |
| 第 2 步 | `(2, B)` | 有效，锁定 `B = 2` | `C: 2+1=3 < 5` 刷成 `3 (父 B)`；`D = 8 (父 B)` | `[0, 2, 3, 8]` | `(3, C), (5, C), (8, D)` |
| 第 3 步 | `(3, C)` | 有效，锁定 `C = 3` | `D: 3+2=5 < 8` 刷成 `5 (父 C)` | `[0, 2, 3, 5]` | `(5, C), (5, D), (8, D)` |
| 第 4 步 | `(5, C)` | `5 > dist[C](3)`，过期跳过！ | 不做任何边扫描 | `[0, 2, 3, 5]` | `(5, D), (8, D)` |
| 第 5 步 | `(5, D)` | 有效，锁定 `D = 5` | `D` 无出边 | `[0, 2, 3, 5]` | `(8, D)` |
| 第 6 步 | `(8, D)` | `8 > dist[D](5)`，过期跳过！ | 堆空，算法收工 | `[0, 2, 3, 5]` | 空 |

请把目光盯紧第 2 步、第 4 步和第 6 步。第 2 步把 `C` 的距离从 `5` 刷成 `3` 时，标准 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 并不支持 $O(\log V)$ 定点修改堆内部元素的键（`decrease-key`）。我们压根不用去堆里费劲找旧的 `(5, C)`，直接把更新后的 `(3, C)` 塞进去就行！

等到第 4 步那条过时的 `(5, C)` 浮到堆顶，一行极简的 `if (d > dist[u]) continue` 就能瞬间识别出它已经过时，直接丢掉跳过，绝不再重复扫一遍 `C` 的所有出边。这种**懒惰删除（Lazy Deletion）**让代码清爽一半，同时严格把堆内总入堆次数压在 $O(E)$ 以内、整体耗时守在 $O((V + E) \log V)$。

顺带沿着 `parent` 表从 `D` 一路倒推回 `A`（`D <- C <- B <- A`），翻转过来就拿到完整最快路线 `A -> B -> C -> D`（总耗时 `2 + 1 + 2 = 5` 分钟）。

## 真实工程里的四个 Dijkstra 落地战场

只要现实系统里出现「路网、延迟或成本全是正数，要算最低总开销」，Dijkstra 几乎永远坐在头把交椅上。

互联网底层最经典的落地案例是 **OSPF（开放最短路径优先）动态路由协议**。企业核心园区和运营商骨干网里的每一台路由器，都会同步一份全局链路状态数据库（把链路带宽倒数当成正权值），然后各自以自己为源点跑一遍 Dijkstra 算出最短路径树（SPF Tree），决定数据包下一跳该发往哪个网口。

高德、谷歌地图的路线规划与网约车实时派单系统，把城市交叉口抽象成顶点、把结合实时拥堵系数算出的通行秒数当成非负边权，以 Dijkstra 为核心底座（再叠加双向搜索、A* 估价与分层路网预处理），每天响应数亿次毫秒级寻路请求。

云原生分布式架构里的多地域流量调度与 CDN 智能回源，也会把跨机房探测到的实时 RTT 延迟、丢包惩罚和专线带宽资费合成正权重边，用 Dijkstra 动态挑选最低延迟的跨区转发路径，让海外或异地用户的请求避开拥塞节点。

物流仓网分拨与游戏 NPC 寻路同样少不了它。当电商仓库需要一次性算出从中心总仓发往全国几百个分拨网点的最低单件运费，或者游戏里需要在没有明确单一终点坐标时做「从玩家出发向四周计算行动消耗范围（如战棋游戏的高亮移动格）」，单源发散的 Dijkstra 跑一趟就能把全场所有点的精确代价表一次算清。

## 最短路家族横向对比怎么选不踩坑

图论里最短路算法足足有五个常客，面试官特别爱让你现场做技术选型，一张表直接帮你理清边界。

| 算法 | 求解类型 | 边权要求 | 典型时间复杂度 | 首选场景 |
| --- | --- | --- | --- | --- |
| [BFS](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 单源 | 全相等（无权） | $O(V + E)$ | 迷宫步数、社交跳数 |
| **Dijkstra** | 单源 | 非负权（$w \ge 0$） | $O((V + E) \log V)$ | 路网导航、网络延迟、正权图 |
| [Bellman-Ford](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 单源 | 允许负权 & 判负环 | $O(VE)$ | 含负权边、最多 K 站中转 |
| [SPFA](https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 单源 | 允许负权 & 判负环 | 稀疏均摊 $O(kE)$ / 最坏 $O(VE)$ | 费用流残量网、稀疏负权图 |
| [Floyd-Warshall](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 全源任意两点 | 允许负权（无负环） | $O(V^3)$ | 顶点数 $V \le 500$ 的稠密多源查询 |

想看更细致的面试对比维度，推荐直接翻阅 [Dijkstra vs Bellman-Ford 深度对比](https://algo.codefather.cn/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [Floyd vs Dijkstra 深度对比](https://algo.codefather.cn/compare/floyd-vs-dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。如果还已知终点二维坐标，可以顺势给 Dijkstra 加上启发式估价升级成 [A* 启发式寻路](https://algo.codefather.cn/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现稠密图数组版与小根堆路径还原版

我们按照「先看透骨架、再上生产小根堆」的节奏，分两步亲手实现 Dijkstra。

### 1、零依赖的 $O(V^2)$ 朴素数组版

在 JavaScript 里写入门题或者面对边数极多（$E \approx V^2$）的小型稠密图时，不需要手写堆结构，直接用一轮线性扫描挑出未锁定的最小距离点 `u` 就行。这段不到 25 行的代码能让你把「挑最小 → 锁定 → 松弛出边」三步核心逻辑看得一清二楚。

#### 💻 零依赖朴素数组版 Dijkstra（稠密图 O(V²)）

<details open>
<summary><b>Python</b></summary>

```python
def dijkstra_dense(n: int, adj: list[list[tuple[int, int]]], start: int) -> list[float]:
    dist = [float("inf")] * n
    locked = [False] * n
    dist[start] = 0

    for _ in range(n):
        u = -1
        for i in range(n):
            if not locked[i] and (u == -1 or dist[i] < dist[u]):
                u = i
        if u == -1 or dist[u] == float("inf"):
            break
        locked[u] = True
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    return dist
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function dijkstraDense(n, adj, start) {
  const dist = new Array(n).fill(Infinity);
  const locked = new Array(n).fill(false);
  dist[start] = 0;

  for (let step = 0; step < n; step++) {
    // 1) 在所有未锁定顶点中挑出当前距离最小的 u
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!locked[i] && (u === -1 || dist[i] < dist[u])) {
        u = i;
      }
    }
    if (u === -1 || dist[u] === Infinity) break;
    locked[u] = true; // 2) 非负权保证 u 的最短距离永久锁定

    // 3) 松弛 u 的全部出边
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
      }
    }
  }
  return dist;
}

// 运行演示与自测：0:A, 1:B, 2:C, 3:D
const courierAdj = [
  [[1, 2], [2, 5]],
  [[2, 1], [3, 6]],
  [[3, 2]],
  [],
];
const dists = dijkstraDense(4, courierAdj, 0);
console.log("从 A(0) 到各城最短耗时:", dists);
console.log(dists.join(",") === "0,2,3,5" ? "✅ 朴素数组版 Dijkstra 自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function dijkstraDense(
  n: number,
  adj: [number, number][][],
  start: number
): number[] {
  const dist = new Array<number>(n).fill(Infinity);
  const locked = new Array<boolean>(n).fill(false);
  dist[start] = 0;

  for (let step = 0; step < n; step++) {
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!locked[i] && (u === -1 || dist[i] < dist[u])) u = i;
    }
    if (u === -1 || dist[u] === Infinity) break;
    locked[u] = true;

    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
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

public class DijkstraDense {
    public static int[] shortestPaths(int n, List<int[]>[] adj, int start) {
        int[] dist = new int[n];
        boolean[] locked = new boolean[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[start] = 0;

        for (int step = 0; step < n; step++) {
            int u = -1;
            for (int i = 0; i < n; i++) {
                if (!locked[i] && (u == -1 || dist[i] < dist[u])) u = i;
            }
            if (u == -1 || dist[u] == Integer.MAX_VALUE) break;
            locked[u] = true;
            for (int[] e : adj[u]) {
                int v = e[0], w = e[1];
                if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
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
#include <utility>
#include <vector>

std::vector<int> dijkstraDense(
    int n, const std::vector<std::vector<std::pair<int, int>>>& adj, int start) {
    const int INF = std::numeric_limits<int>::max();
    std::vector<int> dist(n, INF);
    std::vector<bool> locked(n, false);
    dist[start] = 0;

    for (int step = 0; step < n; ++step) {
        int u = -1;
        for (int i = 0; i < n; ++i) {
            if (!locked[i] && (u == -1 || dist[i] < dist[u])) u = i;
        }
        if (u == -1 || dist[u] == INF) break;
        locked[u] = true;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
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

type WeightedEdge struct{ To, W int }

func DijkstraDense(n int, adj [][]WeightedEdge, start int) []int {
	dist := make([]int, n)
	locked := make([]bool, n)
	for i := range dist {
		dist[i] = math.MaxInt
	}
	dist[start] = 0

	for step := 0; step < n; step++ {
		u := -1
		for i := 0; i < n; i++ {
			if !locked[i] && (u == -1 || dist[i] < dist[u]) {
				u = i
			}
		}
		if u == -1 || dist[u] == math.MaxInt {
			break
		}
		locked[u] = true
		for _, e := range adj[u] {
			if dist[u]+e.W < dist[e.To] {
				dist[e.To] = dist[u] + e.W
			}
		}
	}
	return dist
}
```

</details>


一旦图规模涨到 `10,000` 个节点、`50,000` 条边（典型稀疏图），$O(V^2)$ 就要跑上亿次循环彻底超时，这时候就必须请出真正的二叉 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 了。

### 2、升级成工程级小根堆版与完整路径还原

下面这份模板在 JavaScript 和 TypeScript 里手写了简洁的 25 行真实二叉 `MinHeap`（千万别偷懒在循环里调 `queue.sort()`，那会让复杂度飙回 $O(EV \log V)$！），并完整加入了懒惰删除 `if (d > dist[u]) continue` 与 `parent` 最短路径还原。你可以点击「运行代码」观察 `A -> B -> C -> D` 路径还原和孤立点处理结果。

#### 💻 工程级二叉小根堆版 Dijkstra（含懒惰删除与路径还原）

<details open>
<summary><b>Python</b></summary>

```python
import heapq

def dijkstra_with_path(
    n: int, adj: list[list[tuple[int, int]]], start: int, target: int
) -> tuple[list[float], list[int]]:
    dist = [float("inf")] * n
    parent = [-1] * n
    dist[start] = 0
    pq: list[tuple[float, int]] = [(0, start)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue  # 跳过堆内过期记录
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                parent[v] = u
                heapq.heappush(pq, (dist[v], v))

    path: list[int] = []
    if dist[target] != float("inf"):
        cur = target
        while cur != -1:
            path.append(cur)
            cur = parent[cur]
        path.reverse()
    return dist, path
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MinHeap {
  constructor() { this.heap = []; }
  push(item) {
    this.heap.push(item);
    let i = this.heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.heap[p][0] <= this.heap[i][0]) break;
      [this.heap[p], this.heap[i]] = [this.heap[i], this.heap[p]];
      i = p;
    }
  }
  pop() {
    const top = this.heap[0];
    const lastItem = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = lastItem;
      let i = 0;
      const n = this.heap.length;
      while (true) {
        let l = 2 * i + 1, r = 2 * i + 2, best = i;
        if (l < n && this.heap[l][0] < this.heap[best][0]) best = l;
        if (r < n && this.heap[r][0] < this.heap[best][0]) best = r;
        if (best === i) break;
        [this.heap[i], this.heap[best]] = [this.heap[best], this.heap[i]];
        i = best;
      }
    }
    return top;
  }
  get size() { return this.heap.length; }
}

function dijkstraWithPath(n, adj, start, target) {
  const dist = new Array(n).fill(Infinity);
  const parent = new Array(n).fill(-1);
  dist[start] = 0;

  const pq = new MinHeap();
  pq.push([0, start]);

  while (pq.size > 0) {
    const [d, u] = pq.pop();
    if (d > dist[u]) continue; // 懒惰删除：瞬间过滤堆内过期旧记录
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        parent[v] = u;
        pq.push([dist[v], v]);
      }
    }
  }

  const path = [];
  if (dist[target] !== Infinity) {
    for (let cur = target; cur !== -1; cur = parent[cur]) path.push(cur);
    path.reverse();
  }
  return { dist, path };
}

// 运行演示与自测（额外加入孤立顶点 4 验证不可达处理）
const roadAdj = [
  [[1, 2], [2, 5]],
  [[2, 1], [3, 6]],
  [[3, 2]],
  [],
  [],
];
const res = dijkstraWithPath(5, roadAdj, 0, 3);
const isolated = dijkstraWithPath(5, roadAdj, 0, 4);
console.log("各点最短距离:", res.dist, "| 0 -> 3 完整路线:", res.path);
console.log("0 -> 4 (不可达) 路线:", isolated.path);
const ok =
  res.dist[3] === 5 &&
  res.path.join("->") === "0->1->2->3" &&
  isolated.dist[4] === Infinity &&
  isolated.path.length === 0;
console.log(ok ? "✅ 小根堆版 Dijkstra 与路径还原自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MinHeap {
  private heap: [number, number][] = [];
  push(item: [number, number]): void {
    this.heap.push(item);
    for (let i = this.heap.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (this.heap[p][0] <= this.heap[i][0]) break;
      [this.heap[p], this.heap[i]] = [this.heap[i], this.heap[p]];
      i = p;
    }
  }
  pop(): [number, number] {
    const top = this.heap[0];
    const tail = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = tail;
      for (let i = 0; ; ) {
        let l = 2 * i + 1, r = 2 * i + 2, b = i;
        if (l < this.heap.length && this.heap[l][0] < this.heap[b][0]) b = l;
        if (r < this.heap.length && this.heap[r][0] < this.heap[b][0]) b = r;
        if (b === i) break;
        [this.heap[i], this.heap[b]] = [this.heap[b], this.heap[i]];
        i = b;
      }
    }
    return top;
  }
  get size(): number { return this.heap.length; }
}

export function dijkstraWithPath(
  n: number,
  adj: [number, number][][],
  start: number,
  target: number
): { dist: number[]; path: number[] } {
  const dist = new Array<number>(n).fill(Infinity);
  const parent = new Array<number>(n).fill(-1);
  dist[start] = 0;
  const pq = new MinHeap();
  pq.push([0, start]);

  while (pq.size > 0) {
    const [d, u] = pq.pop();
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        parent[v] = u;
        pq.push([dist[v], v]);
      }
    }
  }

  const path: number[] = [];
  if (dist[target] !== Infinity) {
    for (let cur = target; cur !== -1; cur = parent[cur]) path.push(cur);
    path.reverse();
  }
  return { dist, path };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DijkstraHeap {
    public static List<Integer> shortestPath(
            int n, List<int[]>[] adj, int start, int target) {
        long[] dist = new long[n];
        int[] parent = new int[n];
        Arrays.fill(dist, Long.MAX_VALUE);
        Arrays.fill(parent, -1);
        dist[start] = 0;

        PriorityQueue<long[]> pq = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        pq.offer(new long[]{0, start});

        while (!pq.isEmpty()) {
            long[] top = pq.poll();
            long d = top[0];
            int u = (int) top[1];
            if (d > dist[u]) continue;
            for (int[] e : adj[u]) {
                int v = e[0], w = e[1];
                if (d + w < dist[v]) {
                    dist[v] = d + w;
                    parent[v] = u;
                    pq.offer(new long[]{dist[v], v});
                }
            }
        }

        LinkedList<Integer> path = new LinkedList<>();
        if (dist[target] != Long.MAX_VALUE) {
            for (int cur = target; cur != -1; cur = parent[cur]) path.addFirst(cur);
        }
        return path;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <limits>
#include <queue>
#include <utility>
#include <vector>

std::pair<std::vector<long long>, std::vector<int>> dijkstraWithPath(
    int n, const std::vector<std::vector<std::pair<int, int>>>& adj, int start, int target) {
    const long long INF = std::numeric_limits<long long>::max();
    std::vector<long long> dist(n, INF);
    std::vector<int> parent(n, -1);
    dist[start] = 0;

    using P = std::pair<long long, int>;
    std::priority_queue<P, std::vector<P>, std::greater<P>> pq;
    pq.push({0, start});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                parent[v] = u;
                pq.push({dist[v], v});
            }
        }
    }

    std::vector<int> path;
    if (dist[target] != INF) {
        for (int cur = target; cur != -1; cur = parent[cur]) path.push_back(cur);
        std::reverse(path.begin(), path.end());
    }
    return {dist, path};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

import (
	"container/heap"
	"math"
)

type HeapEdge struct{ To, W int }
type HeapItem struct{ Dist, Node int }
type MinPQ []HeapItem

func (p MinPQ) Len() int           { return len(p) }
func (p MinPQ) Less(i, j int) bool { return p[i].Dist < p[j].Dist }
func (p MinPQ) Swap(i, j int)      { p[i], p[j] = p[j], p[i] }
func (p *MinPQ) Push(x any)        { *p = append(*p, x.(HeapItem)) }
func (p *MinPQ) Pop() any          { old := *p; x := old[len(old)-1]; *p = old[:len(old)-1]; return x }

func DijkstraWithPath(n int, adj [][]HeapEdge, start, target int) ([]int, []int) {
	dist := make([]int, n)
	parent := make([]int, n)
	for i := range dist {
		dist[i] = math.MaxInt
		parent[i] = -1
	}
	dist[start] = 0
	pq := &MinPQ{{0, start}}
	heap.Init(pq)

	for pq.Len() > 0 {
		cur := heap.Pop(pq).(HeapItem)
		if cur.Dist > dist[cur.Node] {
			continue
		}
		for _, e := range adj[cur.Node] {
			if nd := cur.Dist + e.W; nd < dist[e.To] {
				dist[e.To] = nd
				parent[e.To] = cur.Node
				heap.Push(pq, HeapItem{nd, e.To})
			}
		}
	}

	var path []int
	if dist[target] != math.MaxInt {
		for cur := target; cur != -1; cur = parent[cur] {
			path = append(path, cur)
		}
		for l, r := 0, len(path)-1; l < r; l, r = l+1, r-1 {
			path[l], path[r] = path[r], path[l]
		}
	}
	return dist, path
}
```

</details>


## 广义单调 Dijkstra 变种与下一步学习路线

大厂算法面试经常会把 Dijkstra 包装得「看着不像求距离」，其实只要把它的数学本质看穿，就能瞬间识破变种。

Dijkstra 真正依赖的底气并不局限于「边权做加法」，核心全在**「每多延伸一条边，路径的综合代价绝不会变得更优」**这条单调性公理！所以遇到「最小体力消耗路径（LC 1631，路径代价定义为沿途最大高度差 `max(effort, |h1 - h2|)`）」时，多走一步高度差只会维持不变或更大，照样跑小根堆 Dijkstra；遇到「概率最大的路径（LC 1514，边权是 `[0, 1]` 的成功概率，连乘只会越来越小）」，把小根堆换成大根堆，照样完美套用 Dijkstra 模板！

还有一类高阶变种叫**分层图 Dijkstra**，比如「你手里有 `k` 张免费通行券，求起点到终点最低花费」。只需要把状态节点从单纯的 `u` 扩充成二元组 `(u, 剩余券数)`，原封不动跑堆优化 Dijkstra 就能一口气拿下。

趁热打铁，推荐沿着这条路线继续打通整个最短路家族。

1. 马上学习能驯服负权边和负权环的 [Bellman-Ford 算法](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲手补齐 Dijkstra 的唯一盲区。
2. 对比带启发式估价函数的 [A* 启发式寻路](https://algo.codefather.cn/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和一次求任意两点距离的 [Floyd-Warshall](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。
3. 如果对堆底层的上浮下沉还不够熟，顺手复习 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [Dijkstra vs Bellman-Ford 深度对比](https://algo.codefather.cn/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再去 LeetCode 亲手拿下 743 网络延迟时间与 1631 最小体力消耗路径。

## 配套 LeetCode 真题

- [#743 网络延迟时间（Dijkstra 模板题）](https://leetcode.cn/problems/network-delay-time/) (Medium)
- [#1631 最小体力消耗路径](https://leetcode.cn/problems/path-with-minimum-effort/) (Medium)
- [#1514 概率最大的路径（大根堆变形）](https://leetcode.cn/problems/path-with-maximum-probability/) (Medium)
- [#778 水位上升的泳池中游泳](https://leetcode.cn/problems/swim-in-rising-water/) (Hard)
- [#1976 到达目的地的方案数](https://leetcode.cn/problems/number-of-ways-to-arrive-at-destination/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么 Dijkstra 算法不能处理带负权边的图，即使图里没有负权环也不行？**

Dijkstra 依赖「当前未锁定节点中距离最小的 u 绝不可能再被其他未锁定节点绕路刷新」这条贪心公理。只要存在哪怕一条负权边，一个此刻距离更远的节点 C 经过负权边指向 B 后，总距离就能瞬间跌破 B 早已锁定的旧值。因此哪怕全图无环、无负环，只要含负权边就必须换用 Bellman-Ford 或 SPFA。

**Q: 为什么优先队列版 Dijkstra 不需要像 BFS 那样写 visited 数组，只靠 if (d > dist[u]) continue 就够了？**

在非负权图里，每个节点 u 首次以最小距离 dist[u] 弹出后，后续再也不会有更小的距离刷低 dist[u]，而堆里先前残留的过期记录全部满足 d > dist[u]，会被直接跳过。唯一微小的边界是如果图里有大量 0 权边导致同一最小距离被推入多次，额外加一个 locked[u] 布尔数组可以连 d === dist[u] 的重复项也一并跳过。

**Q: 如果只关心起点到某一个特定终点 target 的最短距离，Dijkstra 能不能提前结束？**

可以！当小根堆弹出的节点刚好是 u === target 且通过了过期检查时，dist[target] 就已经永久锁定为全局最短距离，可以直接 return dist[target]。切记不能在「刚松弛发现 target 准备入堆」的时候提前返回，因为此时可能还有经过其他节点的更短路径尚未松弛到 target。

**Q: 堆优化版 Dijkstra（O((V+E) log V)）和朴素数组版（O(V²)）实际该怎么选？**

现实路网和绝大多数算法题都是稀疏图（边数 E 与顶点数 V 同阶），堆优化版的 O((V + E) log V) 远胜 O(V²)。但遇到顶点数较小且几乎任意两点都有边的极稠密图（E ≈ V²）时，堆优化版退化为 O(V² log V)，反而不如零堆开销、缓存友好的朴素数组版 O(V²) 跑得快。

**Q: 像最小体力消耗路径（LC 1631）不是边权求和，为什么也能套 Dijkstra？**

Dijkstra 的核心公理是路径代价单调不减，并非一定要做加法。LC 1631 定义路径代价为沿途相邻高度差的最大值，每多走一条边这个最大值只可能保持不变或变大，完美满足单调性；同理，LC 1514 求最大成功概率时，[0, 1] 之间的概率连乘单调不增，换成大根堆即可无缝复用。

**Q: 怎样在 Dijkstra 跑完后还原出起点到终点的具体路径节点列表？**

额外开辟一个长度为 n、初值全为 -1 的前驱数组 parent。每当边 u -> v 松弛成功（d + w < dist[v]）更新 dist[v] 时，顺手写一句 parent[v] = u。算法结束后先确认 dist[target] 不是无穷大，再从 target 出发循环沿着 cur = parent[cur] 回溯直到 -1，把结果数组反转即可得到完整路径。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# Dijkstra 最短路径 (Dijkstra's Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Dijkstra 最短路径（Dijkstra's Algorithm），导航软件背后的核心寻路算法，借助小根堆每次松弛当前最近节点，O((V+E) log V) 求非负权最短路。它的典型时间复杂度为 O((V+E) log V)，空间复杂度为 O(V)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O((V+E) log V)` | `O(V)` | `O((V+E) log V)` |

![Dijkstra 最短路径 Whiteboard Diagram](../../../../assets/whiteboard/dijkstra-zh.jpg)

## 绕远路反而更快

鱼皮帮朋友在城际急件中心盯调度白板，要把一份加急文件从总部 `A`（节点 `0`）送到城市 `D`（节点 `3`）。

公路网里每条路的路况差别很大。从 `A` 直达 `C` 路段堵车要 `5` 分钟；可先从 `A` 开到 `B` 只要 `2` 分钟，再从 `B` 拐去 `C` 只要 `1` 分钟，绕一脚总耗时反而只要 `3` 分钟！

普通 BFS 在这里彻底失灵了，它只会傻傻数「经过了几条边」，会把只要 `1` 条边的 `A -> C`（`5` 分钟）错认成最快路线，白白错过只要 `3` 分钟的 `A -> B -> C`。一旦地图的边带上了不同的**非负权重**（耗时、距离或过路费），就轮到最短路主角 **Dijkstra 算法** 上场了。

## 锁定最近点再松弛邻居

Dijkstra 的核心做法带着一股果断的贪心味。调度员在白板上维护一张距离表 `dist`，记下目前已知从起点到每个城市的最短耗时，刚开始除了起点 `dist[A] = 0`，其余全标为无穷大 `∞`。

接下来每轮只做两件事。先从所有还没盖章定案的候选记录里，挑出**当前总耗时最小**的节点 `u`，直接宣布它的最短距离永久锁定。

紧接着顺着 `u` 出发的所有道路 `(u -> v, 耗时 w)`，逐个试算「经由 `u` 中转去 `v`」会不会更快。只要发现 `dist[u] + w < dist[v]`，立刻把白板上的 `dist[v]` 刷新成更小的值，并把新记录塞进小根堆。这种发现更短绕行路线就刷新距离的动作，在图论里叫做**松弛操作（Relaxation）**。

## 手算四城公路网最短路

我们把下面这张 4 节点有向带权图走一遍（和下方可运行沙盒代码完全一致），路线是 `A(0) -> B(1):2, C(2):5`，`B(1) -> C(2):1, D(3):6`，`C(2) -> D(3):2`。看看小根堆 `pq`（存放 `[当前距离, 节点]`）怎么一步步算出最终距离。

| 步骤 | 从小根堆弹出 | 是否过期跳过 | 松弛操作与距离更新 | 更新后的 `dist`（`A,B,C,D`） | 堆内剩余记录 |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `(0, A)` | 有效，锁定 `A = 0` | 更新 `B = 2`，`C = 5` | `[0, 2, 5, ∞]` | `(2, B), (5, C)` |
| 第 2 步 | `(2, B)` | 有效，锁定 `B = 2` | `C: 2+1=3 < 5` 刷新为 `3`；`D: 2+6=8` | `[0, 2, 3, 8]` | `(3, C), (5, C), (8, D)` |
| 第 3 步 | `(3, C)` | 有效，锁定 `C = 3` | `D: 3+2=5 < 8` 刷新为 `5` | `[0, 2, 3, 5]` | `(5, C), (5, D), (8, D)` |
| 第 4 步 | `(5, C)` | `5 > dist[C](3)`，过期跳过！ | 无 | `[0, 2, 3, 5]` | `(5, D), (8, D)` |
| 第 5 步 | `(5, D)` | 有效，锁定 `D = 5` | `D` 无出边 | `[0, 2, 3, 5]` | `(8, D)` |
| 第 6 步 | `(8, D)` | `8 > dist[D](5)`，过期跳过！ | 堆空，算法结束 | `[0, 2, 3, 5]` | 空 |

重点看第 4 步和第 6 步。第 2 步把 `C` 从 `5` 刷成 `3` 时，我们没费劲去堆里翻找删除旧的 `(5, C)`，而是直接把新的 `(3, C)` 塞进去；等后面旧的 `(5, C)` 浮出堆顶，一行 `if (d > dist[u]) continue` 就把它干脆地过滤掉了！

这种**懒惰删除（Lazy Deletion）**让手写堆的代码直接短了一半，时间复杂度依然稳稳守在 $O((V + E) \log V)$。

## 必须守住的两条底线

第一条底线是**图里绝不能有负权边**。拿一个 3 节点小反例一秒就能拆穿它。假设 `A -> B` 耗时 `2`，`A -> C` 耗时 `5`，可 `C -> B` 竟然有一条权重 `-10` 的负权边。

Dijkstra 第一步弹出 `A` 后，面对 `(2, B)` 和 `(5, C)`，会毫不犹豫先弹出 `B` 并永久锁定 `dist[B] = 2`。等后面访问 `C` 才发现走 `A -> C -> B` 只要 `5 + (-10) = -5`，可 `B` 早就盖章定案了！碰到带负权边的图，请果断切换 **Bellman-Ford** 或 **SPFA** 算法。

第二条底线是**务必用真正的二叉小根堆**。有些入门代码在 JavaScript 里每往队列塞一个元素就顺手调一次 `queue.sort()`，复杂度直接跌到 $O(E V \log V)$，图稍大一点必然超时。参考下方写好的轻量级 `MinHeap`，短短二十多行就能换来真正的 $O(\log V)$ 堆性能。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
import heapq

def dijkstra(n: int, adj: list[list[tuple[int, int]]], start: int) -> list[float]:
    dist = [float("inf")] * n
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 真正 O((V + E) log V) 二叉小根堆实现（绝不用 Array.sort 凑合！）
class MinHeap {
  constructor() { this.a = []; }
  push(item) {
    this.a.push(item);
    let i = this.a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.a[p][0] <= this.a[i][0]) break;
      [this.a[p], this.a[i]] = [this.a[i], this.a[p]];
      i = p;
    }
  }
  pop() {
    const top = this.a[0];
    const last = this.a.pop();
    if (this.a.length) {
      this.a[0] = last;
      let i = 0, n = this.a.length;
      while (true) {
        let l = 2 * i + 1, r = 2 * i + 2, best = i;
        if (l < n && this.a[l][0] < this.a[best][0]) best = l;
        if (r < n && this.a[r][0] < this.a[best][0]) best = r;
        if (best === i) break;
        [this.a[i], this.a[best]] = [this.a[best], this.a[i]];
        i = best;
      }
    }
    return top;
  }
  get size() { return this.a.length; }
}

function dijkstra(n, adj, start) {
  const dist = new Array(n).fill(Infinity);
  dist[start] = 0;
  const pq = new MinHeap();
  pq.push([0, start]);

  while (pq.size > 0) {
    const [d, u] = pq.pop();
    if (d > dist[u]) continue; // 跳过堆中过期记录
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        pq.push([dist[v], v]);
      }
    }
  }
  return dist;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function dijkstra(n: number, adj: [number, number][][], start: number): number[] {
  const dist = new Array<number>(n).fill(Infinity);
  dist[start] = 0;
  const heap: [number, number][] = [[0, start]];
  const push = (item: [number, number]) => {
    heap.push(item);
    for (let i = heap.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = (): [number, number] => {
    const top = heap[0], last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ; ) {
        let l = 2 * i + 1, r = 2 * i + 2, b = i;
        if (l < heap.length && heap[l][0] < heap[b][0]) b = l;
        if (r < heap.length && heap[r][0] < heap[b][0]) b = r;
        if (b === i) break;
        [heap[i], heap[b]] = [heap[b], heap[i]];
        i = b;
      }
    }
    return top;
  };
  while (heap.length) {
    const [d, u] = pop();
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        push([dist[v], v]);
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

public class Dijkstra {
    public static int[] shortestPath(int n, List<int[]>[] adj, int start) {
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[start] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.offer(new int[]{0, start});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d > dist[u]) continue;
            for (int[] edge : adj[u]) {
                int v = edge[0], w = edge[1];
                if (d + w < dist[v]) {
                    dist[v] = d + w;
                    pq.offer(new int[]{dist[v], v});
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
#include <vector>
#include <queue>
#include <limits>

std::vector<int> dijkstra(int n, const std::vector<std::vector<std::pair<int, int>>>& adj, int start) {
    const int INF = std::numeric_limits<int>::max();
    std::vector<int> dist(n, INF);
    dist[start] = 0;
    using P = std::pair<int, int>;
    std::priority_queue<P, std::vector<P>, std::greater<P>> pq;
    pq.push({0, start});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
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

import (
	"container/heap"
	"math"
)

type Edge struct{ To, W int }
type Item struct{ Dist, Node int }
type PQ []Item

func (p PQ) Len() int           { return len(p) }
func (p PQ) Less(i, j int) bool { return p[i].Dist < p[j].Dist }
func (p PQ) Swap(i, j int)      { p[i], p[j] = p[j], p[i] }
func (p *PQ) Push(x any)        { *p = append(*p, x.(Item)) }
func (p *PQ) Pop() any          { old := *p; x := old[len(old)-1]; *p = old[:len(old)-1]; return x }

func Dijkstra(n int, adj [][]Edge, start int) []int {
	dist := make([]int, n)
	for i := range dist { dist[i] = math.MaxInt }
	dist[start] = 0
	pq := &PQ{{0, start}}
	heap.Init(pq)
	for pq.Len() > 0 {
		cur := heap.Pop(pq).(Item)
		if cur.Dist > dist[cur.Node] { continue }
		for _, e := range adj[cur.Node] {
			if nd := cur.Dist + e.W; nd < dist[e.To] {
				dist[e.To] = nd
				heap.Push(pq, Item{nd, e.To})
			}
		}
	}
	return dist
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
/* Dense-graph O(V^2) Dijkstra in C */
#include <limits.h>

void dijkstraMatrix(int n, int w[][64], int start, int dist[]) {
    int vis[64] = {0};
    for (int i = 0; i < n; i++) dist[i] = INT_MAX;
    dist[start] = 0;
    for (int k = 0; k < n; k++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!vis[i] && (u == -1 || dist[i] < dist[u])) u = i;
        if (u == -1 || dist[u] == INT_MAX) break;
        vis[u] = 1;
        for (int v = 0; v < n; v++)
            if (w[u][v] > 0 && dist[u] + w[u][v] < dist[v])
                dist[v] = dist[u] + w[u][v];
    }
}
```

</details>

## 配套 LeetCode 真题

- [#743 网络延迟时间](https://leetcode.cn/problems/network-delay-time/) (Medium)
- [#1631 最小体力消耗路径](https://leetcode.cn/problems/path-with-minimum-effort/) (Medium)
- [#1514 概率最大的路径](https://leetcode.cn/problems/path-with-maximum-probability/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么 Dijkstra 算法不能处理带有负权边的图？能举一个最小反例吗？**

Dijkstra 敢在弹出当前距离最小节点 u 时直接永久锁定它的答案，依赖的前提是「后续经过任何其他路径只会让距离越走越大（非负权）」。看 3 点反例：A->B 权重 2，A->C 权重 5，C->B 权重 -10。算法第一步就锁定了 dist[B] = 2，之后再经过 C 到达 B 时虽然总和只有 -5，但 B 已经退出竞争了。带负权边必须改用 Bellman-Ford 或 SPFA。

**Q: 为什么 Dijkstra 从优先队列弹出元素后，一定要写 if (d > dist[u]) continue？**

因为标准二叉堆不支持高效修改堆内部某个旧元素的优先级（decrease-key），当同一个节点 u 后来被松弛出更短距离时，我们直接把新距离再次推入堆中，旧的较大距离条目依然留在堆里。加上 if (d > dist[u]) continue 可以瞬间跳过所有过期记录，避免重复遍历 u 的所有出边导致复杂度退化。

**Q: 堆优化版 Dijkstra（O((V+E) log V)）和朴素数组版（O(V²)）该怎么选？**

绝大多数现实路网与算法题都是稀疏图（边数 E 远小于 V²），堆优化版的 O((V + E) log V) 速度远远胜出。但在极其稠密的图里（例如完全图，E 接近 V²），堆优化版会变成 O(V² log V)，反而比每次直接线性遍历一遍数组找最小点的朴素版 O(V²) 多出一个 log V 因子，此时稠密图选朴素版更快。

**Q: Dijkstra 不仅想知道最短距离数值，还要打印出具体走过的路径该怎么做？**

额外维护一个前驱数组 parent（初始化为 -1）。每当松弛成功（d + w < dist[v]）时，顺手记录一句 parent[v] = u，代表到达 v 的最新最优路线是从 u 走过来的。算法结束后，从终点 target 开始不断顺着 cur = parent[cur] 一路回溯到起点 start，最后把收集到的节点列表反转即可得到完整最短路径。

**Q: BFS、Dijkstra、Bellman-Ford、Floyd-Warshall 和 A* 搜索这五个最短路算法怎么快速区分？**

无权图单源最短路用 BFS（O(V+E)）；非负权图单源最短路用 Dijkstra（O((V+E) log V)）；含负权边（且需检测负环）的单源最短路用 Bellman-Ford（O(VE)）；需要一次性求图中「任意两点之间」最短路且顶点数较小（V <= 500）用 Floyd-Warshall（O(V³)）；如果已知终点坐标并有可靠启发式估价函数（如地图直线距离），在 Dijkstra 基础上加上估价优先方向就是 A* 搜索。

**Q: 像「最小体力消耗路径（LC 1631）」或「概率最大的路径（LC 1514）」不是加法求最短，为什么也能用 Dijkstra？**

只要路径代价满足「延伸一条边不会让当前代价变得更优」的单调性，Dijkstra 的贪心锁定前提就依然成立！在 LC 1631 中，路径代价是沿途最大高度差 max(effort, |h1-h2|)，多走一步只会保持或变大；在 LC 1514 中，每条边概率在 [0, 1] 之间，连乘只会越来越小（换大根堆即可）。本质上它们依然完美满足 Dijkstra 的单调松弛公理。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

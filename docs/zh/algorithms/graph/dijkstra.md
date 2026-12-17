# Dijkstra 最短路径 (Dijkstra's Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Dijkstra 最短路径（Dijkstra's Algorithm）是导航软件背后的核心算法：借助小根堆每次松弛当前最近节点，O((V+E) log V) 求非负权最短路。时间复杂度为 O((V+E) log V)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O((V+E) log V)` | `O(V)` | `O((V+E) log V)` |

![Dijkstra 最短路径 Whiteboard Diagram](../../../../assets/whiteboard/dijkstra-zh.jpg)

## 一句话听懂 Dijkstra 算法

高德/谷歌地图怎么帮你算出「从家到公司」耗时最短的路线？道路有长有短（带权边），不能只数路口数了，这时候就轮到 Dijkstra 上场。

它的策略非常「贪心」且优雅：

1. 一开始除了起点距离是 `0`，其他所有地点距离都是无穷大 `∞`。
2. 每次从「还没敲定最终答案的地点」里，挑出当前离起点**最近**的那个点 `u`，宣布它的最短距离已经锁定！
3. 拿着 `u` 去尝试刷新它所有邻居 `v` 的距离：如果 `dist[u] + w(u, v) < dist[v]`，就更新成更短的新距离（这一步叫 **松弛 Relax**）。

## 为什么不能处理负权边？

Dijkstra 之所以敢在第 2 步直接「锁定」当前最近点 `u`，全靠一个前提：**所有路的长度都是非负数**，所以绕其他更远的点绝不可能越走越短。

一旦图里出现负权边，绕远路反而可能让总耗时变小，这个锁定前提就破产了！遇到负权边请果断换 **Bellman-Ford** 或 **SPFA**。

## 工程性能关键：务必用真正的二叉小根堆

很多入门教程为了省事在 JavaScript 里每推一次元素就调用 `queue.sort()`，复杂度直接退化到 $O(EV \log V)$。下面我们直接给你写好真正的 $O(\log V)$ 二叉堆版，配合「过期条目跳过（`if (d > dist[u]) continue`）」，总复杂度稳稳 $O((V + E) \log V)$！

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

**Q: Dijkstra 最短路径 的时间和空间复杂度分别是多少？**

Dijkstra 最短路径 的核心时间复杂度为 O((V+E) log V)，空间复杂度为 O(V)。

**Q: 零基础怎么最快掌握 Dijkstra 最短路径？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 Dijkstra 最短路径？**

导航软件背后的核心算法：借助小根堆每次松弛当前最近节点，O((V+E) log V) 求非负权最短路。 遇到 Dijkstra 最短路径、Dijkstra's Algorithm、dijkstra 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: Dijkstra 最短路径 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

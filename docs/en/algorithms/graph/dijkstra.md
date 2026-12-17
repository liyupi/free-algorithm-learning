# Dijkstra's Algorithm (Dijkstra 最短路径)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Dijkstra's Algorithm — The greedy min-heap algorithm behind map routing — computes non-negative shortest paths in O((V+E) log V). It runs in O((V+E) log V) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O((V+E) log V)` | `O(V)` | `O((V+E) log V)` |

![Dijkstra's Algorithm Whiteboard Diagram](../../../../assets/whiteboard/dijkstra-en.jpg)

## Starting from a Courier Dispatch Whiteboard

Imagine dispatching an urgent parcel from hub `A` (`0`) to town `D` (`3`). Roads have different travel times: direct `A -> C` takes `5` minutes due to traffic, while routing `A -> B -> C` takes `2 + 1 = 3` minutes.

Plain BFS breaks here because counting hops falsely prefers the 1-edge `5`-minute road over the 2-edge `3`-minute detour. Whenever edges carry varying **non-negative weights**, **Dijkstra's Algorithm** is the gold standard.

## The Aha Moment: Greedy Lock-in + Edge Relaxation

Maintain a table `dist` initialized to `0` at the start node and `∞` everywhere else. Repeatedly pop the unfinalized node `u` with the **smallest known distance** from a Min-Heap—since all remaining edges are non-negative, no detour through a farther node can ever beat `dist[u]`, so `u` is permanently locked in! Then inspect every outgoing edge `(u -> v, w)`: whenever `dist[u] + w < dist[v]`, update `dist[v]` and push `(dist[v], v)` into the heap (known as **Edge Relaxation**).

## Slow-Motion Trace on the 4-Node Graph

Using `A(0) -> [B:2, C:5]`, `B(1) -> [C:1, D:6]`, `C(2) -> [D:2]`:

| Step | Popped from Heap | Action | `dist [A,B,C,D]` | Heap after step |
| --- | --- | --- | --- | --- |
| 1 | `(0, A)` | Lock `A=0`; relax `B=2`, `C=5` | `[0, 2, 5, ∞]` | `(2,B), (5,C)` |
| 2 | `(2, B)` | Lock `B=2`; relax `C=3`, `D=8` | `[0, 2, 3, 8]` | `(3,C), (5,C), (8,D)` |
| 3 | `(3, C)` | Lock `C=3`; relax `D=5` | `[0, 2, 3, 5]` | `(5,C), (5,D), (8,D)` |
| 4 | `(5, C)` | `5 > dist[C](3)` → stale, skip! | `[0, 2, 3, 5]` | `(5,D), (8,D)` |
| 5 | `(5, D)` | Lock `D=5` | `[0, 2, 3, 5]` | `(8,D)` |
| 6 | `(8, D)` | `8 > dist[D](5)` → stale, skip! | `[0, 2, 3, 5]` | Empty |

Notice how lazy deletion (`if (d > dist[u]) continue`) avoids complex decrease-key heap surgery while preserving crisp $O((V + E) \log V)$ performance.

## Two Production Boundaries

First, **negative edge weights shatter Dijkstra**: on `A->B (2)`, `A->C (5)`, `C->B (-10)`, popping `B` first locks `dist[B] = 2` before ever discovering `A->C->B = -5`. Switch to **Bellman-Ford** whenever negative weights exist. Second, always back Dijkstra with a genuine binary Min-Heap instead of naive `Array.sort()` inside the loop.

## Multi-Language Implementations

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

## Curated LeetCode Practice

- [#743 Network Delay Time](https://leetcode.com/problems/network-delay-time/) (Medium)
- [#1631 Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) (Medium)
- [#1514 Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) (Medium)

## Frequently Asked Questions

**Q: Why does Dijkstra fail with negative edge weights? What is a minimal counterexample?**

Locking the minimum popped node assumes longer paths can never decrease later. On A->B (2), A->C (5), C->B (-10), Dijkstra locks B at 2 immediately and misses A->C->B = -5. Use Bellman-Ford or SPFA when negative weights exist.

**Q: Why is if (d > dist[u]) continue required right after popping from the priority queue?**

Because standard binary heaps lack fast decrease-key, relaxing a node pushes a fresher pair while leaving older larger pairs inside the heap. Checking if (d > dist[u]) continue discards stale entries in O(1), preventing redundant edge scans.

**Q: When should I choose heap-based O((V+E) log V) Dijkstra vs array-based O(V²) Dijkstra?**

Sparse graphs (E << V², like road networks and most LeetCode problems) strongly favor heap-based O((V + E) log V). Dense graphs where E ≈ V² run faster with the simple O(V²) linear-scan version because it avoids the extra log V heap factor.

**Q: How do I reconstruct the actual shortest path nodes in Dijkstra, not just the distance?**

Maintain a parent array initialized to -1. Whenever relaxing edge u -> v improves dist[v], set parent[v] = u. After Dijkstra finishes, walk backward from target via parent pointers until start and reverse the list.

**Q: How do BFS, Dijkstra, Bellman-Ford, Floyd-Warshall, and A* Search compare?**

Unweighted single-source: BFS. Non-negative weighted single-source: Dijkstra. Negative weights / negative-cycle detection: Bellman-Ford. All-pairs shortest paths (small V): Floyd-Warshall. Single-target with admissible heuristic (maps/games): A*.

**Q: Why does Dijkstra still work for non-additive metrics like Minimum Effort (LC 1631) or Maximum Probability (LC 1514)?**

Dijkstra generalizes to any monotonic path metric where extending a path can never improve its cost. Max-edge-difference (LC 1631) only stays equal or increases, and multiplying probabilities in [0, 1] (LC 1514, using a Max-Heap) only stays equal or decreases.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Dijkstra's Algorithm (Dijkstra 最短路径)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Dijkstra's Algorithm — The greedy min-heap algorithm behind map routing — computes non-negative shortest paths in O((V+E) log V). It runs in O((V+E) log V) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O((V+E) log V)` | `O(V)` | `O((V+E) log V)` |

![Dijkstra's Algorithm Whiteboard Diagram](../../../../assets/whiteboard/dijkstra-en.jpg)

## Dijkstra's Algorithm in Plain English

How does Google Maps find the fastest driving route when every road has a different travel time? Since edges have weights, plain BFS won't work — you need **Dijkstra's Algorithm**.

Its greedy strategy is remarkably clean:

1. Set `dist[start] = 0` and every other node to `∞`.
2. Repeatedly pop the unfinalized node `u` with the **smallest known distance** from a Min-Heap — its shortest path is now permanently locked in.
3. For each neighbor `v` with edge weight `w`, if `dist[u] + w < dist[v]`, update `dist[v]` and push `(dist[v], v)` into the heap (called **Edge Relaxation**).

## Why Negative Edge Weights Break Dijkstra

Locking in the smallest node `u` assumes no future path can decrease an already longer distance. A negative edge invalidates that assumption. Whenever negative edges exist, switch to **Bellman-Ford**.

## Production Tip: Real Min-Heap + Lazy Deletion

Avoid naive `Array.sort()` inside the loop. Using a genuine binary Min-Heap plus the lazy-skip check `if (d > dist[u]) continue` achieves strict $O((V + E) \log V)$ time with clean, minimal code.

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

**Q: What are the time and space complexities of Dijkstra's Algorithm?**

Dijkstra's Algorithm operates in O((V+E) log V) time and O(V) space.

**Q: What is the fastest way for beginners to master Dijkstra's Algorithm?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Dijkstra's Algorithm over alternatives?**

The greedy min-heap algorithm behind map routing — computes non-negative shortest paths in O((V+E) log V). Reach for it whenever you encounter Dijkstra 最短路径, Dijkstra's Algorithm, dijkstra requirements.

**Q: What is the #1 interview pitfall with Dijkstra's Algorithm?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

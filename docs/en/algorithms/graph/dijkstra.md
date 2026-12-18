# Dijkstra's Algorithm (Dijkstra 最短路径)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Dijkstra's Algorithm computes single-source shortest paths on weighted directed or undirected graphs whose edge weights are all non-negative. Backed by a binary Min-Heap, it runs in O((V + E) log V) time and O(V + E) space, while dense graphs can use a simple O(V²) array-scan version.

Each step greedily pops the unfinalized vertex with the smallest tentative distance, locks it in permanently, and relaxes all of its outgoing edges. Because non-negative edges can never shrink a path's cost, no future detour can beat the locked minimum—which also explains why even one negative edge breaks Dijkstra.

OSPF internet routing, map navigation, cloud multi-region latency routing, and logistics dispatch all rely on Dijkstra. The #1 production pattern to memorize is lazy deletion: push fresher distances into the binary heap and discard stale entries immediately via if (d > dist[u]) continue.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O((V+E) log V)` | `O(V)` | `O((V+E) log V)` |

![Dijkstra's Algorithm Whiteboard Diagram](../../../../assets/whiteboard/dijkstra-en.jpg)

## Why a Multi-Hop Detour Can Beat a Direct Road

Imagine running a dispatch whiteboard for an urgent courier traveling from hub `A` (`0`) to city `D` (`3`). The direct road `A -> C` is congested and takes `5` minutes, while taking `A -> B` (`2` minutes) and `B -> C` (`1` minute) reaches `C` in just `3` minutes.

Plain [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) fails immediately here because counting hops blindly prefers the 1-edge `5`-minute road over the 2-edge `3`-minute detour. Whenever edges carry varying **non-negative weights** (travel time, distance, latency, or toll cost), **Dijkstra's Algorithm** is the gold standard.

## The Greedy Non-Negative Proof and Edge Relaxation

Initialize a distance array `dist` with `dist[start] = 0` and `∞` everywhere else. Each step does two simple things: pick the unfinalized vertex `u` with the **smallest tentative `dist[u]`** and lock it in permanently, then scan every outgoing edge `(u -> v, w)` and update `dist[v] = dist[u] + w` whenever that beats the current `dist[v]` (called **Edge Relaxation**).

![Minimal 3-node counterexample: Dijkstra locks B at 2 early and misses the cheaper negative detour A -> C -> B = -5](../../../../assets/whiteboard/dijkstra-negative-counterexample-en.jpg)

Why is locking `dist[u]` guaranteed safe? Proof by contradiction: any alternate route to `u` must first exit the finalized set through some unfinalized frontier vertex `x`. Since `u` was chosen as the minimum unfinalized vertex, `dist[x] >= dist[u]`. Because **all remaining edge weights satisfy $w \ge 0$**, walking onward from `x` to `u` can never lower the total below `dist[u]`.

That single inequality also explains why **even one negative edge breaks Dijkstra**. Take `A -> B (2)`, `A -> C (5)`, and `C -> B (-10)`: Dijkstra locks `B` at `2` on step 1, missing `A -> C -> B = 5 + (-10) = -5`. Whenever negative edges appear, switch immediately to [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [SPFA](https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

| Implementation | Time Complexity | Space Complexity | Best Fit |
| --- | --- | --- | --- |
| Naive Array Scan | $O(V^2)$ | $O(V)$ | Small dense graphs ($E \approx V^2$) with zero heap boilerplate |
| Binary Min-Heap + Lazy Deletion | $O((V + E) \log V)$ | $O(V + E)$ | 99% of sparse graphs, road networks, and interviews |
| Fibonacci Heap (Theoretical) | $O(E + V \log V)$ | $O(V + E)$ | Asymptotically optimal, rarely used due to high pointer overhead |

## Step-by-Step Trace With Lazy Heap Deletion

Let's trace `A(0) -> [B:2, C:5]`, `B(1) -> [C:1, D:6]`, `C(2) -> [D:2]`, `D(3) -> []` using a Min-Heap storing `[distance, node]`:

![Lazy heap deletion: relaxing C to 3 pushes (3, C) directly, and stale (5, C) is discarded on pop via d > dist(C)](../../../../assets/whiteboard/dijkstra-lazy-deletion-en.jpg)

| Step | Popped from Heap | Stale Check | Relaxations & Parent Updates | `dist [A,B,C,D]` | Heap After Step |
| --- | --- | --- | --- | --- | --- |
| 1 | `(0, A)` | Lock `A = 0` | `B = 2 (parent A)`, `C = 5 (parent A)` | `[0, 2, 5, ∞]` | `(2, B), (5, C)` |
| 2 | `(2, B)` | Lock `B = 2` | `C: 2+1=3 < 5 (parent B)`; `D = 8 (parent B)` | `[0, 2, 3, 8]` | `(3, C), (5, C), (8, D)` |
| 3 | `(3, C)` | Lock `C = 3` | `D: 3+2=5 < 8 (parent C)` | `[0, 2, 3, 5]` | `(5, C), (5, D), (8, D)` |
| 4 | `(5, C)` | `5 > dist[C](3)` → Skip! | None | `[0, 2, 3, 5]` | `(5, D), (8, D)` |
| 5 | `(5, D)` | Lock `D = 5` | `D` has no outgoing edges | `[0, 2, 3, 5]` | `(8, D)` |
| 6 | `(8, D)` | `8 > dist[D](5)` → Skip! | Done | `[0, 2, 3, 5]` | Empty |

Standard [Binary Heaps](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) lack an $O(\log V)$ decrease-key operation, so pushing fresher pairs and discarding older pairs with `if (d > dist[u]) continue` (**Lazy Deletion**) keeps code concise while guaranteeing strict $O((V + E) \log V)$ performance. Walking `parent` pointers back from `D` recovers the exact route `A -> B -> C -> D` (cost `5`).

## Four Real-World Engineering Applications of Dijkstra

OSPF (Open Shortest Path First), the backbone routing protocol inside enterprise networks and ISPs, syncs a link-state graph weighted by inverse bandwidth and runs Dijkstra on every router to compute shortest-path forwarding trees.

Map navigation and ride-hailing platforms model road intersections as vertices and live traffic-adjusted travel seconds as non-negative edges, layering bidirectional search, heuristics, and road hierarchies on top of Dijkstra.

Cloud multi-region traffic directors and CDN origin selectors weight inter-datacenter links by real-time RTT latency and egress cost, running Dijkstra to route requests around congested links.

Logistics hubs and tactical strategy games also rely on Dijkstra's single-source expansion to compute minimum shipping costs to every depot or highlight every reachable movement tile within a character's stamina budget in one sweep.

## Choosing the Right Shortest-Path Algorithm

| Algorithm | Scope | Edge Weights | Time Complexity | Ideal Use Case |
| --- | --- | --- | --- | --- |
| [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Single-source | All equal (unweighted) | $O(V + E)$ | Mazes, social hops |
| **Dijkstra** | Single-source | Non-negative ($w \ge 0$) | $O((V + E) \log V)$ | Maps, network latency, positive weights |
| [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Single-source | Negative allowed & cycle check | $O(VE)$ | Negative weights, K-stop routing |
| [SPFA](https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Single-source | Negative allowed & cycle check | Avg $O(kE)$ / Worst $O(VE)$ | Min-cost max-flow, sparse negative graphs |
| [Floyd-Warshall](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | All-pairs | Negative allowed (no neg cycle) | $O(V^3)$ | Dense all-pairs queries with $V \le 500$ |

Dive deeper in [Dijkstra vs. Bellman-Ford](https://algo.codefather.cn/en/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Floyd vs. Dijkstra](https://algo.codefather.cn/en/compare/floyd-vs-dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), or add a goal heuristic to upgrade into [A* Search](https://algo.codefather.cn/en/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Dense-Graph Array Dijkstra, Then Min-Heap With Path Reconstruction

Let's implement both workhorse variants across 6 languages.

### 1. Zero-Dependency $O(V^2)$ Array Dijkstra for Dense Graphs

On dense graphs ($E \approx V^2$), scanning the distance array directly beats heap overhead and makes the greedy lock-and-relax loop unmistakable.

#### 💻 Zero-Dependency Array Dijkstra for Dense Graphs O(V²)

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


### 2. Upgrade to Binary Min-Heap $O((V+E)\log V)$ With Path Reconstruction

On sparse graphs, pair a genuine binary [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (never `Array.sort()` inside the loop!) with `if (d > dist[u]) continue` lazy deletion and a `parent` array for full path reconstruction.

#### 💻 Production Binary Min-Heap Dijkstra With Lazy Deletion & Path Reconstruction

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


## Generalized Monotonic Variants and What to Learn Next

Dijkstra generalizes far beyond additive edge sums—it works for **any monotonic path metric where appending an edge can never improve the path's cost**. Minimizing the maximum elevation jump along a route (LC 1631) is monotonically non-decreasing; maximizing path survival probability across `[0, 1]` edges (LC 1514) is monotonically non-increasing (just flip to a Max-Heap!). Even coupon/fuel constraints solve cleanly as layered-state Dijkstra over `(vertex, remainingCoupons)`.

Continue along the shortest-path roadmap:

1. Tackle negative edges and negative-cycle detection next with [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Compare heuristic steering in [A* Search](https://algo.codefather.cn/en/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and all-pairs DP in [Floyd-Warshall](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Review [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Dijkstra vs. Bellman-Ford](https://algo.codefather.cn/en/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then solve LC 743 (Network Delay Time) and LC 1631 (Path With Minimum Effort).

## Curated LeetCode Practice

- [#743 Network Delay Time](https://leetcode.com/problems/network-delay-time/) (Medium)
- [#1631 Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) (Medium)
- [#1514 Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) (Medium)
- [#778 Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) (Hard)
- [#1976 Number of Ways to Arrive at Destination](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/) (Medium)

## Frequently Asked Questions

**Q: Why does Dijkstra fail on negative edge weights even when no negative cycle exists?**

Locking the minimum popped node assumes longer paths can never decrease later. Even without cycles, a single negative edge from a farther node C to an already-locked node B can undercut dist[B], breaking Dijkstra's greedy invariant.

**Q: Why does heap-based Dijkstra rely on if (d > dist[u]) continue instead of requiring a separate visited array?**

Once u is popped at its optimal distance dist[u], all older heap entries satisfy d > dist[u] and are skipped automatically. If a graph contains many zero-weight edges that push equal-distance duplicates, adding a boolean locked[u] array skips duplicate d === dist[u] pops too.

**Q: If I only need the shortest distance to one specific target vertex, can Dijkstra exit early?**

Yes—return as soon as target is POPPED from the Min-Heap (after the stale check), when its optimal distance is locked. Never return when target is merely first relaxed or pushed, since a shorter detour may still be pending.

**Q: How should I choose between Min-Heap Dijkstra and plain O(V²) array Dijkstra?**

Sparse graphs (E << V²) strongly favor Min-Heap O((V + E) log V). Very dense graphs (E ≈ V²) favor the simple O(V²) linear-scan version because it avoids the extra log V factor and heap overhead.

**Q: Why does Dijkstra still solve non-additive metrics like Path With Minimum Effort (LC 1631)?**

Dijkstra only needs monotonicity—extending a path can never beat its current cost. Max-edge-effort (LC 1631) is non-decreasing, and multiplying [0, 1] probabilities (LC 1514, using a Max-Heap) is non-increasing, so the greedy lock-in proof holds identically.

**Q: How do I reconstruct the exact shortest path in Dijkstra?**

Maintain a parent array initialized to -1 and set parent[v] = u whenever edge u -> v improves dist[v]. If target is reachable, walk backward from target through parent pointers until -1 and reverse the collected vertices.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Weighted Graph (加权图)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/graph/weighted?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/weighted?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Weighted Graph attaches a numeric cost (weight) to every edge—representing road distance, travel time, airfare, network latency, or capacity. Weights shift optimization from "fewest hops" to "lowest total cost", and the sign and structure of those weights directly dictate which shortest-path or spanning-tree algorithm applies.

Turn-by-turn map navigation, OSPF internet routing, flight fare engines, currency-arbitrage detection, and terrain-aware game AI all run on weighted graphs.

Remember one core principle right away: fewer hops does not mean lower cost, and edge-weight signs decide your algorithm. Master that boundary and the entire shortest-path toolbox falls neatly into place.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(V+E)` | `O(V + E)` | `O(V+E)` |

![Weighted Graph Whiteboard Diagram](../../../../assets/whiteboard/weighted-en.jpg)

## Understanding Weighted Graphs Through an Airport Commute

When you pull up a maps app for an airport run, it shows three options: Route A makes just 2 turns yet sits in 55 minutes of gridlock; Route B takes 4 turns along an open expressway in 28 minutes; Route C arrives in 22 minutes but charges a 4-dollar highway toll.

An unweighted hop counter would blindly send you straight into the 55-minute jam because 2 turns looks shorter than 4.

Real-world links carry measurable costs—distance, travel time, toll fees, packet latency, or bandwidth. Attaching a numeric **weight** to every edge turns a plain graph into a **Weighted Graph**. Weights pair effortlessly with any storage format: `{ to, weight }` tuples in an [Adjacency List](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), numeric cells with `Infinity` non-edges in an [Adjacency Matrix](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), or `[u, v, w]` triples in an [Edge List](https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

**In a weighted graph, plain BFS loses its shortest-path guarantee: a 1-hop edge costing 10 easily loses to a 3-hop detour costing 2 + 2 + 2 = 6.**

## Edge Weights Dictate Your Algorithm Choice

Mastering weighted graphs means reading the edge-weight properties and picking the exact right solver in seconds:

![A single negative edge breaks Dijkstra's greedy lock by making a longer detour cheaper afterward](../../../../assets/whiteboard/weighted-negative-trap-en.jpg)

| Weight & Graph Profile | Best Algorithm | Time Complexity | Why It Wins |
| --- | --- | --- | --- |
| All weights equal (unweighted) | [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(V + E)$ | Cost is strictly proportional to hop count |
| Weights only `0` or `1` | 0-1 BFS ([Deque](https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)) | $O(V + E)$ | Push `0`-edges front, `1`-edges back; avoids $\log V$ heap |
| All weights non-negative ($w \ge 0$) | Heap [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O((V + E) \log V)$ | Greedy min-heap safely locks closest vertex each pop |
| Negative edges or at-most-$K$ stops | [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(V \cdot E)$ | Multi-pass relaxation handles negatives & detects negative cycles |
| Small dense all-pairs ($V \le 400$) | [Floyd-Warshall](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(V^3)$ | 5-line DP computes every pair at once |
| Weighted [DAG](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (even negative) | Topological DP | $O(V + E)$ | Relaxing in topological order beats Dijkstra without a heap |
| Minimum total spanning cost (undirected) | [Kruskal](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) / [Prim](https://algo.codefather.cn/en/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(E \log E)$ | Minimizes total tree weight across all $V - 1$ edges |

Notice the sharpest dividing line: **non-negative vs. negative weights**. Even a single negative edge breaks Dijkstra's greedy invariant—a longer detour can suddenly shrink below an already-finalized vertex once it crosses a `-100` edge. Worse, a **negative-weight cycle** drives shortest-path cost to $-\infty$, requiring [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to detect it on pass $V$. Compare both deeply in [Dijkstra vs. Bellman-Ford](https://algo.codefather.cn/en/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Weighted Graphs Across Production Systems

Navigation apps dynamically refresh road segment weights from live GPS telemetry so toggling "Fastest", "No Tolls", or "Eco" simply swaps the edge-weight function fed into [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [A* Search](https://algo.codefather.cn/en/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

Internet routers running OSPF assign link weights from inverse bandwidth and fiber latency to recompute minimum-cost packet routes milliseconds after a cable cut.

Quantitative finance detects **currency arbitrage** by modeling exchange rates $r$ as edge weights $-\ln(r)$: turning multiplicative products $> 1$ into additive negative-weight cycles caught by Bellman-Ford. Game AI grids weight terrain tiles (road=1, river=4, swamp=10) so NPCs naturally route around hazards.

## Three Weighted-Graph Traps to Clear Up Early

1. **Vertex weights vs. edge weights**: If a cost lives on a node (like a 5-minute toll plaza), fold `nodeCost[v]` into every incoming edge to `v`—instantly reducing it back to a standard edge-weighted graph.
2. **Shortest Path vs. Minimum Spanning Tree**: Single-source shortest paths minimize distance from source `S` to *each* vertex individually, whereas an MST minimizes the *sum* of all $V - 1$ chosen edges globally.
3. **Parallel edges in a matrix**: Adjacency lists store multiple parallel edges natively, while an adjacency matrix should keep the cheapest edge with `mat[u][v] = Math.min(mat[u][v], w)` so a pricier edge never overwrites a cheaper one.

## Build a Weighted Graph & Min-Heap Dijkstra Solver

Let's start with a clean `WeightedGraph` class, then build a self-contained min-heap Dijkstra solver with full shortest-path reconstruction.

![Min-heap pops the closest vertex to relax edges while d > dist(u) safely discards stale heap entries](../../../../assets/whiteboard/weighted-dijkstra-relax-en.jpg)

### 1. Weighted Adjacency List Container

This container handles directed and undirected weighted edges, direct-edge min-weight queries, and total graph weight computation.

#### 💻 General Weighted Graph Container (WeightedGraph)

<details open>
<summary><b>Python</b></summary>

```python
import math


class WeightedGraph:
    def __init__(self, vertex_count: int, directed: bool = True):
        self.v = vertex_count
        self.directed = directed
        self.adj: list[list[tuple[int, float]]] = [[] for _ in range(vertex_count)]

    def add_edge(self, u: int, v: int, weight: float) -> None:
        self.adj[u].append((v, weight))
        if not self.directed:
            self.adj[v].append((u, weight))

    def min_direct_weight(self, u: int, v: int) -> float:
        best = math.inf
        for to, w in self.adj[u]:
            if to == v and w < best:
                best = w
        return best

    def total_weight(self) -> float:
        total = sum(w for edges in self.adj for _, w in edges)
        return total if self.directed else total / 2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class WeightedGraph {
  constructor(vertexCount, directed = true) {
    this.v = vertexCount;
    this.directed = directed;
    this.adj = Array.from({ length: vertexCount }, () => []);
  }

  // 添加带权边 (u, v, weight)
  addEdge(u, v, weight) {
    this.adj[u].push({ to: v, weight });
    if (!this.directed) {
      this.adj[v].push({ to: u, weight });
    }
  }

  // 查询从 u 到 v 的最小直连边权（支持平行重边），不通返回 Infinity
  minDirectWeight(u, v) {
    let best = Infinity;
    for (const edge of this.adj[u]) {
      if (edge.to === v && edge.weight < best) best = edge.weight;
    }
    return best;
  }

  // 计算全图所有边权总和（无向图需除以 2 避免重复统计）
  totalWeight() {
    let sum = 0;
    for (let u = 0; u < this.v; u++) {
      for (const edge of this.adj[u]) sum += edge.weight;
    }
    return this.directed ? sum : sum / 2;
  }
}

// 运行演示与自测
const wg = new WeightedGraph(4, false);
wg.addEdge(0, 1, 15);
wg.addEdge(0, 1, 8); // 平行重边：更便宜的路线
wg.addEdge(1, 2, 5);
wg.addEdge(2, 3, 7);
console.log("0->1 最优直连代价:", wg.minDirectWeight(0, 1), "全图总权:", wg.totalWeight());
const ok = wg.minDirectWeight(0, 1) === 8 && wg.minDirectWeight(0, 3) === Infinity && wg.totalWeight() === 35;
console.log(ok ? "✅ 带权图构建、平行边查最小权与总权统计通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface WeightedEdge {
  to: number;
  weight: number;
}

class WeightedGraph {
  public readonly adj: WeightedEdge[][];

  constructor(
    public readonly v: number,
    public readonly directed: boolean = true
  ) {
    this.adj = Array.from({ length: v }, () => []);
  }

  addEdge(u: number, v: number, weight: number): void {
    this.adj[u].push({ to: v, weight });
    if (!this.directed) this.adj[v].push({ to: u, weight });
  }

  minDirectWeight(u: number, v: number): number {
    let best = Infinity;
    for (const e of this.adj[u]) {
      if (e.to === v && e.weight < best) best = e.weight;
    }
    return best;
  }

  totalWeight(): number {
    let sum = 0;
    for (let u = 0; u < this.v; u++) {
      for (const e of this.adj[u]) sum += e.weight;
    }
    return this.directed ? sum : sum / 2;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class WeightedGraph {
    public record Edge(int to, int weight) {}

    private final List<List<Edge>> adj;
    private final boolean directed;

    public WeightedGraph(int v, boolean directed) {
        this.directed = directed;
        this.adj = new ArrayList<>(v);
        for (int i = 0; i < v; i++) adj.add(new ArrayList<>());
    }

    public void addEdge(int u, int v, int weight) {
        adj.get(u).add(new Edge(v, weight));
        if (!directed) adj.get(v).add(new Edge(u, weight));
    }

    public List<Edge> neighbors(int u) {
        return adj.get(u);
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

class WeightedGraph {
    std::vector<std::vector<std::pair<int, int>>> adj;
    bool directed;

public:
    explicit WeightedGraph(int v, bool isDirected = true)
        : adj(v), directed(isDirected) {}

    void addEdge(int u, int v, int weight) {
        adj[u].emplace_back(v, weight);
        if (!directed) adj[v].emplace_back(u, weight);
    }

    int minDirectWeight(int u, int v) const {
        int best = std::numeric_limits<int>::max();
        for (auto [to, w] : adj[u]) {
            if (to == v && w < best) best = w;
        }
        return best;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

type WEdge struct{ To, Weight int }

type WeightedGraph struct {
	adj      [][]WEdge
	directed bool
}

func NewWeightedGraph(v int, directed bool) *WeightedGraph {
	return &WeightedGraph{adj: make([][]WEdge, v), directed: directed}
}

func (g *WeightedGraph) AddEdge(u, v, w int) {
	g.adj[u] = append(g.adj[u], WEdge{v, w})
	if !g.directed {
		g.adj[v] = append(g.adj[v], WEdge{u, w})
	}
}

func (g *WeightedGraph) MinDirectWeight(u, v int) int {
	best := math.MaxInt
	for _, e := range g.adj[u] {
		if e.To == v && e.Weight < best {
			best = e.Weight
		}
	}
	return best
}
```

</details>


### 2. Min-Heap Dijkstra Shortest Path & Path Reconstruction

Notice the lazy-deletion guard `if (d > dist[u]) continue;` right after popping from the binary min-heap. Instead of implementing complex decrease-key heap indexes, pushing updated pairs and skipping stale pops keeps the code compact while preserving $O((V + E) \log V)$.

#### 💻 Min-Heap Dijkstra & Path Reconstruction

<details open>
<summary><b>Python</b></summary>

```python
import heapq
import math


def dijkstra_path(
    vertex_count: int, edges: list[tuple[int, int, int]], start: int, target: int
) -> tuple[float, list[int]]:
    adj: list[list[tuple[int, int]]] = [[] for _ in range(vertex_count)]
    for u, v, w in edges:
        adj[u].append((v, w))

    dist = [math.inf] * vertex_count
    prev = [-1] * vertex_count
    dist[start] = 0
    pq: list[tuple[float, int]] = [(0, start)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                prev[v] = u
                heapq.heappush(pq, (dist[v], v))

    if dist[target] == math.inf:
        return math.inf, []
    path = []
    cur = target
    while cur != -1:
        path.append(cur)
        cur = prev[cur]
    path.reverse()
    return dist[target], path
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MinHeap {
  constructor() {
    this.a = [];
  }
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
    if (this.a.length > 0) {
      this.a[0] = last;
      let i = 0;
      const n = this.a.length;
      while (true) {
        let s = i;
        const l = i * 2 + 1, r = i * 2 + 2;
        if (l < n && this.a[l][0] < this.a[s][0]) s = l;
        if (r < n && this.a[r][0] < this.a[s][0]) s = r;
        if (s === i) break;
        [this.a[i], this.a[s]] = [this.a[s], this.a[i]];
        i = s;
      }
    }
    return top;
  }
  get size() { return this.a.length; }
}

function dijkstraPath(vertexCount, edges, start, target) {
  const adj = Array.from({ length: vertexCount }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);

  const dist = new Array(vertexCount).fill(Infinity);
  const prev = new Array(vertexCount).fill(-1);
  dist[start] = 0;

  const pq = new MinHeap();
  pq.push([0, start]);

  while (pq.size > 0) {
    const [d, u] = pq.pop();
    if (d > dist[u]) continue; // 跳过堆中过期记录
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        prev[v] = u;
        pq.push([dist[v], v]);
      }
    }
  }

  if (dist[target] === Infinity) return { cost: Infinity, path: [] };
  const path = [];
  for (let cur = target; cur !== -1; cur = prev[cur]) path.push(cur);
  path.reverse();
  return { cost: dist[target], path };
}

// 运行演示与自测：直连 0->4 花 10，多跳 0->1->2->4 只花 6
const routes = [
  [0, 4, 10],
  [0, 1, 2],
  [1, 2, 1],
  [2, 4, 3],
  [0, 3, 5],
  [3, 4, 4],
];
const ans = dijkstraPath(5, routes, 0, 4);
console.log("最优总耗时:", ans.cost, "完整路线:", ans.path.join(" -> "));
const ok = ans.cost === 6 && ans.path.join(",") === "0,1,2,4";
console.log(ok ? "✅ 加权图堆优化 Dijkstra 与路径还原通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function dijkstra(
  vertexCount: number,
  edges: Array<[number, number, number]>,
  start: number
): { dist: number[]; prev: number[] } {
  const adj: Array<Array<[number, number]>> = Array.from({ length: vertexCount }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);

  const dist = new Array<number>(vertexCount).fill(Infinity);
  const prev = new Array<number>(vertexCount).fill(-1);
  dist[start] = 0;

  // 最小堆（使用二元组 [距离, 顶点]）
  const heap: Array<[number, number]> = [[0, start]];
  const push = (item: [number, number]) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = (): [number, number] => {
    const top = heap[0];
    const tail = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = tail;
      let i = 0;
      while (true) {
        let s = i;
        const l = i * 2 + 1, r = i * 2 + 2;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };

  while (heap.length > 0) {
    const [d, u] = pop();
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        prev[v] = u;
        push([dist[v], v]);
      }
    }
  }
  return { dist, prev };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class WeightedDijkstra {
    public static long[] dijkstra(int n, int[][] edges, int start) {
        List<List<int[]>> adj = new ArrayList<>(n);
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});

        long[] dist = new long[n];
        Arrays.fill(dist, Long.MAX_VALUE);
        dist[start] = 0;

        PriorityQueue<long[]> pq = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        pq.offer(new long[]{0, start});

        while (!pq.isEmpty()) {
            long[] cur = pq.poll();
            long d = cur[0];
            int u = (int) cur[1];
            if (d > dist[u]) continue;
            for (int[] edge : adj.get(u)) {
                int v = edge[0], w = edge[1];
                if (d + w < dist[v]) {
                    dist[v] = d + w;
                    pq.offer(new long[]{dist[v], v});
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

std::vector<long long> dijkstra(
    int n, const std::vector<std::tuple<int, int, int>>& edges, int start) {
    std::vector<std::vector<std::pair<int, int>>> adj(n);
    for (auto [u, v, w] : edges) adj[u].emplace_back(v, w);

    const long long INF = std::numeric_limits<long long>::max();
    std::vector<long long> dist(n, INF);
    dist[start] = 0;

    using P = std::pair<long long, int>;
    std::priority_queue<P, std::vector<P>, std::greater<P>> pq;
    pq.emplace(0, start);

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.emplace(dist[v], v);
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
package main

import (
	"container/heap"
	"math"
)

type item struct {
	dist int64
	node int
}
type minHeap []item

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x any)        { *h = append(*h, x.(item)) }
func (h *minHeap) Pop() any          { old := *h; x := old[len(old)-1]; *h = old[:len(old)-1]; return x }

func dijkstra(n int, edges [][3]int, start int) []int64 {
	type edge struct{ to, w int }
	adj := make([][]edge, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], edge{e[1], e[2]})
	}
	dist := make([]int64, n)
	for i := range dist {
		dist[i] = math.MaxInt64
	}
	dist[start] = 0
	h := &minHeap{{0, start}}
	heap.Init(h)
	for h.Len() > 0 {
		cur := heap.Pop(h).(item)
		if cur.dist > dist[cur.node] {
			continue
		}
		for _, e := range adj[cur.node] {
			nd := cur.dist + int64(e.w)
			if nd < dist[e.to] {
				dist[e.to] = nd
				heap.Push(h, item{nd, e.to})
			}
		}
	}
	return dist
}
```

</details>


## Advanced Modeling Patterns

**Multiplicative & Bottleneck Weights** reuse Dijkstra cleanly whenever path cost stays monotonic—maximize product probabilities in Path with Maximum Probability (LC 1514) with a max-heap, or minimize the maximum step jump in Path With Minimum Effort (LC 1631).

**Layered State Graphs** handle side constraints like "you have 1 half-price express coupon" by splitting each node `u` into `(u, 1 coupon left)` and `(u, 0 coupons left)` connected by discounted cross-layer edges—turning tricky constraints right back into plain Dijkstra.

## What to Learn Next

1. Dive deeper into [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), plus [Dijkstra vs. Bellman-Ford](https://algo.codefather.cn/en/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Move on to [Directed Acyclic Graphs (DAG)](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how acyclic weighted graphs compute shortest and longest paths in linear $O(V + E)$ time.
3. Practice Network Delay Time (LC 743) and Path With Minimum Effort (LC 1631) below.

## Curated LeetCode Practice

- [#743 Network Delay Time](https://leetcode.com/problems/network-delay-time/) (Medium)
- [#1631 Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) (Medium)
- [#1514 Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) (Medium)
- [#787 Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) (Medium)

## Frequently Asked Questions

**Q: Can a weighted graph be either directed or undirected?**

Yes—direction and weights are orthogonal properties. Undirected weighted graphs model roads and cabling (MSTs), while directed weighted graphs model one-way travel times, airfares, and network delays.

**Q: Can edge weights be decimals, zero, or negative numbers?**

Yes. Floating-point weights and zero-cost edges work fine (including in Dijkstra). Only negative weights require switching away from Dijkstra to Bellman-Ford or DAG Topological DP.

**Q: If a problem asks for the longest path, can I negate all edge weights and run Dijkstra?**

No! Negating positive weights creates negative edges that break Dijkstra—and longest simple path in general cyclic graphs is NP-Hard. Only in a DAG can you solve longest path cleanly in O(V + E) via Topological DP.

**Q: What happens to shortest paths when a weighted graph contains a negative-weight cycle?**

Any vertex reachable from a reachable negative cycle can drive its path cost down to negative infinity by looping forever, so no finite shortest path exists. Bellman-Ford catches this if any edge still relaxes on pass V.

**Q: How do you reconstruct the actual sequence of vertices along a shortest path, not just the total cost?**

Maintain a prev[] array initialized to -1. Whenever relaxing u -> v improves dist[v], record prev[v] = u. Afterward, backtrack from target through prev[] to start and reverse the list.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

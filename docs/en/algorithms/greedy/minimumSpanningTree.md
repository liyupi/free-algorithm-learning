# Minimum Spanning Tree (Greedy) (最小生成树贪心策略)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Minimum Spanning Tree (MST) greedy algorithms connect all V vertices of a weighted undirected graph using exactly V - 1 cycle-free edges of minimum total weight. Both canonical implementations—edge-centric Kruskal and vertex-centric Prim—rest on one unified proof, the Cut Property, which guarantees that the lightest edge crossing any vertex partition is always safe to include.

This greedy foundation powers fiber-optic backbone planning, single-linkage hierarchical clustering, graph-based image segmentation, and Ethernet Spanning Tree Protocol (STP) loop prevention.

Anchor on the Cut Property first: it explains in one intuitive exchange argument why both Kruskal (Union-Find on sparse edge lists) and Prim (Min-Heap on dense graphs) never regret a local cheapest-edge pick, and clearly separates MST from Dijkstra's shortest-path tree.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(E log E)` | `O(V + E)` | `O(E log E)` |

![Minimum Spanning Tree (Greedy) Whiteboard Diagram](../../../../assets/whiteboard/minimumSpanningTree-en.jpg)

## Wiring Five Data Centers at Minimum Total Fiber Cost

Suppose five new data centers (numbered `0` through `4`) must all be able to reach one another over a fiber network, directly or via hops. Seven candidate undirected links have different trenching costs: `(0,1)=2`, `(1,2)=3`, `(1,4)=5`, `(0,3)=6`, `(2,4)=7`, `(1,3)=8`, and `(3,4)=9`.

You do not want redundant loops—just $V - 1 = 4$ cycle-free links connecting all 5 sites at the lowest total budget. That subgraph is a **Minimum Spanning Tree (MST)**.

## Why the Cut Property Makes Greedy 100% Safe

Beginners often memorize Kruskal and Prim without knowing *why* locally choosing cheap edges never traps you into an expensive edge later. The single theorem backing every MST algorithm is the **Cut Property**.

![Cut Property exchange argument proving the lightest crossing edge e* is always safe](../../../../assets/whiteboard/minimumSpanningTree-cut-property-en.jpg)

Split the vertices arbitrarily into two non-empty disjoint camps: red set $S$ and blue set $V \setminus S$. Any edge with one endpoint in $S$ and the other in $V \setminus S$ is a **crossing edge**. The Cut Property guarantees that **the minimum-weight crossing edge $e^*$ belongs to some Minimum Spanning Tree (it is always a safe edge).**

The exchange proof takes three sentences. Suppose an optimal MST $T$ omits $e^*$. Adding $e^*$ to $T$ creates a unique cycle. Because $e^*$ crosses from red to blue, following the cycle back must cross the boundary again via some other crossing edge $f$ in $T$. Since $e^*$ is the lightest crossing edge, $w(e^*) \le w(f)$. Removing $f$ and keeping $e^*$ preserves connectivity without cycles at equal or lower total cost—proving $e^*$ never hurts optimality.

## One Theorem, Two Classic Algorithms

Both landmark MST algorithms are simply two ways of picking a safe crossing edge under the Cut Property:

**[Kruskal's Algorithm](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (Edge-Centric)** sorts all edges ascending by weight and checks each edge with [Union-Find (DSU)](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). If endpoints lie in different components, the edge is the cheapest crossing edge leaving that component—add it and union! Otherwise it creates a cycle—skip it. Stop after $V - 1$ edges.

**[Prim's Algorithm](https://algo.codefather.cn/en/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (Vertex-Centric)** grows a single red tree from an arbitrary start vertex. Using a [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (min-heap), it repeatedly extracts the cheapest edge crossing from visited red vertices to an unvisited blue vertex and expands the frontier until all $V$ vertices join.

## Step-by-Step Kruskal Trace on Five Data Centers

| Step | Candidate Edge `(u, v, w)` | Same Component? | Action | Edges & Total Cost |
| --- | --- | --- | --- | --- |
| 1 | `(0, 1, 2)` | No | Accept, union `{0, 1}` | `1` edge, total `2` |
| 2 | `(1, 2, 3)` | No | Accept, union `{0, 1, 2}` | `2` edges, total `5` |
| 3 | `(1, 4, 5)` | No | Accept, union `{0, 1, 2, 4}` | `3` edges, total `10` |
| 4 | `(0, 3, 6)` | No | Accept, union `{0..4}` | `4` edges, total `16` (Done!) |
| 5 | `(2, 4, 7)` | Yes (cycle `1-2-4-1`) | Skipped automatically | — |

| Algorithm | Growth Strategy | Time | Space | Best Graph Shape |
| --- | --- | --- | --- | --- |
| Kruskal | Global edge sort + Union-Find | $O(E \log E)$ | $O(V + E)$ | Sparse graphs & edge lists |
| Prim (Min-Heap) | Adjacency list + Min-Heap | $O(E \log V)$ | $O(V + E)$ | Sparse to medium adjacency lists |
| Prim (Dense Array) | Linear scan over `minDist` | $O(V^2)$ | $O(V^2)$ / $O(V)$ | Complete / very dense graphs ($E \approx V^2$) |
| Dijkstra | Min-Heap on cumulative path cost | $O((V + E) \log V)$ | $O(V + E)$ | Single-source shortest paths (different objective!) |

## Where MST Greedy Powers Real-World Engineering

**Fiber-optic, power-grid, and telecom backbone planning** computes the minimum-cost spanning layout connecting all stations before layering fault-tolerant backup links on top.

**Single-linkage hierarchical clustering** builds the MST over point distances and deletes the $K - 1$ heaviest edges to split points into $K$ clusters maximizing inter-cluster separation.

**Graph-based image segmentation (Felzenszwalb)** runs a Kruskal-style greedy merge over pixel similarity edges to group coherent visual regions efficiently.

**Ethernet Spanning Tree Protocol (STP) and TSP 2-approximation** rely on spanning trees to prune physical switch loops (preventing broadcast storms) and construct guaranteed approximation tours for metric Traveling Salesman instances.

## MST vs. Dijkstra Shortest Path Tree

Besides deciding between [Prim vs. Kruskal](https://algo.codefather.cn/en/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Union-Find vs. DFS](https://algo.codefather.cn/en/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), never confuse an MST with a shortest-path tree from [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). On a triangle `A-B = 5`, `B-C = 5`, `A-C = 8`, the MST selects `A-B` + `B-C` (total cost `10`, giving an `A → C` tree path of `10`), whereas Dijkstra from `A` picks `A-B` + `A-C` (total cost `13`, giving shortest path `8` to `C`). **MST minimizes total network build cost; Dijkstra minimizes cumulative travel distance from one source.** In heap code, Prim pushes single edge weight `w`, while Dijkstra pushes `dist[u] + w`.

![Three-node triangle contrasting Minimum Spanning Tree vs. Dijkstra Shortest Path Tree](../../../../assets/whiteboard/minimumSpanningTree-vs-dijkstra-en.jpg)

## Hands-On Kruskal With Union-Find and Prim With Min-Heap

Implement both classic strategies side by side below—each returning `-1` safely when the graph is disconnected.

### 1. Kruskal's MST With Path-Compressed Union-Find

Sort edges ascending and merge disjoint components using path compression + union by rank for near-$O(1)$ $\alpha(V)$ cycle checks.

#### 💻 Kruskal's MST (Edge Sort + Path-Compressed Union-Find)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Tuple

class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            self.parent[ra] = rb
        elif self.rank[ra] > self.rank[rb]:
            self.parent[rb] = ra
        else:
            self.parent[rb] = ra
            self.rank[ra] += 1
        return True

def kruskal_mst(n: int, edges: List[Tuple[int, int, int]]) -> Tuple[int, List[Tuple[int, int, int]]]:
    if n <= 1:
        return 0, []
    uf = UnionFind(n)
    chosen: List[Tuple[int, int, int]] = []
    total = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        if uf.union(u, v):
            chosen.append((u, v, w))
            total += w
            if len(chosen) == n - 1:
                break
    return (total, chosen) if len(chosen) == n - 1 else (-1, [])

if __name__ == "__main__":
    edges = [(0, 1, 2), (0, 3, 6), (1, 2, 3), (1, 3, 8), (1, 4, 5), (2, 4, 7), (3, 4, 9)]
    cost, picked = kruskal_mst(5, edges)
    assert cost == 16 and len(picked) == 4
    assert kruskal_mst(4, [(0, 1, 1), (2, 3, 2)])[0] == -1
    print("✅ Python Kruskal MST 自测通过, 总造价 =", cost)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 带路径压缩与按秩合并的并查集（均摊 O(α(V))）
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
  }
  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(a, b) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra === rb) return false; // 已连通，再加会成环
    if (this.rank[ra] < this.rank[rb]) {
      this.parent[ra] = rb;
    } else if (this.rank[ra] > this.rank[rb]) {
      this.parent[rb] = ra;
    } else {
      this.parent[rb] = ra;
      this.rank[ra]++;
    }
    return true;
  }
}

// Kruskal 最小生成树：n 个顶点 (0..n-1)，edges 为 [u, v, weight]
// 连通返回 { totalWeight, chosenEdges }，不连通返回 { totalWeight: -1, chosenEdges: [] }
function kruskalMST(n, edges) {
  if (n <= 1) return { totalWeight: 0, chosenEdges: [] };
  const sorted = edges.map(([u, v, w]) => [u, v, w]).sort((a, b) => a[2] - b[2]);
  const uf = new UnionFind(n);
  const chosenEdges = [];
  let totalWeight = 0;

  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) {
      chosenEdges.push([u, v, w]);
      totalWeight += w;
      if (chosenEdges.length === n - 1) break; // 凑齐 V - 1 条边提前收工
    }
  }
  if (chosenEdges.length !== n - 1) return { totalWeight: -1, chosenEdges: [] };
  return { totalWeight, chosenEdges };
}

// 自测验证：正文 5 座园区 7 条备选线路
const graphEdges = [
  [0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7], [3, 4, 9]
];
const res = kruskalMST(5, graphEdges);
console.assert(res.totalWeight === 16 && res.chosenEdges.length === 4, "5 点连通图 MST 总权值应为 16");

// 不连通图健壮性校验
const disconnected = kruskalMST(4, [[0, 1, 1], [2, 3, 2]]);
console.assert(disconnected.totalWeight === -1, "不连通图应安全返回 -1");

// 含负权边校验：MST 同样严格成立
const negRes = kruskalMST(3, [[0, 1, -5], [1, 2, 3], [0, 2, 1]]);
console.assert(negRes.totalWeight === -4, "含负权边图 MST 应返回 -4");

console.log("✅ Kruskal 最小生成树自测全部通过！总造价:", res.totalWeight, "选边:", JSON.stringify(res.chosenEdges));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type WeightedEdge = [number, number, number]; // [u, v, weight]

class UnionFind {
  private parent: number[];
  private rank: number[];
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array<number>(n).fill(0);
  }
  find(x: number): number {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(a: number, b: number): boolean {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) this.parent[ra] = rb;
    else if (this.rank[ra] > this.rank[rb]) this.parent[rb] = ra;
    else { this.parent[rb] = ra; this.rank[ra]++; }
    return true;
  }
}

export function kruskalMST(
  n: number,
  edges: WeightedEdge[]
): { totalWeight: number; chosenEdges: WeightedEdge[] } {
  if (n <= 1) return { totalWeight: 0, chosenEdges: [] };
  const sorted = edges.map(([u, v, w]): WeightedEdge => [u, v, w]).sort((a, b) => a[2] - b[2]);
  const uf = new UnionFind(n);
  const chosenEdges: WeightedEdge[] = [];
  let totalWeight = 0;

  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) {
      chosenEdges.push([u, v, w]);
      totalWeight += w;
      if (chosenEdges.length === n - 1) break;
    }
  }
  if (chosenEdges.length !== n - 1) return { totalWeight: -1, chosenEdges: [] };
  return { totalWeight, chosenEdges };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KruskalMST {
    static class UnionFind {
        int[] parent, rank;
        UnionFind(int n) {
            parent = new int[n];
            rank = new int[n];
            for (int i = 0; i < n; i++) parent[i] = i;
        }
        int find(int x) {
            return parent[x] == x ? x : (parent[x] = find(parent[x]));
        }
        boolean union(int a, int b) {
            int ra = find(a), rb = find(b);
            if (ra == rb) return false;
            if (rank[ra] < rank[rb]) parent[ra] = rb;
            else if (rank[ra] > rank[rb]) parent[rb] = ra;
            else { parent[rb] = ra; rank[ra]++; }
            return true;
        }
    }

    public static int kruskal(int n, int[][] edges) {
        if (n <= 1) return 0;
        int[][] sorted = Arrays.copyOf(edges, edges.length);
        Arrays.sort(sorted, Comparator.comparingInt(e -> e[2]));
        UnionFind uf = new UnionFind(n);
        int total = 0, used = 0;
        for (int[] e : sorted) {
            if (uf.union(e[0], e[1])) {
                total += e[2];
                if (++used == n - 1) return total;
            }
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <numeric>
#include <vector>
using namespace std;

struct DSU {
    vector<int> p, r;
    explicit DSU(int n) : p(n), r(n, 0) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (r[ra] < r[rb]) p[ra] = rb;
        else if (r[ra] > r[rb]) p[rb] = ra;
        else { p[rb] = ra; ++r[ra]; }
        return true;
    }
};

int kruskalMST(int n, vector<array<int, 3>> edges) {
    if (n <= 1) return 0;
    sort(edges.begin(), edges.end(), [](const auto& a, const auto& b) {
        return a[2] < b[2];
    });
    DSU dsu(n);
    int total = 0, used = 0;
    for (const auto& [u, v, w] : edges) {
        if (dsu.unite(u, v)) {
            total += w;
            if (++used == n - 1) return total;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

import "sort"

type Edge struct {
	U, V, W int
}

type dsu struct {
	parent []int
	rank   []int
}

func newDSU(n int) *dsu {
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	return &dsu{parent: p, rank: make([]int, n)}
}

func (d *dsu) find(x int) int {
	if d.parent[x] != x {
		d.parent[x] = d.find(d.parent[x])
	}
	return d.parent[x]
}

func (d *dsu) union(a, b int) bool {
	ra, rb := d.find(a), d.find(b)
	if ra == rb {
		return false
	}
	if d.rank[ra] < d.rank[rb] {
		d.parent[ra] = rb
	} else if d.rank[ra] > d.rank[rb] {
		d.parent[rb] = ra
	} else {
		d.parent[rb] = ra
		d.rank[ra]++
	}
	return true
}

func KruskalMST(n int, edges []Edge) int {
	if n <= 1 {
		return 0
	}
	sorted := make([]Edge, len(edges))
	copy(sorted, edges)
	sort.Slice(sorted, func(i, j int) bool { return sorted[i].W < sorted[j].W })
	uf := newDSU(n)
	total, used := 0, 0
	for _, e := range sorted {
		if uf.union(e.U, e.V) {
			total += e.W
			used++
			if used == n-1 {
				return total
			}
		}
	}
	return -1
}
```

</details>


### 2. Prim's MST With Adjacency List and Min-Heap

Grow the tree from vertex `0` using lazy heap deletion (ignoring stale edges whose destination is already visited) and confirm both algorithms produce the exact same total weight `16`.

#### 💻 Prim's MST (Adjacency List + Min-Heap Vertex Expansion)

<details open>
<summary><b>Python</b></summary>

```python
import heapq
from typing import List, Tuple

def prim_mst(n: int, edges: List[Tuple[int, int, int]]) -> Tuple[int, List[Tuple[int, int, int]]]:
    if n <= 1:
        return 0, []
    adj: List[List[Tuple[int, int]]] = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))

    visited = [False] * n
    heap = [(0, 0, -1)]  # (weight, vertex, parent)
    total = 0
    visited_cnt = 0
    chosen: List[Tuple[int, int, int]] = []

    while heap and visited_cnt < n:
        w, u, parent = heapq.heappop(heap)
        if visited[u]:
            continue
        visited[u] = True
        visited_cnt += 1
        total += w
        if parent != -1:
            chosen.append((parent, u, w))
        for nxt, nw in adj[u]:
            if not visited[nxt]:
                heapq.heappush(heap, (nw, nxt, u))

    return (total, chosen) if visited_cnt == n else (-1, [])

if __name__ == "__main__":
    edges = [(0, 1, 2), (0, 3, 6), (1, 2, 3), (1, 3, 8), (1, 4, 5), (2, 4, 7), (3, 4, 9)]
    cost, picked = prim_mst(5, edges)
    assert cost == 16 and len(picked) == 4
    assert prim_mst(3, [(0, 2, 10), (0, 1, 1), (1, 2, 2)])[0] == 3
    print("✅ Python Prim MST 自测通过, 总造价 =", cost)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 小根堆：按边权 weight 升序弹出最轻跨界边
class MinEdgeHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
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
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.a[l][0] < this.a[s][0]) s = l;
        if (r < n && this.a[r][0] < this.a[s][0]) s = r;
        if (s === i) break;
        [this.a[i], this.a[s]] = [this.a[s], this.a[i]];
        i = s;
      }
    }
    return top;
  }
}

// Prim 最小生成树（O(E log V)）：从顶点 0 开始逐点扩张红方阵营
function primMST(n, edges) {
  if (n <= 1) return { totalWeight: 0, chosenEdges: [] };
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  const visited = new Array(n).fill(false);
  const heap = new MinEdgeHeap();
  // 堆元素格式: [weight, toVertex, fromVertex]
  heap.push([0, 0, -1]);

  let totalWeight = 0;
  let visitedCount = 0;
  const chosenEdges = [];

  while (heap.size > 0 && visitedCount < n) {
    const [w, u, from] = heap.pop();
    // 关键：必须在出堆时才检查并标记 visited，跳过过时的重边
    if (visited[u]) continue;
    visited[u] = true;
    visitedCount++;
    totalWeight += w;
    if (from !== -1) chosenEdges.push([from, u, w]);

    for (const [next, nw] of adj[u]) {
      if (!visited[next]) heap.push([nw, next, u]);
    }
  }

  if (visitedCount !== n) return { totalWeight: -1, chosenEdges: [] };
  return { totalWeight, chosenEdges };
}

// 自测验证：与 Kruskal 在同一张 5 点 7 边图上校验结果一致
const graphEdges = [
  [0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7], [3, 4, 9]
];
const pRes = primMST(5, graphEdges);
console.assert(pRes.totalWeight === 16 && pRes.chosenEdges.length === 4, "Prim 应算出与 Kruskal 相同的总权值 16");

// 不连通图校验
console.assert(primMST(4, [[0, 1, 1], [2, 3, 2]]).totalWeight === -1, "不连通图应安全返回 -1");

// 检验过时重边场景：0->2(10) 先入堆，但经 0->1(1)->2(2) 更便宜
const staleCheck = primMST(3, [[0, 2, 10], [0, 1, 1], [1, 2, 2]]);
console.assert(staleCheck.totalWeight === 3, "出堆标记 visited 应正确选中更轻边 1 + 2 = 3");

console.log("✅ Prim 小根堆最小生成树自测通过！总造价:", pRes.totalWeight, "选边:", JSON.stringify(pRes.chosenEdges));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type WeightedEdge = [number, number, number];

export function primMST(
  n: number,
  edges: WeightedEdge[]
): { totalWeight: number; chosenEdges: WeightedEdge[] } {
  if (n <= 1) return { totalWeight: 0, chosenEdges: [] };
  const adj: Array<Array<[number, number]>> = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  const visited = new Array<boolean>(n).fill(false);
  const heap: Array<[number, number, number]> = [];
  const push = (item: [number, number, number]) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = (): [number, number, number] => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };

  push([0, 0, -1]);
  let totalWeight = 0;
  let visitedCount = 0;
  const chosenEdges: WeightedEdge[] = [];

  while (heap.length > 0 && visitedCount < n) {
    const [w, u, from] = pop();
    if (visited[u]) continue;
    visited[u] = true;
    visitedCount++;
    totalWeight += w;
    if (from !== -1) chosenEdges.push([from, u, w]);
    for (const [next, nw] of adj[u]) {
      if (!visited[next]) push([nw, next, u]);
    }
  }
  if (visitedCount !== n) return { totalWeight: -1, chosenEdges: [] };
  return { totalWeight, chosenEdges };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PrimMST {
    public static int prim(int n, int[][] edges) {
        if (n <= 1) return 0;
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(new int[]{e[1], e[2]});
            adj.get(e[1]).add(new int[]{e[0], e[2]});
        }

        boolean[] visited = new boolean[n];
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.offer(new int[]{0, 0}); // {weight, vertex}

        int total = 0, count = 0;
        while (!pq.isEmpty() && count < n) {
            int[] cur = pq.poll();
            int w = cur[0], u = cur[1];
            if (visited[u]) continue;
            visited[u] = true;
            total += w;
            count++;
            for (int[] nb : adj.get(u)) {
                if (!visited[nb[0]]) pq.offer(new int[]{nb[1], nb[0]});
            }
        }
        return count == n ? total : -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <array>
#include <functional>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int primMST(int n, const vector<array<int, 3>>& edges) {
    if (n <= 1) return 0;
    vector<vector<pair<int, int>>> adj(n);
    for (const auto& [u, v, w] : edges) {
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }

    vector<bool> visited(n, false);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
    pq.push({0, 0}); // {weight, vertex}

    int total = 0, count = 0;
    while (!pq.empty() && count < n) {
        auto [w, u] = pq.top();
        pq.pop();
        if (visited[u]) continue;
        visited[u] = true;
        total += w;
        ++count;
        for (const auto& [nxt, nw] : adj[u]) {
            if (!visited[nxt]) pq.push({nw, nxt});
        }
    }
    return count == n ? total : -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

import "container/heap"

type primItem struct {
	w int
	u int
}

type primHeap []primItem

func (h primHeap) Len() int           { return len(h) }
func (h primHeap) Less(i, j int) bool { return h[i].w < h[j].w }
func (h primHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *primHeap) Push(x any)        { *h = append(*h, x.(primItem)) }
func (h *primHeap) Pop() any {
	old := *h
	item := old[len(old)-1]
	*h = old[:len(old)-1]
	return item
}

func PrimMST(n int, edges [][3]int) int {
	if n <= 1 {
		return 0
	}
	adj := make([][][2]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], [2]int{e[1], e[2]})
		adj[e[1]] = append(adj[e[1]], [2]int{e[0], e[2]})
	}

	visited := make([]bool, n)
	h := &primHeap{{w: 0, u: 0}}
	heap.Init(h)
	total, count := 0, 0

	for h.Len() > 0 && count < n {
		cur := heap.Pop(h).(primItem)
		if visited[cur.u] {
			continue
		}
		visited[cur.u] = true
		total += cur.w
		count++
		for _, nb := range adj[cur.u] {
			if !visited[nb[0]] {
				heap.Push(h, primItem{w: nb[1], u: nb[0]})
			}
		}
	}
	if count != n {
		return -1
	}
	return total
}
```

</details>


## Classic Variations and What to Learn Next

For complete Euclidean point graphs like **Min Cost to Connect All Points (LC 1584)** where $E = V(V-1)/2$, an $O(V^2)$ array-based Prim avoids constructing and sorting $O(V^2)$ edges and runs much faster than Kruskal. Sorting edges *descending* yields a **Maximum Spanning Tree** (widest-bottleneck network), while testing edge removal/forcing solves **Critical and Pseudo-Critical Edges (LC 1489)**.

Review the full trade-off in [Prim vs. Kruskal](https://algo.codefather.cn/en/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), deepen your foundation in [Union-Find (DSU)](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and practice graph connectivity on [Number of Islands (LC 200)](https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Course Schedule (LC 207)](https://algo.codefather.cn/en/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#1584 Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) (Medium)
- [#1135 Connecting Cities With Minimum Cost](https://leetcode.com/problems/connecting-cities-with-minimum-cost/) (Medium)
- [#1489 Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) (Hard)
- [#1168 Optimize Water Distribution in a Village](https://leetcode.com/problems/optimize-water-distribution-in-a-village/) (Hard)

## Frequently Asked Questions

**Q: Do Kruskal and Prim still work correctly when a graph contains negative edge weights?**

Yes! Unlike Dijkstra, the Cut Property depends solely on relative edge weight ordering. Adding any constant offset or having negative weights never invalidates Kruskal or Prim.

**Q: Is a connected weighted graph's Minimum Spanning Tree always unique?**

Not necessarily. If all edge weights are distinct, the MST is strictly unique; when duplicate edge weights exist, multiple distinct spanning trees can tie for the exact same minimum total weight.

**Q: In a coding interview, should I default to Kruskal or Prim?**

Default to Kruskal when given a sparse edge list [[u, v, w]] (short code with Union-Find). Switch to O(V²) array-based Prim for implicit complete graphs like LC 1584 where E = O(V²).

**Q: Why must heap-based Prim mark a vertex visited when popping from the heap rather than when pushing?**

An unvisited vertex may be reached via a heavy edge first (weight 10) and later via a much cheaper edge (weight 2) before being expanded. Marking visited at push time would reject the cheaper edge.

**Q: Can Kruskal or Prim be used directly on directed graphs?**

No. Directed graphs require a Minimum Spanning Arborescence solved via Chu-Liu / Edmonds' algorithm with cycle contraction, because directed edges break undirected Cut Property symmetry.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

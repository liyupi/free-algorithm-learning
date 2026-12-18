# Kruskal's MST (Kruskal 最小生成树)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Kruskal's algorithm finds a Minimum Spanning Tree (MST) of a weighted undirected graph using an edge-centric greedy strategy. It sorts all candidate edges by ascending weight and scans them with a Union-Find structure, adding each edge that merges two disconnected components and skipping any edge that would form a cycle until $V - 1$ edges are selected.

Its hallmark strengths are concise code and natural synergy with sparse graphs and edge lists, running in $O(E \log E)$ time (dominated by sorting) and $O(V)$ auxiliary space.

Telecom fiber network design, single-linkage K-clustering in data mining, procedural maze generation, and graph-based image segmentation all build directly on Kruskal's algorithm.

The #1 intuition to remember first: pick the cheapest available edge that does not create a cycle, powered by near-$O(1)$ Union-Find cycle checks and mathematically guaranteed by the Cut Property.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(E log E)` | `O(V)` | `O(E log E)` |

![Kruskal's MST Whiteboard Diagram](../../../../assets/whiteboard/kruskal-en.jpg)

## Wiring Five Office Buildings at Minimum Total Cost

Suppose you need to run fiber cables connecting `5` campus buildings (`0..4`) so every building can reach every other building at the **lowest total construction cost**.

A connected subgraph linking all `V` vertices with zero redundant cycles is a tree containing exactly `V - 1` edges. Among all such spanning trees, the one with minimum total edge weight is a **Minimum Spanning Tree (MST)**.

**Kruskal's Algorithm** tackles this like a savvy procurement lead. Ignoring which building you start from, it sorts every candidate cable from **cheapest to most expensive** and inspects them one by one. If a cable connects two buildings that are not yet linked, buy and lay it. If those two buildings are already connected through cheaper cables, laying another creates a wasteful cycle—skip it. The moment you accept `V - 1` cables, stop immediately!

## Why Greedy Edge Picking Never Regrets (The Cut Property)

Why doesn't greedily picking the cheapest available cycle-free edge ever trap you in a suboptimal solution? The proof rests on the **Cut Property**.

![Cut Property exchange argument: swapping heavier crossing edge e' for lightest bridge e keeps a valid MST](../../../../assets/whiteboard/kruskal-cut-property-en.jpg)

Right before Kruskal selects edge $e = (u, v)$, vertices `u` and `v` sit in different components. Partition the graph into $S$ (the component containing `u`) and $V \setminus S$ (all other vertices). Because Kruskal scans edges in ascending weight order, no lighter edge crosses between $S$ and $V \setminus S$—so **$e$ is guaranteed to be a lightest edge crossing the cut $(S, V \setminus S)$**.

Suppose an optimal MST $T^*$ did not include $e$. Adding $e$ to $T^*$ creates a unique cycle that must cross back across the cut via some other edge $e' \in T^*$. Since $w(e) \le w(e')$, swapping $e'$ out for $e$ yields another valid spanning tree with total weight at most that of $T^*$. Therefore every Kruskal pick is provably safe.

## Why Union-Find Is Kruskal's Perfect Partner

Testing whether candidate edge `(u, v)` closes a cycle with DFS/BFS on every edge would take $O(E \cdot V)$. Pairing Kruskal with [Union-Find (DSU)](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) using path compression and union-by-size answers `find(u) == find(v)` and `union(u, v)` in amortized $O(\alpha(V)) \approx O(1)$. Sorting the edges then dominates the entire algorithm in **$O(E \log E)$** time and $O(V)$ auxiliary space.

## Step-by-Step Trace on Five Buildings

Given `5` vertices and `7` sorted edges `(0,1,2), (2,3,3), (1,2,4), (0,2,5), (1,4,6), (3,4,7), (0,3,8)`:

![Union-Find checks endpoint roots in O(α(V)): different roots merge, identical roots skip cycle](../../../../assets/whiteboard/kruskal-dsu-cycle-skip-en.jpg)

| Step | Candidate `(u, v, w)` | `find(u)` vs `find(v)` | Decision | Connected Components | Accepted & Total Cost |
| --- | --- | --- | --- | --- | --- |
| 1 | `(0, 1, 2)` | `0 ≠ 1` | Accept | `{0,1}, {2}, {3}, {4}` | `1` edge, cost `2` |
| 2 | `(2, 3, 3)` | `2 ≠ 3` | Accept | `{0,1}, {2,3}, {4}` | `2` edges, cost `5` |
| 3 | `(1, 2, 4)` | `0 ≠ 2` | Accept | `{0,1,2,3}, {4}` | `3` edges, cost `9` |
| 4 | `(0, 2, 5)` | `0 == 0` | Cycle — Skip | `{0,1,2,3}, {4}` | `3` edges, cost `9` |
| 5 | `(1, 4, 6)` | `0 ≠ 4` | Accept & Stop | `{0,1,2,3,4}` | `4` edges, cost `15` |

Once `V - 1 = 4` edges are accepted, edges `(3, 4, 7)` and `(0, 3, 8)` are never even inspected. If the original graph is disconnected, fewer than `V - 1` edges get chosen, producing a **Minimum Spanning Forest**.

| Stage | Operation | Time Complexity | Space Complexity |
| --- | --- | --- | --- |
| Edge Sorting | Sort all `E` edges ascending by weight | $O(E \log E)$ | $O(\log E)$ – $O(E)$ |
| Union-Find Loop | At most `E` calls to `find` / `union` | $O(E \cdot \alpha(V))$ | $O(V)$ |
| Overall | Dominated by sorting ($\log E = O(\log V)$) | $O(E \log E)$ | $O(V)$ extra |

## Where Kruskal Powers Real-World Engineering

**Telecom, Power Grid & Backbone Cabling** operates on sparse candidate [Edge Lists](https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), making Kruskal a direct fit—including incremental upgrades where pre-existing lines are pre-unioned for free.

**Single-Linkage K-Clustering** halts Kruskal as soon as `V - K` merges reduce the graph to `K` components, mathematically maximizing the minimum spacing between distinct clusters.

**Procedural Maze Generation** assigns random weights to grid walls and runs Kruskal to carve guaranteed loop-free, fully reachable mazes in a few dozen lines.

**Graph-Based Image Segmentation** (Felzenszwalb-Huttenlocher, built into OpenCV & scikit-image) sorts neighboring pixel dissimilarities and merges regions dynamically via Union-Find.

## Comparing Kruskal and Prim

Kruskal grows a forest edge-by-edge ($O(E \log E)$), excelling on sparse graphs and raw edge lists. [Prim's Algorithm](https://algo.codefather.cn/en/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) grows one connected tree vertex-by-vertex, beating Kruskal on dense complete graphs via its $O(V^2)$ array form. Dive deeper with [Prim vs. Kruskal](https://algo.codefather.cn/en/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Minimum Spanning Tree (Greedy)](https://algo.codefather.cn/en/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Union-Find vs. DFS](https://algo.codefather.cn/en/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Core Kruskal MST, Then Extend to K-Clustering & Pre-Existing Links

Always copy the edge list before sorting so you never mutate caller inputs unexpectedly.

### 1. Core Kruskal MST With Path-Compressed Union-Find

#### 💻 Core Kruskal MST With Path-Compressed Union-Find

<details open>
<summary><b>Python</b></summary>

```python
class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        return True


def kruskal_mst(n: int, edges: list[tuple[int, int, int]]) -> tuple[bool, int, list[tuple[int, int, int]]]:
    uf = UnionFind(n)
    mst: list[tuple[int, int, int]] = []
    total = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        if uf.union(u, v):
            mst.append((u, v, w))
            total += w
            if len(mst) == n - 1:
                break
    connected = len(mst) == n - 1
    return connected, (total if connected else -1), mst


if __name__ == "__main__":
    es = [(0, 1, 2), (2, 3, 3), (1, 2, 4), (0, 2, 5), (1, 4, 6), (3, 4, 7), (0, 3, 8)]
    ok, cost, picked = kruskal_mst(5, es)
    assert ok and cost == 15 and len(picked) == 4
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array(n).fill(1);
    this.components = n;
  }
  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]]; // 隔代路径压缩
      x = this.parent[x];
    }
    return x;
  }
  union(a, b) {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    this.components--;
    return true;
  }
}

function kruskalMST(n, edges) {
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  const uf = new UnionFind(n);
  const mstEdges = [];
  let totalCost = 0;

  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) {
      mstEdges.push([u, v, w]);
      totalCost += w;
      if (mstEdges.length === n - 1) break; // 凑满 V - 1 条边提前收工
    }
  }

  const connected = mstEdges.length === n - 1;
  return { connected, totalCost: connected ? totalCost : -1, mstEdges };
}

const campusEdges = [
  [0, 1, 2], [2, 3, 3], [1, 2, 4], [0, 2, 5],
  [1, 4, 6], [3, 4, 7], [0, 3, 8],
];
const res = kruskalMST(5, campusEdges);
if (!res.connected || res.totalCost !== 15 || res.mstEdges.length !== 4) {
  throw new Error("Kruskal MST mismatch: " + JSON.stringify(res));
}

// 验证不连通图准确返回 connected = false
const disc = kruskalMST(4, [[0, 1, 3], [2, 3, 4]]);
if (disc.connected || disc.totalCost !== -1) {
  throw new Error("Disconnected graph should report connected=false");
}

console.log("最小生成树总造价:", res.totalCost, "| 选中边:", JSON.stringify(res.mstEdges));
console.log("不连通图检测:", disc.connected);
console.log("✅ kruskal-core self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class UnionFind {
  private parent: number[];
  private size: number[];

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array<number>(n).fill(1);
  }

  find(x: number): number {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }

  union(a: number, b: number): boolean {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    return true;
  }
}

export function kruskalMST(
  n: number,
  edges: Array<[number, number, number]>
): { connected: boolean; totalCost: number; mstEdges: Array<[number, number, number]> } {
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  const uf = new UnionFind(n);
  const mstEdges: Array<[number, number, number]> = [];
  let totalCost = 0;

  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) {
      mstEdges.push([u, v, w]);
      totalCost += w;
      if (mstEdges.length === n - 1) break;
    }
  }
  const connected = mstEdges.length === n - 1;
  return { connected, totalCost: connected ? totalCost : -1, mstEdges };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KruskalMST {
    static class DSU {
        int[] parent, size;
        DSU(int n) {
            parent = new int[n];
            size = new int[n];
            for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        }
        int find(int x) {
            while (parent[x] != x) {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        }
        boolean union(int a, int b) {
            int ra = find(a), rb = find(b);
            if (ra == rb) return false;
            if (size[ra] < size[rb]) { int t = ra; ra = rb; rb = t; }
            parent[rb] = ra;
            size[ra] += size[rb];
            return true;
        }
    }

    public static int minCost(int n, int[][] edges) {
        int[][] copy = edges.clone();
        Arrays.sort(copy, Comparator.comparingInt(e -> e[2]));
        DSU dsu = new DSU(n);
        int total = 0, picked = 0;
        for (int[] e : copy) {
            if (dsu.union(e[0], e[1])) {
                total += e[2];
                if (++picked == n - 1) return total;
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
#include <vector>
#include <tuple>
#include <algorithm>
#include <numeric>

struct DSU {
    std::vector<int> parent, sz;
    explicit DSU(int n) : parent(n), sz(n, 1) {
        std::iota(parent.begin(), parent.end(), 0);
    }
    int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    bool unite(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (sz[ra] < sz[rb]) std::swap(ra, rb);
        parent[rb] = ra;
        sz[ra] += sz[rb];
        return true;
    }
};

int kruskalMST(int n, std::vector<std::tuple<int, int, int>> edges) {
    std::sort(edges.begin(), edges.end(),
              [](const auto& a, const auto& b) { return std::get<2>(a) < std::get<2>(b); });
    DSU dsu(n);
    int total = 0, picked = 0;
    for (auto [u, v, w] : edges) {
        if (dsu.unite(u, v)) {
            total += w;
            if (++picked == n - 1) return total;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "sort"

type dsu struct {
	parent, size []int
}

func newDSU(n int) *dsu {
	p := make([]int, n)
	s := make([]int, n)
	for i := 0; i < n; i++ {
		p[i], s[i] = i, 1
	}
	return &dsu{parent: p, size: s}
}

func (d *dsu) find(x int) int {
	for d.parent[x] != x {
		d.parent[x] = d.parent[d.parent[x]]
		x = d.parent[x]
	}
	return x
}

func (d *dsu) union(a, b int) bool {
	ra, rb := d.find(a), d.find(b)
	if ra == rb {
		return false
	}
	if d.size[ra] < d.size[rb] {
		ra, rb = rb, ra
	}
	d.parent[rb] = ra
	d.size[ra] += d.size[rb]
	return true
}

func KruskalMST(n int, edges [][3]int) (int, bool) {
	sorted := append([][3]int(nil), edges...)
	sort.Slice(sorted, func(i, j int) bool { return sorted[i][2] < sorted[j][2] })
	uf := newDSU(n)
	total, picked := 0, 0
	for _, e := range sorted {
		if uf.union(e[0], e[1]) {
			total += e[2]
			picked++
			if picked == n-1 {
				return total, true
			}
		}
	}
	return -1, false
}
```

</details>


### 2. Upgrade to Maximum-Spacing K-Clustering & Pre-Existing Edges

#### 💻 Engineering Variant: Max-Spacing K-Clustering & Pre-Existing Links

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict

def kruskal_cluster(
    n: int,
    edges: list[tuple[int, int, int]],
    k: int,
    pre_linked: list[tuple[int, int]] | None = None,
) -> tuple[list[list[int]], int, int]:
    parent = list(range(n))
    components = n

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def unite(a: int, b: int) -> bool:
        nonlocal components
        ra, rb = find(a), find(b)
        if ra == rb:
            return False
        parent[rb] = ra
        components -= 1
        return True

    for u, v in (pre_linked or []):
        unite(u, v)

    added_cost = 0
    max_spacing = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        if find(u) == find(v):
            continue
        if components > k:
            unite(u, v)
            added_cost += w
        else:
            max_spacing = w
            break

    groups: dict[int, list[int]] = defaultdict(list)
    for i in range(n):
        groups[find(i)].append(i)
    return list(groups.values()), added_cost, max_spacing


if __name__ == "__main__":
    es = [(0, 1, 1), (1, 2, 2), (0, 2, 3), (3, 4, 1), (4, 5, 2), (2, 3, 10), (1, 4, 12)]
    clusters, _, spacing = kruskal_cluster(6, es, 2)
    assert len(clusters) == 2 and spacing == 10
    _, inc_cost, _ = kruskal_cluster(6, es, 1, [(0, 1)])
    assert inc_cost == 15
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function kruskalCluster(n, edges, k, preLinked = []) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let components = n;
  const unite = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra === rb) return false;
    parent[rb] = ra;
    components--;
    return true;
  };

  // 先合入既有免费线路
  for (const [u, v] of preLinked) unite(u, v);

  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  let addedCost = 0;
  let maxSpacing = 0;

  for (const [u, v, w] of sorted) {
    if (find(u) === find(v)) continue;
    if (components > k) {
      unite(u, v);
      addedCost += w;
    } else {
      // 已经缩减到 k 个簇后，第一条跨簇边权值就是最大类间间距
      maxSpacing = w;
      break;
    }
  }

  const groups = new Map();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(i);
  }
  return {
    clusters: [...groups.values()],
    addedCost,
    maxSpacing,
  };
}

// 6 个样本点天然聚成两簇 {0,1,2} 和 {3,4,5}，簇间最短桥距为 10
const sampleEdges = [
  [0, 1, 1], [1, 2, 2], [0, 2, 3],
  [3, 4, 1], [4, 5, 2],
  [2, 3, 10], [1, 4, 12],
];
const k2 = kruskalCluster(6, sampleEdges, 2);
if (k2.clusters.length !== 2 || k2.maxSpacing !== 10) {
  throw new Error("Expected 2 clusters with spacing 10");
}

// 场景 2：如果 0-1 已铺过旧光缆，全连通 k=1 时只需补拉剩余边
const incremental = kruskalCluster(6, sampleEdges, 1, [[0, 1]]);
if (incremental.clusters.length !== 1 || incremental.addedCost !== 15) {
  throw new Error("Expected incremental cost 15, got " + incremental.addedCost);
}

console.log("K=2 聚类结果:", JSON.stringify(k2.clusters), "| 最大类间间距:", k2.maxSpacing);
console.log("含旧光缆(0-1)增量全连通新增造价:", incremental.addedCost);
console.log("✅ kruskal-clustering self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface ClusterResult {
  clusters: number[][];
  addedCost: number;
  maxSpacing: number;
}

export function kruskalCluster(
  n: number,
  edges: Array<[number, number, number]>,
  k: number,
  preLinked: Array<[number, number]> = []
): ClusterResult {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let components = n;
  const unite = (a: number, b: number): boolean => {
    const ra = find(a), rb = find(b);
    if (ra === rb) return false;
    parent[rb] = ra;
    components--;
    return true;
  };

  for (const [u, v] of preLinked) unite(u, v);

  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  let addedCost = 0;
  let maxSpacing = 0;

  for (const [u, v, w] of sorted) {
    if (find(u) === find(v)) continue;
    if (components > k) {
      unite(u, v);
      addedCost += w;
    } else {
      maxSpacing = w;
      break;
    }
  }

  const groups = new Map<number, number[]>();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r)!.push(i);
  }
  return { clusters: [...groups.values()], addedCost, maxSpacing };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KruskalClustering {
    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public static int maxSpacingKClusters(int n, int[][] edges, int k) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int[][] sorted = edges.clone();
        Arrays.sort(sorted, Comparator.comparingInt(e -> e[2]));

        int components = n;
        for (int[] e : sorted) {
            int ra = find(parent, e[0]), rb = find(parent, e[1]);
            if (ra == rb) continue;
            if (components > k) {
                parent[rb] = ra;
                components--;
            } else {
                return e[2];
            }
        }
        return 0;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <tuple>
#include <algorithm>
#include <numeric>

int maxSpacingKClusters(int n, std::vector<std::tuple<int, int, int>> edges, int k) {
    std::vector<int> parent(n);
    std::iota(parent.begin(), parent.end(), 0);
    auto find = [&](int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };

    std::sort(edges.begin(), edges.end(),
              [](const auto& a, const auto& b) { return std::get<2>(a) < std::get<2>(b); });
    int components = n;
    for (auto [u, v, w] : edges) {
        int ra = find(u), rb = find(v);
        if (ra == rb) continue;
        if (components > k) {
            parent[rb] = ra;
            components--;
        } else {
            return w;
        }
    }
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "sort"

func MaxSpacingKClusters(n int, edges [][3]int, k int) int {
	parent := make([]int, n)
	for i := range parent {
		parent[i] = i
	}
	find := func(x int) int {
		for parent[x] != x {
			parent[x] = parent[parent[x]]
			x = parent[x]
		}
		return x
	}

	sorted := append([][3]int(nil), edges...)
	sort.Slice(sorted, func(i, j int) bool { return sorted[i][2] < sorted[j][2] })

	components := n
	for _, e := range sorted {
		ra, rb := find(e[0]), find(e[1])
		if ra == rb {
			continue
		}
		if components > k {
			parent[rb] = ra
			components--
		} else {
			return e[2]
		}
	}
	return 0
}
```

</details>


## Classic Variants & What to Learn Next

Flip the sort comparator for a **Maximum Spanning Tree**, read the final chosen edge for a **Minimum Bottleneck Spanning Tree** (every MST is automatically an MBST), test edge removal/forcing for **Critical & Pseudo-Critical Edges** (LC 1489), or look into **Borůvka's Algorithm** for parallel distributed MST computation in $O(\log V)$ rounds.

Keep moving forward:

1. Study [Prim's MST](https://algo.codefather.cn/en/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) next to see when vertex-growing overtakes edge-sorting.
2. Review [Union-Find (DSU)](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Edge List](https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice **LeetCode 1584** and **LeetCode 1135** linked below.

## Curated LeetCode Practice

- [#1584 Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) (Medium)
- [#1135 Connecting Cities With Minimum Cost](https://leetcode.com/problems/connecting-cities-with-minimum-cost/) (Medium)
- [#1168 Optimize Water Distribution in a Village](https://leetcode.com/problems/optimize-water-distribution-in-a-village/) (Hard)
- [#1489 Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) (Hard)

## Frequently Asked Questions

**Q: When should I choose Kruskal over Prim for computing an MST?**

Pick Kruskal for sparse graphs and raw edge lists (clean code, fast O(E log E)). Pick O(V²) dense-array Prim for dense or complete graphs (E ≈ V²) to avoid allocating and sorting O(V²) edges.

**Q: Why are O(E log E) and O(E log V) asymptotically identical for Kruskal's algorithm?**

In a simple graph, E <= V(V - 1)/2 < V², so log(E) < 2 log(V). Dropping the constant factor of 2 makes O(E log E) and O(E log V) mathematically equivalent.

**Q: Do I need to strip self-loops or parallel edges before running Kruskal's algorithm?**

No extra preprocessing is needed: self-loops immediately fail find(u) != find(v), and among parallel edges the cheapest one merges u and v first while pricier duplicates are skipped automatically.

**Q: How do I adapt Kruskal for a Maximum Spanning Tree or a Minimum Spanning Forest?**

For a Maximum Spanning Tree, simply sort edges in descending weight order—everything else stays identical. For a Minimum Spanning Forest on a disconnected graph, just keep all accepted edges after scanning without failing on count < V - 1.

**Q: If a graph has duplicate edge weights, does that mean the MST is definitely not unique?**

Not necessarily—a 3-node path with two weight-5 edges has duplicate weights yet only one possible spanning tree! The converse is always true: if all edge weights are distinct, the MST is guaranteed to be unique.

**Q: How does LeetCode 1168 (building wells at vertices plus pipes between vertices) reduce to standard Kruskal MST?**

Introduce one virtual super-node 0 representing the water source, and convert building a well of cost w at house i into an edge (0, i, w). Running plain Kruskal across all n + 1 vertices immediately finds the optimal mix of wells and pipes.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

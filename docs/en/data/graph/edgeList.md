# Edge List (边列表)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

An Edge List is the simplest graph representation of all: instead of grouping neighbors per vertex or allocating a V × V grid, it stores every edge flatly as a tuple (u, v, weight) inside a single list. It uses minimal O(E) memory and excels at global sorting or sequential edge sweeps, while looking up one vertex's neighbors or testing an edge takes O(E).

Relational database edge tables, COO sparse tensors in PyTorch Geometric, raw interview inputs like edges = [[u, v, w]], Kruskal's MST, and Bellman-Ford relaxation all work natively on edge lists.

Remember one guiding intuition: think edge-first. Whenever an algorithm processes edges globally rather than expanding from one vertex at a time, an Edge List is the cleanest structure available.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(E)` | `O(E)` | `O(E)` |

![Edge List Whiteboard Diagram](../../../../assets/whiteboard/edgeList-en.jpg)

## Understanding Edge Lists Through a Stack of Cabling Quotes

Imagine wiring fiber-optic cables across a new office campus. Contractors hand you a stack of quotes where every line lists just three fields: starting building, destination building, and installation cost.

If your goal is to connect every building for the lowest total cost, you don't need to file those quotes into per-building folders or build a massive building-by-building grid. You simply sort the whole stack from cheapest to most expensive and greedily approve each cable that doesn't create a redundant loop.

An **Edge List** stores a graph the exact same way inside a single flat [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Each entry is a compact tuple `[u, v]` (unweighted) or `[u, v, weight]` (weighted), such as `[[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5]]`. No nested lists, no wasted matrix cells, and trivially serializable to CSV, JSON, or SQL tables.

**While adjacency lists and matrices revolve around vertices, an Edge List is the one representation organized purely around edges.**

## Why Edge Lists Are Ultra-Simple Yet Specialized

Because an edge list maintains no per-vertex index, its strengths and weaknesses are crystal clear.

![One O(V + E) pass converts a raw Edge List into grouped adjacency buckets while keeping isolated vertices](../../../../assets/whiteboard/edgeList-to-adjlist-en.jpg)

Operations over the entire edge collection are fast and cache-friendly. Appending a new edge is amortized $O(1)$. Scanning every edge sequentially takes $O(E)$ with top CPU cache locality, and sorting all edges by weight takes standard $O(E \log E)$. Space stays strictly $O(E)$, making it ultra-compact for sparse graphs.

However, the moment you ask "what are all neighbors of vertex `u`?" or "does edge `(u, v)` exist?", you have no shortcut—you must scan all $E$ entries in $O(E)$. Running BFS or Dijkstra directly on an edge list would degrade from $O(V + E)$ to $O(V \cdot E)$ and time out on large inputs.

| Operation | What Happens Under the Hood | Time Complexity |
| --- | --- | --- |
| Total Space | Flat array holding $E$ edge tuples | $O(E)$ |
| Add Edge `(u, v, w)` | Append one entry to the tail | Amortized $O(1)$ |
| Iterate All Edges | Linear scan from index `0` to `E - 1` | $O(E)$ |
| Sort All Edges by Weight | Standard comparison sort over the flat array | $O(E \log E)$ |
| Find Neighbors of `u` | Scan every edge to filter those incident to `u` | $O(E)$ |
| Check Edge `(u, v)` | Linear scan across all $E$ edges | $O(E)$ |
| Convert to Adjacency List | One linear pass grouping edges into $V$ neighbor lists | $O(V + E)$ |

That table explains why coding platforms deliver graph inputs as an edge list `edges = [[u, v]]` (compact for serialization), while your BFS/DFS solutions convert it into an adjacency list in 3 lines right at the top.

## Where Edge Lists Shine in Real Engineering

Edge lists are the universal interchange format for graphs across databases, storage files, and GPU ML pipelines.

Relational databases and data warehouses almost always persist graphs as edge tables—such as `user_follow(follower_id, followee_id, created_at)` or `transfers(from_acct, to_acct, amount, ts)`. New relationships simply append rows cleanly.

In graph deep learning frameworks like PyTorch Geometric and DGL, edge lists appear as **COO (Coordinate List)** sparse tensors: a 2 × E `edge_index` matrix holding all source IDs in row 0 and all target IDs in row 1. Splitting work evenly across edge indices avoids GPU thread imbalance caused by wildly varying vertex degrees.

Network cabling planners feed candidate link edge lists straight into [Kruskal's MST](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with [Union-Find](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), while flight-routing and arbitrage engines pass edge lists directly into [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for iterative global edge relaxation.

## Keep the Edge List or Convert It?

Check the algorithm's inner loop to decide instantly:

- **Keep the Edge List as-is** for [Kruskal's MST](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and pure [Union-Find](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) connectivity or cycle checks.
- **Convert in $O(V + E)$ first** into an [Adjacency List](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (or [Adjacency Matrix](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for small Floyd-Warshall graphs) whenever you run [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [DFS](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), or [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Compare edge-centric vs. vertex-centric trade-offs in [Prim vs. Kruskal](https://algo.codefather.cn/en/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build an Edge List and Run Kruskal's MST Directly on It

Let's start with a clean `EdgeListGraph` featuring sorting and $O(V + E)$ adjacency-list conversion, then solve a full Minimum Spanning Tree using Kruskal's algorithm directly over the flat edge array.

![Sorting the Edge List and checking cycles via Union-Find picks the 3 cheapest MST edges totaling 19](../../../../assets/whiteboard/edgeList-kruskal-flow-en.jpg)

### 1. Edge List With Sorting & Adjacency List Conversion

Notice how `toAdjacencyList(vertexCount)` always pre-allocates all `vertexCount` buckets so isolated vertices never vanish during conversion.

#### 💻 Edge List & Adjacency List Conversion (EdgeListGraph)

<details open>
<summary><b>Python</b></summary>

```python
class EdgeListGraph:
    def __init__(self, vertex_count: int):
        self.v = vertex_count
        self.edges: list[tuple[int, int, int]] = []

    def add_edge(self, u: int, v: int, weight: int = 1) -> None:
        self.edges.append((u, v, weight))

    def sorted_by_weight(self) -> list[tuple[int, int, int]]:
        return sorted(self.edges, key=lambda e: e[2])

    def to_adjacency_list(self, directed: bool = False) -> list[list[tuple[int, int]]]:
        adj: list[list[tuple[int, int]]] = [[] for _ in range(self.v)]
        for u, v, w in self.edges:
            adj[u].append((v, w))
            if not directed:
                adj[v].append((u, w))
        return adj
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class EdgeListGraph {
  constructor(vertexCount) {
    this.v = vertexCount;
    this.edges = [];
  }

  // 均摊 O(1) 追加一条边
  addEdge(u, v, weight = 1) {
    this.edges.push({ u, v, weight });
  }

  // 返回按权重升序排列的新边列表（不破坏原始插入顺序）
  sortedByWeight() {
    return this.edges.slice().sort((a, b) => a.weight - b.weight);
  }

  // O(V + E) 一键转换为带权邻接表（保留所有孤立顶点）
  toAdjacencyList(directed = false) {
    const adj = Array.from({ length: this.v }, () => []);
    for (const { u, v, weight } of this.edges) {
      adj[u].push({ to: v, weight });
      if (!directed) adj[v].push({ to: u, weight });
    }
    return adj;
  }
}

// 运行演示与自测（包含孤立顶点 4）
const g = new EdgeListGraph(5);
g.addEdge(0, 1, 8);
g.addEdge(0, 2, 3);
g.addEdge(1, 3, 5);
g.addEdge(2, 3, 2);

const sorted = g.sortedByWeight();
const adj = g.toAdjacencyList(false);
console.log("按权排序首条最便宜边:", sorted[0]);
console.log("转邻接表后顶点 2 的邻居:", adj[2], "孤立点 4:", adj[4]);
const ok = sorted[0].weight === 2 && adj.length === 5 && adj[2].length === 2 && adj[4].length === 0;
console.log(ok ? "✅ 边列表排序与转邻接表测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface Edge {
  u: number;
  v: number;
  weight: number;
}

class EdgeListGraph {
  public readonly edges: Edge[] = [];

  constructor(public readonly v: number) {}

  addEdge(u: number, v: number, weight = 1): void {
    this.edges.push({ u, v, weight });
  }

  sortedByWeight(): Edge[] {
    return this.edges.slice().sort((a, b) => a.weight - b.weight);
  }

  toAdjacencyList(directed = false): Array<Array<{ to: number; weight: number }>> {
    const adj: Array<Array<{ to: number; weight: number }>> = Array.from(
      { length: this.v },
      () => []
    );
    for (const { u, v, weight } of this.edges) {
      adj[u].push({ to: v, weight });
      if (!directed) adj[v].push({ to: u, weight });
    }
    return adj;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class EdgeListGraph {
    public record Edge(int u, int v, int weight) {}

    private final int vertexCount;
    private final List<Edge> edges = new ArrayList<>();

    public EdgeListGraph(int vertexCount) {
        this.vertexCount = vertexCount;
    }

    public void addEdge(int u, int v, int weight) {
        edges.add(new Edge(u, v, weight));
    }

    public List<Edge> sortedByWeight() {
        List<Edge> copy = new ArrayList<>(edges);
        copy.sort(Comparator.comparingInt(Edge::weight));
        return copy;
    }

    public List<List<int[]>> toAdjacencyList(boolean directed) {
        List<List<int[]>> adj = new ArrayList<>(vertexCount);
        for (int i = 0; i < vertexCount; i++) adj.add(new ArrayList<>());
        for (Edge e : edges) {
            adj.get(e.u()).add(new int[]{e.v(), e.weight()});
            if (!directed) adj.get(e.v()).add(new int[]{e.u(), e.weight()});
        }
        return adj;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>
#include <vector>

struct Edge {
    int u, v, weight;
};

class EdgeListGraph {
    int vertexCount;
    std::vector<Edge> edges;

public:
    explicit EdgeListGraph(int v) : vertexCount(v) {}

    void addEdge(int u, int v, int weight = 1) {
        edges.push_back({u, v, weight});
    }

    std::vector<Edge> sortedByWeight() const {
        auto copy = edges;
        std::sort(copy.begin(), copy.end(),
                  [](const Edge& a, const Edge& b) { return a.weight < b.weight; });
        return copy;
    }

    std::vector<std::vector<std::pair<int, int>>> toAdjacencyList(bool directed = false) const {
        std::vector<std::vector<std::pair<int, int>>> adj(vertexCount);
        for (const auto& e : edges) {
            adj[e.u].emplace_back(e.v, e.weight);
            if (!directed) adj[e.v].emplace_back(e.u, e.weight);
        }
        return adj;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "sort"

type Edge struct{ U, V, Weight int }
type Neighbor struct{ To, Weight int }

type EdgeListGraph struct {
	v     int
	edges []Edge
}

func NewEdgeListGraph(v int) *EdgeListGraph {
	return &EdgeListGraph{v: v}
}

func (g *EdgeListGraph) AddEdge(u, v, w int) {
	g.edges = append(g.edges, Edge{u, v, w})
}

func (g *EdgeListGraph) SortedByWeight() []Edge {
	out := append([]Edge(nil), g.edges...)
	sort.Slice(out, func(i, j int) bool { return out[i].Weight < out[j].Weight })
	return out
}

func (g *EdgeListGraph) ToAdjacencyList(directed bool) [][]Neighbor {
	adj := make([][]Neighbor, g.v)
	for _, e := range g.edges {
		adj[e.U] = append(adj[e.U], Neighbor{e.V, e.Weight})
		if !directed {
			adj[e.V] = append(adj[e.V], Neighbor{e.U, e.Weight})
		}
	}
	return adj
}
```

</details>


### 2. Running Kruskal's MST Directly on the Edge List

Sort the flat edge list by weight, iterate once, and let Union-Find accept every edge that connects two separate components until `V - 1` edges are chosen—zero adjacency list required.

#### 💻 Kruskal's MST Directly Over an Edge List

<details open>
<summary><b>Python</b></summary>

```python
def kruskal_mst(vertex_count: int, edges: list[tuple[int, int, int]]):
    parent = list(range(vertex_count))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total_cost = 0
    chosen = []
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru == rv:
            continue
        parent[ru] = rv
        total_cost += w
        chosen.append((u, v, w))
        if len(chosen) == vertex_count - 1:
            break
    return (total_cost, chosen) if len(chosen) == vertex_count - 1 else None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function kruskalMST(vertexCount, edges) {
  // 拷贝并按边权从小到大排序：O(E log E)
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: vertexCount }, (_, i) => i);

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // 路径压缩
      x = parent[x];
    }
    return x;
  };

  let totalCost = 0;
  const chosen = [];
  for (const [u, v, w] of sorted) {
    const ru = find(u);
    const rv = find(v);
    if (ru === rv) continue; // 两端已连通，再连会成环
    parent[ru] = rv;
    totalCost += w;
    chosen.push([u, v, w]);
    if (chosen.length === vertexCount - 1) break;
  }
  return chosen.length === vertexCount - 1 ? { totalCost, chosen } : null;
}

// 运行演示与自测：4 栋楼的候选光纤报价边列表 [楼A, 楼B, 造价]
const quotes = [
  [0, 1, 10],
  [0, 2, 6],
  [0, 3, 5],
  [1, 3, 15],
  [2, 3, 4],
];
const res = kruskalMST(4, quotes);
console.log("最低布线总造价:", res.totalCost, "选中线路:", res.chosen);
const ok = res !== null && res.totalCost === 19 && res.chosen.length === 3;
console.log(ok ? "✅ 边列表 Kruskal 最小生成树验证通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function kruskalMST(
  vertexCount: number,
  edges: Array<[number, number, number]>
): { totalCost: number; chosen: Array<[number, number, number]> } | null {
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: vertexCount }, (_, i) => i);

  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  let totalCost = 0;
  const chosen: Array<[number, number, number]> = [];
  for (const edge of sorted) {
    const [u, v, w] = edge;
    const ru = find(u);
    const rv = find(v);
    if (ru === rv) continue;
    parent[ru] = rv;
    totalCost += w;
    chosen.push(edge);
    if (chosen.length === vertexCount - 1) break;
  }
  return chosen.length === vertexCount - 1 ? { totalCost, chosen } : null;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KruskalEdgeList {
    private static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public static int kruskalCost(int n, int[][] edges) {
        int[][] sorted = edges.clone();
        Arrays.sort(sorted, Comparator.comparingInt(e -> e[2]));
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;

        int total = 0, picked = 0;
        for (int[] e : sorted) {
            int ru = find(parent, e[0]), rv = find(parent, e[1]);
            if (ru == rv) continue;
            parent[ru] = rv;
            total += e[2];
            if (++picked == n - 1) return total;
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

int kruskalCost(int n, std::vector<std::array<int, 3>> edges) {
    std::sort(edges.begin(), edges.end(),
              [](const auto& a, const auto& b) { return a[2] < b[2]; });
    std::vector<int> parent(n);
    std::iota(parent.begin(), parent.end(), 0);
    auto find = [&](int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    int total = 0, picked = 0;
    for (const auto& [u, v, w] : edges) {
        int ru = find(u), rv = find(v);
        if (ru == rv) continue;
        parent[ru] = rv;
        total += w;
        if (++picked == n - 1) return total;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "sort"

func kruskalCost(n int, edges [][3]int) int {
	sorted := append([][3]int(nil), edges...)
	sort.Slice(sorted, func(i, j int) bool { return sorted[i][2] < sorted[j][2] })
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
	total, picked := 0, 0
	for _, e := range sorted {
		ru, rv := find(e[0]), find(e[1])
		if ru == rv {
			continue
		}
		parent[ru] = rv
		total += e[2]
		picked++
		if picked == n-1 {
			return total
		}
	}
	return -1
}
```

</details>


## Production Variants Worth Knowing

**Structure-of-Arrays (SoA / COO)** splits an array of edge objects into three parallel typed arrays—`src[]`, `dst[]`, and `weight[]`—slashing object-header overhead and maximizing SIMD and GPU coalesced memory reads.

**Temporal Edge Streams** attach a monotonic `timestamp` column to every edge so fraud detectors and network monitors can slice sliding time windows and replay evolving graph topology on demand.

## What to Learn Next

1. Pair your edge list with its two closest algorithmic allies: [Union-Find (DSU)](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Kruskal's MST](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Explore global edge relaxation in [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for negative weights and K-stop shortest paths.
3. Practice edge-list conversion on [Course Schedule](https://algo.codefather.cn/en/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), plus Min Cost to Connect All Points (LC 1584) and Cheapest Flights Within K Stops (LC 787) below.

## Curated LeetCode Practice

- [#1584 Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) (Medium)
- [#787 Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) (Medium)
- [#1791 Find Center of Star Graph](https://leetcode.com/problems/find-center-of-star-graph/) (Easy)
- [#684 Redundant Connection](https://leetcode.com/problems/redundant-connection/) (Medium)

## Frequently Asked Questions

**Q: Why do coding interview platforms pass graphs as edge lists [[u, v]] instead of adjacency lists?**

Edge lists are compact, uniform across directed/undirected/weighted graphs, and trivial to serialize as JSON test cases—plus deciding whether to convert them into an adjacency list tests graph fundamentals.

**Q: When storing an undirected graph in an Edge List, should each edge be stored once or twice?**

Store each undirected edge only once in an Edge List so sorting and Kruskal never double-process it. Expand it into both directions only when building an undirected adjacency list or relaxing both ways in Bellman-Ford.

**Q: Can an Edge List represent isolated vertices with degree 0?**

Not by itself—an edge array only mentions endpoints of existing edges, so systems always pair an edge list with an explicit vertex count V or vertex array.

**Q: Does an Edge List support parallel multiedges and self-loops?**

Yes, natively. Multiple parallel edges between the same pair simply appear as separate entries, and a self-loop is just [u, u, w].

**Q: Is the COO format in Graph Neural Networks the same thing as an Edge List?**

Yes. COO (Coordinate List) stores non-zero sparse matrix entries as parallel row, column, and value arrays—which directly correspond to source, target, and weight arrays of an edge list.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

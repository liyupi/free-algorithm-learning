# Adjacency Matrix (邻接矩阵)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

An Adjacency Matrix represents a graph as a V × V 2D grid where row u and column v intersect at a cell storing 0/1 connectivity or a numeric edge weight. Checking, updating, or deleting any edge (u, v) finishes in strict O(1) array indexing, at the cost of O(V²) space regardless of how few edges exist.

Data-center latency grids, inter-city distance tables, similarity matrices, and all-pairs shortest-path algorithms on small graphs (V ≤ 400) all rely on adjacency matrices.

For beginners, anchor on one simple trade-off: spend O(V²) space to buy O(1) instant edge lookups and dead-simple matrix math.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(1)` | `O(V²)` | `O(1)` |

![Adjacency Matrix Whiteboard Diagram](../../../../assets/whiteboard/adjacencyMatrix-en.jpg)

## Understanding Adjacency Matrices Through a Rail Fare Table

Imagine comparing direct high-speed rail fares across four cities: Beijing, Shanghai, Guangzhou, and Chengdu. The clearest layout is a 4 × 4 grid with departure cities down the rows and destination cities across the columns. Need the fare from Shanghai to Guangzhou? Trace one row across and one column down—instant answer in a single glance.

An **Adjacency Matrix** stores a graph the exact same way inside a $V \times V$ 2D [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). For an unweighted graph, `matrix[u][v] = 1` means an edge exists and `0` means no edge. For a weighted graph, `matrix[u][v]` holds the numeric weight, non-edges store `Infinity` (or a sentinel `INF`), and the diagonal `matrix[i][i]` typically holds `0`.

The matrix geometry even reveals graph properties at a glance: an undirected graph is always **symmetric** across the main diagonal (`matrix[u][v] === matrix[v][u]`), whereas in a directed graph row `u` sums to out-degree and column `v` sums to in-degree.

**No matter how many edges exist, checking, updating, or deleting `(u, v)` takes one direct 2D index calculation—strict $O(1)$ time.**

## The Power and Price of Fixed $O(V^2)$ Space

The simplicity of a fixed 2D grid comes with clear superpowers and an unavoidable limit.

![Checking one edge hits matrix(u)(v) in O(1), while listing neighbors scans the entire row in O(V)](../../../../assets/whiteboard/adjacencyMatrix-lookup-vs-scan-en.jpg)

On the upside, edge lookups, weight updates, and deletions are single-line $O(1)$ assignments with zero pointer chasing or deduplication headaches. Better still, adjacency matrices unlock linear algebra: squaring an unweighted adjacency matrix $A$ produces $A^2$, where entry `(u, v)` equals the exact number of **2-step walks** from `u` to `v`. Raising $A^k$ counts all $k$-step paths simultaneously and maps straight onto GPU matrix hardware.

On the downside, memory grows quadratically with $V$. At $V = 100$, the grid is a tiny 40 KB; at $V = 50{,}000$, a 4-byte integer grid demands 10 GB of RAM even if only 10 edges exist. Iterating neighbors of a single vertex `u` also requires scanning all $V$ columns in row `u` ($O(V)$), turning full-graph traversals into $O(V^2)$.

| Operation | What Happens Under the Hood | Time Complexity |
| --- | --- | --- |
| Total Space | Fixed $V \times V$ 2D array regardless of edge count $E$ | $O(V^2)$ |
| Check Edge `(u, v)` | Read `matrix[u][v]` directly | $O(1)$ |
| Add / Update Edge `(u, v, w)` | Overwrite `matrix[u][v]` (and `matrix[v][u]` if undirected) | $O(1)$ |
| Remove Edge `(u, v)` | Reset `matrix[u][v]` to `0` or `Infinity` | $O(1)$ |
| Iterate Neighbors of `u` | Scan all $V$ columns in row `u` to filter valid entries | $O(V)$ |
| Compute Degree of `u` | Sum across row `u` (and column `u` for directed in-degree) | $O(V)$ |

## Real-World Engineering Uses

Adjacency matrices shine whenever vertex counts stay bounded or connections are dense.

Cloud infrastructure monitors track round-trip latency (RTT) between dozens or a couple hundred global data centers. Because every pair communicates, storing the full latency table as a tiny matrix delivers nanosecond lookups for traffic failover decisions.

Airline and regional logistics schedulers feed dense hub-to-hub distance and cost matrices straight into [Floyd-Warshall](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or bitmask routing solvers. In recommendation engines and ML pipelines, pairwise cosine-similarity matrices over hundreds of tags or items are dense weighted adjacency matrices ready for vectorized NumPy or PyTorch operations. Small game state-transition tables also favor matrices because designers can audit allowed transitions visually.

## Adjacency Matrix vs. Adjacency List

Three quick checks settle the choice between [Adjacency Matrix](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Adjacency List](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning):

1. **Vertex count $V$**: For $V \le 400$ (or up to ~1,000 when memory allows), a matrix stays lightweight. Once $V$ reaches tens of thousands, switch to an adjacency list.
2. **Edge density**: When $E$ approaches $V^2$, a matrix actually uses *less* RAM than an adjacency list because it avoids per-edge object headers and dynamic array overhead.
3. **Algorithm fit**: Algorithms built around `dist[i][j]`—such as [Floyd-Warshall](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and dense [Prim's MST](https://algo.codefather.cn/en/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—flow naturally on matrices. See [Floyd vs. Dijkstra](https://algo.codefather.cn/en/compare/floyd-vs-dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for a deeper comparison.

## Build an Adjacency Matrix and Run All-Pairs Shortest Paths

Let's build a reusable weighted adjacency matrix first, then plug it straight into Floyd-Warshall to see how compact matrix-based graph algorithms become.

![Matrix relaxation through intermediate vertices k improves dist(0)(3) from direct 12 down to 9](../../../../assets/whiteboard/adjacencyMatrix-floyd-relax-en.jpg)

### 1. Weighted Adjacency Matrix Class

Watch one classic bug: never use `0` to mean "no edge" in a weighted graph where zero-cost or negative edges can exist. Use `Infinity` (or a safe `INF` constant) for missing edges and `0` strictly on the self-loop diagonal `matrix[i][i]`.

#### 💻 Weighted Adjacency Matrix (AdjacencyMatrixGraph)

<details open>
<summary><b>Python</b></summary>

```python
import math


class AdjacencyMatrixGraph:
    def __init__(self, vertex_count: int, directed: bool = False):
        self.v = vertex_count
        self.directed = directed
        self.mat = [
            [0.0 if i == j else math.inf for j in range(vertex_count)]
            for i in range(vertex_count)
        ]

    def add_edge(self, u: int, v: int, weight: float = 1.0) -> None:
        self.mat[u][v] = weight
        if not self.directed:
            self.mat[v][u] = weight

    def has_edge(self, u: int, v: int) -> bool:
        return u != v and self.mat[u][v] != math.inf

    def remove_edge(self, u: int, v: int) -> None:
        self.mat[u][v] = 0.0 if u == v else math.inf
        if not self.directed:
            self.mat[v][u] = 0.0 if u == v else math.inf

    def neighbors(self, u: int) -> list[tuple[int, float]]:
        return [
            (j, self.mat[u][j])
            for j in range(self.v)
            if j != u and self.mat[u][j] != math.inf
        ]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AdjacencyMatrixGraph {
  constructor(vertexCount, directed = false) {
    this.v = vertexCount;
    this.directed = directed;
    // 无边用 Infinity 表示，主对角线（自身到自身）为 0
    this.mat = Array.from({ length: vertexCount }, (_, i) =>
      Array.from({ length: vertexCount }, (_, j) => (i === j ? 0 : Infinity))
    );
  }

  // O(1) 加边或更新边权
  addEdge(u, v, weight = 1) {
    this.mat[u][v] = weight;
    if (!this.directed) this.mat[v][u] = weight;
  }

  // O(1) 判断是否存在直接连通边
  hasEdge(u, v) {
    return u !== v && this.mat[u][v] !== Infinity;
  }

  // O(1) 删边
  removeEdge(u, v) {
    this.mat[u][v] = u === v ? 0 : Infinity;
    if (!this.directed) this.mat[v][u] = u === v ? 0 : Infinity;
  }

  // O(V) 扫描整行找出全部邻居
  neighbors(u) {
    const res = [];
    for (let j = 0; j < this.v; j++) {
      if (j !== u && this.mat[u][j] !== Infinity) {
        res.push({ to: j, weight: this.mat[u][j] });
      }
    }
    return res;
  }
}

// 运行演示与自测
const g = new AdjacencyMatrixGraph(4, false);
g.addEdge(0, 1, 10);
g.addEdge(0, 2, 0); // 验证 0 权边不会被误判为无边
g.addEdge(1, 3, 5);
console.log("0 的邻居:", g.neighbors(0));
g.removeEdge(0, 1);
const ok = g.hasEdge(0, 2) && g.mat[0][2] === 0 && !g.hasEdge(0, 1) && !g.hasEdge(1, 0) && g.hasEdge(3, 1);
console.log(ok ? "✅ 带权邻接矩阵 O(1) 增删查与 0 权边测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class AdjacencyMatrixGraph {
  public readonly mat: number[][];

  constructor(
    public readonly v: number,
    public readonly directed: boolean = false
  ) {
    this.mat = Array.from({ length: v }, (_, i) =>
      Array.from({ length: v }, (_, j) => (i === j ? 0 : Infinity))
    );
  }

  addEdge(u: number, v: number, weight = 1): void {
    this.mat[u][v] = weight;
    if (!this.directed) this.mat[v][u] = weight;
  }

  hasEdge(u: number, v: number): boolean {
    return u !== v && this.mat[u][v] !== Infinity;
  }

  removeEdge(u: number, v: number): void {
    this.mat[u][v] = u === v ? 0 : Infinity;
    if (!this.directed) this.mat[v][u] = u === v ? 0 : Infinity;
  }

  neighbors(u: number): Array<{ to: number; weight: number }> {
    const res: Array<{ to: number; weight: number }> = [];
    for (let j = 0; j < this.v; j++) {
      if (j !== u && this.mat[u][j] !== Infinity) {
        res.push({ to: j, weight: this.mat[u][j] });
      }
    }
    return res;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AdjacencyMatrixGraph {
    public static final int INF = 1_000_000_000;
    private final int[][] mat;
    private final boolean directed;

    public AdjacencyMatrixGraph(int v, boolean directed) {
        this.directed = directed;
        this.mat = new int[v][v];
        for (int i = 0; i < v; i++) {
            Arrays.fill(mat[i], INF);
            mat[i][i] = 0;
        }
    }

    public void addEdge(int u, int v, int weight) {
        mat[u][v] = weight;
        if (!directed) mat[v][u] = weight;
    }

    public boolean hasEdge(int u, int v) {
        return u != v && mat[u][v] < INF;
    }

    public void removeEdge(int u, int v) {
        mat[u][v] = (u == v) ? 0 : INF;
        if (!directed) mat[v][u] = (u == v) ? 0 : INF;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class AdjacencyMatrixGraph {
    static constexpr int INF = 1e9;
    std::vector<std::vector<int>> mat;
    bool directed;

public:
    explicit AdjacencyMatrixGraph(int v, bool isDirected = false)
        : mat(v, std::vector<int>(v, INF)), directed(isDirected) {
        for (int i = 0; i < v; ++i) mat[i][i] = 0;
    }

    void addEdge(int u, int v, int weight = 1) {
        mat[u][v] = weight;
        if (!directed) mat[v][u] = weight;
    }

    bool hasEdge(int u, int v) const {
        return u != v && mat[u][v] < INF;
    }

    void removeEdge(int u, int v) {
        mat[u][v] = (u == v) ? 0 : INF;
        if (!directed) mat[v][u] = (u == v) ? 0 : INF;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

const INF = 1_000_000_000

type AdjacencyMatrixGraph struct {
	mat      [][]int
	directed bool
}

func NewAdjacencyMatrixGraph(v int, directed bool) *AdjacencyMatrixGraph {
	mat := make([][]int, v)
	for i := 0; i < v; i++ {
		mat[i] = make([]int, v)
		for j := 0; j < v; j++ {
			if i != j {
				mat[i][j] = INF
			}
		}
	}
	return &AdjacencyMatrixGraph{mat: mat, directed: directed}
}

func (g *AdjacencyMatrixGraph) AddEdge(u, v, w int) {
	g.mat[u][v] = w
	if !g.directed {
		g.mat[v][u] = w
	}
}

func (g *AdjacencyMatrixGraph) HasEdge(u, v int) bool {
	return u != v && g.mat[u][v] < INF
}

func (g *AdjacencyMatrixGraph) RemoveEdge(u, v int) {
	if u == v {
		g.mat[u][v] = 0
	} else {
		g.mat[u][v] = INF
		if !g.directed {
			g.mat[v][u] = INF
		}
	}
}
```

</details>


### 2. All-Pairs Shortest Paths Directly on the Matrix

With a distance matrix already in hand, five lines of nested loops (with the intermediate vertex `k` on the **outermost** loop) compute shortest distances between every vertex pair simultaneously.

#### 💻 All-Pairs Shortest Paths on a Matrix (Floyd-Warshall)

<details open>
<summary><b>Python</b></summary>

```python
import math


def floyd_warshall(matrix: list[list[float]]) -> list[list[float]]:
    n = len(matrix)
    dist = [row[:] for row in matrix]
    for k in range(n):
        for i in range(n):
            if dist[i][k] == math.inf:
                continue
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    return dist
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function floydWarshall(matrix) {
  const n = matrix.length;
  // 深拷贝一份距离矩阵，避免修改原图
  const dist = matrix.map((row) => row.slice());

  // 关键：中转顶点 k 必须放在最外层循环
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === Infinity) continue;
      for (let j = 0; j < n; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
        }
      }
    }
  }
  return dist;
}

// 运行演示与自测：4 座城市的直达耗时矩阵
const INF = Infinity;
const cityMat = [
  [0, 3, INF, 12],
  [INF, 0, 2, INF],
  [INF, INF, 0, 4],
  [INF, INF, INF, 0],
];
const shortest = floydWarshall(cityMat);
console.log("0 -> 3 原本直达 12，经 1->2 中转后最短:", shortest[0][3]);
console.log("完整最短距离矩阵:", shortest);
const ok = shortest[0][3] === 9 && shortest[0][2] === 5 && shortest[1][3] === 6;
console.log(ok ? "✅ 邻接矩阵全源最短路计算通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function floydWarshall(matrix: number[][]): number[][] {
  const n = matrix.length;
  const dist = matrix.map((row) => row.slice());

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === Infinity) continue;
      for (let j = 0; j < n; j++) {
        const throughK = dist[i][k] + dist[k][j];
        if (throughK < dist[i][j]) dist[i][j] = throughK;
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
public class MatrixFloyd {
    static final int INF = 1_000_000_000;

    public static int[][] floydWarshall(int[][] matrix) {
        int n = matrix.length;
        int[][] dist = new int[n][n];
        for (int i = 0; i < n; i++) {
            System.arraycopy(matrix[i], 0, dist[i], 0, n);
        }
        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                if (dist[i][k] >= INF) continue;
                for (int j = 0; j < n; j++) {
                    if (dist[k][j] < INF && dist[i][k] + dist[k][j] < dist[i][j]) {
                        dist[i][j] = dist[i][k] + dist[k][j];
                    }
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
#include <algorithm>
#include <vector>

std::vector<std::vector<int>> floydWarshall(std::vector<std::vector<int>> dist) {
    constexpr int INF = 1e9;
    int n = static_cast<int>(dist.size());
    for (int k = 0; k < n; ++k) {
        for (int i = 0; i < n; ++i) {
            if (dist[i][k] >= INF) continue;
            for (int j = 0; j < n; ++j) {
                if (dist[k][j] < INF) {
                    dist[i][j] = std::min(dist[i][j], dist[i][k] + dist[k][j]);
                }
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

func floydWarshall(matrix [][]int) [][]int {
	const INF = 1_000_000_000
	n := len(matrix)
	dist := make([][]int, n)
	for i := range matrix {
		dist[i] = append([]int(nil), matrix[i]...)
	}
	for k := 0; k < n; k++ {
		for i := 0; i < n; i++ {
			if dist[i][k] >= INF {
				continue
			}
			for j := 0; j < n; j++ {
				if dist[k][j] < INF && dist[i][k]+dist[k][j] < dist[i][j] {
					dist[i][j] = dist[i][k] + dist[k][j]
				}
			}
		}
	}
	return dist
}
```

</details>


## High-Impact Optimizations & Variants

**Triangular Compression** halves memory for symmetric undirected graphs by storing only the upper or lower triangle in a 1D packed array.

**BitSet Adjacency Matrices** pack 64 unweighted `0/1` edges into one 64-bit word—slashing RAM by 32× and letting you count mutual friends between two vertices using a single hardware `row[u] & row[v]` plus `popcount`.

**Matrix Exponentiation** raises an unweighted adjacency matrix to the $k$-th power in $O(V^3 \log k)$ to count exact $k$-step walks across huge step counts.

## What to Learn Next

1. Complete the graph-storage trio by studying [Edge List](https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. See matrices shine inside [Floyd-Warshall](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and dense [Prim's MST](https://algo.codefather.cn/en/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice 2D grid and matrix-input problems like [Number of Islands](https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and Number of Provinces (LC 547) below.

## Curated LeetCode Practice

- [#547 Number of Provinces](https://leetcode.com/problems/number-of-provinces/) (Medium)
- [#1334 Find the City With the Smallest Number of Neighbors at a Threshold Distance](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) (Medium)
- [#1615 Maximal Network Rank](https://leetcode.com/problems/maximal-network-rank/) (Medium)

## Frequently Asked Questions

**Q: Should the diagonal matrix[i][i] be initialized to 0 or Infinity?**

In weighted shortest-path matrices, set matrix[i][i] = 0 (zero cost to stay at yourself) and non-edges to Infinity. In unweighted graphs tracking explicit self-loops, initialize to 0 and set to 1 only when a self-loop exists.

**Q: Is an undirected graph's adjacency matrix always symmetric across the main diagonal?**

Yes. Every undirected edge connects both directions with identical weight, so matrix[u][v] === matrix[v][u] always holds.

**Q: Can a standard adjacency matrix represent multiple parallel edges between the same pair of vertices?**

A plain single-value cell cannot hold multiple distinct weights. For unweighted multigraphs, store the edge count in the cell; for weighted shortest paths, keep the minimum weight via min(matrix[u][v], w).

**Q: Why can an adjacency matrix actually use less memory than an adjacency list on dense graphs?**

When E approaches V², adjacency lists pay per-bucket object headers, dynamic-array slack capacity, and vertex-index storage, whereas a primitive 2D matrix packs weights tightly with zero per-edge wrapper overhead.

**Q: How do you read in-degree and out-degree from a directed adjacency matrix?**

When matrix[u][v] represents a directed edge u -> v, counting valid entries along row u gives out-degree, and counting along column u gives in-degree.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

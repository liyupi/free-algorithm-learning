# Adjacency Matrix (邻接矩阵)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Adjacency Matrix — V×V 2D matrix giving O(1) edge existence checks at O(V²) space — ideal for small dense graphs. Typical complexities: Access O(1), Search O(1), Insert O(1), Delete O(1), Space O(V²). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(1)` | `O(V²)` | `O(1)` |

## Instant Flight Lookups

Suppose Yupi builds a flight checker covering 40 major airports where almost every pair of cities has a direct route. The single most common query is simple: is there a direct flight from city A to city B, and how long does it take?

Scanning a neighbor list every time feels clunky on such a dense network. An **Adjacency Matrix** trades extra memory for instant `O(1)` edge checks.

## A Grid for the Whole Graph

An adjacency matrix is a `V x V` 2D array where rows mark starting vertices and columns mark destinations. Put `1` (or the edge weight) in `matrix[u][v]` if a direct edge exists, and `0` (or `Infinity` for weighted graphs) if no edge exists.

## Hand-Tracing a 4x4 Matrix

Take 4 nodes `0, 1, 2, 3` with undirected edges `(0, 1)`, `(0, 2)`, and `(1, 3)`.

```text
    0  1  2  3
0 [ 0, 1, 1, 0 ]
1 [ 1, 0, 0, 1 ]
2 [ 1, 0, 0, 0 ]
3 [ 0, 1, 0, 0 ]
```

Notice that undirected graphs produce a matrix completely symmetric across the main diagonal, since `matrix[u][v] === matrix[v][u]`. Checking or removing edge `(1, 3)` is a single `O(1)` array lookup at `matrix[1][3]`.

## Real-World Uses and Pitfalls

Adjacency matrices shine on small, dense graphs, power the classic Floyd-Warshall all-pairs shortest path algorithm, and feed straight into GPU matrix multiplication for graph neural networks.

Watch out for two major drawbacks. Memory explodes quadratically as `O(V^2)`, so 100,000 vertices would demand 10 billion cells and crash RAM. Also, finding all neighbors of a single vertex always scans an entire row of `V` entries even if that node only has one edge. Once your graph grows large and sparse, switch to an Adjacency List.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class AdjacencyMatrixGraph:
    def __init__(self, n: int):
        self.mat = [[0] * n for _ in range(n)]

    def add_edge(self, u: int, v: int, weight: int = 1, directed: bool = False) -> None:
        self.mat[u][v] = weight
        if not directed:
            self.mat[v][u] = weight

    def has_edge(self, u: int, v: int) -> bool:
        return self.mat[u][v] != 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AdjacencyMatrixGraph {
  constructor(n) {
    this.n = n;
    this.mat = Array.from({ length: n }, () => Array(n).fill(0));
  }
  addEdge(u, v, weight = 1, directed = false) {
    this.mat[u][v] = weight;
    if (!directed) this.mat[v][u] = weight;
  }
  hasEdge(u, v) { return this.mat[u][v] !== 0; }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class AdjacencyMatrixGraph {
  mat: number[][];
  constructor(public readonly n: number) {
    this.mat = Array.from({ length: n }, () => Array<number>(n).fill(0));
  }
  addEdge(u: number, v: number, weight = 1, directed = false): void {
    this.mat[u][v] = weight;
    if (!directed) this.mat[v][u] = weight;
  }
  hasEdge(u: number, v: number): boolean { return this.mat[u][v] !== 0; }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class AdjacencyMatrixGraph {
    private final int[][] mat;
    public AdjacencyMatrixGraph(int n) { mat = new int[n][n]; }
    public void addEdge(int u, int v, int w, boolean directed) {
        mat[u][v] = w;
        if (!directed) mat[v][u] = w;
    }
    public boolean hasEdge(int u, int v) { return mat[u][v] != 0; }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

struct AdjacencyMatrixGraph {
    std::vector<std::vector<int>> mat;
    explicit AdjacencyMatrixGraph(int n) : mat(n, std::vector<int>(n, 0)) {}
    void addEdge(int u, int v, int w = 1, bool directed = false) {
        mat[u][v] = w;
        if (!directed) mat[v][u] = w;
    }
    bool hasEdge(int u, int v) const { return mat[u][v] != 0; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type AdjacencyMatrixGraph struct{ Mat [][]int }

func NewAdjMatrix(n int) *AdjacencyMatrixGraph {
	m := make([][]int, n)
	for i := range m { m[i] = make([]int, n) }
	return &AdjacencyMatrixGraph{Mat: m}
}
func (g *AdjacencyMatrixGraph) AddEdge(u, v, w int, directed bool) {
	g.Mat[u][v] = w
	if !directed { g.Mat[v][u] = w }
}
```

</details>

## Curated LeetCode Practice

- [#547 Number of Provinces](https://leetcode.com/problems/number-of-provinces/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Adjacency Matrix?**

Adjacency Matrix operates in O(1) time and O(V²) space.

**Q: What is the fastest way for beginners to master Adjacency Matrix?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Adjacency Matrix over alternatives?**

V×V 2D matrix giving O(1) edge existence checks at O(V²) space — ideal for small dense graphs. Inside Graph Representations workflows, reach for Adjacency Matrix whenever you see 邻接矩阵, Adjacency Matrix, adjacencyMatrix requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Adjacency Matrix?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Adjacency Matrix actually used in real-world software engineering?**

As a core building block of Graph Representations, Adjacency Matrix powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Adjacency Matrix?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Representations, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

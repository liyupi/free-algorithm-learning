# Adjacency Matrix (邻接矩阵)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Adjacency Matrix — V×V 2D matrix giving O(1) edge existence checks at O(V²) space — ideal for small dense graphs. Typical complexities: Access O(1), Search O(1), Insert O(1), Delete O(1), Space O(V²). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(1)` | `O(V²)` | `O(1)` |

## Intuition First

**Adjacency Matrix** is a foundational pillar of **Graph Representations**. In plain English: V×V 2D matrix giving O(1) edge existence checks at O(V²) space — ideal for small dense graphs.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(1)` | Read an element by position or key |
| Search | `O(1)` | Check membership or locate a target |
| Insert | `O(1)` | Add an item while preserving invariants |
| Delete | `O(1)` | Remove an item and restore structure |
| Space | `O(V²)` | Total memory footprint |

## When to Reach for Adjacency Matrix

Whenever a problem mentions cues like 邻接矩阵, Adjacency Matrix, adjacencyMatrix, 二维矩阵存图, or your brute-force draft risks Time Limit Exceeded, check whether **Adjacency Matrix** eliminates the bottleneck.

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

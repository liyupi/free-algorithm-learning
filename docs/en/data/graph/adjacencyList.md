# Adjacency List (邻接表)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Adjacency List — Store each vertex's neighbor list in O(V + E) space — the default choice for 95% of sparse graph problems. Typical complexities: Access O(deg), Search O(deg), Insert O(1), Delete O(deg), Space O(V + E). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(deg)` | `O(V + E)` | `O(deg)` |

## Intuition First

**Adjacency List** is a foundational pillar of **Graph Representations**. In plain English: Store each vertex's neighbor list in O(V + E) space — the default choice for 95% of sparse graph problems.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(deg)` | Read an element by position or key |
| Search | `O(deg)` | Check membership or locate a target |
| Insert | `O(1)` | Add an item while preserving invariants |
| Delete | `O(deg)` | Remove an item and restore structure |
| Space | `O(V + E)` | Total memory footprint |

## When to Reach for Adjacency List

Whenever a problem mentions cues like 邻接表, Adjacency List, adjacencyList, 存图方式, or your brute-force draft risks Time Limit Exceeded, check whether **Adjacency List** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class AdjacencyListGraph:
    def __init__(self, n: int):
        self.adj: list[list[tuple[int, int]]] = [[] for _ in range(n)]

    def add_edge(self, u: int, v: int, weight: int = 1, directed: bool = False) -> None:
        self.adj[u].append((v, weight))
        if not directed:
            self.adj[v].append((u, weight))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AdjacencyListGraph {
  constructor(n) {
    this.adj = Array.from({ length: n }, () => []);
  }
  addEdge(u, v, weight = 1, directed = false) {
    this.adj[u].push({ to: v, weight });
    if (!directed) this.adj[v].push({ to: u, weight });
  }
  neighbors(u) { return this.adj[u]; }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface Edge { to: number; weight: number; }
export class AdjacencyListGraph {
  adj: Edge[][];
  constructor(n: number) { this.adj = Array.from({ length: n }, () => []); }
  addEdge(u: number, v: number, weight = 1, directed = false): void {
    this.adj[u].push({ to: v, weight });
    if (!directed) this.adj[v].push({ to: u, weight });
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AdjacencyListGraph {
    private final List<List<int[]>> adj;
    public AdjacencyListGraph(int n) {
        adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    }
    public void addEdge(int u, int v, int w, boolean directed) {
        adj.get(u).add(new int[]{v, w});
        if (!directed) adj.get(v).add(new int[]{u, w});
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <utility>

struct AdjacencyListGraph {
    std::vector<std::vector<std::pair<int,int>>> adj;
    explicit AdjacencyListGraph(int n) : adj(n) {}
    void addEdge(int u, int v, int w = 1, bool directed = false) {
        adj[u].push_back({v, w});
        if (!directed) adj[v].push_back({u, w});
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type Edge struct{ To, Weight int }
type AdjacencyListGraph struct{ Adj [][]Edge }

func NewAdjList(n int) *AdjacencyListGraph { return &AdjacencyListGraph{Adj: make([][]Edge, n)} }
func (g *AdjacencyListGraph) AddEdge(u, v, w int, directed bool) {
	g.Adj[u] = append(g.Adj[u], Edge{v, w})
	if !directed { g.Adj[v] = append(g.Adj[v], Edge{u, w}) }
}
```

</details>

## Curated LeetCode Practice

- [#133 Clone Graph](https://leetcode.com/problems/clone-graph/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Adjacency List?**

Adjacency List operates in O(deg) time and O(V + E) space.

**Q: What is the fastest way for beginners to master Adjacency List?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Adjacency List over alternatives?**

Store each vertex's neighbor list in O(V + E) space — the default choice for 95% of sparse graph problems. Inside Graph Representations workflows, reach for Adjacency List whenever you see 邻接表, Adjacency List, adjacencyList requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Adjacency List?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Adjacency List actually used in real-world software engineering?**

As a core building block of Graph Representations, Adjacency List powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Adjacency List?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Representations, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

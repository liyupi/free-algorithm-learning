# Adjacency List (邻接表)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Adjacency List — Store each vertex's neighbor list in O(V + E) space — the default choice for 95% of sparse graph problems. Typical complexities: Access O(deg), Search O(deg), Insert O(1), Delete O(deg), Space O(V + E). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(deg)` | `O(V + E)` | `O(deg)` |

## Storing Graphs Like a Contacts App

Suppose Yupi is building a social network with 1 million users, where each person follows around 50 accounts on average.

If you allocate a 1-million by 1-million 2D grid to record every relationship, even 1 byte per cell eats 1 TB of RAM, and 99.99% of those cells sit completely empty.

Your phone does not list every human on Earth with a yes/no checkbox; it only lists the people you actually know. **An Adjacency List applies that exact idea to graphs by giving each vertex a compact list of its direct neighbors.**

## Hand-Tracing a Small Graph

Take 4 cities numbered `0, 1, 2, 3` connected by three two-way roads `(0, 1)`, `(0, 2)`, and `(1, 3)`.

1. `0 -> [1, 2]`
2. `1 -> [0, 3]`
3. `2 -> [0]`
4. `3 -> [1]`

For weighted roads, simply store `[neighbor, weight]` pairs in each list. Total memory scales linearly with vertices plus edges, `O(V + E)`, shrinking that 1 TB social graph down to a few hundred megabytes. Iterating over all neighbors of city `0` touches only `1` and `2` without wasting time on disconnected cities.

## Real-World Uses and Pitfalls

Most real-world networks are sparse, so Adjacency Lists are the default representation for social graphs, road navigation maps, microservice dependency graphs, and textbook algorithms like BFS, DFS, and Dijkstra.

Keep two trade-offs in mind. First, checking whether a specific edge `(u, v)` exists takes `O(degree(u))` time as you scan `u`'s list (swap the list for a HashSet if you need `O(1)` edge checks). Second, when building an undirected graph, never forget to append both `v` to `u` and `u` to `v`, or you will accidentally turn two-way roads into one-way streets.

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

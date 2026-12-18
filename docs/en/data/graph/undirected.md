# Undirected Graph (无向图)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

An Undirected Graph connects vertices with symmetric two-way edges where (u, v) and (v, u) represent the exact same link. Rather than splitting in-degree and out-degree, every vertex has a single degree; adjacency lists store both directions symmetrically, and adjacency matrices mirror across the main diagonal.

Mutual friendships, two-way road networks, physical switch cabling, and grid island/region detection are all modeled naturally as undirected graphs.

Keep one core habit front and center: symmetry plus connected components. Updating both endpoints on every edit and skipping the immediate parent during DFS cycle checks prevents almost every beginner bug.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(V+E)` | `O(V + E)` | `O(V+E)` |

![Undirected Graph Whiteboard Diagram](../../../../assets/whiteboard/undirected-en.jpg)

## Understanding Undirected Graphs Through Mutual Friendships & Two-Way Highways

When two people accept a friend request on a messaging app, both contact lists update simultaneously—there is no one-way version of mutual friendship. Two-way highways work the exact same way: if a road connects Shanghai and Hangzhou, traffic flows freely in both directions.

An **Undirected Graph** models symmetric two-way relationships where every edge is an unordered pair `{u, v}`, meaning `(u, v)` and `(v, u)` are the exact same edge.

That symmetry shapes both storage formats: an [Adjacency List](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) writes `v` into `adj[u]` **and** `u` into `adj[v]` (storing $2E$ half-edges total), while an [Adjacency Matrix](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) mirrors identically across its main diagonal (`matrix[u][v] === matrix[v][u]`).

Undirected graphs also obey the classic **Handshaking Lemma**. Every edge adds 1 to the degree of both endpoints, so summing every vertex's degree always equals exactly twice the edge count:

$$\sum_{v \in V} \text{deg}(v) = 2E$$

An immediate corollary: **every undirected graph has an even number of odd-degree vertices**—never 1 or 3.

## Connected Components, Cycles, and Trees

Two structural questions dominate undirected graph problems: how many separate islands exist, and does any cycle exist?

![Three 4-vertex undirected shapes: E = 2 disconnected forest, E = V - 1 = 3 valid tree, and E = 4 cyclic graph](../../../../assets/whiteboard/undirected-tree-vs-cycle-en.jpg)

Each maximal group of mutually reachable vertices is a **Connected Component**. If the entire graph forms one single component, the graph is connected.

Better still, a **Tree** is simply an undirected graph that is both **connected and acyclic**, which always has exactly $V - 1$ edges. Add even one extra edge and you force a cycle; remove one edge and the graph splits into two components.

| Operation (Adjacency List) | What Happens Under the Hood | Time Complexity |
| --- | --- | --- |
| Total Space | $V$ buckets plus $2E$ symmetric half-edge entries | $O(V + E)$ |
| Add Undirected Edge `(u, v)` | Append `v` to `adj[u]` and `u` to `adj[v]` | Amortized $O(1)$ |
| Remove Edge `(u, v)` | Remove `v` from `adj[u]` and `u` from `adj[v]` | $O(\text{deg}(u) + \text{deg}(v))$ |
| Degree of `u` | Read `adj[u].length` directly | $O(1)$ |
| Count Connected Components | Flood-fill unvisited vertices via BFS or DFS | $O(V + E)$ |
| Undirected Cycle Detection | Parent-filtered DFS or edge-by-edge Union-Find | $O(V + E)$ / $O(E \cdot \alpha(V))$ |

## Real-World Engineering Scenarios

Whenever relationships are inherently symmetric, production systems build undirected graphs.

Mutual friend networks cluster fraud rings via connected components and compute "people you may know" by counting shared two-hop neighbors.

Data-center and telecom backbone engineers run [Tarjan's Bridge & Articulation Point algorithm](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) on undirected router topologies to expose single-point-of-failure cables before outages strike. Utility grids and fiber layouts minimize cabling cost with [Kruskal](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Prim](https://algo.codefather.cn/en/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) Minimum Spanning Trees. Even 2D game maps and image flood-fill (like [Number of Islands](https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)) operate on implicit undirected grid graphs.

## Why Undirected Cycle Detection Differs From Directed Graphs

Do not confuse cycle detection between [Undirected](https://algo.codefather.cn/en/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Directed](https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) graphs.

![Undirected DFS ignores the immediate parent bounce-back and flags a cycle only when hitting another visited vertex](../../../../assets/whiteboard/undirected-parent-skip-en.jpg)

Because every undirected edge `(0, 1)` lives in both `adj[0]` and `adj[1]`, walking `0 -> 1` immediately sees `0` sitting inside `adj[1]` already marked visited. To avoid false alarms on every single edge, your DFS must pass the immediate `parent` parameter and skip `nxt === parent`. Once `parent` is ignored, hitting *any* other visited vertex proves a genuine cycle—no 3-color array needed.

For streaming edge additions, [Union-Find (DSU)](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) is even cleaner: if `find(u) === find(v)` before uniting edge `(u, v)`, that edge closes a cycle immediately. Compare both approaches in [Union-Find vs. DFS](https://algo.codefather.cn/en/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build a Symmetric Undirected Graph, Component Counter & Cycle Detector

Let's build a strictly symmetric `UndirectedGraph` with a Handshaking Lemma self-check first, then implement connected-component counting and parent-filtered DFS cycle detection.

### 1. Symmetric Undirected Graph Class

Watch how `addEdge` deduplicates and rejects accidental self-loops while `removeEdge` cleans both endpoints symmetrically, keeping `sum(deg) === 2 * edgeCount` invariant at all times.

#### 💻 Symmetric Undirected Graph & Handshaking Check

<details open>
<summary><b>Python</b></summary>

```python
class UndirectedGraph:
    def __init__(self, vertex_count: int):
        self.v = vertex_count
        self.adj: list[set[int]] = [set() for _ in range(vertex_count)]
        self.edge_count = 0

    def add_edge(self, u: int, v: int) -> bool:
        if u == v or v in self.adj[u]:
            return False
        self.adj[u].add(v)
        self.adj[v].add(u)
        self.edge_count += 1
        return True

    def remove_edge(self, u: int, v: int) -> bool:
        if v not in self.adj[u]:
            return False
        self.adj[u].remove(v)
        self.adj[v].remove(u)
        self.edge_count -= 1
        return True

    def degree(self, u: int) -> int:
        return len(self.adj[u])
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class UndirectedGraph {
  constructor(vertexCount) {
    this.v = vertexCount;
    // 用 Set 存邻居，自动去重且 O(1) 删边查边
    this.adj = Array.from({ length: vertexCount }, () => new Set());
    this.edgeCount = 0;
  }

  // O(1) 对称加边（忽略自环与重复边）
  addEdge(u, v) {
    if (u === v || this.adj[u].has(v)) return false;
    this.adj[u].add(v);
    this.adj[v].add(u);
    this.edgeCount++;
    return true;
  }

  // O(1) 对称删边，保证不残留单向幽灵边
  removeEdge(u, v) {
    if (!this.adj[u].has(v)) return false;
    this.adj[u].delete(v);
    this.adj[v].delete(u);
    this.edgeCount--;
    return true;
  }

  degree(u) {
    return this.adj[u].size;
  }

  // 验证握手定理：全图度数之和 === 2 * 边数
  totalDegree() {
    let sum = 0;
    for (let i = 0; i < this.v; i++) sum += this.degree(i);
    return sum;
  }
}

// 运行演示与自测
const ug = new UndirectedGraph(5);
ug.addEdge(0, 1);
ug.addEdge(0, 2);
ug.addEdge(1, 3);
ug.addEdge(1, 0); // 重复边，自动忽略
ug.addEdge(2, 4);
console.log("边数:", ug.edgeCount, "总度数:", ug.totalDegree());
ug.removeEdge(0, 1);
const ok =
  ug.edgeCount === 3 &&
  ug.totalDegree() === ug.edgeCount * 2 &&
  !ug.adj[0].has(1) &&
  !ug.adj[1].has(0);
console.log(ok ? "✅ 无向图对称维护与握手定理验证通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class UndirectedGraph {
  public readonly adj: Array<Set<number>>;
  public edgeCount = 0;

  constructor(public readonly v: number) {
    this.adj = Array.from({ length: v }, () => new Set<number>());
  }

  addEdge(u: number, v: number): boolean {
    if (u === v || this.adj[u].has(v)) return false;
    this.adj[u].add(v);
    this.adj[v].add(u);
    this.edgeCount++;
    return true;
  }

  removeEdge(u: number, v: number): boolean {
    if (!this.adj[u].has(v)) return false;
    this.adj[u].delete(v);
    this.adj[v].delete(u);
    this.edgeCount--;
    return true;
  }

  degree(u: number): number {
    return this.adj[u].size;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class UndirectedGraph {
    private final List<Set<Integer>> adj;
    private int edgeCount = 0;

    public UndirectedGraph(int v) {
        adj = new ArrayList<>(v);
        for (int i = 0; i < v; i++) adj.add(new HashSet<>());
    }

    public boolean addEdge(int u, int v) {
        if (u == v || !adj.get(u).add(v)) return false;
        adj.get(v).add(u);
        edgeCount++;
        return true;
    }

    public boolean removeEdge(int u, int v) {
        if (!adj.get(u).remove(v)) return false;
        adj.get(v).remove(u);
        edgeCount--;
        return true;
    }

    public int degree(int u) { return adj.get(u).size(); }
    public int getEdgeCount() { return edgeCount; }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_set>
#include <vector>

class UndirectedGraph {
    std::vector<std::unordered_set<int>> adj;
    int edgeCount = 0;

public:
    explicit UndirectedGraph(int v) : adj(v) {}

    bool addEdge(int u, int v) {
        if (u == v || !adj[u].insert(v).second) return false;
        adj[v].insert(u);
        ++edgeCount;
        return true;
    }

    bool removeEdge(int u, int v) {
        if (!adj[u].erase(v)) return false;
        adj[v].erase(u);
        --edgeCount;
        return true;
    }

    int degree(int u) const { return static_cast<int>(adj[u].size()); }
    int edges() const { return edgeCount; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type UndirectedGraph struct {
	adj       []map[int]struct{}
	edgeCount int
}

func NewUndirectedGraph(v int) *UndirectedGraph {
	adj := make([]map[int]struct{}, v)
	for i := range adj {
		adj[i] = make(map[int]struct{})
	}
	return &UndirectedGraph{adj: adj}
}

func (g *UndirectedGraph) AddEdge(u, v int) bool {
	if u == v {
		return false
	}
	if _, exists := g.adj[u][v]; exists {
		return false
	}
	g.adj[u][v] = struct{}{}
	g.adj[v][u] = struct{}{}
	g.edgeCount++
	return true
}

func (g *UndirectedGraph) RemoveEdge(u, v int) bool {
	if _, exists := g.adj[u][v]; !exists {
		return false
	}
	delete(g.adj[u], v)
	delete(g.adj[v], u)
	g.edgeCount--
	return true
}
```

</details>


### 2. Counting Connected Components & Parent-Filtered Cycle Detection

Notice the `if (nxt === parent) continue;` guard inside `dfs(u, parent)`—that single line is what prevents stepping straight back along an undirected edge from triggering a false cycle.

#### 💻 Connected Components & Parent-Filtered Cycle Check

<details open>
<summary><b>Python</b></summary>

```python
def analyze_undirected_graph(
    vertex_count: int, edges: list[tuple[int, int]]
) -> tuple[int, bool]:
    adj: list[list[int]] = [[] for _ in range(vertex_count)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    visited = [False] * vertex_count
    components = 0
    has_cycle = False

    def dfs(u: int, parent: int) -> None:
        nonlocal has_cycle
        visited[u] = True
        for nxt in adj[u]:
            if nxt == parent:
                continue
            if visited[nxt]:
                has_cycle = True
            else:
                dfs(nxt, u)

    for i in range(vertex_count):
        if not visited[i]:
            components += 1
            dfs(i, -1)
    return components, has_cycle
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function analyzeUndirectedGraph(vertexCount, edges) {
  const adj = Array.from({ length: vertexCount }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const visited = new Uint8Array(vertexCount);
  let components = 0;
  let hasCycle = false;

  // 关键：传入 parent 跳过刚刚走过来的来路边
  function dfs(u, parent) {
    visited[u] = 1;
    for (const nxt of adj[u]) {
      if (nxt === parent) continue;
      if (visited[nxt]) {
        hasCycle = true;
      } else {
        dfs(nxt, u);
      }
    }
  }

  for (let i = 0; i < vertexCount; i++) {
    if (!visited[i]) {
      components++;
      dfs(i, -1);
    }
  }
  return { components, hasCycle };
}

// 运行演示与自测
// 1) 5 个点构成 2 棵树（0-1-2 与 3-4）：2 个连通分量，无环
const forest = analyzeUndirectedGraph(5, [[0, 1], [1, 2], [3, 4]]);
// 2) 给第一棵树补上 (2, 0) 闭合出三角形环
const withCycle = analyzeUndirectedGraph(5, [[0, 1], [1, 2], [2, 0], [3, 4]]);
console.log("无环森林:", forest, "| 加闭环边后:", withCycle);
const ok =
  forest.components === 2 &&
  forest.hasCycle === false &&
  withCycle.components === 2 &&
  withCycle.hasCycle === true;
console.log(ok ? "✅ 无向图连通分量与 parent 过滤判环通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function analyzeUndirectedGraph(
  vertexCount: number,
  edges: Array<[number, number]>
): { components: number; hasCycle: boolean } {
  const adj: number[][] = Array.from({ length: vertexCount }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const visited = new Uint8Array(vertexCount);
  let components = 0;
  let hasCycle = false;

  const dfs = (u: number, parent: number): void => {
    visited[u] = 1;
    for (const nxt of adj[u]) {
      if (nxt === parent) continue;
      if (visited[nxt]) hasCycle = true;
      else dfs(nxt, u);
    }
  };

  for (let i = 0; i < vertexCount; i++) {
    if (!visited[i]) {
      components++;
      dfs(i, -1);
    }
  }
  return { components, hasCycle };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class UndirectedAnalyzer {
    private boolean hasCycle = false;

    public int[] analyze(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>(n);
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        boolean[] visited = new boolean[n];
        int components = 0;
        hasCycle = false;
        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                components++;
                dfs(i, -1, adj, visited);
            }
        }
        return new int[]{components, hasCycle ? 1 : 0};
    }

    private void dfs(int u, int parent, List<List<Integer>> adj, boolean[] visited) {
        visited[u] = true;
        for (int nxt : adj.get(u)) {
            if (nxt == parent) continue;
            if (visited[nxt]) hasCycle = true;
            else dfs(nxt, u, adj, visited);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <functional>
#include <utility>
#include <vector>

std::pair<int, bool> analyzeUndirectedGraph(
    int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    std::vector<bool> visited(n, false);
    int components = 0;
    bool hasCycle = false;

    std::function<void(int, int)> dfs = [&](int u, int parent) {
        visited[u] = true;
        for (int nxt : adj[u]) {
            if (nxt == parent) continue;
            if (visited[nxt]) hasCycle = true;
            else dfs(nxt, u);
        }
    };

    for (int i = 0; i < n; ++i) {
        if (!visited[i]) {
            ++components;
            dfs(i, -1);
        }
    }
    return {components, hasCycle};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func analyzeUndirectedGraph(n int, edges [][2]int) (int, bool) {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}
	visited := make([]bool, n)
	components, hasCycle := 0, false
	var dfs func(u, parent int)
	dfs = func(u, parent int) {
		visited[u] = true
		for _, nxt := range adj[u] {
			if nxt == parent {
				continue
			}
			if visited[nxt] {
				hasCycle = true
			} else {
				dfs(nxt, u)
			}
		}
	}
	for i := 0; i < n; i++ {
		if !visited[i] {
			components++
			dfs(i, -1)
		}
	}
	return components, hasCycle
}
```

</details>


## High-Value Extensions

**Bipartite Graphs** are undirected graphs with zero odd-length cycles, colorable in 2 colors for matching drivers to riders or candidates to jobs—see [Bipartite Graph & Matching](https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

**Bridges & Articulation Points** pinpoint critical links and vertices whose removal disconnects a network via [Tarjan's Algorithm](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

**Minimum Spanning Trees (MST)** select $V - 1$ minimum-cost edges spanning all vertices—explore [Minimum Spanning Tree (Greedy)](https://algo.codefather.cn/en/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## What to Learn Next

1. Contrast with [Directed Graph](https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and add costs via [Weighted Graph](https://algo.codefather.cn/en/data/graph/weighted?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Master [Union-Find (DSU)](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Bipartite Graph & Matching](https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Solve [Number of Islands](https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), Number of Provinces (LC 547), and Redundant Connection (LC 684) below.

## Curated LeetCode Practice

- [#547 Number of Provinces](https://leetcode.com/problems/number-of-provinces/) (Medium)
- [#684 Redundant Connection](https://leetcode.com/problems/redundant-connection/) (Medium)
- [#785 Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/) (Medium)
- [#1971 Find if Path Exists in Graph](https://leetcode.com/problems/find-if-path-exists-in-graph/) (Easy)

## Frequently Asked Questions

**Q: How does an undirected graph differ from a bidirectional directed graph in code?**

In memory, an undirected edge mirrors two opposite directed edges. Semantically, an undirected graph enforces strict symmetry (both directions always share existence and weight), whereas a directed graph allows asymmetric weights or one-way deletions.

**Q: How do you check whether an undirected graph is a valid tree in a coding interview?**

First check edges.length === V - 1; if that passes, verify that a single BFS/DFS from node 0 visits all V nodes (or verify via Union-Find that no edge creates a cycle).

**Q: Why is Union-Find often cleaner than DFS for undirected cycle detection?**

Given an edge list, Union-Find skips building an adjacency list and avoids recursion limits: simply scan edges and report a cycle the moment find(u) === find(v).

**Q: What are articulation points and bridges in an undirected graph, and why do infrastructure engineers care?**

An articulation point (vertex) or bridge (edge) is a single component whose removal disconnects the graph. In network infrastructure, they represent single points of failure that need redundant backup paths.

**Q: Does an isolated vertex count as its own connected component in an undirected graph?**

Yes—each isolated vertex forms a connected component of size 1, so your outer loop must iterate over all 0..V-1 vertices.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

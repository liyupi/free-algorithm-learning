# Directed Graph (有向图)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Directed Graph (Digraph) attaches a one-way direction to every edge u -> v, meaning you can travel from u to v without implying a return path from v to u. Direction splits vertex degree into two fundamental metrics: in-degree (incoming edges) and out-degree (outgoing edges).

Follower networks, web hyperlinks, microservice RPC call graphs, package dependency trees, and database deadlock wait-for graphs are all modeled as directed graphs.

For beginners, lock in one core mental model: one-way streets plus in-degree and out-degree. That single distinction prevents classic bugs like trying to detect directed cycles with Union-Find.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(V+E)` | `O(V + E)` | `O(V+E)` |

![Directed Graph Whiteboard Diagram](../../../../assets/whiteboard/directed-en.jpg)

## Understanding Directed Graphs Through a Follower Network

When you click "Follow" on a developer's profile, the platform creates an asymmetric link: you follow them, yet they do not automatically follow you back. Their posts flow into your feed, while yours do not automatically flow into theirs.

Draw every user as a circle and every "A follows B" action as a one-way arrow `A -> B`, and you have a **Directed Graph (Digraph)**. Each edge `(u, v)` is an ordered pair—reversing the order flips the meaning completely. Mutual follows require two separate opposite arrows.

Direction splits a vertex's degree cleanly into two metrics: **in-degree** (incoming arrows—your follower count) and **out-degree** (outgoing arrows—your following count). Because every arrow leaves one tail and enters one head, every directed graph obeys an exact conservation law:

$$\sum_{v \in V} \text{inDeg}(v) = \sum_{v \in V} \text{outDeg}(v) = E$$

Two special vertices appear constantly in interviews and systems: a **source** has `inDeg === 0` (a starting task with no prerequisites), while a **sink** has `outDeg === 0` (a terminal state with no outgoing exits).

**Adding direction fundamentally transforms connectivity and cycle detection—you can no longer reuse undirected shortcuts blindly.**

## Core Operations & Connectivity in Directed Graphs

In code, directed graphs default to an [Adjacency List](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), except `addEdge(u, v)` pushes `v` **only** into `adj[u]`.

That creates one immediate engineering trade-off: reading out-degree is $O(1)$ via `adj[u].length`, whereas finding in-degree or incoming callers requires scanning the entire graph in $O(V + E)$ unless you maintain a dedicated `inDeg[]` array or a companion **reverse (transpose) graph**.

| Operation (Adjacency List) | What Happens Under the Hood | Time Complexity |
| --- | --- | --- |
| Total Space | $V$ buckets plus $E$ one-way edge entries | $O(V + E)$ |
| Add Directed Edge `u -> v` | Append `v` to `adj[u]` and increment `inDeg[v]` | Amortized $O(1)$ |
| Out-Degree of `u` | Read `adj[u].length` directly | $O(1)$ |
| In-Degree of `u` | $O(1)$ with tracked `inDeg[]`; $O(V + E)$ without | $O(1)$ / $O(V + E)$ |
| Build Transpose (Reverse) Graph | Scan every `u -> v` and insert `v -> u` into a new graph | $O(V + E)$ |
| Directed Cycle Detection (3-Color DFS) | Track unvisited, in-stack visiting, and completed states | $O(V + E)$ |

Connectivity also splits into two levels: **weakly connected** (connected if you erase all arrow heads) versus **strongly connected** (every pair `(u, v)` has directed paths both `u -> ... -> v` and `v -> ... -> u`). Maximal mutually reachable clusters form [Strongly Connected Components (SCC)](https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Where Directed Graphs Drive Production Systems

Almost every dependency, workflow, and causal flow in software is directional.

Web search ranking (PageRank) models billions of pages as vertices and hyperlinks as directed edges so authoritative high-in-degree pages pass ranking weight along outgoing links.

Database engines like MySQL InnoDB rely on a directed **Wait-For Graph** of transactions waiting on row locks: the instant a directed cycle `TxA -> TxB -> TxA` forms, the deadlock detector spots it and rolls back one victim transaction before the whole database freezes.

Microservice observability maps RPC calls as directed edges to flag circular service dependencies before deploys, and anti-money-laundering engines scan directed transaction graphs for short funding loops cycling money back to its origin.

## Directed vs. Undirected Graphs (and the Classic Cycle Bug)

Do not assume [Directed](https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Undirected](https://algo.codefather.cn/en/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) graphs only differ by one extra `push` line. Their cycle rules are completely different.

![A converging diamond has no directed cycle (breaking Union-Find), whereas a true directed cycle loops back along arrows](../../../../assets/whiteboard/directed-diamond-vs-cycle-en.jpg)

In an undirected graph, [Union-Find](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) detects cycles effortlessly. In a directed graph, Union-Find **breaks completely**: consider `0 -> 1`, `0 -> 2`, and `1 -> 2`. Those edges merely merge at node `2` with zero directed cycle, yet Union-Find ignores arrow directions and falsely screams "cycle!". Review [Union-Find vs. DFS](https://algo.codefather.cn/en/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for the exact boundary.

Also distinguish general directed graphs (which may contain cycles) from [Directed Acyclic Graphs (DAGs)](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), which forbid all cycles and unlock [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build a Directed Graph With Transpose & 3-Color Cycle Detection

First we'll build `DirectedGraph` with $O(1)$ in/out-degree tracking and one-line graph transposition; then we'll implement the gold-standard 3-color DFS cycle detector.

![3-Color DFS state legend: hitting an active yellow state-1 ancestor confirms a directed cycle](../../../../assets/whiteboard/directed-3color-dfs-en.jpg)

### 1. Directed Graph With In/Out-Degree and Transpose

Reversing every edge via `transpose()` is a go-to trick for multi-source-to-single-target routing, Kosaraju's SCC, and reverse dependency impact analysis.

#### 💻 Directed Graph With Degrees & Transpose (DirectedGraph)

<details open>
<summary><b>Python</b></summary>

```python
class DirectedGraph:
    def __init__(self, vertex_count: int):
        self.v = vertex_count
        self.adj: list[list[int]] = [[] for _ in range(vertex_count)]
        self.in_deg = [0] * vertex_count
        self.out_deg = [0] * vertex_count

    def add_edge(self, u: int, v: int) -> None:
        self.adj[u].append(v)
        self.out_deg[u] += 1
        self.in_deg[v] += 1

    def sources(self) -> list[int]:
        return [i for i, deg in enumerate(self.in_deg) if deg == 0]

    def transpose(self) -> "DirectedGraph":
        rev = DirectedGraph(self.v)
        for u in range(self.v):
            for v in self.adj[u]:
                rev.add_edge(v, u)
        return rev
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class DirectedGraph {
  constructor(vertexCount) {
    this.v = vertexCount;
    this.adj = Array.from({ length: vertexCount }, () => []);
    this.inDeg = new Array(vertexCount).fill(0);
    this.outDeg = new Array(vertexCount).fill(0);
  }

  // O(1) 添加单向边 u -> v 并同步维护入度与出度
  addEdge(u, v) {
    this.adj[u].push(v);
    this.outDeg[u]++;
    this.inDeg[v]++;
  }

  // 入度为 0 的源点列表
  sources() {
    const res = [];
    for (let i = 0; i < this.v; i++) {
      if (this.inDeg[i] === 0) res.push(i);
    }
    return res;
  }

  // O(V + E) 生成所有箭头反转的反向图（转置图）
  transpose() {
    const rev = new DirectedGraph(this.v);
    for (let u = 0; u < this.v; u++) {
      for (const v of this.adj[u]) {
        rev.addEdge(v, u);
      }
    }
    return rev;
  }
}

// 运行演示与自测：模拟社区关注关系 0->2, 1->2, 2->3
const dg = new DirectedGraph(4);
dg.addEdge(0, 2);
dg.addEdge(1, 2);
dg.addEdge(2, 3);
const rev = dg.transpose();
console.log("原图入度:", dg.inDeg, "出度:", dg.outDeg, "源点:", dg.sources());
console.log("反向图里顶点 2 的粉丝列表:", rev.adj[2]);
const ok =
  dg.inDeg[2] === 2 &&
  dg.outDeg[2] === 1 &&
  dg.sources().join(",") === "0,1" &&
  rev.adj[2].join(",") === "0,1";
console.log(ok ? "✅ 有向图出入度统计与反向转置全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class DirectedGraph {
  public readonly adj: number[][];
  public readonly inDeg: number[];
  public readonly outDeg: number[];

  constructor(public readonly v: number) {
    this.adj = Array.from({ length: v }, () => []);
    this.inDeg = new Array(v).fill(0);
    this.outDeg = new Array(v).fill(0);
  }

  addEdge(u: number, v: number): void {
    this.adj[u].push(v);
    this.outDeg[u]++;
    this.inDeg[v]++;
  }

  sources(): number[] {
    return this.inDeg
      .map((deg, idx) => (deg === 0 ? idx : -1))
      .filter((idx) => idx !== -1);
  }

  transpose(): DirectedGraph {
    const rev = new DirectedGraph(this.v);
    for (let u = 0; u < this.v; u++) {
      for (const v of this.adj[u]) rev.addEdge(v, u);
    }
    return rev;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DirectedGraph {
    private final int v;
    private final List<List<Integer>> adj;
    private final int[] inDeg;
    private final int[] outDeg;

    public DirectedGraph(int v) {
        this.v = v;
        this.adj = new ArrayList<>(v);
        this.inDeg = new int[v];
        this.outDeg = new int[v];
        for (int i = 0; i < v; i++) adj.add(new ArrayList<>());
    }

    public void addEdge(int u, int v) {
        adj.get(u).add(v);
        outDeg[u]++;
        inDeg[v]++;
    }

    public DirectedGraph transpose() {
        DirectedGraph rev = new DirectedGraph(v);
        for (int u = 0; u < v; u++) {
            for (int to : adj.get(u)) rev.addEdge(to, u);
        }
        return rev;
    }

    public int inDegree(int u) { return inDeg[u]; }
    public int outDegree(int u) { return outDeg[u]; }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class DirectedGraph {
    int v;
    std::vector<std::vector<int>> adj;
    std::vector<int> inDeg, outDeg;

public:
    explicit DirectedGraph(int vertexCount)
        : v(vertexCount), adj(vertexCount), inDeg(vertexCount, 0), outDeg(vertexCount, 0) {}

    void addEdge(int u, int to) {
        adj[u].push_back(to);
        ++outDeg[u];
        ++inDeg[to];
    }

    DirectedGraph transpose() const {
        DirectedGraph rev(v);
        for (int u = 0; u < v; ++u) {
            for (int to : adj[u]) rev.addEdge(to, u);
        }
        return rev;
    }

    int inDegree(int u) const { return inDeg[u]; }
    int outDegree(int u) const { return outDeg[u]; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type DirectedGraph struct {
	v      int
	adj    [][]int
	inDeg  []int
	outDeg []int
}

func NewDirectedGraph(v int) *DirectedGraph {
	return &DirectedGraph{
		v:      v,
		adj:    make([][]int, v),
		inDeg:  make([]int, v),
		outDeg: make([]int, v),
	}
}

func (g *DirectedGraph) AddEdge(u, v int) {
	g.adj[u] = append(g.adj[u], v)
	g.outDeg[u]++
	g.inDeg[v]++
}

func (g *DirectedGraph) Transpose() *DirectedGraph {
	rev := NewDirectedGraph(g.v)
	for u := 0; u < g.v; u++ {
		for _, to := range g.adj[u] {
			rev.AddEdge(to, u)
		}
	}
	return rev
}
```

</details>


### 2. Three-Color DFS Directed Cycle Detection

A single boolean `visited` array fails on diamond shapes like `0 -> 1 -> 3` and `0 -> 2 -> 3`. Instead, paint every vertex with three states: `0` (unvisited), `1` (currently active on the recursion stack), and `2` (completely explored and cycle-free). Only hitting a state-`1` ancestor confirms a genuine directed cycle.

#### 💻 3-Color DFS Directed Cycle Detection

<details open>
<summary><b>Python</b></summary>

```python
def has_directed_cycle(vertex_count: int, edges: list[tuple[int, int]]) -> bool:
    adj: list[list[int]] = [[] for _ in range(vertex_count)]
    for u, v in edges:
        adj[u].append(v)

    state = [0] * vertex_count  # 0=unvisited, 1=visiting, 2=safe

    def dfs(u: int) -> bool:
        state[u] = 1
        for v in adj[u]:
            if state[v] == 1:
                return True
            if state[v] == 0 and dfs(v):
                return True
        state[u] = 2
        return False

    return any(state[i] == 0 and dfs(i) for i in range(vertex_count))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function hasDirectedCycle(vertexCount, edges) {
  const adj = Array.from({ length: vertexCount }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  // 0 = 未访问，1 = 正在当前递归路径上，2 = 已确认安全完成
  const state = new Uint8Array(vertexCount);

  function dfs(u) {
    state[u] = 1;
    for (const v of adj[u]) {
      if (state[v] === 1) return true; // 撞上当前调用栈里的祖先，实锤有环
      if (state[v] === 0 && dfs(v)) return true;
    }
    state[u] = 2; // 退出递归栈，标记为安全节点
    return false;
  }

  for (let i = 0; i < vertexCount; i++) {
    if (state[i] === 0 && dfs(i)) return true;
  }
  return false;
}

// 运行演示与自测
// 1) 菱形汇合图（0->1->3 且 0->2->3）：无环！
const diamond = [[0, 1], [0, 2], [1, 3], [2, 3]];
// 2) 加上一条回指边 3->0：立刻成环！
const cyclic = [...diamond, [3, 0]];
const c1 = hasDirectedCycle(4, diamond);
const c2 = hasDirectedCycle(4, cyclic);
console.log("菱形汇合图是否有环:", c1, "| 加边 3->0 后是否有环:", c2);
console.log(c1 === false && c2 === true ? "✅ 有向图三色 DFS 判环测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function hasDirectedCycle(vertexCount: number, edges: Array<[number, number]>): boolean {
  const adj: number[][] = Array.from({ length: vertexCount }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  const state = new Uint8Array(vertexCount); // 0: unvisited, 1: visiting, 2: safe
  const dfs = (u: number): boolean => {
    state[u] = 1;
    for (const v of adj[u]) {
      if (state[v] === 1) return true;
      if (state[v] === 0 && dfs(v)) return true;
    }
    state[u] = 2;
    return false;
  };

  for (let i = 0; i < vertexCount; i++) {
    if (state[i] === 0 && dfs(i)) return true;
  }
  return false;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DirectedCycleDetector {
    public static boolean hasCycle(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>(n);
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(e[1]);

        int[] state = new int[n]; // 0=unvisited, 1=visiting, 2=done
        for (int i = 0; i < n; i++) {
            if (state[i] == 0 && dfs(i, adj, state)) return true;
        }
        return false;
    }

    private static boolean dfs(int u, List<List<Integer>> adj, int[] state) {
        state[u] = 1;
        for (int v : adj.get(u)) {
            if (state[v] == 1) return true;
            if (state[v] == 0 && dfs(v, adj, state)) return true;
        }
        state[u] = 2;
        return false;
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

bool hasDirectedCycle(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    for (auto [u, v] : edges) adj[u].push_back(v);

    std::vector<int> state(n, 0);
    std::function<bool(int)> dfs = [&](int u) {
        state[u] = 1;
        for (int v : adj[u]) {
            if (state[v] == 1) return true;
            if (state[v] == 0 && dfs(v)) return true;
        }
        state[u] = 2;
        return false;
    };

    for (int i = 0; i < n; ++i) {
        if (state[i] == 0 && dfs(i)) return true;
    }
    return false;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func hasDirectedCycle(n int, edges [][2]int) bool {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
	}
	state := make([]uint8, n)
	var dfs func(int) bool
	dfs = func(u int) bool {
		state[u] = 1
		for _, v := range adj[u] {
			if state[v] == 1 {
				return true
			}
			if state[v] == 0 && dfs(v) {
				return true
			}
		}
		state[u] = 2
		return false
	}
	for i := 0; i < n; i++ {
		if state[i] == 0 && dfs(i) {
			return true
		}
	}
	return false
}
```

</details>


## Key Extensions & Patterns

**Transpose Graph Tricks** flip every edge so "many sources to one destination" becomes one clean single-source traversal from the destination.

**SCC Condensation** collapses every strongly connected cycle into a single super-node via [Kosaraju](https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [Tarjan](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), turning any messy directed graph into a clean [DAG](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

**Directed Eulerian Paths** traverse every one-way edge exactly once using in-degree vs. out-degree balance rules—see [Eulerian Path](https://algo.codefather.cn/en/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## What to Learn Next

1. Contrast this directly with [Undirected Graph](https://algo.codefather.cn/en/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to cement symmetry and undirected cycle rules.
2. Advance to [Directed Acyclic Graph (DAG)](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Solve [Course Schedule](https://algo.codefather.cn/en/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) using 3-color DFS, plus Find the Town Judge (LC 997) below.

## Curated LeetCode Practice

- [#997 Find the Town Judge](https://leetcode.com/problems/find-the-town-judge/) (Easy)
- [#207 Course Schedule](https://leetcode.com/problems/course-schedule/) (Medium)
- [#802 Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) (Medium)
- [#1557 Minimum Number of Vertices to Reach All Nodes](https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/) (Medium)

## Frequently Asked Questions

**Q: What is the easiest way to remember in-degree vs. out-degree without mixing them up?**

Think of social media: in-degree counts arrows pointing into you (your followers), and out-degree counts arrows leaving you (accounts you follow).

**Q: What is a transpose (reverse) graph, and when is it useful in coding interviews?**

A transpose graph flips every directed edge u -> v into v -> u in O(V + E). It shines in many-to-one shortest paths, Kosaraju's SCC algorithm, and Eventual Safe States (LC 802).

**Q: What is the difference between strongly connected and weakly connected in a directed graph?**

Weak connectivity only requires the graph to be connected if you ignore arrow directions. Strong connectivity requires a directed path in both directions between every pair of vertices.

**Q: Do two vertices pointing at each other (A -> B and B -> A) form a directed cycle?**

Yes—that is a directed cycle of length 2. In scheduling or deadlock detection, mutual dependencies immediately deadlock and are caught by 3-color DFS or Kahn's algorithm.

**Q: How do production systems store directed graphs when both incoming and outgoing neighbor queries must be fast?**

Production graph stores (like Neo4j) maintain both an out-adjacency list and an in-adjacency list (double-indexed edges), trading 2× edge memory for O(deg) lookups in either direction.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

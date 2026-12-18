# Strongly Connected Components (强连通分量（Kosaraju）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Strongly Connected Component (SCC) is a maximal subgraph of a directed graph in which every vertex can reach every other vertex along directed paths. Kosaraju's algorithm partitions any directed graph into all its disjoint SCCs in linear $O(V + E)$ time using two clean DFS passes.

Its elegance rests on one structural flip: Pass 1 runs DFS on the original graph $G$ and pushes vertices onto a finish-time stack so a source SCC sits on top; reversing every edge produces the transpose graph $G^T$, turning that source SCC into a sink with no outgoing escape routes; Pass 2 sweeps $G^T$ in reverse finish order to peel off each SCC cleanly without leaking across component boundaries.

Microservice circular-dependency auditing, compiler call-graph loop analysis, social-network community clustering, and 2-SAT constraint solvers all depend on SCC decomposition and condensation DAGs.

The #1 intuition to lock in first: collapsing every SCC into one super-node transforms any tangled cyclic directed graph into a clean Directed Acyclic Graph (DAG), unlocking topological sort and DAG dynamic programming.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

![Strongly Connected Components Whiteboard Diagram](../../../../assets/whiteboard/stronglyConnectedComponents-en.jpg)

## Mutual-Reachability Districts in a One-Way City

Picture a historic city made entirely of one-way streets—a classic [Directed Graph](https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Unlike undirected roads, being able to drive from intersection `A` to `B` does not guarantee any legal route back from `B` to `A`.

A **Strongly Connected Component (SCC)** is a maximal group of vertices where **every pair `(u, v)` inside the group can reach each other in both directions**. Even a lone vertex with no mutual cycle forms a trivial SCC of size `1`.

## Why Plain DFS Leaks—And Why Kosaraju Uses Two Passes Plus Transpose

Suppose SCC `A = {0, 1, 2}` has a one-way bridge `2 → 3` pointing into SCC `B = {3, 4}` with no return road. Starting a single plain DFS inside `A` immediately spills across `2 → 3` into `B`, merging both components incorrectly.

![Kosaraju's two-pass mechanism: Pass-1 stack puts source SCC on top; transpose turns it into a leak-proof sink](../../../../assets/whiteboard/stronglyConnectedComponents-kosaraju-2pass-en.jpg)

**Kosaraju's Algorithm** stops cross-component leakage completely in linear **$O(V + E)$** time:

1. **Pass 1 (Finish-Time Stack on Original Graph $G$)**: Run DFS across all vertices, pushing each vertex onto stack `order` right as its DFS finishes. Key theorem: whenever a cross-SCC edge `A → B` exists, **the highest finish time in `A` strictly exceeds every finish time in `B`**. Thus the top of `order` is guaranteed to sit inside a **source SCC** of $G$.
2. **Transpose $G \to G^T$**: Flip every directed edge `u → v` into `v → u`. Internal cycles remain cycles, so every SCC keeps the exact same vertices—only cross-SCC bridges reverse! Now the source SCC `A` has **zero outgoing bridges** in $G^T$; it has become a trapped sink!
3. **Pass 2 (Clean Sweep on $G^T$ in Reverse Finish Order)**: Pop vertices from `order`. Starting DFS from the top vertex in $G^T$ explores only its own component `A` and hits a wall at the boundary—impossible to leak into `B`. Marking `A` visited lets the next unvisited pop peel `B` cleanly too!

As a bonus, Kosaraju peels components in **exact topological order of the Condensation DAG**.

## Step-by-Step Trace and Condensation DAG

Trace a 6-vertex graph with cycle `0 → 1 → 2 → 0`, bridge `2 → 3`, cycle `3 → 4 → 3`, and bridge `4 → 5`:

![Condensation DAG counts zero-in sources and zero-out sinks: max(zeroIn, zeroOut) edges make the whole graph strongly connected](../../../../assets/whiteboard/stronglyConnectedComponents-condensation-dag-en.jpg)

| Stage | Graph & Entry | Actions | Resulting State |
| --- | --- | --- | --- |
| Pass 1 DFS | Original $G$, from `0` | Deep dive `0→1→2→3→4→5`, push on exit | Stack `order = [5, 4, 3, 2, 1, 0]` (top `0`) |
| Transpose | Build $G^T$ | Cycles stay intact; bridges flip to `3→2` & `5→4` | `{0,1,2}` has zero outgoing bridges in $G^T$ |
| Pass 2 #1 | $G^T$, pop `0` | Traverse `0→2→1` and stop at boundary | **SCC 0** = `{0, 1, 2}` |
| Pass 2 #2 | $G^T$, skip `1,2`, pop `3` | Traverse `3→4` (`3→2` blocked as visited) | **SCC 1** = `{3, 4}` |
| Pass 2 #3 | $G^T$, skip `4`, pop `5` | `5→4` blocked as visited | **SCC 2** = `{5}` |

Collapsing each SCC into one super-node (`C0 = {0,1,2}`, `C1 = {3,4}`, `C2 = {5}`) produces a guaranteed acyclic **Condensation DAG**: `C0 → C1 → C2`.

| Algorithm | DFS Passes | Transpose Needed | Time | Space | Output Order & Trade-Off |
| --- | --- | --- | --- | --- | --- |
| Kosaraju | `2` passes | Yes ($G^T$) | $O(V + E)$ | $O(V + E)$ | Super clean to prove & code; emits SCCs in **topological order** |
| [Tarjan's Algorithm](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | `1` pass | No | $O(V + E)$ | $O(V)$ | Tracks `dfn/low` + stack; lower memory; emits in **reverse topological order** |
| [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | `1` pass | No | $O(V + E)$ | $O(V)$ | Only works on acyclic DAGs |

## Where SCCs Power Real-World Engineering

**Microservice & Monorepo Circular-Dependency Audits** run Kosaraju inside CI gates to flag every component of size `>= 2`—exposing tightly coupled service rings that cannot deploy independently.

**Compiler Call-Graph & Loop Analysis** uses SCCs in LLVM and JIT compilers to detect mutually recursive functions and natural loop regions for safe inlining and optimization.

**Web Bow-Tie Analysis & Social Community Mining** uncovers tightly interconnected core hyperlink ecosystems and catches coordinated mutual-link bot rings.

**2-SAT Boolean Constraint Solving** models binary logical implications as a directed graph: a formula is satisfiable iff no variable `x` shares an SCC with `!x`, and Kosaraju's natural topological SCC order immediately assigns truth values in linear $O(V + E)$ time!

## Kosaraju vs. Tarjan and Undirected Components

Unlike undirected connected components (solved by plain BFS, DFS, or [Union-Find](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), directed reachability is asymmetric. Prefer Kosaraju when clarity and direct topological SCC ordering matter (such as 2-SAT or condensation DP); prefer single-pass [Tarjan's Algorithm](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when memory is tight or you also need bridges and articulation points.

## Build Core Kosaraju SCCs, Then Build the Condensation DAG

### 1. Clean Two-Pass Kosaraju Strongly Connected Components

#### 💻 Two-Pass Kosaraju Strongly Connected Components

<details open>
<summary><b>Python</b></summary>

```python
def kosaraju_scc(n: int, edges: list[tuple[int, int]]) -> tuple[list[list[int]], list[int]]:
    adj: list[list[int]] = [[] for _ in range(n)]
    rev: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        rev[v].append(u)

    visited = [False] * n
    order: list[int] = []

    def dfs1(u: int) -> None:
        visited[u] = True
        for v in adj[u]:
            if not visited[v]:
                dfs1(v)
        order.append(u)

    for i in range(n):
        if not visited[i]:
            dfs1(i)

    visited = [False] * n
    comp_id = [-1] * n
    components: list[list[int]] = []

    def dfs2(u: int, cid: int, group: list[int]) -> None:
        visited[u] = True
        comp_id[u] = cid
        group.append(u)
        for v in rev[u]:
            if not visited[v]:
                dfs2(v, cid, group)

    for u in reversed(order):
        if not visited[u]:
            group: list[int] = []
            dfs2(u, len(components), group)
            group.sort()
            components.append(group)

    return components, comp_id


if __name__ == "__main__":
    es = [(0, 1), (1, 2), (2, 0), (2, 3), (3, 4), (4, 3), (4, 5)]
    comps, cid = kosaraju_scc(6, es)
    assert comps == [[0, 1, 2], [3, 4], [5]] and cid[0] < cid[3] < cid[5]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function kosarajuSCC(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const revAdj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    revAdj[v].push(u); // 同步构造转置反图 G^T
  }

  // 第一趟 DFS：在原图 G 上按退出完成顺序压栈
  const visited = new Array(n).fill(false);
  const order = [];
  function dfs1(u) {
    visited[u] = true;
    for (const v of adj[u]) {
      if (!visited[v]) dfs1(v);
    }
    order.push(u); // 后序压栈，保证源头分量代表靠近栈顶
  }
  for (let i = 0; i < n; i++) {
    if (!visited[i]) dfs1(i);
  }

  // 第二趟 DFS：在反图 G^T 上按完成栈逆序无泄漏剥离 SCC
  visited.fill(false);
  const compId = new Array(n).fill(-1);
  const components = [];

  function dfs2(u, id, group) {
    visited[u] = true;
    compId[u] = id;
    group.push(u);
    for (const v of revAdj[u]) {
      if (!visited[v]) dfs2(v, id, group);
    }
  }

  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    if (!visited[u]) {
      const group = [];
      dfs2(u, components.length, group);
      components.push(group.sort((a, b) => a - b));
    }
  }

  return { components, compId };
}

// 6 节点有向图：圈 {0,1,2} -> 圈 {3,4} -> 单点 {5}
const edges = [
  [0, 1], [1, 2], [2, 0],
  [2, 3],
  [3, 4], [4, 3],
  [4, 5],
];
const { components, compId } = kosarajuSCC(6, edges);

if (components.length !== 3) throw new Error("Expected 3 SCCs");
if (compId[0] !== compId[1] || compId[1] !== compId[2]) throw new Error("0,1,2 must share SCC");
if (compId[3] !== compId[4] || compId[2] === compId[3]) throw new Error("3,4 must form separate SCC");
if (!(compId[0] < compId[3] && compId[3] < compId[5])) {
  throw new Error("Kosaraju should emit SCCs in topological order");
}

console.log("按拓扑序剥离的强连通分量:", JSON.stringify(components));
console.log("各顶点所属分量编号 compId:", JSON.stringify(compId));
console.log("✅ scc-kosaraju self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface SCCResult {
  components: number[][];
  compId: number[];
}

export function kosarajuSCC(
  n: number,
  edges: Array<[number, number]>
): SCCResult {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const revAdj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    revAdj[v].push(u);
  }

  const visited = new Array<boolean>(n).fill(false);
  const order: number[] = [];
  const dfs1 = (u: number): void => {
    visited[u] = true;
    for (const v of adj[u]) {
      if (!visited[v]) dfs1(v);
    }
    order.push(u);
  };
  for (let i = 0; i < n; i++) {
    if (!visited[i]) dfs1(i);
  }

  visited.fill(false);
  const compId = new Array<number>(n).fill(-1);
  const components: number[][] = [];
  const dfs2 = (u: number, id: number, group: number[]): void => {
    visited[u] = true;
    compId[u] = id;
    group.push(u);
    for (const v of revAdj[u]) {
      if (!visited[v]) dfs2(v, id, group);
    }
  };

  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    if (!visited[u]) {
      const group: number[] = [];
      dfs2(u, components.length, group);
      components.push(group.sort((a, b) => a - b));
    }
  }
  return { components, compId };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KosarajuSCC {
    public static List<List<Integer>> findSCCs(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        List<List<Integer>> rev = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            adj.add(new ArrayList<>());
            rev.add(new ArrayList<>());
        }
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            rev.get(e[1]).add(e[0]);
        }

        boolean[] visited = new boolean[n];
        List<Integer> order = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            if (!visited[i]) dfs1(i, adj, visited, order);
        }

        Arrays.fill(visited, false);
        List<List<Integer>> components = new ArrayList<>();
        for (int i = order.size() - 1; i >= 0; i--) {
            int u = order.get(i);
            if (!visited[u]) {
                List<Integer> group = new ArrayList<>();
                dfs2(u, rev, visited, group);
                Collections.sort(group);
                components.add(group);
            }
        }
        return components;
    }

    private static void dfs1(int u, List<List<Integer>> adj, boolean[] vis, List<Integer> order) {
        vis[u] = true;
        for (int v : adj.get(u)) if (!vis[v]) dfs1(v, adj, vis, order);
        order.add(u);
    }

    private static void dfs2(int u, List<List<Integer>> rev, boolean[] vis, List<Integer> group) {
        vis[u] = true;
        group.add(u);
        for (int v : rev.get(u)) if (!vis[v]) dfs2(v, rev, vis, group);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
#include <functional>

std::vector<std::vector<int>> kosarajuSCC(
    int n, const std::vector<std::pair<int, int>>& edges
) {
    std::vector<std::vector<int>> adj(n), rev(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        rev[v].push_back(u);
    }

    std::vector<bool> visited(n, false);
    std::vector<int> order;
    order.reserve(n);
    std::function<void(int)> dfs1 = [&](int u) {
        visited[u] = true;
        for (int v : adj[u]) if (!visited[v]) dfs1(v);
        order.push_back(u);
    };
    for (int i = 0; i < n; ++i) if (!visited[i]) dfs1(i);

    std::fill(visited.begin(), visited.end(), false);
    std::vector<std::vector<int>> comps;
    std::function<void(int, std::vector<int>&)> dfs2 = [&](int u, std::vector<int>& g) {
        visited[u] = true;
        g.push_back(u);
        for (int v : rev[u]) if (!visited[v]) dfs2(v, g);
    };

    for (int i = n - 1; i >= 0; --i) {
        int u = order[i];
        if (!visited[u]) {
            std::vector<int> g;
            dfs2(u, g);
            std::sort(g.begin(), g.end());
            comps.push_back(std::move(g));
        }
    }
    return comps;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "sort"

func KosarajuSCC(n int, edges [][2]int) ([][]int, []int) {
	adj := make([][]int, n)
	rev := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		rev[e[1]] = append(rev[e[1]], e[0])
	}

	visited := make([]bool, n)
	order := make([]int, 0, n)
	var dfs1 func(int)
	dfs1 = func(u int) {
		visited[u] = true
		for _, v := range adj[u] {
			if !visited[v] {
				dfs1(v)
			}
		}
		order = append(order, u)
	}
	for i := 0; i < n; i++ {
		if !visited[i] {
			dfs1(i)
		}
	}

	for i := range visited {
		visited[i] = false
	}
	compID := make([]int, n)
	var comps [][]int
	var dfs2 func(int, int, *[]int)
	dfs2 = func(u, cid int, group *[]int) {
		visited[u] = true
		compID[u] = cid
		*group = append(*group, u)
		for _, v := range rev[u] {
			if !visited[v] {
				dfs2(v, cid, group)
			}
		}
	}

	for i := len(order) - 1; i >= 0; i-- {
		u := order[i]
		if !visited[u] {
			var g []int
			dfs2(u, len(comps), &g)
			sort.Ints(g)
			comps = append(comps, g)
		}
	}
	return comps, compID
}
```

</details>


### 2. Upgrade to Condensation DAG & Minimum Edges for Strong Connectivity

Once condensed into a DAG with `sccCount > 1`, count source SCCs (`zeroIn`, in-degree `0`) and sink SCCs (`zeroOut`, out-degree `0`). The minimum number of new directed edges needed to make the entire network strongly connected is strictly `max(zeroIn, zeroOut)`!

#### 💻 Condensation DAG & Minimum Edges for Strong Connectivity

<details open>
<summary><b>Python</b></summary>

```python
def build_condensation_dag(
    n: int, edges: list[tuple[int, int]]
) -> tuple[int, list[list[int]], int]:
    adj: list[list[int]] = [[] for _ in range(n)]
    rev: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        rev[v].append(u)

    visited = [False] * n
    order: list[int] = []

    def dfs1(u: int) -> None:
        visited[u] = True
        for v in adj[u]:
            if not visited[v]:
                dfs1(v)
        order.append(u)

    for i in range(n):
        if not visited[i]:
            dfs1(i)

    visited = [False] * n
    comp_id = [-1] * n
    scc_count = 0

    def dfs2(u: int, cid: int) -> None:
        visited[u] = True
        comp_id[u] = cid
        for v in rev[u]:
            if not visited[v]:
                dfs2(v, cid)

    for u in reversed(order):
        if not visited[u]:
            dfs2(u, scc_count)
            scc_count += 1

    dag_adj: list[list[int]] = [[] for _ in range(scc_count)]
    indeg = [0] * scc_count
    outdeg = [0] * scc_count
    seen: set[tuple[int, int]] = set()
    for u, v in edges:
        cu, cv = comp_id[u], comp_id[v]
        if cu != cv and (cu, cv) not in seen:
            seen.add((cu, cv))
            dag_adj[cu].append(cv)
            outdeg[cu] += 1
            indeg[cv] += 1

    if scc_count <= 1:
        return scc_count, dag_adj, 0
    zero_in = sum(1 for d in indeg if d == 0)
    zero_out = sum(1 for d in outdeg if d == 0)
    return scc_count, dag_adj, max(zero_in, zero_out)


if __name__ == "__main__":
    cnt, _, need = build_condensation_dag(
        6, [(0, 1), (1, 2), (2, 0), (2, 3), (3, 4), (4, 3), (1, 5)]
    )
    assert cnt == 3 and need == 2
    cnt2, _, need2 = build_condensation_dag(3, [(0, 1), (1, 2), (2, 0)])
    assert cnt2 == 1 and need2 == 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function buildCondensationDAG(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const rev = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    rev[v].push(u);
  }

  const visited = new Array(n).fill(false);
  const order = [];
  const dfs1 = (u) => {
    visited[u] = true;
    for (const v of adj[u]) if (!visited[v]) dfs1(v);
    order.push(u);
  };
  for (let i = 0; i < n; i++) if (!visited[i]) dfs1(i);

  visited.fill(false);
  const compId = new Array(n).fill(-1);
  let sccCount = 0;
  const dfs2 = (u, id) => {
    visited[u] = true;
    compId[u] = id;
    for (const v of rev[u]) if (!visited[v]) dfs2(v, id);
  };
  for (let i = order.length - 1; i >= 0; i--) {
    if (!visited[order[i]]) dfs2(order[i], sccCount++);
  }

  // 构造去重后的缩点 DAG，并统计每个超点的入度与出度
  const dagAdj = Array.from({ length: sccCount }, () => []);
  const indeg = new Array(sccCount).fill(0);
  const outdeg = new Array(sccCount).fill(0);
  const seenEdge = new Set();

  for (const [u, v] of edges) {
    const cu = compId[u];
    const cv = compId[v];
    if (cu !== cv) {
      const key = `${cu}->${cv}`;
      if (!seenEdge.has(key)) {
        seenEdge.add(key);
        dagAdj[cu].push(cv);
        outdeg[cu]++;
        indeg[cv]++;
      }
    }
  }

  // 最少补边数使全图强连通：特判 sccCount <= 1 时返回 0
  let minEdgesToConnect = 0;
  if (sccCount > 1) {
    let zeroIn = 0;
    let zeroOut = 0;
    for (let c = 0; c < sccCount; c++) {
      if (indeg[c] === 0) zeroIn++;
      if (outdeg[c] === 0) zeroOut++;
    }
    minEdgesToConnect = Math.max(zeroIn, zeroOut);
  }

  return { sccCount, compId, dagAdj, minEdgesToConnect };
}

// 案例 1：C0={0,1,2} 分别指向 C1={3,4} 和 C2={5}（1 源 2 汇 -> 最少补 2 条边）
const res1 = buildCondensationDAG(6, [
  [0, 1], [1, 2], [2, 0],
  [2, 3], [3, 4], [4, 3],
  [1, 5],
]);
if (res1.sccCount !== 3 || res1.minEdgesToConnect !== 2) {
  throw new Error("Expected 3 SCCs and 2 edges needed");
}

// 案例 2：本身已全局强连通，最少补边数必须为 0
const res2 = buildCondensationDAG(3, [[0, 1], [1, 2], [2, 0]]);
if (res2.sccCount !== 1 || res2.minEdgesToConnect !== 0) {
  throw new Error("Already strongly connected graph needs 0 edges");
}

console.log("缩点超点数:", res1.sccCount, "| 缩点 DAG 邻接表:", JSON.stringify(res1.dagAdj));
console.log("全图强连通最少补边数:", res1.minEdgesToConnect, "| 已强连通特判:", res2.minEdgesToConnect);
console.log("✅ scc-condensation self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface CondensationResult {
  sccCount: number;
  compId: number[];
  dagAdj: number[][];
  minEdgesToConnect: number;
}

export function buildCondensationDAG(
  n: number,
  edges: Array<[number, number]>
): CondensationResult {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const rev: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    rev[v].push(u);
  }

  const visited = new Array<boolean>(n).fill(false);
  const order: number[] = [];
  const dfs1 = (u: number) => {
    visited[u] = true;
    for (const v of adj[u]) if (!visited[v]) dfs1(v);
    order.push(u);
  };
  for (let i = 0; i < n; i++) if (!visited[i]) dfs1(i);

  visited.fill(false);
  const compId = new Array<number>(n).fill(-1);
  let sccCount = 0;
  const dfs2 = (u: number, id: number) => {
    visited[u] = true;
    compId[u] = id;
    for (const v of rev[u]) if (!visited[v]) dfs2(v, id);
  };
  for (let i = order.length - 1; i >= 0; i--) {
    if (!visited[order[i]]) dfs2(order[i], sccCount++);
  }

  const dagAdj: number[][] = Array.from({ length: sccCount }, () => []);
  const indeg = new Array<number>(sccCount).fill(0);
  const outdeg = new Array<number>(sccCount).fill(0);
  const seen = new Set<string>();

  for (const [u, v] of edges) {
    const cu = compId[u], cv = compId[v];
    if (cu !== cv) {
      const key = `${cu}->${cv}`;
      if (!seen.has(key)) {
        seen.add(key);
        dagAdj[cu].push(cv);
        outdeg[cu]++;
        indeg[cv]++;
      }
    }
  }

  let minEdgesToConnect = 0;
  if (sccCount > 1) {
    let zeroIn = 0, zeroOut = 0;
    for (let c = 0; c < sccCount; c++) {
      if (indeg[c] === 0) zeroIn++;
      if (outdeg[c] === 0) zeroOut++;
    }
    minEdgesToConnect = Math.max(zeroIn, zeroOut);
  }
  return { sccCount, compId, dagAdj, minEdgesToConnect };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class CondensationDAG {
    public static int minEdgesToStronglyConnect(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        List<List<Integer>> rev = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            adj.add(new ArrayList<>());
            rev.add(new ArrayList<>());
        }
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            rev.get(e[1]).add(e[0]);
        }

        boolean[] visited = new boolean[n];
        List<Integer> order = new ArrayList<>(n);
        for (int i = 0; i < n; i++) if (!visited[i]) dfs1(i, adj, visited, order);

        Arrays.fill(visited, false);
        int[] compId = new int[n];
        int sccCount = 0;
        for (int i = order.size() - 1; i >= 0; i--) {
            int u = order.get(i);
            if (!visited[u]) dfs2(u, sccCount++, rev, visited, compId);
        }
        if (sccCount <= 1) return 0;

        int[] indeg = new int[sccCount], outdeg = new int[sccCount];
        Set<Long> seen = new HashSet<>();
        for (int[] e : edges) {
            int cu = compId[e[0]], cv = compId[e[1]];
            if (cu != cv && seen.add(((long) cu << 32) | (cv & 0xffffffffL))) {
                outdeg[cu]++;
                indeg[cv]++;
            }
        }
        int zeroIn = 0, zeroOut = 0;
        for (int c = 0; c < sccCount; c++) {
            if (indeg[c] == 0) zeroIn++;
            if (outdeg[c] == 0) zeroOut++;
        }
        return Math.max(zeroIn, zeroOut);
    }

    private static void dfs1(int u, List<List<Integer>> adj, boolean[] vis, List<Integer> order) {
        vis[u] = true;
        for (int v : adj.get(u)) if (!vis[v]) dfs1(v, adj, vis, order);
        order.add(u);
    }

    private static void dfs2(int u, int cid, List<List<Integer>> rev, boolean[] vis, int[] compId) {
        vis[u] = true;
        compId[u] = cid;
        for (int v : rev.get(u)) if (!vis[v]) dfs2(v, cid, rev, vis, compId);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <set>
#include <algorithm>
#include <functional>

int minEdgesToStronglyConnect(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n), rev(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        rev[v].push_back(u);
    }

    std::vector<bool> visited(n, false);
    std::vector<int> order;
    order.reserve(n);
    std::function<void(int)> dfs1 = [&](int u) {
        visited[u] = true;
        for (int v : adj[u]) if (!visited[v]) dfs1(v);
        order.push_back(u);
    };
    for (int i = 0; i < n; ++i) if (!visited[i]) dfs1(i);

    std::fill(visited.begin(), visited.end(), false);
    std::vector<int> compId(n, -1);
    int sccCount = 0;
    std::function<void(int, int)> dfs2 = [&](int u, int cid) {
        visited[u] = true;
        compId[u] = cid;
        for (int v : rev[u]) if (!visited[v]) dfs2(v, cid);
    };
    for (int i = n - 1; i >= 0; --i) {
        if (!visited[order[i]]) dfs2(order[i], sccCount++);
    }
    if (sccCount <= 1) return 0;

    std::vector<int> indeg(sccCount, 0), outdeg(sccCount, 0);
    std::set<std::pair<int, int>> seen;
    for (auto [u, v] : edges) {
        int cu = compId[u], cv = compId[v];
        if (cu != cv && seen.insert({cu, cv}).second) {
            outdeg[cu]++;
            indeg[cv]++;
        }
    }
    int zeroIn = 0, zeroOut = 0;
    for (int c = 0; c < sccCount; ++c) {
        if (indeg[c] == 0) zeroIn++;
        if (outdeg[c] == 0) zeroOut++;
    }
    return std::max(zeroIn, zeroOut);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func MinEdgesToStronglyConnect(n int, edges [][2]int) int {
	adj := make([][]int, n)
	rev := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		rev[e[1]] = append(rev[e[1]], e[0])
	}

	visited := make([]bool, n)
	order := make([]int, 0, n)
	var dfs1 func(int)
	dfs1 = func(u int) {
		visited[u] = true
		for _, v := range adj[u] {
			if !visited[v] {
				dfs1(v)
			}
		}
		order = append(order, u)
	}
	for i := 0; i < n; i++ {
		if !visited[i] {
			dfs1(i)
		}
	}

	for i := range visited {
		visited[i] = false
	}
	compID := make([]int, n)
	sccCount := 0
	var dfs2 func(int, int)
	dfs2 = func(u, cid int) {
		visited[u] = true
		compID[u] = cid
		for _, v := range rev[u] {
			if !visited[v] {
				dfs2(v, cid)
			}
		}
	}
	for i := len(order) - 1; i >= 0; i-- {
		if !visited[order[i]] {
			dfs2(order[i], sccCount)
			sccCount++
		}
	}
	if sccCount <= 1 {
		return 0
	}

	indeg := make([]int, sccCount)
	outdeg := make([]int, sccCount)
	seen := make(map[[2]int]struct{})
	for _, e := range edges {
		cu, cv := compID[e[0]], compID[e[1]]
		if cu != cv {
			key := [2]int{cu, cv}
			if _, ok := seen[key]; !ok {
				seen[key] = struct{}{}
				outdeg[cu]++
				indeg[cv]++
			}
		}
	}
	zeroIn, zeroOut := 0, 0
	for c := 0; c < sccCount; c++ {
		if indeg[c] == 0 {
			zeroIn++
		}
		if outdeg[c] == 0 {
			zeroOut++
		}
	}
	if zeroIn > zeroOut {
		return zeroIn
	}
	return zeroOut
}
```

</details>


## Classic Variants & What to Learn Next

Condensation unlocks **Max-Weight Path on Cyclic Directed Graphs** (sum node weights per SCC, then run DAG DP), **Universal Mother/Celebrity Components** (unique zero-out-degree sink SCC), and **Linear-Time 2-SAT Solvers**.

Round out your advanced graph mastery:

1. Study single-pass [Tarjan's Algorithm](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how `dfn` and `low` unify SCCs, bridges, and articulation points.
2. Reconnect with [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [DAGs](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to cement the cyclic-graph → condensation → DAG DP pipeline.
3. Practice **LeetCode 802**, **LeetCode 2360**, and **LeetCode 1192** below.

## Curated LeetCode Practice

- [#802 Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) (Medium)
- [#2360 Longest Cycle in a Graph](https://leetcode.com/problems/longest-cycle-in-a-graph/) (Hard)
- [#2127 Maximum Employees to Be Invited to a Meeting](https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/) (Hard)
- [#1192 Critical Connections in a Network](https://leetcode.com/problems/critical-connections-in-a-network/) (Hard)

## Frequently Asked Questions

**Q: Both Kosaraju and Tarjan find SCCs in O(V + E)—which one should I learn first for interviews and contests?**

Start with Kosaraju for crystal-clear intuition, bug-resistant code, and natural topological SCC ordering (great for interviews and 2-SAT). Learn Tarjan next when you want single-pass memory efficiency or need bridges and articulation points alongside SCCs.

**Q: Does an isolated vertex with no edges count as a Strongly Connected Component?**

Yes—every vertex trivially reaches itself via a 0-edge path, forming an SCC of size 1. Dependency auditors therefore filter for SCCs of size >= 2 (or vertices with explicit self-loops) to report actual cycles.

**Q: Can recursive Kosaraju overflow the call stack on a 100,000-node chain, and how do you avoid it?**

Yes—deep chains can hit Python's recursion limit or JVM/V8 stack caps. In production code, convert both DFS passes to iterative explicit stacks tracking entry vs. exit frames to stay strictly O(V + E) with zero stack-overflow risk.

**Q: How does SCC decomposition solve 2-SAT problems in linear time?**

Create two nodes per boolean variable (x and !x) and encode every clause (a OR b) as two directed implications (!a → b and !b → a). Run Kosaraju: if any x and !x land in the same SCC, no solution exists; otherwise setting x = true whenever compId[x] > compId[!x] (later in Kosaraju's topological order) yields a valid assignment.

**Q: What is the difference between a Strongly Connected Component (SCC) and a Weakly Connected Component (WCC)?**

An SCC requires directed paths in both directions between every vertex pair, whereas a Weakly Connected Component (WCC) ignores edge directions altogether (treating the graph as undirected). Each WCC may decompose into multiple smaller SCCs.

**Q: Why does Kosaraju's Pass 2 automatically emit SCCs in topological order of the condensation DAG?**

For any condensed edge C_a → C_b, Pass 1 guarantees the maximum finish time inside C_a strictly exceeds that of C_b. Popping vertices in descending finish order during Pass 2 therefore always peels upstream component C_a before downstream component C_b—matching topological order exactly.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

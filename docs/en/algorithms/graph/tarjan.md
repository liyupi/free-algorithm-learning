# Tarjan's Algorithm (Tarjan 割点、桥与强连通)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Tarjan's Algorithm is a linear-time O(V + E) DFS framework that identifies bridges (critical edges) and articulation points (cut vertices) in undirected graphs, as well as Strongly Connected Components (SCCs) in directed graphs—all in a single traversal.

Its signature strength is computing structural vulnerabilities and cycle clusters in one pass without transposing the graph or deleting edges repeatedly; its main hurdle is keeping three closely related rules straight: bridge detection (low[v] > dfn[u]), articulation points (low[v] >= dfn[u] plus the DFS root check), and directed SCC stack tracking (onStack).

Production teams rely on Tarjan's algorithm for backbone network single-point-of-failure audits, microservice circular-dependency detection, compiler module condensation, and 2-SAT solvers. Remember one intuition first: dfn stamps when a node is first discovered, and low tracks the earliest ancestor its subtree can climb back to.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

![Tarjan's Algorithm Whiteboard Diagram](../../../../assets/whiteboard/tarjan-en.jpg)

## Which Cut Cable Splits the Entire Cluster

Imagine running servers spread across several data centers linked by two-way fiber cables. Most traffic enjoys backup loops so cutting one line simply reroutes packets around the ring. Yet a few single-link bottlenecks act like fragile footbridges—sever one and the network splits into disconnected islands.

In an undirected graph, an edge whose removal increases the number of connected components is a **Bridge** (critical connection), and a vertex whose removal disconnects remaining vertices is an **Articulation Point** (cut vertex). Testing every edge via brute-force deletion plus [DFS](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) burns $O(E(V + E))$ time. **Tarjan's Algorithm** exposes every bridge, articulation point, and directed Strongly Connected Component in one clean $O(V + E)$ DFS pass.

## Two Timestamps Explain Everything (dfn and low)

Tarjan attaches two integer labels to every vertex `u` during DFS:

- **Discovery time `dfn[u]`**: A monotonically increasing step counter stamped the first time DFS enters `u`. Ancestors always hold smaller `dfn` values than their descendants.
- **Low-link value `low[u]`**: The smallest `dfn` reachable from `u` or anywhere inside `u`'s DFS subtree without retreating back across the incoming tree edge.

When entering `u`, initialize `low[u] = dfn[u] = ++timer`. As you inspect each neighbor `v`, two transitions occur. If `v` is unvisited, `(u, v)` is a **tree edge**: recurse on `v`, then propagate `low[u] = min(low[u], low[v])` because `u` inherits every shortcut `v`'s subtree can reach. If `v` is already visited and is not the incoming parent edge, `(u, v)` is a **back-edge** to an ancestor, so update `low[u] = min(low[u], dfn[v])`.

**Any subtree with a back-edge climbing above its entry edge survives a cut; any subtree without one depends exclusively on that single lifeline.**

## Bridges vs. Articulation Points and One Crucial Equals Sign

With `dfn` and `low` maintained on tree edge `(u, v)`, the two structural tests differ by a single equals sign:

![Bridge check needs strict low(v) > dfn(u), whereas non-root cut vertices trigger at low(v) >= dfn(u)](../../../../assets/whiteboard/tarjan-bridge-vs-cut-en.jpg)

- **Bridge check**: `low[v] > dfn[u]` (strictly greater). Subtree `v` cannot even climb back to `u` itself, leaving `(u, v)` as its sole tether to the rest of the graph.
- **Articulation point check (non-root `u`)**: `low[v] >= dfn[u]`. Even when `low[v] == dfn[u]`—meaning `v` loops back onto `u`—deleting `u` destroys that anchor too and orphans `v`.
- **Articulation point check (DFS root `u`)**: Because `dfn[root]` is globally smallest, `low[v] >= dfn[root]` always holds trivially. Instead, the DFS root is an articulation point if and only if it has **at least 2 independent DFS tree children** (`children >= 2`).

Notice also why back-edges must update with `dfn[v]` instead of `low[v]`: while `low[v]` happens to give valid bridges, it can silently miss articulation points by letting a lower cycle "borrow" a higher ancestor through a shared cut vertex.

## Step-by-Step Trace on a Two-Triangle Network

Trace a 6-node undirected graph built from two triangles `0-1-2` and `3-4-5` joined solely by edge `(1, 3)`. Intuitively, `(1, 3)` is the unique bridge, `1` and `3` are articulation points, and vertex `0` is not an articulation point even though it has degree 2.

| Step | DFS Action | Assigned `dfn` | `low` Update | Structural Decision |
| --- | --- | --- | --- | --- |
| 1 | Walk `0 → 1 → 2` along tree edges | `0:1, 1:2, 2:3` | Init `low = [1, 2, 3]` | Descending first triangle |
| 2 | From `2`, see visited ancestor `0` | — | `low[2] = min(3, dfn[0]=1) = 1` | Unwind to `1`: `low[1] = 1` |
| 3 | Walk `1 → 3 → 4 → 5` along tree edges | `3:4, 4:5, 5:6` | Init `low` = `4, 5, 6` | Entering second triangle |
| 4 | From `5`, see visited ancestor `3` | — | `low[5] = min(6, dfn[3]=4) = 4` | Unwind to `4`: `low[4] = 4` |
| 5 | Return `4 → 3` | — | `low[3] = min(4, 4) = 4` | `low[4] >= dfn[3]` marks `3` as cut vertex; `(3, 4)` not a bridge |
| 6 | Return `3 → 1` | — | `low[1] = min(1, 4) = 1` | `low[3]=4 > dfn[1]=2` confirms bridge `(1, 3)` & cut vertex `1` |
| 7 | Return `1 → 0` | — | `low[0] = min(1, 1) = 1` | `2` already visited, so root `0` has only 1 DFS child (not a cut vertex) |

## Extending Tarjan to Directed Strongly Connected Components

On [directed graphs](https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), Tarjan finds **Strongly Connected Components (SCCs)**—maximal subgraphs where every vertex reaches every other vertex—by adding an explicit `stack` and a boolean `onStack` array.

![Directed Tarjan SCC uses onStack to allow active back-edges while ignoring cross-edges into closed SCCs](../../../../assets/whiteboard/tarjan-scc-stack-en.jpg)

Push `u` onto `stack` and set `onStack[u] = true` on entry. Along edge `u → v`, if `v` is already visited, update `low[u] = min(low[u], dfn[v])` **only when `onStack[v]` is true**. Why? A visited node that is no longer on the stack belongs to an already-closed SCC reached via a cross-edge; it has no path leading back into `u`'s current component.

When DFS finishes `u` and discovers `low[u] === dfn[u]`, `u` is the root of a complete SCC. Pop nodes off `stack` (clearing `onStack`) until `u` itself pops off—that exact slice is one SCC, emitted naturally in reverse topological order.

## Complexity Comparison Across Connectivity Algorithms

| Approach | Target Problem | Time | Space | Key Trade-Off |
| --- | --- | --- | --- | --- |
| Brute-Force Edge/Node Removal | Bridges & Cut Vertices | $O(E(V + E))$ | $O(V)$ | Simple concept, times out on large graphs |
| Tarjan Undirected Single-Pass | Bridges & Cut Vertices | $O(V + E)$ | $O(V)$ | One pass; track edge IDs for multi-edges & root rule |
| Tarjan Directed (`onStack`) | Strongly Connected Components | $O(V + E)$ | $O(V)$ | No transpose graph; emits reverse topological order |
| Kosaraju Two-Pass DFS | Strongly Connected Components | $O(V + E)$ | $O(V + E)$ | Needs transpose graph, simpler without `low` |

## Where Tarjan Powers Real-World Engineering

In telecom and cloud infrastructure, **backbone topology audits** run Tarjan's bridge and articulation-point finder across router networks to expose single-point-of-failure cables and switches before outages occur.

In large backend estates, **microservice and module cycle analyzers** use Tarjan SCCs to uncover circular RPC or package dependencies and condense each cycle into a single super-node, producing a clean [DAG](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for canary rollout ordering.

Inside compilers and bundlers (LLVM, GCC, Vite/Webpack), **call-graph and control-flow SCC decomposition** groups mutually recursive functions or circular ES modules for optimization and chunking. Fraud-detection engines also flag mutual money-laundering rings as directed SCCs, while configuration resolvers solve boolean **2-SAT** constraints linearly using Tarjan's reverse topological SCC indices.

## Tarjan vs. Kosaraju and Union-Find

Compared against [Kosaraju's SCC algorithm](https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), Tarjan avoids allocating a transposed graph and completes in one cache-friendly DFS pass, whereas Kosaraju trades a second pass for simpler bookkeeping. Compared against [Union-Find (DSU)](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), DSU answers online connectivity as edges are *added*, whereas Tarjan identifies which links or vertices break connectivity if *removed*—see our [Union-Find vs. DFS Guide](https://algo.codefather.cn/en/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for connectivity tool selection.

## Build Undirected Bridges/Cut Vertices, Then Directed SCC Condensation

Let's implement both halves progressively: first a parallel-edge-safe undirected Tarjan finder, then a directed Tarjan SCC solver with automatic DAG condensation.

### 1. Single-Pass Undirected Bridges and Articulation Points

Passing `parentEdgeId` instead of just `parentNode` automatically handles parallel backup cables between the same two routers without misclassifying them as bridges. Switch across 6 languages or click **Run** on JavaScript below.

#### 💻 Single-Pass Undirected Tarjan for Bridges & Cut Vertices

<details open>
<summary><b>Python</b></summary>

```python
def find_bridges_and_cut_vertices(
    n: int, edges: list[tuple[int, int]]
) -> tuple[list[tuple[int, int]], list[int]]:
    adj: list[list[tuple[int, int]]] = [[] for _ in range(n)]
    for edge_id, (u, v) in enumerate(edges):
        adj[u].append((v, edge_id))
        adj[v].append((u, edge_id))

    dfn = [0] * n
    low = [0] * n
    is_cut = [False] * n
    bridges: list[tuple[int, int]] = []
    timer = 0

    def dfs(u: int, parent_edge_id: int) -> None:
        nonlocal timer
        timer += 1
        dfn[u] = low[u] = timer
        dfs_children = 0

        for v, edge_id in adj[u]:
            if edge_id == parent_edge_id:
                continue
            if dfn[v] == 0:
                dfs_children += 1
                dfs(v, edge_id)
                low[u] = min(low[u], low[v])
                if low[v] > dfn[u]:
                    bridges.append((u, v))
                if parent_edge_id != -1 and low[v] >= dfn[u]:
                    is_cut[u] = True
            else:
                low[u] = min(low[u], dfn[v])

        if parent_edge_id == -1 and dfs_children >= 2:
            is_cut[u] = True

    for i in range(n):
        if dfn[i] == 0:
            dfs(i, -1)

    cut_vertices = [i for i, flag in enumerate(is_cut) if flag]
    return bridges, cut_vertices


if __name__ == "__main__":
    b1, c1 = find_bridges_and_cut_vertices(
        6, [(0, 1), (1, 2), (2, 0), (1, 3), (3, 4), (4, 5), (5, 3)]
    )
    b2, c2 = find_bridges_and_cut_vertices(3, [(0, 1), (0, 1), (1, 2)])
    assert b1 == [(1, 3)] and c1 == [1, 3]
    assert b2 == [(1, 2)] and c2 == [1]
    print("✅ Tarjan bridges & cut vertices passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findBridgesAndCutVertices(n, edges) {
  // 邻接表同时保存邻居节点与无向边编号，天然兼容平行重边
  const adj = Array.from({ length: n }, () => []);
  for (let id = 0; id < edges.length; id++) {
    const [u, v] = edges[id];
    adj[u].push([v, id]);
    adj[v].push([u, id]);
  }

  const dfn = new Array(n).fill(0);
  const low = new Array(n).fill(0);
  const isCut = new Array(n).fill(false);
  const bridges = [];
  let timer = 0;

  function dfs(u, parentEdgeId) {
    dfn[u] = low[u] = ++timer;
    let dfsChildren = 0;

    for (const [v, edgeId] of adj[u]) {
      if (edgeId === parentEdgeId) continue;

      if (dfn[v] === 0) {
        dfsChildren++;
        dfs(v, edgeId);
        low[u] = Math.min(low[u], low[v]);

        // 1. 判桥：严格大于，说明 v 子树无法绕回 u 或更早祖先
        if (low[v] > dfn[u]) {
          bridges.push([u, v]);
        }
        // 2. 非根割点：大于等于，删掉 u 就会切走 v 子树
        if (parentEdgeId !== -1 && low[v] >= dfn[u]) {
          isCut[u] = true;
        }
      } else {
        // 返祖边必须用 dfn[v] 更新，防止借道漏判割点
        low[u] = Math.min(low[u], dfn[v]);
      }
    }

    // 3. 根节点特判：DFS 生成树至少有 2 个独立孩子才是割点
    if (parentEdgeId === -1 && dfsChildren >= 2) {
      isCut[u] = true;
    }
  }

  for (let i = 0; i < n; i++) {
    if (dfn[i] === 0) dfs(i, -1);
  }

  const cutVertices = [];
  for (let i = 0; i < n; i++) {
    if (isCut[i]) cutVertices.push(i);
  }
  return { bridges, cutVertices };
}

// 案例 1：双三角拓扑 (0-1-2) -- (3-4-5)
const r1 = findBridgesAndCutVertices(6, [
  [0, 1], [1, 2], [2, 0],
  [1, 3],
  [3, 4], [4, 5], [5, 3],
]);
// 案例 2：平行重边备份 (0 与 1 之间拉两条线，不再是桥)
const r2 = findBridgesAndCutVertices(3, [[0, 1], [0, 1], [1, 2]]);

console.log("双三角桥:", JSON.stringify(r1.bridges), "割点:", JSON.stringify(r1.cutVertices));
console.log("含重边桥:", JSON.stringify(r2.bridges), "割点:", JSON.stringify(r2.cutVertices));

const ok =
  JSON.stringify(r1.bridges) === "[[1,3]]" &&
  JSON.stringify(r1.cutVertices) === "[1,3]" &&
  JSON.stringify(r2.bridges) === "[[1,2]]" &&
  JSON.stringify(r2.cutVertices) === "[1]";
console.log(ok ? "✅ Tarjan 无向图桥与割点自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface TarjanUndirectedResult {
  bridges: [number, number][];
  cutVertices: number[];
}

export function findBridgesAndCutVertices(
  n: number,
  edges: [number, number][]
): TarjanUndirectedResult {
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (let id = 0; id < edges.length; id++) {
    const [u, v] = edges[id];
    adj[u].push([v, id]);
    adj[v].push([u, id]);
  }

  const dfn = new Int32Array(n);
  const low = new Int32Array(n);
  const isCut = new Uint8Array(n);
  const bridges: [number, number][] = [];
  let timer = 0;

  function dfs(u: number, parentEdgeId: number): void {
    dfn[u] = low[u] = ++timer;
    let dfsChildren = 0;

    for (const [v, edgeId] of adj[u]) {
      if (edgeId === parentEdgeId) continue;
      if (dfn[v] === 0) {
        dfsChildren++;
        dfs(v, edgeId);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > dfn[u]) bridges.push([u, v]);
        if (parentEdgeId !== -1 && low[v] >= dfn[u]) isCut[u] = 1;
      } else {
        low[u] = Math.min(low[u], dfn[v]);
      }
    }

    if (parentEdgeId === -1 && dfsChildren >= 2) isCut[u] = 1;
  }

  for (let i = 0; i < n; i++) {
    if (dfn[i] === 0) dfs(i, -1);
  }

  const cutVertices: number[] = [];
  for (let i = 0; i < n; i++) {
    if (isCut[i]) cutVertices.push(i);
  }
  return { bridges, cutVertices };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TarjanUndirected {
    private int timer = 0;
    private int[] dfn, low;
    private boolean[] isCut;
    private List<int[]>[] adj;
    public List<int[]> bridges = new ArrayList<>();
    public List<Integer> cutVertices = new ArrayList<>();

    @SuppressWarnings("unchecked")
    public void solve(int n, int[][] edges) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        for (int id = 0; id < edges.length; id++) {
            int u = edges[id][0], v = edges[id][1];
            adj[u].add(new int[]{v, id});
            adj[v].add(new int[]{u, id});
        }
        dfn = new int[n];
        low = new int[n];
        isCut = new boolean[n];

        for (int i = 0; i < n; i++) {
            if (dfn[i] == 0) dfs(i, -1);
        }
        for (int i = 0; i < n; i++) {
            if (isCut[i]) cutVertices.add(i);
        }
    }

    private void dfs(int u, int parentEdgeId) {
        dfn[u] = low[u] = ++timer;
        int dfsChildren = 0;
        for (int[] e : adj[u]) {
            int v = e[0], edgeId = e[1];
            if (edgeId == parentEdgeId) continue;
            if (dfn[v] == 0) {
                dfsChildren++;
                dfs(v, edgeId);
                low[u] = Math.min(low[u], low[v]);
                if (low[v] > dfn[u]) bridges.add(new int[]{u, v});
                if (parentEdgeId != -1 && low[v] >= dfn[u]) isCut[u] = true;
            } else {
                low[u] = Math.min(low[u], dfn[v]);
            }
        }
        if (parentEdgeId == -1 && dfsChildren >= 2) isCut[u] = true;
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

struct TarjanUndirected {
    int timer = 0;
    std::vector<int> dfn, low, cutVertices;
    std::vector<bool> isCut;
    std::vector<std::pair<int, int>> bridges;
    std::vector<std::vector<std::pair<int, int>>> adj;

    void dfs(int u, int parentEdgeId) {
        dfn[u] = low[u] = ++timer;
        int dfsChildren = 0;
        for (auto [v, edgeId] : adj[u]) {
            if (edgeId == parentEdgeId) continue;
            if (dfn[v] == 0) {
                dfsChildren++;
                dfs(v, edgeId);
                low[u] = std::min(low[u], low[v]);
                if (low[v] > dfn[u]) bridges.push_back({u, v});
                if (parentEdgeId != -1 && low[v] >= dfn[u]) isCut[u] = true;
            } else {
                low[u] = std::min(low[u], dfn[v]);
            }
        }
        if (parentEdgeId == -1 && dfsChildren >= 2) isCut[u] = true;
    }

    void solve(int n, const std::vector<std::pair<int, int>>& edges) {
        adj.assign(n, {});
        dfn.assign(n, 0);
        low.assign(n, 0);
        isCut.assign(n, false);
        bridges.clear();
        cutVertices.clear();
        for (int id = 0; id < (int)edges.size(); id++) {
            auto [u, v] = edges[id];
            adj[u].push_back({v, id});
            adj[v].push_back({u, id});
        }
        for (int i = 0; i < n; i++) {
            if (dfn[i] == 0) dfs(i, -1);
        }
        for (int i = 0; i < n; i++) {
            if (isCut[i]) cutVertices.push_back(i);
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type edge struct{ to, id int }

func FindBridgesAndCutVertices(n int, edges [][2]int) ([][2]int, []int) {
	adj := make([][]edge, n)
	for id, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], edge{v, id})
		adj[v] = append(adj[v], edge{u, id})
	}

	dfn := make([]int, n)
	low := make([]int, n)
	isCut := make([]bool, n)
	var bridges [][2]int
	timer := 0

	var dfs func(u, parentEdgeId int)
	dfs = func(u, parentEdgeId int) {
		timer++
		dfn[u], low[u] = timer, timer
		dfsChildren := 0

		for _, e := range adj[u] {
			if e.id == parentEdgeId {
				continue
			}
			if dfn[e.to] == 0 {
				dfsChildren++
				dfs(e.to, e.id)
				if low[e.to] < low[u] {
					low[u] = low[e.to]
				}
				if low[e.to] > dfn[u] {
					bridges = append(bridges, [2]int{u, e.to})
				}
				if parentEdgeId != -1 && low[e.to] >= dfn[u] {
					isCut[u] = true
				}
			} else if dfn[e.to] < low[u] {
				low[u] = dfn[e.to]
			}
		}

		if parentEdgeId == -1 && dfsChildren >= 2 {
			isCut[u] = true
		}
	}

	for i := 0; i < n; i++ {
		if dfn[i] == 0 {
			dfs(i, -1)
		}
	}
	var cutVertices []int
	for i, ok := range isCut {
		if ok {
			cutVertices = append(cutVertices, i)
		}
	}
	return bridges, cutVertices
}
```

</details>


### 2. Directed Tarjan SCC With DAG Condensation

Adding `stack` and `onStack` transforms the exact same DFS skeleton into a linear-time SCC finder and DAG condenser.

#### 💻 Directed Tarjan SCC With DAG Condensation

<details open>
<summary><b>Python</b></summary>

```python
def tarjan_scc(
    n: int, directed_edges: list[tuple[int, int]]
) -> tuple[list[list[int]], list[int], list[list[int]]]:
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in directed_edges:
        adj[u].append(v)

    dfn = [0] * n
    low = [0] * n
    on_stack = [False] * n
    stack: list[int] = []
    comp_id = [-1] * n
    sccs: list[list[int]] = []
    timer = 0

    def dfs(u: int) -> None:
        nonlocal timer
        timer += 1
        dfn[u] = low[u] = timer
        stack.append(u)
        on_stack[u] = True

        for v in adj[u]:
            if dfn[v] == 0:
                dfs(v)
                low[u] = min(low[u], low[v])
            elif on_stack[v]:
                low[u] = min(low[u], dfn[v])

        if low[u] == dfn[u]:
            cid = len(sccs)
            group: list[int] = []
            while True:
                w = stack.pop()
                on_stack[w] = False
                comp_id[w] = cid
                group.append(w)
                if w == u:
                    break
            sccs.append(sorted(group))

    for i in range(n):
        if dfn[i] == 0:
            dfs(i)

    dag_adj: list[list[int]] = [[] for _ in range(len(sccs))]
    seen: set[tuple[int, int]] = set()
    for u, v in directed_edges:
        cu, cv = comp_id[u], comp_id[v]
        if cu != cv and (cu, cv) not in seen:
            seen.add((cu, cv))
            dag_adj[cu].append(cv)

    return sccs, comp_id, dag_adj


if __name__ == "__main__":
    sccs, cid, dag = tarjan_scc(
        6, [(0, 1), (1, 2), (2, 0), (1, 3), (3, 4), (4, 3), (4, 5), (2, 5)]
    )
    assert sorted(sccs) == [[0, 1, 2], [3, 4], [5]]
    assert len(dag[cid[0]]) == 2 and len(dag[cid[5]]) == 0
    print("✅ Tarjan SCC & DAG condensation passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function tarjanSCC(n, directedEdges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of directedEdges) adj[u].push(v);

  const dfn = new Array(n).fill(0);
  const low = new Array(n).fill(0);
  const onStack = new Array(n).fill(false);
  const stack = [];
  const compId = new Array(n).fill(-1);
  const sccs = [];
  let timer = 0;

  function dfs(u) {
    dfn[u] = low[u] = ++timer;
    stack.push(u);
    onStack[u] = true;

    for (const v of adj[u]) {
      if (dfn[v] === 0) {
        dfs(v);
        low[u] = Math.min(low[u], low[v]);
      } else if (onStack[v]) {
        // 只有仍在当前栈中的节点才能更新 low，屏蔽横叉边
        low[u] = Math.min(low[u], dfn[v]);
      }
    }

    // u 是当前强连通分量的根，弹出整组分量
    if (low[u] === dfn[u]) {
      const id = sccs.length;
      const group = [];
      while (true) {
        const w = stack.pop();
        onStack[w] = false;
        compId[w] = id;
        group.push(w);
        if (w === u) break;
      }
      group.sort((a, b) => a - b);
      sccs.push(group);
    }
  }

  for (let i = 0; i < n; i++) {
    if (dfn[i] === 0) dfs(i);
  }

  // 构建缩点后的去环 DAG（去重跨分量边）
  const dagAdj = Array.from({ length: sccs.length }, () => []);
  const seenEdge = new Set();
  for (const [u, v] of directedEdges) {
    const cu = compId[u];
    const cv = compId[v];
    if (cu !== cv) {
      const key = cu + "->" + cv;
      if (!seenEdge.has(key)) {
        seenEdge.add(key);
        dagAdj[cu].push(cv);
      }
    }
  }

  return { sccs, compId, dagAdj };
}

// 环 {0,1,2} -> 环 {3,4} -> 孤立出口 {5}，外加一条横叉边 2 -> 5
const res = tarjanSCC(6, [
  [0, 1], [1, 2], [2, 0],
  [1, 3], [3, 4], [4, 3],
  [4, 5], [2, 5],
]);

console.log("强连通分量（天然逆拓扑序）:", JSON.stringify(res.sccs));
console.log("缩点后的 DAG 邻接表:", JSON.stringify(res.dagAdj));

const sortedGroups = res.sccs.map((g) => g.join(",")).sort();
const ok =
  res.sccs.length === 3 &&
  JSON.stringify(sortedGroups) === JSON.stringify(["0,1,2", "3,4", "5"]) &&
  res.dagAdj[res.compId[0]].length === 2 &&
  res.dagAdj[res.compId[5]].length === 0;
console.log(ok ? "✅ Tarjan SCC 与缩点 DAG 自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface TarjanSccResult {
  sccs: number[][];
  compId: number[];
  dagAdj: number[][];
}

export function tarjanSCC(
  n: number,
  directedEdges: [number, number][]
): TarjanSccResult {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of directedEdges) adj[u].push(v);

  const dfn = new Int32Array(n);
  const low = new Int32Array(n);
  const onStack = new Uint8Array(n);
  const stack: number[] = [];
  const compId = new Array<number>(n).fill(-1);
  const sccs: number[][] = [];
  let timer = 0;

  function dfs(u: number): void {
    dfn[u] = low[u] = ++timer;
    stack.push(u);
    onStack[u] = 1;

    for (const v of adj[u]) {
      if (dfn[v] === 0) {
        dfs(v);
        low[u] = Math.min(low[u], low[v]);
      } else if (onStack[v]) {
        low[u] = Math.min(low[u], dfn[v]);
      }
    }

    if (low[u] === dfn[u]) {
      const id = sccs.length;
      const group: number[] = [];
      while (true) {
        const w = stack.pop()!;
        onStack[w] = 0;
        compId[w] = id;
        group.push(w);
        if (w === u) break;
      }
      sccs.push(group);
    }
  }

  for (let i = 0; i < n; i++) {
    if (dfn[i] === 0) dfs(i);
  }

  const dagAdj: number[][] = Array.from({ length: sccs.length }, () => []);
  const seen = new Set<string>();
  for (const [u, v] of directedEdges) {
    const cu = compId[u];
    const cv = compId[v];
    if (cu !== cv) {
      const key = cu + ":" + cv;
      if (!seen.has(key)) {
        seen.add(key);
        dagAdj[cu].push(cv);
      }
    }
  }
  return { sccs, compId, dagAdj };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TarjanSCC {
    private int timer = 0;
    private int[] dfn, low, compId;
    private boolean[] onStack;
    private Deque<Integer> stack = new ArrayDeque<>();
    private List<Integer>[] adj;
    public List<List<Integer>> sccs = new ArrayList<>();

    @SuppressWarnings("unchecked")
    public List<Set<Integer>> solveAndCondense(int n, int[][] edges) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        for (int[] e : edges) adj[e[0]].add(e[1]);

        dfn = new int[n];
        low = new int[n];
        compId = new int[n];
        Arrays.fill(compId, -1);
        onStack = new boolean[n];

        for (int i = 0; i < n; i++) {
            if (dfn[i] == 0) dfs(i);
        }

        List<Set<Integer>> dag = new ArrayList<>();
        for (int i = 0; i < sccs.size(); i++) dag.add(new HashSet<>());
        for (int[] e : edges) {
            int cu = compId[e[0]], cv = compId[e[1]];
            if (cu != cv) dag.get(cu).add(cv);
        }
        return dag;
    }

    private void dfs(int u) {
        dfn[u] = low[u] = ++timer;
        stack.push(u);
        onStack[u] = true;
        for (int v : adj[u]) {
            if (dfn[v] == 0) {
                dfs(v);
                low[u] = Math.min(low[u], low[v]);
            } else if (onStack[v]) {
                low[u] = Math.min(low[u], dfn[v]);
            }
        }
        if (low[u] == dfn[u]) {
            int id = sccs.size();
            List<Integer> group = new ArrayList<>();
            while (true) {
                int w = stack.pop();
                onStack[w] = false;
                compId[w] = id;
                group.add(w);
                if (w == u) break;
            }
            sccs.add(group);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <set>
#include <utility>
#include <vector>

struct TarjanSCC {
    int timer = 0;
    std::vector<int> dfn, low, compId, st;
    std::vector<bool> onStack;
    std::vector<std::vector<int>> adj, sccs, dag;

    void dfs(int u) {
        dfn[u] = low[u] = ++timer;
        st.push_back(u);
        onStack[u] = true;
        for (int v : adj[u]) {
            if (dfn[v] == 0) {
                dfs(v);
                low[u] = std::min(low[u], low[v]);
            } else if (onStack[v]) {
                low[u] = std::min(low[u], dfn[v]);
            }
        }
        if (low[u] == dfn[u]) {
            int id = (int)sccs.size();
            std::vector<int> group;
            while (true) {
                int w = st.back();
                st.pop_back();
                onStack[w] = false;
                compId[w] = id;
                group.push_back(w);
                if (w == u) break;
            }
            sccs.push_back(std::move(group));
        }
    }

    void solve(int n, const std::vector<std::pair<int, int>>& edges) {
        adj.assign(n, {});
        dfn.assign(n, 0);
        low.assign(n, 0);
        compId.assign(n, -1);
        onStack.assign(n, false);
        sccs.clear();
        for (auto [u, v] : edges) adj[u].push_back(v);
        for (int i = 0; i < n; i++) {
            if (dfn[i] == 0) dfs(i);
        }
        dag.assign(sccs.size(), {});
        std::set<std::pair<int, int>> seen;
        for (auto [u, v] : edges) {
            int cu = compId[u], cv = compId[v];
            if (cu != cv && seen.insert({cu, cv}).second) {
                dag[cu].push_back(cv);
            }
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func TarjanSCC(n int, edges [][2]int) ([][]int, []int, [][]int) {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
	}

	dfn := make([]int, n)
	low := make([]int, n)
	compId := make([]int, n)
	for i := range compId {
		compId[i] = -1
	}
	onStack := make([]bool, n)
	var stack []int
	var sccs [][]int
	timer := 0

	var dfs func(u int)
	dfs = func(u int) {
		timer++
		dfn[u], low[u] = timer, timer
		stack = append(stack, u)
		onStack[u] = true

		for _, v := range adj[u] {
			if dfn[v] == 0 {
				dfs(v)
				if low[v] < low[u] {
					low[u] = low[v]
				}
			} else if onStack[v] && dfn[v] < low[u] {
				low[u] = dfn[v]
			}
		}

		if low[u] == dfn[u] {
			id := len(sccs)
			var group []int
			for {
				w := stack[len(stack)-1]
				stack = stack[:len(stack)-1]
				onStack[w] = false
				compId[w] = id
				group = append(group, w)
				if w == u {
					break
				}
			}
			sccs = append(sccs, group)
		}
	}

	for i := 0; i < n; i++ {
		if dfn[i] == 0 {
			dfs(i)
		}
	}

	dag := make([][]int, len(sccs))
	seen := make(map[[2]int]bool)
	for _, e := range edges {
		cu, cv := compId[e[0]], compId[e[1]]
		if cu != cv && !seen[[2]int{cu, cv}] {
			seen[[2]int{cu, cv}] = true
			dag[cu] = append(dag[cu], cv)
		}
	}
	return sccs, compId, dag
}
```

</details>


## Extensions and Next Steps

Three natural extensions build directly on Tarjan's timestamps: **Edge & Vertex Biconnected Components** (and Block-Cut Trees for cut-vertex hierarchies), **2-SAT boolean constraint solvers** (checking `comp[x] !== comp[notX]` and picking the smaller reverse-topological SCC ID), and **Tarjan's Offline LCA** combining DFS with Union-Find for batch [LCA](https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) queries.

1. Compare directly with [Kosaraju Strongly Connected Components](https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to cement both single-pass and two-pass SCC strategies.
2. Pair SCC condensation with [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [DAG](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to tackle DP on cyclic directed graphs.
3. Practice [Course Schedule](https://algo.codefather.cn/en/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and LeetCode 1192 (Critical Connections in a Network) linked below.

## Curated LeetCode Practice

- [#1192 Critical Connections in a Network](https://leetcode.com/problems/critical-connections-in-a-network/) (Hard)
- [#1568 Minimum Number of Days to Disconnect Island](https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/) (Hard)
- [#1489 Find Critical and Pseudo-Critical Edges in MST](https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) (Hard)
- [#2360 Longest Cycle in a Graph](https://leetcode.com/problems/longest-cycle-in-a-graph/) (Hard)

## Frequently Asked Questions

**Q: Why does Tarjan's algorithm run in strict O(V + E) instead of re-traversing the graph?**

Tarjan runs a single DFS pass where each vertex is visited and pushed/popped at most once and each edge is inspected a constant number of times, doing O(1) timestamp updates per step for strict O(V + E) time.

**Q: For directed SCCs, should I choose Tarjan or Kosaraju in interviews and production?**

Both are O(V + E). Kosaraju is easier to recall under pressure if you dislike tracking low/onStack, while Tarjan avoids storing a transpose graph, runs in one cache-friendly pass, and directly yields reverse topological SCC order for 2-SAT and condensation DP.

**Q: How do you prevent parallel multi-edges from causing false bridges in undirected Tarjan?**

Assign a unique edgeId to each undirected edge and pass parentEdgeId instead of parentVertex during DFS. Parallel edges carry distinct IDs so they update low[u] properly and prevent false bridge reports.

**Q: What useful ordering property do Tarjan's emitted SCCs have?**

Because Tarjan pops an SCC on post-order exit, sink components with no outgoing edges finish first. Component IDs therefore come out in exact reverse topological order, saving a separate topological sort for 2-SAT and condensation DP.

**Q: How do you prevent stack overflow with recursive Tarjan on graphs of 100k+ depth?**

Convert DFS recursion to an explicit heap-allocated frame stack storing (vertex, parentEdgeId, nextNeighborIndex) so deep chains never exhaust the OS call stack.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

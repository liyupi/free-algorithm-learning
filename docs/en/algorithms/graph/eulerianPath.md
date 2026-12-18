# Eulerian Path (Hierholzer) (欧拉路径（一笔画）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

An Eulerian Path traverses every edge of a graph exactly once without repetition, and becomes an Eulerian Circuit when it returns to its starting vertex. Pairing degree-parity checks with Hierholzer's post-order stack algorithm constructs the full trail in O(E) time—or O(E log E) when lexicographically smallest order is required—avoiding exponential backtracking completely.

Its defining charm is instant mathematical decidability: undirected graphs need 0 or 2 odd-degree vertices, while directed graphs balance in-degree and out-degree across every node. Common traps include skipping edge-connectivity validation or attempting brute-force edge backtracking that times out on dense loops.

DNA genome assembly via De Bruijn graphs, municipal street-sweeping routes, laser-plotter path minimization, and LeetCode's Reconstruct Itinerary all rely on Eulerian trails. Anchor on one clear intuition first: a dead-end branch must belong at the very end of the journey, and Hierholzer places it there automatically by recording vertices only when they run out of outgoing edges, then reversing the trace.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(E log E)` | `O(V + E)` | `O(E log E)` |

![Eulerian Path (Hierholzer) Whiteboard Diagram](../../../../assets/whiteboard/eulerianPath-en.jpg)

## From the Seven Bridges of Königsberg to Flight Itineraries

Everyone has played the one-stroke drawing puzzle: trace every line segment of a shape without lifting your pen and without retracing any edge. In 1736, Leonhard Euler turned this exact question—the Seven Bridges of Königsberg—into the very first theorem of graph theory.

In modern coding interviews, the exact same puzzle appears as **LeetCode 332 (Reconstruct Itinerary)**: given a stack of one-way flight tickets starting from `JFK`, use every single ticket once and break ties lexicographically. A trail using **every edge exactly once** is an **Eulerian Path**; if it returns to where it began, it is an **Eulerian Circuit**.

## Instant Decidability via Degree Parity

Euler proved you never need trial-and-error to test whether an Eulerian trail exists. Every time you walk into an intermediate vertex along one edge, you must walk out along a different unused edge—consuming edges in pairs! Assuming all vertices with at least one edge belong to a single connected component, the exact rules are crystal clear:

![Undirected odd-degree vertex counts: 0 gives a circuit, 2 gives an open path, 4 (Königsberg) is impossible](../../../../assets/whiteboard/eulerianPath-degree-parity-en.jpg)

| Graph Type | Eulerian Circuit (Closed Loop) | Eulerian Path (Open Trail) | Starting Vertex |
| --- | --- | --- | --- |
| Undirected | All vertices have even degree (0 odd vertices) | Exactly 2 odd-degree vertices; all others even | Any non-isolated node (circuit) / either odd node (path) |
| Directed | `inDeg[v] === outDeg[v]` for every vertex | Exactly one `out - in === 1`, one `in - out === 1`, others equal | Any node with out-edge (circuit) / the `out - in === 1` node (path) |

In Königsberg, all 4 landmasses had odd bridge counts (`3, 3, 3, 5`). With 4 odd vertices instead of 0 or 2, no one-stroke walk can ever exist.

## Why Dead Ends Break Greedy DFS and How Hierholzer Fixes It

Suppose your tickets are `JFK → KUL`, `JFK → NRT`, and `NRT → JFK`. Alphabetically `KUL < NRT`, so naive greedy DFS flies to `KUL` first—and immediately hits a dead end with two tickets unused! Meanwhile, brute-force edge backtracking explodes to exponential $O(E!)$ time on cyclic graphs.

![Hierholzer records stuck dead-end KUL first, loops through NRT on unwind, and reverses so KUL finishes last](../../../../assets/whiteboard/eulerianPath-hierholzer-stack-en.jpg)

**Hierholzer's Algorithm solves dead ends in linear $O(E)$ time using a post-order stack.**

Walk forward greedily, **consuming (removing) each edge the instant you cross it**. Only when the current vertex runs completely out of remaining outgoing edges do you push it onto your result list `route`, then backtrack to explore any untouched side cycles. Because the true dead end `KUL` gets stuck first, it lands at index `0` of `route`. Backtracking to `JFK` then traverses the remaining loop `JFK → NRT → JFK`. Reversing `route` at the very end drops `KUL` cleanly into the final destination slot: `JFK → NRT → JFK → KUL`.

## Step-by-Step Trace of Iterative Hierholzer's Algorithm

Sort each adjacency list in **descending** order so `pop()` grabs the lexicographically smallest destination in $O(1)$: `JFK: [NRT, KUL]`, `NRT: [JFK]`, `KUL: []`.

| Step | Stack Top | Remaining Out-Edges | Action | Active `stack` | `route` |
| --- | --- | --- | --- | --- | --- |
| 1 | `JFK` | `[NRT, KUL]` | Pop smallest `KUL`, push to stack | `[JFK, KUL]` | `[]` |
| 2 | `KUL` | `[]` (stuck!) | Pop `KUL` into `route` | `[JFK]` | `[KUL]` |
| 3 | `JFK` | `[NRT]` | Pop `NRT`, push to stack | `[JFK, NRT]` | `[KUL]` |
| 4 | `NRT` | `[JFK]` | Pop `JFK`, push to stack | `[JFK, NRT, JFK]` | `[KUL]` |
| 5 | `JFK` | `[]` | Pop `JFK` into `route` | `[JFK, NRT]` | `[KUL, JFK]` |
| 6 | `NRT` | `[]` | Pop `NRT` into `route` | `[JFK]` | `[KUL, JFK, NRT]` |
| 7 | `JFK` | `[]` | Pop `JFK` into `route` | `[]` | `[KUL, JFK, NRT, JFK]` |
| Reverse | — | All edges used | Reverse `route` | `[]` | `[JFK, NRT, JFK, KUL]` |

## Complexity Comparison

| Algorithm | Time | Space | Practical Takeaway |
| --- | --- | --- | --- |
| Edge Backtracking DFS | $O(E!)$ | $O(E)$ | Times out on multi-cycle inputs |
| Fleury's Algorithm (Bridge Check) | $O(E^2)$ | $O(V + E)$ | Re-checks bridges every step; slow on large graphs |
| Hierholzer (Any Valid Order) | $O(V + E)$ | $O(V + E)$ | Optimal linear time; iterative stack prevents overflow |
| Hierholzer (Lexicographical Min) | $O(E \log E)$ | $O(V + E)$ | Sort descending + O(1) `pop()`; LC 332 gold standard |

## Where Eulerian Paths Power Real-World Engineering

**Genome assembly via De Bruijn graphs** breaks DNA reads into overlapping $k$-mer edges over $(k - 1)$-mer vertices; stitching the entire genome becomes a linear $O(E)$ Eulerian path instead of an intractable NP-hard overlap problem. **Street sweepers, snowplows, and utility inspection drones** minimize deadhead mileage by pairing odd intersections and tracing an Eulerian circuit (the Chinese Postman Problem). **Laser cutters and PCB plotters** chain continuous Eulerian segments to minimize pen-up air travel. **Passcode cracking sequences (De Bruijn sequences, LC 753)** generate the shortest string containing every $k$-digit code by walking an Eulerian circuit over $d^{k-1}$ prefix states.

## Eulerian Path vs. Hamiltonian Path and Topological Sort

Do not confuse **Eulerian Path** (visits every **edge** once—solvable in linear $O(E)$ time) with **Hamiltonian Path** (visits every **vertex** once—NP-Complete, typically tackled via [Bitmask DP](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for small $n$). Likewise, [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) requires an acyclic [DAG](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and orders vertices, whereas Eulerian graphs thrive on cycles and revisit vertices freely while consuming every edge once.

## Build a Degree + Connectivity Validator, Then Iterative Hierholzer

### 1. Undirected & Directed Eulerian Path/Circuit Validator

Never check degrees alone—two disconnected triangles have all even degrees yet admit no single Eulerian circuit! This validator verifies both degree parity and single-component edge connectivity.

#### 💻 Eulerian Path & Circuit Validator (Degree + Connectivity)

<details open>
<summary><b>Python</b></summary>

```python
def classify_undirected_euler(n: int, edges: list[tuple[int, int]]) -> str:
    if not edges:
        return "circuit"
    adj: list[list[int]] = [[] for _ in range(n)]
    deg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
        deg[u] += 1
        deg[v] += 1

    odd = sum(1 for d in deg if d % 2 != 0)
    if odd not in (0, 2):
        return "none"

    start = next(i for i, d in enumerate(deg) if d > 0)
    visited = [False] * n
    stack = [start]
    visited[start] = True
    while stack:
        u = stack.pop()
        for v in adj[u]:
            if not visited[v]:
                visited[v] = True
                stack.append(v)

    if any(deg[i] > 0 and not visited[i] for i in range(n)):
        return "none"
    return "circuit" if odd == 0 else "path"


def classify_directed_euler(n: int, edges: list[tuple[int, int]]) -> str:
    if not edges:
        return "circuit"
    in_deg = [0] * n
    out_deg = [0] * n
    weak_adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        out_deg[u] += 1
        in_deg[v] += 1
        weak_adj[u].append(v)
        weak_adj[v].append(u)

    starts = ends = 0
    for i in range(n):
        diff = out_deg[i] - in_deg[i]
        if diff == 1:
            starts += 1
        elif diff == -1:
            ends += 1
        elif diff != 0:
            return "none"
    if (starts, ends) not in ((0, 0), (1, 1)):
        return "none"

    start = next(i for i in range(n) if in_deg[i] + out_deg[i] > 0)
    visited = [False] * n
    stack = [start]
    visited[start] = True
    while stack:
        u = stack.pop()
        for v in weak_adj[u]:
            if not visited[v]:
                visited[v] = True
                stack.append(v)

    if any(in_deg[i] + out_deg[i] > 0 and not visited[i] for i in range(n)):
        return "none"
    return "circuit" if starts == 0 else "path"


if __name__ == "__main__":
    assert classify_undirected_euler(4, [(0,1),(0,1),(0,2),(0,2),(0,3),(1,3),(2,3)]) == "none"
    assert classify_undirected_euler(6, [(0,1),(1,2),(2,0),(3,4),(4,5),(5,3)]) == "none"
    assert classify_undirected_euler(4, [(0,1),(1,2),(2,0)]) == "circuit"
    assert classify_directed_euler(4, [(0,1),(1,2),(2,0),(0,3)]) == "path"
    print("✅ Eulerian degree & connectivity validator passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function classifyUndirectedEuler(n, edges) {
  if (edges.length === 0) return "circuit";
  const adj = Array.from({ length: n }, () => []);
  const deg = new Array(n).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
    deg[u]++;
    deg[v]++;
  }

  // 1. 统计奇数度顶点个数
  let odd = 0;
  let start = -1;
  for (let i = 0; i < n; i++) {
    if (deg[i] > 0 && start === -1) start = i;
    if (deg[i] % 2 !== 0) odd++;
  }
  if (odd !== 0 && odd !== 2) return "none";

  // 2. 校验所有非孤立顶点处于同一个连通分量
  const visited = new Array(n).fill(false);
  const stack = [start];
  visited[start] = true;
  while (stack.length > 0) {
    const u = stack.pop();
    for (const v of adj[u]) {
      if (!visited[v]) {
        visited[v] = true;
        stack.push(v);
      }
    }
  }
  for (let i = 0; i < n; i++) {
    if (deg[i] > 0 && !visited[i]) return "none";
  }
  return odd === 0 ? "circuit" : "path";
}

function classifyDirectedEuler(n, edges) {
  if (edges.length === 0) return "circuit";
  const inDeg = new Array(n).fill(0);
  const outDeg = new Array(n).fill(0);
  const weakAdj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    outDeg[u]++;
    inDeg[v]++;
    weakAdj[u].push(v);
    weakAdj[v].push(u);
  }

  let startNodes = 0;
  let endNodes = 0;
  let anyActive = -1;
  for (let i = 0; i < n; i++) {
    if (inDeg[i] + outDeg[i] > 0 && anyActive === -1) anyActive = i;
    const diff = outDeg[i] - inDeg[i];
    if (diff === 1) startNodes++;
    else if (diff === -1) endNodes++;
    else if (diff !== 0) return "none";
  }
  if (!((startNodes === 0 && endNodes === 0) || (startNodes === 1 && endNodes === 1))) {
    return "none";
  }

  // 弱连通性检查：所有有边顶点必须连通
  const visited = new Array(n).fill(false);
  const stack = [anyActive];
  visited[anyActive] = true;
  while (stack.length > 0) {
    const u = stack.pop();
    for (const v of weakAdj[u]) {
      if (!visited[v]) {
        visited[v] = true;
        stack.push(v);
      }
    }
  }
  for (let i = 0; i < n; i++) {
    if (inDeg[i] + outDeg[i] > 0 && !visited[i]) return "none";
  }
  return startNodes === 0 ? "circuit" : "path";
}

// 哥尼斯堡七桥（4 陆地 7 桥：4 个奇度点）-> none
const konigsberg = classifyUndirectedEuler(4, [[0,1],[0,1],[0,2],[0,2],[0,3],[1,3],[2,3]]);
// 两个断开的三角形（全偶度但不连通！）-> none
const twoTriangles = classifyUndirectedEuler(6, [[0,1],[1,2],[2,0],[3,4],[4,5],[5,3]]);
// 带孤立点 3 的合法无向回路 (0-1-2-0) -> circuit
const validLoop = classifyUndirectedEuler(4, [[0,1],[1,2],[2,0]]);
// 合法有向欧拉路径 0->1->2->0->3 -> path
const dirPath = classifyDirectedEuler(4, [[0,1],[1,2],[2,0],[0,3]]);

console.log("七桥:", konigsberg, "双断三角:", twoTriangles, "含孤立点回路:", validLoop, "有向路径:", dirPath);

const ok =
  konigsberg === "none" &&
  twoTriangles === "none" &&
  validLoop === "circuit" &&
  dirPath === "path";
console.log(ok ? "✅ 欧拉路径度数与连通性校验自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type EulerKind = "circuit" | "path" | "none";

export function classifyUndirectedEuler(
  n: number,
  edges: [number, number][]
): EulerKind {
  if (edges.length === 0) return "circuit";
  const adj: number[][] = Array.from({ length: n }, () => []);
  const deg = new Int32Array(n);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
    deg[u]++;
    deg[v]++;
  }

  let odd = 0;
  let start = -1;
  for (let i = 0; i < n; i++) {
    if (deg[i] > 0 && start === -1) start = i;
    if (deg[i] % 2 !== 0) odd++;
  }
  if (odd !== 0 && odd !== 2) return "none";

  const visited = new Uint8Array(n);
  const stack: number[] = [start];
  visited[start] = 1;
  while (stack.length > 0) {
    const u = stack.pop()!;
    for (const v of adj[u]) {
      if (!visited[v]) {
        visited[v] = 1;
        stack.push(v);
      }
    }
  }
  for (let i = 0; i < n; i++) {
    if (deg[i] > 0 && !visited[i]) return "none";
  }
  return odd === 0 ? "circuit" : "path";
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class EulerValidator {
    public String classifyUndirected(int n, int[][] edges) {
        if (edges.length == 0) return "circuit";
        List<Integer>[] adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        int[] deg = new int[n];
        for (int[] e : edges) {
            adj[e[0]].add(e[1]);
            adj[e[1]].add(e[0]);
            deg[e[0]]++;
            deg[e[1]]++;
        }
        int odd = 0, start = -1;
        for (int i = 0; i < n; i++) {
            if (deg[i] > 0 && start == -1) start = i;
            if ((deg[i] & 1) == 1) odd++;
        }
        if (odd != 0 && odd != 2) return "none";

        boolean[] vis = new boolean[n];
        Deque<Integer> st = new ArrayDeque<>();
        st.push(start);
        vis[start] = true;
        while (!st.isEmpty()) {
            int u = st.pop();
            for (int v : adj[u]) {
                if (!vis[v]) {
                    vis[v] = true;
                    st.push(v);
                }
            }
        }
        for (int i = 0; i < n; i++) {
            if (deg[i] > 0 && !vis[i]) return "none";
        }
        return odd == 0 ? "circuit" : "path";
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <utility>
#include <vector>

std::string classifyUndirectedEuler(
    int n, const std::vector<std::pair<int, int>>& edges
) {
    if (edges.empty()) return "circuit";
    std::vector<std::vector<int>> adj(n);
    std::vector<int> deg(n, 0);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u);
        deg[u]++;
        deg[v]++;
    }
    int odd = 0, start = -1;
    for (int i = 0; i < n; i++) {
        if (deg[i] > 0 && start == -1) start = i;
        if (deg[i] & 1) odd++;
    }
    if (odd != 0 && odd != 2) return "none";

    std::vector<bool> vis(n, false);
    std::vector<int> st = {start};
    vis[start] = true;
    while (!st.empty()) {
        int u = st.back();
        st.pop_back();
        for (int v : adj[u]) {
            if (!vis[v]) {
                vis[v] = true;
                st.push_back(v);
            }
        }
    }
    for (int i = 0; i < n; i++) {
        if (deg[i] > 0 && !vis[i]) return "none";
    }
    return odd == 0 ? "circuit" : "path";
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func ClassifyUndirectedEuler(n int, edges [][2]int) string {
	if len(edges) == 0 {
		return "circuit"
	}
	adj := make([][]int, n)
	deg := make([]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
		deg[e[0]]++
		deg[e[1]]++
	}
	odd, start := 0, -1
	for i := 0; i < n; i++ {
		if deg[i] > 0 && start == -1 {
			start = i
		}
		if deg[i]%2 != 0 {
			odd++
		}
	}
	if odd != 0 && odd != 2 {
		return "none"
	}

	vis := make([]bool, n)
	stack := []int{start}
	vis[start] = true
	for len(stack) > 0 {
		u := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		for _, v := range adj[u] {
			if !vis[v] {
				vis[v] = true
				stack = append(stack, v)
			}
		}
	}
	for i := 0; i < n; i++ {
		if deg[i] > 0 && !vis[i] {
			return "none"
		}
	}
	if odd == 0 {
		return "circuit"
	}
	return "path"
}
```

</details>


### 2. Stack-Safe Iterative Hierholzer Solver (LC 332 & General Digraphs)

Sorting destinations in reverse lets `.pop()` consume the smallest outgoing edge in $O(1)$, avoiding both recursion stack limits and $O(E^2)$ array shifting.

#### 💻 Iterative Hierholzer's Algorithm (LC 332 & General Digraph)

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict


def find_itinerary(tickets: list[tuple[str, str]], start: str = "JFK") -> list[str]:
    adj: dict[str, list[str]] = defaultdict(list)
    for src, dst in tickets:
        adj[src].append(dst)
    for dsts in adj.values():
        dsts.sort(reverse=True)

    stack = [start]
    route: list[str] = []
    while stack:
        curr = stack[-1]
        if adj[curr]:
            stack.append(adj[curr].pop())
        else:
            route.append(stack.pop())
    route.reverse()
    return route


if __name__ == "__main__":
    r1 = find_itinerary([("JFK", "KUL"), ("JFK", "NRT"), ("NRT", "JFK")])
    r2 = find_itinerary(
        [("JFK", "SFO"), ("JFK", "ATL"), ("SFO", "ATL"), ("ATL", "JFK"), ("ATL", "SFO")]
    )
    assert r1 == ["JFK", "NRT", "JFK", "KUL"]
    assert r2 == ["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"]
    print("✅ Iterative Hierholzer algorithm passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findItinerary(tickets, start = "JFK") {
  const adj = new Map();
  for (const [from, to] of tickets) {
    if (!adj.has(from)) adj.set(from, []);
    adj.get(from).push(to);
  }
  // 降序排列出边，使 pop() 在 O(1) 内弹出字典序最小的目的地
  for (const list of adj.values()) {
    list.sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
  }

  const stack = [start];
  const route = [];
  while (stack.length > 0) {
    const curr = stack[stack.length - 1];
    const outs = adj.get(curr);
    if (outs && outs.length > 0) {
      stack.push(outs.pop());
    } else {
      // 无出边可走，按后序记录当前节点
      route.push(stack.pop());
    }
  }
  return route.reverse();
}

function findDirectedEulerPath(edges) {
  const adj = new Map();
  const inDeg = new Map();
  const outDeg = new Map();
  for (const [u, v] of edges) {
    if (!adj.has(u)) adj.set(u, []);
    adj.get(u).push(v);
    outDeg.set(u, (outDeg.get(u) || 0) + 1);
    inDeg.set(v, (inDeg.get(v) || 0) + 1);
  }
  // 优先选出度比入度多 1 的起点；若是回路则任选有出边的起点
  let start = edges[0][0];
  for (const [node, out] of outDeg.entries()) {
    if (out - (inDeg.get(node) || 0) === 1) {
      start = node;
      break;
    }
  }

  const stack = [start];
  const nodes = [];
  while (stack.length > 0) {
    const curr = stack[stack.length - 1];
    const outs = adj.get(curr);
    if (outs && outs.length > 0) {
      stack.push(outs.pop());
    } else {
      nodes.push(stack.pop());
    }
  }
  return nodes.reverse();
}

// 案例 1：经典死胡同陷阱 JFK->KUL + 环路 JFK->NRT->JFK
const r1 = findItinerary([["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]]);
// 案例 2：多分支字典序最优行程
const r2 = findItinerary([["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]);
// 案例 3：通用整数有向欧拉路径（类似 LC 2097）
const r3 = findDirectedEulerPath([[5, 1], [4, 5], [11, 9], [9, 4]]);

console.log("死胡同机票行程:", JSON.stringify(r1));
console.log("字典序最优行程:", JSON.stringify(r2));
console.log("有向整数欧拉路径:", JSON.stringify(r3));

const ok =
  JSON.stringify(r1) === JSON.stringify(["JFK", "NRT", "JFK", "KUL"]) &&
  JSON.stringify(r2) === JSON.stringify(["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"]) &&
  JSON.stringify(r3) === JSON.stringify([11, 9, 4, 5, 1]);
console.log(ok ? "✅ 迭代版 Hierholzer 欧拉路径自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function findItinerary(
  tickets: [string, string][],
  start = "JFK"
): string[] {
  const adj = new Map<string, string[]>();
  for (const [from, to] of tickets) {
    const list = adj.get(from) ?? [];
    list.push(to);
    adj.set(from, list);
  }
  for (const list of adj.values()) {
    list.sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
  }

  const stack: string[] = [start];
  const route: string[] = [];
  while (stack.length > 0) {
    const curr = stack[stack.length - 1];
    const outs = adj.get(curr);
    if (outs && outs.length > 0) {
      stack.push(outs.pop()!);
    } else {
      route.push(stack.pop()!);
    }
  }
  return route.reverse();
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class HierholzerItinerary {
    public List<String> findItinerary(List<List<String>> tickets) {
        Map<String, PriorityQueue<String>> adj = new HashMap<>();
        for (List<String> t : tickets) {
            adj.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).offer(t.get(1));
        }

        Deque<String> stack = new ArrayDeque<>();
        LinkedList<String> route = new LinkedList<>();
        stack.push("JFK");

        while (!stack.isEmpty()) {
            String curr = stack.peek();
            PriorityQueue<String> outs = adj.get(curr);
            if (outs != null && !outs.isEmpty()) {
                stack.push(outs.poll());
            } else {
                route.addFirst(stack.pop());
            }
        }
        return route;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

std::vector<std::string> findItinerary(
    const std::vector<std::pair<std::string, std::string>>& tickets
) {
    std::unordered_map<std::string, std::vector<std::string>> adj;
    for (const auto& [src, dst] : tickets) adj[src].push_back(dst);
    for (auto& [_, dsts] : adj) {
        std::sort(dsts.begin(), dsts.end(), std::greater<std::string>());
    }

    std::vector<std::string> st = {"JFK"};
    std::vector<std::string> route;
    while (!st.empty()) {
        auto& outs = adj[st.back()];
        if (!outs.empty()) {
            std::string nxt = outs.back();
            outs.pop_back();
            st.push_back(std::move(nxt));
        } else {
            route.push_back(std::move(st.back()));
            st.pop_back();
        }
    }
    std::reverse(route.begin(), route.end());
    return route;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "sort"

func FindItinerary(tickets [][2]string, start string) []string {
	adj := make(map[string][]string)
	for _, t := range tickets {
		adj[t[0]] = append(adj[t[0]], t[1])
	}
	for k := range adj {
		sort.Slice(adj[k], func(i, j int) bool { return adj[k][i] > adj[k][j] })
	}

	stack := []string{start}
	var route []string
	for len(stack) > 0 {
		curr := stack[len(stack)-1]
		outs := adj[curr]
		if len(outs) > 0 {
			nxt := outs[len(outs)-1]
			adj[curr] = outs[:len(outs)-1]
			stack = append(stack, nxt)
		} else {
			route = append(route, curr)
			stack = stack[:len(stack)-1]
		}
	}
	for l, r := 0, len(route)-1; l < r; l, r = l+1, r-1 {
		route[l], route[r] = route[r], route[l]
	}
	return route
}
```

</details>


## Variants and Next Steps

For **undirected Hierholzer**, assign every edge an ID and track a `usedEdge[]` array with per-vertex cursor indices so crossing `(u, v)` invalidates `(v, u)` in $O(1)$. Explore **De Bruijn sequences** (LC 753) and the **Chinese Postman Problem** for real-world extensions.

1. Reinforce directed-graph fundamentals in [Directed Graphs](https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [DFS](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Contrast edge-based Eulerian trails against vertex-based Hamiltonian paths in [Bitmask DP](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Review in/out-degree modeling with [Course Schedule](https://algo.codefather.cn/en/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then solve LC 332 (Reconstruct Itinerary) and LC 2097 (Valid Arrangement of Pairs) below.

## Curated LeetCode Practice

- [#332 Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/) (Hard)
- [#753 Cracking the Safe](https://leetcode.com/problems/cracking-the-safe/) (Hard)
- [#2097 Valid Arrangement of Pairs](https://leetcode.com/problems/valid-arrangement-of-pairs/) (Hard)

## Frequently Asked Questions

**Q: Do isolated vertices with degree 0 prevent a graph from having an Eulerian path?**

No! Eulerian trails only require covering every edge, not visiting degree-0 isolated vertices. Only vertices with at least one incident edge need to lie in a single connected component.

**Q: Why does edge-backtracking DFS time out on LC 332 while Hierholzer runs in milliseconds?**

Backtracking repeatedly retries permutations of cycles whenever a dead end occurs, blowing up exponentially. Hierholzer deletes each edge once in O(E) and automatically positions the dead-end branch at the tail via post-order recording.

**Q: What is the fundamental difference between an Eulerian Path and a Hamiltonian Path?**

An Eulerian Path traverses every edge once (revisiting vertices freely) and runs in O(E) time; a Hamiltonian Path visits every vertex once and is NP-Complete.

**Q: How do you pick the right starting vertex for Hierholzer's algorithm on a directed graph?**

Compute outDeg and inDeg per vertex. If a node has outDeg - inDeg === 1, start there (open Eulerian path); if all vertices have outDeg === inDeg (Eulerian circuit), start at any vertex with outDeg > 0.

**Q: Does Hierholzer's algorithm still work with duplicate multi-edges or self-loops?**

Yes! Keep duplicate tickets as separate list entries and pop one per crossing. For undirected multi-graphs, mark edges by unique edgeId in a usedEdge[] array rather than hashing vertex pairs.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

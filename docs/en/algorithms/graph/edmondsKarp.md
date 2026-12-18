# Edmonds-Karp Max Flow (Edmonds-Karp 最大流)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The Edmonds-Karp algorithm is the canonical strongly polynomial realization of the Ford-Fulkerson max-flow framework. Its single decisive change replaces arbitrary DFS with Breadth-First Search (BFS), guaranteeing every augmentation follows a shortest augmenting path with the fewest edges.

That concise queue upgrade completely eliminates DFS's pseudo-polynomial O(E · |f*|) oscillation trap on extreme capacities, bounding worst-case runtime tightly at O(V E²) regardless of whether edge capacities are 10 or 10^9. Its main limitation is running a fresh BFS per single path, which Dinic's level-graph algorithm later speeds up to O(V² E).

Cross-region data-center bandwidth planning, capacitated many-to-many interviewer/pod assignment, multi-source cluster replication, and supply-chain feasibility checks all build on Edmonds-Karp. Anchor on one clear intuition: BFS keeps shortest residual distances monotonically non-decreasing, so each edge can act as the bottleneck at most V/2 times, capping total augmentations at O(V E).

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(VE²)` | `O(V + E)` | `O(VE²)` |

![Edmonds-Karp Max Flow Whiteboard Diagram](../../../../assets/whiteboard/edmondsKarp-en.jpg)

## How Swapping DFS for BFS Crushes the Million-Pass Trap

In [Ford-Fulkerson Max Flow](https://algo.codefather.cn/en/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), we saw how an unlucky DFS on a 4-node diamond (outer pipes `1,000,000`, middle diagonal `A → B` capacity `1`) can bounce back and forth across the narrow pipe for **2,000,000 iterations**.

![On the 1,000,000 vs 1 diamond, DFS oscillates 2M times on the 3-hop detour while BFS finishes in 2 two-hop passes](../../../../assets/whiteboard/edmondsKarp-bfs-vs-dfs-trap-en.jpg)

In 1972, Jack Edmonds and Richard Karp introduced a remarkably clean fix: **replace arbitrary DFS with [Breadth-First Search (BFS)](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) so every augmentation strictly chooses a shortest augmenting path with the fewest edges.**

Watch what happens on that exact `1,000,000` vs `1` diamond. BFS expands hop-by-hop from `S`, discovering both 2-hop highways `S → A → T` and `S → B → T` before ever touching the 3-hop trap `S → A → B → T`. Pass 1 pushes `1,000,000`, Pass 2 pushes `1,000,000`, and Pass 3 terminates—**2 passes instead of 2,000,000!**

## Why Complexity Locks Tightly at $O(V E^2)$

Two crisp invariants explain why runtime becomes completely independent of edge capacity magnitudes:

1. **Shortest hop distances never decrease**: Augmenting along a BFS shortest path can only add reverse edges pointing *backward* along shortest layers, so `dist(S, v)` in the residual graph never shrinks for any vertex `v`.
2. **Each edge acts as a bottleneck at most $V / 2$ times**: Whenever an edge `(u, v)` saturates and vanishes from the residual graph, it lay on a shortest path with $\text{dist}(S, v) = \text{dist}(S, u) + 1$. Before `(u, v)` can ever reappear, some later shortest path must traverse its reverse `(v, u)`, requiring $\text{dist}'(S, u) = \text{dist}'(S, v) + 1$. Since distances never decrease, `dist(S, u)` must strictly jump by at least **+2 hops** between disappearances!

Because simple path length stays strictly below $V$, each of the $E$ edges becomes critical at most $V / 2$ times, capping total augmentations at $O(V E)$. Multiplying by $O(E)$ per BFS yields a rock-solid, strongly polynomial **$O(V E^2)$** worst-case bound—even for capacities of $10^9$ or irrational real numbers.

**Choosing fewest-hop augmenting paths decouples max-flow runtime from flow magnitudes completely.**

## Step-by-Step Trace on a 6-Node CDN Topology

Trace a 6-node directed routing network from origin `0` to edge sink `5` with edges: `0→1 (12)`, `0→2 (10)`, `1→3 (8)`, `1→2 (4)`, `2→4 (9)`, `3→2 (3)`, `3→5 (10)`, `4→3 (5)`, and `4→5 (7)`.

| BFS Pass | Shortest Augmenting Path | Hops | Bottleneck | Saturated Critical Edges & Residuals | Total Flow |
| --- | --- | --- | --- | --- | --- |
| Pass 1 | `0 → 1 → 3 → 5` | 3 | `min(12, 8, 10) = 8` | `1→3 = 0`; `0→1` left `4`, `3→5` left `2` | `8` |
| Pass 2 | `0 → 2 → 4 → 5` | 3 | `min(10, 9, 7) = 7` | `4→5 = 0`; `0→2` left `3`, `2→4` left `2` | `15` |
| Pass 3 | `0 → 2 → 4 → 3 → 5` | 4 | `min(3, 2, 5, 2) = 2` | `2→4 = 0` & `3→5 = 0`; `0→2` left `1` | `17` |
| Pass 4 | Reachable from `0`: `{0, 1, 2}` | Sink unreachable | `0` (Done) | Min-cut `1→3 (8) + 2→4 (9) = 17` | `17` |

Notice path length grows monotonically (`3 → 3 → 4`), and the final cut across `{0, 1, 2} → {3, 4, 5}` sums to `8 + 9 = 17`, matching max flow exactly.

## Evolving Further From Edmonds-Karp to Dinic's Algorithm

Edmonds-Karp discards an entire BFS tree after pushing just one augmenting path. **Dinic's Algorithm** keeps that BFS level graph (`level[v]`) and launches multiple DFS runs (with a current-arc pointer `ptr[u]` skipping exhausted edges) to push an entire **blocking flow** across all shortest paths of that length at once. That single upgrade drops general worst-case time from $O(V E^2)$ to **$O(V^2 E)$**, and down to **$O(E \sqrt{V})$** on unit-capacity bipartite networks!

![Wiring super-source quota edges and super-sink solves capacitated many-to-many assignment via Dinic's level graph](../../../../assets/whiteboard/edmondsKarp-dinic-level-matching-en.jpg)

| Algorithm | Search Strategy | General Worst-Case | Unit Bipartite Time | Sweet Spot |
| --- | --- | --- | --- | --- |
| Ford-Fulkerson (DFS) | Arbitrary residual DFS | $O(E \cdot |f^*|)$ | $O(V \cdot E)$ | Teaching residual & reverse edges |
| Edmonds-Karp (BFS) | 1 shortest path per BFS | $O(V E^2)$ | $O(V E^2)$ | Clean, safe interview template |
| Dinic's Algorithm | BFS level graph + blocking flow | $O(V^2 E)$ | $O(E \sqrt{V})$ | Production & contest workhorse |

## Where Edmonds-Karp Powers Real-World Engineering

**Cross-region cloud & CDN bandwidth scheduling** spans links from 10 Mbps to 100 Gbps; Edmonds-Karp's strongly polynomial guarantee never stumbles on huge capacity ratios. **Capacitated many-to-many assignment**—such as pairing interviewers with quota `k_i` against candidates or pods against GPU hosts—maps straight onto source/sink edge capacities where basic 1-to-1 Hungarian matching cannot reach. **Multi-source cluster replication** attaches virtual super-nodes to bound aggregate cross-region throughput, and **supply-chain feasibility solvers** verify whether factory supplies meet store demands under transit limits.

## Edmonds-Karp vs. Ford-Fulkerson and Hungarian Matching

Edmonds-Karp shares the exact residual graph with [Ford-Fulkerson](https://algo.codefather.cn/en/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) while adding polynomial immunity via BFS. Compared with Hungarian matching in [Bipartite Graph & Matching](https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), Hungarian is more compact for pure 1-to-1 matching, whereas Edmonds-Karp/Dinic seamlessly handles arbitrary capacity quotas and Min-Cut extraction. Review [BFS vs. DFS](https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for the core traversal trade-offs.

## Build BFS Edmonds-Karp, Then Dinic Level-Graph Capacitated Matching

### 1. Early-Exit BFS Edmonds-Karp ($O(V E^2)$)

Using an index pointer `head` avoids $O(V)$ array shifts, and exiting BFS the moment `e.to === sink` cuts unnecessary level work. Both the 6-node CDN network (`17`) and the `1,000,000` vs `1` diamond trap (`2` BFS passes!) are verified live.

#### 💻 Edmonds-Karp Shortest Augmenting Path Max Flow (BFS)

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


class EdmondsKarp:
    def __init__(self, n: int) -> None:
        self.n = n
        self.adj: list[list[list[int]]] = [[] for _ in range(n)]

    def add_edge(self, u: int, v: int, cap: int) -> None:
        self.adj[u].append([v, cap, len(self.adj[v])])
        self.adj[v].append([u, 0, len(self.adj[u]) - 1])

    def max_flow(self, source: int, sink: int) -> tuple[int, int]:
        total = 0
        passes = 0
        while True:
            parent_node = [-1] * self.n
            parent_edge = [-1] * self.n
            parent_node[source] = source
            q = deque([source])

            while q and parent_node[sink] == -1:
                u = q.popleft()
                for idx, (to, cap, _) in enumerate(self.adj[u]):
                    if cap > 0 and parent_node[to] == -1:
                        parent_node[to] = u
                        parent_edge[to] = idx
                        if to == sink:
                            break
                        q.append(to)

            if parent_node[sink] == -1:
                break
            passes += 1

            push = 10**18
            v = sink
            while v != source:
                u = parent_node[v]
                push = min(push, self.adj[u][parent_edge[v]][1])
                v = u

            v = sink
            while v != source:
                u = parent_node[v]
                e = self.adj[u][parent_edge[v]]
                e[1] -= push
                self.adj[v][e[2]][1] += push
                v = u

            total += push
        return total, passes


if __name__ == "__main__":
    cdn = EdmondsKarp(6)
    for u, v, c in [
        (0, 1, 12), (0, 2, 10), (1, 3, 8), (1, 2, 4),
        (2, 4, 9), (3, 2, 3), (3, 5, 10), (4, 3, 5), (4, 5, 7),
    ]:
        cdn.add_edge(u, v, c)
    f1, p1 = cdn.max_flow(0, 5)
    assert f1 == 17 and p1 == 3

    trap = EdmondsKarp(4)
    for u, v, c in [(0,1,1000000),(1,2,1),(2,3,1000000),(0,2,1000000),(1,3,1000000)]:
        trap.add_edge(u, v, c)
    f2, p2 = trap.max_flow(0, 3)
    assert f2 == 2000000 and p2 == 2
    print("✅ Edmonds-Karp BFS max flow passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class EdmondsKarp {
  constructor(n) {
    this.n = n;
    this.adj = Array.from({ length: n }, () => []);
  }

  addEdge(u, v, cap) {
    const fwd = { to: v, cap, rev: this.adj[v].length };
    const rev = { to: u, cap: 0, rev: this.adj[u].length };
    this.adj[u].push(fwd);
    this.adj[v].push(rev);
  }

  maxFlow(source, sink) {
    let totalFlow = 0;
    let bfsPasses = 0;
    const parentNode = new Int32Array(this.n);
    const parentEdge = new Int32Array(this.n);

    while (true) {
      parentNode.fill(-1);
      parentNode[source] = source;
      const queue = [source];
      let head = 0;

      // 1. BFS 寻找跳数最少的残量增广路，碰到汇点立刻早退
      while (head < queue.length && parentNode[sink] === -1) {
        const u = queue[head++];
        const edges = this.adj[u];
        for (let i = 0; i < edges.length; i++) {
          const e = edges[i];
          if (e.cap > 0 && parentNode[e.to] === -1) {
            parentNode[e.to] = u;
            parentEdge[e.to] = i;
            if (e.to === sink) break;
            queue.push(e.to);
          }
        }
      }

      if (parentNode[sink] === -1) break;
      bfsPasses++;

      // 2. 从汇点回溯计算路径瓶颈流量
      let push = Infinity;
      for (let v = sink; v !== source; v = parentNode[v]) {
        const u = parentNode[v];
        push = Math.min(push, this.adj[u][parentEdge[v]].cap);
      }

      // 3. 同步扣减正向边残量、增加反向边反悔额度
      for (let v = sink; v !== source; v = parentNode[v]) {
        const u = parentNode[v];
        const e = this.adj[u][parentEdge[v]];
        e.cap -= push;
        this.adj[v][e.rev].cap += push;
      }
      totalFlow += push;
    }

    return { totalFlow, bfsPasses };
  }
}

// 案例 1：6 节点跨地域 CDN 路由拓扑（手算结果应为 17，共 3 趟 BFS）
const cdn = new EdmondsKarp(6);
const cdnEdges = [
  [0, 1, 12], [0, 2, 10], [1, 3, 8], [1, 2, 4],
  [2, 4, 9], [3, 2, 3], [3, 5, 10], [4, 3, 5], [4, 5, 7],
];
for (const [u, v, c] of cdnEdges) cdn.addEdge(u, v, c);
const r1 = cdn.maxFlow(0, 5);

// 案例 2：抗 DFS 百万次陷阱（BFS 严格 2 趟结束）
const trap = new EdmondsKarp(4);
trap.addEdge(0, 1, 1000000);
trap.addEdge(1, 2, 1);
trap.addEdge(2, 3, 1000000);
trap.addEdge(0, 2, 1000000);
trap.addEdge(1, 3, 1000000);
const r2 = trap.maxFlow(0, 3);

console.log("6 节点 CDN 最大流:", r1.totalFlow, "BFS 轮次:", r1.bfsPasses);
console.log("百万陷阱最大流:", r2.totalFlow, "BFS 轮次:", r2.bfsPasses);

const ok =
  r1.totalFlow === 17 &&
  r1.bfsPasses === 3 &&
  r2.totalFlow === 2000000 &&
  r2.bfsPasses === 2;
console.log(ok ? "✅ Edmonds-Karp BFS 最大流自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface EkEdge {
  to: number;
  cap: number;
  rev: number;
}

export class EdmondsKarp {
  private adj: EkEdge[][];

  constructor(private readonly n: number) {
    this.adj = Array.from({ length: n }, () => []);
  }

  addEdge(u: number, v: number, cap: number): void {
    this.adj[u].push({ to: v, cap, rev: this.adj[v].length });
    this.adj[v].push({ to: u, cap: 0, rev: this.adj[u].length - 1 });
  }

  maxFlow(source: number, sink: number): number {
    let total = 0;
    const parentNode = new Int32Array(this.n);
    const parentEdge = new Int32Array(this.n);

    while (true) {
      parentNode.fill(-1);
      parentNode[source] = source;
      const queue: number[] = [source];
      let head = 0;

      while (head < queue.length && parentNode[sink] === -1) {
        const u = queue[head++];
        const edges = this.adj[u];
        for (let i = 0; i < edges.length; i++) {
          const e = edges[i];
          if (e.cap > 0 && parentNode[e.to] === -1) {
            parentNode[e.to] = u;
            parentEdge[e.to] = i;
            if (e.to === sink) break;
            queue.push(e.to);
          }
        }
      }

      if (parentNode[sink] === -1) break;
      let push = Number.MAX_SAFE_INTEGER;
      for (let v = sink; v !== source; v = parentNode[v]) {
        const u = parentNode[v];
        push = Math.min(push, this.adj[u][parentEdge[v]].cap);
      }
      for (let v = sink; v !== source; v = parentNode[v]) {
        const u = parentNode[v];
        const e = this.adj[u][parentEdge[v]];
        e.cap -= push;
        this.adj[v][e.rev].cap += push;
      }
      total += push;
    }
    return total;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class EdmondsKarp {
    static class Edge {
        int to, cap, rev;
        Edge(int to, int cap, int rev) { this.to = to; this.cap = cap; this.rev = rev; }
    }

    private final List<Edge>[] adj;

    @SuppressWarnings("unchecked")
    public EdmondsKarp(int n) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
    }

    public void addEdge(int u, int v, int cap) {
        adj[u].add(new Edge(v, cap, adj[v].size()));
        adj[v].add(new Edge(u, 0, adj[u].size() - 1));
    }

    public long maxFlow(int source, int sink) {
        int n = adj.length;
        long total = 0;
        int[] parentNode = new int[n];
        int[] parentEdge = new int[n];

        while (true) {
            Arrays.fill(parentNode, -1);
            parentNode[source] = source;
            ArrayDeque<Integer> q = new ArrayDeque<>();
            q.offer(source);

            while (!q.isEmpty() && parentNode[sink] == -1) {
                int u = q.poll();
                for (int i = 0; i < adj[u].size(); i++) {
                    Edge e = adj[u].get(i);
                    if (e.cap > 0 && parentNode[e.to] == -1) {
                        parentNode[e.to] = u;
                        parentEdge[e.to] = i;
                        if (e.to == sink) break;
                        q.offer(e.to);
                    }
                }
            }
            if (parentNode[sink] == -1) break;

            int push = Integer.MAX_VALUE;
            for (int v = sink; v != source; v = parentNode[v]) {
                push = Math.min(push, adj[parentNode[v]].get(parentEdge[v]).cap);
            }
            for (int v = sink; v != source; v = parentNode[v]) {
                Edge e = adj[parentNode[v]].get(parentEdge[v]);
                e.cap -= push;
                adj[v].get(e.rev).cap += push;
            }
            total += push;
        }
        return total;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <climits>
#include <queue>
#include <vector>

struct EdmondsKarp {
    struct Edge { int to, cap, rev; };
    std::vector<std::vector<Edge>> adj;

    explicit EdmondsKarp(int n) : adj(n) {}

    void addEdge(int u, int v, int cap) {
        adj[u].push_back({v, cap, (int)adj[v].size()});
        adj[v].push_back({u, 0, (int)adj[u].size() - 1});
    }

    long long maxFlow(int source, int sink) {
        int n = (int)adj.size();
        long long total = 0;
        std::vector<int> parentNode(n), parentEdge(n);

        while (true) {
            std::fill(parentNode.begin(), parentNode.end(), -1);
            parentNode[source] = source;
            std::queue<int> q;
            q.push(source);

            while (!q.empty() && parentNode[sink] == -1) {
                int u = q.front();
                q.pop();
                for (int i = 0; i < (int)adj[u].size(); i++) {
                    const Edge& e = adj[u][i];
                    if (e.cap > 0 && parentNode[e.to] == -1) {
                        parentNode[e.to] = u;
                        parentEdge[e.to] = i;
                        if (e.to == sink) break;
                        q.push(e.to);
                    }
                }
            }
            if (parentNode[sink] == -1) break;

            int push = INT_MAX;
            for (int v = sink; v != source; v = parentNode[v]) {
                push = std::min(push, adj[parentNode[v]][parentEdge[v]].cap);
            }
            for (int v = sink; v != source; v = parentNode[v]) {
                Edge& e = adj[parentNode[v]][parentEdge[v]];
                e.cap -= push;
                adj[v][e.rev].cap += push;
            }
            total += push;
        }
        return total;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type ekEdge struct{ to, cap, rev int }

type EdmondsKarp struct {
	adj [][]ekEdge
}

func NewEdmondsKarp(n int) *EdmondsKarp {
	return &EdmondsKarp{adj: make([][]ekEdge, n)}
}

func (ek *EdmondsKarp) AddEdge(u, v, cap int) {
	ek.adj[u] = append(ek.adj[u], ekEdge{v, cap, len(ek.adj[v])})
	ek.adj[v] = append(ek.adj[v], ekEdge{u, 0, len(ek.adj[u]) - 1})
}

func (ek *EdmondsKarp) MaxFlow(source, sink int) int {
	n := len(ek.adj)
	parentNode := make([]int, n)
	parentEdge := make([]int, n)
	total := 0

	for {
		for i := range parentNode {
			parentNode[i] = -1
		}
		parentNode[source] = source
		queue := []int{source}

		for len(queue) > 0 && parentNode[sink] == -1 {
			u := queue[0]
			queue = queue[1:]
			for i, e := range ek.adj[u] {
				if e.cap > 0 && parentNode[e.to] == -1 {
					parentNode[e.to] = u
					parentEdge[e.to] = i
					if e.to == sink {
						break
					}
					queue = append(queue, e.to)
				}
			}
		}
		if parentNode[sink] == -1 {
			break
		}

		push := 1 << 30
		for v := sink; v != source; v = parentNode[v] {
			if c := ek.adj[parentNode[v]][parentEdge[v]].cap; c < push {
				push = c
			}
		}
		for v := sink; v != source; v = parentNode[v] {
			e := &ek.adj[parentNode[v]][parentEdge[v]]
			e.cap -= push
			ek.adj[v][e.rev].cap += push
		}
		total += push
	}
	return total
}
```

</details>


### 2. Dinic Level-Graph Upgrade & Capacitated Bipartite Assignment

Upgrading the exact same paired-edge structure to Dinic's level graph + current-arc blocking flow solves both general max flow and a real-world interviewer quota assignment problem—even reconstructing concrete matched pairs from reverse edge residuals (`rev.cap > 0`).

#### 💻 Dinic Level-Graph Upgrade & Capacitated Bipartite Matching

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


class Dinic:
    def __init__(self, n: int) -> None:
        self.n = n
        self.adj: list[list[list[int]]] = [[] for _ in range(n)]
        self.level = [-1] * n
        self.ptr = [0] * n

    def add_edge(self, u: int, v: int, cap: int) -> None:
        self.adj[u].append([v, cap, len(self.adj[v])])
        self.adj[v].append([u, 0, len(self.adj[u]) - 1])

    def _bfs(self, source: int, sink: int) -> bool:
        self.level = [-1] * self.n
        self.level[source] = 0
        q = deque([source])
        while q:
            u = q.popleft()
            for to, cap, _ in self.adj[u]:
                if cap > 0 and self.level[to] == -1:
                    self.level[to] = self.level[u] + 1
                    q.append(to)
        return self.level[sink] != -1

    def _dfs(self, u: int, sink: int, pushed: int) -> int:
        if u == sink or pushed == 0:
            return pushed
        while self.ptr[u] < len(self.adj[u]):
            e = self.adj[u][self.ptr[u]]
            to, cap, rev = e
            if cap > 0 and self.level[to] == self.level[u] + 1:
                got = self._dfs(to, sink, min(pushed, cap))
                if got > 0:
                    e[1] -= got
                    self.adj[to][rev][1] += got
                    return got
            self.ptr[u] += 1
        return 0

    def max_flow(self, source: int, sink: int) -> int:
        total = 0
        while self._bfs(source, sink):
            self.ptr = [0] * self.n
            while True:
                got = self._dfs(source, sink, 10**18)
                if got == 0:
                    break
                total += got
        return total


if __name__ == "__main__":
    d = Dinic(8)
    d.add_edge(0, 1, 2)
    d.add_edge(0, 2, 1)
    for c in [0, 1, 2]:
        d.add_edge(1, 3 + c, 1)
    for c in [0, 3]:
        d.add_edge(2, 3 + c, 1)
    for c in range(4):
        d.add_edge(3 + c, 7, 1)
    assert d.max_flow(0, 7) == 3
    print("✅ Dinic level-graph & capacitated matching passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class Dinic {
  constructor(n) {
    this.n = n;
    this.adj = Array.from({ length: n }, () => []);
    this.level = new Int32Array(n);
    this.ptr = new Int32Array(n);
  }

  addEdge(u, v, cap) {
    this.adj[u].push({ to: v, cap, rev: this.adj[v].length });
    this.adj[v].push({ to: u, cap: 0, rev: this.adj[u].length - 1 });
  }

  bfsLevel(source, sink) {
    this.level.fill(-1);
    this.level[source] = 0;
    const queue = [source];
    let head = 0;
    while (head < queue.length) {
      const u = queue[head++];
      for (const e of this.adj[u]) {
        if (e.cap > 0 && this.level[e.to] === -1) {
          this.level[e.to] = this.level[u] + 1;
          queue.push(e.to);
        }
      }
    }
    return this.level[sink] !== -1;
  }

  dfsBlock(u, sink, pushed) {
    if (u === sink || pushed === 0) return pushed;
    const edges = this.adj[u];
    // 当前弧优化：跳过本阶段已榨干的边
    for (; this.ptr[u] < edges.length; this.ptr[u]++) {
      const e = edges[this.ptr[u]];
      if (e.cap > 0 && this.level[e.to] === this.level[u] + 1) {
        const got = this.dfsBlock(e.to, sink, Math.min(pushed, e.cap));
        if (got > 0) {
          e.cap -= got;
          this.adj[e.to][e.rev].cap += got;
          return got;
        }
      }
    }
    return 0;
  }

  maxFlow(source, sink) {
    let total = 0;
    while (this.bfsLevel(source, sink)) {
      this.ptr.fill(0);
      while (true) {
        const pushed = this.dfsBlock(source, sink, Infinity);
        if (pushed === 0) break;
        total += pushed;
      }
    }
    return total;
  }
}

// 实战建模：2 位面试官（配额分别为 2 场、1 场）匹配 4 位候选人
// 节点布局：S=0, 面试官=[1, 2], 候选人=[3, 4, 5, 6], T=7
function assignWithQuotas(quotas, compat) {
  const m = quotas.length;
  const cCount = 4;
  const S = 0;
  const T = 1 + m + cCount;
  const dinic = new Dinic(T + 1);

  for (let i = 0; i < m; i++) dinic.addEdge(S, 1 + i, quotas[i]);
  for (let i = 0; i < m; i++) {
    for (const c of compat[i]) dinic.addEdge(1 + i, 1 + m + c, 1);
  }
  for (let c = 0; c < cCount; c++) dinic.addEdge(1 + m + c, T, 1);

  const totalAssigned = dinic.maxFlow(S, T);
  const assignments = [];
  for (let i = 0; i < m; i++) {
    const u = 1 + i;
    for (const e of dinic.adj[u]) {
      // 指向候选人且配对反向边残量 > 0，说明该匹配被选中
      if (e.to >= 1 + m && e.to < T && dinic.adj[e.to][e.rev].cap > 0) {
        assignments.push(["面试官" + i, "候选人" + (e.to - 1 - m)]);
      }
    }
  }
  return { totalAssigned, assignments };
}

const rMatch = assignWithQuotas([2, 1], [[0, 1, 2], [0, 3]]);
// 同步校验 6 节点 CDN 拓扑结果完全一致（17）
const cdn = new Dinic(6);
for (const [u, v, c] of [
  [0, 1, 12], [0, 2, 10], [1, 3, 8], [1, 2, 4],
  [2, 4, 9], [3, 2, 3], [3, 5, 10], [4, 3, 5], [4, 5, 7],
]) cdn.addEdge(u, v, c);
const cdnFlow = cdn.maxFlow(0, 5);

console.log("带配额面试排班总数:", rMatch.totalAssigned, "方案:", JSON.stringify(rMatch.assignments));
console.log("Dinic 校验 CDN 最大流:", cdnFlow);

const ok = rMatch.totalAssigned === 3 && rMatch.assignments.length === 3 && cdnFlow === 17;
console.log(ok ? "✅ Dinic 分层图与带配额二分图匹配自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface DinicEdge {
  to: number;
  cap: number;
  rev: number;
}

export class Dinic {
  public adj: DinicEdge[][];
  private level: Int32Array;
  private ptr: Int32Array;

  constructor(private readonly n: number) {
    this.adj = Array.from({ length: n }, () => []);
    this.level = new Int32Array(n);
    this.ptr = new Int32Array(n);
  }

  addEdge(u: number, v: number, cap: number): void {
    this.adj[u].push({ to: v, cap, rev: this.adj[v].length });
    this.adj[v].push({ to: u, cap: 0, rev: this.adj[u].length - 1 });
  }

  private bfsLevel(source: number, sink: number): boolean {
    this.level.fill(-1);
    this.level[source] = 0;
    const q: number[] = [source];
    let head = 0;
    while (head < q.length) {
      const u = q[head++];
      for (const e of this.adj[u]) {
        if (e.cap > 0 && this.level[e.to] === -1) {
          this.level[e.to] = this.level[u] + 1;
          q.push(e.to);
        }
      }
    }
    return this.level[sink] !== -1;
  }

  private dfsBlock(u: number, sink: number, pushed: number): number {
    if (u === sink || pushed === 0) return pushed;
    const edges = this.adj[u];
    for (; this.ptr[u] < edges.length; this.ptr[u]++) {
      const e = edges[this.ptr[u]];
      if (e.cap > 0 && this.level[e.to] === this.level[u] + 1) {
        const got = this.dfsBlock(e.to, sink, Math.min(pushed, e.cap));
        if (got > 0) {
          e.cap -= got;
          this.adj[e.to][e.rev].cap += got;
          return got;
        }
      }
    }
    return 0;
  }

  maxFlow(source: number, sink: number): number {
    let total = 0;
    while (this.bfsLevel(source, sink)) {
      this.ptr.fill(0);
      while (true) {
        const pushed = this.dfsBlock(source, sink, Number.MAX_SAFE_INTEGER);
        if (pushed === 0) break;
        total += pushed;
      }
    }
    return total;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DinicMaxFlow {
    static class Edge {
        int to, cap, rev;
        Edge(int to, int cap, int rev) { this.to = to; this.cap = cap; this.rev = rev; }
    }

    private final List<Edge>[] adj;
    private final int[] level, ptr;

    @SuppressWarnings("unchecked")
    public DinicMaxFlow(int n) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        level = new int[n];
        ptr = new int[n];
    }

    public void addEdge(int u, int v, int cap) {
        adj[u].add(new Edge(v, cap, adj[v].size()));
        adj[v].add(new Edge(u, 0, adj[u].size() - 1));
    }

    private boolean bfs(int source, int sink) {
        Arrays.fill(level, -1);
        level[source] = 0;
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.offer(source);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (Edge e : adj[u]) {
                if (e.cap > 0 && level[e.to] == -1) {
                    level[e.to] = level[u] + 1;
                    q.offer(e.to);
                }
            }
        }
        return level[sink] != -1;
    }

    private int dfs(int u, int sink, int pushed) {
        if (u == sink || pushed == 0) return pushed;
        for (; ptr[u] < adj[u].size(); ptr[u]++) {
            Edge e = adj[u].get(ptr[u]);
            if (e.cap > 0 && level[e.to] == level[u] + 1) {
                int got = dfs(e.to, sink, Math.min(pushed, e.cap));
                if (got > 0) {
                    e.cap -= got;
                    adj[e.to].get(e.rev).cap += got;
                    return got;
                }
            }
        }
        return 0;
    }

    public long maxFlow(int source, int sink) {
        long total = 0;
        while (bfs(source, sink)) {
            Arrays.fill(ptr, 0);
            int got;
            while ((got = dfs(source, sink, Integer.MAX_VALUE)) > 0) total += got;
        }
        return total;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <climits>
#include <queue>
#include <vector>

struct Dinic {
    struct Edge { int to, cap, rev; };
    std::vector<std::vector<Edge>> adj;
    std::vector<int> level, ptr;

    explicit Dinic(int n) : adj(n), level(n), ptr(n) {}

    void addEdge(int u, int v, int cap) {
        adj[u].push_back({v, cap, (int)adj[v].size()});
        adj[v].push_back({u, 0, (int)adj[u].size() - 1});
    }

    bool bfs(int source, int sink) {
        std::fill(level.begin(), level.end(), -1);
        level[source] = 0;
        std::queue<int> q;
        q.push(source);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (const Edge& e : adj[u]) {
                if (e.cap > 0 && level[e.to] == -1) {
                    level[e.to] = level[u] + 1;
                    q.push(e.to);
                }
            }
        }
        return level[sink] != -1;
    }

    int dfs(int u, int sink, int pushed) {
        if (u == sink || pushed == 0) return pushed;
        for (int& i = ptr[u]; i < (int)adj[u].size(); i++) {
            Edge& e = adj[u][i];
            if (e.cap > 0 && level[e.to] == level[u] + 1) {
                int got = dfs(e.to, sink, std::min(pushed, e.cap));
                if (got > 0) {
                    e.cap -= got;
                    adj[e.to][e.rev].cap += got;
                    return got;
                }
            }
        }
        return 0;
    }

    long long maxFlow(int source, int sink) {
        long long total = 0;
        while (bfs(source, sink)) {
            std::fill(ptr.begin(), ptr.end(), 0);
            while (int got = dfs(source, sink, INT_MAX)) total += got;
        }
        return total;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type dinicEdge struct{ to, cap, rev int }

type Dinic struct {
	adj   [][]dinicEdge
	level []int
	ptr   []int
}

func NewDinic(n int) *Dinic {
	return &Dinic{adj: make([][]dinicEdge, n), level: make([]int, n), ptr: make([]int, n)}
}

func (d *Dinic) AddEdge(u, v, cap int) {
	d.adj[u] = append(d.adj[u], dinicEdge{v, cap, len(d.adj[v])})
	d.adj[v] = append(d.adj[v], dinicEdge{u, 0, len(d.adj[u]) - 1})
}

func (d *Dinic) bfs(source, sink int) bool {
	for i := range d.level {
		d.level[i] = -1
	}
	d.level[source] = 0
	q := []int{source}
	for len(q) > 0 {
		u := q[0]
		q = q[1:]
		for _, e := range d.adj[u] {
			if e.cap > 0 && d.level[e.to] == -1 {
				d.level[e.to] = d.level[u] + 1
				q = append(q, e.to)
			}
		}
	}
	return d.level[sink] != -1
}

func (d *Dinic) dfs(u, sink, pushed int) int {
	if u == sink || pushed == 0 {
		return pushed
	}
	for ; d.ptr[u] < len(d.adj[u]); d.ptr[u]++ {
		e := &d.adj[u][d.ptr[u]]
		if e.cap > 0 && d.level[e.to] == d.level[u]+1 {
			nextPush := pushed
			if e.cap < nextPush {
				nextPush = e.cap
			}
			if got := d.dfs(e.to, sink, nextPush); got > 0 {
				e.cap -= got
				d.adj[e.to][e.rev].cap += got
				return got
			}
		}
	}
	return 0
}

func (d *Dinic) MaxFlow(source, sink int) int {
	total := 0
	for d.bfs(source, sink) {
		for i := range d.ptr {
			d.ptr[i] = 0
		}
		for {
			got := d.dfs(source, sink, 1<<30)
			if got == 0 {
				break
			}
			total += got
		}
	}
	return total
}
```

</details>


## High-Level Extensions and Next Steps

Three natural follow-ups complete the network-flow toolkit: **lower-bound circulation flows** (enforcing minimum flow per pipe via supply/demand balancing), **Min-Cost Max-Flow** (replacing BFS with potential-adjusted [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [SPFA](https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), and **vertex-disjoint paths** via node splitting (`v_in → v_out`).

1. Cross-check residual intuition with [Ford-Fulkerson Max Flow](https://algo.codefather.cn/en/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Bipartite Graph & Matching](https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Sharpen layered BFS mechanics on [Rotting Oranges](https://algo.codefather.cn/en/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then tackle LC 1820, LC 1349, and LC 2123 linked below.

## Curated LeetCode Practice

- [#1820 Maximum Number of Accepted Invitations](https://leetcode.com/problems/maximum-number-of-accepted-invitations/) (Medium)
- [#1349 Maximum Students Taking Exam](https://leetcode.com/problems/maximum-students-taking-exam/) (Hard)
- [#2123 Minimum Operations to Remove Adjacent Ones in Matrix](https://leetcode.com/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/) (Hard)
- [#2850 Minimum Moves to Spread Stones Over Grid](https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/) (Medium)

## Frequently Asked Questions

**Q: Should I code Edmonds-Karp or Dinic during a technical interview?**

Edmonds-Karp is ideal for coding interviews and medium graphs (V <= 500): ~35 lines of clean BFS with minimal bug surface. Mention or upgrade to Dinic's level graph with current-arc pointers when asked to scale to thousands of nodes or competitive limits.

**Q: Why does Edmonds-Karp pick the fewest-hop path instead of the widest bottleneck capacity path?**

Picking the maximum-bottleneck (fattest) path works too in weakly polynomial O(E² log V log C_max) using a priority queue. Edmonds-Karp needs only a plain O(E) BFS queue and achieves a strongly polynomial O(V E²) bound independent of capacities.

**Q: After Edmonds-Karp finishes, how do you read back the exact flow on each edge or matched pairs in a bipartite graph?**

Because each paired reverse edge starts at 0 and tracks net committed flow, the exact flow sent along any forward edge e equals adj[e.to][e.rev].cap (equivalently origCap - e.cap). In bipartite matching, any left-to-right edge with reverse residual 1 is a matched pair.

**Q: How should undirected pipes be added into an Edmonds-Karp network?**

Simply initialize both the forward edge u->v and its paired reverse partner v->u with capacity cap. Flow in either direction consumes that side and credits the opposite side automatically.

**Q: What redundant work does Dinic's current-arc optimization (ptr array) eliminate?**

Within a single BFS level phase, once edge k out of vertex u is saturated or leads to a dead end, it can never carry positive flow again during that phase. Advancing ptr[u] past exhausted edges guarantees each blocking-flow phase runs in O(V E) instead of O(V E²).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

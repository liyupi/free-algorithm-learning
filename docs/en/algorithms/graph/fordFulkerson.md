# Ford-Fulkerson Max Flow (Ford-Fulkerson 最大流)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The Ford-Fulkerson method is the foundational framework for computing Maximum Flow from a source S to a sink T through a capacitated directed network. It repeatedly discovers augmenting paths in a residual graph, pushes bottleneck flow along them, and credits paired reverse "regret" edges so earlier suboptimal greedy choices can always be undone and rerouted.

Its enduring breakthrough is the Residual Graph and the Max-Flow Min-Cut Theorem, which proves that terminating with zero augmenting paths guarantees global optimality and exposes the exact bottleneck cut. Its main caveat is that Ford-Fulkerson is a generic method: pairing it with arbitrary DFS runs in pseudo-polynomial O(E · |f*|) time and can crawl on adversarial capacities.

CDN backbone bandwidth planning, Graph Cut image segmentation, project-selection closure optimization, and supply-chain routing all rely on this model. Keep one core intuition front and center: a reverse edge is not a physical backward pipe—it is an undo voucher that cancels previously committed forward flow.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(E · |f*|)` | `O(V + E)` | `O(E · |f*|)` |

![Ford-Fulkerson Max Flow Whiteboard Diagram](../../../../assets/whiteboard/fordFulkerson-en.jpg)

## Finding Peak Throughput Through a Pipe Network

Imagine pumping water from a reservoir (source `S`) to a storage tank (sink `T`) across a directed network of pipes, each with its own maximum **capacity**. Any valid flow must satisfy two physical laws: **capacity constraints** ($0 \le f(u, v) \le c(u, v)$) and **flow conservation** (for every intermediate node besides `S` and `T`, total inflow equals total outflow).

The **Maximum Flow** problem asks for the largest possible total flow pushed simultaneously from `S` to `T`.

## Why Pure Greedy Gets Stuck and Reverse Regret Edges Save the Day

Consider a 4-node diamond network `S(0), A(1), B(2), T(3)` with 5 directed edges—`S→A`, `S→B`, `A→T`, `B→T`, and diagonal `A→B`—each having capacity `10`. Obviously `S→A→T (10)` plus `S→B→T (10)` delivers a true max flow of `20`.

![Without reverse edges greedy stalls at 10; with reverse edge B->A, flow cancels diagonal A->B to reach 20](../../../../assets/whiteboard/fordFulkerson-reverse-regret-en.jpg)

Now watch pure greedy without reverse edges fail. Suppose the first augmenting path accidentally picks the zigzag `S → A → B → T` and pushes `10` units. Edges `S→A`, `A→B`, and `B→T` drop to `0` residual capacity. Although `S→B` and `A→T` still have `10` units open, no forward edge connects `B` to `A`—greedy halts prematurely at `10`!

Ford and Fulkerson solved this with the **Residual Graph** and **Reverse Edges**. Every time you push `flow` along `u → v`, subtract `flow` from forward residual `u → v` AND **add `flow` to a paired reverse edge `v → u`**.

That reverse edge is not a physical pipe running backwards—it is a **regret voucher** representing previously committed flow that future paths are allowed to cancel. On our diamond, pushing `10` on `A → B` creates `10` units of reverse capacity on `B → A`. The very next search finds augmenting path `S → B → A → T` with bottleneck `10`, canceling the wasted diagonal flow and raising total flow cleanly from `10` to `20`!

**Reverse edges turn greedy path augmentation into an exact global optimizer by letting later paths undo and reroute earlier mistakes.**

## Step-by-Step Residual Trace and Max-Flow Min-Cut

| Pass | Augmenting Path | Bottleneck | Residual Updates (Fwd - / Rev +) | Total Flow |
| --- | --- | --- | --- | --- |
| Init | — | — | All 5 forward edges `10`, all reverse edges `0` | `0` |
| Pass 1 | `0 → 1 → 2 → 3` | `10` | `0→1, 1→2, 2→3 = 0`; rev `1→0, 2→1, 3→2 = 10` | `10` |
| Pass 2 | `0 → 2 → 1 → 3` (uses rev `2→1`!) | `10` | `0→2, 2→1, 1→3 = 0`; `1→2` restored to `10` | `20` |
| Pass 3 | No path from `0` to `3` | `0` (Done) | Reachable set `A = {0}`, saturated cut `{(0,1), (0,2)}` | `20` |

When no augmenting path remains in the residual graph, collect all vertices still reachable from `S` via positive residual edges into set $A$, leaving $B = V \setminus A$. Every original forward edge crossing $A \to B$ is 100% saturated, and their capacities sum to the exact maximum flow value. This is the **Max-Flow Min-Cut Theorem**: it simultaneously proves global optimality and hands you the exact minimum bottleneck cut.

## The Famous $O(E \cdot |f^*|)$ DFS Trap

Ford-Fulkerson is a *method*, not a fixed search order. If paired with plain [DFS](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) on integer capacities, worst-case runtime is pseudo-polynomial $O(E \cdot |f^*|)$. Change the diamond's outer capacities to `1,000,000` while shrinking the diagonal `A → B` to `1`. An unlucky DFS can ping-pong across `A ↔ B` pushing `1` unit at a time for **2,000,000 iterations**!

![Outer 1,000,000 vs middle 1 triggers 2,000,000 DFS oscillations, while termination exposes the exact Min-Cut](../../../../assets/whiteboard/fordFulkerson-dfs-trap-mincut-en.jpg)

Two proven fixes neutralize this trap: **Capacity Scaling** (push flow only along edges with residual $\ge \Delta$, halving $\Delta$ each phase for $O(E^2 \log C_{\max})$ time), or replacing DFS with BFS shortest augmenting paths in [Edmonds-Karp](https://algo.codefather.cn/en/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for strongly polynomial $O(V E^2)$ time.

| Max-Flow Variant | Path Selection | Time Complexity | Vulnerable to Huge Capacities? |
| --- | --- | --- | --- |
| Basic Ford-Fulkerson (DFS) | Any DFS residual path | $O(E \cdot |f^*|)$ | Yes (stalls on `10^6` vs `1`) |
| Capacity Scaling DFS | Residual edges $\ge \Delta$ | $O(E^2 \log C_{\max})$ | No (2 passes on `10^6` vs `1`) |
| Edmonds-Karp (BFS) | Fewest-hop shortest path | $O(V E^2)$ | No (strongly polynomial) |
| Dinic's Algorithm | BFS level graph + blocking flow | $O(V^2 E)$ | No (production & contest workhorse) |

## Where Max Flow and Min Cut Power Real-World Engineering

**CDN and backbone bandwidth planning** computes peak cross-region throughput while using Min-Cut edges to pinpoint which fiber links to upgrade first. **Image foreground/background segmentation (Graph Cut / GrabCut)** models pixel affinities as source/sink capacities and neighbor similarity as edge capacities so the minimum cut cleanly traces object boundaries. **Project selection (Maximum Weight Closure)** pairs revenue-generating features with shared prerequisite costs so optimal profit equals total positive revenue minus the minimum cut. **Multi-warehouse logistics and sports elimination** similarly reduce supply/demand feasibility directly to max flow.

## Max Flow vs. Shortest Path and Edmonds-Karp

Unlike [Dijkstra's Shortest Path](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—which routes a single unit along one minimum-cost path—Max Flow saturates *all* parallel paths concurrently subject to edge capacities. Meanwhile, [Edmonds-Karp](https://algo.codefather.cn/en/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) uses the exact same residual graph as Ford-Fulkerson, simply locking the search strategy to BFS.

## Build Paired-Edge DFS Ford-Fulkerson, Then Capacity Scaling + Min-Cut

### 1. Clean Adjacency-List DFS Ford-Fulkerson

Store each forward edge alongside a `rev` index pointing to its paired reverse edge inside `adj[to]`. This works effortlessly on sparse graphs and multi-edges without an $O(V^2)$ matrix.

#### 💻 Ford-Fulkerson Residual DFS With Paired Reverse Edges

<details open>
<summary><b>Python</b></summary>

```python
class FordFulkerson:
    def __init__(self, n: int) -> None:
        self.n = n
        self.adj: list[list[list[int]]] = [[] for _ in range(n)]

    def add_edge(self, u: int, v: int, cap: int) -> None:
        fwd = [v, cap, len(self.adj[v])]
        rev = [u, 0, len(self.adj[u])]
        self.adj[u].append(fwd)
        self.adj[v].append(rev)

    def max_flow(self, source: int, sink: int) -> int:
        total = 0
        seen = [0] * self.n
        stamp = 0

        def dfs(u: int, pushed: int) -> int:
            if u == sink:
                return pushed
            seen[u] = stamp
            for e in self.adj[u]:
                to, cap, rev = e
                if cap > 0 and seen[to] != stamp:
                    got = dfs(to, min(pushed, cap))
                    if got > 0:
                        e[1] -= got
                        self.adj[to][rev][1] += got
                        return got
            return 0

        while True:
            stamp += 1
            pushed = dfs(source, 10**18)
            if pushed == 0:
                break
            total += pushed
        return total


if __name__ == "__main__":
    g = FordFulkerson(4)
    for u, v, c in [(0, 1, 10), (1, 2, 10), (2, 3, 10), (0, 2, 10), (1, 3, 10)]:
        g.add_edge(u, v, c)
    assert g.max_flow(0, 3) == 20
    print("✅ Ford-Fulkerson DFS max flow passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class FordFulkersonNetwork {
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
    const seen = new Array(this.n).fill(0);
    let stamp = 0;

    const dfs = (u, pushed, path) => {
      if (u === sink) return pushed;
      seen[u] = stamp;
      for (const e of this.adj[u]) {
        if (e.cap > 0 && seen[e.to] !== stamp) {
          path.push(e.to);
          const got = dfs(e.to, Math.min(pushed, e.cap), path);
          if (got > 0) {
            e.cap -= got;
            this.adj[e.to][e.rev].cap += got;
            return got;
          }
          path.pop();
        }
      }
      return 0;
    };

    const logs = [];
    while (true) {
      stamp++;
      const path = [source];
      const pushed = dfs(source, Infinity, path);
      if (pushed === 0) break;
      totalFlow += pushed;
      logs.push(path.join("->") + " (+" + pushed + ")");
    }
    return { totalFlow, logs };
  }
}

// 经典菱形反悔测试：故意先加斜边 1->2，迫使 DFS 第一趟走弯路 0->1->2->3
const g = new FordFulkersonNetwork(4);
g.addEdge(0, 1, 10);
g.addEdge(1, 2, 10);
g.addEdge(2, 3, 10);
g.addEdge(0, 2, 10);
g.addEdge(1, 3, 10);

const res = g.maxFlow(0, 3);
console.log("增广轨迹:", JSON.stringify(res.logs));
console.log("菱形管网最大流:", res.totalFlow);

const ok = res.totalFlow === 20 && res.logs.length === 2;
console.log(ok ? "✅ Ford-Fulkerson 反向反悔边最大流自测通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface FlowEdge {
  to: number;
  cap: number;
  rev: number;
}

export class FordFulkersonNetwork {
  private adj: FlowEdge[][];

  constructor(private readonly n: number) {
    this.adj = Array.from({ length: n }, () => []);
  }

  addEdge(u: number, v: number, cap: number): void {
    const fwd: FlowEdge = { to: v, cap, rev: this.adj[v].length };
    const rev: FlowEdge = { to: u, cap: 0, rev: this.adj[u].length };
    this.adj[u].push(fwd);
    this.adj[v].push(rev);
  }

  maxFlow(source: number, sink: number): number {
    let total = 0;
    const seen = new Int32Array(this.n);
    let stamp = 0;

    const dfs = (u: number, pushed: number): number => {
      if (u === sink) return pushed;
      seen[u] = stamp;
      for (const e of this.adj[u]) {
        if (e.cap > 0 && seen[e.to] !== stamp) {
          const got = dfs(e.to, Math.min(pushed, e.cap));
          if (got > 0) {
            e.cap -= got;
            this.adj[e.to][e.rev].cap += got;
            return got;
          }
        }
      }
      return 0;
    };

    while (true) {
      stamp++;
      const pushed = dfs(source, Number.MAX_SAFE_INTEGER);
      if (pushed === 0) break;
      total += pushed;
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

public class FordFulkerson {
    static class Edge {
        int to, cap, rev;
        Edge(int to, int cap, int rev) { this.to = to; this.cap = cap; this.rev = rev; }
    }

    private final List<Edge>[] adj;
    private final int[] seen;
    private int stamp = 0;

    @SuppressWarnings("unchecked")
    public FordFulkerson(int n) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        seen = new int[n];
    }

    public void addEdge(int u, int v, int cap) {
        Edge fwd = new Edge(v, cap, adj[v].size());
        Edge rev = new Edge(u, 0, adj[u].size());
        adj[u].add(fwd);
        adj[v].add(rev);
    }

    public int maxFlow(int source, int sink) {
        int total = 0;
        while (true) {
            stamp++;
            int pushed = dfs(source, sink, Integer.MAX_VALUE);
            if (pushed == 0) break;
            total += pushed;
        }
        return total;
    }

    private int dfs(int u, int sink, int pushed) {
        if (u == sink) return pushed;
        seen[u] = stamp;
        for (Edge e : adj[u]) {
            if (e.cap > 0 && seen[e.to] != stamp) {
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
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <climits>
#include <vector>

struct FordFulkerson {
    struct Edge { int to, cap, rev; };
    std::vector<std::vector<Edge>> adj;
    std::vector<int> seen;
    int stamp = 0;

    explicit FordFulkerson(int n) : adj(n), seen(n, 0) {}

    void addEdge(int u, int v, int cap) {
        adj[u].push_back({v, cap, (int)adj[v].size()});
        adj[v].push_back({u, 0, (int)adj[u].size() - 1});
    }

    int dfs(int u, int sink, int pushed) {
        if (u == sink) return pushed;
        seen[u] = stamp;
        for (auto& e : adj[u]) {
            if (e.cap > 0 && seen[e.to] != stamp) {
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

    int maxFlow(int source, int sink) {
        int total = 0;
        while (true) {
            stamp++;
            int pushed = dfs(source, sink, INT_MAX);
            if (pushed == 0) break;
            total += pushed;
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

type flowEdge struct{ to, cap, rev int }

type FordFulkerson struct {
	adj   [][]flowEdge
	seen  []int
	stamp int
}

func NewFordFulkerson(n int) *FordFulkerson {
	return &FordFulkerson{adj: make([][]flowEdge, n), seen: make([]int, n)}
}

func (f *FordFulkerson) AddEdge(u, v, cap int) {
	f.adj[u] = append(f.adj[u], flowEdge{v, cap, len(f.adj[v])})
	f.adj[v] = append(f.adj[v], flowEdge{u, 0, len(f.adj[u]) - 1})
}

func (f *FordFulkerson) dfs(u, sink, pushed int) int {
	if u == sink {
		return pushed
	}
	f.seen[u] = f.stamp
	for i := range f.adj[u] {
		e := &f.adj[u][i]
		if e.cap > 0 && f.seen[e.to] != f.stamp {
			nextPush := pushed
			if e.cap < nextPush {
				nextPush = e.cap
			}
			if got := f.dfs(e.to, sink, nextPush); got > 0 {
				e.cap -= got
				f.adj[e.to][e.rev].cap += got
				return got
			}
		}
	}
	return 0
}

func (f *FordFulkerson) MaxFlow(source, sink int) int {
	total := 0
	for {
		f.stamp++
		pushed := f.dfs(source, sink, 1<<30)
		if pushed == 0 {
			break
		}
		total += pushed
	}
	return total
}
```

</details>


### 2. Capacity Scaling Upgrade + Min-Cut Extraction

Adding a power-of-two `delta` threshold solves the `1,000,000` vs `1` diamond trap in just 2 passes, followed by a residual reachability scan that outputs the exact Min-Cut partition and cut edges.

#### 💻 Capacity-Scaling Ford-Fulkerson & Min-Cut Extraction

<details open>
<summary><b>Python</b></summary>

```python
class ScalingMaxFlow:
    def __init__(self, n: int) -> None:
        self.n = n
        self.adj: list[list[list[int]]] = [[] for _ in range(n)]
        self.max_cap = 0

    def add_edge(self, u: int, v: int, cap: int) -> None:
        self.max_cap = max(self.max_cap, cap)
        self.adj[u].append([v, cap, cap, len(self.adj[v])])
        self.adj[v].append([u, 0, 0, len(self.adj[u]) - 1])

    def solve_with_min_cut(self, source: int, sink: int):
        total = 0
        augments = 0
        seen = [0] * self.n
        stamp = 0
        delta = 1
        while delta * 2 <= self.max_cap:
            delta *= 2

        def dfs(u: int, pushed: int, min_cap: int) -> int:
            if u == sink:
                return pushed
            seen[u] = stamp
            for e in self.adj[u]:
                to, cap, _, rev = e
                if cap >= min_cap and seen[to] != stamp:
                    got = dfs(to, min(pushed, cap), min_cap)
                    if got > 0:
                        e[1] -= got
                        self.adj[to][rev][1] += got
                        return got
            return 0

        while delta >= 1:
            while True:
                stamp += 1
                got = dfs(source, 10**18, delta)
                if got == 0:
                    break
                total += got
                augments += 1
            delta //= 2

        reach = [False] * self.n
        stack = [source]
        reach[source] = True
        while stack:
            u = stack.pop()
            for to, cap, _, _ in self.adj[u]:
                if cap > 0 and not reach[to]:
                    reach[to] = True
                    stack.append(to)

        cut_edges = [
            (u, to, orig)
            for u in range(self.n)
            if reach[u]
            for to, _, orig, _ in self.adj[u]
            if orig > 0 and not reach[to]
        ]
        return total, augments, cut_edges


if __name__ == "__main__":
    g = ScalingMaxFlow(4)
    for u, v, c in [(0,1,1000000),(1,2,1),(2,3,1000000),(0,2,1000000),(1,3,1000000)]:
        g.add_edge(u, v, c)
    flow, cnt, cuts = g.solve_with_min_cut(0, 3)
    assert flow == 2000000 and cnt == 2 and sum(c for _, _, c in cuts) == flow
    print("✅ Capacity-scaling Ford-Fulkerson & Min-Cut passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ScalingMaxFlow {
  constructor(n) {
    this.n = n;
    this.adj = Array.from({ length: n }, () => []);
    this.maxCap = 0;
  }

  addEdge(u, v, cap) {
    this.maxCap = Math.max(this.maxCap, cap);
    const fwd = { to: v, cap, origCap: cap, rev: this.adj[v].length };
    const rev = { to: u, cap: 0, origCap: 0, rev: this.adj[u].length };
    this.adj[u].push(fwd);
    this.adj[v].push(rev);
  }

  solveWithMinCut(source, sink) {
    let totalFlow = 0;
    let augmentCount = 0;
    const seen = new Array(this.n).fill(0);
    let stamp = 0;

    // 找不超过 maxCap 的最大 2 的幂作为初始流量门槛 delta
    let delta = 1;
    while (delta * 2 <= this.maxCap) delta *= 2;

    const dfs = (u, pushed, minCap) => {
      if (u === sink) return pushed;
      seen[u] = stamp;
      for (const e of this.adj[u]) {
        if (e.cap >= minCap && seen[e.to] !== stamp) {
          const got = dfs(e.to, Math.min(pushed, e.cap), minCap);
          if (got > 0) {
            e.cap -= got;
            this.adj[e.to][e.rev].cap += got;
            return got;
          }
        }
      }
      return 0;
    };

    while (delta >= 1) {
      while (true) {
        stamp++;
        const pushed = dfs(source, Infinity, delta);
        if (pushed === 0) break;
        totalFlow += pushed;
        augmentCount++;
      }
      delta = Math.floor(delta / 2);
    }

    // 残量网络从源点遍历，找出可达集 A 与精确最小割边
    const reachable = new Array(this.n).fill(false);
    const stack = [source];
    reachable[source] = true;
    while (stack.length > 0) {
      const u = stack.pop();
      for (const e of this.adj[u]) {
        if (e.cap > 0 && !reachable[e.to]) {
          reachable[e.to] = true;
          stack.push(e.to);
        }
      }
    }

    const cutEdges = [];
    let cutCapacity = 0;
    for (let u = 0; u < this.n; u++) {
      if (!reachable[u]) continue;
      for (const e of this.adj[u]) {
        if (e.origCap > 0 && !reachable[e.to]) {
          cutEdges.push([u, e.to, e.origCap]);
          cutCapacity += e.origCap;
        }
      }
    }
    return { totalFlow, augmentCount, cutEdges, cutCapacity };
  }
}

// 经典抗 DFS 陷阱：外边 1,000,000，中间细边 1
const trap = new ScalingMaxFlow(4);
trap.addEdge(0, 1, 1000000);
trap.addEdge(1, 2, 1);
trap.addEdge(2, 3, 1000000);
trap.addEdge(0, 2, 1000000);
trap.addEdge(1, 3, 1000000);

const res = trap.solveWithMinCut(0, 3);
console.log("最大流:", res.totalFlow, "增广次数:", res.augmentCount);
console.log("最小割边:", JSON.stringify(res.cutEdges), "割容量:", res.cutCapacity);

const ok =
  res.totalFlow === 2000000 &&
  res.augmentCount === 2 &&
  res.cutCapacity === res.totalFlow;
console.log(ok ? "✅ 容量缩放防卡死与最小割校验全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface CapEdge {
  to: number;
  cap: number;
  origCap: number;
  rev: number;
}

export class ScalingMaxFlow {
  private adj: CapEdge[][];
  private maxCap = 0;

  constructor(private readonly n: number) {
    this.adj = Array.from({ length: n }, () => []);
  }

  addEdge(u: number, v: number, cap: number): void {
    if (cap > this.maxCap) this.maxCap = cap;
    this.adj[u].push({ to: v, cap, origCap: cap, rev: this.adj[v].length });
    this.adj[v].push({ to: u, cap: 0, origCap: 0, rev: this.adj[u].length - 1 });
  }

  solveWithMinCut(source: number, sink: number) {
    let totalFlow = 0;
    const seen = new Int32Array(this.n);
    let stamp = 0;
    let delta = 1;
    while (delta * 2 <= this.maxCap) delta *= 2;

    const dfs = (u: number, pushed: number, minCap: number): number => {
      if (u === sink) return pushed;
      seen[u] = stamp;
      for (const e of this.adj[u]) {
        if (e.cap >= minCap && seen[e.to] !== stamp) {
          const got = dfs(e.to, Math.min(pushed, e.cap), minCap);
          if (got > 0) {
            e.cap -= got;
            this.adj[e.to][e.rev].cap += got;
            return got;
          }
        }
      }
      return 0;
    };

    while (delta >= 1) {
      while (true) {
        stamp++;
        const pushed = dfs(source, Number.MAX_SAFE_INTEGER, delta);
        if (pushed === 0) break;
        totalFlow += pushed;
      }
      delta >>= 1;
    }

    const reach = new Uint8Array(this.n);
    const st: number[] = [source];
    reach[source] = 1;
    while (st.length > 0) {
      const u = st.pop()!;
      for (const e of this.adj[u]) {
        if (e.cap > 0 && !reach[e.to]) {
          reach[e.to] = 1;
          st.push(e.to);
        }
      }
    }

    const cutEdges: [number, number, number][] = [];
    for (let u = 0; u < this.n; u++) {
      if (!reach[u]) continue;
      for (const e of this.adj[u]) {
        if (e.origCap > 0 && !reach[e.to]) cutEdges.push([u, e.to, e.origCap]);
      }
    }
    return { totalFlow, cutEdges };
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class ScalingMaxFlow {
    static class Edge {
        int to, cap, origCap, rev;
        Edge(int to, int cap, int origCap, int rev) {
            this.to = to; this.cap = cap; this.origCap = origCap; this.rev = rev;
        }
    }

    private final List<Edge>[] adj;
    private final int[] seen;
    private int stamp = 0, maxCap = 0;

    @SuppressWarnings("unchecked")
    public ScalingMaxFlow(int n) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        seen = new int[n];
    }

    public void addEdge(int u, int v, int cap) {
        maxCap = Math.max(maxCap, cap);
        adj[u].add(new Edge(v, cap, cap, adj[v].size()));
        adj[v].add(new Edge(u, 0, 0, adj[u].size() - 1));
    }

    public int maxFlow(int source, int sink) {
        int total = 0, delta = 1;
        while (delta <= maxCap / 2) delta <<= 1;
        while (delta >= 1) {
            while (true) {
                stamp++;
                int got = dfs(source, sink, Integer.MAX_VALUE, delta);
                if (got == 0) break;
                total += got;
            }
            delta >>= 1;
        }
        return total;
    }

    private int dfs(int u, int sink, int pushed, int minCap) {
        if (u == sink) return pushed;
        seen[u] = stamp;
        for (Edge e : adj[u]) {
            if (e.cap >= minCap && seen[e.to] != stamp) {
                int got = dfs(e.to, sink, Math.min(pushed, e.cap), minCap);
                if (got > 0) {
                    e.cap -= got;
                    adj[e.to].get(e.rev).cap += got;
                    return got;
                }
            }
        }
        return 0;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <climits>
#include <vector>

struct ScalingMaxFlow {
    struct Edge { int to, cap, origCap, rev; };
    std::vector<std::vector<Edge>> adj;
    std::vector<int> seen;
    int stamp = 0, maxCap = 0;

    explicit ScalingMaxFlow(int n) : adj(n), seen(n, 0) {}

    void addEdge(int u, int v, int cap) {
        maxCap = std::max(maxCap, cap);
        adj[u].push_back({v, cap, cap, (int)adj[v].size()});
        adj[v].push_back({u, 0, 0, (int)adj[u].size() - 1});
    }

    int dfs(int u, int sink, int pushed, int minCap) {
        if (u == sink) return pushed;
        seen[u] = stamp;
        for (auto& e : adj[u]) {
            if (e.cap >= minCap && seen[e.to] != stamp) {
                int got = dfs(e.to, sink, std::min(pushed, e.cap), minCap);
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
        int delta = 1;
        while (delta <= maxCap / 2) delta <<= 1;
        while (delta >= 1) {
            while (true) {
                stamp++;
                int got = dfs(source, sink, INT_MAX, delta);
                if (got == 0) break;
                total += got;
            }
            delta >>= 1;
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

type capEdge struct{ to, cap, origCap, rev int }

type ScalingMaxFlow struct {
	adj    [][]capEdge
	seen   []int
	stamp  int
	maxCap int
}

func NewScalingMaxFlow(n int) *ScalingMaxFlow {
	return &ScalingMaxFlow{adj: make([][]capEdge, n), seen: make([]int, n)}
}

func (f *ScalingMaxFlow) AddEdge(u, v, cap int) {
	if cap > f.maxCap {
		f.maxCap = cap
	}
	f.adj[u] = append(f.adj[u], capEdge{v, cap, cap, len(f.adj[v])})
	f.adj[v] = append(f.adj[v], capEdge{u, 0, 0, len(f.adj[u]) - 1})
}

func (f *ScalingMaxFlow) dfs(u, sink, pushed, minCap int) int {
	if u == sink {
		return pushed
	}
	f.seen[u] = f.stamp
	for i := range f.adj[u] {
		e := &f.adj[u][i]
		if e.cap >= minCap && f.seen[e.to] != f.stamp {
			nextPush := pushed
			if e.cap < nextPush {
				nextPush = e.cap
			}
			if got := f.dfs(e.to, sink, nextPush, minCap); got > 0 {
				e.cap -= got
				f.adj[e.to][e.rev].cap += got
				return got
			}
		}
	}
	return 0
}

func (f *ScalingMaxFlow) MaxFlow(source, sink int) int {
	total := 0
	delta := 1
	for delta*2 <= f.maxCap {
		delta *= 2
	}
	for delta >= 1 {
		for {
			f.stamp++
			got := f.dfs(source, sink, 1<<30, delta)
			if got == 0 {
				break
			}
			total += got
		}
		delta /= 2
	}
	return total
}
```

</details>


## Modeling Tricks and Next Steps

Four quick reductions unlock most network-flow problems: **super-source/super-sink** for multi-source/multi-sink networks, **vertex splitting** (`v_in → v_out` with capacity `limit`) for node capacities, **symmetric capacity pairs** (`cap = c` both ways) for undirected pipes, and **Min-Cost Max-Flow** by replacing plain search with [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [SPFA](https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

1. Continue straight to [Edmonds-Karp Max Flow](https://algo.codefather.cn/en/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how BFS eliminates capacity dependence with an $O(V E^2)$ guarantee and leads into Dinic's algorithm.
2. Compare reverse regret edges directly with Hungarian augmenting paths in [Bipartite Graph & Matching](https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Sharpen graph traversal with [Number of Islands](https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Rotting Oranges](https://algo.codefather.cn/en/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then tackle the flow/matching challenges linked below.

## Curated LeetCode Practice

- [#1820 Maximum Number of Accepted Invitations](https://leetcode.com/problems/maximum-number-of-accepted-invitations/) (Medium)
- [#1349 Maximum Students Taking Exam](https://leetcode.com/problems/maximum-students-taking-exam/) (Hard)
- [#2123 Minimum Operations to Remove Adjacent Ones in Matrix](https://leetcode.com/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/) (Hard)

## Frequently Asked Questions

**Q: What is the exact relationship between Ford-Fulkerson and Edmonds-Karp?**

Ford-Fulkerson is the overarching residual-graph method without a mandated search strategy. Edmonds-Karp is the concrete specialization that uses BFS for shortest augmenting paths, guaranteeing strongly polynomial O(V E²) time.

**Q: Does Ford-Fulkerson always terminate if edge capacities are floating-point or irrational numbers?**

With integer or rational capacities it always terminates. With irrational capacities, arbitrary DFS can run forever and even converge below the true max flow—whereas BFS-based Edmonds-Karp terminates in O(V E²) even on real-valued capacities.

**Q: How do you handle multiple sources and multiple sinks with a standard single-source max-flow solver?**

Add one virtual super-source SS wired to every real source (with infinite or supply-capped capacity) and wire every real sink to one virtual super-sink TT, then run standard max flow from SS to TT.

**Q: Why do production max-flow implementations prefer adjacency-list { to, cap, rev } edges over an adjacency matrix?**

An adjacency matrix consumes O(V²) space, scans empty zeros on sparse graphs, and cannot represent parallel edges directly. Paired adjacency-list edges use O(V + E) memory and update reverse partners in O(1) via rev.

**Q: Why is Capacity Scaling Ford-Fulkerson much faster than plain DFS, and when should you use it?**

Capacity Scaling ignores narrow bottleneck edges during early phases by restricting DFS to edges with residual >= delta and halving delta each round, achieving O(E² log C_max) with just a few extra lines over basic DFS.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

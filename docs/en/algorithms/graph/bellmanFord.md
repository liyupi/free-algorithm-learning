# Bellman-Ford Algorithm (Bellman-Ford 算法)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The Bellman-Ford Algorithm computes single-source shortest paths even when edges carry negative weights by relaxing every edge in the graph up to V - 1 rounds, running in O(VE) time and O(V) space directly on a flat edge list with zero priority queue needed.

Where Dijkstra breaks on negative edges, Bellman-Ford handles arbitrary negative weights safely, detects reachable negative-weight cycles on a V-th verification pass, and solves K-stop constrained routing by capping rounds at K + 1 with a cloned previous-round snapshot.

Distance-vector network routing (RIP), cross-currency arbitrage cycle detection, K-stop airline fare engines, and hardware timing constraint solvers all rely on Bellman-Ford. The #1 intuition for beginners is that round k locks in the optimal shortest path using at most k edges, so any V-vertex graph without negative cycles must converge within V - 1 rounds.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(VE)` | `O(V)` | `O(VE)` |

![Bellman-Ford Algorithm Whiteboard Diagram](../../../../assets/whiteboard/bellmanFord-en.jpg)

## Understanding Negative Weights Through Rebates and Arbitrage

Imagine two real-world scenarios where "going farther" actually lowers your total cost. In airline promotions, a subsidized connecting leg might rebate more credit than its fare, creating a **negative edge weight**. Even more dramatically, in currency exchange, converting USD -> EUR -> JPY -> USD yields an arbitrage profit whenever the product of exchange rates exceeds `1`. Taking `-ln(rate)` for every edge transforms a product greater than `1` into a **negative-weight cycle** whose sum is strictly less than `0`!

[Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) collapses immediately in either scenario because locking the closest vertex assumes no negative shortcut can ever appear later. That is where **Bellman-Ford** shines.

## Why Exactly $V - 1$ Full Edge Relaxation Rounds Suffice

Bellman-Ford requires no priority queue at all—it runs straight over a flat [Edge List](https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Initialize `dist[start] = 0` and `∞` elsewhere, then sweep through all $E$ edges relaxing every edge `(u -> v, w)` for up to $V - 1$ rounds.

![Any simple shortest path on V vertices uses at most V - 1 edges; any update on round V proves a repeated vertex along a negative cycle](../../../../assets/whiteboard/bellmanFord-v-minus-1-negcycle-en.jpg)

Why specifically $V - 1$ rounds? In any $V$-vertex graph with **no reachable negative-weight cycle**, every shortest path is a simple path visiting each vertex at most once, so it contains **at most $V - 1$ edges**. By induction (just like dynamic programming over edge count), round $k$ guarantees the optimal shortest distance using at most $k$ edges—so $V - 1$ rounds lock in every reachable shortest distance.

Now run **one extra $V$-th verification sweep**. If any reachable edge can still decrease `dist[v]`, a path of $V$ edges beat every simple path. By the Pigeonhole Principle, a $V$-edge walk repeats a vertex, proving a reachable **negative-weight cycle** exists! Adding an **early-stop flag** (`if (!updated) break`) also exits immediately whenever distances settle early.

| Dimension | Performance / Behavior | Why |
| --- | --- | --- |
| Worst-Case Time | $O(VE)$ | Up to $V - 1$ passes scanning all $E$ edges |
| Best-Case Time | $O(E)$ | Early exit stops as soon as one full sweep makes zero updates |
| Space Complexity | $O(V)$ | Only the 1D `dist` array (plus one `prev` copy for K-stop routing) |
| Negative Edge Weights | Fully supported | Never locks nodes prematurely |
| Negative Cycle Detection | Built-in | Any relaxation on round $V$ proves a reachable negative cycle |

## Step-by-Step Trace of Negative-Weight Relaxation and Cycle Detection

Trace a 4-vertex graph (`V = 4`) with edges `(0->1, 4)`, `(0->2, 5)`, `(1->2, -3)`, `(2->3, 2)`, `(3->1, 1)` from source `0`:

| Round | Effective Relaxations Triggered | `dist [0, 1, 2, 3]` | Updated? |
| --- | --- | --- | --- |
| Init | Only source `0` known | `[0, ∞, ∞, ∞]` | — |
| Round 1 | `0->1` sets `1=4`; `0->2` sets `2=5`; `1->2` lowers `2=1`; `2->3` sets `3=3` | `[0, 4, 1, 3]` | Yes |
| Round 2 | All 5 edges checked; zero improvements | `[0, 4, 1, 3]` | No → early `break`! |

Now flip edge `3 -> 1` from `+1` to `-2`, creating cycle `1 -> 2 -> 3 -> 1` with total weight `-3 + 2 - 2 = -3 < 0`. Rounds 1, 2, and 3 keep pulling `dist[1..3]` downward (`[0, 1, 1, 3]` → `[0, -2, -2, 0]` → `[0, -5, -5, -3]`), and on the 4th verification pass edge `1 -> 2 (-3)` drops `dist[2]` again to `-8`, flagging the negative cycle immediately!

## Four Real-World Engineering Applications of Bellman-Ford

Distance-vector routing protocols such as **RIP** (and core concepts in BGP) run distributed Bellman-Ford: routers never need a global map, exchanging distance tables with immediate neighbors until routes converge automatically.

Currency and crypto arbitrage scanners weight exchange pairs by `-ln(rate)` and run Bellman-Ford periodically; any relaxation on pass $V$ plus parent backtracking pinpoints a profitable arbitrage cycle.

Flight-search and freight engines answering **"cheapest itinerary with at most K layovers"** (LC 787) cap Bellman-Ford at `K + 1` rounds with a previous-round snapshot array.

Chip timing analysis (VLSI static timing) and scheduling engines encode difference constraints $x_v - x_u \le w$ as weighted directed edges $u \to v$: running Bellman-Ford finds valid schedules or proves constraints are unsatisfiable via a negative cycle.

## Comparing Bellman-Ford, Dijkstra, and SPFA

Pick [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) whenever all edge weights are non-negative—its $O((V + E) \log V)$ is fast and immune to worst-case graphs. Choose **Bellman-Ford** whenever negative edges, negative-cycle detection, or K-stop limits appear (see [Dijkstra vs. Bellman-Ford](https://algo.codefather.cn/en/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)). On sparse negative-weight graphs like min-cost max-flow residual networks, [SPFA](https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) often cuts average work down to $O(kE)$, though its worst case remains $O(VE)$.

## Build Standard Negative-Cycle Bellman-Ford, Then K-Stop Snapshot Routing

Let's code both essential variants across 6 languages.

### 1. Standard Bellman-Ford With Early Stop & Negative-Cycle Detection

Always guard `if (dist[u] === Infinity) continue` before testing `dist[u] + w < dist[v]` so unreachable vertices never propagate bogus values or trigger integer overflow in Java/C++.

#### 💻 Standard Bellman-Ford With Early Stop & Negative-Cycle Detection

<details open>
<summary><b>Python</b></summary>

```python
def bellman_ford(
    n: int, edges: list[tuple[int, int, int]], start: int
) -> tuple[list[float], bool]:
    dist = [float("inf")] * n
    dist[start] = 0

    for _ in range(n - 1):
        updated = False
        for u, v, w in edges:
            if dist[u] != float("inf") and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
        if not updated:
            break

    for u, v, w in edges:
        if dist[u] != float("inf") and dist[u] + w < dist[v]:
            return dist, True
    return dist, False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bellmanFord(n, edges, start) {
  const dist = new Array(n).fill(Infinity);
  dist[start] = 0;

  // 1) 最多松弛 n - 1 轮，配合提前终止标志省去无效扫描
  for (let round = 0; round < n - 1; round++) {
    let updated = false;
    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        updated = true;
      }
    }
    if (!updated) break;
  }

  // 2) 第 n 轮验证：若仍有可达边可松弛，证明存在负权环
  let hasNegativeCycle = false;
  for (const [u, v, w] of edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
      hasNegativeCycle = true;
      break;
    }
  }
  return { dist, hasNegativeCycle };
}

// 运行演示与自测
const normalNegEdges = [
  [0, 1, 4],
  [0, 2, 5],
  [1, 2, -3],
  [2, 3, 2],
  [3, 1, 1],
];
const cycleEdges = [
  [0, 1, 4],
  [0, 2, 5],
  [1, 2, -3],
  [2, 3, 2],
  [3, 1, -2], // 环 1 -> 2 -> 3 -> 1 总权 = -3 < 0
];

const r1 = bellmanFord(4, normalNegEdges, 0);
const r2 = bellmanFord(4, cycleEdges, 0);
console.log("含负边无负环:", r1);
console.log("含负权环检测:", r2);
const ok =
  !r1.hasNegativeCycle &&
  r1.dist.join(",") === "0,4,1,3" &&
  r2.hasNegativeCycle === true;
console.log(ok ? "✅ 标准 Bellman-Ford 与负环检测自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface BellmanFordResult {
  dist: number[];
  hasNegativeCycle: boolean;
}

export function bellmanFord(
  n: number,
  edges: [number, number, number][],
  start: number
): BellmanFordResult {
  const dist = new Array<number>(n).fill(Infinity);
  dist[start] = 0;

  for (let round = 0; round < n - 1; round++) {
    let updated = false;
    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        updated = true;
      }
    }
    if (!updated) break;
  }

  for (const [u, v, w] of edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
      return { dist, hasNegativeCycle: true };
    }
  }
  return { dist, hasNegativeCycle: false };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BellmanFord {
    public static long[] shortestPaths(int n, int[][] edges, int start) {
        long INF = Long.MAX_VALUE / 4;
        long[] dist = new long[n];
        Arrays.fill(dist, INF);
        dist[start] = 0;

        for (int round = 0; round < n - 1; round++) {
            boolean updated = false;
            for (int[] e : edges) {
                int u = e[0], v = e[1], w = e[2];
                if (dist[u] != INF && dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    updated = true;
                }
            }
            if (!updated) break;
        }

        for (int[] e : edges) {
            int u = e[0], v = e[1], w = e[2];
            if (dist[u] != INF && dist[u] + w < dist[v]) {
                return null; // 检测到起点可达负权环
            }
        }
        return dist;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <limits>
#include <tuple>
#include <utility>
#include <vector>

std::pair<std::vector<long long>, bool> bellmanFord(
    int n, const std::vector<std::tuple<int, int, int>>& edges, int start) {
    const long long INF = std::numeric_limits<long long>::max() / 4;
    std::vector<long long> dist(n, INF);
    dist[start] = 0;

    for (int round = 0; round < n - 1; ++round) {
        bool updated = false;
        for (auto [u, v, w] : edges) {
            if (dist[u] != INF && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                updated = true;
            }
        }
        if (!updated) break;
    }

    for (auto [u, v, w] : edges) {
        if (dist[u] != INF && dist[u] + w < dist[v]) {
            return {dist, true};
        }
    }
    return {dist, false};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

import "math"

type BFEdge struct{ U, V, W int }

func BellmanFord(n int, edges []BFEdge, start int) ([]int, bool) {
	const inf = math.MaxInt / 4
	dist := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[start] = 0

	for round := 0; round < n-1; round++ {
		updated := false
		for _, e := range edges {
			if dist[e.U] != inf && dist[e.U]+e.W < dist[e.V] {
				dist[e.V] = dist[e.U] + e.W
				updated = true
			}
		}
		if !updated {
			break
		}
	}

	for _, e := range edges {
		if dist[e.U] != inf && dist[e.U]+e.W < dist[e.V] {
			return dist, true
		}
	}
	return dist, false
}
```

</details>


### 2. Upgrade to Snapshot-Cloned K-Stop Shortest Path

This is the single most common Bellman-Ford interview trap (LC 787). If you update `dist` **in place** during one round, relaxing `0 -> 1` and then `1 -> 2` in the exact same loop iteration illegally sneaks **2 edges into 1 round**! Cloning `const prev = dist.slice()` before each round—reading strictly from `prev[u]` while writing into `dist[v]`—locks every round to at most `1` additional flight hop.

![In-place dist updates illegally cascade multiple flights inside one round, whereas cloning prev enforces strictly 1 hop per round](../../../../assets/whiteboard/bellmanFord-k-stops-snapshot-en.jpg)

#### 💻 Snapshot-Cloned Bellman-Ford for K-Stop Cheapest Flights (LC 787)

<details open>
<summary><b>Python</b></summary>

```python
def find_cheapest_price(
    n: int, flights: list[tuple[int, int, int]], src: int, dst: int, k: int
) -> int:
    dist = [float("inf")] * n
    dist[src] = 0

    for _ in range(k + 1):
        prev = dist.copy()
        updated = False
        for u, v, price in flights:
            if prev[u] != float("inf") and prev[u] + price < dist[v]:
                dist[v] = prev[u] + price
                updated = True
        if not updated:
            break

    return -1 if dist[dst] == float("inf") else int(dist[dst])
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findCheapestPrice(n, flights, src, dst, k) {
  let dist = new Array(n).fill(Infinity);
  dist[src] = 0;

  // 最多中转 k 站 = 最多飞 k + 1 段航程
  for (let round = 0; round <= k; round++) {
    // 关键：拷贝上一轮快照，防止单轮内串层连飞多段！
    const prev = dist.slice();
    let updated = false;
    for (const [u, v, price] of flights) {
      if (prev[u] !== Infinity && prev[u] + price < dist[v]) {
        dist[v] = prev[u] + price;
        updated = true;
      }
    }
    if (!updated) break;
  }
  return dist[dst] === Infinity ? -1 : dist[dst];
}

// 运行演示与自测（经典 LC 787 防串层测试用例）
const flights = [
  [0, 1, 100],
  [1, 2, 100],
  [2, 0, 100],
  [1, 3, 600],
  [2, 3, 200],
];
const k1Price = findCheapestPrice(4, flights, 0, 3, 1); // 最多 2 段：0->1->3 = 700
const k2Price = findCheapestPrice(4, flights, 0, 3, 2); // 最多 3 段：0->1->2->3 = 400
const k0Price = findCheapestPrice(4, flights, 0, 3, 0); // 直飞不可达：-1

console.log("k=0 直飞:", k0Price, "| k=1 (1站中转):", k1Price, "| k=2 (2站中转):", k2Price);
const ok = k0Price === -1 && k1Price === 700 && k2Price === 400;
console.log(ok ? "✅ 防串层快照版 K 站中转最短路自测通过" : "❌ 检查快照逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function findCheapestPrice(
  n: number,
  flights: [number, number, number][],
  src: number,
  dst: number,
  k: number
): number {
  const dist = new Array<number>(n).fill(Infinity);
  dist[src] = 0;

  for (let round = 0; round <= k; round++) {
    const prev = dist.slice();
    let updated = false;
    for (const [u, v, price] of flights) {
      if (prev[u] !== Infinity && prev[u] + price < dist[v]) {
        dist[v] = prev[u] + price;
        updated = true;
      }
    }
    if (!updated) break;
  }
  return dist[dst] === Infinity ? -1 : dist[dst];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class CheapestFlightsKStops {
    public static int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
        int INF = Integer.MAX_VALUE / 4;
        int[] dist = new int[n];
        Arrays.fill(dist, INF);
        dist[src] = 0;

        for (int round = 0; round <= k; round++) {
            int[] prev = dist.clone();
            boolean updated = false;
            for (int[] f : flights) {
                int u = f[0], v = f[1], price = f[2];
                if (prev[u] != INF && prev[u] + price < dist[v]) {
                    dist[v] = prev[u] + price;
                    updated = true;
                }
            }
            if (!updated) break;
        }
        return dist[dst] == INF ? -1 : dist[dst];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <limits>
#include <tuple>
#include <vector>

int findCheapestPrice(
    int n, const std::vector<std::tuple<int, int, int>>& flights,
    int src, int dst, int k) {
    const int INF = std::numeric_limits<int>::max() / 4;
    std::vector<int> dist(n, INF);
    dist[src] = 0;

    for (int round = 0; round <= k; ++round) {
        std::vector<int> prev = dist;
        bool updated = false;
        for (auto [u, v, price] : flights) {
            if (prev[u] != INF && prev[u] + price < dist[v]) {
                dist[v] = prev[u] + price;
                updated = true;
            }
        }
        if (!updated) break;
    }
    return dist[dst] == INF ? -1 : dist[dst];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

import "math"

func FindCheapestPrice(n int, flights [][3]int, src, dst, k int) int {
	const inf = math.MaxInt / 4
	dist := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[src] = 0

	for round := 0; round <= k; round++ {
		prev := make([]int, n)
		copy(prev, dist)
		updated := false
		for _, f := range flights {
			u, v, price := f[0], f[1], f[2]
			if prev[u] != inf && prev[u]+price < dist[v] {
				dist[v] = prev[u] + price
				updated = true
			}
		}
		if !updated {
			break
		}
	}
	if dist[dst] == inf {
		return -1
	}
	return dist[dst]
}
```

</details>


## Key Variations and What to Learn Next

Need to detect a negative cycle **anywhere** in a possibly disconnected graph (not just reachable from one source)? Initialize every `dist[i] = 0` (equivalent to connecting a virtual super-source with 0-weight edges to all vertices) and run $V$ passes. For sparse all-pairs shortest paths with negative weights, **Johnson's Algorithm** runs one Bellman-Ford pass to compute vertex potentials that reweight every edge non-negatively, then launches Min-Heap Dijkstra from every vertex in $O(VE \log V)$—beating [Floyd-Warshall](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)'s $O(V^3)$ on sparse graphs.

Keep building your shortest-path mastery:

1. Study Bellman-Ford's queue-driven sibling [SPFA](https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see when queue relaxation flies and when adversarial grids break it.
2. Contrast all-pairs [Floyd-Warshall](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and non-negative [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Review [Edge List](https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Dijkstra vs. Bellman-Ford](https://algo.codefather.cn/en/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then solve LC 787 (Cheapest Flights Within K Stops).

## Curated LeetCode Practice

- [#787 Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) (Medium)
- [#743 Network Delay Time](https://leetcode.com/problems/network-delay-time/) (Medium)
- [#1334 Find the City With the Smallest Number of Neighbors at a Threshold Distance](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) (Medium)
- [#1514 Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) (Medium)

## Frequently Asked Questions

**Q: Why can Bellman-Ford handle negative edge weights while Dijkstra cannot?**

Dijkstra permanently locks the closest vertex assuming no future edge can shrink a path. Bellman-Ford never locks vertices early, systematically re-relaxing all edges up to V - 1 rounds so negative shortcuts always propagate accurately.

**Q: How does Bellman-Ford's V-th pass detect a negative-weight cycle?**

Without negative cycles, every shortest path has at most V - 1 edges and finishes converging by round V - 1. Any further decrease on round V proves a V-edge walk beat all simple paths, which by the Pigeonhole Principle contains a negative cycle.

**Q: How does Bellman-Ford detect currency exchange arbitrage?**

Profitable arbitrage means a cycle whose exchange rates multiply past 1. Taking -ln(rate) turns multiplication into addition and turns product > 1 into a negative-weight sum < 0—making arbitrage detection a direct Bellman-Ford negative-cycle check.

**Q: Why does LC 787 run K + 1 rounds and require cloning prev each round?**

At most K intermediate stops equals at most K + 1 flight edges, hence K + 1 rounds. Cloning prev before each round guarantees each pass extends paths by at most 1 edge instead of chaining multiple flights within one iteration.

**Q: Does adding early termination improve Bellman-Ford's worst-case time complexity?**

Early stop speeds up typical inputs dramatically (best case O(E)), yet worst-case time remains O(VE): ordering the edges of a V-node chain backward forces every round to advance only one hop across all V - 1 passes.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

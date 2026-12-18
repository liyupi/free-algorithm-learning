# Floyd-Warshall (Floyd-Warshall 全源最短路)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The Floyd-Warshall algorithm computes shortest paths between every pair of vertices in a weighted graph using a concise 5-line dynamic programming triple loop. Operating directly on a 2D distance matrix, it handles negative edge weights naturally and detects negative cycles in one diagonal check.

Its standout strengths are tiny code footprint and instant $O(1)$ all-pairs lookups after preprocessing, traded against $O(V^3)$ runtime and $O(V^2)$ memory—making it ideal for dense backbone graphs up to a few hundred nodes.

Production engineering relies on Floyd-Warshall for multi-region cloud latency matrices, hub-to-hub logistics cost tables, transitive closure in dependency or RBAC graphs, and currency arbitrage cycle detection.

If you are learning all-pairs shortest paths for the first time, anchor on one golden rule: the intermediate vertex $k$ must be the outermost loop. Once you see why unlocking relay nodes one by one preserves DP subproblems, path reconstruction and transitive closure fall right into place.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V³)` | `O(V²)` | `O(V³)` |

![Floyd-Warshall Whiteboard Diagram](../../../../assets/whiteboard/floydWarshall-en.jpg)

## Starting From a City Rail Transfer Table

Suppose a team of engineers lives across `4` cities—`0`, `1`, `2`, and `3`—and wants one master table listing the cheapest fare between **every** pair of cities. Direct tickets can be pricey or missing altogether: flying straight from `0` to `3` might cost `12`, whereas hopping `0 → 1 → 2 → 3` costs only `3 + 2 + 4 = 9`.

Computing the shortest distance between **all pairs of vertices** at once is the **All-Pairs Shortest Paths (APSP)** problem, and **Floyd-Warshall** solves it with one of the cleanest dynamic programming recurrences in computer science.

## Why Intermediate Vertex k Must Be the Outermost Loop

At first glance, Floyd-Warshall looks like three tiny nested loops around a single `min` call, yet it is a rock-solid DP formulation. Define $dp[k][i][j]$ as the shortest distance from `i` to `j` when **intermediate hops are restricted to vertices `{0, 1, ..., k}`**.

![Outer-loop k builds dist(0)(2)=5 before dist(0)(3)=9, whereas inner-loop k sees stale ∞ and fails](../../../../assets/whiteboard/floydWarshall-k-outer-loop-en.jpg)

When we unlock vertex `k` as a new legal relay, the best path from `i` to `j` either avoids `k` (keeping $dp[k - 1][i][j]$) or detours through `k` ($dp[k - 1][i][k] + dp[k - 1][k][j]$):

$$dp[k][i][j] = \min\Big(dp[k - 1][i][j],\; dp[k - 1][i][k] + dp[k - 1][k][j]\Big)$$

Assuming no negative cycle exists, a shortest path from `i` to `k` never needs to pass through `k` itself, so `dist[i][k]` and `dist[k][j]` never change during phase `k`. That lets us drop the first dimension and update one 2D matrix `dist[i][j]` in place, cutting memory from $O(V^3)$ down to $O(V^2)$.

This also explains the classic interview trap: **what breaks if you swap loop order to `i → j → k`?** Test it on `0 → 1 (3)`, `1 → 2 (2)`, `2 → 3 (4)`, and direct `0 → 3 (12)`. When the inner loop evaluates `i = 0, j = 3` and tries relay `k = 2`, it checks `dist[0][2] + dist[2][3]`. Because pair `(0, 2)` has not been processed yet, `dist[0][2]` is still $\infty$! Thus `dist[0][3]` misses the 3-hop path permanently and stays stuck at `12`.

**Keeping `k` on the outside enforces topological DP order: all subpaths using `{0..k-1}` finish first, so combining them across `k` always sees optimal prefixes and suffixes.**

## Step-by-Step Matrix Trace Across Four Vertices

Trace a 4-node directed graph with edges `0 → 1 (3)`, `0 → 3 (12)`, `1 → 2 (2)`, `2 → 3 (4)`, and negative edge `3 → 1 (-3)` (no negative cycle):

| Phase | Unlocked Relay | Relaxed Pairs | Before | After & Path Discovered |
| --- | --- | --- | --- | --- |
| Init | Direct edges only | Diagonal = `0`, non-edges = $\infty$ | Direct weights | `dist[0][3] = 12`, `dist[0][2] = ∞` |
| `k = 0` | Via `0` | No incoming edges to `0` | Unchanged | No updates |
| `k = 1` | Via `1` | `0 → 2` and `3 → 2` via `1` | $\infty$ / $\infty$ | `dist[0][2] = 5`, `dist[3][2] = -1` |
| `k = 2` | Via `2` | `0 → 3` and `1 → 3` via `2` | `12` / $\infty$ | `dist[0][3] = 9`, `dist[1][3] = 6` |
| `k = 3` | Via `3` | Check all paths through `3` | No shorter path | `dist[i][i] == 0` confirms no negative cycle |

Notice how `k = 1` builds `dist[0][2] = 5` right before `k = 2` consumes it to tighten `dist[0][3]` from `12` down to `9`. And if edge `3 → 1` had weight `-7`, cycle `1 → 2 → 3 → 1` would sum to `-1`, immediately showing up as `dist[1][1] < 0` on the diagonal—an effortless built-in negative-cycle detector.

## Path Reconstruction and Complexity Trade-Offs

To reconstruct actual routes instead of just numbers, maintain a companion next-hop table `next[i][j]`. Initialize `next[i][j] = j` for every direct edge `(i, j)`. Whenever `dist[i][k] + dist[k][j] < dist[i][j]`, set `next[i][j] = next[i][k]`—meaning the first step from `i` toward `j` now follows the first step toward `k`. Afterwards, walk `cur = next[cur][v]` until reaching `v`.

![Walking next(cur)(target) reconstructs full paths hop-by-hop while dist(i)(i) < 0 flags negative cycles](../../../../assets/whiteboard/floydWarshall-next-hop-en.jpg)

| Algorithm | Scope | Negative Edges | Time | Space | Sweet Spot |
| --- | --- | --- | --- | --- | --- |
| Floyd-Warshall | All-Pairs | Yes (+ neg cycle) | $O(V^3)$ | $O(V^2)$ | Dense graphs `V ≤ 400`, O(1) lookup tables, transitive closure |
| `V` × Dijkstra | All-Pairs | No | $O(V E \log V)$ | $O(V^2)$ | Sparse non-negative graphs |
| `V` × Bellman-Ford | All-Pairs | Yes | $O(V^2 E)$ | $O(V^2)$ | Tiny sparse negative-edge graphs |
| Johnson's Algorithm | All-Pairs | Yes | $O(V^2 \log V + VE)$ | $O(V^2)$ | Large sparse graphs with negative edges |

At `V = 300`, $V^3$ is only 27 million cache-friendly row scans—finishing in tens of milliseconds in C++ or Go. Once `V` hits several thousand, $O(V^3)$ explodes and sparse-graph algorithms take over.

## Where Floyd-Warshall Shines in Real Engineering

**Cloud Multi-Region & CDN Backbone Probes** maintain latency tables across `50–250` global POPs. Because direct submarine links occasionally congest, Floyd-Warshall computes optimal relay hops and next-hop forwarding entries in milliseconds for instant $O(1)$ lookups.

**Logistics Hub-to-Hub Freight Matrices** precompute cheapest shipping cost and transit time across a few hundred national distribution hubs so dispatch services evaluate multi-leg pairings without repeated graph searches.

**Transitive Closure in Service & RBAC Audits** swaps `+` and `min` for boolean `&&` and `||` (Warshall's algorithm) to check whether microservice A transitively reaches sensitive database D or whether role inheritance forms privilege cycles.

**Foreign Exchange Arbitrage Detection** converts multiplicative exchange rates `r` into additive weights `-log(r)`; any currency with `dist[i][i] < 0` after Floyd-Warshall reveals a profitable arbitrage loop.

## Comparing Floyd-Warshall, Dijkstra, and Bellman-Ford

Choose [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for single-source non-negative routing or large sparse graphs; even repeated `V` times, Dijkstra wins big when $E \ll V^2$, whereas Floyd-Warshall wins on dense small graphs and negative weights—see our [Floyd vs. Dijkstra Guide](https://algo.codefather.cn/en/compare/floyd-vs-dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Compare with [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [SPFA](https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when you only need distances from a single source with negative edges, and review [Adjacency Matrix](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for the underlying grid trade-offs.

## Build Core Floyd-Warshall, Then Add Path Reconstruction & Transitive Closure

Watch out for integer overflow in strongly typed languages: never set `INF = INT_MAX`, or `dist[i][k] + dist[k][j]` will wrap into a negative number! Guard both terms against `INF` and use a safe ceiling like `1e9`.

### 1. Core 5-Line All-Pairs Shortest Paths & Negative-Cycle Check

#### 💻 Core 5-Line Floyd-Warshall & Negative-Cycle Detection

<details open>
<summary><b>Python</b></summary>

```python
INF = 10**9

def floyd_warshall(n: int, edges: list[tuple[int, int, int]]) -> tuple[list[list[int]], bool]:
    dist = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    for u, v, w in edges:
        if w < dist[u][v]:
            dist[u][v] = w

    # Intermediate vertex k must be the outermost loop
    for k in range(n):
        for i in range(n):
            if dist[i][k] == INF:
                continue
            dik = dist[i][k]
            for j in range(n):
                if dist[k][j] == INF:
                    continue
                cand = dik + dist[k][j]
                if cand < dist[i][j]:
                    dist[i][j] = cand

    has_neg_cycle = any(dist[i][i] < 0 for i in range(n))
    return dist, has_neg_cycle


if __name__ == "__main__":
    d1, neg1 = floyd_warshall(4, [(0, 1, 3), (0, 3, 12), (1, 2, 2), (2, 3, 4), (3, 1, -3)])
    assert not neg1 and d1[0][3] == 9 and d1[3][2] == -1
    _, neg2 = floyd_warshall(4, [(0, 1, 3), (1, 2, 2), (2, 3, 4), (3, 1, -7)])
    assert neg2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function floydWarshall(n, edges) {
  const INF = 1e9;
  const dist = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF))
  );

  for (const [u, v, w] of edges) {
    if (w < dist[u][v]) dist[u][v] = w;
  }

  // 中转点 k 必须在最外层循环
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === INF) continue;
      for (let j = 0; j < n; j++) {
        if (dist[k][j] === INF) continue;
        const cand = dist[i][k] + dist[k][j];
        if (cand < dist[i][j]) dist[i][j] = cand;
      }
    }
  }

  let hasNegativeCycle = false;
  for (let i = 0; i < n; i++) {
    if (dist[i][i] < 0) {
      hasNegativeCycle = true;
      break;
    }
  }
  return { dist, hasNegativeCycle };
}

// 1. 含负权边但无负环的 4 城图
const res1 = floydWarshall(4, [
  [0, 1, 3],
  [0, 3, 12],
  [1, 2, 2],
  [2, 3, 4],
  [3, 1, -3],
]);
if (res1.hasNegativeCycle) throw new Error("Unexpected negative cycle");
if (res1.dist[0][3] !== 9 || res1.dist[3][2] !== -1) {
  throw new Error("Wrong shortest distance");
}

// 2. 含负权环（1 -> 2 -> 3 -> 1 权值和为 -1）
const res2 = floydWarshall(4, [
  [0, 1, 3],
  [1, 2, 2],
  [2, 3, 4],
  [3, 1, -7],
]);
if (!res2.hasNegativeCycle) throw new Error("Failed to detect negative cycle");

console.log("0->3 最短距离:", res1.dist[0][3], "| 3->2 最短距离:", res1.dist[3][2]);
console.log("负环检测通过:", res2.hasNegativeCycle);
console.log("✅ floyd-core self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface FloydResult {
  dist: number[][];
  hasNegativeCycle: boolean;
}

export function floydWarshall(
  n: number,
  edges: Array<[number, number, number]>
): FloydResult {
  const INF = 1e9;
  const dist: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF))
  );

  for (const [u, v, w] of edges) {
    if (w < dist[u][v]) dist[u][v] = w;
  }

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === INF) continue;
      for (let j = 0; j < n; j++) {
        if (dist[k][j] === INF) continue;
        const cand = dist[i][k] + dist[k][j];
        if (cand < dist[i][j]) dist[i][j] = cand;
      }
    }
  }

  let hasNegativeCycle = false;
  for (let i = 0; i < n; i++) {
    if (dist[i][i] < 0) {
      hasNegativeCycle = true;
      break;
    }
  }
  return { dist, hasNegativeCycle };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class FloydWarshallCore {
    static final int INF = 1_000_000_000;

    public static int[][] solve(int n, int[][] edges) {
        int[][] dist = new int[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(dist[i], INF);
            dist[i][i] = 0;
        }
        for (int[] e : edges) {
            dist[e[0]][e[1]] = Math.min(dist[e[0]][e[1]], e[2]);
        }

        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                if (dist[i][k] == INF) continue;
                for (int j = 0; j < n; j++) {
                    if (dist[k][j] == INF) continue;
                    int cand = dist[i][k] + dist[k][j];
                    if (cand < dist[i][j]) dist[i][j] = cand;
                }
            }
        }
        return dist;
    }

    public static boolean hasNegativeCycle(int[][] dist) {
        for (int i = 0; i < dist.length; i++) {
            if (dist[i][i] < 0) return true;
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
#include <tuple>

struct FloydResult {
    std::vector<std::vector<int>> dist;
    bool hasNegativeCycle;
};

FloydResult floydWarshall(int n, const std::vector<std::tuple<int, int, int>>& edges) {
    const int INF = 1e9;
    std::vector<std::vector<int>> dist(n, std::vector<int>(n, INF));
    for (int i = 0; i < n; ++i) dist[i][i] = 0;
    for (auto [u, v, w] : edges) {
        dist[u][v] = std::min(dist[u][v], w);
    }

    for (int k = 0; k < n; ++k) {
        for (int i = 0; i < n; ++i) {
            if (dist[i][k] == INF) continue;
            for (int j = 0; j < n; ++j) {
                if (dist[k][j] == INF) continue;
                dist[i][j] = std::min(dist[i][j], dist[i][k] + dist[k][j]);
            }
        }
    }

    bool neg = false;
    for (int i = 0; i < n; ++i) {
        if (dist[i][i] < 0) {
            neg = true;
            break;
        }
    }
    return {dist, neg};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

const inf = 1_000_000_000

func FloydWarshall(n int, edges [][3]int) ([][]int, bool) {
	dist := make([][]int, n)
	for i := 0; i < n; i++ {
		dist[i] = make([]int, n)
		for j := 0; j < n; j++ {
			if i != j {
				dist[i][j] = inf
			}
		}
	}
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		if w < dist[u][v] {
			dist[u][v] = w
		}
	}

	for k := 0; k < n; k++ {
		for i := 0; i < n; i++ {
			if dist[i][k] == inf {
				continue
			}
			for j := 0; j < n; j++ {
				if dist[k][j] == inf {
					continue
				}
				if cand := dist[i][k] + dist[k][j]; cand < dist[i][j] {
					dist[i][j] = cand
				}
			}
		}
	}

	for i := 0; i < n; i++ {
		if dist[i][i] < 0 {
			return dist, true
		}
	}
	return dist, false
}
```

</details>


### 2. Upgrade With Next-Hop Path Reconstruction & Warshall Transitive Closure

#### 💻 Next-Hop Path Reconstruction & Warshall Transitive Closure

<details open>
<summary><b>Python</b></summary>

```python
INF = 10**9

def floyd_with_paths(n: int, edges: list[tuple[int, int, int]]):
    dist = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    nxt = [[i if i == j else -1 for j in range(n)] for i in range(n)]

    for u, v, w in edges:
        if w < dist[u][v]:
            dist[u][v] = w
            nxt[u][v] = v

    for k in range(n):
        for i in range(n):
            if dist[i][k] == INF:
                continue
            for j in range(n):
                if dist[k][j] == INF:
                    continue
                cand = dist[i][k] + dist[k][j]
                if cand < dist[i][j]:
                    dist[i][j] = cand
                    nxt[i][j] = nxt[i][k]

    def reconstruct(u: int, v: int) -> list[int]:
        if nxt[u][v] == -1:
            return []
        path = [u]
        cur = u
        while cur != v:
            cur = nxt[cur][v]
            path.append(cur)
        return path

    return dist, reconstruct


def transitive_closure(n: int, edges: list[tuple[int, int]]) -> list[list[bool]]:
    reach = [[i == j for j in range(n)] for i in range(n)]
    for u, v in edges:
        reach[u][v] = True
    for k in range(n):
        for i in range(n):
            if not reach[i][k]:
                continue
            for j in range(n):
                if reach[k][j]:
                    reach[i][j] = True
    return reach


if __name__ == "__main__":
    dist, recon = floyd_with_paths(4, [(0, 1, 3), (0, 3, 12), (1, 2, 2), (2, 3, 4)])
    assert dist[0][3] == 9 and recon(0, 3) == [0, 1, 2, 3]
    tc = transitive_closure(4, [(0, 1), (1, 2), (2, 3)])
    assert tc[0][3] and not tc[3][0]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function floydWithPaths(n, edges) {
  const INF = 1e9;
  const dist = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF))
  );
  const next = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? i : -1))
  );

  for (const [u, v, w] of edges) {
    if (w < dist[u][v]) {
      dist[u][v] = w;
      next[u][v] = v;
    }
  }

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === INF) continue;
      for (let j = 0; j < n; j++) {
        if (dist[k][j] === INF) continue;
        const cand = dist[i][k] + dist[k][j];
        if (cand < dist[i][j]) {
          dist[i][j] = cand;
          next[i][j] = next[i][k];
        }
      }
    }
  }

  function reconstructPath(u, v) {
    if (next[u][v] === -1) return [];
    const path = [u];
    let cur = u;
    while (cur !== v) {
      cur = next[cur][v];
      path.push(cur);
    }
    return path;
  }

  return { dist, reconstructPath };
}

function transitiveClosure(n, edges) {
  const reach = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => i === j)
  );
  for (const [u, v] of edges) reach[u][v] = true;
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (!reach[i][k]) continue;
      for (let j = 0; j < n; j++) {
        if (reach[k][j]) reach[i][j] = true;
      }
    }
  }
  return reach;
}

const edges = [
  [0, 1, 3],
  [0, 3, 12],
  [1, 2, 2],
  [2, 3, 4],
];
const { dist, reconstructPath } = floydWithPaths(4, edges);
const route = reconstructPath(0, 3);
if (dist[0][3] !== 9 || route.join("->") !== "0->1->2->3") {
  throw new Error("Path reconstruction mismatch");
}

const reach = transitiveClosure(4, [[0, 1], [1, 2], [2, 3]]);
if (!reach[0][3] || reach[3][0]) throw new Error("Transitive closure mismatch");

console.log("最优路径:", route.join(" -> "), "| 总费用:", dist[0][3]);
console.log("0 能否间接到达 3:", reach[0][3], "| 3 能否到达 0:", reach[3][0]);
console.log("✅ floyd-path-closure self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function floydWithPaths(
  n: number,
  edges: Array<[number, number, number]>
) {
  const INF = 1e9;
  const dist: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF))
  );
  const next: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? i : -1))
  );

  for (const [u, v, w] of edges) {
    if (w < dist[u][v]) {
      dist[u][v] = w;
      next[u][v] = v;
    }
  }

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === INF) continue;
      for (let j = 0; j < n; j++) {
        if (dist[k][j] === INF) continue;
        const cand = dist[i][k] + dist[k][j];
        if (cand < dist[i][j]) {
          dist[i][j] = cand;
          next[i][j] = next[i][k];
        }
      }
    }
  }

  const reconstructPath = (u: number, v: number): number[] => {
    if (next[u][v] === -1) return [];
    const path = [u];
    let cur = u;
    while (cur !== v) {
      cur = next[cur][v];
      path.push(cur);
    }
    return path;
  };

  return { dist, reconstructPath };
}

export function transitiveClosure(n: number, edges: Array<[number, number]>): boolean[][] {
  const reach: boolean[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => i === j)
  );
  for (const [u, v] of edges) reach[u][v] = true;
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (!reach[i][k]) continue;
      for (let j = 0; j < n; j++) {
        if (reach[k][j]) reach[i][j] = true;
      }
    }
  }
  return reach;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class FloydPathAndClosure {
    static final int INF = 1_000_000_000;

    public static List<Integer> shortestPath(int n, int[][] edges, int start, int target) {
        int[][] dist = new int[n][n];
        int[][] next = new int[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(dist[i], INF);
            Arrays.fill(next[i], -1);
            dist[i][i] = 0;
            next[i][i] = i;
        }
        for (int[] e : edges) {
            if (e[2] < dist[e[0]][e[1]]) {
                dist[e[0]][e[1]] = e[2];
                next[e[0]][e[1]] = e[1];
            }
        }
        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                if (dist[i][k] == INF) continue;
                for (int j = 0; j < n; j++) {
                    if (dist[k][j] == INF) continue;
                    int cand = dist[i][k] + dist[k][j];
                    if (cand < dist[i][j]) {
                        dist[i][j] = cand;
                        next[i][j] = next[i][k];
                    }
                }
            }
        }
        List<Integer> path = new ArrayList<>();
        if (next[start][target] == -1) return path;
        for (int cur = start; cur != target; cur = next[cur][target]) {
            path.add(cur);
        }
        path.add(target);
        return path;
    }

    public static boolean[][] transitiveClosure(int n, int[][] edges) {
        boolean[][] reach = new boolean[n][n];
        for (int i = 0; i < n; i++) reach[i][i] = true;
        for (int[] e : edges) reach[e[0]][e[1]] = true;
        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                if (!reach[i][k]) continue;
                for (int j = 0; j < n; j++) {
                    if (reach[k][j]) reach[i][j] = true;
                }
            }
        }
        return reach;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <tuple>

struct FloydRouter {
    static constexpr int INF = 1e9;
    std::vector<std::vector<int>> dist, next;

    FloydRouter(int n, const std::vector<std::tuple<int, int, int>>& edges)
        : dist(n, std::vector<int>(n, INF)), next(n, std::vector<int>(n, -1)) {
        for (int i = 0; i < n; ++i) {
            dist[i][i] = 0;
            next[i][i] = i;
        }
        for (auto [u, v, w] : edges) {
            if (w < dist[u][v]) {
                dist[u][v] = w;
                next[u][v] = v;
            }
        }
        for (int k = 0; k < n; ++k) {
            for (int i = 0; i < n; ++i) {
                if (dist[i][k] == INF) continue;
                for (int j = 0; j < n; ++j) {
                    if (dist[k][j] == INF) continue;
                    int cand = dist[i][k] + dist[k][j];
                    if (cand < dist[i][j]) {
                        dist[i][j] = cand;
                        next[i][j] = next[i][k];
                    }
                }
            }
        }
    }

    std::vector<int> path(int u, int v) const {
        if (next[u][v] == -1) return {};
        std::vector<int> res{u};
        while (u != v) {
            u = next[u][v];
            res.push_back(u);
        }
        return res;
    }
};

std::vector<std::vector<bool>> transitiveClosure(
    int n, const std::vector<std::pair<int, int>>& edges
) {
    std::vector<std::vector<bool>> reach(n, std::vector<bool>(n, false));
    for (int i = 0; i < n; ++i) reach[i][i] = true;
    for (auto [u, v] : edges) reach[u][v] = true;
    for (int k = 0; k < n; ++k) {
        for (int i = 0; i < n; ++i) {
            if (!reach[i][k]) continue;
            for (int j = 0; j < n; ++j) {
                if (reach[k][j]) reach[i][j] = true;
            }
        }
    }
    return reach;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func FloydWithPaths(n int, edges [][3]int) ([][]int, [][]int) {
	const inf = 1_000_000_000
	dist := make([][]int, n)
	next := make([][]int, n)
	for i := 0; i < n; i++ {
		dist[i] = make([]int, n)
		next[i] = make([]int, n)
		for j := 0; j < n; j++ {
			if i == j {
				next[i][j] = i
			} else {
				dist[i][j] = inf
				next[i][j] = -1
			}
		}
	}
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		if w < dist[u][v] {
			dist[u][v] = w
			next[u][v] = v
		}
	}
	for k := 0; k < n; k++ {
		for i := 0; i < n; i++ {
			if dist[i][k] == inf {
				continue
			}
			for j := 0; j < n; j++ {
				if dist[k][j] == inf {
					continue
				}
				if cand := dist[i][k] + dist[k][j]; cand < dist[i][j] {
					dist[i][j] = cand
					next[i][j] = next[i][k]
				}
			}
		}
	}
	return dist, next
}

func ReconstructPath(next [][]int, u, v int) []int {
	if next[u][v] == -1 {
		return nil
	}
	path := []int{u}
	for u != v {
		u = next[u][v]
		path = append(path, u)
	}
	return path
}

func TransitiveClosure(n int, edges [][2]int) [][]bool {
	reach := make([][]bool, n)
	for i := 0; i < n; i++ {
		reach[i] = make([]bool, n)
		reach[i][i] = true
	}
	for _, e := range edges {
		reach[e[0]][e[1]] = true
	}
	for k := 0; k < n; k++ {
		for i := 0; i < n; i++ {
			if !reach[i][k] {
				continue
			}
			for j := 0; j < n; j++ {
				if reach[k][j] {
					reach[i][j] = true
				}
			}
		}
	}
	return reach
}
```

</details>


## Classic Variants & What to Learn Next

Swap the semiring operators inside the same triple loop to unlock **Transitive Closure** (`||` / `&&`), **Minimax Bottleneck Paths** (`min(dist[i][j], max(dist[i][k], dist[k][j]))`), **Minimum-Weight Cycles** in $O(V^3)$ (checking `dist[i][j] + w[i][k] + w[k][j]` right before phase `k`), and **$O(V^2)$ Incremental Edge Insertion** (updating all `(i, j)` via one new edge `(u, v)` without rerunning $O(V^3)$).

Continue your graph journey from here:

1. Revisit [Adjacency Matrix](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to cement dense-graph memory layout intuition.
2. Contrast blind matrix relaxation with goal-guided [A* Search](https://algo.codefather.cn/en/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice **LeetCode 1334** and **LeetCode 2976** below to make the `k`-outermost triple loop second nature.

## Curated LeetCode Practice

- [#1334 Find the City With the Smallest Number of Neighbors at a Threshold Distance](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) (Medium)
- [#2976 Minimum Cost to Convert String I](https://leetcode.com/problems/minimum-cost-to-convert-string-i/) (Medium)
- [#1462 Course Schedule IV](https://leetcode.com/problems/course-schedule-iv/) (Medium)
- [#399 Evaluate Division](https://leetcode.com/problems/evaluate-division/) (Medium)

## Frequently Asked Questions

**Q: Can Floyd-Warshall handle negative edge weights, and what happens if there is a negative cycle?**

Yes—it computes exact shortest paths with negative edge weights as long as no negative cycle exists. If a negative cycle is present, shortest paths are undefined and every vertex on that cycle ends with dist[i][i] < 0.

**Q: Does compressing Floyd-Warshall's 3D DP into an in-place 2D matrix overwrite values still needed in phase k?**

No—without negative cycles, a shortest path to or from k never visits k as an intermediate node, so dist[i][k] and dist[k][j] remain identical before and after phase k.

**Q: Up to roughly how many vertices is Floyd-Warshall practical?**

Up to roughly 400–500 vertices. At V = 400, V³ is ~64M cache-friendly integer operations, finishing in milliseconds to a fraction of a second. Past V = 1,000, sparse-graph algorithms like repeated Dijkstra or Johnson's algorithm are much faster.

**Q: How can Floyd-Warshall also count the number of shortest paths between every pair?**

Maintain a companion ways[i][j] count matrix initialized to 1 on direct edges. When a strictly shorter route through k is found, set ways[i][j] = ways[i][k] * ways[k][j]; when an equal-length route is found (with k != i and k != j), add ways[i][k] * ways[k][j] into ways[i][j].

**Q: How does Floyd-Warshall differ between undirected and directed graphs?**

The triple loop itself is identical. Only initialization differs: directed edges update dist[u][v] alone, while undirected edges symmetrically update both dist[u][v] and dist[v][u] (taking min if parallel edges exist).

**Q: Why is Floyd-Warshall the go-to choice for alphabet transformation problems like LeetCode 2976?**

Because the alphabet has only V = 26 vertices—26³ is just 17,576 iterations, finishing in microseconds and giving O(1) lookup for every character in a 100k-length string.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

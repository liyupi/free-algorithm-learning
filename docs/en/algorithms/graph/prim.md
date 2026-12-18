# Prim's MST (Prim 最小生成树)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Prim's algorithm constructs a Minimum Spanning Tree (MST) by growing one single connected tree outward vertex by vertex. Starting from any seed vertex, each iteration pulls in the outside vertex with the cheapest single edge crossing into the current tree, then updates the cheapest known bridge for its remaining neighbors until all $V$ vertices join.

Its standout engineering strength is dual-mode scalability: on dense or complete graphs ($E \approx V^2$), the plain array version runs in $O(V^2)$ time and $O(V)$ extra space without ever sorting or materializing edges; on sparse graphs, a binary min-heap variant runs in $O(E \log V)$.

Dense PCB pin routing, Euclidean/Manhattan point-cloud wiring, origin-rooted broadcast overlay trees, and wireless sensor mesh networks all lean heavily on Prim's algorithm.

The #1 intuition for beginners: Prim looks almost identical to Dijkstra except for one crucial line—Dijkstra minimizes cumulative distance from the single source, whereas Prim minimizes the single cheapest bridge to anywhere inside the already-grown tree.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(E log V)` | `O(V)` | `O(E log V)` |

![Prim's MST Whiteboard Diagram](../../../../assets/whiteboard/prim-en.jpg)

## Growing a Network Outward Like a Snowball

Back to wiring `5` campus buildings (`0..4`) at minimum total fiber cost. While [Kruskal's Algorithm](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) sorts every edge globally and stitches disconnected fragments together, **Prim's Algorithm** grows one single connected territory outward from a starting hub.

Seed vertex `0` into the connected territory $S$. In every round, inspect all single cables bridging $S$ to outside vertices $V \setminus S$, pull in the outside vertex with the **cheapest bridge**, and refresh the cheapest bridge cost `minEdge[v]` for every remaining outside neighbor of that newly added building. After `V` rounds, every building joins one global Minimum Spanning Tree—backed by the exact same **Cut Property**.

## One Single Line Separates Prim From Dijkstra

Prim and [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) look nearly identical in code, yet one relaxation line separates them completely:

![3-node triangle counterexample: Dijkstra's dist(u)+w totals 10 vs. Prim's single bridge w totaling 7](../../../../assets/whiteboard/prim-vs-dijkstra-relax-en.jpg)

- **Dijkstra** tracks `dist[v]` (cumulative path length from a **single fixed source**): `if (dist[u] + w < dist[v]) dist[v] = dist[u] + w`.
- **Prim** tracks `minEdge[v]` (the single cheapest edge from `v` to **anywhere inside the already-built tree**): `if (w < minEdge[v]) minEdge[v] = w`.

Test both on a 3-node triangle `0-1 (5)`, `0-2 (5)`, `1-2 (2)` starting at `0`. Dijkstra picks `0-1` and `0-2` (Shortest-Path Tree total `10`) because `0→2` directly beats `0→1→2 = 7`. Prim absorbs `0-1 (5)`, sees vertex `2` can attach to `{0, 1}` via `1-2` for just `2`, and builds an MST of total cost `7`.

## Step-by-Step Trace on Five Buildings

Running Prim from vertex `0` on edges `(0,1,2), (0,2,5), (0,3,8), (1,2,4), (1,4,6), (2,3,3), (3,4,7)`:

| Round | Added Vertex | Bridge & Cost | Updated `minEdge[0..4]` | Territory $S$ | Running Cost |
| --- | --- | --- | --- | --- | --- |
| Init | — | `minEdge[0] = 0` | `[0, ∞, ∞, ∞, ∞]` | `∅` | `0` |
| 1 | `0` | Seed (`0`) | `[✓, 2(0), 5(0), 8(0), ∞]` | `{0}` | `0` |
| 2 | `1` | `0-1` (`2`) | `[✓, ✓, 4(1), 8(0), 6(1)]` | `{0, 1}` | `2` |
| 3 | `2` | `1-2` (`4`) | `[✓, ✓, ✓, 3(2), 6(1)]` | `{0, 1, 2}` | `6` |
| 4 | `3` | `2-3` (`3`) | `[✓, ✓, ✓, ✓, 6(1)]` | `{0, 1, 2, 3}` | `9` |
| 5 | `4` | `1-4` (`6`) | `[✓, ✓, ✓, ✓, ✓]` | `{0, 1, 2, 3, 4}` | `15` |

## Choosing Dense $O(V^2)$ Array Prim vs. Sparse $O(E \log V)$ Heap Prim

Prim shines uniquely because it adapts cleanly to graph density:

![Dense complete graphs win with zero-edge O(V²) array scan vs. sparse graphs winning with O(E log V) heap](../../../../assets/whiteboard/prim-dense-vs-heap-en.jpg)

On **dense or complete graphs** (such as `1,000` 2D points in LeetCode 1584 yielding ~500k implicit edges), materializing and sorting all edges for Kruskal costs $O(V^2 \log V)$ time and megabytes of RAM. **Array Prim** simply scans a length-$V$ `minEdge` array each round and computes coordinates on the fly—strict **$O(V^2)$ time and $O(V)$ space** with zero edge allocations!

On **large sparse graphs** (e.g., 100k vertices, 300k edges), $O(V^2)$ is too slow, so pairing an [Adjacency List](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with a [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) drops runtime to **$O(E \log V)$**.

| MST Implementation | Time Complexity | Extra Space | Sweet Spot |
| --- | --- | --- | --- |
| Array Prim (Dense / Implicit) | $O(V^2)$ | $O(V)$ | Dense / complete graphs & coordinate point clouds ($E \approx V^2$) |
| Binary-Heap Prim (Adj List) | $O(E \log V)$ | $O(V + E)$ | Sparse graphs grown incrementally from one root |
| Fibonacci-Heap Prim (Theory) | $O(E + V \log V)$ | $O(V)$ | Theoretical bound; high pointer overhead in practice |
| [Kruskal + Union-Find](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(E \log E)$ | $O(V)$ | Sparse graphs, raw edge lists, K-clustering |

## Where Prim Powers Real-World Engineering

**EDA & PCB Pin Routing** estimates rectilinear wirelength over dense same-net pins using $O(V^2)$ implicit-coordinate Prim without allocating $O(V^2)$ edge structs.

**Origin-Rooted Live-Stream & Multicast Overlay Trees** grow low-latency fan-out trees outward from an ingest server, matching Prim's single-root expansion naturally.

**Wireless Sensor Mesh Networks (WSN)** iteratively attach battery-constrained field sensors to the gateway backbone along minimum-attenuation radio links.

**Randomized Prim Dungeon Generation** picks a random frontier wall outward from the player spawn to carve organic, radially branching game mazes.

## Prim vs. Kruskal Quick Decision Rule

Dense adjacency matrix or all-pairs coordinates? Reach for 25-line $O(V^2)$ array Prim. Sparse edge list input? Reach for Union-Find Kruskal. Review the full breakdown in [Prim vs. Kruskal](https://algo.codefather.cn/en/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Dense $O(V^2)$ Array Prim, Then Sparse $O(E \log V)$ Heap Prim

In Heap Prim, **never mark a neighbor visited when pushing it into the heap**—a cheaper bridge might arrive before it pops. Only mark `visited[u] = true` upon popping from the min-heap.

### 1. Dense-Graph $O(V^2)$ Array Prim With Tree-Edge Reconstruction

#### 💻 Dense-Graph O(V²) Array Prim & Implicit Point-Cloud MST

<details open>
<summary><b>Python</b></summary>

```python
INF = 10**9

def prim_dense(n: int, matrix: list[list[int]]) -> tuple[bool, int, list[tuple[int, int, int]]]:
    min_edge = [INF] * n
    parent = [-1] * n
    visited = [False] * n
    min_edge[0] = 0
    total = 0
    mst: list[tuple[int, int, int]] = []

    for _ in range(n):
        u = -1
        for i in range(n):
            if not visited[i] and (u == -1 or min_edge[i] < min_edge[u]):
                u = i
        if u == -1 or min_edge[u] == INF:
            return False, -1, []
        visited[u] = True
        total += min_edge[u]
        if parent[u] != -1:
            mst.append((parent[u], u, min_edge[u]))
        for v in range(n):
            if not visited[v] and matrix[u][v] < min_edge[v]:
                min_edge[v] = matrix[u][v]
                parent[v] = u
    return True, total, mst


def min_cost_connect_points(points: list[tuple[int, int]]) -> int:
    n = len(points)
    min_edge = [INF] * n
    visited = [False] * n
    min_edge[0] = 0
    total = 0
    for _ in range(n):
        u = min((i for i in range(n) if not visited[i]), key=lambda i: min_edge[i])
        visited[u] = True
        total += min_edge[u]
        ux, uy = points[u]
        for v in range(n):
            if not visited[v]:
                d = abs(ux - points[v][0]) + abs(uy - points[v][1])
                if d < min_edge[v]:
                    min_edge[v] = d
    return total


if __name__ == "__main__":
    mat = [
        [0, 2, 5, 8, INF],
        [2, 0, 4, INF, 6],
        [5, 4, 0, 3, INF],
        [8, INF, 3, 0, 7],
        [INF, 6, INF, 7, 0],
    ]
    ok, cost, edges = prim_dense(5, mat)
    assert ok and cost == 15 and len(edges) == 4
    assert min_cost_connect_points([(0, 0), (2, 2), (3, 10), (5, 2), (7, 0)]) == 20
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function primDense(n, matrix) {
  const INF = 1e9;
  const minEdge = new Array(n).fill(INF);
  const parent = new Array(n).fill(-1);
  const visited = new Array(n).fill(false);

  minEdge[0] = 0;
  let totalCost = 0;
  const mstEdges = [];

  for (let round = 0; round < n; round++) {
    // 1. 线性扫描找到距离当前树最近的未访问顶点
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!visited[i] && (u === -1 || minEdge[i] < minEdge[u])) {
        u = i;
      }
    }
    if (u === -1 || minEdge[u] === INF) {
      return { connected: false, totalCost: -1, mstEdges: [] };
    }

    visited[u] = true;
    totalCost += minEdge[u];
    if (parent[u] !== -1) mstEdges.push([parent[u], u, minEdge[u]]);

    // 2. 用新入网顶点 u 刷新所有外部顶点的最低接入桥价
    for (let v = 0; v < n; v++) {
      const w = matrix[u][v];
      if (!visited[v] && w < minEdge[v]) {
        minEdge[v] = w;
        parent[v] = u;
      }
    }
  }
  return { connected: true, totalCost, mstEdges };
}

// 隐式完全图 Prim（如 LC 1584）：不建边、不建矩阵，O(V) 空间解决平面点连通
function minCostConnectPoints(points) {
  const n = points.length;
  const minEdge = new Array(n).fill(Infinity);
  const visited = new Array(n).fill(false);
  minEdge[0] = 0;
  let total = 0;

  for (let round = 0; round < n; round++) {
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!visited[i] && (u === -1 || minEdge[i] < minEdge[u])) u = i;
    }
    visited[u] = true;
    total += minEdge[u];
    const [ux, uy] = points[u];
    for (let v = 0; v < n; v++) {
      if (!visited[v]) {
        const d = Math.abs(ux - points[v][0]) + Math.abs(uy - points[v][1]);
        if (d < minEdge[v]) minEdge[v] = d;
      }
    }
  }
  return total;
}

const INF = 1e9;
const mat = [
  [0, 2, 5, 8, INF],
  [2, 0, 4, INF, 6],
  [5, 4, 0, 3, INF],
  [8, INF, 3, 0, 7],
  [INF, 6, INF, 7, 0],
];
const res = primDense(5, mat);
if (!res.connected || res.totalCost !== 15 || res.mstEdges.length !== 4) {
  throw new Error("Dense Prim mismatch");
}

const ptsCost = minCostConnectPoints([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]);
if (ptsCost !== 20) throw new Error("Expected LC 1584 sample cost 20, got " + ptsCost);

console.log("稠密图 Prim 总造价:", res.totalCost, "| 树边:", JSON.stringify(res.mstEdges));
console.log("平面坐标点隐式 Prim 最小连接费用:", ptsCost);
console.log("✅ prim-dense self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function primDense(
  n: number,
  matrix: number[][]
): { connected: boolean; totalCost: number; mstEdges: Array<[number, number, number]> } {
  const INF = 1e9;
  const minEdge = new Array<number>(n).fill(INF);
  const parent = new Array<number>(n).fill(-1);
  const visited = new Array<boolean>(n).fill(false);

  minEdge[0] = 0;
  let totalCost = 0;
  const mstEdges: Array<[number, number, number]> = [];

  for (let round = 0; round < n; round++) {
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!visited[i] && (u === -1 || minEdge[i] < minEdge[u])) u = i;
    }
    if (u === -1 || minEdge[u] === INF) {
      return { connected: false, totalCost: -1, mstEdges: [] };
    }
    visited[u] = true;
    totalCost += minEdge[u];
    if (parent[u] !== -1) mstEdges.push([parent[u], u, minEdge[u]]);

    for (let v = 0; v < n; v++) {
      if (!visited[v] && matrix[u][v] < minEdge[v]) {
        minEdge[v] = matrix[u][v];
        parent[v] = u;
      }
    }
  }
  return { connected: true, totalCost, mstEdges };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class PrimDense {
    static final int INF = 1_000_000_000;

    public static int mstCost(int n, int[][] matrix) {
        int[] minEdge = new int[n];
        boolean[] visited = new boolean[n];
        Arrays.fill(minEdge, INF);
        minEdge[0] = 0;
        int total = 0;

        for (int round = 0; round < n; round++) {
            int u = -1;
            for (int i = 0; i < n; i++) {
                if (!visited[i] && (u == -1 || minEdge[i] < minEdge[u])) u = i;
            }
            if (u == -1 || minEdge[u] == INF) return -1;
            visited[u] = true;
            total += minEdge[u];
            for (int v = 0; v < n; v++) {
                if (!visited[v] && matrix[u][v] < minEdge[v]) {
                    minEdge[v] = matrix[u][v];
                }
            }
        }
        return total;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <cmath>

int primDense(int n, const std::vector<std::vector<int>>& matrix) {
    const int INF = 1e9;
    std::vector<int> minEdge(n, INF);
    std::vector<bool> visited(n, false);
    minEdge[0] = 0;
    int total = 0;

    for (int round = 0; round < n; ++round) {
        int u = -1;
        for (int i = 0; i < n; ++i) {
            if (!visited[i] && (u == -1 || minEdge[i] < minEdge[u])) u = i;
        }
        if (u == -1 || minEdge[u] == INF) return -1;
        visited[u] = true;
        total += minEdge[u];
        for (int v = 0; v < n; ++v) {
            if (!visited[v] && matrix[u][v] < minEdge[v]) {
                minEdge[v] = matrix[u][v];
            }
        }
    }
    return total;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func PrimDense(n int, matrix [][]int) (int, bool) {
	const inf = 1_000_000_000
	minEdge := make([]int, n)
	visited := make([]bool, n)
	for i := range minEdge {
		minEdge[i] = inf
	}
	minEdge[0] = 0
	total := 0

	for round := 0; round < n; round++ {
		u := -1
		for i := 0; i < n; i++ {
			if !visited[i] && (u == -1 || minEdge[i] < minEdge[u]) {
				u = i
			}
		}
		if u == -1 || minEdge[u] == inf {
			return -1, false
		}
		visited[u] = true
		total += minEdge[u]
		for v := 0; v < n; v++ {
			if !visited[v] && matrix[u][v] < minEdge[v] {
				minEdge[v] = matrix[u][v]
			}
		}
	}
	return total, true
}
```

</details>


### 2. Sparse-Graph $O(E \log V)$ Binary-Heap Prim With Lazy Deletion

#### 💻 Sparse-Graph O(E log V) Binary-Heap Prim With Lazy Deletion

<details open>
<summary><b>Python</b></summary>

```python
import heapq

def prim_heap(n: int, edges: list[tuple[int, int, int]]) -> tuple[bool, int, list[tuple[int, int, int]]]:
    adj: list[list[tuple[int, int]]] = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))

    visited = [False] * n
    best = [10**9] * n
    best[0] = 0
    pq: list[tuple[int, int, int]] = [(0, 0, -1)]
    total = 0
    picked = 0
    mst: list[tuple[int, int, int]] = []

    while pq and picked < n:
        w, u, frm = heapq.heappop(pq)
        if visited[u]:
            continue
        visited[u] = True
        picked += 1
        total += w
        if frm != -1:
            mst.append((frm, u, w))
        for v, nw in adj[u]:
            if not visited[v] and nw < best[v]:
                best[v] = nw
                heapq.heappush(pq, (nw, v, u))

    connected = picked == n
    return connected, (total if connected else -1), mst


if __name__ == "__main__":
    ok, cost, _ = prim_heap(3, [(0, 1, 5), (0, 2, 5), (1, 2, 2)])
    assert ok and cost == 7
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function primHeap(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  const heap = [];
  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[i][0] < heap[p][0]) {
        [heap[i], heap[p]] = [heap[p], heap[i]];
        i = p;
      } else break;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let s = i;
        const l = i * 2 + 1;
        const r = i * 2 + 2;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };

  const visited = new Array(n).fill(false);
  const bestBridge = new Array(n).fill(Infinity);
  bestBridge[0] = 0;
  // 堆元素格式: [边权 w, 当前顶点 u, 来源父节点 from]
  push([0, 0, -1]);

  let totalCost = 0;
  let pickedNodes = 0;
  const mstEdges = [];

  while (heap.length > 0 && pickedNodes < n) {
    const [w, u, from] = pop();
    if (visited[u]) continue; // 懒删除：出堆时才标记并跳过已入树顶点

    visited[u] = true;
    pickedNodes++;
    totalCost += w;
    if (from !== -1) mstEdges.push([from, u, w]);

    for (const [v, nw] of adj[u]) {
      if (!visited[v] && nw < bestBridge[v]) {
        bestBridge[v] = nw;
        push([nw, v, u]);
      }
    }
  }

  const connected = pickedNodes === n;
  return { connected, totalCost: connected ? totalCost : -1, mstEdges };
}

// 对比三角形图：0-1(5), 0-2(5), 1-2(2) -> MST 必须选 0-1(5) + 1-2(2) = 7（而非 Dijkstra 的 10）
const tri = primHeap(3, [[0, 1, 5], [0, 2, 5], [1, 2, 2]]);
if (!tri.connected || tri.totalCost !== 7) throw new Error("Triangle MST should be 7");

const campus = primHeap(5, [
  [0, 1, 2], [0, 2, 5], [0, 3, 8],
  [1, 2, 4], [1, 4, 6], [2, 3, 3], [3, 4, 7],
]);
if (!campus.connected || campus.totalCost !== 15) throw new Error("Campus MST should be 15");

console.log("三角形图 Prim MST 造价:", tri.totalCost, "| 边:", JSON.stringify(tri.mstEdges));
console.log("五栋楼堆优化 Prim 总造价:", campus.totalCost, "| 边:", JSON.stringify(campus.mstEdges));
console.log("✅ prim-heap self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function primHeap(
  n: number,
  edges: Array<[number, number, number]>
): { connected: boolean; totalCost: number; mstEdges: Array<[number, number, number]> } {
  const adj: Array<Array<[number, number]>> = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  const pq: Array<[number, number, number]> = [];
  const push = (item: [number, number, number]) => {
    pq.push(item);
    let i = pq.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (pq[i][0] < pq[p][0]) { [pq[i], pq[p]] = [pq[p], pq[i]]; i = p; }
      else break;
    }
  };
  const pop = (): [number, number, number] => {
    const top = pq[0];
    const last = pq.pop()!;
    if (pq.length) {
      pq[0] = last;
      let i = 0;
      while (true) {
        let s = i;
        const l = i * 2 + 1, r = i * 2 + 2;
        if (l < pq.length && pq[l][0] < pq[s][0]) s = l;
        if (r < pq.length && pq[r][0] < pq[s][0]) s = r;
        if (s === i) break;
        [pq[i], pq[s]] = [pq[s], pq[i]];
        i = s;
      }
    }
    return top;
  };

  const visited = new Array<boolean>(n).fill(false);
  const best = new Array<number>(n).fill(Infinity);
  best[0] = 0;
  push([0, 0, -1]);

  let totalCost = 0, picked = 0;
  const mstEdges: Array<[number, number, number]> = [];
  while (pq.length > 0 && picked < n) {
    const [w, u, from] = pop();
    if (visited[u]) continue;
    visited[u] = true;
    picked++;
    totalCost += w;
    if (from !== -1) mstEdges.push([from, u, w]);
    for (const [v, nw] of adj[u]) {
      if (!visited[v] && nw < best[v]) {
        best[v] = nw;
        push([nw, v, u]);
      }
    }
  }
  const connected = picked === n;
  return { connected, totalCost: connected ? totalCost : -1, mstEdges };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PrimHeap {
    public static int mstCost(int n, int[][] edges) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(new int[]{e[1], e[2]});
            adj.get(e[1]).add(new int[]{e[0], e[2]});
        }

        boolean[] visited = new boolean[n];
        int[] best = new int[n];
        Arrays.fill(best, Integer.MAX_VALUE);
        best[0] = 0;

        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.offer(new int[]{0, 0});

        int total = 0, picked = 0;
        while (!pq.isEmpty() && picked < n) {
            int[] top = pq.poll();
            int w = top[0], u = top[1];
            if (visited[u]) continue;
            visited[u] = true;
            picked++;
            total += w;
            for (int[] nb : adj.get(u)) {
                int v = nb[0], nw = nb[1];
                if (!visited[v] && nw < best[v]) {
                    best[v] = nw;
                    pq.offer(new int[]{nw, v});
                }
            }
        }
        return picked == n ? total : -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <queue>
#include <tuple>
#include <limits>

int primHeap(int n, const std::vector<std::tuple<int, int, int>>& edges) {
    std::vector<std::vector<std::pair<int, int>>> adj(n);
    for (auto [u, v, w] : edges) {
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }

    const int INF = std::numeric_limits<int>::max();
    std::vector<bool> visited(n, false);
    std::vector<int> best(n, INF);
    std::priority_queue<std::pair<int, int>, std::vector<std::pair<int, int>>, std::greater<>> pq;

    best[0] = 0;
    pq.push({0, 0});
    int total = 0, picked = 0;
    while (!pq.empty() && picked < n) {
        auto [w, u] = pq.top(); pq.pop();
        if (visited[u]) continue;
        visited[u] = true;
        picked++;
        total += w;
        for (auto [v, nw] : adj[u]) {
            if (!visited[v] && nw < best[v]) {
                best[v] = nw;
                pq.push({nw, v});
            }
        }
    }
    return picked == n ? total : -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "container/heap"

type pEdge struct{ w, v int }
type pHeap []pEdge

func (h pHeap) Len() int           { return len(h) }
func (h pHeap) Less(i, j int) bool { return h[i].w < h[j].w }
func (h pHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *pHeap) Push(x any)        { *h = append(*h, x.(pEdge)) }
func (h *pHeap) Pop() any {
	old := *h
	item := old[len(old)-1]
	*h = old[:len(old)-1]
	return item
}

func PrimHeap(n int, edges [][3]int) (int, bool) {
	adj := make([][]pEdge, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], pEdge{e[2], e[1]})
		adj[e[1]] = append(adj[e[1]], pEdge{e[2], e[0]})
	}

	const inf = 1 << 30
	visited := make([]bool, n)
	best := make([]int, n)
	for i := range best {
		best[i] = inf
	}
	best[0] = 0
	pq := &pHeap{{0, 0}}
	heap.Init(pq)

	total, picked := 0, 0
	for pq.Len() > 0 && picked < n {
		cur := heap.Pop(pq).(pEdge)
		if visited[cur.v] {
			continue
		}
		visited[cur.v] = true
		picked++
		total += cur.w
		for _, nb := range adj[cur.v] {
			if !visited[nb.v] && nb.w < best[nb.v] {
				best[nb.v] = nb.w
				heap.Push(pq, pEdge{nb.w, nb.v})
			}
		}
	}
	if picked != n {
		return -1, false
	}
	return total, true
}
```

</details>


## Classic Variants & What to Learn Next

Adapt the exact same blueprint for **Implicit Coordinate Prim** (solving LC 1584 in $O(V^2)$ time and $O(V)$ memory), **Maximum Spanning Tree** (maximize `key`), or **Randomized Prim Maze Carving**.

Keep building your graph toolkit:

1. Compare side by side with [Kruskal's MST](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Prim vs. Kruskal](https://algo.codefather.cn/en/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Double-check the one-line difference against [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Solve **LeetCode 1584** below using $O(V^2)$ implicit Prim to see how cleanly it outperforms full-edge sorting.

## Curated LeetCode Practice

- [#1584 Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) (Medium)
- [#1135 Connecting Cities With Minimum Cost](https://leetcode.com/problems/connecting-cities-with-minimum-cost/) (Medium)
- [#1168 Optimize Water Distribution in a Village](https://leetcode.com/problems/optimize-water-distribution-in-a-village/) (Hard)
- [#1489 Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree](https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) (Hard)

## Frequently Asked Questions

**Q: Prim and Dijkstra look so similar—why does Prim handle negative edge weights while Dijkstra fails?**

Dijkstra accumulates path sums, so a later negative edge can retroactively shorten an already-finalized vertex. Prim picks a single minimum-weight edge crossing the cut (S, V\S) into an acyclic tree, and the Cut Property holds identically whether edge weights are positive, zero, or negative.

**Q: How does Prim detect a disconnected graph, and how can it produce a Minimum Spanning Forest?**

Check whether the absorbed vertex count reaches V (or whether the minimum unvisited key stays INF). To build a Minimum Spanning Forest on disconnected graphs, simply wrap Prim in an outer loop that restarts from every remaining unvisited vertex.

**Q: Is binary-heap Prim faster than Kruskal on sparse graphs in practice?**

Both share O(E log V) asymptotic complexity. On raw edge lists, Kruskal often edges ahead due to cache-friendly contiguous array sorting; when a graph already lives in an adjacency list or grows from a single known root, heap Prim avoids extracting and sorting edges.

**Q: Why can the binary heap in lazy-deletion Prim temporarily hold more than V entries?**

Each unvisited vertex v may receive several progressively cheaper bridge updates before being popped, pushing at most one entry per edge (up to O(E) heap size). Because log(E) <= 2 log(V), every heap push/pop remains O(log V), preserving O(E log V) total time.

**Q: Can Prim's algorithm find a minimum spanning arborescence on a directed graph?**

No—the Cut Property breaks on directed graphs because choosing a locally cheapest incoming edge can block reachability or form directed cycles. Directed minimum spanning trees (arborescences) require Edmonds' / Chu-Liu's algorithm instead.

**Q: Fibonacci heaps improve Prim's theoretical complexity to O(E + V log V)—why do engineers almost never use them?**

Fibonacci heaps rely on complex doubly-linked pointer trees with heavy constant factors and poor CPU cache locality. On real hardware, compact binary/d-ary heaps or plain O(V²) array Prim routinely outperform Fibonacci heaps across practical graph sizes.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

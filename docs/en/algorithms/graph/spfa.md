# SPFA Algorithm (SPFA 最短路算法)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

SPFA (Shortest Path Faster Algorithm) is the queue-optimized evolution of Bellman-Ford. Instead of blindly scanning every edge on every round, it tracks active candidates in a queue with an inQueue deduplication flag so only vertices whose distance just improved relax their outgoing neighbors.

On random sparse graphs with negative edges, SPFA runs remarkably fast—often near O(kE) empirically with a tiny constant k—while keeping full negative-weight support and negative-cycle detection. Its critical caveat is adversarial worst-case behavior: crafted grid graphs or daisy chains can push SPFA all the way back to O(VE), making it unsafe to substitute for Dijkstra on non-negative graphs.

Min-cost max-flow residual networks, sparse difference-constraint solvers, and rebate-weighted sparse routing all leverage SPFA. The #1 discipline for beginners is pairing SPFA with a negative-cycle circuit breaker (count[v] >= V) and reserving Dijkstra for all non-negative weighted graphs.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(kE) / O(VE)` | `O(V)` | `O(kE) / O(VE)` |

![SPFA Algorithm Whiteboard Diagram](../../../../assets/whiteboard/spfa-en.jpg)

## Understanding Queue-Driven Relaxation Through Need-to-Know Updates

Think of standard [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) like pulling every department in a company into an hourly all-hands meeting to ask whether anyone's price quote dropped—even when 90% of teams heard zero new updates since the last meeting.

A sharper rule jumps right out: **only teams whose best quote just improved need to notify their downstream neighbors; everyone else stays quiet.** Translating that rule into code—storing recently improved vertices in a [Queue](https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) alongside an `inQueue` boolean array to avoid duplicate queue entries—yields **SPFA (Shortest Path Faster Algorithm)**.

## Why SPFA Flies on Random Sparse Graphs Yet Degrades on Grids

On typical random sparse graphs, each vertex enters and leaves the queue only a handful of times, giving SPFA empirical speed close to $O(kE)$ (often with small $k$)—orders of magnitude faster than sweeping every edge $V - 1$ times while preserving full negative-weight and negative-cycle support.

![SPFA touches each vertex only a few times on random sparse graphs, yet adversarial grids trigger cascading re-relaxations back to O(VE)](../../../../assets/whiteboard/spfa-grid-degradation-en.jpg)

Yet SPFA carries a famous warning in competitive programming and production systems: **never trust SPFA on arbitrary non-negative graphs where adversarial inputs can appear.** Because a plain FIFO queue enforces no global minimum order like [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)'s Min-Heap, crafted **grid graphs** or daisy-chain shortcut traps can repeatedly decrement the same distant subgraphs by tiny steps, pushing nodes back into the queue over and over until runtime collapses to worst-case $O(VE)$!

| Algorithm | Edge Weights | Random Sparse Graphs | Adversarial Grids (Worst Case) | Primary Engineering Role |
| --- | --- | --- | --- | --- |
| [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Non-negative only ($w \ge 0$) | $O((V + E) \log V)$ | Rock-solid $O((V + E) \log V)$ | Default choice for every non-negative graph |
| [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Negative allowed & cycle check | $O(VE)$ (faster with early stop) | $O(VE)$ | Reliable negative-weight baseline, K-stop routing |
| **SPFA** | Negative allowed & cycle check | Very fast, ~ $O(kE)$ empirically | Degrades to $O(VE)$ | Min-cost max-flow residual nets, sparse negative graphs |

## Step-by-Step Trace of Queue Relaxation and Re-Enqueueing

Beginners often ask how SPFA differs from [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when both use a queue. **The difference is one toggle: BFS locks `visited` permanently forever, whereas SPFA resets `inQueue[u] = false` upon dequeue so `u` can re-enter whenever a shorter route arrives later.**

![Unlike BFS's permanent visited lock, SPFA clears inQueue on dequeue so node 1 re-enters when edge 2->1 (-3) lowers dist(1) from 4 to 2](../../../../assets/whiteboard/spfa-inqueue-reenqueue-en.jpg)

Trace `0 -> [1:4, 2:5]`, `2 -> [1:-3]`, `1 -> [3:2]`, `3 -> []`:

| Step | Dequeued `u` (`inQueue[u]=false`) | Relaxations | Enqueued | `dist [0,1,2,3]` | Queue |
| --- | --- | --- | --- | --- | --- |
| Init | — | Seed `0 = 0` | `0` | `[0, ∞, ∞, ∞]` | `[0]` |
| 1 | Pop `0` | Relax `1 = 4`, `2 = 5` | `1, 2` | `[0, 4, 5, ∞]` | `[1, 2]` |
| 2 | Pop `1` (`inQueue[1]=false`) | Relax `3 = 4 + 2 = 6` | `3` | `[0, 4, 5, 6]` | `[2, 3]` |
| 3 | Pop `2` | `2->1 (-3)` drops `1` to `5 - 3 = 2 < 4`! | `1` **re-enters!** | `[0, 2, 5, 6]` | `[3, 1]` |
| 4 | Pop `3` | No outgoing edges | None | `[0, 2, 5, 6]` | `[1]` |
| 5 | Pop `1` again | `1->3 (+2)` drops `3` to `2 + 2 = 4 < 6`! | `3` re-enters | `[0, 2, 5, 4]` | `[3]` |
| 6 | Pop `3` again | No outgoing edges → done | None | `[0, 2, 5, 4]` | Empty |

What if a negative cycle hides in the graph? Without a safeguard, vertices on the cycle keep improving and re-entering forever! To circuit-break safely, track the number of edges on the current best path to each vertex: `count[v] = count[u] + 1`. Because any simple shortest path has at most `V - 1` edges, **the instant `count[v] >= V`, a negative cycle is mathematically guaranteed—even when combined with SLF deque heuristics!** (Pure FIFO SPFA can alternatively check `enqueueCount[v] >= V`, though tracking path edge count `count[v] >= V` stays exact under any queue ordering.)

## Four Real-World Engineering Applications of SPFA

**Min-Cost Max-Flow (MCMF)** engines for logistics dispatch, delivery assignment, and cluster scheduling rely heavily on SPFA because residual flow graphs inherently include negative-cost reverse edges where plain Dijkstra cannot run directly.

Sparse **difference-constraint solvers** (validating scheduling windows or service timeout bounds) produce sparse negative-weight graphs where SPFA finds feasible assignments near-linearly and catches conflicting constraints via `count[v] >= V`.

Rebate- or carbon-credit-weighted sparse routing graphs with occasional negative edges run far faster with SPFA than scanning every edge in Bellman-Ford.

Sparse financial clearing prototypes also use SPFA for rapid negative-cycle early detection without waiting for full global sweeps.

## SPFA vs. Bellman-Ford, Dijkstra, and BFS

Unlike [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), SPFA re-enqueues vertices whenever their distance improves. Compared to [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), SPFA computes the exact same answers while skipping inactive edges on sparse inputs. And compared to [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), keep one iron rule: **always use Min-Heap Dijkstra whenever all edge weights are non-negative**, reserving SPFA and Bellman-Ford strictly for negative weights or cycle checks (see [Dijkstra vs. Bellman-Ford](https://algo.codefather.cn/en/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)).

## Build Standard SPFA, Then Negative-Cycle Guarded SLF-SPFA

Let's implement both clean templates across 6 languages.

### 1. Standard Queue-Based SPFA With Deduplication

Notice how `inQueue[u] = false` resets immediately upon popping `u`, allowing node `1` to re-enter once negative edge `2 -> 1 (-3)` discovers a shorter path.

#### 💻 Standard Queue-Based SPFA With inQueue Deduplication

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def spfa_standard(n: int, adj: list[list[tuple[int, int]]], start: int) -> list[float]:
    dist = [float("inf")] * n
    in_queue = [False] * n
    dist[start] = 0

    q = deque([start])
    in_queue[start] = True

    while q:
        u = q.popleft()
        in_queue[u] = False
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                if not in_queue[v]:
                    q.append(v)
                    in_queue[v] = True
    return dist
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function spfaStandard(n, adj, start) {
  const dist = new Array(n).fill(Infinity);
  const inQueue = new Array(n).fill(false);
  dist[start] = 0;

  const queue = [start];
  inQueue[start] = true;
  let head = 0;

  while (head < queue.length) {
    const u = queue[head++];
    inQueue[u] = false; // 出队立刻复位，允许后续被更短路径再次入队

    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        if (!inQueue[v]) {
          queue.push(v);
          inQueue[v] = true;
        }
      }
    }
  }
  return dist;
}

// 运行演示与自测：节点 1 先以 4 入队传播 3=6，再被负权边 2->1(-3) 刷成 2 二次入队传播 3=4
const negAdj = [
  [[1, 4], [2, 5]],
  [[3, 2]],
  [[1, -3]],
  [],
];
const dists = spfaStandard(4, negAdj, 0);
console.log("带负权边 SPFA 最短距离:", dists);
console.log(dists.join(",") === "0,2,5,4" ? "✅ 标准队列版 SPFA 自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function spfaStandard(
  n: number,
  adj: [number, number][][],
  start: number
): number[] {
  const dist = new Array<number>(n).fill(Infinity);
  const inQueue = new Array<boolean>(n).fill(false);
  dist[start] = 0;

  const queue: number[] = [start];
  inQueue[start] = true;
  let head = 0;

  while (head < queue.length) {
    const u = queue[head++];
    inQueue[u] = false;

    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        if (!inQueue[v]) {
          queue.push(v);
          inQueue[v] = true;
        }
      }
    }
  }
  return dist;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SpfaStandard {
    public static long[] shortestPaths(int n, List<int[]>[] adj, int start) {
        long INF = Long.MAX_VALUE / 4;
        long[] dist = new long[n];
        boolean[] inQueue = new boolean[n];
        Arrays.fill(dist, INF);
        dist[start] = 0;

        Queue<Integer> q = new ArrayDeque<>();
        q.offer(start);
        inQueue[start] = true;

        while (!q.isEmpty()) {
            int u = q.poll();
            inQueue[u] = false;
            for (int[] e : adj[u]) {
                int v = e[0], w = e[1];
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    if (!inQueue[v]) {
                        q.offer(v);
                        inQueue[v] = true;
                    }
                }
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
#include <queue>
#include <utility>
#include <vector>

std::vector<long long> spfaStandard(
    int n, const std::vector<std::vector<std::pair<int, int>>>& adj, int start) {
    const long long INF = std::numeric_limits<long long>::max() / 4;
    std::vector<long long> dist(n, INF);
    std::vector<bool> inQueue(n, false);
    dist[start] = 0;

    std::queue<int> q;
    q.push(start);
    inQueue[start] = true;

    while (!q.empty()) {
        int u = q.front();
        q.pop();
        inQueue[u] = false;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (!inQueue[v]) {
                    q.push(v);
                    inQueue[v] = true;
                }
            }
        }
    }
    return dist;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

import "math"

type SpfaEdge struct{ To, W int }

func SPFAStandard(n int, adj [][]SpfaEdge, start int) []int {
	const inf = math.MaxInt / 4
	dist := make([]int, n)
	inQueue := make([]bool, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[start] = 0
	q := []int{start}
	inQueue[start] = true

	for len(q) > 0 {
		u := q[0]
		q = q[1:]
		inQueue[u] = false
		for _, e := range adj[u] {
			if dist[u]+e.W < dist[e.To] {
				dist[e.To] = dist[u] + e.W
				if !inQueue[e.To] {
					q = append(q, e.To)
					inQueue[e.To] = true
				}
			}
		}
	}
	return dist
}
```

</details>


### 2. Upgrade to Negative-Cycle Guard & SLF Deque Optimization

Adding `count[v] = count[u] + 1 >= n` turns SPFA into an instant negative-cycle detector (even catching length-1 negative self-loops), while replacing the queue with a [Deque](https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) adds the **SLF (Small Label First)** heuristic: whenever newly relaxed `v` has a smaller `dist[v]` than the current deque front, push `v` to the **front** so promising low distances propagate earlier!

#### 💻 Negative-Cycle Guarded SPFA With SLF Deque Heuristic

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def spfa_guarded_slf(
    n: int, adj: list[list[tuple[int, int]]], start: int
) -> tuple[list[float], bool]:
    dist = [float("inf")] * n
    in_queue = [False] * n
    count = [0] * n
    dist[start] = 0

    dq: deque[int] = deque([start])
    in_queue[start] = True

    while dq:
        u = dq.popleft()
        in_queue[u] = False
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                count[v] = count[u] + 1
                if count[v] >= n:
                    return [], True
                if not in_queue[v]:
                    if dq and dist[v] < dist[dq[0]]:
                        dq.appendleft(v)
                    else:
                        dq.append(v)
                    in_queue[v] = True
    return dist, False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class SpfaDeque {
  constructor() {
    this.items = new Map();
    this.front = 0;
    this.back = 0;
  }
  pushFront(val) { this.items.set(--this.front, val); }
  pushBack(val) { this.items.set(this.back++, val); }
  popFront() {
    const val = this.items.get(this.front);
    this.items.delete(this.front++);
    return val;
  }
  peekFront() { return this.items.get(this.front); }
  get size() { return this.back - this.front; }
}

function spfaGuardedSLF(n, adj, start) {
  const dist = new Array(n).fill(Infinity);
  const inQueue = new Array(n).fill(false);
  const count = new Array(n).fill(0); // 记录到达 v 的当前最短路径边数
  dist[start] = 0;

  const dq = new SpfaDeque();
  dq.pushBack(start);
  inQueue[start] = true;

  while (dq.size > 0) {
    const u = dq.popFront();
    inQueue[u] = false;

    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        count[v] = count[u] + 1;
        // 路径边数达到 n（V）立即熔断：100% 实锤存在起点可达负权环
        if (count[v] >= n) {
          return { dist: [], hasNegativeCycle: true };
        }
        if (!inQueue[v]) {
          // SLF 优化：距离比队头更短就插到队头优先传播
          if (dq.size > 0 && dist[v] < dist[dq.peekFront()]) {
            dq.pushFront(v);
          } else {
            dq.pushBack(v);
          }
          inQueue[v] = true;
        }
      }
    }
  }
  return { dist, hasNegativeCycle: false };
}

// 运行演示与自测
const safeAdj = [
  [[1, 4], [2, 5]],
  [[3, 2]],
  [[1, -3]],
  [],
];
const negCycleAdj = [
  [[1, 4], [2, 5]],
  [[2, -3]],
  [[3, 2]],
  [[1, -2]], // 1 -> 2 -> 3 -> 1 总权 = -3 < 0
];

const resSafe = spfaGuardedSLF(4, safeAdj, 0);
const resCycle = spfaGuardedSLF(4, negCycleAdj, 0);
console.log("无负环 SLF 结果:", resSafe);
console.log("负环熔断结果:", resCycle);
const ok =
  !resSafe.hasNegativeCycle &&
  resSafe.dist.join(",") === "0,2,5,4" &&
  resCycle.hasNegativeCycle === true;
console.log(ok ? "✅ 负环熔断与 SLF 加速版 SPFA 自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class SpfaDeque {
  private items = new Map<number, number>();
  private front = 0;
  private back = 0;
  pushFront(val: number): void { this.items.set(--this.front, val); }
  pushBack(val: number): void { this.items.set(this.back++, val); }
  popFront(): number {
    const val = this.items.get(this.front)!;
    this.items.delete(this.front++);
    return val;
  }
  peekFront(): number { return this.items.get(this.front)!; }
  get size(): number { return this.back - this.front; }
}

export function spfaGuardedSLF(
  n: number,
  adj: [number, number][][],
  start: number
): { dist: number[]; hasNegativeCycle: boolean } {
  const dist = new Array<number>(n).fill(Infinity);
  const inQueue = new Array<boolean>(n).fill(false);
  const count = new Array<number>(n).fill(0);
  dist[start] = 0;

  const dq = new SpfaDeque();
  dq.pushBack(start);
  inQueue[start] = true;

  while (dq.size > 0) {
    const u = dq.popFront();
    inQueue[u] = false;
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        count[v] = count[u] + 1;
        if (count[v] >= n) return { dist: [], hasNegativeCycle: true };
        if (!inQueue[v]) {
          if (dq.size > 0 && dist[v] < dist[dq.peekFront()]) dq.pushFront(v);
          else dq.pushBack(v);
          inQueue[v] = true;
        }
      }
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

public class SpfaGuardedSLF {
    public static long[] shortestPaths(int n, List<int[]>[] adj, int start) {
        long INF = Long.MAX_VALUE / 4;
        long[] dist = new long[n];
        boolean[] inQueue = new boolean[n];
        int[] count = new int[n];
        Arrays.fill(dist, INF);
        dist[start] = 0;

        Deque<Integer> dq = new ArrayDeque<>();
        dq.addLast(start);
        inQueue[start] = true;

        while (!dq.isEmpty()) {
            int u = dq.pollFirst();
            inQueue[u] = false;
            for (int[] e : adj[u]) {
                int v = e[0], w = e[1];
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    count[v] = count[u] + 1;
                    if (count[v] >= n) return null; // 负权环熔断
                    if (!inQueue[v]) {
                        if (!dq.isEmpty() && dist[v] < dist[dq.peekFirst()]) dq.addFirst(v);
                        else dq.addLast(v);
                        inQueue[v] = true;
                    }
                }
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
#include <deque>
#include <limits>
#include <utility>
#include <vector>

std::pair<std::vector<long long>, bool> spfaGuardedSLF(
    int n, const std::vector<std::vector<std::pair<int, int>>>& adj, int start) {
    const long long INF = std::numeric_limits<long long>::max() / 4;
    std::vector<long long> dist(n, INF);
    std::vector<bool> inQueue(n, false);
    std::vector<int> count(n, 0);
    dist[start] = 0;

    std::deque<int> dq;
    dq.push_back(start);
    inQueue[start] = true;

    while (!dq.empty()) {
        int u = dq.front();
        dq.pop_front();
        inQueue[u] = false;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                count[v] = count[u] + 1;
                if (count[v] >= n) return {{}, true};
                if (!inQueue[v]) {
                    if (!dq.empty() && dist[v] < dist[dq.front()]) dq.push_front(v);
                    else dq.push_back(v);
                    inQueue[v] = true;
                }
            }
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

import (
	"container/list"
	"math"
)

func SPFAGuardedSLF(n int, adj [][]SpfaEdge, start int) ([]int, bool) {
	const inf = math.MaxInt / 4
	dist := make([]int, n)
	inQueue := make([]bool, n)
	count := make([]int, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[start] = 0

	dq := list.New()
	dq.PushBack(start)
	inQueue[start] = true

	for dq.Len() > 0 {
		u := dq.Remove(dq.Front()).(int)
		inQueue[u] = false
		for _, e := range adj[u] {
			if dist[u]+e.W < dist[e.To] {
				dist[e.To] = dist[u] + e.W
				count[e.To] = count[u] + 1
				if count[e.To] >= n {
					return nil, true
				}
				if !inQueue[e.To] {
					if dq.Len() > 0 && dist[e.To] < dist[dq.Front().Value.(int)] {
						dq.PushFront(e.To)
					} else {
						dq.PushBack(e.To)
					}
					inQueue[e.To] = true
				}
			}
		}
	}
	return dist, false
}
```

</details>


## Heuristic Trade-Offs and What to Learn Next

Be realistic about heuristics like SLF (Small Label First) and LLL (Large Label Last): while they accelerate typical sparse graphs noticeably, adversarial graphs can still force worst-case $O(VE)$ runtime. Whenever production min-cost max-flow systems demand strict worst-case guarantees, engineers combine one Bellman-Ford/SPFA pass with Johnson vertex potentials to run Primal-Dual Dijkstra instead.

With unweighted search and single-source shortest paths complete, expand your graph toolkit next:

1. Revisit [Bellman-Ford](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) side by side to cement every trade-off.
2. Explore all-pairs [Floyd-Warshall](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and flow networks in [Edmonds-Karp Max Flow](https://algo.codefather.cn/en/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Review [Dijkstra vs. Bellman-Ford](https://algo.codefather.cn/en/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and practice implementing both Dijkstra and SPFA on LC 743 and LC 787.

## Curated LeetCode Practice

- [#787 Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) (Medium)
- [#743 Network Delay Time](https://leetcode.com/problems/network-delay-time/) (Medium)
- [#1368 Minimum Cost to Make at Least One Valid Path in a Grid](https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/) (Hard)
- [#1631 Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) (Medium)

## Frequently Asked Questions

**Q: How does SPFA relate to Bellman-Ford, and why is it called queue-optimized Bellman-Ford?**

Only vertices whose distance just improved can possibly improve their neighbors next. SPFA uses a queue to relax exclusively those active vertices, skipping the bulk of redundant edge checks Bellman-Ford performs on sparse graphs.

**Q: Why do engineers and competitive programmers warn that grid graphs break SPFA?**

Without heap-ordered locking, SPFA can propagate suboptimal distances across an entire crafted grid, only to re-sweep the grid repeatedly whenever a slightly shorter path catches up—pushing runtime back to O(VE), far slower than Dijkstra's guaranteed O((V + E) log V).

**Q: What is the SLF (Small Label First) deque heuristic in SPFA?**

SLF uses a deque: when pushing a newly relaxed node v, if dist[v] < dist[deque.front()], insert v at the front instead of the back. This mimics Dijkstra's small-distance-first priority on typical sparse graphs, though adversarial worst-case inputs still exist.

**Q: If Dijkstra wins on non-negative graphs, when is SPFA genuinely useful in practice?**

Whenever graphs inherently contain negative edges—most notably Min-Cost Max-Flow residual networks (which require negative reverse edges), sparse difference-constraint systems, and sparse negative-cycle checks—Dijkstra cannot run directly and SPFA often runs an order of magnitude faster than plain Bellman-Ford.

**Q: For negative-cycle detection in SPFA, is tracking path edge count count[v] >= V better than enqueue count inQueueCount[v] >= V?**

Path edge count (count[v] = count[u] + 1 >= V) is strictly superior: it often triggers earlier than waiting for one node to be queued V times, and remains 100% mathematically sound even when SLF/LLL deque heuristics reorder the queue.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

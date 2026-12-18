# Topological Sort (拓扑排序)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Topological Sort orders every vertex of a Directed Acyclic Graph (DAG) into a linear sequence such that for every directed dependency edge `u → v`, vertex `u` always appears before `v`. Its two canonical $O(V + E)$ engines are Kahn's in-degree BFS peeling algorithm and 3-color DFS post-order reversal.

Beyond linear speed, topological sorting acts as an exact directed-cycle detector: a valid topological order exists if and only if the graph contains zero directed cycles, and multiple valid orderings often coexist when independent tasks tie.

Package managers (npm, Cargo, Maven), workflow orchestrators (Airflow, GitHub Actions), spreadsheet formula recalculators, and course prerequisite planners all rely on topological sorting under the hood.

The #1 intuition for beginners: start with nodes that have zero unmet prerequisites (in-degree 0), complete them to decrement downstream in-degrees, and peel away newly unlocked zero-in-degree nodes layer by layer.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

![Topological Sort Whiteboard Diagram](../../../../assets/whiteboard/topologicalSort-en.jpg)

## Ordering a Curriculum Without Prerequisite Conflicts

Imagine designing a 6-course backend roadmap where taking Course `2` (MySQL) requires finishing Course `0` (Coding Basics) and Course `1` (Networking) first, and Course `4` (Spring Boot) requires both Course `2` and Course `3` (Linux).

Drawing each "must finish A before B" constraint as a directed arrow produces a dependency graph. Finding a linear study order where every course appears strictly after all of its prerequisites is **Topological Sort**.

One fundamental rule governs everything: **a directed graph admits a topological ordering if and only if it is a [Directed Acyclic Graph (DAG)](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**. If Course A requires B and Course B requires A, no valid ordering can exist. Moreover, valid topological orders are rarely unique—whenever two courses have all prerequisites cleared at the same time, either can come first.

## Kahn's Algorithm Peels Zero-In-Degree Layers

**Kahn's Algorithm (BFS + In-Degree Array)** mirrors how humans naturally clear a checklist. A vertex's **in-degree** counts how many incoming prerequisite arrows still point into it:

![Kahn's BFS peels zero-in-degree layers while cycle nodes stay stuck at in-degree ≥ 1](../../../../assets/whiteboard/topologicalSort-kahn-peeling-en.jpg)

1. Compute initial `indegree[v]` for every vertex across all directed edges.
2. Enqueue every vertex whose `indegree[v] === 0` (zero unmet prerequisites).
3. Repeatedly dequeue `u`, append `u` to the result, and decrement `indegree[v]` for every outgoing edge `u → v`. Whenever any `indegree[v]` drops to `0`, enqueue `v`.
4. Once the queue empties, check the result length. Collecting all `V` vertices yields a valid topological order; collecting fewer than `V` vertices **proves a directed cycle exists** (vertices locked in a cycle never hit in-degree `0`).

Trace Kahn's algorithm on edges `0 → 2, 1 → 2, 1 → 3, 2 → 4, 3 → 4, 4 → 5` (initial in-degrees `[0, 0, 2, 1, 2, 1]`):

| Step | Popped | Decremented Neighbors | Newly Enqueued | In-Degrees `[0..5]` | Output Order |
| --- | --- | --- | --- | --- | --- |
| Init | — | Count edges | `0, 1` | `[0, 0, 2, 1, 2, 1]` | `[]` |
| 1 | `0` | `indeg[2]: 2 → 1` | — | `[0, 0, 1, 1, 2, 1]` | `[0]` |
| 2 | `1` | `indeg[2]: 1 → 0`, `indeg[3]: 1 → 0` | `2, 3` | `[0, 0, 0, 0, 2, 1]` | `[0, 1]` |
| 3 | `2` | `indeg[4]: 2 → 1` | — | `[0, 0, 0, 0, 1, 1]` | `[0, 1, 2]` |
| 4 | `3` | `indeg[4]: 1 → 0` | `4` | `[0, 0, 0, 0, 0, 1]` | `[0, 1, 2, 3]` |
| 5 | `4` | `indeg[5]: 1 → 0` | `5` | `[0, 0, 0, 0, 0, 0]` | `[0, 1, 2, 3, 4]` |
| 6 | `5` | None | — | `[0, 0, 0, 0, 0, 0]` | `[0, 1, 2, 3, 4, 5]` |

## Why 3-Color DFS Post-Order Reversal Also Works

An equally famous $O(V + E)$ approach uses [Depth-First Search (DFS)](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with two insights:

![3-color DFS separates harmless diamond merges (black) from back-edge cycles (gray) and reverses post-order](../../../../assets/whiteboard/topologicalSort-dfs-3color-en.jpg)

First, **post-order push + reverse**. For any edge `u → v`, DFS must finish exploring `v` and everything downstream before unwinding back out of `u`. Appending each vertex right as its DFS call exits guarantees `v` lands in the list before `u`; reversing the list at the end places every prerequisite `u` ahead of `v`.

Second, **3-color cycle detection**. A simple visited boolean is NOT enough in directed graphs, because diamond convergence (`0 → 2` and `1 → 2`) revisits finished vertex `2` legally! Instead, mark vertices `0` (unvisited / white), `1` (on current recursion stack / gray), and `2` (completely finished / black). Encountering a `1` (gray) neighbor exposes a back-edge and immediately proves a directed cycle.

| Approach | Core Structure | Time | Space | Cycle Detection & Strengths |
| --- | --- | --- | --- | --- |
| Kahn's BFS | In-degree array + Queue | $O(V + E)$ | $O(V)$ | `output.length < V`; naturally groups parallel execution waves |
| 3-Color DFS | Color array + Call Stack | $O(V + E)$ | $O(V)$ | Gray-node hit; no in-degree prepass; easy cycle path extraction |
| Lexicographic Kahn | In-degree + Min-Heap | $O((V + E) \log V)$ | $O(V)$ | Swapping Queue for [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) always picks smallest ID |

## Where Topological Sort Powers Real-World Engineering

**Package Managers & Build Systems** (`pnpm`, `Cargo`, `Maven`, `Bazel`, `Webpack`) parse module dependency graphs into DAGs, validate acyclicity, and compile leaves before dependents—raising circular-dependency errors whenever a cycle sneaks in.

**Workflow & CI/CD Orchestrators** (Apache Airflow, DolphinScheduler, GitHub Actions `needs`) run Kahn's algorithm to schedule ETL pipelines and deploy stages, executing all simultaneously zero-in-degree nodes in parallel waves.

**Spreadsheet Formula Engines** (Excel, Google Sheets) topologically sort dependent cells whenever an upstream value changes, recalculating every formula once in dependency order while flagging circular references immediately.

**Curriculum Planners & Service Startup Sequencers** order course prerequisites and infrastructure boot phases (config server → database → gateway → business services) reliably without deadlocks.

## Distinguishing Topological Sort From Plain BFS and SCCs

Unlike standard [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—which enqueues any unvisited neighbor immediately—Kahn's algorithm withholds a vertex until **all** incoming dependencies drop its in-degree to zero (see [BFS vs. DFS](https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)). And when real-world dependency graphs legitimately contain cycles, first collapse cyclic clusters into DAG super-nodes via [Strongly Connected Components (Kosaraju)](https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Kahn's BFS, Then Upgrade to 3-Color DFS & Critical Path Scheduling

Avoid `Array.shift()` / `list.pop(0)` in Kahn's queue—use a head pointer or `deque` to keep runtime strictly $O(V + E)$.

### 1. Clean Kahn's In-Degree BFS With Directed Cycle Detection

#### 💻 Kahn's Algorithm (In-Degree Queue Peeling & Cycle Detection)

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def topological_sort_kahn(n: int, edges: list[tuple[int, int]]) -> tuple[list[int], bool]:
    adj: list[list[int]] = [[] for _ in range(n)]
    indegree = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indegree[v] += 1

    q = deque(i for i in range(n) if indegree[i] == 0)
    order: list[int] = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)

    has_cycle = len(order) < n
    return ([] if has_cycle else order), has_cycle


if __name__ == "__main__":
    edges = [(0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (4, 5)]
    order, cyc = topological_sort_kahn(6, edges)
    assert not cyc and len(order) == 6
    _, cyc2 = topological_sort_kahn(6, edges + [(5, 2)])
    assert cyc2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function topologicalSortKahn(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const indegree = new Array(n).fill(0);

  for (const [u, v] of edges) {
    adj[u].push(v);
    indegree[v]++;
  }

  // 使用数组 + 头指针 head 避免 shift() 带来的 O(n) 开销
  const queue = [];
  for (let i = 0; i < n; i++) {
    if (indegree[i] === 0) queue.push(i);
  }

  const order = [];
  let head = 0;
  while (head < queue.length) {
    const u = queue[head++];
    order.push(u);
    for (const v of adj[u]) {
      indegree[v]--;
      if (indegree[v] === 0) queue.push(v);
    }
  }

  const hasCycle = order.length < n;
  return { order: hasCycle ? [] : order, hasCycle };
}

// 1. 合法的 6 门课程 DAG
const dagRes = topologicalSortKahn(6, [
  [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5],
]);
if (dagRes.hasCycle || dagRes.order.length !== 6) {
  throw new Error("DAG should produce a valid 6-node order");
}
const pos = new Map(dagRes.order.map((v, idx) => [v, idx]));
for (const [u, v] of [[0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]]) {
  if (pos.get(u) >= pos.get(v)) throw new Error("Edge ordering violated");
}

// 2. 注入环边 5 -> 2，验证准确拦环
const cyclicRes = topologicalSortKahn(6, [
  [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5], [5, 2],
]);
if (!cyclicRes.hasCycle) throw new Error("Failed to detect directed cycle");

console.log("合法拓扑序:", dagRes.order.join(" -> "));
console.log("含环图检测 hasCycle:", cyclicRes.hasCycle);
console.log("✅ topo-kahn self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface TopoResult {
  order: number[];
  hasCycle: boolean;
}

export function topologicalSortKahn(
  n: number,
  edges: Array<[number, number]>
): TopoResult {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const indegree = new Array<number>(n).fill(0);

  for (const [u, v] of edges) {
    adj[u].push(v);
    indegree[v]++;
  }

  const queue: number[] = [];
  for (let i = 0; i < n; i++) {
    if (indegree[i] === 0) queue.push(i);
  }

  const order: number[] = [];
  let head = 0;
  while (head < queue.length) {
    const u = queue[head++];
    order.push(u);
    for (const v of adj[u]) {
      if (--indegree[v] === 0) queue.push(v);
    }
  }

  const hasCycle = order.length < n;
  return { order: hasCycle ? [] : order, hasCycle };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TopologicalSortKahn {
    public static int[] sort(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indegree = new int[n];

        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            indegree[e[1]]++;
        }

        Deque<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) queue.offer(i);
        }

        int[] order = new int[n];
        int idx = 0;
        while (!queue.isEmpty()) {
            int u = queue.poll();
            order[idx++] = u;
            for (int v : adj.get(u)) {
                if (--indegree[v] == 0) queue.offer(v);
            }
        }
        return idx == n ? order : new int[0];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <queue>

std::vector<int> topologicalSortKahn(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    std::vector<int> indegree(n, 0);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        indegree[v]++;
    }

    std::queue<int> q;
    for (int i = 0; i < n; ++i) {
        if (indegree[i] == 0) q.push(i);
    }

    std::vector<int> order;
    order.reserve(n);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indegree[v] == 0) q.push(v);
        }
    }
    return (int)order.size() == n ? order : std::vector<int>{};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func TopologicalSortKahn(n int, edges [][2]int) ([]int, bool) {
	adj := make([][]int, n)
	indegree := make([]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		indegree[v]++
	}

	queue := make([]int, 0, n)
	for i := 0; i < n; i++ {
		if indegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	order := make([]int, 0, n)
	for head := 0; head < len(queue); head++ {
		u := queue[head]
		order = append(order, u)
		for _, v := range adj[u] {
			indegree[v]--
			if indegree[v] == 0 {
				queue = append(queue, v)
			}
		}
	}

	if len(order) < n {
		return nil, true
	}
	return order, false
}
```

</details>


### 2. Upgrade to 3-Color DFS Post-Order & DAG Critical-Path Completion Time

#### 💻 3-Color DFS Topological Sort & DAG Critical-Path Scheduling

<details open>
<summary><b>Python</b></summary>

```python
def topological_sort_dfs(n: int, edges: list[tuple[int, int]]) -> tuple[list[int], bool]:
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)

    color = [0] * n  # 0=white, 1=gray, 2=black
    post: list[int] = []
    has_cycle = False

    def dfs(u: int) -> None:
        nonlocal has_cycle
        color[u] = 1
        for v in adj[u]:
            if color[v] == 1:
                has_cycle = True
                return
            if color[v] == 0:
                dfs(v)
                if has_cycle:
                    return
        color[u] = 2
        post.append(u)

    for i in range(n):
        if color[i] == 0:
            dfs(i)
            if has_cycle:
                return [], True
    post.reverse()
    return post, False


def min_completion_time(n: int, edges: list[tuple[int, int]], duration: list[int]) -> int:
    order, cyc = topological_sort_dfs(n, edges)
    if cyc:
        return -1
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
    finish = duration[:]
    for u in order:
        for v in adj[u]:
            finish[v] = max(finish[v], finish[u] + duration[v])
    return max(finish)


if __name__ == "__main__":
    es = [(0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (4, 5)]
    assert min_completion_time(6, es, [3, 5, 4, 2, 6, 2]) == 17
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function topologicalSortDFS(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  // 0=未访问(白), 1=当前递归栈中(灰), 2=已完成(黑)
  const color = new Array(n).fill(0);
  const postOrder = [];
  let hasCycle = false;

  function dfs(u) {
    color[u] = 1;
    for (const v of adj[u]) {
      if (color[v] === 1) {
        hasCycle = true;
        return;
      }
      if (color[v] === 0) {
        dfs(v);
        if (hasCycle) return;
      }
    }
    color[u] = 2;
    postOrder.push(u);
  }

  for (let i = 0; i < n; i++) {
    if (color[i] === 0) dfs(i);
    if (hasCycle) return { order: [], hasCycle: true };
  }
  return { order: postOrder.reverse(), hasCycle: false };
}

// 工程延伸：计算并行流水线的最短完工耗时（DAG 关键路径 DP）
function minCompletionTime(n, edges, duration) {
  const { order, hasCycle } = topologicalSortDFS(n, edges);
  if (hasCycle) return -1;

  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  const finish = duration.slice();
  for (const u of order) {
    for (const v of adj[u]) {
      if (finish[u] + duration[v] > finish[v]) {
        finish[v] = finish[u] + duration[v];
      }
    }
  }
  return Math.max(...finish);
}

const edges = [[0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]];
const duration = [3, 5, 4, 2, 6, 2]; // 关键路径 1(5) -> 2(4) -> 4(6) -> 5(2) = 17
const dfsRes = topologicalSortDFS(6, edges);
const minTime = minCompletionTime(6, edges, duration);

if (dfsRes.hasCycle || dfsRes.order.length !== 6) throw new Error("DFS topo failed");
if (minTime !== 17) throw new Error("Expected critical path duration 17, got " + minTime);

console.log("DFS 后序反转拓扑序:", dfsRes.order.join(" -> "));
console.log("并行流水线最短完工工期:", minTime);
console.log("✅ topo-dfs-layers self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function topologicalSortDFS(
  n: number,
  edges: Array<[number, number]>
): { order: number[]; hasCycle: boolean } {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  const color = new Array<number>(n).fill(0);
  const postOrder: number[] = [];
  let hasCycle = false;

  const dfs = (u: number): void => {
    color[u] = 1;
    for (const v of adj[u]) {
      if (color[v] === 1) { hasCycle = true; return; }
      if (color[v] === 0) { dfs(v); if (hasCycle) return; }
    }
    color[u] = 2;
    postOrder.push(u);
  };

  for (let i = 0; i < n; i++) {
    if (color[i] === 0) dfs(i);
    if (hasCycle) return { order: [], hasCycle: true };
  }
  return { order: postOrder.reverse(), hasCycle: false };
}

export function minCompletionTime(
  n: number,
  edges: Array<[number, number]>,
  duration: number[]
): number {
  const { order, hasCycle } = topologicalSortDFS(n, edges);
  if (hasCycle) return -1;
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  const finish = duration.slice();
  for (const u of order) {
    for (const v of adj[u]) {
      finish[v] = Math.max(finish[v], finish[u] + duration[v]);
    }
  }
  return Math.max(...finish);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TopologicalDFSAndCriticalPath {
    public static int minCompletionTime(int n, int[][] edges, int[] duration) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(e[1]);

        int[] color = new int[n];
        List<Integer> post = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (color[i] == 0 && !dfs(i, adj, color, post)) return -1;
        }
        Collections.reverse(post);

        int[] finish = duration.clone();
        int ans = 0;
        for (int u : post) {
            ans = Math.max(ans, finish[u]);
            for (int v : adj.get(u)) {
                finish[v] = Math.max(finish[v], finish[u] + duration[v]);
            }
        }
        return ans;
    }

    private static boolean dfs(int u, List<List<Integer>> adj, int[] color, List<Integer> post) {
        color[u] = 1;
        for (int v : adj.get(u)) {
            if (color[v] == 1) return false;
            if (color[v] == 0 && !dfs(v, adj, color, post)) return false;
        }
        color[u] = 2;
        post.add(u);
        return true;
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

int minCompletionTime(int n, const std::vector<std::pair<int, int>>& edges,
                      const std::vector<int>& duration) {
    std::vector<std::vector<int>> adj(n);
    for (auto [u, v] : edges) adj[u].push_back(v);

    std::vector<int> color(n, 0), post;
    post.reserve(n);
    std::function<bool(int)> dfs = [&](int u) -> bool {
        color[u] = 1;
        for (int v : adj[u]) {
            if (color[v] == 1) return false;
            if (color[v] == 0 && !dfs(v)) return false;
        }
        color[u] = 2;
        post.push_back(u);
        return true;
    };

    for (int i = 0; i < n; ++i) {
        if (color[i] == 0 && !dfs(i)) return -1;
    }
    std::reverse(post.begin(), post.end());

    std::vector<int> finish = duration;
    int ans = 0;
    for (int u : post) {
        ans = std::max(ans, finish[u]);
        for (int v : adj[u]) {
            finish[v] = std::max(finish[v], finish[u] + duration[v]);
        }
    }
    return ans;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func MinCompletionTime(n int, edges [][2]int, duration []int) int {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
	}

	color := make([]int, n)
	post := make([]int, 0, n)
	var dfs func(int) bool
	dfs = func(u int) bool {
		color[u] = 1
		for _, v := range adj[u] {
			if color[v] == 1 {
				return false
			}
			if color[v] == 0 && !dfs(v) {
				return false
			}
		}
		color[u] = 2
		post = append(post, u)
		return true
	}

	for i := 0; i < n; i++ {
		if color[i] == 0 && !dfs(i) {
			return -1
		}
	}
	for l, r := 0, len(post)-1; l < r; l, r = l+1, r-1 {
		post[l], post[r] = post[r], post[l]
	}

	finish := append([]int(nil), duration...)
	ans := 0
	for _, u := range post {
		if finish[u] > ans {
			ans = finish[u]
		}
		for _, v := range adj[u] {
			if finish[u]+duration[v] > finish[v] {
				finish[v] = finish[u] + duration[v]
			}
		}
	}
	return ans
}
```

</details>


## Classic Variants & What to Learn Next

High-frequency interview variations include **Unique Topological Order Check** (Kahn's queue size never exceeds `1`), **Lexicographically Smallest Order** (Min-Heap instead of Queue), **Minimum Parallel Semesters** (level-by-level BFS wave counting), and **Reverse-Graph Terminal Safe Nodes** (LC 802, reversing all edges turns 0-out-degree sinks into 0-in-degree Kahn starters).

Continue building graph mastery:

1. Solve [Course Schedule (LC 207)](https://algo.codefather.cn/en/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then **LeetCode 210** and **LeetCode 269** below.
2. Revisit [Directed Acyclic Graph (DAG)](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) properties.
3. Advance to [Strongly Connected Components (Kosaraju)](https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to handle directed graphs with cycles via condensation.

## Curated LeetCode Practice

- [#207 Course Schedule](https://leetcode.com/problems/course-schedule/) (Medium)
- [#210 Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) (Medium)
- [#269 Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) (Hard)
- [#2050 Parallel Courses III](https://leetcode.com/problems/parallel-courses-iii/) (Hard)
- [#802 Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) (Medium)

## Frequently Asked Questions

**Q: Is a topological sort always unique, and when is it unique?**

No—whenever two vertices unlock simultaneously without depending on each other, either can come first. A DAG has a unique topological sort if and only if it contains a directed Hamiltonian path, which Kahn's algorithm detects whenever queue length stays strictly 1 throughout all V steps.

**Q: For interview problems like Course Schedule (LC 207/210), should I choose Kahn's BFS or DFS?**

Kahn's BFS is usually the best default: it is intuitive, avoids recursion stack overflow on deep chains, and extends in just a few lines to follow-ups like minimum semesters, lexicographical ordering, and DAG critical-path DP.

**Q: Does topological sort work on disconnected DAGs or graphs with isolated vertices?**

Yes—in Kahn's algorithm, isolated vertices and sources of every component start with in-degree 0 and enqueue immediately; in DFS, looping over all vertices 0..V-1 ensures every disconnected component is covered.

**Q: Can you run topological sort on an undirected graph?**

No—topological sort defines asymmetric ordering constraints (u before v), whereas undirected edges are symmetric. Peeling degree-1 leaves in an undirected tree (like LC 310 Minimum Height Trees) uses a similar BFS layer-peeling technique but is not a true topological sort.

**Q: Why does running Dynamic Programming along topological order always see finalized subproblems?**

Because topological order places every predecessor u strictly before successor v across every edge u → v. Processing vertices left-to-right guarantees all upstream dependencies are finalized before computing state v.

**Q: When a cycle is detected in a build graph, how can we print the exact cyclic dependency chain?**

Run 3-color DFS while maintaining a parent array. The moment vertex u encounters a gray ancestor v on the active stack, backtrack from u via parent pointers back to v and reverse to print the exact cycle A → B → C → A.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

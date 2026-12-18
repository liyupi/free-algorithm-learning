# Directed Acyclic Graph (DAG) (有向无环图（DAG）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Directed Acyclic Graph (DAG) is a directed graph containing zero directed cycles: following outgoing edges can never loop back to an already-visited vertex. Its defining superpower is guaranteeing at least one topological ordering, which unlocks linear O(V + E) dynamic programming for shortest paths (even with negative weights), critical-path longest paths, and path counting.

Git commit histories, Apache Airflow and Spark job pipelines, Maven/npm build graphs, spreadsheet formula dependencies, and neural-network autograd graphs are all built on DAGs.

Remember one core mental model: one-way dependencies that can branch and merge without ever looping back. The moment a directed graph is cycle-free, both Topological Sort and linear DP open right up.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(V+E)` | `O(V + E)` | `O(V+E)` |

![Directed Acyclic Graph (DAG) Whiteboard Diagram](../../../../assets/whiteboard/dag-en.jpg)

## Understanding DAGs Through a Morning Breakfast Pipeline

Suppose you are rushing to prepare breakfast before a morning stand-up. You must boil water before brewing coffee, and toast bread before spreading jam; boiling water and toasting bread run in parallel, and breakfast is served only when both coffee and toast finish.

Draw each task as a node and each "must finish before" rule as an arrow, and three properties stand out: every dependency is **one-way**, branches can **fork and merge** back together, and there can **never be a cycle** (you cannot require drinking the coffee before boiling the water).

That structure is a **Directed Acyclic Graph (DAG)**. Mathematically, a finite directed graph is a DAG **if and only if** it admits at least one [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—a linear arrangement of all vertices where every directed edge points strictly from left to right. Every non-empty finite DAG also contains at least one zero-in-degree source and one zero-out-degree sink.

## Why DAGs Unlock Linear $O(V + E)$ Dynamic Programming

On general cyclic graphs, shortest paths need Dijkstra or Bellman-Ford, and longest simple paths are NP-Hard. Inside a DAG, all of them drop cleanly to linear $O(V + E)$ time.

Once vertices sit in topological order, no later vertex can ever point back to an earlier vertex. Scanning left to right guarantees that every predecessor of `v` is finalized before `v` is evaluated—satisfying the exact optimal-substructure and no-aftereffect condition of Dynamic Programming. In fact, every valid DP table you have ever solved (Knapsack, Edit Distance, Grid Paths) is secretly an implicit DAG!

| Core DAG Problem | Strategy | Time Complexity | Space Complexity |
| --- | --- | --- | --- |
| DAG Validation & Topological Order | Kahn's in-degree queue (check `order.length === V`) or 3-color DFS | $O(V + E)$ | $O(V + E)$ |
| Single-Source Shortest Path (negatives OK!) | Relax edges once in topological order—no heap required | $O(V + E)$ | $O(V + E)$ |
| Critical Path / Parallel Makespan | `finish[v] = max(finish[u]) + dur[v]` along topological order | $O(V + E)$ | $O(V + E)$ |
| Path Counting (Source to Target) | Accumulate `ways[v] += ways[u]` along topological order | $O(V + E)$ | $O(V + E)$ |

Notice row 2: even when a weighted DAG contains negative edge weights, topological DP solves shortest paths in linear $O(V + E)$—faster than Dijkstra and immune to negative-edge failures.

## Four Production Foundations Built on DAGs

**Workflow & Big-Data Orchestrators**: Apache Airflow literally calls every pipeline a `DAG`, and Apache Spark's `DAGScheduler` compiles transformations into execution stages. Independent branches execute in parallel across workers, so total pipeline latency equals the DAG's **critical path**.

**Git Commit History**: Every `git commit` points backward to its parent commit, and `git merge` merges two branches into a node with two parents. Cryptographic SHA hashes make backward cycles mathematically impossible.

**Build Systems & Package Managers**: Maven, Gradle, npm, Webpack, and Bazel compile dependencies in topological order and re-run only downstream subgraphs after a file edit; a "Circular dependency" error simply means the graph stopped being a DAG.

**Deep Learning Autograd & Spreadsheets**: PyTorch computation graphs and Excel formula dependencies propagate updates cleanly along topological order—and Excel immediately throws a circular-reference warning the second a cycle appears.

## DAG vs. Tree vs. General Directed Graph

Every rooted directed **Tree** is a DAG, but a DAG is far more expressive: trees restrict every non-root node to at most one parent (no merging), whereas DAGs freely fork and converge (like Git merges or multi-prerequisite jobs).

![Visual boundary between a Directed Tree (single parent), a DAG (merges allowed, acyclic), and a Cyclic Digraph](../../../../assets/whiteboard/dag-vs-tree-en.jpg)

Compared to a general [Directed Graph](https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), a DAG bans all cycles. Better yet, any cyclic directed graph collapses into a clean DAG once you condense its cycles via [Strongly Connected Components (Kosaraju)](https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [Tarjan's Algorithm](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Kahn's Topological Sort & a Parallel Critical-Path Scheduler

Let's implement Kahn's in-degree queue algorithm first to sort and validate DAGs, then extend it into an Airflow-style parallel makespan and critical-path calculator.

![In parallel DAG scheduling, total makespan is dictated by the longest-duration Critical Path (14 min vs 10 min)](../../../../assets/whiteboard/dag-critical-path-en.jpg)

### 1. Kahn's Algorithm (BFS Topological Sort + Cycle Validation)

Peel off every zero-in-degree vertex layer by layer with a [Queue](https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), decrementing each neighbor's in-degree as its prerequisite finishes. When the queue empties, `order.length === vertexCount` proves the graph is a valid DAG; fewer processed nodes immediately reveals a cycle.

#### 💻 Kahn's Topological Sort & DAG Validation

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


def topo_sort_dag(
    vertex_count: int, edges: list[tuple[int, int]]
) -> tuple[bool, list[int]]:
    adj: list[list[int]] = [[] for _ in range(vertex_count)]
    in_deg = [0] * vertex_count
    for u, v in edges:
        adj[u].append(v)
        in_deg[v] += 1

    queue = deque(i for i in range(vertex_count) if in_deg[i] == 0)
    order: list[int] = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in adj[u]:
            in_deg[v] -= 1
            if in_deg[v] == 0:
                queue.append(v)
    return len(order) == vertex_count, order
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function topoSortDAG(vertexCount, edges) {
  const adj = Array.from({ length: vertexCount }, () => []);
  const inDeg = new Array(vertexCount).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v); // 先完成 u，再执行 v
    inDeg[v]++;
  }

  const queue = [];
  for (let i = 0; i < vertexCount; i++) {
    if (inDeg[i] === 0) queue.push(i);
  }

  const order = [];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    order.push(u);
    for (const v of adj[u]) {
      if (--inDeg[v] === 0) queue.push(v);
    }
  }

  return { isDAG: order.length === vertexCount, order };
}

// 运行演示与自测
// 1) 合法 DAG：0 烧水 -> 2 冲咖啡 -> 4 吃早饭；1 烤吐司 -> 3 抹果酱 -> 4 吃早饭
const breakfast = topoSortDAG(5, [[0, 2], [2, 4], [1, 3], [3, 4]]);
// 2) 非法循环依赖：增加 4 -> 0 构成环
const broken = topoSortDAG(5, [[0, 2], [2, 4], [4, 0], [1, 3], [3, 4]]);
console.log("早餐流程 DAG:", breakfast);
console.log("带循环依赖:", broken);
const ok = breakfast.isDAG === true && breakfast.order.length === 5 && broken.isDAG === false;
console.log(ok ? "✅ Kahn 算法拓扑排序与 DAG 无环校验通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function topoSortDAG(
  vertexCount: number,
  edges: Array<[number, number]>
): { isDAG: boolean; order: number[] } {
  const adj: number[][] = Array.from({ length: vertexCount }, () => []);
  const inDeg = new Array<number>(vertexCount).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v);
    inDeg[v]++;
  }

  const queue: number[] = [];
  for (let i = 0; i < vertexCount; i++) {
    if (inDeg[i] === 0) queue.push(i);
  }

  const order: number[] = [];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    order.push(u);
    for (const v of adj[u]) {
      if (--inDeg[v] === 0) queue.push(v);
    }
  }
  return { isDAG: order.length === vertexCount, order };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DagTopoSort {
    public static List<Integer> topoSort(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>(n);
        int[] inDeg = new int[n];
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            inDeg[e[1]]++;
        }

        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (inDeg[i] == 0) q.offer(i);
        }

        List<Integer> order = new ArrayList<>(n);
        while (!q.isEmpty()) {
            int u = q.poll();
            order.add(u);
            for (int v : adj.get(u)) {
                if (--inDeg[v] == 0) q.offer(v);
            }
        }
        return order.size() == n ? order : Collections.emptyList();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <queue>
#include <utility>
#include <vector>

std::vector<int> topoSortDAG(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    std::vector<int> inDeg(n, 0);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        ++inDeg[v];
    }

    std::queue<int> q;
    for (int i = 0; i < n; ++i) {
        if (inDeg[i] == 0) q.push(i);
    }

    std::vector<int> order;
    order.reserve(n);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--inDeg[v] == 0) q.push(v);
        }
    }
    return static_cast<int>(order.size()) == n ? order : std::vector<int>{};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func topoSortDAG(n int, edges [][2]int) (bool, []int) {
	adj := make([][]int, n)
	inDeg := make([]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		inDeg[e[1]]++
	}
	queue := make([]int, 0, n)
	for i := 0; i < n; i++ {
		if inDeg[i] == 0 {
			queue = append(queue, i)
		}
	}
	order := make([]int, 0, n)
	for head := 0; head < len(queue); head++ {
		u := queue[head]
		order = append(order, u)
		for _, v := range adj[u] {
			inDeg[v]--
			if inDeg[v] == 0 {
				queue = append(queue, v)
			}
		}
	}
	return len(order) == n, order
}
```

</details>


### 2. Critical-Path DP for Parallel Task Scheduling

Given per-task durations `duration[u]` and prerequisites `u -> v`, independent tasks execute concurrently. Updating `finish[v] = Math.max(finish[v], finish[u] + duration[v])` in topological order computes the exact minimum total runtime and reconstructs the bottleneck critical path in $O(V + E)$.

#### 💻 DAG Critical Path & Parallel Makespan DP

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


def schedule_critical_path(
    durations: list[int], deps: list[tuple[int, int]]
) -> tuple[int, list[int]]:
    n = len(durations)
    adj: list[list[int]] = [[] for _ in range(n)]
    in_deg = [0] * n
    for u, v in deps:
        adj[u].append(v)
        in_deg[v] += 1

    finish = durations[:]
    prev = [-1] * n
    queue = deque(i for i in range(n) if in_deg[i] == 0)
    processed = 0

    while queue:
        u = queue.popleft()
        processed += 1
        for v in adj[u]:
            if finish[u] + durations[v] > finish[v]:
                finish[v] = finish[u] + durations[v]
                prev[v] = u
            in_deg[v] -= 1
            if in_deg[v] == 0:
                queue.append(v)

    if processed != n:
        raise ValueError("Graph contains a cycle")

    end_node = max(range(n), key=lambda i: finish[i])
    path = []
    cur = end_node
    while cur != -1:
        path.append(cur)
        cur = prev[cur]
    path.reverse()
    return finish[end_node], path
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function scheduleCriticalPath(durations, deps) {
  const n = durations.length;
  const adj = Array.from({ length: n }, () => []);
  const inDeg = new Array(n).fill(0);
  for (const [u, v] of deps) {
    adj[u].push(v);
    inDeg[v]++;
  }

  // finish[i] 表示任务 i 最早能完工的时刻，prev[i] 记录拖慢它的瓶颈前驱
  const finish = durations.slice();
  const prev = new Array(n).fill(-1);
  const queue = [];
  for (let i = 0; i < n; i++) {
    if (inDeg[i] === 0) queue.push(i);
  }

  let processed = 0;
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    processed++;
    for (const v of adj[u]) {
      if (finish[u] + durations[v] > finish[v]) {
        finish[v] = finish[u] + durations[v];
        prev[v] = u;
      }
      if (--inDeg[v] === 0) queue.push(v);
    }
  }
  if (processed !== n) throw new Error("任务依赖存在环路，不是合法 DAG");

  let endNode = 0;
  for (let i = 1; i < n; i++) {
    if (finish[i] > finish[endNode]) endNode = i;
  }
  const criticalPath = [];
  for (let cur = endNode; cur !== -1; cur = prev[cur]) criticalPath.push(cur);
  criticalPath.reverse();
  return { totalTime: finish[endNode], criticalPath };
}

// 运行演示与自测：6 个 Airflow ETL 任务耗时与并行依赖
const durations = [2, 3, 5, 2, 4, 3]; // 串行总耗时 19 分钟
const deps = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]];
const plan = scheduleCriticalPath(durations, deps);
console.log("并行最短总工期:", plan.totalTime, "关键瓶颈路径:", plan.criticalPath.join(" -> "));
const ok = plan.totalTime === 14 && plan.criticalPath.join(",") === "0,2,4,5";
console.log(ok ? "✅ DAG 线性 DP 并行调度与关键路径验证通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function scheduleCriticalPath(
  durations: number[],
  deps: Array<[number, number]>
): { totalTime: number; criticalPath: number[] } {
  const n = durations.length;
  const adj: number[][] = Array.from({ length: n }, () => []);
  const inDeg = new Array<number>(n).fill(0);
  for (const [u, v] of deps) {
    adj[u].push(v);
    inDeg[v]++;
  }

  const finish = durations.slice();
  const prev = new Array<number>(n).fill(-1);
  const queue: number[] = [];
  for (let i = 0; i < n; i++) {
    if (inDeg[i] === 0) queue.push(i);
  }

  let processed = 0;
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    processed++;
    for (const v of adj[u]) {
      if (finish[u] + durations[v] > finish[v]) {
        finish[v] = finish[u] + durations[v];
        prev[v] = u;
      }
      if (--inDeg[v] === 0) queue.push(v);
    }
  }
  if (processed !== n) throw new Error("Cycle detected: graph is not a DAG");

  let endNode = 0;
  for (let i = 1; i < n; i++) {
    if (finish[i] > finish[endNode]) endNode = i;
  }
  const criticalPath: number[] = [];
  for (let cur = endNode; cur !== -1; cur = prev[cur]) criticalPath.push(cur);
  criticalPath.reverse();
  return { totalTime: finish[endNode], criticalPath };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DagCriticalPath {
    public static int minParallelTime(int[] durations, int[][] deps) {
        int n = durations.length;
        List<List<Integer>> adj = new ArrayList<>(n);
        int[] inDeg = new int[n];
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] d : deps) {
            adj.get(d[0]).add(d[1]);
            inDeg[d[1]]++;
        }

        int[] finish = durations.clone();
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (inDeg[i] == 0) q.offer(i);
        }

        int processed = 0, ans = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            processed++;
            ans = Math.max(ans, finish[u]);
            for (int v : adj.get(u)) {
                finish[v] = Math.max(finish[v], finish[u] + durations[v]);
                if (--inDeg[v] == 0) q.offer(v);
            }
        }
        return processed == n ? ans : -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <queue>
#include <utility>
#include <vector>

int minParallelTime(const std::vector<int>& durations,
                    const std::vector<std::pair<int, int>>& deps) {
    int n = static_cast<int>(durations.size());
    std::vector<std::vector<int>> adj(n);
    std::vector<int> inDeg(n, 0);
    for (auto [u, v] : deps) {
        adj[u].push_back(v);
        ++inDeg[v];
    }

    std::vector<int> finish = durations;
    std::queue<int> q;
    for (int i = 0; i < n; ++i) {
        if (inDeg[i] == 0) q.push(i);
    }

    int processed = 0, ans = 0;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        ++processed;
        ans = std::max(ans, finish[u]);
        for (int v : adj[u]) {
            finish[v] = std::max(finish[v], finish[u] + durations[v]);
            if (--inDeg[v] == 0) q.push(v);
        }
    }
    return processed == n ? ans : -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func minParallelTime(durations []int, deps [][2]int) int {
	n := len(durations)
	adj := make([][]int, n)
	inDeg := make([]int, n)
	for _, d := range deps {
		adj[d[0]] = append(adj[d[0]], d[1])
		inDeg[d[1]]++
	}
	finish := append([]int(nil), durations...)
	queue := make([]int, 0, n)
	for i := 0; i < n; i++ {
		if inDeg[i] == 0 {
			queue = append(queue, i)
		}
	}
	processed, ans := 0, 0
	for head := 0; head < len(queue); head++ {
		u := queue[head]
		processed++
		if finish[u] > ans {
			ans = finish[u]
		}
		for _, v := range adj[u] {
			if finish[u]+durations[v] > finish[v] {
				finish[v] = finish[u] + durations[v]
			}
			inDeg[v]--
			if inDeg[v] == 0 {
				queue = append(queue, v)
			}
		}
	}
	if processed != n {
		return -1
	}
	return ans
}
```

</details>


## Common Interview Variations

**Implicit Grid DAGs** arise whenever transitions move strictly uphill (like Longest Increasing Path in a Matrix, LC 329): monotonic values guarantee zero cycles, enabling $O(mn)$ memoized DFS without a `visited` array.

**Lexicographically Smallest Topological Order** simply replaces Kahn's FIFO queue with a min-heap [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) in $O((V + E) \log V)$.

**Linear Path Counting** accumulates `ways[v] += ways[u]` in topological order, turning exponential DFS enumeration into $O(V + E)$.

## What to Learn Next

1. Master both BFS (Kahn) and DFS post-order approaches in [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Learn to condense cyclic graphs into DAGs with [Strongly Connected Components (Kosaraju)](https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Tarjan's Algorithm](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Put everything into practice on [Course Schedule](https://algo.codefather.cn/en/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), Course Schedule II (LC 210), and Parallel Courses III (LC 2050) below.

## Curated LeetCode Practice

- [#207 Course Schedule](https://leetcode.com/problems/course-schedule/) (Medium)
- [#210 Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) (Medium)
- [#797 All Paths From Source to Target](https://leetcode.com/problems/all-paths-from-source-to-target/) (Medium)
- [#2050 Parallel Courses III](https://leetcode.com/problems/parallel-courses-iii/) (Hard)

## Frequently Asked Questions

**Q: Is the topological ordering of a DAG unique?**

Usually not—whenever multiple vertices have in-degree 0 simultaneously, they can appear in any order. A DAG has a unique topological order if and only if it contains a Hamiltonian directed path (queue size stays 1 at every step).

**Q: Why do people say almost every Dynamic Programming problem is secretly a DAG?**

Modeling each DP state as a vertex and each transition as a directed edge forms a DAG because valid DP forbids circular state dependencies. Bottom-up DP loops simply evaluate states in topological order.

**Q: Why is finding the longest simple path NP-Hard on general graphs yet O(V + E) on a DAG?**

General graphs have cycles, forcing exponential tracking of visited vertices to keep paths simple. DAGs cannot repeat any vertex automatically, so one linear O(V + E) topological DP pass solves longest paths exactly.

**Q: What is the Critical Path in an Airflow or Spark DAG?**

With unlimited parallelism, total pipeline completion time is dictated by the longest-duration chain of dependent tasks—the Critical Path. Speeding up non-critical tasks will not reduce overall runtime.

**Q: Why is Git commit history a DAG rather than a simple tree?**

Branching alone forms a tree, but the moment you run git merge, the merge commit has two parent pointers converging two branches back together—making it a true DAG.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Topological Sort (拓扑排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Topological Sort — Order vertices of a DAG so every dependency comes first — powers course schedules and build systems. It runs in O(V + E) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

## Starting from Coordinating a Multi-Course Dinner

Imagine cooking a 4-step banquet (`0, 1, 2, 3`): step `0` (simmer stock) must finish before both `1` (braise stew) and `2` (boil noodles), and both `1` and `2` must finish before `3` (plate everything). Turning dependency rules into a conflict-free linear execution schedule is exactly what **Topological Sort** does for any **Directed Acyclic Graph (DAG)**.

## The Aha Moment: Indegree Counts Remaining Blockers

Kahn's Algorithm tracks each node's **indegree**—simply the number of unfinished prerequisites still blocking it. Enqueue every node starting with `indegree == 0`. Repeatedly pop a ready node `u` into the output order, decrement `indegree[v]` for each dependent neighbor `v`, and enqueue `v` the instant its indegree drops to `0`. Every vertex enters the queue at most once and every edge is relaxed once, running in crisp $O(V + E)$ time.

## Slow-Motion Trace on 4 Courses (`0 -> 1, 0 -> 2, 1 -> 3, 2 -> 3`)

Initial indegrees are `[0, 1, 1, 2]`, so queue begins with `[0]`:

| Step | Pop `u` | Neighbor updates | Indegrees `[0..3]` | Queue | Output `order` |
| --- | --- | --- | --- | --- | --- |
| 1 | `0` | `indeg[1] -> 0` (push), `indeg[2] -> 0` (push) | `[0, 0, 0, 2]` | `[1, 2]` | `[0]` |
| 2 | `1` | `indeg[3] -> 1` (still blocked) | `[0, 0, 0, 1]` | `[2]` | `[0, 1]` |
| 3 | `2` | `indeg[3] -> 0` (unblocked, push `3`!) | `[0, 0, 0, 0]` | `[3]` | `[0, 1, 2]` |
| 4 | `3` | No outgoing edges | `[0, 0, 0, 0]` | Empty | `[0, 1, 2, 3]` |

## Three Crucial Details

First, Kahn's algorithm gives **cycle detection for free**: nodes inside a dependency cycle never reach `indegree == 0`, so `order.length < n` proves a cycle exists. Second, watch edge direction carefully—`[course, pre]` means edge `pre -> course` with `indeg[course]++`. Third, topological order is generally not unique (`[0, 2, 1, 3]` is equally valid); swap the FIFO queue for a **Min-Heap** whenever a problem asks for the lexicographically smallest order.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def find_order(n: int, prerequisites: list[list[int]]) -> list[int]:
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for course, pre in prerequisites:
        adj[pre].append(course)
        indeg[course] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 210: 课程表 II — Kahn BFS 拓扑排序
function findOrder(numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => []);
  const indeg = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    adj[pre].push(course);
    indeg[course]++;
  }
  const q = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);

  const order = [];
  for (let head = 0; head < q.length; head++) {
    const u = q[head];
    order.push(u);
    for (const v of adj[u]) {
      if (--indeg[v] === 0) q.push(v);
    }
  }
  return order.length === numCourses ? order : [];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function findOrder(numCourses: number, prerequisites: [number, number][]): number[] {
  const adj: number[][] = Array.from({ length: numCourses }, () => []);
  const indeg = new Array<number>(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    adj[pre].push(course);
    indeg[course]++;
  }
  const q: number[] = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);
  const order: number[] = [];
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order.length === numCourses ? order : [];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TopologicalSort {
    public static int[] findOrder(int n, int[][] prereqs) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] p : prereqs) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.offer(i);
        int[] order = new int[n];
        int idx = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            order[idx++] = u;
            for (int v : adj.get(u)) if (--indeg[v] == 0) q.offer(v);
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

std::vector<int> findOrder(int n, const std::vector<std::vector<int>>& prereqs) {
    std::vector<std::vector<int>> adj(n);
    std::vector<int> indeg(n, 0);
    for (auto& p : prereqs) { adj[p[1]].push_back(p[0]); indeg[p[0]]++; }
    std::queue<int> q;
    for (int i = 0; i < n; ++i) if (indeg[i] == 0) q.push(i);
    std::vector<int> order;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return (int)order.size() == n ? order : std::vector<int>{};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func FindOrder(n int, prereqs [][2]int) []int {
	adj := make([][]int, n)
	indeg := make([]int, n)
	for _, p := range prereqs {
		adj[p[1]] = append(adj[p[1]], p[0])
		indeg[p[0]]++
	}
	q := []int{}
	for i := 0; i < n; i++ {
		if indeg[i] == 0 { q = append(q, i) }
	}
	order := make([]int, 0, n)
	for len(q) > 0 {
		u := q[0]; q = q[1:]
		order = append(order, u)
		for _, v := range adj[u] {
			indeg[v]--
			if indeg[v] == 0 { q = append(q, v) }
		}
	}
	if len(order) != n { return nil }
	return order
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
/* Kahn's algorithm returning number of ordered nodes */
int topoSort(int n, int adj[][16], int deg[], int indeg[], int order[]) {
    int q[256], head = 0, tail = 0, cnt = 0;
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q[tail++] = i;
    while (head < tail) {
        int u = q[head++];
        order[cnt++] = u;
        for (int i = 0; i < deg[u]; i++) {
            int v = adj[u][i];
            if (--indeg[v] == 0) q[tail++] = v;
        }
    }
    return cnt;
}
```

</details>

## Curated LeetCode Practice

- [#207 Course Schedule](https://leetcode.com/problems/course-schedule/) (Medium)
- [#210 Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) (Medium)
- [#269 Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) (Hard)

## Frequently Asked Questions

**Q: Why does checking order.length < n at the end of Kahn's algorithm reliably detect cycles?**

Every vertex inside a directed cycle has at least one incoming edge from within the cycle, so none of them can ever drop to indegree 0 and enter the queue (nor can any nodes downstream of the cycle). Thus order.length < n holds if and only if a cycle exists.

**Q: Is a DAG's topological order unique? How do I compute the lexicographically smallest topological order?**

Usually not—whenever multiple nodes have indegree 0 simultaneously, any ordering among them is valid (uniqueness requires the queue size never to exceed 1). For the lexicographically smallest order, replace the FIFO queue with a Min-Heap in O((V + E) log V) time.

**Q: How does Kahn's BFS algorithm compare to DFS three-color post-order topological sort?**

Kahn's BFS peels zero-indegree nodes iteratively—avoiding recursion stack overflow and directly supporting parallel semester scheduling or Min-Heap lexicographic order. DFS uses 3-color cycle detection (unvisited/visiting/visited) and reverses post-order output. Both run in O(V + E); Kahn's is generally cleaner in interviews.

**Q: Why do candidates frequently flip the edge direction in Course Schedule (LC 207/210), and how can I avoid it?**

Input [a, b] means 'finish b before taking a'. Always orient directed edges in execution/unlock order (prerequisite -> dependent) and increment indegree on the blocked node: b -> a with indeg[a]++.

**Q: Can an undirected graph have a topological sort?**

No. Topological ordering expresses asymmetric precedence ('A must come before B'). An undirected edge is symmetric (equivalent to a 2-cycle A <-> B), so topological sort is strictly defined only for Directed Acyclic Graphs (DAGs).

**Q: Where is Topological Sort used in real-world software engineering?**

Package managers (npm, Cargo, Maven), build systems (Bazel, Make, Webpack, Turborepo), workflow schedulers (Apache Airflow, Spark DAGs), and spreadsheet formula recalculation engines all rely directly on topological sort and cycle detection.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

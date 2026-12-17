# Directed Acyclic Graph (DAG) (有向无环图（DAG）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Directed Acyclic Graph (DAG) — Cycle-free directed graphs enabling topological ordering and linear DP — powers Git, Airflow, and Spark. Typical complexities: Access O(deg), Search O(V+E), Insert O(1), Delete O(deg), Space O(V + E). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(V+E)` | `O(V + E)` | `O(V+E)` |

## Intuition First

**Directed Acyclic Graph (DAG)** is a foundational pillar of **Graph Representations**. In plain English: Cycle-free directed graphs enabling topological ordering and linear DP — powers Git, Airflow, and Spark.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(deg)` | Read an element by position or key |
| Search | `O(V+E)` | Check membership or locate a target |
| Insert | `O(1)` | Add an item while preserving invariants |
| Delete | `O(deg)` | Remove an item and restore structure |
| Space | `O(V + E)` | Total memory footprint |

## When to Reach for Directed Acyclic Graph (DAG)

Whenever a problem mentions cues like 有向无环图（DAG）, Directed Acyclic Graph (DAG), dag, DAG, or your brute-force draft risks Time Limit Exceeded, check whether **Directed Acyclic Graph (DAG)** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def topo_order_if_dag(n: int, edges: list[tuple[int, int]]) -> list[int] | None:
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 验证有向图是否为无环图（DAG）并输出一个合法拓扑序（Kahn 算法）
function topologicalOrderIfDAG(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const indeg = Array(n).fill(0);
  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }

  const q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  const order = [];
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order.length === n ? order : null; // null 表示存在环
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function topologicalOrderIfDAG(n: number, edges: [number, number][]): number[] | null {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const indeg = Array<number>(n).fill(0);
  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }
  const q: number[] = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  const order: number[] = [];
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order.length === n ? order : null;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DAGCheck {
    public static int[] topoOrder(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : edges) { adj.get(e[0]).add(e[1]); indeg[e[1]]++; }
        ArrayDeque<Integer> q = new ArrayDeque<>();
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

std::vector<int> topoOrderIfDAG(int n, const std::vector<std::pair<int,int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    std::vector<int> indeg(n, 0);
    for (auto [u, v] : edges) { adj[u].push_back(v); indeg[v]++; }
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
package graph

func TopoOrderIfDAG(n int, edges [][2]int) ([]int, bool) {
	adj := make([][]int, n)
	indeg := make([]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		indeg[e[1]]++
	}
	var q, order []int
	for i := 0; i < n; i++ {
		if indeg[i] == 0 { q = append(q, i) }
	}
	for len(q) > 0 {
		u := q[0]; q = q[1:]
		order = append(order, u)
		for _, v := range adj[u] {
			indeg[v]--
			if indeg[v] == 0 { q = append(q, v) }
		}
	}
	return order, len(order) == n
}
```

</details>

## Curated LeetCode Practice

- [#207 Course Schedule](https://leetcode.com/problems/course-schedule/) (Medium)
- [#797 All Paths From Source to Target](https://leetcode.com/problems/all-paths-from-source-to-target/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Directed Acyclic Graph (DAG)?**

Directed Acyclic Graph (DAG) operates in O(V+E) time and O(V + E) space.

**Q: What is the fastest way for beginners to master Directed Acyclic Graph (DAG)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Directed Acyclic Graph (DAG) over alternatives?**

Cycle-free directed graphs enabling topological ordering and linear DP — powers Git, Airflow, and Spark. Inside Graph Representations workflows, reach for Directed Acyclic Graph (DAG) whenever you see 有向无环图（DAG）, Directed Acyclic Graph (DAG), dag requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Directed Acyclic Graph (DAG)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Directed Acyclic Graph (DAG) actually used in real-world software engineering?**

As a core building block of Graph Representations, Directed Acyclic Graph (DAG) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Directed Acyclic Graph (DAG)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Representations, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

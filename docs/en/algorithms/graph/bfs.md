# Breadth-First Search (BFS) (广度优先搜索（BFS）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Breadth-First Search (BFS) — Ripple outward level-by-level using a queue — guarantees shortest path in unweighted graphs and grids. It runs in O(V + E) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

![Breadth-First Search (BFS) Whiteboard Diagram](../../../../assets/whiteboard/bfs-en.jpg)

## Starting from Finding a Friend in a Theme Park

Suppose you get separated from a friend inside a large theme park and want the route from plaza `A` to plaza `F` passing through the **fewest intersections**. Diving blindly down one long corridor like DFS can wander across half the park even when `F` sits two intersections away.

Breadth-First Search (BFS) expands outward in concentric rings—like ripples from a pebble dropped in a pond. It explores every node at distance `1` before touching distance `2`, then distance `3`. Whenever every edge has equal cost, **the very first time BFS reaches the target is guaranteed to be a shortest path**.

## The Aha Moment: FIFO Queue Preserves Distance Order

A First-In-First-Out queue ensures nodes discovered earlier (closer to the start) always expand before nodes discovered later. Capturing `levelSize` at the start of each layer lets you drain one exact distance ring before incrementing `steps`.

## Slow-Motion Trace from `A` to `F`

Consider the directed graph `A -> [B, C]`, `B -> [D, E]`, `C -> [F]`, `E -> [F]`:

| Layer `steps` | Dequeued nodes | Neighbor checks & enqueues | Queue after layer | `visited` set |
| --- | --- | --- | --- | --- |
| `0` | `A` | Mark & enqueue `B, C` | `[B, C]` | `{A, B, C}` |
| `1` | `B`, then `C` | `B` marks/enqueues `D, E`; `C` marks/enqueues `F` | `[D, E, F]` | `{A, B, C, D, E, F}` |
| `2` | `D`, `E`, `F` | `D` has none; `E` skips `F` (already visited!); `F` matches target! | Return `2` | `{A, B, C, D, E, F}` |

## Three Hidden Pitfalls That Cause TLE

First, **always mark `visited` right before enqueuing**, never upon dequeuing—otherwise shared neighbors in a grid enter the queue multiple times per layer and blow up exponentially instead of staying $O(V + E)$.

Second, avoid `array.shift()` in JavaScript and `list.pop(0)` in Python: each call shifts the whole array in $O(n)$, degrading BFS to $O(V^2)$. Use a moving `head` pointer in JS or `collections.deque` in Python.

Third, BFS only finds shortest paths when every edge has equal weight; for varying non-negative weights, switch to **Dijkstra's Algorithm**.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def bfs_shortest_path(graph: dict[str, list[str]], start: str, target: str) -> int:
    q = deque([(start, 0)])
    visited = {start}
    while q:
        node, dist = q.popleft()
        if node == target:
            return dist
        for nxt in graph.get(node, []):
            if nxt not in visited:
                visited.add(nxt)
                q.append((nxt, dist + 1))
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bfsShortestPath(graph, start, target) {
  const queue = [start];
  const visited = new Set([start]);
  let head = 0, steps = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      if (node === target) return steps;
      for (const next of graph[node] || []) {
        if (!visited.has(next)) {
          visited.add(next); // 入队前立即标记！
          queue.push(next);
        }
      }
    }
    steps++;
  }
  return -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function bfsShortestPath(
  graph: Record<string, string[]>,
  start: string,
  target: string
): number {
  const queue: string[] = [start];
  const visited = new Set<string>([start]);
  let head = 0, steps = 0;

  while (head < queue.length) {
    const size = queue.length - head;
    for (let i = 0; i < size; i++) {
      const cur = queue[head++];
      if (cur === target) return steps;
      for (const next of graph[cur] ?? []) {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }
    steps++;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BfsShortestPath {
    public static int solve(Map<String, List<String>> graph, String start, String target) {
        Queue<String> q = new ArrayDeque<>();
        Set<String> visited = new HashSet<>();
        q.offer(start);
        visited.add(start);
        int steps = 0;
        while (!q.isEmpty()) {
            for (int sz = q.size(); sz > 0; sz--) {
                String cur = q.poll();
                if (cur.equals(target)) return steps;
                for (String nxt : graph.getOrDefault(cur, List.of())) {
                    if (visited.add(nxt)) q.offer(nxt);
                }
            }
            steps++;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <queue>

int bfsShortestPath(const std::vector<std::vector<int>>& adj, int start, int target) {
    std::vector<bool> vis(adj.size(), false);
    std::queue<int> q;
    q.push(start); vis[start] = true;
    int steps = 0;
    while (!q.empty()) {
        for (int sz = (int)q.size(); sz > 0; --sz) {
            int u = q.front(); q.pop();
            if (u == target) return steps;
            for (int v : adj[u]) {
                if (!vis[v]) { vis[v] = true; q.push(v); }
            }
        }
        ++steps;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func BFSShortestPath(adj map[string][]string, start, target string) int {
	q := []string{start}
	vis := map[string]bool{start: true}
	steps := 0
	for len(q) > 0 {
		sz := len(q)
		for i := 0; i < sz; i++ {
			u := q[0]; q = q[1:]
			if u == target { return steps }
			for _, v := range adj[u] {
				if !vis[v] {
					vis[v] = true
					q = append(q, v)
				}
			}
		}
		steps++
	}
	return -1
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
/* Adjacency-list BFS using fixed ring queue */
int bfsGridSteps(int n, int adj[][16], int deg[], int start, int target) {
    int q[256], vis[256] = {0}, dist[256] = {0};
    int head = 0, tail = 0;
    q[tail++] = start; vis[start] = 1;
    while (head < tail) {
        int u = q[head++];
        if (u == target) return dist[u];
        for (int i = 0; i < deg[u]; i++) {
            int v = adj[u][i];
            if (!vis[v]) {
                vis[v] = 1;
                dist[v] = dist[u] + 1;
                q[tail++] = v;
            }
        }
    }
    return -1;
}
```

</details>

## Curated LeetCode Practice

- [#994 Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) (Medium)
- [#102 Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) (Medium)
- [#127 Word Ladder](https://leetcode.com/problems/word-ladder/) (Hard)
- [#1091 Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) (Medium)

## Frequently Asked Questions

**Q: Why does BFS guarantee shortest paths in unweighted graphs while DFS does not?**

BFS explores strictly in order of increasing hop distance via a FIFO queue, so the first visit to the target is guaranteed optimal and can exit early. DFS plunges deep along one branch and must exhaustively compare paths to guarantee optimality.

**Q: Why must we mark nodes as visited before enqueuing rather than when dequeuing?**

Delaying visited marking until dequeue lets multiple nodes in the same layer enqueue the exact same shared neighbor over and over, causing exponential queue blowup on grids. Marking before enqueuing strictly caps queue insertions to once per node.

**Q: Why do array.shift() in JavaScript and list.pop(0) in Python hurt BFS performance?**

Removing index 0 from a contiguous array shifts every remaining element left in O(k) time, degrading BFS toward O(V²). Use an incrementing head pointer in JS or collections.deque.popleft() in Python for true O(1) dequeues.

**Q: What is Multi-Source BFS (such as LC 994 Rotting Oranges) and how does it work?**

Multi-Source BFS handles simultaneous expansion from multiple starting points (like multiple rotten oranges or water cells). Simply enqueue and mark ALL starting nodes together at step 0 before running the standard BFS loop—still O(V + E) total.

**Q: Why is Bidirectional BFS dramatically faster on problems like Word Ladder (LC 127)?**

With branching factor b and depth d, one-way BFS explores ~b^d states. Bidirectional BFS expands from both start and target (always expanding the smaller frontier), meeting around depth d/2 for only ~2 × b^(d/2) states—turning 1,000,000 states into ~2,000.

**Q: If a graph only has edge weights of 0 and 1, do I need Dijkstra's priority queue?**

No—use 0-1 BFS with a double-ended queue (deque)! Push neighbors reached via weight-0 edges to the front of the deque and weight-1 neighbors to the back, achieving linear O(V + E) shortest paths without priority-queue log overhead.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

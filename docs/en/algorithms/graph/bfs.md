# Breadth-First Search (BFS) (广度优先搜索（BFS）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Breadth-First Search (BFS) — Ripple outward level-by-level using a queue — guarantees shortest path in unweighted graphs and grids. It runs in O(V + E) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

![Breadth-First Search (BFS) Whiteboard Diagram](../../../../assets/whiteboard/bfs-en.jpg)

## BFS in Plain English

Drop a pebble into a still pond: ripples spread outward in concentric rings — distance 1 first, then distance 2, then distance 3.

Breadth-First Search uses a **FIFO Queue** to visit nodes in that exact ring-by-ring order.

## Why BFS Guarantees Shortest Paths on Unweighted Graphs

Because every node at distance `d` is explored before any node at distance `d + 1`, **the very first time BFS touches the goal, you are guaranteed it took the fewest possible steps**.

## The #1 BFS Bug That Causes TLE

Never mark `visited` when *dequeuing* a node — multiple neighbors in the same layer will push the same child into the queue repeatedly!

**Golden Rule**: Always mark `visited.add(next)` **right before enqueuing**, guaranteeing every node enters the queue at most once in $O(V + E)$ total time.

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

**Q: What are the time and space complexities of Breadth-First Search (BFS)?**

Breadth-First Search (BFS) operates in O(V + E) time and O(V) space.

**Q: What is the fastest way for beginners to master Breadth-First Search (BFS)?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Breadth-First Search (BFS) over alternatives?**

Ripple outward level-by-level using a queue — guarantees shortest path in unweighted graphs and grids. Reach for it whenever you encounter 广度优先搜索（BFS）, Breadth-First Search (BFS), bfs requirements.

**Q: What is the #1 interview pitfall with Breadth-First Search (BFS)?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# SPFA Algorithm (SPFA 最短路算法)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

SPFA Algorithm — Queue-optimized Bellman-Ford that only re-relaxes nodes whose distance improved — fast on sparse graphs. It runs in O(kE) / O(VE) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(kE) / O(VE)` | `O(V)` | `O(kE) / O(VE)` |

## Intuition First

**SPFA Algorithm** is a foundational pillar of **Graph Algorithms**. In plain English: Queue-optimized Bellman-Ford that only re-relaxes nodes whose distance improved — fast on sparse graphs.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(kE) / O(VE)` | Core asymptotic runtime |
| Space | `O(V)` | Auxiliary buffers or recursion call stack |


## When to Reach for SPFA Algorithm

Whenever a problem mentions cues like SPFA 最短路算法, SPFA Algorithm, spfa, 队列优化Bellman-Ford, or your brute-force draft risks Time Limit Exceeded, check whether **SPFA Algorithm** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def spfa(n: int, edges: list[tuple[int, int, int]], start: int) -> list[float] | None:
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
    dist = [float("inf")] * n
    in_queue = [False] * n
    cnt = [0] * n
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
                    cnt[v] += 1
                    if cnt[v] >= n:
                        return None  # Negative cycle
    return dist
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function spfa(n, edges, start) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);

  const dist = Array(n).fill(Infinity);
  const inQueue = Array(n).fill(false);
  const count = Array(n).fill(0);
  dist[start] = 0;

  const queue = [start];
  inQueue[start] = true;
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    inQueue[u] = false;
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        if (!inQueue[v]) {
          queue.push(v);
          inQueue[v] = true;
          if (++count[v] >= n) return null; // 检测到负权环
        }
      }
    }
  }
  return dist;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function spfa(n: number, edges: [number, number, number][], start: number): number[] | null {
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);
  const dist = Array<number>(n).fill(Infinity);
  const inQueue = Array<boolean>(n).fill(false);
  const cnt = Array<number>(n).fill(0);
  dist[start] = 0;
  const q = [start];
  inQueue[start] = true;
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    inQueue[u] = false;
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        if (!inQueue[v]) {
          q.push(v);
          inQueue[v] = true;
          if (++cnt[v] >= n) return null;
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

public class SPFA {
    public static int[] shortestPath(int n, int[][] edges, int start) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});

        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE / 2);
        boolean[] inQ = new boolean[n];
        int[] cnt = new int[n];
        dist[start] = 0;
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.offer(start);
        inQ[start] = true;

        while (!q.isEmpty()) {
            int u = q.poll();
            inQ[u] = false;
            for (int[] edge : adj.get(u)) {
                int v = edge[0], w = edge[1];
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    if (!inQ[v]) {
                        q.offer(v);
                        inQ[v] = true;
                        if (++cnt[v] >= n) return null;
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
#include <vector>
#include <queue>
#include <climits>

std::vector<int> spfa(int n, const std::vector<std::vector<std::pair<int,int>>>& adj, int start) {
    std::vector<int> dist(n, INT_MAX / 2), cnt(n, 0);
    std::vector<bool> inQ(n, false);
    std::queue<int> q;
    dist[start] = 0;
    q.push(start);
    inQ[start] = true;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        inQ[u] = false;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (!inQ[v]) {
                    q.push(v);
                    inQ[v] = true;
                    if (++cnt[v] >= n) return {}; // Negative cycle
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
package graph

import "math"

func SPFA(n int, edges [][3]int, start int) ([]int, bool) {
	adj := make([][][2]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], [2]int{e[1], e[2]})
	}
	dist := make([]int, n)
	for i := range dist {
		dist[i] = math.MaxInt32 / 2
	}
	inQ := make([]bool, n)
	cnt := make([]int, n)
	dist[start] = 0
	q := []int{start}
	inQ[start] = true
	for len(q) > 0 {
		u := q[0]
		q = q[1:]
		inQ[u] = false
		for _, ed := range adj[u] {
			v, w := ed[0], ed[1]
			if dist[u]+w < dist[v] {
				dist[v] = dist[u] + w
				if !inQ[v] {
					q = append(q, v)
					inQ[v] = true
					cnt[v]++
					if cnt[v] >= n {
						return nil, false
					}
				}
			}
		}
	}
	return dist, true
}
```

</details>

## Curated LeetCode Practice

- [#743 Network Delay Time](https://leetcode.com/problems/network-delay-time/) (Medium)
- [#787 Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of SPFA Algorithm?**

SPFA Algorithm operates in O(kE) / O(VE) time and O(V) space.

**Q: What is the fastest way for beginners to master SPFA Algorithm?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose SPFA Algorithm over alternatives?**

Queue-optimized Bellman-Ford that only re-relaxes nodes whose distance improved — fast on sparse graphs. Inside Graph Algorithms workflows, reach for SPFA Algorithm whenever you see SPFA 最短路算法, SPFA Algorithm, spfa requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with SPFA Algorithm?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is SPFA Algorithm actually used in real-world software engineering?**

As a core building block of Graph Algorithms, SPFA Algorithm powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering SPFA Algorithm?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

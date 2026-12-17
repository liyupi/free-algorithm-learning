# Eulerian Path (Hierholzer) (欧拉路径（一笔画）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Eulerian Path (Hierholzer) — Traverse every edge exactly once in O(E) time with Hierholzer's post-order stack algorithm. It runs in O(E log E) time and O(V + E) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(E log E)` | `O(V + E)` | `O(E log E)` |

## Start with an Everyday Puzzle

Imagine laying one unbroken strip of LED tape across four checkpoints so every walkway is covered once with zero overlaps. That classic one-stroke drawing puzzle is an **Eulerian Path** (or an **Eulerian Circuit** if you end back at the start).

## Why Trial and Error Fails

With four paths you can doodle a solution quickly, yet on dozens of intersections brute-force backtracking times out, and some graphs are mathematically impossible to draw in one stroke.

## Two Clean Steps to Solve It

Check existence first by counting each vertex's **degree**. Passing through any middle vertex in an undirected graph uses two edges (in and out), so middle vertices need even degree. All even degrees means any start works; exactly two odd vertices must be start and end; more than two odd vertices means no path exists. Directed graphs follow the same balance with **out-degree** and **in-degree**: either `out = in` everywhere, or one vertex has `out - in = 1` (start) and one has `in - out = 1` (end).

Next, run **Hierholzer's algorithm**. Walk greedily from the start, deleting every edge as you cross it. At any dead end, push the vertex onto a stack and backtrack to the last vertex with unused edges. Once all edges are gone, reverse the stack.

## Hand Trace on Four Nodes

Take directed edges `A -> B`, `B -> C`, `C -> B`, and `B -> D`. `A` is the start (`out - in = 1`) and `D` is the end (`in - out = 1`).

1. Cross `A -> B` (delete it), then suppose we take `B -> D` (delete it).
2. Stuck at `D`, push `D` onto the stack (`[D]`) and backtrack to `B`.
3. `B` still has `B -> C -> B`; traverse and delete both edges.
4. Unwinding pushes `B, C, B, A`, yielding `[D, B, C, B, A]`.
5. Reverse to get `A -> B -> C -> B -> D`, crossing all four edges once.

## When to Reach for It

Classic applications include LeetCode 332 (Reconstruct Itinerary), DNA fragment assembly, and robotic sweeping routes.

## Common Coding Pitfalls

Verify that all edges sit inside one connected component, since isolated edges break the tour even with valid degrees. Pop edges from adjacency lists in `O(1)` as you walk to prevent loops and keep runtime linear, and never forget to reverse the post-order stack before returning.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict

def find_eulerian_path(tickets: list[list[str]], start: str = "JFK") -> list[str]:
    adj = defaultdict(list)
    for u, v in sorted(tickets, reverse=True):
        adj[u].append(v)
    route, stack = [], [start]
    while stack:
        while adj[stack[-1]]:
            stack.append(adj[stack[-1]].pop())
        route.append(stack.pop())
    return route[::-1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// Hierholzer 算法求字典序最小欧拉路径（LC 332 重新安排行程模板）
function findEulerianPath(tickets, start = "JFK") {
  const adj = new Map();
  for (const [u, v] of tickets) {
    if (!adj.has(u)) adj.set(u, []);
    adj.get(u).push(v);
  }
  for (const list of adj.values()) list.sort().reverse(); // 逆序便于 O(1) pop

  const route = [];
  const stack = [start];
  while (stack.length) {
    const u = stack[stack.length - 1];
    const nexts = adj.get(u);
    if (nexts && nexts.length > 0) {
      stack.push(nexts.pop());
    } else {
      route.push(stack.pop());
    }
  }
  return route.reverse();
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function findEulerianPath(tickets: [string, string][], start = "JFK"): string[] {
  const adj = new Map<string, string[]>();
  for (const [u, v] of tickets) {
    const list = adj.get(u) ?? [];
    list.push(v);
    adj.set(u, list);
  }
  for (const list of adj.values()) list.sort().reverse();
  const route: string[] = [];
  const stack = [start];
  while (stack.length) {
    const u = stack[stack.length - 1];
    const nexts = adj.get(u);
    if (nexts && nexts.length) stack.push(nexts.pop()!);
    else route.push(stack.pop()!);
  }
  return route.reverse();
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class EulerianPath {
    public static List<String> findItinerary(List<List<String>> tickets) {
        Map<String, PriorityQueue<String>> adj = new HashMap<>();
        for (List<String> t : tickets) {
            adj.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).offer(t.get(1));
        }
        LinkedList<String> route = new LinkedList<>();
        Deque<String> stack = new ArrayDeque<>();
        stack.push("JFK");
        while (!stack.isEmpty()) {
            PriorityQueue<String> pq = adj.get(stack.peek());
            if (pq != null && !pq.isEmpty()) stack.push(pq.poll());
            else route.addFirst(stack.pop());
        }
        return route;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <string>
#include <unordered_map>
#include <queue>
#include <algorithm>

std::vector<std::string> findItinerary(const std::vector<std::pair<std::string,std::string>>& tickets) {
    std::unordered_map<std::string, std::priority_queue<std::string, std::vector<std::string>, std::greater<>>> adj;
    for (const auto& [u, v] : tickets) adj[u].push(v);
    std::vector<std::string> route, st = {"JFK"};
    while (!st.empty()) {
        auto& pq = adj[st.back()];
        if (!pq.empty()) { st.push_back(pq.top()); pq.pop(); }
        else { route.push_back(st.back()); st.pop_back(); }
    }
    std::reverse(route.begin(), route.end());
    return route;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "sort"

func FindEulerianPath(tickets [][2]string, start string) []string {
	adj := map[string][]string{}
	for _, t := range tickets {
		adj[t[0]] = append(adj[t[0]], t[1])
	}
	for k := range adj {
		sort.Sort(sort.Reverse(sort.StringSlice(adj[k])))
	}
	var route []string
	stack := []string{start}
	for len(stack) > 0 {
		u := stack[len(stack)-1]
		if len(adj[u]) > 0 {
			nxt := adj[u][len(adj[u])-1]
			adj[u] = adj[u][:len(adj[u])-1]
			stack = append(stack, nxt)
		} else {
			route = append(route, u)
			stack = stack[:len(stack)-1]
		}
	}
	for i, j := 0, len(route)-1; i < j; i, j = i+1, j-1 {
		route[i], route[j] = route[j], route[i]
	}
	return route
}
```

</details>

## Curated LeetCode Practice

- [#332 Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/) (Hard)
- [#2097 Valid Arrangement of Pairs](https://leetcode.com/problems/valid-arrangement-of-pairs/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Eulerian Path (Hierholzer)?**

Eulerian Path (Hierholzer) operates in O(E log E) time and O(V + E) space.

**Q: What is the fastest way for beginners to master Eulerian Path (Hierholzer)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Eulerian Path (Hierholzer) over alternatives?**

Traverse every edge exactly once in O(E) time with Hierholzer's post-order stack algorithm. Inside Graph Algorithms workflows, reach for Eulerian Path (Hierholzer) whenever you see 欧拉路径（一笔画）, Eulerian Path (Hierholzer), eulerianPath requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Eulerian Path (Hierholzer)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Eulerian Path (Hierholzer) actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Eulerian Path (Hierholzer) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Eulerian Path (Hierholzer)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

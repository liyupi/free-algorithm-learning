# Breadth-First Search (BFS) (广度优先搜索（BFS）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Breadth-First Search (BFS) explores a graph or tree level by level from a starting vertex using a FIFO queue, running in O(V + E) time and O(V) space. Like ripples spreading from a pebble dropped into a pond, it finishes every node at distance 1 before touching distance 2.

Whenever every edge has equal cost, the very first time BFS reaches the target is guaranteed to be a shortest path, and the exact same skeleton extends cleanly to multi-source expansion and deque-based 0-1 BFS. Its main trade-off is memory: storing an entire frontier layer at once uses more RAM than DFS on wide branching graphs.

Social-network friend suggestions, web crawlers prioritizing shallow pages, grid pathfinding for games and warehouse robots, and service-dependency blast-radius analysis all rely on BFS. The #1 habit every beginner must lock in is marking each neighbor visited right before enqueuing—never upon dequeuing.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

![Breadth-First Search (BFS) Whiteboard Diagram](../../../../assets/whiteboard/bfs-en.jpg)

## Understanding Level-Order Ripples Through a Theme Park

Suppose you get separated from a friend inside a sprawling theme park whose plazas and walkways form an unweighted graph. You are standing at entrance `A`, your friend is waiting at plaza `F`, and you want the route passing through the **fewest intersections**.

If you pick one branch and plunge all the way down like [Depth-First Search (DFS)](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), you might wander across half the park even when `F` sits only two intersections away. Proving optimality with DFS forces you to inspect multiple paths and compare lengths.

**Breadth-First Search (BFS)** flips that strategy into concentric ripples. Just like dropping a pebble into a calm pond, BFS examines every intersection `1` step away before touching anything `2` steps away, then `3` steps away, and so on.

**In any unweighted graph where every edge costs the same, the very first moment BFS touches the target is guaranteed to be a shortest path.**

## Why a FIFO Queue Guarantees Shortest Paths in Unweighted Graphs

How does code guarantee that every distance-1 node finishes before any distance-2 node cuts ahead? That job belongs to a First-In-First-Out [Queue](https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

Start node `A` enters the queue first at distance `0`. When `A` is dequeued, all of its unvisited neighbors join the back of the queue at distance `1`. As those distance-1 nodes drain from the front, the distance-2 nodes they discover must wait behind every remaining distance-1 sibling.

Recording `levelSize = queue.length - head` at the start of each outer iteration lets you drain one exact distance ring before incrementing `steps`. Every vertex enters and leaves the queue at most once ($O(V)$), and every edge in the [Adjacency List](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) is inspected a constant number of times ($O(E)$).

| Dimension | Complexity / Behavior | Why |
| --- | --- | --- |
| Time Complexity | $O(V + E)$ | Each vertex is enqueued at most once; each edge is scanned a constant number of times |
| Space Complexity | $O(V)$ | Queue and `visited` set store at most all vertices |
| Unweighted Shortest Path | Strictly optimal | FIFO ordering keeps discovered distances monotonically non-decreasing |
| Weighted Shortest Path | Not guaranteed | Counts edge hops rather than accumulated edge weights |
| Backing Container | Queue / Deque | Swapping in a deque solves 0-1 weighted graphs in linear time |

## Step-by-Step Trace of Level-Order Expansion

Let's walk through a 6-node directed graph—`A -> [B, C]`, `B -> [D, E]`, `C -> [F]`, `D -> []`, `E -> [F]`, `F -> []`—finding both the shortest hop count and the path from `A` to `F`.

![Marking visited before enqueue caps each grid cell to 1 push, whereas marking on dequeue causes duplicate explosion](../../../../assets/whiteboard/bfs-visited-timing-en.jpg)

| Layer `steps` | Dequeued in Layer | Neighbor Exploration & Enqueue | Queue After Layer | `visited` Set |
| --- | --- | --- | --- | --- |
| Layer `0` | `A` | Mark & enqueue `B, C` with `parent = A` | `[B, C]` | `{A, B, C}` |
| Layer `1` | `B`, then `C` | `B` marks/enqueues `D, E`; `C` marks/enqueues `F` (`parent = C`) | `[D, E, F]` | `{A, B, C, D, E, F}` |
| Layer `2` | `D`, `E`, `F` | `D` has no edges; `E` skips `F` (already visited); pop `F` → target hit! | Return `2` | `{A, B, C, D, E, F}` |

Notice what happens when `E` is popped in Layer `2`: even though `E -> F` exists, `C` already added `F` to `visited` right before enqueuing it in Layer `1`. As a result, `E` skips `F` cleanly without queuing a duplicate or overwriting `F`'s optimal parent `C`.

That exact moment exposes the #1 TLE bug in BFS: **marking `visited` when dequeuing instead of right before enqueuing**. On a 2D grid, diagonal neighbors `(0, 1)` and `(1, 0)` both connect to `(1, 1)`. If you wait until dequeue to mark `visited`, both enqueue `(1, 1)`, and every subsequent layer doubles the duplicates until the queue explodes exponentially! **Always mark `visited` the instant you enqueue a neighbor.**

Also watch out for language-level $O(n)$ dequeue traps: `array.shift()` in JavaScript and `list.pop(0)` in Python shift every remaining element left, silently degrading BFS from $O(V + E)$ toward $O(V^2)$. Use an advancing `head` pointer in JavaScript and `collections.deque.popleft()` in Python for genuine $O(1)$ dequeues.

## Four Real-World Engineering Applications of BFS

BFS powers production systems well beyond textbook mazes.

Social platforms compute "People You May Know" and degree-of-separation metrics via bounded-depth BFS: Layer 1 yields direct connections, Layer 2 surfaces second-degree friends ranked by mutual connections, and stopping at depth 2 prevents scanning billions of distant profiles.

Web crawlers schedule frontier URLs with BFS so they index homepages, top-level categories, and authoritative pages first rather than getting trapped indefinitely inside deep calendar archives or dynamically generated query strings.

Game engines and warehouse AGV robot fleets run multi-source BFS over uniform floor grids from all charging stations or exits simultaneously, precomputing an entire $O(R \times C)$ distance field in one sweep so hundreds of agents look up optimal next steps in $O(1)$.

Incident-response and microservice observability platforms also traverse reverse dependency graphs with BFS from a failing core service, grouping directly affected tier-1 endpoints before cascading downstream consumers so engineers trip circuit breakers in priority order.

## Choosing Between BFS, DFS, and Weighted Shortest Paths

Pick BFS whenever edges share uniform cost and you need minimum hops, minimum spread time, or level-by-level grouping. Choose [DFS](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for connectivity, component counting, cycle detection, topological ordering, or exhaustive path generation where recursion is concise and memory scales only with path depth—see [BFS vs. DFS](https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for the complete breakdown.

When edges carry varying positive weights (like real road travel times), switch to [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). If edge weights are strictly `0` or `1`, a [Deque](https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) runs 0-1 BFS in linear $O(V + E)$ without heap overhead. And when you know the exact target upfront in a high-branching state space, upgrade to [Bidirectional BFS](https://algo.codefather.cn/en/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Standard Shortest-Path BFS, Then Multi-Source 0-1 BFS

Let's implement two progressive templates across 6 languages: first a clean single-source shortest path solver with parent reconstruction, then a unified multi-source and 0-1 BFS engine backed by a true $O(1)$ deque.

### 1. Single-Source Shortest Path With Path Reconstruction

Notice how the advancing `head` index avoids `shift()`, `visited` is recorded before enqueue, and `parent` pointers reconstruct the exact route from `start` to `target`. Switch languages below or hit **Run** in JavaScript to verify the live assertions.

#### 💻 Single-Source Unweighted Shortest Path & Path Reconstruction

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def bfs_shortest_path(graph: dict[str, list[str]], start: str, target: str) -> tuple[int, list[str]]:
    if start == target:
        return 0, [start]

    q = deque([start])
    visited = {start}
    parent: dict[str, str | None] = {start: None}
    steps = 0

    while q:
        for _ in range(len(q)):
            cur = q.popleft()
            if cur == target:
                path: list[str] = []
                node: str | None = target
                while node is not None:
                    path.append(node)
                    node = parent[node]
                path.reverse()
                return steps, path
            for nxt in graph.get(cur, []):
                if nxt not in visited:
                    visited.add(nxt)  # 入队前立即标记
                    parent[nxt] = cur
                    q.append(nxt)
        steps += 1

    return -1, []
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bfsShortestPath(graph, start, target) {
  if (start === target) return { distance: 0, path: [start] };

  const queue = [start];
  const visited = new Set([start]);
  const parent = new Map();
  let head = 0;
  let steps = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    for (let i = 0; i < levelSize; i++) {
      const cur = queue[head++];
      if (cur === target) {
        const path = [];
        let node = target;
        while (node !== undefined) {
          path.push(node);
          node = parent.get(node);
        }
        path.reverse();
        return { distance: steps, path };
      }
      for (const next of graph[cur] || []) {
        if (!visited.has(next)) {
          visited.add(next); // 入队前立刻标记，防止同层重复入队
          parent.set(next, cur);
          queue.push(next);
        }
      }
    }
    steps++;
  }
  return { distance: -1, path: [] };
}

// 运行演示与自测
const parkMap = {
  A: ["B", "C"],
  B: ["D", "E"],
  C: ["F"],
  D: [],
  E: ["F"],
  F: [],
};
const res1 = bfsShortestPath(parkMap, "A", "F");
const res2 = bfsShortestPath(parkMap, "F", "A");
const res3 = bfsShortestPath(parkMap, "A", "A");
console.log("A -> F:", res1);
console.log("F -> A (不可达):", res2);
const ok =
  res1.distance === 2 &&
  res1.path.join("->") === "A->C->F" &&
  res2.distance === -1 &&
  res3.distance === 0;
console.log(ok ? "✅ 标准 BFS 最短路与路径还原自测通过" : "❌ 检查 BFS 实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface BfsResult {
  distance: number;
  path: string[];
}

export function bfsShortestPath(
  graph: Record<string, string[]>,
  start: string,
  target: string
): BfsResult {
  if (start === target) return { distance: 0, path: [start] };

  const queue: string[] = [start];
  const visited = new Set<string>([start]);
  const parent = new Map<string, string>();
  let head = 0;
  let steps = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    for (let i = 0; i < levelSize; i++) {
      const cur = queue[head++];
      if (cur === target) {
        const path: string[] = [];
        let node: string | undefined = target;
        while (node !== undefined) {
          path.push(node);
          node = parent.get(node);
        }
        path.reverse();
        return { distance: steps, path };
      }
      for (const next of graph[cur] ?? []) {
        if (!visited.has(next)) {
          visited.add(next);
          parent.set(next, cur);
          queue.push(next);
        }
      }
    }
    steps++;
  }
  return { distance: -1, path: [] };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BfsShortestPath {
    public static List<String> shortestPath(
            Map<String, List<String>> graph, String start, String target) {
        if (start.equals(target)) return List.of(start);

        Queue<String> queue = new ArrayDeque<>();
        Set<String> visited = new HashSet<>();
        Map<String, String> parent = new HashMap<>();
        queue.offer(start);
        visited.add(start);

        while (!queue.isEmpty()) {
            for (int sz = queue.size(); sz > 0; sz--) {
                String cur = queue.poll();
                if (cur.equals(target)) {
                    LinkedList<String> path = new LinkedList<>();
                    for (String node = target; node != null; node = parent.get(node)) {
                        path.addFirst(node);
                    }
                    return path;
                }
                for (String nxt : graph.getOrDefault(cur, List.of())) {
                    if (visited.add(nxt)) {
                        parent.put(nxt, cur);
                        queue.offer(nxt);
                    }
                }
            }
        }
        return List.of();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <queue>
#include <vector>

std::vector<int> bfsShortestPath(
    const std::vector<std::vector<int>>& adj, int start, int target) {
    int n = static_cast<int>(adj.size());
    std::vector<bool> visited(n, false);
    std::vector<int> parent(n, -1);
    std::queue<int> q;
    q.push(start);
    visited[start] = true;

    while (!q.empty()) {
        int cur = q.front();
        q.pop();
        if (cur == target) {
            std::vector<int> path;
            for (int v = target; v != -1; v = parent[v]) path.push_back(v);
            std::reverse(path.begin(), path.end());
            return path;
        }
        for (int nxt : adj[cur]) {
            if (!visited[nxt]) {
                visited[nxt] = true;
                parent[nxt] = cur;
                q.push(nxt);
            }
        }
    }
    return {};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func BFSShortestPath(adj map[string][]string, start, target string) (int, []string) {
	if start == target {
		return 0, []string{start}
	}
	queue := []string{start}
	visited := map[string]bool{start: true}
	parent := map[string]string{}
	steps := 0

	for len(queue) > 0 {
		levelSize := len(queue)
		for i := 0; i < levelSize; i++ {
			cur := queue[0]
			queue = queue[1:]
			if cur == target {
				path := []string{}
				for node, ok := target, true; ok; node, ok = parent[node] {
					path = append(path, node)
				}
				for l, r := 0, len(path)-1; l < r; l, r = l+1, r-1 {
					path[l], path[r] = path[r], path[l]
				}
				return steps, path
			}
			for _, nxt := range adj[cur] {
				if !visited[nxt] {
					visited[nxt] = true
					parent[nxt] = cur
					queue = append(queue, nxt)
				}
			}
		}
		steps++
	}
	return -1, nil
}
```

</details>


### 2. Upgrade to Multi-Source & Deque-Based 0-1 BFS

Two small upgrades turn plain BFS into a powerhouse: seed **all** starting sources at distance `0` together for Multi-Source BFS, and replace the queue with a **double-ended queue**—pushing `0`-cost transitions to the **front** (same distance, process immediately) and `1`-cost transitions to the **back** (next distance layer). That maintains non-decreasing order in strict $O(V + E)$ time with zero priority queue!

![0-1 BFS pushes weight-0 neighbors to the deque front and weight-1 neighbors to the back for linear O(V + E)](../../../../assets/whiteboard/bfs-01-deque-en.jpg)

#### 💻 Multi-Source & Deque-Based 0-1 BFS in Linear O(V + E)

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def multi_source_zero_one_bfs(
    n: int, adj: list[list[tuple[int, int]]], starts: list[int]
) -> list[float]:
    dist = [float("inf")] * n
    dq: deque[int] = deque()
    for s in starts:
        dist[s] = 0
        dq.append(s)

    while dq:
        u = dq.popleft()
        for v, w in adj[u]:
            nd = dist[u] + w
            if nd < dist[v]:
                dist[v] = nd
                if w == 0:
                    dq.appendleft(v)
                else:
                    dq.append(v)
    return dist
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ArrayDeque {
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
  get size() { return this.back - this.front; }
}

// 统一支持多源起点 starts 与 0/1 边权：0 权推队头，1 权推队尾
function multiSourceZeroOneBfs(n, adj, starts) {
  const dist = new Array(n).fill(Infinity);
  const dq = new ArrayDeque();

  for (const s of starts) {
    dist[s] = 0;
    dq.pushBack(s);
  }

  while (dq.size > 0) {
    const u = dq.popFront();
    for (const [v, w] of adj[u]) {
      const nextDist = dist[u] + w;
      if (nextDist < dist[v]) {
        dist[v] = nextDist;
        if (w === 0) dq.pushFront(v);
        else dq.pushBack(v);
      }
    }
  }
  return dist;
}

// 1) 验证多源 BFS：节点 0 与 4 同时出发在链 0-1-2-3-4 上扩散
const chainAdj = [
  [[1, 1]],
  [[0, 1], [2, 1]],
  [[1, 1], [3, 1]],
  [[2, 1], [4, 1]],
  [[3, 1]],
];
const multiDist = multiSourceZeroOneBfs(5, chainAdj, [0, 4]);
console.log("多源扩散结果:", multiDist);

// 2) 验证 0-1 BFS：直达 0->1 花 1，但免费绕行 0->2->3->1 花 0
const zeroOneAdj = [
  [[1, 1], [2, 0]],
  [[4, 1]],
  [[3, 0]],
  [[1, 0]],
  [],
];
const zoDist = multiSourceZeroOneBfs(5, zeroOneAdj, [0]);
console.log("0-1 BFS 结果:", zoDist);

const ok =
  multiDist.join(",") === "0,1,2,1,0" &&
  zoDist[1] === 0 &&
  zoDist[4] === 1;
console.log(ok ? "✅ 多源 BFS 与 0-1 BFS 自测全部通过" : "❌ 检查 0-1 BFS 实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class ArrayDeque<T> {
  private items = new Map<number, T>();
  private front = 0;
  private back = 0;

  pushFront(val: T): void { this.items.set(--this.front, val); }
  pushBack(val: T): void { this.items.set(this.back++, val); }
  popFront(): T {
    const val = this.items.get(this.front) as T;
    this.items.delete(this.front++);
    return val;
  }
  get size(): number { return this.back - this.front; }
}

export function multiSourceZeroOneBfs(
  n: number,
  adj: [number, 0 | 1][][],
  starts: number[]
): number[] {
  const dist = new Array<number>(n).fill(Infinity);
  const dq = new ArrayDeque<number>();

  for (const s of starts) {
    dist[s] = 0;
    dq.pushBack(s);
  }

  while (dq.size > 0) {
    const u = dq.popFront();
    for (const [v, w] of adj[u]) {
      const nd = dist[u] + w;
      if (nd < dist[v]) {
        dist[v] = nd;
        if (w === 0) dq.pushFront(v);
        else dq.pushBack(v);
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

public class ZeroOneBfs {
    public static int[] solve(int n, List<int[]>[] adj, int[] starts) {
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        Deque<Integer> dq = new ArrayDeque<>();

        for (int s : starts) {
            dist[s] = 0;
            dq.addLast(s);
        }

        while (!dq.isEmpty()) {
            int u = dq.pollFirst();
            for (int[] edge : adj[u]) {
                int v = edge[0], w = edge[1];
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    if (w == 0) dq.addFirst(v);
                    else dq.addLast(v);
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

std::vector<int> multiSourceZeroOneBfs(
    int n, const std::vector<std::vector<std::pair<int, int>>>& adj,
    const std::vector<int>& starts) {
    const int INF = std::numeric_limits<int>::max();
    std::vector<int> dist(n, INF);
    std::deque<int> dq;
    for (int s : starts) {
        dist[s] = 0;
        dq.push_back(s);
    }
    while (!dq.empty()) {
        int u = dq.front();
        dq.pop_front();
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (w == 0) dq.push_front(v);
                else dq.push_back(v);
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

import (
	"container/list"
	"math"
)

type ZeroOneEdge struct{ To, W int }

func MultiSourceZeroOneBFS(n int, adj [][]ZeroOneEdge, starts []int) []int {
	dist := make([]int, n)
	for i := range dist {
		dist[i] = math.MaxInt
	}
	dq := list.New()
	for _, s := range starts {
		dist[s] = 0
		dq.PushBack(s)
	}
	for dq.Len() > 0 {
		u := dq.Remove(dq.Front()).(int)
		for _, e := range adj[u] {
			if nd := dist[u] + e.W; nd < dist[e.To] {
				dist[e.To] = nd
				if e.W == 0 {
					dq.PushFront(e.To)
				} else {
					dq.PushBack(e.To)
				}
			}
		}
	}
	return dist
}
```

</details>


## Common Variants and What to Learn Next

Several staple graph techniques are direct variations of BFS: binary tree level-order traversal drops the `visited` set on acyclic trees; Multi-Source BFS collapses $K$ separate searches into one $O(V + E)$ wave; Kahn's [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) seeds a BFS queue with every zero-in-degree vertex; and [Bipartite Graph Checking](https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) alternates two colors layer by layer to catch odd cycles.

Keep your graph search momentum rolling along this progression:

1. Contrast BFS directly against [Depth-First Search (DFS)](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to lock in stack vs. queue intuition.
2. Explore [Bidirectional BFS](https://algo.codefather.cn/en/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how expanding from both ends collapses exponential search trees.
3. Cement the templates with three curated problems: [Binary Tree Level Order Traversal](https://algo.codefather.cn/en/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Rotting Oranges](https://algo.codefather.cn/en/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Number of Islands](https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#994 Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) (Medium)
- [#102 Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) (Medium)
- [#1091 Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) (Medium)
- [#542 01 Matrix](https://leetcode.com/problems/01-matrix/) (Medium)
- [#1368 Minimum Cost to Make at Least One Valid Path in a Grid](https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/) (Hard)

## Frequently Asked Questions

**Q: Why does BFS find shortest paths in unweighted graphs while DFS does not?**

BFS expands strictly in non-decreasing hop order via a FIFO queue, so the very first hit on the target is guaranteed shortest. DFS dives down one branch and must exhaustively compare paths to guarantee optimality.

**Q: Why must BFS mark nodes visited before enqueuing rather than after dequeuing?**

Delaying visited marking until dequeue allows multiple nodes in the same layer to enqueue shared neighbors repeatedly, causing exponential queue blowup on grids. Marking on enqueue caps every vertex to at most one insertion.

**Q: How do I reconstruct the actual shortest path nodes in BFS?**

Maintain a parent map/array recording parent[next] = cur when next is first discovered. Upon reaching target, follow parent pointers backward to start and reverse the list—using only O(V) memory instead of cloning path arrays in the queue.

**Q: What is Multi-Source BFS and why does enqueuing all sources together work?**

Enqueuing every source at distance 0 is mathematically equivalent to running plain BFS from a virtual super-source connected to all starting nodes, keeping distances strictly monotonic in a single O(V + E) pass.

**Q: When can I replace Dijkstra with 0-1 BFS, and what is the advantage?**

Whenever all edge weights are strictly 0 or 1, 0-1 BFS uses a deque (front for 0, back for 1) to eliminate the O(log V) heap operations of Dijkstra and run in linear O(V + E) time.

**Q: Why does JavaScript array.shift() cause BFS submissions to TLE on large inputs?**

Array.shift() removes index 0 and shifts every remaining element left in O(n) time, turning O(V + E) BFS into O(V²) when queues grow large. Advancing a head pointer via queue[head++] keeps dequeues strict O(1).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

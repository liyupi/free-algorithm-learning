# Adjacency List (邻接表)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

An Adjacency List represents a graph by attaching a compact list of direct neighbors to every vertex instead of reserving a full grid. Its space footprint stays strictly O(V + E) and iterating a node's neighbors runs in O(deg(v)), while checking whether an arbitrary edge (u, v) exists takes O(deg(u)) unless backed by a hash set.

Social graphs, map road intersections, microservice call topologies, and over 90% of coding-interview graph problems rely on adjacency lists as their default storage format.

If you are learning graph representations for the first time, hold onto one core idea: only store edges that actually exist. That single habit explains why sparse graphs stay blazingly fast and memory-efficient.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(deg)` | `O(V + E)` | `O(deg)` |

![Adjacency List Whiteboard Diagram](../../../../assets/whiteboard/adjacencyList-en.jpg)

## Understanding Adjacency Lists Through a Contact Book

Imagine running a developer community with 100,000 registered users and needing to store friendships in RAM. A naive 100,000 × 100,000 grid requires 10 billion cells, yet over 99.9% of those cells sit empty as zeros because each person only knows a few dozen or hundred friends. That single table would blow past dozens of gigabytes of memory before serving a single query.

![A sparse graph wastes most cells in a full grid, whereas an adjacency list stores only real edges](../../../../assets/whiteboard/adjacencyList-contact-book-en.jpg)

An **Adjacency List** takes a far more practical approach. Instead of reserving a slot for every stranger on the planet, each vertex keeps its own compact contact list holding only the neighbors directly connected to it.

In memory, an adjacency list combines two layers. The outer container is an array of length $V$ (or a hash map when vertex IDs are strings like usernames or airport codes), where slot `u` holds the neighbor list of vertex `u`. The inner container is typically a dynamic array (like Java `ArrayList`, C++ `std::vector`, or JS `Array`), a linked list, or a hash set.

For example, take 4 vertices `0, 1, 2, 3` with undirected edges `(0, 1)`, `(0, 2)`, and `(1, 3)`. Slot `0` stores `[1, 2]`, slot `1` stores `[0, 3]`, slot `2` stores `[0]`, and slot `3` stores `[1]`. Zero empty padding, strictly proportional to the vertices and edges that actually exist.

**Most real-world networks are sparse graphs with huge vertex counts and small average degrees. Cutting memory from $O(V^2)$ down to $O(V + E)$ is why adjacency lists dominate both production engineering and coding interviews.**

## Why Iterating Neighbors Feels Instant

Once you picture the memory layout, every operation complexity makes immediate sense.

Most graph algorithms rarely ask random pairwise edge questions in a tight loop. What [Breadth-First Search (BFS)](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Depth-First Search (DFS)](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) actually execute millions of times is `for (const v of adj[u])`: inspect every neighbor of the current node and expand outward.

Because all neighbors of `u` sit grouped together, scanning them touches strictly $\text{deg}(u)$ entries and skips every unrelated vertex. Across a full traversal, every directed edge is inspected once (twice for undirected edges), locking total traversal time at $O(V + E)$. Appending a new edge to `adj[u]` is amortized $O(1)$.

The trade-off appears when checking whether a specific edge `(u, v)` exists or removing a single edge. With plain dynamic arrays, you must scan `adj[u]` in $O(\text{deg}(u))$.

| Operation | What Happens Under the Hood | Time Complexity |
| --- | --- | --- |
| Total Space | $V$ outer buckets plus $E$ directed (or $2E$ undirected) neighbor entries | $O(V + E)$ |
| Add Edge `(u, v)` | Append `v` to `adj[u]` (and `u` to `adj[v]` if undirected) | Amortized $O(1)$ |
| Iterate Neighbors of `u` | Scan `adj[u]` sequentially without touching non-neighbors | $O(\text{deg}(u))$ |
| Check Edge `(u, v)` | Linear scan over `adj[u]` (amortized $O(1)$ if inner bucket is a HashSet) | $O(\text{deg}(u))$ |
| Remove Edge `(u, v)` | Locate and remove `v` inside `adj[u]` | $O(\text{deg}(u))$ |
| Add Isolated Vertex | Append an empty bucket to the outer array or insert a new map key | Amortized $O(1)$ |

If your workload demands both sparse memory savings and $O(1)$ edge lookups, swap the inner list for a hash set (`Set` / `HashSet`) or sort static neighbor lists for binary search.

## Where Adjacency Lists Power Production Systems

Adjacency lists are far more than interview boilerplate; they sit at the core of massive production infrastructure.

Social networks store follower and friend graphs partitioned by user ID. Even with hundreds of millions of accounts, each user's adjacency list stays small enough that computing mutual friends or two-hop recommendations only expands local neighbor lists instead of scanning the entire user base.

Navigation engines model road networks the same way. A major city contains hundreds of thousands of intersections, yet each intersection connects to only 3 to 5 road segments. Storing weighted road segments in an adjacency list allows [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [A* Search](https://algo.codefather.cn/en/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to compute traffic-aware routes in milliseconds.

Distributed tracing platforms such as Jaeger and SkyWalking model microservice dependency topologies as adjacency lists where each service records its direct downstream calls, making blast-radius analysis fast during latency incidents. Knowledge-graph recommenders similarly link learning topics and practice problems through sparse neighbor lists.

## Adjacency List vs. Adjacency Matrix vs. Edge List

Choosing between an [Adjacency List](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), an [Adjacency Matrix](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and an [Edge List](https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) boils down to graph density and access patterns.

If $V = 100{,}000$ and $E = 200{,}000$, an adjacency list uses a few megabytes while a $V \times V$ matrix instantly triggers out-of-memory crashes. Conversely, if a graph has only $V \le 400$ dense vertices or you are running [Floyd-Warshall](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), a matrix gives $O(1)$ lookups and great cache locality. Finally, if your algorithm never queries per-vertex neighbors and simply sorts all edges globally—like [Kruskal's MST](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—a flat Edge List is the cleanest fit.

## Build a Dynamic Adjacency List, Then Try a Flat-Array Forward Star

Let's implement the adjacency list in two progressive stages: first a clean dynamic-array implementation for everyday engineering and interviews, then a zero-fragmentation static-array Forward Star used in high-performance graph engines.

![Chain Forward Star flattens all outgoing edges of vertex 0 into parallel head, to, and next arrays](../../../../assets/whiteboard/adjacencyList-forward-star-en.jpg)

### 1. Standard Dynamic-Array Adjacency List

When vertices are numbered `0..n-1`, an array of dynamic arrays is fast and concise. Watch one classic bug when removing an undirected edge `(u, v)`: you must erase `v` from `adj[u]` **and** `u` from `adj[v]`, or you leave behind a half-deleted ghost edge.

#### 💻 Dynamic-Array Adjacency List (AdjacencyListGraph)

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


class AdjacencyListGraph:
    def __init__(self, vertex_count: int, directed: bool = False):
        self.v = vertex_count
        self.directed = directed
        self.adj = [[] for _ in range(vertex_count)]

    def add_edge(self, u: int, v: int) -> None:
        self.adj[u].append(v)
        if not self.directed:
            self.adj[v].append(u)

    def has_edge(self, u: int, v: int) -> bool:
        return v in self.adj[u]

    def remove_edge(self, u: int, v: int) -> None:
        self.adj[u] = [x for x in self.adj[u] if x != v]
        if not self.directed:
            self.adj[v] = [x for x in self.adj[v] if x != u]

    def bfs(self, start: int) -> list[int]:
        visited = [False] * self.v
        visited[start] = True
        queue = deque([start])
        order = []
        while queue:
            cur = queue.popleft()
            order.append(cur)
            for nxt in self.adj[cur]:
                if not visited[nxt]:
                    visited[nxt] = True
                    queue.append(nxt)
        return order
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AdjacencyListGraph {
  constructor(vertexCount, directed = false) {
    this.v = vertexCount;
    this.directed = directed;
    // 注意：不能写 new Array(v).fill([])，否则会共享同一个数组引用
    this.adj = Array.from({ length: vertexCount }, () => []);
  }

  // 均摊 O(1) 加边
  addEdge(u, v) {
    this.adj[u].push(v);
    if (!this.directed) {
      this.adj[v].push(u);
    }
  }

  // O(deg(u)) 查询两点是否直接相连
  hasEdge(u, v) {
    return this.adj[u].includes(v);
  }

  // O(deg(u)) 删边，无向图需对称删除两端
  removeEdge(u, v) {
    this.adj[u] = this.adj[u].filter((x) => x !== v);
    if (!this.directed) {
      this.adj[v] = this.adj[v].filter((x) => x !== u);
    }
  }

  neighbors(u) {
    return this.adj[u];
  }

  // O(V + E) 广度优先遍历，体验邻接表遍历邻居的流畅感
  bfs(start) {
    const visited = new Array(this.v).fill(false);
    const queue = [start];
    const order = [];
    visited[start] = true;
    for (let head = 0; head < queue.length; head++) {
      const cur = queue[head];
      order.push(cur);
      for (const nxt of this.adj[cur]) {
        if (!visited[nxt]) {
          visited[nxt] = true;
          queue.push(nxt);
        }
      }
    }
    return order;
  }
}

// 运行演示与自测
const g = new AdjacencyListGraph(5, false);
g.addEdge(0, 1);
g.addEdge(0, 2);
g.addEdge(1, 3);
g.addEdge(2, 4);
console.log("顶点 0 的邻居:", g.neighbors(0));
console.log("BFS 访问顺序:", g.bfs(0));
g.removeEdge(0, 2);
const ok = g.hasEdge(0, 1) && !g.hasEdge(0, 2) && !g.hasEdge(2, 0) && g.bfs(0).join(",") === "0,1,3";
console.log(ok ? "✅ 动态数组邻接表增删查与遍历全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class AdjacencyListGraph {
  private readonly adj: number[][];

  constructor(
    public readonly v: number,
    public readonly directed: boolean = false
  ) {
    this.adj = Array.from({ length: v }, () => []);
  }

  addEdge(u: number, v: number): void {
    this.adj[u].push(v);
    if (!this.directed) this.adj[v].push(u);
  }

  hasEdge(u: number, v: number): boolean {
    return this.adj[u].includes(v);
  }

  removeEdge(u: number, v: number): void {
    this.adj[u] = this.adj[u].filter((x) => x !== v);
    if (!this.directed) {
      this.adj[v] = this.adj[v].filter((x) => x !== u);
    }
  }

  neighbors(u: number): readonly number[] {
    return this.adj[u];
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AdjacencyListGraph {
    private final List<List<Integer>> adj;
    private final boolean directed;

    public AdjacencyListGraph(int vertexCount, boolean directed) {
        this.directed = directed;
        this.adj = new ArrayList<>(vertexCount);
        for (int i = 0; i < vertexCount; i++) {
            adj.add(new ArrayList<>());
        }
    }

    public void addEdge(int u, int v) {
        adj.get(u).add(v);
        if (!directed) adj.get(v).add(u);
    }

    public boolean hasEdge(int u, int v) {
        return adj.get(u).contains(v);
    }

    public void removeEdge(int u, int v) {
        adj.get(u).remove(Integer.valueOf(v));
        if (!directed) adj.get(v).remove(Integer.valueOf(u));
    }

    public List<Integer> neighbors(int u) {
        return adj.get(u);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

class AdjacencyListGraph {
    std::vector<std::vector<int>> adj;
    bool directed;

public:
    explicit AdjacencyListGraph(int v, bool isDirected = false)
        : adj(v), directed(isDirected) {}

    void addEdge(int u, int v) {
        adj[u].push_back(v);
        if (!directed) adj[v].push_back(u);
    }

    bool hasEdge(int u, int v) const {
        const auto& list = adj[u];
        return std::find(list.begin(), list.end(), v) != list.end();
    }

    void removeEdge(int u, int v) {
        auto eraseVal = [](std::vector<int>& vec, int target) {
            vec.erase(std::remove(vec.begin(), vec.end(), target), vec.end());
        };
        eraseVal(adj[u], v);
        if (!directed) eraseVal(adj[v], u);
    }

    const std::vector<int>& neighbors(int u) const { return adj[u]; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type AdjacencyListGraph struct {
	adj      [][]int
	directed bool
}

func NewAdjacencyListGraph(v int, directed bool) *AdjacencyListGraph {
	return &AdjacencyListGraph{adj: make([][]int, v), directed: directed}
}

func (g *AdjacencyListGraph) AddEdge(u, v int) {
	g.adj[u] = append(g.adj[u], v)
	if !g.directed {
		g.adj[v] = append(g.adj[v], u)
	}
}

func (g *AdjacencyListGraph) HasEdge(u, v int) bool {
	for _, x := range g.adj[u] {
		if x == v {
			return true
		}
	}
	return false
}

func (g *AdjacencyListGraph) RemoveEdge(u, v int) {
	filter := func(s []int, target int) []int {
		out := s[:0]
		for _, x := range s {
			if x != target {
				out = append(out, x)
			}
		}
		return out
	}
	g.adj[u] = filter(g.adj[u], v)
	if !g.directed {
		g.adj[v] = filter(g.adj[v], u)
	}
}
```

</details>


### 2. Zero-Fragmentation Chain Forward Star (Static Arrays)

In high-performance engines processing millions of vertices, allocating millions of tiny heap arrays creates cache misses and garbage-collection overhead. The **Forward Star** technique packs the entire adjacency list into three flat arrays—`head`, `to`, and `next`—plus an optional `weight` array. `head[u]` holds the index of the latest edge leaving `u`, and `next[idx]` chains back through earlier edges until `-1`.

#### 💻 Static-Array Forward Star (ForwardStarGraph)

<details open>
<summary><b>Python</b></summary>

```python
class ForwardStarGraph:
    def __init__(self, vertex_count: int, max_edges: int):
        self.head = [-1] * vertex_count
        self.to = [0] * max_edges
        self.weight = [0] * max_edges
        self.next = [-1] * max_edges
        self.edge_count = 0

    def add_edge(self, u: int, v: int, w: int = 1) -> None:
        idx = self.edge_count
        self.edge_count += 1
        self.to[idx] = v
        self.weight[idx] = w
        self.next[idx] = self.head[u]
        self.head[u] = idx

    def out_edges(self, u: int) -> list[tuple[int, int]]:
        res = []
        e = self.head[u]
        while e != -1:
            res.append((self.to[e], self.weight[e]))
            e = self.next[e]
        return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ForwardStarGraph {
  constructor(vertexCount, maxEdges) {
    // head[u] 指向顶点 u 最新加入的那条边下标，-1 代表空链
    this.head = new Int32Array(vertexCount).fill(-1);
    this.to = new Int32Array(maxEdges);
    this.weight = new Int32Array(maxEdges);
    this.next = new Int32Array(maxEdges);
    this.edgeCount = 0;
  }

  // O(1) 头插法添加有向带权边，零堆对象分配
  addEdge(u, v, w = 1) {
    const idx = this.edgeCount++;
    this.to[idx] = v;
    this.weight[idx] = w;
    this.next[idx] = this.head[u];
    this.head[u] = idx;
  }

  // 顺着 head[u] -> next[e] 遍历顶点 u 的全部出边
  getOutEdges(u) {
    const res = [];
    for (let e = this.head[u]; e !== -1; e = this.next[e]) {
      res.push({ to: this.to[e], weight: this.weight[e] });
    }
    return res;
  }
}

// 运行演示与自测
const fs = new ForwardStarGraph(4, 10);
fs.addEdge(0, 1, 5);
fs.addEdge(0, 2, 3);
fs.addEdge(0, 3, 8);
fs.addEdge(2, 3, 2);
const edgesFrom0 = fs.getOutEdges(0);
console.log("顶点 0 的出边（头插逆序）:", edgesFrom0);
const sumW = edgesFrom0.reduce((acc, e) => acc + e.weight, 0);
console.log(edgesFrom0.length === 3 && sumW === 16 ? "✅ 链式前向星静态数组邻接表通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class ForwardStarGraph {
  private head: Int32Array;
  private to: Int32Array;
  private weight: Int32Array;
  private next: Int32Array;
  private edgeCount = 0;

  constructor(vertexCount: number, maxEdges: number) {
    this.head = new Int32Array(vertexCount).fill(-1);
    this.to = new Int32Array(maxEdges);
    this.weight = new Int32Array(maxEdges);
    this.next = new Int32Array(maxEdges);
  }

  addEdge(u: number, v: number, w = 1): void {
    const idx = this.edgeCount++;
    this.to[idx] = v;
    this.weight[idx] = w;
    this.next[idx] = this.head[u];
    this.head[u] = idx;
  }

  getOutEdges(u: number): Array<{ to: number; weight: number }> {
    const res: Array<{ to: number; weight: number }> = [];
    for (let e = this.head[u]; e !== -1; e = this.next[e]) {
      res.push({ to: this.to[e], weight: this.weight[e] });
    }
    return res;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class ForwardStarGraph {
    private final int[] head, to, weight, next;
    private int edgeCount = 0;

    public ForwardStarGraph(int vertexCount, int maxEdges) {
        head = new int[vertexCount];
        Arrays.fill(head, -1);
        to = new int[maxEdges];
        weight = new int[maxEdges];
        next = new int[maxEdges];
    }

    public void addEdge(int u, int v, int w) {
        int idx = edgeCount++;
        to[idx] = v;
        weight[idx] = w;
        next[idx] = head[u];
        head[u] = idx;
    }

    public List<int[]> outEdges(int u) {
        List<int[]> res = new ArrayList<>();
        for (int e = head[u]; e != -1; e = next[e]) {
            res.add(new int[]{to[e], weight[e]});
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

class ForwardStarGraph {
    std::vector<int> head, to, weight, next;
    int edgeCount = 0;

public:
    ForwardStarGraph(int v, int maxEdges)
        : head(v, -1), to(maxEdges), weight(maxEdges), next(maxEdges) {}

    void addEdge(int u, int v, int w = 1) {
        int idx = edgeCount++;
        to[idx] = v;
        weight[idx] = w;
        next[idx] = head[u];
        head[u] = idx;
    }

    std::vector<std::pair<int, int>> outEdges(int u) const {
        std::vector<std::pair<int, int>> res;
        for (int e = head[u]; e != -1; e = next[e]) {
            res.emplace_back(to[e], weight[e]);
        }
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type EdgeItem struct{ To, Weight int }

type ForwardStarGraph struct {
	head, to, weight, next []int
	edgeCount              int
}

func NewForwardStarGraph(v, maxEdges int) *ForwardStarGraph {
	head := make([]int, v)
	for i := range head {
		head[i] = -1
	}
	return &ForwardStarGraph{
		head:   head,
		to:     make([]int, maxEdges),
		weight: make([]int, maxEdges),
		next:   make([]int, maxEdges),
	}
}

func (g *ForwardStarGraph) AddEdge(u, v, w int) {
	idx := g.edgeCount
	g.edgeCount++
	g.to[idx] = v
	g.weight[idx] = w
	g.next[idx] = g.head[u]
	g.head[u] = idx
}

func (g *ForwardStarGraph) OutEdges(u int) []EdgeItem {
	var res []EdgeItem
	for e := g.head[u]; e != -1; e = g.next[e] {
		res = append(res, EdgeItem{g.to[e], g.weight[e]})
	}
	return res
}
```

</details>


## Practical Variants Worth Knowing

Three production extensions build directly on the core adjacency list idea.

**Map of Sets** handles arbitrary string vertex keys (like airport codes or URLs) while deduplicating parallel edges and bringing edge existence checks down to amortized $O(1)$.

**Reverse Adjacency Lists** store every directed edge flipped backwards (`v -> u`), doubling edge memory so you can query incoming dependencies in $O(\text{inDegree})$ instead of scanning the whole graph.

**Compressed Sparse Row (CSR)** concatenates every vertex's neighbor list into one contiguous flat [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) paired with a `rowPtr` offset table—the standard read-only layout in PyTorch Geometric and GPU graph engines for peak cache prefetching.

## What to Learn Next

1. Compare this directly against [Adjacency Matrix](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Edge List](https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) so you can pick the right graph representation in seconds.
2. Put your graph into motion with [Breadth-First Search (BFS)](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Depth-First Search (DFS)](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and review [BFS vs. DFS](https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice building adjacency lists from raw edge inputs on [Course Schedule](https://algo.codefather.cn/en/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Rotting Oranges](https://algo.codefather.cn/en/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#133 Clone Graph](https://leetcode.com/problems/clone-graph/) (Medium)
- [#841 Keys and Rooms](https://leetcode.com/problems/keys-and-rooms/) (Medium)
- [#785 Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/) (Medium)
- [#1971 Find if Path Exists in Graph](https://leetcode.com/problems/find-if-path-exists-in-graph/) (Easy)

## Frequently Asked Questions

**Q: Should the inner container of an adjacency list be a dynamic array, a linked list, or a hash set?**

Use dynamic arrays (vector, ArrayList, Python list) by default for cache locality and simplicity. Switch to a HashSet when you need O(1) edge lookups or automatic deduplication. Linked lists are rarely preferred on modern CPUs due to pointer chasing.

**Q: When should I choose an adjacency list over an adjacency matrix?**

Choose an adjacency list whenever V is large or E is much smaller than V² (sparse graphs), which covers almost all BFS, DFS, and Dijkstra tasks. Reach for a matrix only on small dense graphs (e.g., V <= 400) or Floyd-Warshall.

**Q: How do you implement an adjacency list when vertex IDs are strings instead of integers?**

Either use a hash map as the outer layer (Map<String, List<String>>) for simplicity, or map each string to an integer 0..V-1 once upfront so the core algorithm still runs on fast contiguous integer arrays.

**Q: What is a Chain Forward Star, and how does it differ from a regular adjacency list?**

A Chain Forward Star is an adjacency list flattened into parallel static arrays (head, to, next, weight). It eliminates per-vertex heap allocations and fragmentation, making it popular in competitive programming and C++ graph engines.

**Q: How do you store edge weights in an adjacency list?**

Store a (neighbor, weight) pair or lightweight Edge struct inside each vertex's list—such as [v, w] in JS, pair<int,int> in C++, or int[]{v, w} in Java.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

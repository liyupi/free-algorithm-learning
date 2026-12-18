# A* Search Algorithm (A* 启发式寻路)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A* (A-Star) search augments Dijkstra's algorithm with a goal-directed heuristic evaluation function $f(n) = g(n) + h(n)$. It balances exact cost already spent from the start, $g(n)$, with an estimated remaining cost to the goal, $h(n)$, always expanding the most promising node first.

Its signature advantage is directional focus: it prunes massive swaths of irrelevant territory while still guaranteeing an optimal shortest path—provided the heuristic $h(n)$ never overestimates the true remaining distance.

Game engine NPC navigation meshes, warehouse AGV robot routing, GPS road-network engines, and AI puzzle solvers all rely heavily on A* and its variants.

The #1 intuition to lock in right away: $g(n)$ tracks exact history, $h(n)$ estimates a lower bound on the future, and as long as $h(n)$ stays admissible (never overestimating), A* delivers the exact shortest path while exploring dramatically fewer nodes.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(E log V)` | `O(V)` | `O(E log V)` |

![A* Search Algorithm Whiteboard Diagram](../../../../assets/whiteboard/astar-en.jpg)

## Why Searching Blindly Wastes Effort

Imagine trying to reach the northeast exit of a huge theme park from the southwest corner. Plain [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) expands outward like ripples in a pond—exploring south and west just as eagerly as north and east.

Humans do not navigate blindly. Spotting the exit's Ferris wheel to the northeast, you naturally prioritize intersections heading that way. **A* (A-Star) Search** equips Dijkstra with that exact directional compass.

## The Evaluation Formula and Its Two Golden Rules

Every candidate node `n` inside A*'s priority queue (**Open Set**) is ranked by its estimated total journey cost:

![Dijkstra's blind circular wave expansion vs. A*'s goal-directed search cone around an obstacle](../../../../assets/whiteboard/astar-vs-dijkstra-frontier-en.jpg)

$$f(n) = g(n) + h(n)$$

Here $g(n)$ is the **exact cost already spent** reaching `n` from the start, and $h(n)$ is a **heuristic estimate** of the remaining cost from `n` to the goal. Two boundary cases reveal how A* bridges classic search algorithms:

1. Setting $h(n) = 0$ turns A* back into exact **Dijkstra's Algorithm**—always optimal, but blind.
2. Dropping $g(n)$ and sorting only by $h(n)$ yields **Greedy Best-First Search**—blazingly fast in open space, yet easily fooled into suboptimal detours around U-shaped walls.

A* delivers **both** optimality and aggressive pruning whenever $h(n)$ obeys two rules:

**Admissibility** requires $h(n)$ to **never overestimate** the true shortest remaining cost $h^*(n)$:

$$0 \le h(n) \le h^*(n)$$

If $h(n)$ overestimates a node along the true shortest path, that node gets buried at the back of the heap while a longer path pops the goal prematurely. When $h(n)$ stays admissible, every vertex along an optimal path of cost $C^*$ maintains $f(n) \le C^*$, so **the moment the goal pops from the min-heap, the path is guaranteed optimal**.

**Consistency (Monotonicity)** strengthens this via the triangle inequality:

$$h(u) \le w(u, v) + h(v)$$

Under a consistent heuristic, $f(n)$ never decreases along any path—meaning once a node pops into the **Closed Set**, its shortest $g(n)$ is locked forever and never needs re-expansion.

## Picking the Right Heuristic for Your Movement Model

| Movement Model | Heuristic $h(n)$ | Formula | Best Fit |
| --- | --- | --- | --- |
| 4-Way Grid | Manhattan | $\lvert dx \rvert + \lvert dy \rvert$ | City blocks, warehouse aisles, 4-dir mazes |
| 8-Way Grid (uniform cost `1`) | Chebyshev | $\max(\lvert dx \rvert, \lvert dy \rvert)$ | Chess king moves, unit diagonal grids |
| 8-Way Grid (diagonal $\sqrt{2}$) | Octile | $D(\lvert dx \rvert + \lvert dy \rvert) + (D_2 - 2D)\min(\lvert dx \rvert, \lvert dy \rvert)$ | Realistic 8-direction game grids |
| Free Angle / Road Maps | Euclidean / Haversine | $\sqrt{dx^2 + dy^2}$ | NavMesh polygons, GPS road routing |

Whenever terrain tiles carry varied costs (say road `1`, grass `2`, mud `5`), always scale $h(n)$ by the **minimum** step cost across the map (`1`), never the average—otherwise you risk breaking admissibility over cheap tiles.

## Step-by-Step Trace Around a Grid Obstacle

Consider a `4 × 5` grid from `(1, 0)` to `(1, 4)` blocked by a wall at `(0, 2), (1, 2), (2, 2)`, leaving a gap only at `(3, 2)`. Using Manhattan distance $h(r, c) = |r - 1| + |c - 4|$:

![Geometry of Manhattan (4-way), Octile (8-way), and Euclidean heuristics staying under true cost h*(n)](../../../../assets/whiteboard/astar-heuristic-admissible-en.jpg)

| Pop Step | Node | `g` | `h` | `f = g + h` | What Happens |
| --- | --- | --- | --- | --- | --- |
| 1 | `(1, 0)` | `0` | `4` | `4` | Push `(1,1)`(`f=4`), `(0,0)`(`f=6`), `(2,0)`(`f=6`) |
| 2 | `(1, 1)` | `1` | `3` | `4` | Wall blocks `(1,2)`; push `(0,1)`(`f=6`) & `(2,1)`(`f=6`) |
| 3 | `(2, 1)` | `2` | `4` | `6` | Push `(3,1)`(`f=8`) heading toward the lower opening |
| 4–6 | Remaining `f=6` | `2` | `4` | `6` | Confirm top detour dead-ends at wall; advance to `f=8` |
| 7 | `(3, 1)` | `3` | `5` | `8` | Discover gap `(3,2)`(`g=4, h=4, f=8`) |
| 8 | `(3, 2)` | `4` | `4` | `8` | Slip past wall into `(3,3)`(`g=5, h=3, f=8`) |
| 9–11 | `(3,3)→(2,3)→(1,3)` | `5→7` | `3→1` | `8` | Ride constant `f=8` straight into goal `(1,4)` with cost `8` |

Once past the gap, every step increases `g` by `1` while dropping `h` by `1`, locking `f = 8` like a laser straight to the target without wasting time on distant columns.

| Search Algorithm | Edge Weights | Heuristic Needed | Time | Space | Primary Role |
| --- | --- | --- | --- | --- | --- |
| [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Unweighted | No | $O(V + E)$ | $O(V)$ | Fewest hops in unweighted grids/graphs |
| [Bidirectional BFS](https://algo.codefather.cn/en/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Unweighted | No | Heavily pruned | $O(V)$ | Known start & goal state-space puzzles |
| [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Non-negative | No | $O(E \log V)$ | $O(V)$ | General graphs without goal coordinates |
| A* Search | Non-negative | Yes ($h(n)$) | Worst $O(E \log V)$, vastly pruned | $O(V)$ | Coordinate maps, games, robotics |

## Where A* Powers Real-World Engineering

**Game Engine Navigation (NavMesh)** bakes 3D levels into convex polygon meshes, runs A* across the polygon graph in under a millisecond, and smooths corners using the Funnel Algorithm.

**Warehouse AGV & Delivery Robots** combine weighted aisle costs with space-time A* (adding time step `t` into node states) so hundreds of autonomous carts avoid both shelves and each other.

**GPS Road-Network Routing** uses Haversine great-circle distance divided by max highway speed—or landmark-based ALT heuristics—to keep estimates razor-tight across millions of intersections.

**AI Planning & Puzzle Solvers** (15-puzzle, Rubik's cube subsets, robotic arm motion planning) pair admissible state heuristics with A* or IDA* to collapse billion-state trees into manageable searches.

## A* vs. Dijkstra and Weighted A*

In code, A* differs from [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) primarily in its priority key (`g + h` instead of `g`). Use Dijkstra whenever no meaningful lower-bound estimate to the goal exists. When real-time games need sub-millisecond paths and can tolerate slightly suboptimal routes, **Weighted A*** sets $f(n) = g(n) + w \cdot h(n)$ ($w > 1$): it accelerates dramatically while mathematically bounding path cost within $w \times$ optimal.

## Build Grid A*, Then Upgrade to 8-Way Weighted Terrain A*

Both labs include a self-contained binary Min-Heap with lazy deletion (skip stale heap entries whose `g` exceeds `bestG`) so every language runs true $O(E \log V)$ search out of the box.

### 1. 4-Way Grid A* Compared Live Against Dijkstra

#### 💻 4-Way Grid A* (Self-Contained Min-Heap vs. Dijkstra Telemetry)

<details open>
<summary><b>Python</b></summary>

```python
import heapq

def astar_grid(
    grid: list[list[int]],
    start: tuple[int, int],
    goal: tuple[int, int],
) -> tuple[int, list[tuple[int, int]]]:
    rows, cols = len(grid), len(grid[0])
    dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))
    def heuristic(r: int, c: int) -> int:
        return abs(r - goal[0]) + abs(c - goal[1])

    best_g = {start: 0}
    parent: dict[tuple[int, int], tuple[int, int] | None] = {start: None}
    h0 = heuristic(*start)
    # Tuple order: (f, h, g, r, c) breaks f-ties toward smaller h
    heap: list[tuple[int, int, int, int, int]] = [(h0, h0, 0, start[0], start[1])]

    while heap:
        _, _, g, r, c = heapq.heappop(heap)
        if g > best_g.get((r, c), 10**9):
            continue
        if (r, c) == goal:
            path = []
            cur: tuple[int, int] | None = goal
            while cur is not None:
                path.append(cur)
                cur = parent[cur]
            return g, path[::-1]

        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0:
                ng = g + 1
                if ng < best_g.get((nr, nc), 10**9):
                    best_g[(nr, nc)] = ng
                    parent[(nr, nc)] = (r, c)
                    nh = heuristic(nr, nc)
                    heapq.heappush(heap, (ng + nh, nh, ng, nr, nc))
    return -1, []


if __name__ == "__main__":
    g = [
        [0, 0, 1, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 0, 0, 0, 0],
    ]
    cost, path = astar_grid(g, (1, 0), (1, 4))
    assert cost == 8 and path[0] == (1, 0) and path[-1] == (1, 4)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MinHeap {
  constructor() {
    this.data = [];
  }
  get size() {
    return this.data.length;
  }
  push(item) {
    this.data.push(item);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this._less(this.data[i], this.data[p])) {
        [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
        i = p;
      } else break;
    }
  }
  pop() {
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      let i = 0;
      const n = this.data.length;
      while (true) {
        let best = i;
        const l = i * 2 + 1;
        const r = i * 2 + 2;
        if (l < n && this._less(this.data[l], this.data[best])) best = l;
        if (r < n && this._less(this.data[r], this.data[best])) best = r;
        if (best === i) break;
        [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
        i = best;
      }
    }
    return top;
  }
  _less(a, b) {
    // 优先按 f 排序，平局优先选 h 更小（离终点更近）的节点
    return a.f !== b.f ? a.f < b.f : a.h < b.h;
  }
}

function astarGrid(grid, start, goal, useHeuristic = true) {
  const rows = grid.length;
  const cols = grid[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const heuristic = (r, c) =>
    useHeuristic ? Math.abs(r - goal[0]) + Math.abs(c - goal[1]) : 0;

  const bestG = Array.from({ length: rows }, () => new Array(cols).fill(Infinity));
  const parent = Array.from({ length: rows }, () => new Array(cols).fill(null));
  const heap = new MinHeap();

  bestG[start[0]][start[1]] = 0;
  const h0 = heuristic(start[0], start[1]);
  heap.push({ r: start[0], c: start[1], g: 0, h: h0, f: h0 });

  let expanded = 0;
  while (heap.size > 0) {
    const cur = heap.pop();
    if (cur.g > bestG[cur.r][cur.c]) continue; // 懒删除跳过过期记录
    expanded++;

    if (cur.r === goal[0] && cur.c === goal[1]) {
      const path = [];
      let p = goal;
      while (p) {
        path.push(p);
        p = parent[p[0]][p[1]];
      }
      return { cost: cur.g, path: path.reverse(), expanded };
    }

    for (const [dr, dc] of dirs) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] === 1) continue;
      const ng = cur.g + 1;
      if (ng < bestG[nr][nc]) {
        bestG[nr][nc] = ng;
        parent[nr][nc] = [cur.r, cur.c];
        const nh = heuristic(nr, nc);
        heap.push({ r: nr, c: nc, g: ng, h: nh, f: ng + nh });
      }
    }
  }
  return { cost: -1, path: [], expanded };
}

// 4x5 网格：第 2 列前 3 格为墙，只留 (3,2) 可绕行
const grid = [
  [0, 0, 1, 0, 0],
  [0, 0, 1, 0, 0],
  [0, 0, 1, 0, 0],
  [0, 0, 0, 0, 0],
];
const astarRes = astarGrid(grid, [1, 0], [1, 4], true);
const dijkstraRes = astarGrid(grid, [1, 0], [1, 4], false);

if (astarRes.cost !== 8 || dijkstraRes.cost !== 8) {
  throw new Error("Shortest path length should be 8");
}
if (astarRes.expanded > dijkstraRes.expanded) {
  throw new Error("A* should not expand more nodes than Dijkstra here");
}

console.log("A* 最短步数:", astarRes.cost, "| 展开节点:", astarRes.expanded);
console.log("Dijkstra 最短步数:", dijkstraRes.cost, "| 展开节点:", dijkstraRes.expanded);
console.log("路径:", astarRes.path.map(([r, c]) => `(${r},${c})`).join(" -> "));
console.log("✅ astar-grid self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface HeapNode {
  r: number;
  c: number;
  g: number;
  h: number;
  f: number;
}

class MinHeap {
  private data: HeapNode[] = [];
  get size(): number { return this.data.length; }
  private less(a: HeapNode, b: HeapNode): boolean {
    return a.f !== b.f ? a.f < b.f : a.h < b.h;
  }
  push(node: HeapNode): void {
    this.data.push(node);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.less(this.data[i], this.data[p])) {
        [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
        i = p;
      } else break;
    }
  }
  pop(): HeapNode {
    const top = this.data[0];
    const last = this.data.pop()!;
    if (this.data.length > 0) {
      this.data[0] = last;
      let i = 0;
      const n = this.data.length;
      while (true) {
        let best = i;
        const l = i * 2 + 1;
        const r = i * 2 + 2;
        if (l < n && this.less(this.data[l], this.data[best])) best = l;
        if (r < n && this.less(this.data[r], this.data[best])) best = r;
        if (best === i) break;
        [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
        i = best;
      }
    }
    return top;
  }
}

export function astarGrid(
  grid: number[][],
  start: [number, number],
  goal: [number, number]
): { cost: number; path: Array<[number, number]> } {
  const rows = grid.length;
  const cols = grid[0].length;
  const dirs: Array<[number, number]> = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const h = (r: number, c: number) => Math.abs(r - goal[0]) + Math.abs(c - goal[1]);

  const bestG = Array.from({ length: rows }, () => new Array<number>(cols).fill(Infinity));
  const parent = Array.from({ length: rows }, () => new Array<[number, number] | null>(cols).fill(null));
  const heap = new MinHeap();

  bestG[start[0]][start[1]] = 0;
  const h0 = h(start[0], start[1]);
  heap.push({ r: start[0], c: start[1], g: 0, h: h0, f: h0 });

  while (heap.size > 0) {
    const cur = heap.pop();
    if (cur.g > bestG[cur.r][cur.c]) continue;
    if (cur.r === goal[0] && cur.c === goal[1]) {
      const path: Array<[number, number]> = [];
      let p: [number, number] | null = goal;
      while (p) {
        path.push(p);
        p = parent[p[0]][p[1]];
      }
      return { cost: cur.g, path: path.reverse() };
    }
    for (const [dr, dc] of dirs) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] === 1) continue;
      const ng = cur.g + 1;
      if (ng < bestG[nr][nc]) {
        bestG[nr][nc] = ng;
        parent[nr][nc] = [cur.r, cur.c];
        const nh = h(nr, nc);
        heap.push({ r: nr, c: nc, g: ng, h: nh, f: ng + nh });
      }
    }
  }
  return { cost: -1, path: [] };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AStarGrid {
    static class State implements Comparable<State> {
        int r, c, g, h, f;
        State(int r, int c, int g, int h) {
            this.r = r; this.c = c; this.g = g; this.h = h; this.f = g + h;
        }
        public int compareTo(State o) {
            return f != o.f ? Integer.compare(f, o.f) : Integer.compare(h, o.h);
        }
    }

    public static int shortestPath(int[][] grid, int[] start, int[] goal) {
        int rows = grid.length, cols = grid[0].length;
        int[][] bestG = new int[rows][cols];
        for (int[] row : bestG) Arrays.fill(row, Integer.MAX_VALUE);

        PriorityQueue<State> pq = new PriorityQueue<>();
        int h0 = Math.abs(start[0] - goal[0]) + Math.abs(start[1] - goal[1]);
        bestG[start[0]][start[1]] = 0;
        pq.offer(new State(start[0], start[1], 0, h0));

        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!pq.isEmpty()) {
            State cur = pq.poll();
            if (cur.g > bestG[cur.r][cur.c]) continue;
            if (cur.r == goal[0] && cur.c == goal[1]) return cur.g;

            for (int[] d : dirs) {
                int nr = cur.r + d[0], nc = cur.c + d[1];
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] == 1) continue;
                int ng = cur.g + 1;
                if (ng < bestG[nr][nc]) {
                    bestG[nr][nc] = ng;
                    int nh = Math.abs(nr - goal[0]) + Math.abs(nc - goal[1]);
                    pq.offer(new State(nr, nc, ng, nh));
                }
            }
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
#include <cmath>
#include <limits>

struct AStarNode {
    int f, h, g, r, c;
    bool operator>(const AStarNode& o) const {
        return f != o.f ? f > o.f : h > o.h;
    }
};

int astarGrid(const std::vector<std::vector<int>>& grid,
              std::pair<int, int> start, std::pair<int, int> goal) {
    int rows = (int)grid.size(), cols = (int)grid[0].size();
    const int INF = std::numeric_limits<int>::max();
    std::vector<std::vector<int>> bestG(rows, std::vector<int>(cols, INF));
    std::priority_queue<AStarNode, std::vector<AStarNode>, std::greater<>> pq;

    auto heuristic = [&](int r, int c) {
        return std::abs(r - goal.first) + std::abs(c - goal.second);
    };
    int h0 = heuristic(start.first, start.second);
    bestG[start.first][start.second] = 0;
    pq.push({h0, h0, 0, start.first, start.second});

    constexpr int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (!pq.empty()) {
        auto cur = pq.top(); pq.pop();
        if (cur.g > bestG[cur.r][cur.c]) continue;
        if (cur.r == goal.first && cur.c == goal.second) return cur.g;

        for (auto& d : dirs) {
            int nr = cur.r + d[0], nc = cur.c + d[1];
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] == 1) continue;
            int ng = cur.g + 1;
            if (ng < bestG[nr][nc]) {
                bestG[nr][nc] = ng;
                int nh = heuristic(nr, nc);
                pq.push({ng + nh, nh, ng, nr, nc});
            }
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "container/heap"

type aNode struct{ r, c, g, h, f int }
type aHeap []aNode

func (h aHeap) Len() int { return len(h) }
func (h aHeap) Less(i, j int) bool {
	if h[i].f != h[j].f {
		return h[i].f < h[j].f
	}
	return h[i].h < h[j].h
}
func (h aHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *aHeap) Push(x any)   { *h = append(*h, x.(aNode)) }
func (h *aHeap) Pop() any {
	old := *h
	n := len(old)
	item := old[n-1]
	*h = old[:n-1]
	return item
}

func absInt(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

func AStarGrid(grid [][]int, sr, sc, gr, gc int) int {
	rows, cols := len(grid), len(grid[0])
	const inf = 1 << 30
	bestG := make([][]int, rows)
	for i := range bestG {
		bestG[i] = make([]int, cols)
		for j := range bestG[i] {
			bestG[i][j] = inf
		}
	}
	h0 := absInt(sr-gr) + absInt(sc-gc)
	bestG[sr][sc] = 0
	pq := &aHeap{{sr, sc, 0, h0, h0}}
	heap.Init(pq)

	dirs := [4][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}
	for pq.Len() > 0 {
		cur := heap.Pop(pq).(aNode)
		if cur.g > bestG[cur.r][cur.c] {
			continue
		}
		if cur.r == gr && cur.c == gc {
			return cur.g
		}
		for _, d := range dirs {
			nr, nc := cur.r+d[0], cur.c+d[1]
			if nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] == 1 {
				continue
			}
			if ng := cur.g + 1; ng < bestG[nr][nc] {
				bestG[nr][nc] = ng
				nh := absInt(nr-gr) + absInt(nc-gc)
				heap.Push(pq, aNode{nr, nc, ng, nh, ng + nh})
			}
		}
	}
	return -1
}
```

</details>


### 2. Upgrade to 8-Way Multi-Terrain Costs & Tunable Weighted A*

#### 💻 8-Way Multi-Terrain Costs & Tunable Weighted A*

<details open>
<summary><b>Python</b></summary>

```python
import heapq
import math

def astar_terrain(
    terrain: list[list[int]],
    start: tuple[int, int],
    goal: tuple[int, int],
    weight: float = 1.0,
) -> tuple[float, int]:
    rows, cols = len(terrain), len(terrain[0])
    s2 = math.sqrt(2.0)
    dirs = (
        (1, 0, 1.0), (-1, 0, 1.0), (0, 1, 1.0), (0, -1, 1.0),
        (1, 1, s2), (1, -1, s2), (-1, 1, s2), (-1, -1, s2),
    )

    def octile(r: int, c: int) -> float:
        dx, dy = abs(r - goal[0]), abs(c - goal[1])
        return (dx + dy) + (s2 - 2.0) * min(dx, dy)

    best_g = {start: 0.0}
    heap = [(weight * octile(*start), 0.0, start[0], start[1])]
    expanded = 0

    while heap:
        _, g, r, c = heapq.heappop(heap)
        if g > best_g.get((r, c), float("inf")) + 1e-9:
            continue
        expanded += 1
        if (r, c) == goal:
            return round(g, 3), expanded

        for dr, dc, step_len in dirs:
            nr, nc = r + dr, c + dc
            if not (0 <= nr < rows and 0 <= nc < cols) or terrain[nr][nc] == 0:
                continue
            if dr != 0 and dc != 0 and (terrain[r + dr][c] == 0 or terrain[r][c + dc] == 0):
                continue
            ng = g + step_len * terrain[nr][nc]
            if ng + 1e-9 < best_g.get((nr, nc), float("inf")):
                best_g[(nr, nc)] = ng
                heapq.heappush(heap, (ng + weight * octile(nr, nc), ng, nr, nc))
    return -1.0, expanded


if __name__ == "__main__":
    mp = [
        [1, 1, 1, 1, 1],
        [1, 5, 5, 5, 1],
        [1, 5, 0, 5, 1],
        [1, 1, 1, 1, 1],
    ]
    c_exact, _ = astar_terrain(mp, (1, 0), (1, 4), 1.0)
    c_weighted, _ = astar_terrain(mp, (1, 0), (1, 4), 1.6)
    assert 0 < c_exact <= 6.5 and c_weighted >= c_exact - 1e-6
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function astarTerrain(terrain, start, goal, weight = 1.0) {
  // terrain[r][c]: 0 表示不可通行的墙，正数表示踏入该格子的地形代价（最小为 1）
  const rows = terrain.length;
  const cols = terrain[0].length;
  const SQRT2 = Math.SQRT2;
  const dirs = [
    [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
    [1, 1, SQRT2], [1, -1, SQRT2], [-1, 1, SQRT2], [-1, -1, SQRT2],
  ];

  // Octile 启发式：按全图最小地形代价 1 缩放，当 weight = 1 时严格可采纳
  const octile = (r, c) => {
    const dx = Math.abs(r - goal[0]);
    const dy = Math.abs(c - goal[1]);
    return (dx + dy) + (SQRT2 - 2) * Math.min(dx, dy);
  };

  const bestG = Array.from({ length: rows }, () => new Array(cols).fill(Infinity));
  const heap = [];
  const push = (node) => {
    heap.push(node);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[i].f < heap[p].f) {
        [heap[i], heap[p]] = [heap[p], heap[i]];
        i = p;
      } else break;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let s = i;
        const l = i * 2 + 1;
        const r = i * 2 + 2;
        if (l < heap.length && heap[l].f < heap[s].f) s = l;
        if (r < heap.length && heap[r].f < heap[s].f) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };

  bestG[start[0]][start[1]] = 0;
  push({ r: start[0], c: start[1], g: 0, f: weight * octile(start[0], start[1]) });

  let expanded = 0;
  while (heap.length > 0) {
    const cur = pop();
    if (cur.g > bestG[cur.r][cur.c] + 1e-9) continue;
    expanded++;
    if (cur.r === goal[0] && cur.c === goal[1]) {
      return { cost: Number(cur.g.toFixed(3)), expanded };
    }

    for (const [dr, dc, stepLen] of dirs) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || terrain[nr][nc] === 0) continue;
      // 防止斜向穿墙：斜走时要求两侧正交邻格都不能是墙
      if (dr !== 0 && dc !== 0 && (terrain[cur.r + dr][cur.c] === 0 || terrain[cur.r][cur.c + dc] === 0)) {
        continue;
      }
      const ng = cur.g + stepLen * terrain[nr][nc];
      if (ng + 1e-9 < bestG[nr][nc]) {
        bestG[nr][nc] = ng;
        push({ r: nr, c: nc, g: ng, f: ng + weight * octile(nr, nc) });
      }
    }
  }
  return { cost: -1, expanded };
}

// 1=公路, 5=泥沼, 0=高墙：标准 A* 会绕开泥沼选择公路
const map = [
  [1, 1, 1, 1, 1],
  [1, 5, 5, 5, 1],
  [1, 5, 0, 5, 1],
  [1, 1, 1, 1, 1],
];
const exact = astarTerrain(map, [1, 0], [1, 4], 1.0);
const weighted = astarTerrain(map, [1, 0], [1, 4], 1.6);

if (exact.cost <= 0 || exact.cost > 6.5) throw new Error("Exact terrain A* should route around mud");
if (weighted.cost < exact.cost - 1e-6) throw new Error("Weighted A* cannot beat exact optimum");

console.log("标准 A* (w=1.0) 代价:", exact.cost, "| 展开:", exact.expanded);
console.log("加权 A* (w=1.6) 代价:", weighted.cost, "| 展开:", weighted.expanded);
console.log("✅ astar-weighted-terrain self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function astarTerrain(
  terrain: number[][],
  start: [number, number],
  goal: [number, number],
  weight = 1.0
): { cost: number; expanded: number } {
  const rows = terrain.length;
  const cols = terrain[0].length;
  const SQRT2 = Math.SQRT2;
  const dirs: Array<[number, number, number]> = [
    [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
    [1, 1, SQRT2], [1, -1, SQRT2], [-1, 1, SQRT2], [-1, -1, SQRT2],
  ];
  const octile = (r: number, c: number) => {
    const dx = Math.abs(r - goal[0]);
    const dy = Math.abs(c - goal[1]);
    return dx + dy + (SQRT2 - 2) * Math.min(dx, dy);
  };

  const bestG = Array.from({ length: rows }, () => new Array<number>(cols).fill(Infinity));
  const pq: Array<{ r: number; c: number; g: number; f: number }> = [];
  const push = (n: { r: number; c: number; g: number; f: number }) => {
    pq.push(n);
    let i = pq.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (pq[i].f < pq[p].f) {
        [pq[i], pq[p]] = [pq[p], pq[i]];
        i = p;
      } else break;
    }
  };
  const pop = () => {
    const top = pq[0];
    const last = pq.pop()!;
    if (pq.length) {
      pq[0] = last;
      let i = 0;
      while (true) {
        let s = i;
        const l = i * 2 + 1;
        const r = i * 2 + 2;
        if (l < pq.length && pq[l].f < pq[s].f) s = l;
        if (r < pq.length && pq[r].f < pq[s].f) s = r;
        if (s === i) break;
        [pq[i], pq[s]] = [pq[s], pq[i]];
        i = s;
      }
    }
    return top;
  };

  bestG[start[0]][start[1]] = 0;
  push({ r: start[0], c: start[1], g: 0, f: weight * octile(start[0], start[1]) });

  let expanded = 0;
  while (pq.length > 0) {
    const cur = pop();
    if (cur.g > bestG[cur.r][cur.c] + 1e-9) continue;
    expanded++;
    if (cur.r === goal[0] && cur.c === goal[1]) {
      return { cost: Number(cur.g.toFixed(3)), expanded };
    }
    for (const [dr, dc, len] of dirs) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || terrain[nr][nc] === 0) continue;
      if (dr !== 0 && dc !== 0 && (terrain[cur.r + dr][cur.c] === 0 || terrain[cur.r][cur.c + dc] === 0)) {
        continue;
      }
      const ng = cur.g + len * terrain[nr][nc];
      if (ng + 1e-9 < bestG[nr][nc]) {
        bestG[nr][nc] = ng;
        push({ r: nr, c: nc, g: ng, f: ng + weight * octile(nr, nc) });
      }
    }
  }
  return { cost: -1, expanded };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AStarTerrain {
    static class Node implements Comparable<Node> {
        int r, c; double g, f;
        Node(int r, int c, double g, double f) { this.r = r; this.c = c; this.g = g; this.f = f; }
        public int compareTo(Node o) { return Double.compare(this.f, o.f); }
    }

    public static double solve(int[][] terrain, int[] start, int[] goal, double weight) {
        int rows = terrain.length, cols = terrain[0].length;
        double s2 = Math.sqrt(2.0);
        int[][] drdc = {{1,0},{-1,0},{0,1},{0,-1},{1,1},{1,-1},{-1,1},{-1,-1}};
        double[] lens = {1, 1, 1, 1, s2, s2, s2, s2};

        double[][] bestG = new double[rows][cols];
        for (double[] row : bestG) Arrays.fill(row, Double.POSITIVE_INFINITY);

        PriorityQueue<Node> pq = new PriorityQueue<>();
        bestG[start[0]][start[1]] = 0.0;
        pq.offer(new Node(start[0], start[1], 0.0, weight * octile(start[0], start[1], goal[0], goal[1], s2)));

        while (!pq.isEmpty()) {
            Node cur = pq.poll();
            if (cur.g > bestG[cur.r][cur.c] + 1e-9) continue;
            if (cur.r == goal[0] && cur.c == goal[1]) return cur.g;

            for (int k = 0; k < 8; k++) {
                int dr = drdc[k][0], dc = drdc[k][1];
                int nr = cur.r + dr, nc = cur.c + dc;
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || terrain[nr][nc] == 0) continue;
                if (dr != 0 && dc != 0 && (terrain[cur.r + dr][cur.c] == 0 || terrain[cur.r][cur.c + dc] == 0)) continue;
                double ng = cur.g + lens[k] * terrain[nr][nc];
                if (ng + 1e-9 < bestG[nr][nc]) {
                    bestG[nr][nc] = ng;
                    double f = ng + weight * octile(nr, nc, goal[0], goal[1], s2);
                    pq.offer(new Node(nr, nc, ng, f));
                }
            }
        }
        return -1.0;
    }

    private static double octile(int r, int c, int gr, int gc, double s2) {
        int dx = Math.abs(r - gr), dy = Math.abs(c - gc);
        return (dx + dy) + (s2 - 2.0) * Math.min(dx, dy);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <queue>
#include <cmath>
#include <limits>

struct TerrainState {
    double f, g;
    int r, c;
    bool operator>(const TerrainState& o) const { return f > o.f; }
};

double astarTerrain(const std::vector<std::vector<int>>& terrain,
                    std::pair<int, int> start, std::pair<int, int> goal,
                    double weight = 1.0) {
    int rows = (int)terrain.size(), cols = (int)terrain[0].size();
    const double s2 = std::sqrt(2.0);
    const int dr[8] = {1, -1, 0, 0, 1, 1, -1, -1};
    const int dc[8] = {0, 0, 1, -1, 1, -1, 1, -1};
    const double len[8] = {1, 1, 1, 1, s2, s2, s2, s2};

    auto octile = [&](int r, int c) {
        int dx = std::abs(r - goal.first), dy = std::abs(c - goal.second);
        return (dx + dy) + (s2 - 2.0) * std::min(dx, dy);
    };

    const double INF = std::numeric_limits<double>::infinity();
    std::vector<std::vector<double>> bestG(rows, std::vector<double>(cols, INF));
    std::priority_queue<TerrainState, std::vector<TerrainState>, std::greater<>> pq;

    bestG[start.first][start.second] = 0.0;
    pq.push({weight * octile(start.first, start.second), 0.0, start.first, start.second});

    while (!pq.empty()) {
        auto cur = pq.top(); pq.pop();
        if (cur.g > bestG[cur.r][cur.c] + 1e-9) continue;
        if (cur.r == goal.first && cur.c == goal.second) return cur.g;

        for (int k = 0; k < 8; ++k) {
            int nr = cur.r + dr[k], nc = cur.c + dc[k];
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || terrain[nr][nc] == 0) continue;
            if (dr[k] != 0 && dc[k] != 0 && (terrain[cur.r + dr[k]][cur.c] == 0 || terrain[cur.r][cur.c + dc[k]] == 0)) continue;
            double ng = cur.g + len[k] * terrain[nr][nc];
            if (ng + 1e-9 < bestG[nr][nc]) {
                bestG[nr][nc] = ng;
                pq.push({ng + weight * octile(nr, nc), ng, nr, nc});
            }
        }
    }
    return -1.0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import (
	"container/heap"
	"math"
)

type tNode struct {
	r, c int
	g, f float64
}
type tHeap []tNode

func (h tHeap) Len() int           { return len(h) }
func (h tHeap) Less(i, j int) bool { return h[i].f < h[j].f }
func (h tHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *tHeap) Push(x any)        { *h = append(*h, x.(tNode)) }
func (h *tHeap) Pop() any {
	old := *h
	item := old[len(old)-1]
	*h = old[:len(old)-1]
	return item
}

func AStarTerrain(terrain [][]int, sr, sc, gr, gc int, weight float64) float64 {
	rows, cols := len(terrain), len(terrain[0])
	s2 := math.Sqrt2
	dirs := [8][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}, {1, 1}, {1, -1}, {-1, 1}, {-1, -1}}
	lens := [8]float64{1, 1, 1, 1, s2, s2, s2, s2}

	octile := func(r, c int) float64 {
		dx := math.Abs(float64(r - gr))
		dy := math.Abs(float64(c - gc))
		return (dx + dy) + (s2-2)*math.Min(dx, dy)
	}

	bestG := make([][]float64, rows)
	for i := range bestG {
		bestG[i] = make([]float64, cols)
		for j := range bestG[i] {
			bestG[i][j] = math.Inf(1)
		}
	}
	bestG[sr][sc] = 0
	pq := &tHeap{{sr, sc, 0, weight * octile(sr, sc)}}
	heap.Init(pq)

	for pq.Len() > 0 {
		cur := heap.Pop(pq).(tNode)
		if cur.g > bestG[cur.r][cur.c]+1e-9 {
			continue
		}
		if cur.r == gr && cur.c == gc {
			return cur.g
		}
		for k, d := range dirs {
			nr, nc := cur.r+d[0], cur.c+d[1]
			if nr < 0 || nr >= rows || nc < 0 || nc >= cols || terrain[nr][nc] == 0 {
				continue
			}
			if d[0] != 0 && d[1] != 0 && (terrain[cur.r+d[0]][cur.c] == 0 || terrain[cur.r][cur.c+d[1]] == 0) {
				continue
			}
			ng := cur.g + lens[k]*float64(terrain[nr][nc])
			if ng+1e-9 < bestG[nr][nc] {
				bestG[nr][nc] = ng
				heap.Push(pq, tNode{nr, nc, ng, ng + weight*octile(nr, nc)})
			}
		}
	}
	return -1
}
```

</details>


## Advanced Variants & What to Learn Next

Once standard A* feels natural, explore **IDA*** (Iterative Deepening A*, slashing memory to $O(d)$ on huge state spaces), **Jump Point Search (JPS)** (eliminating grid symmetry for 10×+ speedups), **D* Lite** (incremental replanning when new obstacles appear mid-trip), and **Bidirectional A***.

Keep progressing along this path:

1. Brush up on [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) powering A*'s Open Set.
2. Compare against [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Bidirectional BFS](https://algo.codefather.cn/en/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Tackle [Minimum Path Sum](https://algo.codefather.cn/en/problems/64-minimum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), **LeetCode 1091**, and **LeetCode 773** to sharpen heuristic design.

## Curated LeetCode Practice

- [#1091 Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) (Medium)
- [#773 Sliding Puzzle](https://leetcode.com/problems/sliding-puzzle/) (Hard)
- [#752 Open the Lock](https://leetcode.com/problems/open-the-lock/) (Medium)
- [#1293 Shortest Path in a Grid with Obstacles Elimination](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/) (Hard)

## Frequently Asked Questions

**Q: When two nodes in A*'s Open Set tie on f(n), which one should be popped first?**

Prefer the node with smaller h(n) (equivalently larger g(n)). Among ties of equal estimated total cost, picking the node closer to the goal dives straight toward the target instead of flooding an entire plateau of equal-f cells.

**Q: Can A* search handle graphs with negative edge weights?**

Standard A* requires non-negative edge weights; negative edges can lower a node's cost after it has been closed. For graphs with negative edges, use Bellman-Ford, SPFA, or Johnson reweighting instead.

**Q: Why do games and robotics often prefer Weighted A* over exact A*?**

On massive or high-dimensional maps, exact A* (w = 1) may expand tens of thousands of near-tied states. Scaling the heuristic (e.g., f = g + 1.5 * h) cuts expansions dramatically while mathematically capping path cost within 1.5x of optimal.

**Q: What is the practical difference between an admissible heuristic and a consistent heuristic?**

Consistency (h(u) <= w(u,v) + h(v)) implies admissibility (when h(goal)=0), but not vice versa. With a consistent heuristic, every node is expanded at most once; with an admissible-only heuristic, closed nodes may occasionally need reopening if a cheaper g-path arrives later.

**Q: Why do most production A* implementations push duplicate entries into the heap instead of calling decreaseKey?**

Standard binary heaps (Java PriorityQueue, Python heapq, C++ priority_queue) lack indexed decreaseKey. Lazy deletion—pushing a fresh entry and skipping stale pops when g > bestG[u]—keeps the same O(E log V) bound with much simpler, cache-friendlier code.

**Q: On an unweighted grid with no obstacles, how does A* compare to BFS?**

With Manhattan distance and small-h tie-breaking, A* expands roughly O(d) cells straight along one shortest path, whereas BFS floods O(d²) cells in an expanding diamond—making A* dramatically faster over long distances.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

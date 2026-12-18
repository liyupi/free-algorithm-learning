# Depth-First Search (DFS) (深度优先搜索（DFS）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Depth-First Search (DFS) explores a graph or tree by diving as deep as possible down one branch before backtracking to untried choices, running in O(V + E) time and O(V) worst-case space. Powered by a Last-In-First-Out stack, it works cleanly either via recursion or an explicit stack when deep chains risk stack overflow.

Unlike BFS, DFS does not guarantee shortest unweighted paths on first contact, yet it excels at reachability, connected components, cycle detection, topological sorting, Tarjan bridges/SCCs, and backtracking.

Directory walkers, bundler circular-dependency checkers, JVM/V8 mark-sweep garbage collectors, and magic-wand flood fill all rely on DFS. The #1 nuance beginners need is how cycle detection changes on directed graphs: you need 3-color states (unvisited, active on call stack, finished) so safe converging diamonds are never mistaken for cycles.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

![Depth-First Search (DFS) Whiteboard Diagram](../../../../assets/whiteboard/dfs-en.jpg)

## Understanding Depth-First Exploration Through a Maze Thread

Picture walking into a branching escape-room labyrinth holding a ball of yarn and a piece of chalk. At every fork, the most natural move is to pick one corridor, mark the floor as you enter, and keep walking deeper until you hit a dead end or spot your own chalk mark—then rewind along the yarn to the nearest unfinished junction and try the next branch.

That "plunge deep, hit a wall, rewind one choice" strategy is **Depth-First Search (DFS)**. Whereas [Breadth-First Search (BFS)](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) fans out evenly ring by ring, DFS commits to exploring one path to completion before visiting neighboring siblings.

## Recursion Call Stack, Explicit Stack, and Complexity Breakdown

Recursive DFS often takes fewer than ten lines because your language's **call stack** acts as a built-in yarn spool. Calling `dfs(v)` inside `dfs(u)` pushes `u`'s state onto the stack; once `v`'s entire branch finishes, returning pops the frame and resumes `u`'s loop seamlessly—exact Last-In-First-Out [Stack](https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) behavior.

There is one major production caveat: default recursion limits are tiny (around `1,000` frames in Python, and finite thread stacks in Java/Go/C++). A skewed graph with `100,000` chained nodes crashes recursive DFS with a stack overflow. Moving the traversal onto an **explicit heap-allocated stack (Iterative DFS)** eliminates recursion depth limits altogether.

| Dimension | Performance / Property | Explanation |
| --- | --- | --- |
| Time Complexity | $O(V + E)$ | Every vertex is entered once; each adjacency edge is inspected a constant number of times |
| Space Complexity | $O(V)$ | Visited tracking takes $O(V)$; call stack reaches $O(V)$ on a single deep chain |
| Recursive Style | Minimal boilerplate | Effortless pre-order entry and post-order return aggregation |
| Explicit Stack Style | Stack-overflow proof | Survives $10^5+$-deep chains safely inside heap memory |
| Shortest Paths | Not guaranteed | First arrival may take a long detour; use BFS for unweighted shortest paths |

## Step-by-Step Trace of DFS Traversal and 3-Color Cycle Detection

A plain boolean `visited` array works great for undirected components, yet it breaks immediately when checking for cycles in a [Directed Graph](https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Consider the diamond DAG `0 -> 1`, `0 -> 2`, `1 -> 3`, `2 -> 3`: exploring `0 -> 1 -> 3` marks `3` visited, and later exploring `0 -> 2 -> 3` encounters `visited[3] == true`. Flagging a cycle there would be a false positive—those paths merely converge without looping!

![3-Color directed DFS cycle check: hitting finished state 2 is a safe diamond merge, whereas hitting active stack state 1 proves a cycle](../../../../assets/whiteboard/dfs-3color-cycle-en.jpg)

The clean solution is **3-Color DFS**, assigning every vertex one of three states:

- `0` (White / Unvisited): never seen yet.
- `1` (Yellow / Visiting): **currently active on the recursion stack**.
- `2` (Green / Done): fully explored and verified cycle-free.

**A directed cycle exists if and only if DFS encounters an edge pointing to a state-`1` ancestor currently active on the call stack (a back-edge).** Hitting a state-`2` node is simply a harmless merge.

Trace `0 -> [1, 2]`, `1 -> [3]`, `2 -> [3]`, `3 -> [1]`:

| Step | Action | Active Stack (State `1`) | `color[0..3]` | Verdict |
| --- | --- | --- | --- | --- |
| 1 | Enter `0`, set state `1` | `[0]` | `[1, 0, 0, 0]` | Inspect neighbor `1` (state `0`) |
| 2 | Enter `1`, set state `1` | `[0, 1]` | `[1, 1, 0, 0]` | Inspect neighbor `3` (state `0`) |
| 3 | Enter `3`, set state `1` | `[0, 1, 3]` | `[1, 1, 0, 1]` | Neighbor `1` has `color[1] == 1`! |
| Hit | Back-edge `3 -> 1` found | `[0, 1, 3]` | Cycle `1 -> 3 -> 1` | Immediately return `true` |

Remove edge `3 -> 1` and `3` finishes safely as state `2`; when `2` later inspects `3`, `color[3] == 2` proves it is only a converging DAG edge.

## Four Real-World Engineering Applications of DFS

Directory utilities like `find` and `du` run post-order DFS over file trees to sum child folder sizes upward, while module bundlers (Webpack, Vite) and package managers run 3-color DFS across dependency graphs to flag circular imports before builds hang.

Mark-and-sweep garbage collectors in JVM, V8, and Go trace reachable heap objects via DFS starting from GC roots, typically switching to explicit mark stacks so deep linked objects never overflow native call stacks.

Image editors implement magic-wand selection and bucket Flood Fill as 4-directional grid DFS, grouping contiguous same-color pixels with the exact same template behind coding-interview island problems.

Compilers and network reliability analyzers run DFS over control-flow graphs to eliminate dead code, and extend DFS with discovery and low-link timestamps into [Tarjan's Algorithm](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to spot single-point-of-failure bridges and articulation points in one linear pass.

## DFS vs. BFS, Backtracking, and Union-Find

Use [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for unweighted shortest paths and level-by-level expansion; use DFS for connected components, cycle detection, topological ordering, and subtree aggregation—see [BFS vs. DFS](https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

Graph DFS marks vertices permanently once visited for $O(V + E)$ traversal, whereas Backtracking searches a decision tree and **undoes** choices when returning so different branches can reuse elements—see [DFS vs. Backtracking](https://algo.codefather.cn/en/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). When edges stream in dynamically and you only need dynamic connectivity queries, [Union-Find](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) beats re-running DFS; compare both in [Union-Find vs. DFS](https://algo.codefather.cn/en/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Recursive Connected-Components DFS, Then Iterative & 3-Color Cycle Detection

Let's write both foundations across 6 languages: first recursive connected-components discovery across potentially disconnected graphs, then a stack-safe iterative DFS paired with 3-color directed cycle detection.

### 1. Recursive DFS Traversal & Connected Components

Always loop over every vertex `0..n - 1` at the top level so isolated vertices and disconnected islands are never skipped.

#### 💻 Recursive DFS Traversal & Undirected Connected Components

<details open>
<summary><b>Python</b></summary>

```python
def find_connected_components(n: int, edges: list[tuple[int, int]]) -> list[list[int]]:
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    visited = [False] * n
    components: list[list[int]] = []

    def dfs(u: int, group: list[int]) -> None:
        visited[u] = True
        group.append(u)
        for v in adj[u]:
            if not visited[v]:
                dfs(v, group)

    for i in range(n):
        if not visited[i]:
            group: list[int] = []
            dfs(i, group)
            components.append(group)
    return components
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findConnectedComponents(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const visited = new Array(n).fill(false);
  const components = [];

  function dfs(u, group) {
    visited[u] = true;
    group.push(u);
    for (const v of adj[u]) {
      if (!visited[v]) {
        dfs(v, group);
      }
    }
  }

  // 外层遍历全部顶点，确保孤立点和未连通子图全部被发现
  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      const group = [];
      dfs(i, group);
      components.push(group);
    }
  }
  return components;
}

// 运行演示与自测：6 个节点构成 3 个连通块 {0,1,2}、{3,4}、{5}
const comps = findConnectedComponents(6, [
  [0, 1],
  [1, 2],
  [3, 4],
]);
console.log("连通分量列表:", JSON.stringify(comps));
const ok =
  comps.length === 3 &&
  comps[0].join(",") === "0,1,2" &&
  comps[1].join(",") === "3,4" &&
  comps[2].join(",") === "5";
console.log(ok ? "✅ 递归 DFS 连通分量统计自测通过" : "❌ 检查 DFS 实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function findConnectedComponents(
  n: number,
  edges: [number, number][]
): number[][] {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const visited = new Array<boolean>(n).fill(false);
  const components: number[][] = [];

  const dfs = (u: number, group: number[]): void => {
    visited[u] = true;
    group.push(u);
    for (const v of adj[u]) {
      if (!visited[v]) dfs(v, group);
    }
  };

  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      const group: number[] = [];
      dfs(i, group);
      components.push(group);
    }
  }
  return components;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DfsComponents {
    public static List<List<Integer>> findComponents(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }

        boolean[] visited = new boolean[n];
        List<List<Integer>> components = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                List<Integer> group = new ArrayList<>();
                dfs(i, adj, visited, group);
                components.add(group);
            }
        }
        return components;
    }

    private static void dfs(int u, List<List<Integer>> adj, boolean[] visited, List<Integer> group) {
        visited[u] = true;
        group.add(u);
        for (int v : adj.get(u)) {
            if (!visited[v]) dfs(v, adj, visited, group);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

void dfsVisit(int u, const std::vector<std::vector<int>>& adj,
              std::vector<bool>& visited, std::vector<int>& group) {
    visited[u] = true;
    group.push_back(u);
    for (int v : adj[u]) {
        if (!visited[v]) dfsVisit(v, adj, visited, group);
    }
}

std::vector<std::vector<int>> findConnectedComponents(
    int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    std::vector<bool> visited(n, false);
    std::vector<std::vector<int>> components;
    for (int i = 0; i < n; ++i) {
        if (!visited[i]) {
            std::vector<int> group;
            dfsVisit(i, adj, visited, group);
            components.push_back(std::move(group));
        }
    }
    return components;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func FindConnectedComponents(n int, edges [][2]int) [][]int {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}
	visited := make([]bool, n)
	var components [][]int

	var dfs func(u int, group *[]int)
	dfs = func(u int, group *[]int) {
		visited[u] = true
		*group = append(*group, u)
		for _, v := range adj[u] {
			if !visited[v] {
				dfs(v, group)
			}
		}
	}

	for i := 0; i < n; i++ {
		if !visited[i] {
			var group []int
			dfs(i, &group)
			components = append(components, group)
		}
	}
	return components
}
```

</details>


### 2. Explicit-Stack Iterative DFS & 3-Color Directed Cycle Check

Notice two subtle details below: `iterativeDfs` pushes neighbors in **reverse** order onto the explicit stack so popping visits them in the exact same order as recursive DFS without risking stack overflow, while `hasDirectedCycle` uses `0 / 1 / 2` color states to pass converging DAG diamonds cleanly and catch real back-edges immediately.

![Deep chains overflow native recursion stacks, whereas an explicit heap stack pushing neighbors in reverse stays safe and matches visit order](../../../../assets/whiteboard/dfs-recursion-vs-stack-en.jpg)

#### 💻 Explicit-Stack Iterative DFS & 3-Color Directed Cycle Detection

<details open>
<summary><b>Python</b></summary>

```python
def iterative_dfs(n: int, adj: list[list[int]], start: int) -> list[int]:
    visited = [False] * n
    stack = [start]
    order: list[int] = []

    while stack:
        u = stack.pop()
        if visited[u]:
            continue
        visited[u] = True
        order.append(u)
        for v in reversed(adj[u]):
            if not visited[v]:
                stack.append(v)
    return order

def has_directed_cycle(n: int, adj: list[list[int]]) -> bool:
    color = [0] * n  # 0: unvisited, 1: visiting, 2: done

    for start in range(n):
        if color[start] != 0:
            continue
        stack = [[start, 0]]
        color[start] = 1
        while stack:
            u, idx = stack[-1]
            if idx < len(adj[u]):
                stack[-1][1] = idx + 1
                v = adj[u][idx]
                if color[v] == 1:
                    return True
                if color[v] == 0:
                    color[v] = 1
                    stack.append([v, 0])
            else:
                color[u] = 2
                stack.pop()
    return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1) 显式栈迭代 DFS：深图绝不爆栈，倒序压栈保持与递归一致的访问次序
function iterativeDfs(n, adj, start) {
  const visited = new Array(n).fill(false);
  const stack = [start];
  const order = [];

  while (stack.length > 0) {
    const u = stack.pop();
    if (visited[u]) continue;
    visited[u] = true;
    order.push(u);
    const neighbors = adj[u];
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!visited[neighbors[i]]) stack.push(neighbors[i]);
    }
  }
  return order;
}

// 2) 三色标记有向图判环（迭代版）：0 未访问，1 在当前栈中，2 已安全完成
function hasDirectedCycle(n, adj) {
  const color = new Array(n).fill(0);

  for (let start = 0; start < n; start++) {
    if (color[start] !== 0) continue;
    // 栈内保存 [节点, 下一个要检查的邻接边下标]
    const stack = [[start, 0]];
    color[start] = 1;

    while (stack.length > 0) {
      const top = stack[stack.length - 1];
      const u = top[0];
      const edgeIdx = top[1];

      if (edgeIdx < adj[u].length) {
        top[1] = edgeIdx + 1;
        const v = adj[u][edgeIdx];
        if (color[v] === 1) return true; // 撞见当前栈中祖先，确认有向环！
        if (color[v] === 0) {
          color[v] = 1;
          stack.push([v, 0]);
        }
      } else {
        color[u] = 2; // 所有出边均安全完成
        stack.pop();
      }
    }
  }
  return false;
}

// 运行演示与自测
const diamondDag = [[1, 2], [3], [3], []]; // 菱形汇合，无环
const cyclicGraph = [[1, 2], [3], [3], [1]]; // 1 -> 3 -> 1 成环

const visitOrder = iterativeDfs(4, diamondDag, 0);
const dagHasCycle = hasDirectedCycle(4, diamondDag);
const cyclicHasCycle = hasDirectedCycle(4, cyclicGraph);

console.log("迭代 DFS 顺序:", visitOrder);
console.log("菱形 DAG 有环?", dagHasCycle, "| 带返祖边图有环?", cyclicHasCycle);
const ok =
  visitOrder.join(",") === "0,1,3,2" &&
  dagHasCycle === false &&
  cyclicHasCycle === true;
console.log(ok ? "✅ 显式栈迭代 DFS 与三色有向判环自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function iterativeDfs(n: number, adj: number[][], start: number): number[] {
  const visited = new Array<boolean>(n).fill(false);
  const stack: number[] = [start];
  const order: number[] = [];

  while (stack.length > 0) {
    const u = stack.pop()!;
    if (visited[u]) continue;
    visited[u] = true;
    order.push(u);
    const neighbors = adj[u];
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!visited[neighbors[i]]) stack.push(neighbors[i]);
    }
  }
  return order;
}

export function hasDirectedCycle(n: number, adj: number[][]): boolean {
  const color = new Uint8Array(n); // 0: unvisited, 1: visiting, 2: done

  for (let start = 0; start < n; start++) {
    if (color[start] !== 0) continue;
    const stack: [number, number][] = [[start, 0]];
    color[start] = 1;

    while (stack.length > 0) {
      const top = stack[stack.length - 1];
      const u = top[0];
      if (top[1] < adj[u].length) {
        const v = adj[u][top[1]++];
        if (color[v] === 1) return true;
        if (color[v] === 0) {
          color[v] = 1;
          stack.push([v, 0]);
        }
      } else {
        color[u] = 2;
        stack.pop();
      }
    }
  }
  return false;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class IterativeDfsAndCycle {
    public static List<Integer> iterativeDfs(int n, List<List<Integer>> adj, int start) {
        boolean[] visited = new boolean[n];
        Deque<Integer> stack = new ArrayDeque<>();
        List<Integer> order = new ArrayList<>();
        stack.push(start);

        while (!stack.isEmpty()) {
            int u = stack.pop();
            if (visited[u]) continue;
            visited[u] = true;
            order.add(u);
            List<Integer> nbrs = adj.get(u);
            for (int i = nbrs.size() - 1; i >= 0; i--) {
                int v = nbrs.get(i);
                if (!visited[v]) stack.push(v);
            }
        }
        return order;
    }

    public static boolean hasDirectedCycle(int n, List<List<Integer>> adj) {
        int[] color = new int[n]; // 0 unvisited, 1 visiting, 2 done
        for (int start = 0; start < n; start++) {
            if (color[start] != 0) continue;
            Deque<int[]> stack = new ArrayDeque<>();
            stack.push(new int[]{start, 0});
            color[start] = 1;
            while (!stack.isEmpty()) {
                int[] top = stack.peek();
                int u = top[0];
                if (top[1] < adj.get(u).size()) {
                    int v = adj.get(u).get(top[1]++);
                    if (color[v] == 1) return true;
                    if (color[v] == 0) {
                        color[v] = 1;
                        stack.push(new int[]{v, 0});
                    }
                } else {
                    color[u] = 2;
                    stack.pop();
                }
            }
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

std::vector<int> iterativeDfs(int n, const std::vector<std::vector<int>>& adj, int start) {
    std::vector<bool> visited(n, false);
    std::vector<int> st = {start}, order;
    while (!st.empty()) {
        int u = st.back();
        st.pop_back();
        if (visited[u]) continue;
        visited[u] = true;
        order.push_back(u);
        for (int i = static_cast<int>(adj[u].size()) - 1; i >= 0; --i) {
            int v = adj[u][i];
            if (!visited[v]) st.push_back(v);
        }
    }
    return order;
}

bool hasDirectedCycle(int n, const std::vector<std::vector<int>>& adj) {
    std::vector<int> color(n, 0); // 0 unvisited, 1 visiting, 2 done
    for (int start = 0; start < n; ++start) {
        if (color[start] != 0) continue;
        std::vector<std::pair<int, int>> st = {{start, 0}};
        color[start] = 1;
        while (!st.empty()) {
            auto& [u, idx] = st.back();
            if (idx < static_cast<int>(adj[u].size())) {
                int v = adj[u][idx++];
                if (color[v] == 1) return true;
                if (color[v] == 0) {
                    color[v] = 1;
                    st.push_back({v, 0});
                }
            } else {
                color[u] = 2;
                st.pop_back();
            }
        }
    }
    return false;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func IterativeDFS(n int, adj [][]int, start int) []int {
	visited := make([]bool, n)
	stack := []int{start}
	var order []int

	for len(stack) > 0 {
		u := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		if visited[u] {
			continue
		}
		visited[u] = true
		order = append(order, u)
		for i := len(adj[u]) - 1; i >= 0; i-- {
			if !visited[adj[u][i]] {
				stack = append(stack, adj[u][i])
			}
		}
	}
	return order
}

func HasDirectedCycle(n int, adj [][]int) bool {
	color := make([]int, n) // 0 unvisited, 1 visiting, 2 done
	type frame struct{ u, idx int }

	for start := 0; start < n; start++ {
		if color[start] != 0 {
			continue
		}
		stack := []frame{{start, 0}}
		color[start] = 1
		for len(stack) > 0 {
			top := &stack[len(stack)-1]
			if top.idx < len(adj[top.u]) {
				v := adj[top.u][top.idx]
				top.idx++
				if color[v] == 1 {
					return true
				}
				if color[v] == 0 {
					color[v] = 1
					stack = append(stack, frame{v, 0})
				}
			} else {
				color[top.u] = 2
				stack = stack[:len(stack)-1]
			}
		}
	}
	return false
}
```

</details>


## Advanced DFS Extensions and What to Learn Next

Mastering DFS entry (pre-order) and exit (post-order) hooks unlocks the entire upper half of graph theory: reversing post-order exits yields [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning); running two DFS passes on a graph and its transpose extracts [Strongly Connected Components (Kosaraju)](https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning); tracking `dfn` and `low` yields [Tarjan's Bridges & Articulation Points](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning); and consuming edges in post-order powers [Hierholzer's Eulerian Path](https://algo.codefather.cn/en/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

Continue along this natural sequence:

1. Study [Topological Sort](https://algo.codefather.cn/en/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to connect 3-color cycle detection with dependency scheduling.
2. Bridge into [Permutations](https://algo.codefather.cn/en/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [Word Search](https://algo.codefather.cn/en/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see DFS + undo turn into Backtracking.
3. Practice three high-signal classics: [Number of Islands](https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Course Schedule](https://algo.codefather.cn/en/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Word Search](https://algo.codefather.cn/en/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#200 Number of Islands](https://leetcode.com/problems/number-of-islands/) (Medium)
- [#695 Max Area of Island](https://leetcode.com/problems/max-area-of-island/) (Medium)
- [#207 Course Schedule](https://leetcode.com/problems/course-schedule/) (Medium)
- [#133 Clone Graph](https://leetcode.com/problems/clone-graph/) (Medium)
- [#79 Word Search](https://leetcode.com/problems/word-search/) (Medium)

## Frequently Asked Questions

**Q: Both DFS and BFS run in O(V + E)—how do I quickly pick between them?**

Choose BFS for unweighted shortest paths, minimum-step puzzles, or level-by-level outputs. Choose DFS for connected components, flood fill, cycle detection, topological ordering, or post-order subtree aggregation—switching to an explicit stack if graph depth may overflow the call stack.

**Q: Why does directed cycle detection require 3 colors while undirected graphs only need visited and parent?**

In undirected graphs, any extra edge to an already-visited non-parent closes a loop because edges work both ways. In directed graphs, converging paths into a finished node (state 2) cannot flow backward, so you must distinguish active call-stack ancestors (state 1) from finished nodes (state 2).

**Q: Are graph DFS and Backtracking the exact same algorithm?**

Both traverse depth-first, but plain graph DFS marks nodes permanently for O(V + E) visitation, whereas Backtracking searches a state/decision tree and undoes its choices upon returning so sibling branches can reuse elements.

**Q: Why does recursive DFS crash on graphs with tens of thousands of nodes in Python or Java, and how do I fix it?**

Every recursive call consumes a call-stack frame—Python caps recursion near 1,000 and Java thread stacks hold only a few thousand frames. On a 50,000-node chain, convert recursion into an iterative while loop backed by an explicit heap-allocated stack.

**Q: In grid problems like Number of Islands (LC 200), is mutating '1' to '0' in place safe instead of allocating a visited matrix?**

In-place mutation ('1' -> '0') saves memory in coding contests, but mutating caller inputs causes side effects in production. In interviews, mention that you can use a separate visited grid whenever input immutability is required.

**Q: Can DFS compute a topological sort, and how does it compare to Kahn's BFS algorithm?**

Yes—append each vertex to a list as it finishes (turns state 2) in 3-color DFS, then reverse the list for a valid topological order. Kahn's BFS algorithm is easier when you need lexicographically smallest order or iterative stack safety.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

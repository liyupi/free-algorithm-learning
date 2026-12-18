# Bipartite Graph & Matching (二分图判定与匹配)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Bipartite Graph is an undirected graph whose vertices can be partitioned into two independent sets so that every edge crosses strictly between the two sides, never inside the same side. Testing bipartiteness takes a single O(V + E) red-blue 2-coloring pass, and once partitioned, the Hungarian algorithm finds the largest one-to-one maximum matching across the two sides.

Its key mathematical property is crisp: a graph is bipartite if and only if it contains no odd-length cycles. Checking bipartiteness is strictly linear, while basic DFS-based Hungarian matching runs in O(V · E) worst-case time before scaling up to Hopcroft-Karp or max-flow engines on huge graphs.

Ride-hailing driver dispatch, candidate-to-interviewer scheduling, active-active availability-zone isolation, and radio frequency conflict checks all rely on bipartite graphs. Beginners should anchor on two intuitions: a 2-coloring collision proves an odd cycle, and Hungarian matching grows total pairs by asking already-matched partners to yield along an augmenting path.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

![Bipartite Graph & Matching Whiteboard Diagram](../../../../assets/whiteboard/bipartiteGraph-en.jpg)

## Splitting a Dinner Party Into Two Tables to Understand Bipartite Graphs

Suppose you are organizing a developer dinner with two tables—Red and Blue—and certain pairs of guests refuse to sit at the same table. Model each guest as a vertex and each conflict as an undirected edge. Checking whether everyone can be seated with zero same-table conflicts is the exact definition of a **Bipartite Graph**.

Formally, an [undirected graph](https://algo.codefather.cn/en/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) is bipartite if its vertices split into two disjoint sets $U$ and $V$ such that every edge crosses strictly between $U$ and $V$, with zero edges inside either set.

## Red-Blue 2-Coloring and the Odd-Cycle Theorem

Testing bipartiteness takes a single $O(V + E)$ **2-coloring pass**. Initialize `color[0..n-1] = 0` (uncolored). For every uncolored vertex `i`—remembering to loop over all vertices so disconnected components are never skipped—assign `color[i] = 1` (Red) and run [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [DFS](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Every uncolored neighbor gets `-color[u]`. If you ever encounter an already-colored neighbor holding the **same** color as `u`, coloring fails immediately.

![An even 4-cycle alternates Red/Blue cleanly, whereas an odd 3-cycle forces a same-color collision](../../../../assets/whiteboard/bipartiteGraph-odd-cycle-en.jpg)

Why does 2-coloring succeed on some graphs and collide on others? A classic graph-theory theorem settles it cleanly: **a graph is bipartite if and only if it contains no odd-length cycles.** Try coloring a 3-node triangle `0-1-2-0`: `0` gets Red, `1` gets Blue, `2` gets Red, and edge `(2, 0)` forces Red against Red. Even cycles alternate cleanly (`R-B-R-B`), and every tree (zero cycles) is automatically bipartite.

## Slow-Motion Trace of Even vs. Odd Cycles

| Case & Step | Dequeued Node | Color | Neighbor Check & Action | `color` Array | Result |
| --- | --- | --- | --- | --- | --- |
| 4-Cycle Step 1 | `0` | Red (`1`) | Paint `1, 3` Blue (`-1`) | `[1, -1, 0, -1]` | Valid |
| 4-Cycle Step 2 | `1` | Blue (`-1`) | `0` opposite; paint `2` Red (`1`) | `[1, -1, 1, -1]` | Valid |
| 4-Cycle Step 3 | `3, 2` | Blue / Red | All neighbors hold opposite colors | `[1, -1, 1, -1]` | Bipartite confirmed |
| Add `(0, 2)` Step 1 | `0` | Red (`1`) | Paint `1, 2, 3` Blue (`-1`) | `[1, -1, -1, -1]` | Looks fine so far |
| Odd Cycle Clash | `1` | Blue (`-1`) | Neighbor `2` is already Blue (`-1`) | `color[1] === color[2]` | Odd cycle `0-1-2` found -> `false` |

## Maximum Matching With the Hungarian Algorithm

Once vertices split cleanly into left candidates $L$ and right slots $R$, the next natural question is **Maximum Bipartite Matching**: how many disjoint one-to-one pairs can we form?

![Hungarian augmenting path: L1 asks for occupied R0, prompting L0 to shift to free R1 and grow total matches](../../../../assets/whiteboard/bipartiteGraph-hungarian-augment-en.jpg)

Naive greedy assignment gets trapped easily. Suppose `L0` matches `[R0, R1]`, `L1` matches `[R0]`, and `L2` matches `[R1, R2]`. If `L0` grabs `R0` first, `L1` seems stranded—leaving only 2 matches instead of 3.

The **Hungarian Algorithm** unlocks the optimal 3rd match via **negotiated yielding along an augmenting path**. When `L1` wants `R0` (held by `L0`), the algorithm recursively asks `L0`: "Can you move to another compatible slot?" `L0` sees `R1` is free, shifts to `R1`, and hands `R0` to `L1`—bumping total matches from `1` to `2`!

| Round | Active Left Node | Probed Right Slot | Yield / Augmenting Action | `match[R]` State | Total Matches |
| --- | --- | --- | --- | --- | --- |
| 1 | `L0` (`R0, R1`) | `R0` (free) | Direct assignment | `R0←L0` | `1` |
| 2 | `L1` (`R0`) | `R0` held by `L0` | Ask `L0` -> `L0` shifts to free `R1` | `R0←L1, R1←L0` | `2` |
| 3 | `L2` (`R1, R2`) | `R1` fails, try `R2` | `R2` is free -> assign directly | `R0←L1, R1←L0, R2←L2` | `3` |

One critical detail: reset `visited` (or increment a timestamp `stamp`) at the start of **each** left vertex's search so cycles cannot loop forever within one attempt while later vertices stay free to renegotiate earlier slots.

## Complexity Quick Reference

| Task | Algorithm | Time | Space | Best Fit |
| --- | --- | --- | --- | --- |
| Bipartite Check | BFS / DFS 2-Coloring | $O(V + E)$ | $O(V)$ | Any graph size |
| Unweighted Matching | Hungarian DFS | $O(V_L \cdot E)$ | $O(V + E)$ | Clean 25-line template for interviews |
| Large-Scale Matching | Hopcroft-Karp / Dinic | $O(E \sqrt{V})$ | $O(V + E)$ | Tens of thousands of nodes |
| Weighted Matching | Kuhn-Munkres (KM) / MCMF | $O(V^3)$ | $O(V^2)$ | Maximize total profit or minimize cost |

## Where Bipartite Graphs Power Real-World Engineering

**Ride-hailing and delivery dispatch** pair available drivers on the left with incoming rider requests on the right, maximizing filled orders (and extending to weighted matching to minimize pickup ETA). **Interview and shift scheduling** pairs candidates with qualified interviewers across conflict-free time slots via Hungarian matching or capacitated flow. **Cloud dual-AZ anti-affinity audits** run $O(V + E)$ 2-coloring over service-exclusion graphs to verify whether workloads can be isolated across two availability zones. **Ad-slot allocation and wireless channel assignment** similarly pair inventory with eligible campaigns or verify 2-channel interference-free layouts.

## 2-Coloring vs. 3-Coloring, Trees, and Max Flow

Checking 2-colorability runs in linear $O(V + E)$ time, whereas checking **3-colorability** jumps immediately to NP-Complete. Every **tree** is trivially bipartite (alternate colors by depth), whereas bipartite graphs allow any even-length cycles. Finally, unweighted maximum bipartite matching reduces directly to [Edmonds-Karp Max Flow](https://algo.codefather.cn/en/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) by wiring a unit-capacity super-source `S` to $L$ and $R$ to a unit-capacity super-sink `T`—and changing edge capacities effortlessly supports many-to-many quotas. See also [BFS vs. DFS](https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for traversal trade-offs.

## Build BFS 2-Coloring, Then Hungarian Maximum Matching

### 1. Multi-Component BFS 2-Coloring (LC 785 / 886)

The outer loop covers every component, returning both the boolean verdict and the concrete Red/Blue partitions when valid.

#### 💻 BFS 2-Coloring Bipartite Check & Partitioning

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


def check_bipartite(
    n: int, edges: list[tuple[int, int]]
) -> tuple[bool, list[int], list[int]]:
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    color = [0] * n
    for start in range(n):
        if color[start] != 0:
            continue
        color[start] = 1
        q = deque([start])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if color[v] == 0:
                    color[v] = -color[u]
                    q.append(v)
                elif color[v] == color[u]:
                    return False, [], []

    red = [i for i in range(n) if color[i] == 1]
    blue = [i for i in range(n) if color[i] == -1]
    return True, red, blue


if __name__ == "__main__":
    ok1, red1, blue1 = check_bipartite(5, [(0, 1), (1, 2), (2, 3), (3, 0)])
    ok2, _, _ = check_bipartite(5, [(0, 1), (2, 3), (3, 4), (4, 2)])
    assert ok1 and len(red1) + len(blue1) == 5
    assert not ok2
    print("✅ BFS bipartite 2-coloring passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function checkBipartite(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  // 0: 未染色, 1: 红组, -1: 蓝组
  const color = new Array(n).fill(0);

  for (let start = 0; start < n; start++) {
    if (color[start] !== 0) continue;
    color[start] = 1;
    const queue = [start];
    let head = 0;

    while (head < queue.length) {
      const u = queue[head++];
      for (const v of adj[u]) {
        if (color[v] === 0) {
          color[v] = -color[u];
          queue.push(v);
        } else if (color[v] === color[u]) {
          // 撞见同色邻居，存在奇数环
          return { isBipartite: false, red: [], blue: [] };
        }
      }
    }
  }

  const red = [];
  const blue = [];
  for (let i = 0; i < n; i++) {
    if (color[i] === 1) red.push(i);
    else blue.push(i);
  }
  return { isBipartite: true, red, blue };
}

// 案例 1：4 节点偶数环 + 孤立点 4（合法二分图）
const r1 = checkBipartite(5, [[0, 1], [1, 2], [2, 3], [3, 0]]);
// 案例 2：不连通子图里暗藏 3 节点奇数环 (2-3-4)
const r2 = checkBipartite(5, [[0, 1], [2, 3], [3, 4], [4, 2]]);

console.log("偶环+孤立点:", JSON.stringify(r1));
console.log("隐藏奇环子图:", JSON.stringify(r2));

const ok =
  r1.isBipartite === true &&
  r1.red.length + r1.blue.length === 5 &&
  r2.isBipartite === false;
console.log(ok ? "✅ BFS 二分图双色染色自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface BipartiteCheckResult {
  isBipartite: boolean;
  red: number[];
  blue: number[];
}

export function checkBipartite(
  n: number,
  edges: [number, number][]
): BipartiteCheckResult {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const color = new Int8Array(n);
  for (let start = 0; start < n; start++) {
    if (color[start] !== 0) continue;
    color[start] = 1;
    const queue: number[] = [start];
    let head = 0;

    while (head < queue.length) {
      const u = queue[head++];
      for (const v of adj[u]) {
        if (color[v] === 0) {
          color[v] = -color[u];
          queue.push(v);
        } else if (color[v] === color[u]) {
          return { isBipartite: false, red: [], blue: [] };
        }
      }
    }
  }

  const red: number[] = [];
  const blue: number[] = [];
  for (let i = 0; i < n; i++) {
    if (color[i] === 1) red.push(i);
    else blue.push(i);
  }
  return { isBipartite: true, red, blue };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BipartiteChecker {
    public boolean isBipartite(int n, int[][] edges) {
        List<Integer>[] adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        for (int[] e : edges) {
            adj[e[0]].add(e[1]);
            adj[e[1]].add(e[0]);
        }

        int[] color = new int[n];
        ArrayDeque<Integer> q = new ArrayDeque<>();
        for (int start = 0; start < n; start++) {
            if (color[start] != 0) continue;
            color[start] = 1;
            q.offer(start);
            while (!q.isEmpty()) {
                int u = q.poll();
                for (int v : adj[u]) {
                    if (color[v] == 0) {
                        color[v] = -color[u];
                        q.offer(v);
                    } else if (color[v] == color[u]) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <queue>
#include <utility>
#include <vector>

bool isBipartite(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    std::vector<int> color(n, 0);
    std::queue<int> q;
    for (int start = 0; start < n; start++) {
        if (color[start] != 0) continue;
        color[start] = 1;
        q.push(start);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : adj[u]) {
                if (color[v] == 0) {
                    color[v] = -color[u];
                    q.push(v);
                } else if (color[v] == color[u]) {
                    return false;
                }
            }
        }
    }
    return true;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func IsBipartite(n int, edges [][2]int) bool {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}

	color := make([]int, n)
	for start := 0; start < n; start++ {
		if color[start] != 0 {
			continue
		}
		color[start] = 1
		queue := []int{start}
		for len(queue) > 0 {
			u := queue[0]
			queue = queue[1:]
			for _, v := range adj[u] {
				if color[v] == 0 {
					color[v] = -color[u]
					queue = append(queue, v)
				} else if color[v] == color[u] {
					return false
				}
			}
		}
	}
	return true
}
```

</details>


### 2. Hungarian Algorithm for Maximum Bipartite Matching

Using a monotonically increasing `stamp` array avoids allocating a fresh `visited` array on every left vertex while keeping the augmenting recursion crystal clear.

#### 💻 Hungarian Algorithm for Maximum Bipartite Matching

<details open>
<summary><b>Python</b></summary>

```python
def max_bipartite_matching(
    left_count: int, right_count: int, adj: list[list[int]]
) -> tuple[int, list[tuple[int, int]]]:
    match_right = [-1] * right_count
    seen_stamp = [0] * right_count
    stamp = 0

    def augment(u: int) -> bool:
        for r in adj[u]:
            if seen_stamp[r] == stamp:
                continue
            seen_stamp[r] = stamp
            if match_right[r] == -1 or augment(match_right[r]):
                match_right[r] = u
                return True
        return False

    matched = 0
    for u in range(left_count):
        stamp += 1
        if augment(u):
            matched += 1

    pairs = sorted((u, r) for r, u in enumerate(match_right) if u != -1)
    return matched, pairs


if __name__ == "__main__":
    m1, p1 = max_bipartite_matching(3, 3, [[0, 1], [0], [1, 2]])
    m2, _ = max_bipartite_matching(3, 2, [[0], [0], [0]])
    assert m1 == 3 and p1 == [(0, 1), (1, 0), (2, 2)]
    assert m2 == 1
    print("✅ Hungarian maximum matching passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxBipartiteMatching(leftCount, rightCount, adj) {
  // matchRight[r] 记录右侧节点 r 当前配对的左侧节点编号，-1 表示空闲
  const matchRight = new Array(rightCount).fill(-1);
  // 用递增时间戳代替每轮清空 visited 数组
  const seenStamp = new Array(rightCount).fill(0);
  let stamp = 0;

  function augment(u) {
    for (const r of adj[u]) {
      if (seenStamp[r] === stamp) continue;
      seenStamp[r] = stamp;

      // 右侧空闲，或者当前占用者能顺着增广路腾出位置
      if (matchRight[r] === -1 || augment(matchRight[r])) {
        matchRight[r] = u;
        return true;
      }
    }
    return false;
  }

  let matched = 0;
  for (let u = 0; u < leftCount; u++) {
    stamp++;
    if (augment(u)) matched++;
  }

  const pairs = [];
  for (let r = 0; r < rightCount; r++) {
    if (matchRight[r] !== -1) pairs.push([matchRight[r], r]);
  }
  pairs.sort((a, b) => a[0] - b[0]);
  return { matched, pairs };
}

// 3 位求职者匹配 3 位面试官：L0->[R0,R1], L1->[R0], L2->[R1,R2]
const r1 = maxBipartiteMatching(3, 3, [[0, 1], [0], [1, 2]]);
// 冲突拥挤案例：3 位求职者全部只匹配 R0，最多只能配成 1 对
const r2 = maxBipartiteMatching(3, 2, [[0], [0], [0]]);

console.log("协商让位结果:", r1.matched, "配对:", JSON.stringify(r1.pairs));
console.log("瓶颈约束结果:", r2.matched, "配对:", JSON.stringify(r2.pairs));

const ok =
  r1.matched === 3 &&
  JSON.stringify(r1.pairs) === "[[0,1],[1,0],[2,2]]" &&
  r2.matched === 1;
console.log(ok ? "✅ 匈牙利最大匹配算法自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface MatchingResult {
  matched: number;
  pairs: [number, number][];
}

export function maxBipartiteMatching(
  leftCount: number,
  rightCount: number,
  adj: number[][]
): MatchingResult {
  const matchRight = new Int32Array(rightCount).fill(-1);
  const seenStamp = new Int32Array(rightCount);
  let stamp = 0;

  function augment(u: number): boolean {
    for (const r of adj[u]) {
      if (seenStamp[r] === stamp) continue;
      seenStamp[r] = stamp;
      if (matchRight[r] === -1 || augment(matchRight[r])) {
        matchRight[r] = u;
        return true;
      }
    }
    return false;
  }

  let matched = 0;
  for (let u = 0; u < leftCount; u++) {
    stamp++;
    if (augment(u)) matched++;
  }

  const pairs: [number, number][] = [];
  for (let r = 0; r < rightCount; r++) {
    if (matchRight[r] !== -1) pairs.push([matchRight[r], r]);
  }
  pairs.sort((a, b) => a[0] - b[0]);
  return { matched, pairs };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class HungarianMatching {
    private int[] matchRight;
    private int[] seenStamp;
    private int stamp = 0;
    private List<Integer>[] adj;

    public int maxMatching(int leftCount, int rightCount, List<Integer>[] adj) {
        this.adj = adj;
        this.matchRight = new int[rightCount];
        Arrays.fill(matchRight, -1);
        this.seenStamp = new int[rightCount];

        int matched = 0;
        for (int u = 0; u < leftCount; u++) {
            stamp++;
            if (augment(u)) matched++;
        }
        return matched;
    }

    private boolean augment(int u) {
        for (int r : adj[u]) {
            if (seenStamp[r] == stamp) continue;
            seenStamp[r] = stamp;
            if (matchRight[r] == -1 || augment(matchRight[r])) {
                matchRight[r] = u;
                return true;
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
#include <vector>

int maxBipartiteMatching(
    int leftCount, int rightCount, const std::vector<std::vector<int>>& adj
) {
    std::vector<int> matchRight(rightCount, -1);
    std::vector<int> seenStamp(rightCount, 0);
    int stamp = 0;

    auto augment = [&](auto& self, int u) -> bool {
        for (int r : adj[u]) {
            if (seenStamp[r] == stamp) continue;
            seenStamp[r] = stamp;
            if (matchRight[r] == -1 || self(self, matchRight[r])) {
                matchRight[r] = u;
                return true;
            }
        }
        return false;
    };

    int matched = 0;
    for (int u = 0; u < leftCount; u++) {
        stamp++;
        if (augment(augment, u)) matched++;
    }
    return matched;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func MaxBipartiteMatching(leftCount, rightCount int, adj [][]int) int {
	matchRight := make([]int, rightCount)
	for i := range matchRight {
		matchRight[i] = -1
	}
	seenStamp := make([]int, rightCount)
	stamp := 0

	var augment func(u int) bool
	augment = func(u int) bool {
		for _, r := range adj[u] {
			if seenStamp[r] == stamp {
				continue
			}
			seenStamp[r] = stamp
			if matchRight[r] == -1 || augment(matchRight[r]) {
				matchRight[r] = u
				return true
			}
		}
		return false
	}

	matched := 0
	for u := 0; u < leftCount; u++ {
		stamp++
		if augment(u) {
			matched++
		}
	}
	return matched
}
```

</details>


## Extensions and Next Steps

Three classic extensions reward deeper study: **König's Theorem** (in any bipartite graph, Minimum Vertex Cover size equals Maximum Matching size, and Maximum Independent Set equals $V - \text{MaxMatch}$, powering problems like LC 1349), **Hopcroft-Karp** ($O(E \sqrt{V})$ batch shortest augmenting paths), and **Kuhn-Munkres (KM)** for maximum-weight matching.

1. Advance directly to [Ford-Fulkerson Max Flow](https://algo.codefather.cn/en/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Edmonds-Karp Max Flow](https://algo.codefather.cn/en/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to generalize augmenting paths into full residual networks.
2. Review [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [DFS](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for clean graph traversal templates.
3. Practice [Number of Islands](https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for multi-component loops, then tackle LC 785 (Is Graph Bipartite?) and LC 886 (Possible Bipartition) below.

## Curated LeetCode Practice

- [#785 Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/) (Medium)
- [#886 Possible Bipartition](https://leetcode.com/problems/possible-bipartition/) (Medium)
- [#1820 Maximum Number of Accepted Invitations](https://leetcode.com/problems/maximum-number-of-accepted-invitations/) (Medium)
- [#1349 Maximum Students Taking Exam](https://leetcode.com/problems/maximum-students-taking-exam/) (Hard)

## Frequently Asked Questions

**Q: Should I use BFS or DFS for bipartite 2-coloring in interviews?**

Both run in O(V + E) time and O(V) space. Iterative BFS avoids call-stack overflow on deep graphs and makes level-by-level color alternation obvious, making it the safer default.

**Q: Can a graph containing isolated vertices with zero edges still be bipartite?**

Yes! An isolated vertex conflicts with nobody and can join either partition freely. Any graph with zero edges is trivially bipartite.

**Q: Why is Hungarian DFS O(V · E) in the worst case, and how fast is it in practice?**

Each of the V_L left vertices launches at most one DFS scanning up to E edges, bounding worst-case time at O(V_L · E). On typical sparse business graphs most searches terminate in a few hops; switch to Hopcroft-Karp or Dinic (O(E√V)) for massive dense inputs.

**Q: How are Maximum Matching, Minimum Vertex Cover, and Maximum Independent Set related in bipartite graphs?**

By König's Theorem, Minimum Vertex Cover equals Maximum Matching M, and Maximum Independent Set equals V - M. This identity turns grid placement and non-conflict seating puzzles straight into standard bipartite matching.

**Q: What if edges carry weights and we want the maximum-weight matching instead of just maximum count?**

Switch from unweighted Hungarian DFS to the Kuhn-Munkres (KM) weighted assignment algorithm in O(V³), or model capacities and costs directly with Min-Cost Max-Flow (MCMF).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

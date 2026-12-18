# Bitmask DP (状态压缩 DP)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bitmask DP encodes a subset of visited or selected items into the binary bits of a single integer mask whenever the item count is small (typically n <= 20), allowing subsets themselves to serve directly as array indices in a dynamic programming table.

Replacing boolean arrays or sets with a bitmask turns membership checks, insertions, and removals into single CPU bitwise instructions and collapses factorial O(n!) permutation search down to O(n² · 2ⁿ) for Traveling Salesman (TSP) or O(n · 2ⁿ) for optimal task assignment.

Production systems rely on Bitmask DP for last-mile batch courier routing, System-R SQL join ordering, small-batch worker/register assignment, and exact set-cover optimization.

Remember the clearest problem signature in competitive programming and interviews: whenever n <= 20 and state depends on which subset of items has been used, pack that subset into an integer from 0 to (1 << n) - 1.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n² · 2ⁿ)` | `O(n · 2ⁿ)` | `O(n² · 2ⁿ)` |

![Bitmask DP Whiteboard Diagram](../../../../assets/whiteboard/bitmaskDp-en.jpg)

## Understanding Bitmask DP Through a Row of Binary Switches

Suppose a local courier van starts at depot `0`, must deliver to `15` neighborhood stops, and return to depot `0` with minimum total distance—the classic **Traveling Salesman Problem (TSP)**.

Brute-force permutation search tries $(n - 1)! = 14! \approx 8.7 \times 10^{10}$ tours and freezes completely. Yet notice the huge redundancy: whether the van reaches stop `3` via `0 -> 1 -> 2 -> 3` or `0 -> 2 -> 1 -> 3`, both paths have visited the **exact same subset `{0, 1, 2, 3}`** and sit at the **exact same stop `3`**. Only the shorter prefix matters for the remaining `11` stops.

Rather than keying a DP table by slow boolean arrays like `[true, false, true, true]`, **Bitmask DP packs the entire subset into the bits of a single integer `mask`** from `0` to `(1 << n) - 1`. Subset `{0, 2, 3}` simply becomes binary `1101` = integer `13`, leveraging [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for single-cycle operations:

| Set Operation | Bitwise Expression | Meaning |
| --- | --- | --- |
| Empty / Full Set | `0` and `(1 << n) - 1` | All bits off / all `n` bits on |
| Test Membership | `(mask >> i) & 1` or `mask & (1 << i)` | Is element `i` in the subset? |
| Add Element `i` | `mask \| (1 << i)` | Turn bit `i` on |
| Remove Element `i` | `mask & ~(1 << i)` | Turn bit `i` off |
| Subset Size | `popcount(mask)` | Count set bits |
| Enumerate Subsets of `mask` | `for (sub = mask; sub > 0; sub = (sub - 1) & mask)` | Visit all non-empty subsets in $O(3^n)$ total |

## Why n <= 20 Signals Bitmask DP Immediately

| Nodes `n` | Factorial `(n - 1)!` | Bitmask DP `n² · 2ⁿ` | Practical Runtime |
| --- | --- | --- | --- |
| `10` | `362,880` | `102,400` | Both fast; Bitmask already 3× smaller |
| `14` | `6.2 × 10⁹` (TLE) | `3.2 × 10⁶` | Bitmask finishes in ~10ms |
| `16` | `1.3 × 10¹²` (hours) | `1.6 × 10⁷` | Bitmask finishes in tens of ms |
| `20` | `1.2 × 10¹⁷` (impossible) | `4.2 × 10⁸` (Assignment `n·2ⁿ ≈ 2×10⁷`) | Exact upper bound for single-core Bitmask DP |

## Step-by-Step 4-City TSP Bitmask Trace

Using symmetric distances `0-1: 10`, `0-2: 15`, `0-3: 20`, `1-2: 35`, `1-3: 25`, `2-3: 30`, let `dp[mask][u]` be the shortest path starting at `0`, having visited `mask`, and ending at `u`. Because setting a new bit strictly increases `mask`, simply iterating `mask = 1 .. (1 << n) - 1` automatically respects topological order!

![Merging distinct permutation prefixes sharing the same visited mask and endpoint u into one optimal state dp(mask)(u)](../../../../assets/whiteboard/bitmaskDp-tsp-merge-en.jpg)

| `mask` (binary) | Visited Set | Best `dp[mask][u]` | Outgoing Forward Push |
| --- | --- | --- | --- |
| `0001` (`1`) | `{0}` | `u=0: 0` | Seed `dp[0011][1]=10`, `dp[0101][2]=15`, `dp[1001][3]=20` |
| `0011` (`3`) | `{0, 1}` | `u=1: 10` | Update `dp[0111][2]=45`, `dp[1011][3]=35` |
| `0101` (`5`) | `{0, 2}` | `u=2: 15` | Update `dp[0111][1]=50`, `dp[1101][3]=45` |
| `1001` (`9`) | `{0, 3}` | `u=3: 20` | Update `dp[1011][1]=45`, `dp[1101][2]=50` |
| `1011` (`11`) | `{0, 1, 3}` | `u=1: 45`, `u=3: 35` | `u=3 -> 2` sets `dp[1111][2] = 65` |
| `1101` (`13`) | `{0, 2, 3}` | `u=2: 50`, `u=3: 45` | `u=3 -> 1` sets `dp[1111][1] = 70` |
| `1111` (`15`) | All 4 | `u=1: 70`, `u=2: 65`, `u=3: 75` | Add return to `0`: `min(70+10, 65+15, 75+20) = 80` |

## Real-World Engineering Scenarios Powered by Bitmask DP

**Last-mile delivery batch routing** runs exact TSP Bitmask DP on small waves of 6–14 stops per courier in milliseconds to produce optimal stop sequences.

**SQL query optimizers (PostgreSQL / System R)** represent joined table subsets as bitmasks and split them via submask enumeration to find minimal-cardinality join plans—generalizing [Matrix Chain Multiplication](https://algo.codefather.cn/en/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to arbitrary table orderings.

**Optimal worker/machine assignment & matchmaking** pairs `n` tasks or roles to `n` candidates in $O(n \cdot 2^n)$ using 1D `popcount` compression.

**Exact minimum skill/ad-bundle set cover (LC 1125)** merges candidate capability bitmasks via bitwise OR to assemble the smallest team covering every required skill.

## Bitmask DP vs. Backtracking and Dijkstra

When asked to **enumerate all** permutations or subsets, use [Permutations](https://algo.codefather.cn/en/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [Subsets](https://algo.codefather.cn/en/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) backtracking. When only the **optimal cost** is needed and $n \le 20$, Bitmask DP merges equivalent prefixes to crush $O(n!)$ into $O(n^2 \cdot 2^n)$. Unlike single-destination [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), requiring visits to an entire target subset demands augmenting the state to `(mask, u)`.

## Build Classic 2D TSP, Then Optimize Task Assignment to 1D With Popcount

### 1. Classic Traveling Salesman Problem (TSP, O(n² · 2ⁿ))

Always wrap bitwise expressions in parentheses—`(mask & (1 << v)) !== 0`—because `&` has lower precedence than `===` in JS, Java, C++, and Python!

#### 💻 Classic 2D Bitmask DP: Traveling Salesman Problem (TSP, O(n² · 2ⁿ))

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def tsp_min_tour(dist: List[List[int]]) -> int:
    n = len(dist)
    if n <= 1:
        return 0
    full_mask = (1 << n) - 1
    inf = 10**15
    dp = [[inf] * n for _ in range(1 << n)]
    dp[1][0] = 0

    for mask in range(1, full_mask + 1):
        if (mask & 1) == 0:
            continue
        for u in range(n):
            cur = dp[mask][u]
            if cur == inf:
                continue
            for v in range(1, n):
                if (mask & (1 << v)) != 0:
                    continue
                nxt = mask | (1 << v)
                cand = cur + dist[u][v]
                if cand < dp[nxt][v]:
                    dp[nxt][v] = cand

    return min(dp[full_mask][u] + dist[u][0] for u in range(1, n))


if __name__ == "__main__":
    assert tsp_min_tour([[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]) == 80
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 状态压缩 DP：旅行商问题（TSP），从 0 号城市出发走遍所有城市再回到 0 的最短回路
function tspMinTour(dist) {
  const n = dist.length;
  if (n <= 1) return 0;

  const fullMask = (1 << n) - 1;
  const INF = Number.POSITIVE_INFINITY;
  // dp[mask][u]：访问过集合 mask 且当前停在 u 时的最短路程
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(INF));
  dp[1][0] = 0; // 初始 mask = 0001（仅访问起点 0），停在 0，路程 0

  for (let mask = 1; mask <= fullMask; mask++) {
    // 起点 0 必须在集合内
    if ((mask & 1) === 0) continue;
    for (let u = 0; u < n; u++) {
      const curCost = dp[mask][u];
      if (curCost === INF) continue; // 不可达状态直接剪枝跳过
      // 刷表：尝试前往尚未访问的城市 v
      for (let v = 1; v < n; v++) {
        if ((mask & (1 << v)) !== 0) continue;
        const nextMask = mask | (1 << v);
        const cand = curCost + dist[u][v];
        if (cand < dp[nextMask][v]) {
          dp[nextMask][v] = cand;
        }
      }
    }
  }

  // 所有城市全走完后，结算从停靠点 u 返回起点 0 的回程距离
  let best = INF;
  for (let u = 1; u < n; u++) {
    best = Math.min(best, dp[fullMask][u] + dist[u][0]);
  }
  return best;
}

// 运行演示与自测校验
const cityDist = [
  [0, 10, 15, 20],
  [10, 0, 35, 25],
  [15, 35, 0, 30],
  [20, 25, 30, 0],
];
const asymDist = [
  [0, 2, 9, 10],
  [1, 0, 6, 4],
  [15, 7, 0, 8],
  [6, 3, 12, 0],
];
console.log("4 城对称 TSP 最短回路:", tspMinTour(cityDist));
console.log("4 城非对称 TSP 最短回路:", tspMinTour(asymDist));

const ok = tspMinTour(cityDist) === 80 && tspMinTour(asymDist) === 21 && tspMinTour([[0]]) === 0;
console.log(ok ? "✅ 旅行商（TSP）二维状压 DP 全部自测通过" : "❌ 自测失败，请检查位掩码括号与回程结算");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function tspMinTour(dist: number[][]): number {
  const n = dist.length;
  if (n <= 1) return 0;

  const fullMask = (1 << n) - 1;
  const INF = Number.POSITIVE_INFINITY;
  const dp: number[][] = Array.from({ length: 1 << n }, () => new Array(n).fill(INF));
  dp[1][0] = 0;

  for (let mask = 1; mask <= fullMask; mask++) {
    if ((mask & 1) === 0) continue;
    for (let u = 0; u < n; u++) {
      const curCost = dp[mask][u];
      if (curCost === INF) continue;
      for (let v = 1; v < n; v++) {
        if ((mask & (1 << v)) !== 0) continue;
        const nextMask = mask | (1 << v);
        const cand = curCost + dist[u][v];
        if (cand < dp[nextMask][v]) dp[nextMask][v] = cand;
      }
    }
  }

  let best = INF;
  for (let u = 1; u < n; u++) {
    best = Math.min(best, dp[fullMask][u] + dist[u][0]);
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class TspBitmaskDP {
    public static int tspMinTour(int[][] dist) {
        int n = dist.length;
        if (n <= 1) return 0;
        int fullMask = (1 << n) - 1;
        int INF = Integer.MAX_VALUE / 4;
        int[][] dp = new int[1 << n][n];
        for (int[] row : dp) Arrays.fill(row, INF);
        dp[1][0] = 0;

        for (int mask = 1; mask <= fullMask; mask++) {
            if ((mask & 1) == 0) continue;
            for (int u = 0; u < n; u++) {
                if (dp[mask][u] >= INF) continue;
                for (int v = 1; v < n; v++) {
                    if ((mask & (1 << v)) != 0) continue;
                    int nextMask = mask | (1 << v);
                    dp[nextMask][v] = Math.min(dp[nextMask][v], dp[mask][u] + dist[u][v]);
                }
            }
        }
        int best = INF;
        for (int u = 1; u < n; u++) {
            best = Math.min(best, dp[fullMask][u] + dist[u][0]);
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <limits>
#include <vector>

int tspMinTour(const std::vector<std::vector<int>>& dist) {
    int n = static_cast<int>(dist.size());
    if (n <= 1) return 0;
    int fullMask = (1 << n) - 1;
    const int INF = std::numeric_limits<int>::max() / 4;
    std::vector<std::vector<int>> dp(1 << n, std::vector<int>(n, INF));
    dp[1][0] = 0;

    for (int mask = 1; mask <= fullMask; ++mask) {
        if ((mask & 1) == 0) continue;
        for (int u = 0; u < n; ++u) {
            if (dp[mask][u] >= INF) continue;
            for (int v = 1; v < n; ++v) {
                if ((mask & (1 << v)) != 0) continue;
                int nextMask = mask | (1 << v);
                dp[nextMask][v] = std::min(dp[nextMask][v], dp[mask][u] + dist[u][v]);
            }
        }
    }
    int best = INF;
    for (int u = 1; u < n; ++u) {
        best = std::min(best, dp[fullMask][u] + dist[u][0]);
    }
    return best;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

func tspMinTour(dist [][]int) int {
	n := len(dist)
	if n <= 1 {
		return 0
	}
	fullMask := (1 << n) - 1
	const inf = math.MaxInt32 / 4
	dp := make([][]int, 1<<n)
	for m := range dp {
		dp[m] = make([]int, n)
		for u := range dp[m] {
			dp[m][u] = inf
		}
	}
	dp[1][0] = 0

	for mask := 1; mask <= fullMask; mask++ {
		if (mask & 1) == 0 {
			continue
		}
		for u := 0; u < n; u++ {
			if dp[mask][u] >= inf {
				continue
			}
			for v := 1; v < n; v++ {
				if (mask & (1 << v)) != 0 {
					continue
				}
				nextMask := mask | (1 << v)
				if cand := dp[mask][u] + dist[u][v]; cand < dp[nextMask][v] {
					dp[nextMask][v] = cand
				}
			}
		}
	}
	best := inf
	for u := 1; u < n; u++ {
		if cand := dp[fullMask][u] + dist[u][0]; cand < best {
			best = cand
		}
	}
	return best
}
```

</details>


### 2. 1D Popcount Subset DP for Optimal Task Assignment (O(n · 2ⁿ))

Because `worker = popcount(mask)` uniquely determines how many workers have already been assigned tasks in `mask`, the first dimension of `dp[worker][mask]` is completely redundant! Dropping it shrinks both time and space by a full factor of `n`.

![Deriving the next unassigned worker directly from popcount(mask) to collapse 2D Bitmask DP into 1D](../../../../assets/whiteboard/bitmaskDp-popcount-1d-en.jpg)

#### 💻 1D Popcount Subset DP: Optimal Task Assignment (O(n · 2ⁿ))

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def min_assignment_cost(cost: List[List[int]]) -> int:
    n = len(cost)
    total = 1 << n
    inf = 10**15
    dp = [inf] * total
    dp[0] = 0

    for mask in range(total):
        cur = dp[mask]
        if cur == inf:
            continue
        worker = mask.bit_count()
        if worker == n:
            continue
        for task in range(n):
            if (mask & (1 << task)) != 0:
                continue
            nxt = mask | (1 << task)
            cand = cur + cost[worker][task]
            if cand < dp[nxt]:
                dp[nxt] = cand
    return dp[total - 1]


if __name__ == "__main__":
    assert min_assignment_cost([[9, 2, 7, 8], [6, 4, 3, 7], [5, 8, 1, 8], [7, 6, 9, 4]]) == 13
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 进阶子集状压 DP：n 位工程师一对一指派 n 项任务，总耗时最小
// 妙招：popcount(mask) 自动给出下一个待分配工程师编号，直接省掉第一维！
function countBits(x) {
  let cnt = 0;
  while (x > 0) {
    x &= x - 1; // Brian Kernighan 技巧：每次消去最低位的 1
    cnt++;
  }
  return cnt;
}

function minAssignmentCost(cost) {
  const n = cost.length;
  const totalStates = 1 << n;
  const INF = Number.POSITIVE_INFINITY;
  const dp = new Array(totalStates).fill(INF);
  dp[0] = 0;

  for (let mask = 0; mask < totalStates; mask++) {
    if (dp[mask] === INF) continue;
    const worker = countBits(mask); // 已分配任务数 === 下一位工程师下标
    if (worker === n) continue;

    for (let task = 0; task < n; task++) {
      if ((mask & (1 << task)) !== 0) continue; // 该任务已被前面工程师领走
      const nextMask = mask | (1 << task);
      const cand = dp[mask] + cost[worker][task];
      if (cand < dp[nextMask]) {
        dp[nextMask] = cand;
      }
    }
  }
  return dp[totalStates - 1];
}

// 运行演示与自测校验
const costMatrix = [
  [9, 2, 7, 8],
  [6, 4, 3, 7],
  [5, 8, 1, 8],
  [7, 6, 9, 4],
];
const smallCost = [
  [3, 8],
  [2, 4],
];
console.log("4 工程师 x 4 任务最小总耗时:", minAssignmentCost(costMatrix));
console.log("2 工程师 x 2 任务最小总耗时:", minAssignmentCost(smallCost));

const ok =
  minAssignmentCost(costMatrix) === 13 &&
  minAssignmentCost(smallCost) === 7 &&
  minAssignmentCost([[5]]) === 5;
console.log(ok ? "✅ 一维 popcount 任务指派状压 DP 全部自测通过" : "❌ 自测失败，请检查 popcount 与位掩码转移");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function countBits(x: number): number {
  let cnt = 0;
  while (x > 0) {
    x &= x - 1;
    cnt++;
  }
  return cnt;
}

export function minAssignmentCost(cost: number[][]): number {
  const n = cost.length;
  const totalStates = 1 << n;
  const INF = Number.POSITIVE_INFINITY;
  const dp = new Array<number>(totalStates).fill(INF);
  dp[0] = 0;

  for (let mask = 0; mask < totalStates; mask++) {
    if (dp[mask] === INF) continue;
    const worker = countBits(mask);
    if (worker === n) continue;
    for (let task = 0; task < n; task++) {
      if ((mask & (1 << task)) !== 0) continue;
      const nextMask = mask | (1 << task);
      const cand = dp[mask] + cost[worker][task];
      if (cand < dp[nextMask]) dp[nextMask] = cand;
    }
  }
  return dp[totalStates - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class TaskAssignmentBitmaskDP {
    public static int minAssignmentCost(int[][] cost) {
        int n = cost.length;
        int total = 1 << n;
        int INF = Integer.MAX_VALUE / 4;
        int[] dp = new int[total];
        Arrays.fill(dp, INF);
        dp[0] = 0;

        for (int mask = 0; mask < total; mask++) {
            if (dp[mask] >= INF) continue;
            int worker = Integer.bitCount(mask);
            if (worker == n) continue;
            for (int task = 0; task < n; task++) {
                if ((mask & (1 << task)) != 0) continue;
                int nextMask = mask | (1 << task);
                dp[nextMask] = Math.min(dp[nextMask], dp[mask] + cost[worker][task]);
            }
        }
        return dp[total - 1];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <limits>
#include <vector>

int minAssignmentCost(const std::vector<std::vector<int>>& cost) {
    int n = static_cast<int>(cost.size());
    int total = 1 << n;
    const int INF = std::numeric_limits<int>::max() / 4;
    std::vector<int> dp(total, INF);
    dp[0] = 0;

    for (int mask = 0; mask < total; ++mask) {
        if (dp[mask] >= INF) continue;
        int worker = __builtin_popcount(mask);
        if (worker == n) continue;
        for (int task = 0; task < n; ++task) {
            if ((mask & (1 << task)) != 0) continue;
            int nextMask = mask | (1 << task);
            dp[nextMask] = std::min(dp[nextMask], dp[mask] + cost[worker][task]);
        }
    }
    return dp[total - 1];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"math"
	"math/bits"
)

func minAssignmentCost(cost [][]int) int {
	n := len(cost)
	total := 1 << n
	const inf = math.MaxInt32 / 4
	dp := make([]int, total)
	for i := range dp {
		dp[i] = inf
	}
	dp[0] = 0

	for mask := 0; mask < total; mask++ {
		if dp[mask] >= inf {
			continue
		}
		worker := bits.OnesCount(uint(mask))
		if worker == n {
			continue
		}
		for task := 0; task < n; task++ {
			if (mask & (1 << task)) != 0 {
				continue
			}
			nextMask := mask | (1 << task)
			if cand := dp[mask] + cost[worker][task]; cand < dp[nextMask] {
				dp[nextMask] = cand
			}
		}
	}
	return dp[total-1]
}
```

</details>


## Variants and What to Learn Next

Three advanced variants complete the toolkit: **submask enumeration** (`for (sub = mask; sub > 0; sub = (sub - 1) & mask)`) taking $O(3^n)$ total by the binomial theorem (Partition to K Equal Sum Subsets, LC 698); **Bitmask + BFS** on state `(mask, u)` when revisiting nodes is permitted (LC 847); and **broken-profile tiling DP** on narrow grids.

Next steps:
1. Reinforce bitwise fluency with [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Single Number](https://algo.codefather.cn/en/problems/136-single-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Compare backtracking against bitmask compression via [Subsets](https://algo.codefather.cn/en/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Permutations](https://algo.codefather.cn/en/problems/46-permutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#847 Shortest Path Visiting All Nodes](https://leetcode.com/problems/shortest-path-visiting-all-nodes/) (Hard)
- [#698 Partition to K Equal Sum Subsets](https://leetcode.com/problems/partition-to-k-equal-sum-subsets/) (Medium)
- [#943 Find the Shortest Superstring](https://leetcode.com/problems/find-the-shortest-superstring/) (Hard)
- [#1125 Smallest Sufficient Team](https://leetcode.com/problems/smallest-sufficient-team/) (Hard)
- [#1986 Minimum Number of Work Sessions to Finish the Tasks](https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/) (Medium)

## Frequently Asked Questions

**Q: Since Bitmask DP is exponential, how large can n be before timing out?**

As a rule of thumb under a 1-second budget: O(n² · 2ⁿ) TSP handles up to n ≈ 16–18, O(n · 2ⁿ) subset DP handles n ≈ 20–22, and O(3ⁿ) submask DP handles n ≈ 14–16.

**Q: Why is forward 'push' DP often cleaner than backward 'pull' DP in Bitmask DP?**

Push DP lets you skip unreachable states immediately via `if (dp[mask] == INF) continue`, and handles bitwise-OR transitions (like Set Cover) naturally without hunting backward for valid predecessors.

**Q: How does the submask iteration trick `sub = (sub - 1) & mask` actually work?**

Subtracting 1 flips the lowest set bit of sub to 0 and all lower bits to 1; masking with `& mask` clears any bits not present in mask, jumping directly to the next strictly smaller valid submask in descending order.

**Q: If revisiting nodes and edges is allowed (like LC 847), how do I adapt Bitmask DP?**

Revisits allow cycles within the same mask. Either precompute all-pairs shortest paths via Floyd-Warshall to reduce back to standard TSP Bitmask DP, or run BFS over augmented states (mask, u) on unweighted graphs.

**Q: Bitwise shifts in JavaScript operate on signed 32-bit integers—what should I watch out for?**

JS bitwise ops safely handle positive masks up to n = 30 (1 << 31 turns negative). Because 2ⁿ RAM limits Bitmask DP to roughly n <= 22 anyway, standard 32-bit masks stay well within bounds, and TypedArrays like Int32Array keep memory tight and fast.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

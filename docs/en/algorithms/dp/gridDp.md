# Grid Path DP (网格路径 DP)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Grid Path DP treats each coordinate (r, c) on a 2D board or matrix as a dynamic programming state, using restricted one-way movement (typically right or down) to compute total paths, minimum cost, or maximum reward cell by cell.

Because every cell depends exclusively on its already-solved top and left neighbors, filling the table row by row guarantees O(mn) time, and collapsing the table into a single 1D rolling row drops extra memory to O(n).

This exact formulation powers content-aware image resizing (seam carving), dynamic time warping (DTW) for speech alignment, warehouse routing cost estimation, and classic coding interview problems.

When bridging from 1D to 2D DP, hold onto one core intuition: restricted forward movement forms a directed acyclic graph (DAG) with zero cycles. Once you list every valid predecessor entering cell (r, c), the recurrence writes itself.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(mn)` | `O(n)` | `O(mn)` |

![Grid Path DP Whiteboard Diagram](../../../../assets/whiteboard/gridDp-en.jpg)

## Understanding Grid Path DP Through One-Way City Blocks

Imagine testing a coffee-delivery routing tool over an `m × n` city grid. A courier starts at the top-left shop `(0, 0)` and must deliver to the bottom-right office `(m - 1, n - 1)`.

To avoid detours, the courier may only move **one step right** or **one step down**. Each intersection has a traffic-light wait time, and you want either the total number of distinct routes or the minimum total wait time from start to finish.

A brute-force DFS explodes exponentially: even a `20 × 20` grid contains over `35 billion` unique paths. Yet standing at any cell `(r, c)` and looking backward makes the structure crystal clear. Because movement only goes right or down, you can only enter `(r, c)` from two predecessors: the cell directly above `(r - 1, c)` or the cell directly to the left `(r, c - 1)`.

**To count unique paths, add top and left counts; to minimize total cost, take the smaller of top and left and add the current cell weight.**

$$\text{paths}[r][c] = \text{paths}[r - 1][c] + \text{paths}[r][c - 1]$$

$$\text{cost}[r][c] = \text{grid}[r][c] + \min(\text{cost}[r - 1][c], \; \text{cost}[r][c - 1])$$

That is all Grid Path DP is at heart—stretching the 1D recurrence of [Fibonacci & DP Intro](https://algo.codefather.cn/en/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) onto a clean 2D coordinate plane.

## Step-by-Step Trace on a 3×3 Weighted Grid

Let's dry-run minimum path sum on a `3 × 3` grid whose rows are `[1, 3, 1]`, `[1, 5, 1]`, and `[4, 2, 1]`.

First initialize the two borders: row `0` has no top neighbors (only cumulative sums from the left), and column `0` has no left neighbors (only cumulative sums from above). Then fill the interior row by row from left to right.

| Cell | Cell Cost | Top `dp[r-1][c]` | Left `dp[r][c-1]` | Recurrence Step | Value |
| --- | --- | --- | --- | --- | --- |
| `(0, 0)` | `1` | — | — | Start cell | `1` |
| `(0, 1)` | `3` | — | `1` | `1 + 3` | `4` |
| `(0, 2)` | `1` | — | `4` | `4 + 1` | `5` |
| `(1, 0)` | `1` | `1` | — | `1 + 1` | `2` |
| `(1, 1)` | `5` | `4` | `2` | `min(4, 2) + 5` | `7` |
| `(1, 2)` | `1` | `5` | `7` | `min(5, 7) + 1` | `6` |
| `(2, 0)` | `4` | `2` | — | `2 + 4` | `6` |
| `(2, 1)` | `2` | `7` | `6` | `min(7, 6) + 2` | `8` |
| `(2, 2)` | `1` | `6` | `8` | `min(6, 8) + 1` | `7` |

The bottom-right cell settles at `dp[2][2] = 7`, corresponding to `(0,0) → (0,1) → (0,2) → (1,2) → (2,2)`.

## Collapsing the 2D Table Into a 1D Rolling Row

Notice that computing row `2` only reads row `1`—row `0` is never touched again. Instead of allocating an `m × n` matrix, allocate a single 1D array `dp` of length `n` and overwrite it left to right on each row.

![Collapsing a 2D DP table into a 1D rolling row where dp(c) holds top-row value and dp(c-1) holds current-row left value](../../../../assets/whiteboard/gridDp-rolling-row-en.jpg)

Timing makes this magic work cleanly: right before updating `dp[c]`, its current value is still the **top neighbor from the previous row**, while `dp[c - 1]` was just updated to the **left neighbor from the current row**:

$$\text{dp}[c] = \text{grid}[r][c] + \min(\text{dp}[c], \; \text{dp}[c - 1])$$

| Formulation | Time Complexity | Extra Space | Path Recovery | Best Fit |
| --- | --- | --- | --- | --- |
| Brute-Force Recursion | $O(2^{m+n})$ | $O(m + n)$ | Yes | Intuition only |
| Full 2D DP Table | $O(mn)$ | $O(mn)$ | Direct parent trace | When returning actual path coordinates |
| 1D Rolling Array | $O(mn)$ | $O(\min(m, n))$ | Needs extra parent bits | Production minimum-memory scalar answers |

Keeping a single contiguous row in RAM also maximizes CPU cache-line hits just like sequential scans in an [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Real-World Engineering Scenarios Powered by Grid DP

**Content-aware image resizing (Seam Carving)** assigns each pixel a visual energy score (high on faces/edges, low on empty skies) and runs Grid DP from top to bottom to carve out minimum-energy connected seams, shrinking photos without squishing key subjects.

**Dynamic Time Warping (DTW) in speech and telemetry** aligns two time series spoken or sampled at different speeds by building a pairwise frame-distance grid and running Grid DP from `(0, 0)` to `(m - 1, n - 1)` to find the minimum warp distortion.

**One-way warehouse AGV routing** models deadlock-free unidirectional aisle grids with blocked bays and congestion penalties, estimating optimal lane costs in strict linear grid time without heap overhead.

**Sequence alignment & two-string matching**—classic algorithms like [Longest Common Subsequence](https://algo.codefather.cn/en/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Edit Distance](https://algo.codefather.cn/en/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—are themselves 2D grid path problems allowing right, down, and diagonal moves.

## Grid DP vs. BFS vs. Dijkstra

Seeing a 2D matrix in an interview raises one immediate question: should you use Grid DP, [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), or [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)?

![Cycle-free 2-direction DAG grid suited to Grid DP vs. 4-direction cyclic grid requiring BFS or Dijkstra](../../../../assets/whiteboard/gridDp-vs-bfs-en.jpg)

Check whether movement can form a cycle. Strictly forward directions (right/down only) turn the grid into a cycle-free [DAG](https://algo.codefather.cn/en/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) where Grid DP solves every cell in plain nested loops at $O(mn)$. The moment **4-directional movement (up/down/left/right)** is allowed, circular dependencies break fixed table ordering—switch to BFS for unweighted shortest paths or Dijkstra for non-negative weighted grids. Review [BFS vs. DFS](https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) if you want a quick refresher on grid graph traversals.

## Build the 2D Table With Path Recovery, Then Optimize to 1D Rolling

### 1. Full 2D Minimum Path Sum With Coordinate Reconstruction

Keeping the 2D table lets you backtrack from `(m - 1, n - 1)` to `(0, 0)` by stepping toward whichever neighbor (`top` or `left`) produced the smaller cumulative sum.

#### 💻 2D Table Minimum Path Sum With Path Recovery (O(mn))

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Tuple


def min_path_sum_with_trace(grid: List[List[int]]) -> Tuple[int, List[Tuple[int, int]]]:
    m, n = len(grid), len(grid[0])
    dp = [[0] * n for _ in range(m)]

    dp[0][0] = grid[0][0]
    for c in range(1, n):
        dp[0][c] = dp[0][c - 1] + grid[0][c]
    for r in range(1, m):
        dp[r][0] = dp[r - 1][0] + grid[r][0]

    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])

    path: List[Tuple[int, int]] = []
    r, c = m - 1, n - 1
    while r > 0 or c > 0:
        path.append((r, c))
        if r == 0:
            c -= 1
        elif c == 0:
            r -= 1
        elif dp[r - 1][c] <= dp[r][c - 1]:
            r -= 1
        else:
            c -= 1
    path.append((0, 0))
    path.reverse()
    return dp[m - 1][n - 1], path


if __name__ == "__main__":
    cost, route = min_path_sum_with_trace([[1, 3, 1], [1, 5, 1], [4, 2, 1]])
    assert cost == 7 and len(route) == 5
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 二维完整表：求最小路径和，并从右下角回溯还原最优路径坐标
function minPathSumWithTrace(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const dp = Array.from({ length: m }, () => new Array(n).fill(0));

  dp[0][0] = grid[0][0];
  for (let c = 1; c < n; c++) dp[0][c] = dp[0][c - 1] + grid[0][c];
  for (let r = 1; r < m; r++) dp[r][0] = dp[r - 1][0] + grid[r][0];

  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[r][c] = grid[r][c] + Math.min(dp[r - 1][c], dp[r][c - 1]);
    }
  }

  // 从终点 (m - 1, n - 1) 逆向回溯到起点 (0, 0)
  const path = [];
  let r = m - 1;
  let c = n - 1;
  while (r > 0 || c > 0) {
    path.push([r, c]);
    if (r === 0) {
      c--;
    } else if (c === 0) {
      r--;
    } else if (dp[r - 1][c] <= dp[r][c - 1]) {
      r--;
    } else {
      c--;
    }
  }
  path.push([0, 0]);
  path.reverse();

  return { minCost: dp[m - 1][n - 1], path };
}

// 运行演示与自测校验
const sample = [
  [1, 3, 1],
  [1, 5, 1],
  [4, 2, 1],
];
const res = minPathSumWithTrace(sample);
console.log("最小路径和:", res.minCost, "最优路径:", JSON.stringify(res.path));

const singleCell = minPathSumWithTrace([[9]]);
const flatRow = minPathSumWithTrace([[2, 4, 6]]);
const ok =
  res.minCost === 7 &&
  res.path.length === 5 &&
  singleCell.minCost === 9 &&
  flatRow.minCost === 12;
console.log(ok ? "✅ 二维网格 DP 与路径还原自测全部通过" : "❌ 自测失败，请检查边界初始化");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface GridPathResult {
  minCost: number;
  path: Array<[number, number]>;
}

export function minPathSumWithTrace(grid: number[][]): GridPathResult {
  const m = grid.length;
  const n = grid[0].length;
  const dp: number[][] = Array.from({ length: m }, () => new Array(n).fill(0));

  dp[0][0] = grid[0][0];
  for (let c = 1; c < n; c++) dp[0][c] = dp[0][c - 1] + grid[0][c];
  for (let r = 1; r < m; r++) dp[r][0] = dp[r - 1][0] + grid[r][0];

  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[r][c] = grid[r][c] + Math.min(dp[r - 1][c], dp[r][c - 1]);
    }
  }

  const path: Array<[number, number]> = [];
  let r = m - 1;
  let c = n - 1;
  while (r > 0 || c > 0) {
    path.push([r, c]);
    if (r === 0) c--;
    else if (c === 0) r--;
    else if (dp[r - 1][c] <= dp[r][c - 1]) r--;
    else c--;
  }
  path.push([0, 0]);
  path.reverse();

  return { minCost: dp[m - 1][n - 1], path };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class GridMinPath2D {
    public static int minPathSum(int[][] grid, List<int[]> pathOut) {
        int m = grid.length, n = grid[0].length;
        int[][] dp = new int[m][n];

        dp[0][0] = grid[0][0];
        for (int c = 1; c < n; c++) dp[0][c] = dp[0][c - 1] + grid[0][c];
        for (int r = 1; r < m; r++) dp[r][0] = dp[r - 1][0] + grid[r][0];

        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) {
                dp[r][c] = grid[r][c] + Math.min(dp[r - 1][c], dp[r][c - 1]);
            }
        }

        int r = m - 1, c = n - 1;
        while (r > 0 || c > 0) {
            pathOut.add(new int[]{r, c});
            if (r == 0) c--;
            else if (c == 0) r--;
            else if (dp[r - 1][c] <= dp[r][c - 1]) r--;
            else c--;
        }
        pathOut.add(new int[]{0, 0});
        Collections.reverse(pathOut);
        return dp[m - 1][n - 1];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>
#include <vector>

std::pair<int, std::vector<std::pair<int, int>>> minPathSumWithTrace(
    const std::vector<std::vector<int>>& grid) {
    int m = static_cast<int>(grid.size());
    int n = static_cast<int>(grid[0].size());
    std::vector<std::vector<int>> dp(m, std::vector<int>(n, 0));

    dp[0][0] = grid[0][0];
    for (int c = 1; c < n; ++c) dp[0][c] = dp[0][c - 1] + grid[0][c];
    for (int r = 1; r < m; ++r) dp[r][0] = dp[r - 1][0] + grid[r][0];

    for (int r = 1; r < m; ++r) {
        for (int c = 1; c < n; ++c) {
            dp[r][c] = grid[r][c] + std::min(dp[r - 1][c], dp[r][c - 1]);
        }
    }

    std::vector<std::pair<int, int>> path;
    int r = m - 1, c = n - 1;
    while (r > 0 || c > 0) {
        path.emplace_back(r, c);
        if (r == 0) --c;
        else if (c == 0) --r;
        else if (dp[r - 1][c] <= dp[r][c - 1]) --r;
        else --c;
    }
    path.emplace_back(0, 0);
    std::reverse(path.begin(), path.end());
    return {dp[m - 1][n - 1], path};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func minPathSumWithTrace(grid [][]int) (int, [][2]int) {
	m, n := len(grid), len(grid[0])
	dp := make([][]int, m)
	for r := range dp {
		dp[r] = make([]int, n)
	}

	dp[0][0] = grid[0][0]
	for c := 1; c < n; c++ {
		dp[0][c] = dp[0][c-1] + grid[0][c]
	}
	for r := 1; r < m; r++ {
		dp[r][0] = dp[r-1][0] + grid[r][0]
	}

	for r := 1; r < m; r++ {
		for c := 1; c < n; c++ {
			best := dp[r-1][c]
			if dp[r][c-1] < best {
				best = dp[r][c-1]
			}
			dp[r][c] = grid[r][c] + best
		}
	}

	path := make([][2]int, 0, m+n-1)
	r, c := m-1, n-1
	for r > 0 || c > 0 {
		path = append(path, [2]int{r, c})
		if r == 0 {
			c--
		} else if c == 0 {
			r--
		} else if dp[r-1][c] <= dp[r][c-1] {
			r--
		} else {
			c--
		}
	}
	path = append(path, [2]int{0, 0})
	for i, j := 0, len(path)-1; i < j; i, j = i+1, j-1 {
		path[i], path[j] = path[j], path[i]
	}
	return dp[m-1][n-1], path
}
```

</details>


### 2. O(n) Rolling Row With Obstacles (Unique Paths II)

When compressing an obstacle grid into a 1D rolling array, never skip an obstacle cell—explicitly reset `dp[c] = 0`! Leaving it untouched would silently carry over the path count from the row above as if the robot walked straight through a wall.

#### 💻 1D Rolling Array: Unique Paths With Obstacles & Min Cost (O(n) Space)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def unique_paths_with_obstacles(obstacle_grid: List[List[int]]) -> int:
    m, n = len(obstacle_grid), len(obstacle_grid[0])
    if obstacle_grid[0][0] == 1 or obstacle_grid[m - 1][n - 1] == 1:
        return 0

    dp = [0] * n
    dp[0] = 1
    for r in range(m):
        for c in range(n):
            if obstacle_grid[r][c] == 1:
                dp[c] = 0
            elif c > 0:
                dp[c] += dp[c - 1]
    return dp[n - 1]


def min_path_sum_rolling(grid: List[List[int]]) -> int:
    m, n = len(grid), len(grid[0])
    dp = [float("inf")] * n
    dp[0] = 0
    for r in range(m):
        dp[0] += grid[r][0]
        for c in range(1, n):
            dp[c] = grid[r][c] + min(dp[c], dp[c - 1])
    return int(dp[n - 1])


if __name__ == "__main__":
    assert unique_paths_with_obstacles([[0, 0, 0], [0, 1, 0], [0, 0, 0]]) == 2
    assert min_path_sum_rolling([[1, 2, 3], [4, 5, 6]]) == 12
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 一维滚动数组解决带障碍物的不同路径数（LC 63，空间复杂度 O(n)）
function uniquePathsWithObstacles(obstacleGrid) {
  const m = obstacleGrid.length;
  const n = obstacleGrid[0].length;
  if (obstacleGrid[0][0] === 1 || obstacleGrid[m - 1][n - 1] === 1) return 0;

  const dp = new Array(n).fill(0);
  dp[0] = 1; // 起点落座

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (obstacleGrid[r][c] === 1) {
        dp[c] = 0; // 关键：遇到障碍物必须显式清零，不能跳过！
      } else if (c > 0) {
        dp[c] += dp[c - 1]; // 旧 dp[c] 是上方路径数，新 dp[c - 1] 是左侧路径数
      }
    }
  }
  return dp[n - 1];
}

// 同样用 O(n) 一维滚动数组求最小路径和（LC 64）
function minPathSumRolling(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;

  for (let r = 0; r < m; r++) {
    dp[0] += grid[r][0];
    for (let c = 1; c < n; c++) {
      dp[c] = grid[r][c] + Math.min(dp[c], dp[c - 1]);
    }
  }
  return dp[n - 1];
}

// 运行演示与自测校验
const obs1 = [
  [0, 0, 0],
  [0, 1, 0],
  [0, 0, 0],
];
const obsBlockedCol = [
  [0, 0],
  [1, 0],
  [0, 0],
];
const obsStartBlocked = [[1, 0]];
const costGrid = [
  [1, 2, 3],
  [4, 5, 6],
];

console.log("中心有障碍物 3x3 路径数:", uniquePathsWithObstacles(obs1));
console.log("2x3 网格最小路径和:", minPathSumRolling(costGrid));

const ok =
  uniquePathsWithObstacles(obs1) === 2 &&
  uniquePathsWithObstacles(obsBlockedCol) === 1 &&
  uniquePathsWithObstacles(obsStartBlocked) === 0 &&
  minPathSumRolling(costGrid) === 12;
console.log(ok ? "✅ 一维滚动数组与障碍物边界自测全部通过" : "❌ 自测失败，请检查障碍物清零逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function uniquePathsWithObstacles(obstacleGrid: number[][]): number {
  const m = obstacleGrid.length;
  const n = obstacleGrid[0].length;
  if (obstacleGrid[0][0] === 1 || obstacleGrid[m - 1][n - 1] === 1) return 0;

  const dp = new Array<number>(n).fill(0);
  dp[0] = 1;

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (obstacleGrid[r][c] === 1) {
        dp[c] = 0;
      } else if (c > 0) {
        dp[c] += dp[c - 1];
      }
    }
  }
  return dp[n - 1];
}

export function minPathSumRolling(grid: number[][]): number {
  const m = grid.length;
  const n = grid[0].length;
  const dp = new Array<number>(n).fill(Number.POSITIVE_INFINITY);
  dp[0] = 0;

  for (let r = 0; r < m; r++) {
    dp[0] += grid[r][0];
    for (let c = 1; c < n; c++) {
      dp[c] = grid[r][c] + Math.min(dp[c], dp[c - 1]);
    }
  }
  return dp[n - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class GridRollingDP {
    public static int uniquePathsWithObstacles(int[][] obstacleGrid) {
        int m = obstacleGrid.length, n = obstacleGrid[0].length;
        if (obstacleGrid[0][0] == 1 || obstacleGrid[m - 1][n - 1] == 1) return 0;

        int[] dp = new int[n];
        dp[0] = 1;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (obstacleGrid[r][c] == 1) {
                    dp[c] = 0;
                } else if (c > 0) {
                    dp[c] += dp[c - 1];
                }
            }
        }
        return dp[n - 1];
    }

    public static int minPathSumRolling(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        int[] dp = new int[n];
        Arrays.fill(dp, Integer.MAX_VALUE / 2);
        dp[0] = 0;
        for (int r = 0; r < m; r++) {
            dp[0] += grid[r][0];
            for (int c = 1; c < n; c++) {
                dp[c] = grid[r][c] + Math.min(dp[c], dp[c - 1]);
            }
        }
        return dp[n - 1];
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

int uniquePathsWithObstacles(const std::vector<std::vector<int>>& obstacleGrid) {
    int m = static_cast<int>(obstacleGrid.size());
    int n = static_cast<int>(obstacleGrid[0].size());
    if (obstacleGrid[0][0] == 1 || obstacleGrid[m - 1][n - 1] == 1) return 0;

    std::vector<long long> dp(n, 0);
    dp[0] = 1;
    for (int r = 0; r < m; ++r) {
        for (int c = 0; c < n; ++c) {
            if (obstacleGrid[r][c] == 1) {
                dp[c] = 0;
            } else if (c > 0) {
                dp[c] += dp[c - 1];
            }
        }
    }
    return static_cast<int>(dp[n - 1]);
}

int minPathSumRolling(const std::vector<std::vector<int>>& grid) {
    int m = static_cast<int>(grid.size());
    int n = static_cast<int>(grid[0].size());
    const int INF = std::numeric_limits<int>::max() / 2;
    std::vector<int> dp(n, INF);
    dp[0] = 0;
    for (int r = 0; r < m; ++r) {
        dp[0] += grid[r][0];
        for (int c = 1; c < n; ++c) {
            dp[c] = grid[r][c] + std::min(dp[c], dp[c - 1]);
        }
    }
    return dp[n - 1];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

func uniquePathsWithObstacles(obstacleGrid [][]int) int {
	m, n := len(obstacleGrid), len(obstacleGrid[0])
	if obstacleGrid[0][0] == 1 || obstacleGrid[m-1][n-1] == 1 {
		return 0
	}
	dp := make([]int, n)
	dp[0] = 1
	for r := 0; r < m; r++ {
		for c := 0; c < n; c++ {
			if obstacleGrid[r][c] == 1 {
				dp[c] = 0
			} else if c > 0 {
				dp[c] += dp[c-1]
			}
		}
	}
	return dp[n-1]
}

func minPathSumRolling(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	dp := make([]int, n)
	for c := range dp {
		dp[c] = math.MaxInt32 / 2
	}
	dp[0] = 0
	for r := 0; r < m; r++ {
		dp[0] += grid[r][0]
		for c := 1; c < n; c++ {
			prev := dp[c]
			if dp[c-1] < prev {
				prev = dp[c-1]
			}
			dp[c] = grid[r][c] + prev
		}
	}
	return dp[n-1]
}
```

</details>


## Variants and What to Learn Next

Watch for four classic grid twists: **obstacle grids** (reset blocked cells to `0` paths or `Infinity` cost), **triangle / diagonal grids** (update 1D arrays right-to-left like [0-1 Knapsack](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or cache the old diagonal value), **reverse-direction DP** such as Dungeon Game (LC 174) where working backward from the destination avoids conflicting forward health constraints, and **dual-robot 3D grid DP** (Cherry Pickup) synchronizing two paths by step count `k = r1 + c1 = r2 + c2`.

Continue along this progression:
1. Practice [Unique Paths](https://algo.codefather.cn/en/problems/62-unique-paths?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Minimum Path Sum](https://algo.codefather.cn/en/problems/64-minimum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) right away.
2. Carry your 2D table intuition directly into [Longest Common Subsequence](https://algo.codefather.cn/en/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Edit Distance](https://algo.codefather.cn/en/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#62 Unique Paths](https://leetcode.com/problems/unique-paths/) (Medium)
- [#63 Unique Paths II](https://leetcode.com/problems/unique-paths-ii/) (Medium)
- [#64 Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/) (Medium)
- [#120 Triangle](https://leetcode.com/problems/triangle/) (Medium)
- [#174 Dungeon Game](https://leetcode.com/problems/dungeon-game/) (Hard)

## Frequently Asked Questions

**Q: How do I quickly tell whether a grid problem needs Grid DP, BFS, or Dijkstra?**

Check two traits: cycle-free directions and edge weights. Strictly right/down moves form a DAG suited to O(mn) Grid DP; 4-directional unweighted grids call for BFS; 4-directional non-negative weighted grids call for Dijkstra.

**Q: Can Unique Paths be solved with combinatorics in O(min(m, n)) instead of Grid DP?**

Yes for obstacle-free grids: you take m + n - 2 moves choosing m - 1 down steps, giving C(m + n - 2, m - 1). Once obstacles, weights, or rules appear, Grid DP remains the general workhorse.

**Q: Why do many programmers pad the Grid DP table to size (m + 1) × (n + 1)?**

Adding a sentinel row and column (filled with 0 for path counts or Infinity for min sums, with one entry set to 0 for the start) unifies border cells into the main loop and eliminates separate initialization code.

**Q: If I compress Grid DP to a 1D rolling array, can I still reconstruct the optimal path?**

Overwriting previous rows discards history. To recover coordinates, either keep the 2D table or store just 1 direction bit per cell (0 = from top, 1 = from left), using 32x less memory than an int32 table.

**Q: Why does Dungeon Game (LC 174) require backward Grid DP instead of forward DP?**

Forward DP faces two conflicting objectives (current HP vs. lowest historical HP along the path), violating optimal substructure. Working backward defines one clean state: minimum HP needed upon entering (r, c) to survive to the finish.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

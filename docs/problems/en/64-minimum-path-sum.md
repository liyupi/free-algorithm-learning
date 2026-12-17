# #64 Minimum Path Sum (最小路径和)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/64-minimum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/64-minimum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/minimum-path-sum/](https://leetcode.com/problems/minimum-path-sum/)

Minimum Path Sum solves weighted grid traversal via dp[r][c] = min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c]. A rolling 1D array preserves the input matrix and runs in O(m * n) time and O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(n)` |

## Original Summary

Given an m by n grid of non-negative costs, find a path from top-left to bottom-right moving only right or down that minimizes the sum of visited cells. For [[2, 1, 5], [3, 2, 1], [4, 2, 1]], the path 2 -> 1 -> 2 -> 1 -> 1 achieves the minimum sum of 7.

Minimum Path Sum shares the exact grid structure of Unique Paths, replacing path counting with minimum total cost. A greedy step-by-step choice toward the cheaper immediate neighbor easily fails because a slightly costlier step today may avoid a huge bottleneck tile right behind the cheaper neighbor.

Dynamic programming guarantees the global optimum. Let $dp[r][c]$ denote the minimum sum required to reach cell $(r, c)$ from $(0, 0)$. Since you must enter $(r, c)$ from either above $(r - 1, c)$ or left $(r, c - 1)$, pick whichever incoming path costs less and add the current cell's cost: $dp[r][c] = \min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c]$.

The top row has no cells above it and accumulates purely left to right, while the leftmost column has no cells to its left and accumulates purely top to bottom.

Without mutating the caller's input matrix, we compress the 2D table down to a single 1D rolling array `dp` of length $n$. Fill `dp` with the running prefix sum of row 0 first. For each remaining row $r$, advance column 0 via `dp[0] += grid[r][0]`, then sweep $c$ from $1$ to $n - 1$ computing `dp[c] = min(dp[c], dp[c - 1]) + grid[r][c]`, where `dp[c]` still represents the cell above and `dp[c - 1]` represents the freshly computed cell to the left. After the final row, `dp[n - 1]` holds the minimum path sum.

## Fresh Dry-Run Example

Let us trace `[[2, 1, 5], [3, 2, 1], [4, 2, 1]]` with our rolling array `dp`.

Row 0 accumulates directly left to right: `dp[0] = 2`, `dp[1] = 2 + 1 = 3`, `dp[2] = 3 + 5 = 8`, giving `[2, 3, 8]`.

Moving to row 1 (`[3, 2, 1]`): column 0 becomes `2 + 3 = 5`; column 1 picks `min(3, 5) + 2 = 5`; column 2 picks `min(8, 5) + 1 = 6`, giving `[5, 5, 6]`.

Moving to row 2 (`[4, 2, 1]`): column 0 becomes `5 + 4 = 9`; column 1 picks `min(5, 9) + 2 = 7`; column 2 picks `min(6, 7) + 1 = 7`, giving `[9, 7, 7]`. Returning `dp[2] = 7` matches the optimal route `2 -> 1 -> 2 -> 1 -> 1`.

**Complexity**: `O(m * n)` / `O(n)` — Every cell in the m by n grid is visited once with O(1) work for O(m * n) time. A separate 1D rolling row uses O(n) auxiliary space without modifying the input grid.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def min_path_sum(grid: list[list[int]]) -> int:
    m, n = len(grid), len(grid[0])
    dp = [0] * n
    dp[0] = grid[0][0]
    for c in range(1, n):
        dp[c] = dp[c - 1] + grid[0][c]
    for r in range(1, m):
        dp[0] += grid[r][0]
        for c in range(1, n):
            dp[c] = min(dp[c], dp[c - 1]) + grid[r][c]
    return dp[-1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function minPathSum(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const dp = new Array(n).fill(0);
  dp[0] = grid[0][0];
  for (let c = 1; c < n; c++) {
    dp[c] = dp[c - 1] + grid[0][c];
  }
  for (let r = 1; r < m; r++) {
    dp[0] += grid[r][0];
    for (let c = 1; c < n; c++) {
      dp[c] = Math.min(dp[c], dp[c - 1]) + grid[r][c];
    }
  }
  return dp[n - 1];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function minPathSum(grid: number[][]): number {
  const m = grid.length;
  const n = grid[0].length;
  const dp: number[] = new Array(n).fill(0);
  dp[0] = grid[0][0];
  for (let c = 1; c < n; c++) {
    dp[c] = dp[c - 1] + grid[0][c];
  }
  for (let r = 1; r < m; r++) {
    dp[0] += grid[r][0];
    for (let c = 1; c < n; c++) {
      dp[c] = Math.min(dp[c], dp[c - 1]) + grid[r][c];
    }
  }
  return dp[n - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int minPathSum(int[][] grid) {
        int m = grid.length;
        int n = grid[0].length;
        int[] dp = new int[n];
        dp[0] = grid[0][0];
        for (int c = 1; c < n; c++) {
            dp[c] = dp[c - 1] + grid[0][c];
        }
        for (int r = 1; r < m; r++) {
            dp[0] += grid[r][0];
            for (int c = 1; c < n; c++) {
                dp[c] = Math.min(dp[c], dp[c - 1]) + grid[r][c];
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
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int minPathSum(vector<vector<int>>& grid) {
        int m = static_cast<int>(grid.size());
        int n = static_cast<int>(grid[0].size());
        vector<int> dp(n, 0);
        dp[0] = grid[0][0];
        for (int c = 1; c < n; ++c) {
            dp[c] = dp[c - 1] + grid[0][c];
        }
        for (int r = 1; r < m; ++r) {
            dp[0] += grid[r][0];
            for (int c = 1; c < n; ++c) {
                dp[c] = min(dp[c], dp[c - 1]) + grid[r][c];
            }
        }
        return dp[n - 1];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func minPathSum(grid [][]int) int {
	m, n := len(grid), len(grid[0])
	dp := make([]int, n)
	dp[0] = grid[0][0]
	for c := 1; c < n; c++ {
		dp[c] = dp[c-1] + grid[0][c]
	}
	for r := 1; r < m; r++ {
		dp[0] += grid[r][0]
		for c := 1; c < n; c++ {
			best := dp[c]
			if dp[c-1] < best {
				best = dp[c-1]
			}
			dp[c] = best + grid[r][c]
		}
	}
	return dp[n-1]
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Does DP still work if the robot can move in all four directions (up, down, left, right)?**

No. Allowing four-way movement introduces cycles, violating the DAG ordering dynamic programming relies on. When grid costs are non-negative, model the grid as a weighted graph and run Dijkstra's shortest-path algorithm with a min-heap instead.

**Q: Can we overwrite grid in place for O(1) extra space?**

Technically yes, though mutating caller-owned inputs is risky unless explicitly permitted. Writing the clean O(n) rolling row by default and mentioning the optional in-place O(1) trade-off demonstrates strong engineering judgment.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

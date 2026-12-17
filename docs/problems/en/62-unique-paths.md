# #62 Unique Paths (不同路径)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/62-unique-paths?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/62-unique-paths?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/unique-paths/](https://leetcode.com/problems/unique-paths/)

Unique Paths is the canonical grid DP problem where each cell sums the cell above and the cell to its left: dp[r][c] = dp[r - 1][c] + dp[r][c - 1]. Rolling a single 1D row computes the total in O(m * n) time and O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(n)` |

## Original Summary

A robot starts in the top-left cell of an m by n grid and must reach the bottom-right cell. Moving only one cell right or one cell down at each step, count the total number of distinct routes. On a 3 by 4 grid, there are 10 unique paths.

Exploring every right-and-down branch with plain DFS visits the same interior cells exponentially many times and quickly times out on larger grids.

Looking backward from any cell $(r, c)$ resolves that overlap immediately. Because every move goes either right or down, any route arriving at $(r, c)$ must enter directly from the cell above $(r - 1, c)$ or the cell to the left $(r, c - 1)$. Those two sets of paths are completely disjoint, giving the 2D recurrence $dp[r][c] = dp[r - 1][c] + dp[r][c - 1]$.

Boundary cells are just as clean: every cell along the top row can be reached only by moving straight right, and every cell along the left column only by moving straight down, so the entire first row and first column equal $1$.

Noticing that each row depends solely on the row directly above it unlocks a crisp space reduction. Keep a single 1D array `dp` of length $n$ initialized to all $1$s (representing row 0). For each subsequent row, column 0 stays $1$ while columns $1$ through $n - 1$ update left to right via `dp[c] += dp[c - 1]`. Right before that addition, `dp[c]` holds the cell above and `dp[c - 1]` already holds the updated cell to the left, compressing auxiliary space cleanly to $O(n)$.

## Fresh Dry-Run Example

Let us trace `m = 3, n = 4` with our 1D rolling array of length 4. Initially `dp = [1, 1, 1, 1]` for row 0.

On row 1, column 0 stays `1`; column 1 becomes `1 + 1 = 2`; column 2 becomes `1 + 2 = 3`; column 3 becomes `1 + 3 = 4`, updating `dp` to `[1, 2, 3, 4]`.

On row 2, column 0 stays `1`; column 1 becomes `2 + 1 = 3`; column 2 becomes `3 + 3 = 6`; column 3 becomes `4 + 6 = 10`, updating `dp` to `[1, 3, 6, 10]`. Returning `dp[3]` gives the exact count `10`.

**Complexity**: `O(m * n)` / `O(n)` — Nested loops visit every cell of the m by n grid with O(1) work per cell for O(m * n) time. The 1D rolling array holds n entries for O(n) space (or O(min(m, n)) if looping over the smaller dimension).

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def unique_paths(m: int, n: int) -> int:
    dp = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            dp[c] += dp[c - 1]
    return dp[-1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function uniquePaths(m, n) {
  const dp = new Array(n).fill(1);
  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[c] += dp[c - 1];
    }
  }
  return dp[n - 1];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function uniquePaths(m: number, n: number): number {
  const dp: number[] = new Array(n).fill(1);
  for (let r = 1; r < m; r++) {
    for (let c = 1; c < n; c++) {
      dp[c] += dp[c - 1];
    }
  }
  return dp[n - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int uniquePaths(int m, int n) {
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) {
                dp[c] += dp[c - 1];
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
using namespace std;

class Solution {
public:
    int uniquePaths(int m, int n) {
        vector<int> dp(n, 1);
        for (int r = 1; r < m; ++r) {
            for (int c = 1; c < n; ++c) {
                dp[c] += dp[c - 1];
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

func uniquePaths(m int, n int) int {
	dp := make([]int, n)
	for c := 0; c < n; c++ {
		dp[c] = 1
	}
	for r := 1; r < m; r++ {
		for c := 1; c < n; c++ {
			dp[c] += dp[c-1]
		}
	}
	return dp[n-1]
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Can Unique Paths be solved directly with combinatorics?**

Yes. Every valid route makes exactly m - 1 down moves and n - 1 right moves in any order, so the answer is C(m + n - 2, m - 1), computable in O(min(m, n)) time and O(1) space. Dynamic programming remains vital because it immediately generalizes to obstacles and weighted grids.

**Q: How does the 1D DP adapt when some grid cells contain obstacles (Unique Paths II)?**

Initialize dp[0] = 1 and all other slots to 0. As you traverse every row and column, set dp[c] = 0 whenever cell (r, c) is blocked; otherwise add dp[c - 1] when c > 0 so blocked cells contribute zero paths downstream.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

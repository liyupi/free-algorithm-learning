# Grid Path DP (网格路径 DP)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Grid Path DP — Unique paths and minimum path sum across 2D grids — the cleanest bridge from 1D to 2D DP. It runs in O(mn) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(mn)` | `O(n)` | `O(mn)` |

## A Delivery Rider's Grid Problem

Yupi orders lunch, and the delivery rider starts at the top-left restaurant heading to Yupi's apartment in the bottom-right corner. To avoid backtracking, the rider only moves right or down at each intersection.

Every cell holds the traffic delay in minutes, and we want the minimum total travel time to reach the destination. This is **Grid Path DP**, the cleanest bridge from 1D to 2D dynamic programming.

## Why Greedy and Brute Force Fail

Picking the cheaper immediate neighbor at every step feels tempting, yet a cheap first turn can funnel you straight into heavy traffic later.

Exhaustive search fares no better. On an $m \times n$ grid, there are $\binom{m + n - 2}{m - 1}$ valid paths. Even a `20 × 20` grid contains over 35 billion paths.

## Hand-Tracing a 3×3 Minimum Path Sum

No matter how the rider enters cell `(i, j)`, the final move came either from above `(i - 1, j)` or from the left `(i, j - 1)`. Thus `dp[i][j] = grid[i][j] + min(dp[i - 1][j], dp[i][j - 1])`.

Take this `3 × 3` delay grid.

| `grid` | Col 0 | Col 1 | Col 2 |
| --- | --- | --- | --- |
| Row 0 | 1 | 3 | 1 |
| Row 1 | 1 | 5 | 1 |
| Row 2 | 4 | 2 | 1 |

Initialize `dp[0][0] = 1`. Row 0 accumulates left-to-right as `[1, 4, 5]`, and column 0 accumulates top-to-bottom as `[1, 2, 6]`. Then fill the interior cells row by row.

1. `dp[1][1] = 5 + min(4, 2) = 7`
2. `dp[1][2] = 1 + min(5, 7) = 6`
3. `dp[2][1] = 2 + min(7, 6) = 8`
4. `dp[2][2] = 1 + min(6, 8) = 7`

The winning route `1 -> 3 -> 1 -> 1 -> 1` takes 7 minutes, whereas a greedy rider going down at `(1, 0)` gets trapped behind `5` and `4` for 9 minutes. Swap `min` for `+` to count unique paths too.

## Compressing Space to One Row

Each row only reads its left neighbor and the previous row above it, so a single 1D array of length $n$ cuts memory to $O(n)$ in $O(mn)$ time.

## Pitfalls to Watch Out For

One obstacle on row 0 or column 0 blocks every cell behind it along that border. Also, grid DP requires acyclic moves (right and down); once 4-way movement is allowed, switch to BFS or Dijkstra.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def min_path_sum(grid: list[list[int]]) -> int:
    n = len(grid[0])
    dp = [float("inf")] * n
    dp[0] = 0
    for row in grid:
        dp[0] += row[0]
        for j in range(1, n):
            dp[j] = min(dp[j], dp[j - 1]) + row[j]
    return dp[-1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function minPathSum(grid) {
  const m = grid.length, n = grid[0].length;
  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < m; i++) {
    dp[0] += grid[i][0];
    for (let j = 1; j < n; j++) {
      dp[j] = Math.min(dp[j], dp[j - 1]) + grid[i][j];
    }
  }
  return dp[n - 1];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Grid Path DP
function minPathSum(grid) {
  const m = grid.length, n = grid[0].length;
  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < m; i++) {
    dp[0] += grid[i][0];
    for (let j = 1; j < n; j++) {
      dp[j] = Math.min(dp[j], dp[j - 1]) + grid[i][j];
    }
  }
  return dp[n - 1];
}
```

</details>

## Curated LeetCode Practice

- [#62 Unique Paths](https://leetcode.com/problems/unique-paths/) (Medium)
- [#64 Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Grid Path DP?**

Grid Path DP operates in O(mn) time and O(n) space.

**Q: What is the fastest way for beginners to master Grid Path DP?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Grid Path DP over alternatives?**

Unique paths and minimum path sum across 2D grids — the cleanest bridge from 1D to 2D DP. Inside Dynamic Programming workflows, reach for Grid Path DP whenever you see 网格路径 DP, Grid Path DP, gridDp requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Grid Path DP?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Grid Path DP actually used in real-world software engineering?**

As a core building block of Dynamic Programming, Grid Path DP powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Grid Path DP?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

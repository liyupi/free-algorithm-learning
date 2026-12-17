# Grid Path DP (网格路径 DP)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Grid Path DP — Unique paths and minimum path sum across 2D grids — the cleanest bridge from 1D to 2D DP. It runs in O(mn) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(mn)` | `O(n)` | `O(mn)` |

## Intuition First

**Grid Path DP** is a foundational pillar of **Dynamic Programming**. In plain English: Unique paths and minimum path sum across 2D grids — the cleanest bridge from 1D to 2D DP.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(mn)` | Core asymptotic runtime |
| Space | `O(n)` | Auxiliary buffers or recursion call stack |


## When to Reach for Grid Path DP

Whenever a problem mentions cues like 网格路径 DP, Grid Path DP, gridDp, 不同路径, or your brute-force draft risks Time Limit Exceeded, check whether **Grid Path DP** eliminates the bottleneck.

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

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Grid Path DP over alternatives?**

Unique paths and minimum path sum across 2D grids — the cleanest bridge from 1D to 2D DP. Reach for it whenever you encounter 网格路径 DP, Grid Path DP, gridDp requirements.

**Q: What is the #1 interview pitfall with Grid Path DP?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

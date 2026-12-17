# #64 最小路径和 (Minimum Path Sum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/64-minimum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/64-minimum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/minimum-path-sum/](https://leetcode.cn/problems/minimum-path-sum/)

最小路径和是带权网格动态规划的代表题，每格最小累积费用等于 min(上, 左) + 当前格费用，用一维滚动数组按行更新，O(m * n) 时间和 O(n) 空间轻松搞定且不改原矩阵。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(n)` |

## 题目核心要求

给你一个全是非负整数的 m 行 n 列矩阵 grid，每个格子的数字代表经过这里要交的过路费。请你找一条从左上角出发、每次只能向右或向下挪一格、最后到达右下角的路线，让一路上交的总费用最少。比如面对 [[2, 1, 5], [3, 2, 1], [4, 2, 1]]，沿着 2 -> 1 -> 2 -> 1 -> 1 走最省钱，总和是 7。

## 局部贪心为什么吃亏

这道题和「不同路径」几乎是亲兄弟，区别就是把「数清多少条路线」换成了「挑出过路费最省的一条」。

很多同学第一反应是走一步看一步，右边和下边哪格数字小就往哪边拐。可这种贪心太容易掉坑了，眼前看着便宜 1 块钱的路口，下一格可能直接堵着个 100 块的天价收费站，而旁边贵 1 块钱的路后面说不定一路都是 1 块。

## 网格 DP 求最小和

要稳拿全局最小费用，直接套网格动态规划就行。我们定义 $dp[r][c]$ 表示从左上角走到格子 $(r, c)$ 的最小总费用。

因为只能从正上方 $(r - 1, c)$ 或正左方 $(r, c - 1)$ 迈进当前格子，所以我们只需要比一下这两个方向谁前期花钱更少，再加上当前格子本身的过路费 $grid[r][c]$。

**状态转移方程干净利落，就是 $dp[r][c] = \min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c]$。**

边界处理也特别顺手。起点 $(0, 0)$ 的费用就是 $grid[0][0]$，第一行没有上面可来，只能一直累加左边；第一列没有左边可来，只能一直累加正上方。

## 一维滚动数组优化

和上一题一样，我们不用把整张二维表都存下来，只开一条长度为 $n$ 的一维滚动数组 `dp`，而且完全不用篡改调用方传进来的原矩阵 `grid`。

先把第 0 行的累加前缀和填进 `dp`，再从第 1 行开始逐行往下刷。每进新的一行，先更新第 0 列 `dp[0] += grid[r][0]`，再从第 1 列遍历到第 $n - 1$ 列执行 `dp[c] = min(dp[c], dp[c - 1]) + grid[r][c]`。

等号右边的旧 `dp[c]` 代表正上方，刚算出来的 `dp[c - 1]` 代表正左边。整张表刷完后，`dp[n - 1]` 就是抵达右下角的最低总费用。

## 手算推演示例

咱们拿 3 行 3 列的矩阵 `[[2, 1, 5], [3, 2, 1], [4, 2, 1]]` 盯一遍一维数组 `dp` 的变化。

先算第 0 行的累加费用，`dp[0] = 2`，`dp[1] = 2 + 1 = 3`，`dp[2] = 3 + 5 = 8`，得到 `dp = [2, 3, 8]`。

来到第 1 行 `[3, 2, 1]`。第 0 列只能从上面下来，更新成 `2 + 3 = 5`；第 1 列在上方 3 和左方 5 里选更小的 3，加上当前格 2 得 5；第 2 列在上方 8 和左方 5 里选 5，加上当前格 1 得 6。此时 `dp` 更新为 `[5, 5, 6]`。

最后刷第 2 行 `[4, 2, 1]`。第 0 列变成 `5 + 4 = 9`；第 1 列在上方 5 和左方 9 里挑 5，加上 2 得 7；第 2 列在上方 6 和左方 7 里挑 6，加上 1 得 7。最终 `dp = [9, 7, 7]`，返回 `dp[2] = 7`，刚好对应路线 `2 -> 1 -> 2 -> 1 -> 1`。

**复杂度分析**: `O(m * n)` / `O(n)` — 程序按顺序遍历 m 行 n 列的每一个格子，每格只做一次比大小和一次加法，时间复杂度是 O(m * n)。因为另开了一条长度为 n 的滚动数组来保护原矩阵，额外空间复杂度是 O(n)。

## 六大语言参考实现（已编译验证）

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

## 面试追问与常见疑惑 (FAQ)

**Q: 如果允许上下左右四个方向随便走，动态规划还能直接上吗？**

不能直接套普通动态规划了。一旦允许回头走，格子之间就会互相循环依赖，打破 DP 要求的无环顺序。因为格子费用都是非负数，这时应该把网格当成带权图，上 Dijkstra 最短路算法配优先队列来求解。

**Q: 能不能直接原地修改 grid 矩阵，把额外空间压到 O(1)？**

技术上完全行得通，但真实业务代码里随便改别人传进来的入参很容易惹出副作用。面试时更稳妥的做法是先写干净的 `O(n)` 滚动数组，再顺嘴补一句「如果允许覆盖原矩阵，咱们还能把空间进一步压成 `O(1)`」，工程素养直接拉满。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

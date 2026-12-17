# #64 最小路径和 (Minimum Path Sum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/64-minimum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/64-minimum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/minimum-path-sum/](https://leetcode.cn/problems/minimum-path-sum/)

最小路径和是带权网格动态规划的经典代表，每个格子的最小累积费用遵循 dp[r][c] = min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c]。使用一维滚动数组按行更新即可在不修改原矩阵的前提下，以 O(m * n) 时间与 O(n) 空间得出结果。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(n)` |

## 题目核心要求

给定一个包含非负整数的 m 行 n 列矩阵 grid，每个格子里的数字代表经过此处需要支付的通行费用。请你找出一条从左上角出发、每次只能向右或向下走一格、最终抵达右下角的路径，使得沿途经过的数字总和最小。例如对于 [[2, 1, 5], [3, 2, 1], [4, 2, 1]]，沿着 2 -> 1 -> 2 -> 1 -> 1 走的总和最小，为 7。

这道题和「不同路径」师出同门，区别只是把「数清一共有多少条路线」换成了「在所有路线里挑出总费用最低的一条」。很多初学者容易尝试在每一步比较右边和下边哪格数字更小就往哪边走，但这种局部贪心一眼就能举出反例：左边看似多花 1 块钱的分支后面可能全是一路绿灯的 1，而一开始便宜的分支后面却可能堵着一个巨大的数字 100。

为了拿到全局最小费用，我们把同样的网格动态规划框架搬过来即可。定义 $dp[r][c]$ 表示从左上角出发到达格子 $(r, c)$ 的最小路径总和。因为机器人到达 $(r, c)$ 前只能从正上方 $(r - 1, c)$ 或正左方 $(r, c - 1)$ 跨过来，所以我们只需要在这两个方向中选出前期累积费用更少的一方，再加上当前格子的自身费用 $grid[r][c]$，状态转移方程就是 $dp[r][c] = \min(dp[r - 1][c], dp[r][c - 1]) + grid[r][c]$。

处理网格边界同样非常清晰。起点 $(0, 0)$ 的最小路径和就是 $grid[0][0]$；第一行的每个格子没有上方来源，只能不断累加左侧费用；第一列的每个格子没有左侧来源，只能不断累加正上方费用。

和上一题一样，我们可以在不破坏原输入矩阵的前提下，只开辟一条长度为 $n$ 的一维滚动数组 `dp`。先把第 0 行的前缀和依次填进 `dp` 里，接着从第 1 行开始逐行向下更新：每一行先更新第 0 列 `dp[0] += grid[r][0]`，再从第 1 列遍历到第 $n - 1$ 列执行 `dp[c] = min(dp[c], dp[c - 1]) + grid[r][c]`。其中等号右边的 `dp[c]` 是上一行留下的上方最优值，而 `dp[c - 1]` 是本行刚算出来的左侧最优值。全表更新完之后，`dp[n - 1]` 便是到达右下角的最小总费用。

## 手算推演示例

我们来跟踪 3 行 3 列矩阵 `[[2, 1, 5], [3, 2, 1], [4, 2, 1]]` 上一维数组 `dp` 的变化。

首先计算第 0 行的累加费用：`dp[0] = 2`，`dp[1] = 2 + 1 = 3`，`dp[2] = 3 + 5 = 8`，得到 `dp = [2, 3, 8]`。

推进到第 1 行 `[3, 2, 1]`：第 0 列只能从上方下来，更新为 `2 + 3 = 5`；第 1 列在上方 3 和左方 5 之间选更小的 3，加上当前格 2 得到 `5`；第 2 列在上方 8 和左方 5 之间选更小的 5，加上当前格 1 得到 `6`。此时 `dp` 变为 `[5, 5, 6]`。

最后推进到第 2 行 `[4, 2, 1]`：第 0 列更新为 `5 + 4 = 9`；第 1 列在上方 5 和左方 9 之间选 5，加上 2 得到 `7`；第 2 列在上方 6 和左方 7 之间选 6，加上 1 得到 `7`。最终 `dp = [9, 7, 7]`，返回 `dp[2] = 7`，完美对应路径 `2 -> 1 -> 2 -> 1 -> 1`。

**复杂度分析**: `O(m * n)` / `O(n)` — 算法顺序遍历 m 行 n 列的所有格子，每个格子执行常数次比较与加法，时间复杂度为 O(m * n)；使用独立的一维滚动数组而不修改输入矩阵，额外空间复杂度为 O(n)。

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

**Q: 如果允许机器人上下左右四个方向移动，动态规划还能直接用吗？**

不能直接使用普通动态规划，因为允许回头走会产生环状依赖，打破了动态规划要求的无后效性与有向无环顺序。此时应当把网格看成带非负边权的图，改用 Dijkstra 最短路算法配合优先队列来求解。

**Q: 能不能直接原地修改 grid 数组来达到 O(1) 额外空间？**

技术上完全可以，但如果面试官没有明确允许修改输入参数，原地改写数据在工程实践中容易引发副作用。更稳妥的做法是默认写 O(n) 滚动数组，再主动补充一句「如果允许覆盖原矩阵，我们可以进一步压缩到 O(1) 额外空间」。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

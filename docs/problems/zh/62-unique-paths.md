# #62 不同路径 (Unique Paths)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/62-unique-paths?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/62-unique-paths?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/unique-paths/](https://leetcode.cn/problems/unique-paths/)

不同路径是网格动态规划的标准入门题，每格路径数等于上方与左方格子之和 dp[r][c] = dp[r - 1][c] + dp[r][c - 1]。利用一维滚动数组按行推进，可在 O(m * n) 时间与 O(n) 空间内算出所有路线总数。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(n)` |

## 题目核心要求

一个探险机器人站在 m 行 n 列方格地图的左上角格子，它的目标是走到右下角格子。机器人每次移动只能向右走一格或者向下走一格，请你计算它从起点到达终点的所有不同路线数量。例如在 3 行 4 列的方格中，机器人一共有 10 条不同路线。

如果让机器人在方格里用深度优先搜索把向右和向下两条分支全部走一遍，虽然能数清路线，但同一个中间格子会被成千上万条上游路径反复经过，时间复杂度会飙升到组合数级别，网格稍微大一点就会超时。

摆脱重复计算的方法依然是站在目的地往回看最后一步。既然机器人只能向右或者向下移动，那么想要落脚到第 $r$ 行第 $c$ 列的格子，它上一步必然只可能来自正上方的格子 $(r - 1, c)$ 或者正左方的格子 $(r, c - 1)$。这两类路线到达当前格子的方向完全不同，绝不会重复，所以我们自然定义二维状态 $dp[r][c]$ 表示从左上角走到格子 $(r, c)$ 的路线总数，并写出状态转移方程 $dp[r][c] = dp[r - 1][c] + dp[r][c - 1]$。

再来看网格的两条边界。第一行里的任意格子都只能一路向右直走到达，第一列里的任意格子都只能一路向下直走到达，因此第 0 行和第 0 列的所有格子路径数都固定为 1。有了边界之后，我们按从上到下、从左到右的顺序填完整张二维表格，右下角的 $dp[m - 1][n - 1]$ 就是最终答案。

如果我们继续观察数据依赖，还会发现一个非常清爽的空间优化：计算当前行的数据时，程序只会读取「当前格正上方」（上一行同列）和「当前格正左边」（当前行前一列）。因此我们完全可以把二维表格压扁成一条长度为 $n$ 的一维数组 `dp`，初始全部填满 1 代表第 0 行。接下来每往下推进一行，第 0 列永远保持 1 不变，而从第 1 列到第 $n - 1$ 列依次执行 `dp[c] += dp[c - 1]`。在更新 `dp[c]` 的那一瞬间，`dp[c]` 里原来的数值正好代表正上方的旧值，而刚刚更新完的 `dp[c - 1]` 正好代表正左边的新值，一行代码就干净利落地把空间复杂度降到了 $O(n)$。

## 手算推演示例

我们来以 `m = 3, n = 4` 为例，跟着长度为 4 的滚动数组 `dp` 走一遍完整计算。初始化完成后，`dp = [1, 1, 1, 1]`，对应第 0 行各个格子的路线数。

处理第 1 行时，第 0 列保持 1；第 1 列累加左边得到 `1 + 1 = 2`；第 2 列累加左边得到 `1 + 2 = 3`；第 3 列累加左边得到 `1 + 3 = 4`。此时一维数组更新为 `[1, 2, 3, 4]`。

处理第 2 行（也就是最后一行）时，第 0 列依然是 1；第 1 列算出 `2 + 1 = 3`；第 2 列算出 `3 + 3 = 6`；第 3 列算出 `4 + 6 = 10`。最终数组停在 `[1, 3, 6, 10]`，我们取出末尾元素 `dp[3] = 10`，正好对应 3 行 4 列网格的全部 10 条不同路径。

**复杂度分析**: `O(m * n)` / `O(n)` — 双层循环覆盖 m 行 n 列的网格，每个格子仅执行一次加法，时间复杂度为 O(m * n)；滚动一维数组长度为 n，空间复杂度为 O(n)（若取行列较小值作数组长度则可进一步缩减为 O(min(m, n))）。

## 六大语言参考实现（已编译验证）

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

## 面试追问与常见疑惑 (FAQ)

**Q: 这道题能不能直接用排列组合公式算出来？**

可以。机器人从左上角走到右下角一共恰好要走 (m - 1) 步向下和 (n - 1) 步向右，总步数是 m + n - 2 步，只要从中选出 (m - 1) 步向下走，组合数 C(m + n - 2, m - 1) 就是答案，能在 O(min(m, n)) 时间与 O(1) 空间内完成。不过动态规划版本更容易扩展到带障碍物或带权重的网格变体题。

**Q: 如果网格里某些格子放了障碍物（不同路径 II），滚动数组写法该怎么调整？**

只需要把 dp[0] 初始化为 1（其余位置为 0），遍历每一行每一列时，只要当前格子是障碍物就把 dp[c] 直接清零；否则若 c > 0 就累加 dp[c - 1]。这样障碍物格子的路径数会彻底归零，不会向右侧和下方传递。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

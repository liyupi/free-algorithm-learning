# #62 不同路径 (Unique Paths)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/62-unique-paths?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/62-unique-paths?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/unique-paths/](https://leetcode.cn/problems/unique-paths/)

不同路径是二维网格动态规划的经典敲门砖，每格路径数等于上方和左方之和 dp[r][c] = dp[r - 1][c] + dp[r][c - 1]，用一维滚动数组按行推进，O(m * n) 时间和 O(n) 空间轻松算清。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(n)` |

## 题目核心要求

一个机器人站在 m 行 n 列方格地图的左上角，目标是一路走到右下角。它每走一步只能向右挪一格或者向下挪一格，请你算算从起点到终点一共有多少条不同路线。比如在 3 行 4 列的网格里，机器人走法加起来刚好是 10 条。

## 暴力深搜为何超时

你可以把这道题想象成鱼皮在方格状的写字楼里，从左上角工位走到右下角茶水间，一路上规定只能往右拐或者往下走。

要是让程序用深度优先搜索把向右、向下两条岔路全试一遍，虽然能数清路线，但中间同一个路口会被成千上万条上游路径反复踩踏，网格稍微大一点就会直接超时。

## 倒推最后一步

想把重复计算干掉，思路和爬楼梯一模一样，倒过来盯最后一步就行。既然每次只能向右或向下移动，想要落脚到第 $r$ 行第 $c$ 列的格子，上一步只可能来自正上方的 $(r - 1, c)$，或者正左方的 $(r, c - 1)$。

这两批路线走进当前格子的方向完全不同，绝对不会算重。于是我们定义 $dp[r][c]$ 表示从左上角走到格子 $(r, c)$ 的路线总数，状态转移方程就是 $dp[r][c] = dp[r - 1][c] + dp[r][c - 1]$。

再看两条最外圈的边界。第一行每个格子都只能一路向右直走，第一列每个格子都只能一路向下直走，所以第 0 行和第 0 列所有格子的路径数统统是 1。

## 压缩成一维滚动数组

填完二维表固然能拿到右下角的 $dp[m - 1][n - 1]$，但咱们顺手观察一下数据依赖，其实还能省掉一大截内存。

算当前这一行时，程序只关心「正上方（上一行同列）」和「正左边（本行前一列）」这两个数，更往上的历史行早就没用了。

**所以我们干脆只留一条长度为 $n$ 的一维数组 `dp`，开局全填 1 代表第 0 行。**

接下来每往下推进一行，第 0 列永远稳稳保持 1，从第 1 列到第 $n - 1$ 列依次执行 `dp[c] += dp[c - 1]`。在相加那一刻，`dp[c]` 里留着的旧值正好是正上方，刚更新完的 `dp[c - 1]` 正好是正左边，一行代码就把空间复杂度压到了 $O(n)$。

## 手算推演示例

咱们拿 `m = 3, n = 4` 来跟着长度为 4 的滚动数组 `dp` 走一遍。起步初始化完成后，`dp = [1, 1, 1, 1]`，代表第 0 行每一格的走法。

推进到第 1 行，第 0 列保持 1 不动，第 1 列加上左边得到 `1 + 1 = 2`，第 2 列加上左边得到 `1 + 2 = 3`，第 3 列加上左边得到 `1 + 3 = 4`。此时数组刷新成 `[1, 2, 3, 4]`。

推进到最后一行（第 2 行），第 0 列依旧是 1，第 1 列算出 `2 + 1 = 3`，第 2 列算出 `3 + 3 = 6`，第 3 列算出 `4 + 6 = 10`。最终数组停在 `[1, 3, 6, 10]`，取出末尾 `dp[3] = 10`，正好是 3 行 4 列网格的全部 10 条路线。

**复杂度分析**: `O(m * n)` / `O(n)` — 双层循环把 m 行 n 列的网格扫一遍，每格只做一次加法，时间复杂度是 O(m * n)。一维滚动数组只占 n 个格子，空间复杂度是 O(n)，如果特意挑行数和列数里更小的那个建数组，还能进一步缩到 O(min(m, n))。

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

**Q: 这道题能不能直接套排列组合公式一步算出来？**

完全可以。机器人从左上角走到右下角，总共铁定要走 `m - 1` 步向下和 `n - 1` 步向右，总步数是 `m + n - 2`，只要从中挑 `m - 1` 步向下走就行，组合数 `C(m + n - 2, m - 1)` 能在 `O(min(m, n))` 时间和 `O(1)` 空间搞定。不过面试里还是建议先掌握 DP，毕竟一加障碍物或权重，组合公式就不好使了。

**Q: 如果网格里冒出了障碍物（不同路径 II），滚动数组该怎么改？**

开局只把 `dp[0]` 设成 1，其余位置全填 0。逐行逐列遍历时，只要当前格子是障碍物就把 `dp[c]` 直接清零，不然只要 `c > 0` 就累加 `dp[c - 1]`，这样障碍物挡住的路线就会彻底归零、不再往右边和下面传递。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

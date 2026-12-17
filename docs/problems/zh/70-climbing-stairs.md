# #70 爬楼梯 (Climbing Stairs)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/70-climbing-stairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/70-climbing-stairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/climbing-stairs/](https://leetcode.cn/problems/climbing-stairs/)

爬楼梯问题是线性动态规划的经典入门模型，其核心在于由最后一步跨 1 级或 2 级推导出斐波那契式状态转移方程 dp[i] = dp[i - 1] + dp[i - 2]。通过两个滚动变量顺序递推，算法可以在 O(n) 时间复杂度和 O(1) 空间复杂度内得出全部走法总数。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | dp | `O(n)` | `O(1)` |

## 题目核心要求

你面前有一段共有 n 级台阶的楼梯，每次迈步只能向上跨 1 级或者 2 级。请你计算从地面出发、恰好走到第 n 级台阶顶部的不同走法总数。例如当楼梯共有 5 级台阶时，不同的走法一共有 8 种。

许多初学者看到这道题时，往往会直接联想到递归搜索，尝试把每一步选择跨 1 级还是跨 2 级的所有分支全部展开。这种朴素递归虽然写起来非常直观，但它会反复计算大量完全相同的子问题。比如我们要计算登上第 5 级台阶的走法时，需要先算第 4 级和第 3 级，而算第 4 级时又会再算一遍第 3 级。随着台阶数量增加，递归树的节点数量会以指数级别 $O(2^n)$ 暴涨，当台阶数达到四五十级时程序就会明显超时。

要化解这种重复计算的困境，我们可以换一个方向去思考最后一步的落脚点。既然每次只能向上跨 1 级或者 2 级，那么无论前面走过怎样的路线，我们抵达第 $i$ 级台阶前的最后一个位置，必然只可能是第 $i - 1$ 级台阶或者第 $i - 2$ 级台阶。前者再跨 1 级就能到达目标，后者再跨 2 级就能到达目标，而且这两类路线因为最后一步的跨度不同，完全不会产生任何重叠。

因此，如果我们定义 $dp[i]$ 表示登上第 $i$ 级台阶的总走法数量，那么我们就自然地得到了状态转移方程 $dp[i] = dp[i - 1] + dp[i - 2]$。当台阶总数 $n$ 为 1 时只有 1 种走法，当 $n$ 为 2 时则有「连跨两次 1 级」和「直接跨 2 级」这 2 种走法。有了这两个稳固的起点之后，我们只需要从第 3 级台阶一路向后递推，就能在 $O(n)$ 时间内求出最终答案。

再进一步观察这个递推过程，我们发现计算当前这一级台阶的走法时，程序实际上只依赖前两级的结果，更早的历史数据永远不会再被用到。于是我们完全不需要开辟长度为 $n + 1$ 的整个数组，只需要维护两个滚动变量 `prev2` 和 `prev1`，在遍历过程中不断向前滑动更新，就能把额外空间复杂度压缩到 $O(1)$。

## 手算推演示例

我们来以楼梯总共有 $n = 5$ 级台阶为例，手动跟踪两个滚动变量的变化过程。在进入循环之前，因为 $n > 2$，我们先初始化第 1 级和第 2 级的走法数量，让 `prev2 = 1` 表示第 1 级台阶，让 `prev1 = 2` 表示第 2 级台阶。

当循环推进到第 3 级台阶时，我们把前两级相加得到 `curr = 1 + 2 = 3`，接着滑动变量，更新为 `prev2 = 2`、`prev1 = 3`。继续推进到第 4 级台阶，我们再次求和得到 `curr = 2 + 3 = 5`，随后把窗口更新为 `prev2 = 3`、`prev1 = 5`。最后到达第 5 级台阶时，程序计算出 `curr = 3 + 5 = 8`，并将 `prev1` 更新为 8。循环结束时返回 `prev1`，我们就准确拿到了 5 级台阶的 8 种走法。

**复杂度分析**: `O(n)` / `O(1)` — 程序只需从第 3 级台阶线性遍历到第 n 级台阶一次，每轮执行常数次加法与赋值，因此时间复杂度是 O(n)；全程只使用常数个整型变量保存最近两步的状态，因此额外空间复杂度是 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def climb_stairs(n: int) -> int:
    if n <= 2:
        return n
    prev2, prev1 = 1, 2
    for _ in range(3, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function climbStairs(n) {
  if (n <= 2) return n;
  let prev2 = 1;
  let prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function climbStairs(n: number): number {
  if (n <= 2) return n;
  let prev2 = 1;
  let prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int climbStairs(int n) {
        if (n <= 2) {
            return n;
        }
        int prev2 = 1;
        int prev1 = 2;
        for (int i = 3; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
class Solution {
public:
    int climbStairs(int n) {
        if (n <= 2) return n;
        int prev2 = 1;
        int prev1 = 2;
        for (int i = 3; i <= n; ++i) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func climbStairs(n int) int {
	if n <= 2 {
		return n
	}
	prev2, prev1 := 1, 2
	for i := 3; i <= n; i++ {
		prev2, prev1 = prev1, prev1+prev2
	}
	return prev1
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果题目改成每次可以跨 1 级、2 级或者 3 级，状态转移方程该怎么改？**

只需要把最后一步的来源扩展成前三级台阶即可，也就是把状态转移方程改成 dp[i] = dp[i - 1] + dp[i - 2] + dp[i - 3]，同时把初始值设为 dp[0] = 1、dp[1] = 1、dp[2] = 2。如果允许的步长是一个任意数组，题目就会进一步演变成完全背包求排列数的模型。

**Q: 当 n 非常大（例如达到十亿级别）时，有没有比 O(n) 更快的解法？**

可以。我们可以把递推关系写成 2x2 转移矩阵的幂次形式，利用矩阵快速幂在 O(log n) 时间内完成计算。实际面试中如果要求对大数取模，矩阵快速幂就是标准进阶答案。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

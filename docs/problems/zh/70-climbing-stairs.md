# #70 爬楼梯 (Climbing Stairs)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/70-climbing-stairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/70-climbing-stairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/climbing-stairs/](https://leetcode.cn/problems/climbing-stairs/)

爬楼梯是动态规划最经典的入门题，从最后一步跨 1 级或 2 级倒推出 dp[i] = dp[i - 1] + dp[i - 2]，用两个滚动变量递推，O(n) 时间和 O(1) 空间轻松搞定。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | dp | `O(n)` | `O(1)` |

## 题目核心要求

你面前有一段共有 n 级台阶的楼梯，每次迈步只能向上跨 1 级或者 2 级。现在需要你算一下，从地面出发恰好走到第 n 级台阶顶部，一共有多少种不同的走法。比如楼梯只有 5 级台阶时，不同的走法加起来刚好是 8 种。

## 顺着穷举为什么会超时

平时鱼皮去公司偶尔不坐电梯、直接走楼梯，每次顺脚跨 1 级或者 2 级，看着挺简单。可真要让你算清楚走完 $n$ 级台阶一共有多少种走法，很多同学的第一反应就是写个递归，把每一步跨 1 级和跨 2 级的分支全部展开来数。

这种暴力递归写起来确实直观，但它干了大量冤枉活。比如你要算登上第 5 级台阶的走法，程序会拆成算第 4 级和第 3 级，而算第 4 级的时候，它又会把第 3 级重新算一遍。

台阶一旦涨到四五十级，这种重复计算就会像滚雪球一样以 $O(2^n)$ 的速度暴涨，程序直接超时卡死。

## 倒过来想最后一步

那怎么把重复计算彻底干掉呢？别从地面顺着往前猜，咱们站到第 $i$ 级台阶上，倒回头看自己迈出的最后一步。

因为每次迈步只能跨 1 级或者 2 级，所以不管前面怎么折腾，你踏上第 $i$ 级台阶前的最后一个落脚点，只可能在第 $i - 1$ 级，或者在第 $i - 2$ 级。

从第 $i - 1$ 级再跨 1 级能到终点，从第 $i - 2$ 级再跨 2 级也能到终点，而且这两批路线最后一步跨度不一样，绝对不会算重。

**把这两批路线的走法数量加起来，就是登上第 $i$ 级台阶的全部走法。**

放到动态规划里，我们定义 $dp[i]$ 表示登上第 $i$ 级台阶的总走法数，状态转移方程就自然出来了，就是 $dp[i] = dp[i - 1] + dp[i - 2]$。

起点也特别好确定，1 级台阶只有 1 种走法，2 级台阶有「连跨两次 1 级」和「一步跨 2 级」共 2 种走法。有了这两块基石，程序从第 3 级一路往后推到第 $n$ 级，只要 $O(n)$ 时间就能把答案稳稳算出来。

## 省掉整个数组的小技巧

再顺手多看一眼这个递推过程，你会发现算当前这一级台阶时，程序压根用不到太早之前的历史数据，只盯着前两级的结果就够了。

所以我们连长度为 $n + 1$ 的数组都不用开，只拿两个滚动变量 `prev2` 和 `prev1` 存着最近两级的走法数。

每往前迈一级，程序就把两者相加算出新值，再把这两个变量顺势往后挪一格，额外空间复杂度直接压到 $O(1)$。

## 手算推演示例

咱们拿 $n = 5$ 级台阶来手算一遍，盯着 `prev2` 和 `prev1` 怎么一步步滚动。进循环之前，因为 $n > 2$，我们先定好起点，让 `prev2 = 1` 代表第 1 级，让 `prev1 = 2` 代表第 2 级。

走到第 3 级台阶时，程序把前两级加起来算出 `curr = 1 + 2 = 3`，然后滑动窗口更新成 `prev2 = 2`、`prev1 = 3`。

走到第 4 级台阶时，程序再次求和得到 `curr = 2 + 3 = 5`，接着把窗口更新成 `prev2 = 3`、`prev1 = 5`。

最后迈上第 5 级台阶，程序算出 `curr = 3 + 5 = 8`，把 `prev1` 更新为 8。循环结束直接返回 `prev1`，5 级台阶的 8 种走法就到手了。

**复杂度分析**: `O(n)` / `O(1)` — 程序从第 3 级台阶遍历到第 n 级台阶只需一趟循环，每轮只做一次加法和两次赋值，所以时间复杂度是 O(n)。全程只维护了常数个整型变量来存前两级的状态，额外空间复杂度是 O(1)。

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

思路完全一样，把最后一步的落脚点扩展成前三级就行，状态转移方程直接写成 `dp[i] = dp[i - 1] + dp[i - 2] + dp[i - 3]`，初始值设好 `dp[0] = 1`、`dp[1] = 1`、`dp[2] = 2`。要是题目干脆给一个任意步长数组，这道题就顺势升级成完全背包求排列数了。

**Q: 当 n 特别大（比如达到十亿级别）时，有没有比 O(n) 更快的解法？**

有的，我们可以把递推关系写成 2x2 转移矩阵的幂次，再用矩阵快速幂把时间复杂度压到 `O(log n)`。面试官要是追问超大 n 并且要求对大质数取模，甩出矩阵快速幂基本就是满分进阶回答了。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

# #279 完全平方数 (Perfect Squares)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/perfect-squares/](https://leetcode.cn/problems/perfect-squares/)

完全平方数就是最少物品数的完全背包动态规划，核心递推式是 dp[i] = min(dp[i - j*j] + 1)，从小到大填表，用 O(n * sqrt(n)) 时间和 O(n) 空间稳稳拿到最优解。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n * sqrt(n))` | `O(n)` |

## 题目核心要求

给你一个正整数 n，请你用尽可能少的完全平方数（比如 1、4、9、16 这些）相加凑出 n，返回最少需要几个数。同一个完全平方数可以重复拿很多次。比如 n 等于 10 时，可以拆成 9 + 1，最少只要 2 个就够了。

## 贪心为什么会翻车

你可以把这道题想成装修铺地砖，手头有面积为 1、4、9、16 的正方形地砖，每种随便拿，要拼出总面积 $n$ 且用的块数最少。

很多同学的第一直觉是贪心，每次挑一块不超过剩余面积的最大地砖铺上去。听着挺合理，但拿 12 来试试就立刻露馅了。

贪心会先拿一块 9，剩下的 3 只能用三块 1 来补，一共花了 4 块砖。可其实直接拿三块 4（也就是 `4 + 4 + 4`），只要 3 块砖就搞定了！

## 套进完全背包模型

贪心翻车的原因很直接，眼前贪爽拿了最大的平方数，留下的余数可能特别难凑。想要全局用料最少，咱们得把它当成一道标准的完全背包问题。

目标背包容量就是整数 $n$，可以无限次拿取的物品就是所有不超过 $n$ 的完全平方数 $1^2, 2^2, 3^2, \dots$，咱们的目标是恰好装满容量 $n$ 且物品个数最少。

我们定义 $dp[i]$ 表示凑出整数 $i$ 最少需要几个完全平方数，起点自然是 $dp[0] = 0$。任何正整数 $i$ 最差也能全拿 1 来凑，所以先给 $dp[i]$ 兜个底，初始化成 $i$。

## 枚举最后一个平方数

接下来怎么算 $dp[i]$ 呢？咱们试着枚举最后一步加上的平方数 $j^2$，只要满足 $j^2 \le i$ 都能尝试。

假如最后一步放了 $j^2$，那前面剩下的数值就是 $i - j^2$，而凑出它最少需要 $dp[i - j^2]$ 个数，合在一起就是 $dp[i - j^2] + 1$。

**在所有合法的 $j$ 里挑出最小值，就拿到了状态转移方程 $dp[i] = \min_{j^2 \le i}(dp[i - j^2] + 1)$。**

外层循环让 $i$ 从 1 慢慢算到 $n$，内层循环只需要让 $j$ 从 1 遍历到 $\lfloor \sqrt{i} \rfloor$。等这张表从小到大填完，$dp[n]$ 里装的就是全局最少个数。

## 手算推演示例

咱们用 $n = 6$ 从头手算一遍 `dp` 数组的变化。起步设好 $dp[0] = 0$。

算 $i = 1$ 时只能试 $1^2 = 1$，所以 $dp[1] = dp[0] + 1 = 1$。算 $i = 2$ 和 $i = 3$ 时，$2^2 = 4$ 已经超标了，只能老老实实全用 1，依次得出 $dp[2] = 2$ 和 $dp[3] = 3$。

到了 $i = 4$，试 $j = 1$ 会算出 $dp[3] + 1 = 4$，再试 $j = 2$（即 $2^2 = 4$）直接算出 $dp[0] + 1 = 1$，取更小的得到 $dp[4] = 1$。

继续看 $i = 5$，$j = 1$ 算出 $dp[4] + 1 = 2$，$j = 2$ 算出 $dp[1] + 1 = 2$，于是 $dp[5] = 2$。最后看 $i = 6$，$j = 1$ 给出 $dp[5] + 1 = 3$，$j = 2$ 给出 $dp[2] + 1 = 3$，最终定格在 $dp[6] = 3$，对应的就是 $4 + 1 + 1$。

**复杂度分析**: `O(n * sqrt(n))` / `O(n)` — 外层循环把整数 1 到 n 扫一遍，每个状态 i 的内层循环最多尝试 sqrt(i) 个平方数，总运算量约为 O(n * sqrt(n))。一维数组 dp 开了 n + 1 个格子，额外空间复杂度是 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def num_squares(n: int) -> int:
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        best = i
        j = 1
        while j * j <= i:
            cand = dp[i - j * j] + 1
            if cand < best:
                best = cand
            j += 1
        dp[i] = best
    return dp[n]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function numSquares(n) {
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    let best = i;
    for (let j = 1; j * j <= i; j++) {
      best = Math.min(best, dp[i - j * j] + 1);
    }
    dp[i] = best;
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function numSquares(n: number): number {
  const dp: number[] = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    let best = i;
    for (let j = 1; j * j <= i; j++) {
      best = Math.min(best, dp[i - j * j] + 1);
    }
    dp[i] = best;
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int numSquares(int n) {
        int[] dp = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            int best = i;
            for (int j = 1; j * j <= i; j++) {
                best = Math.min(best, dp[i - j * j] + 1);
            }
            dp[i] = best;
        }
        return dp[n];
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
    int numSquares(int n) {
        vector<int> dp(n + 1, 0);
        for (int i = 1; i <= n; ++i) {
            int best = i;
            for (int j = 1; j * j <= i; ++j) {
                best = min(best, dp[i - j * j] + 1);
            }
            dp[i] = best;
        }
        return dp[n];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func numSquares(n int) int {
	dp := make([]int, n+1)
	for i := 1; i <= n; i++ {
		best := i
		for j := 1; j*j <= i; j++ {
			cand := dp[i-j*j] + 1
			if cand < best {
				best = cand
			}
		}
		dp[i] = best
	}
	return dp[n]
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 除了动态规划之外，这道题还有更快的数学解法吗？**

有的，数论里的拉格朗日四平方和定理早就证明了，任何正整数最多只要 4 个平方数就能凑出来，答案只能是 1、2、3 或 4。配合勒让德三平方和定理判断 `4^k * (8m + 7)` 还能做到 `O(sqrt(n))`，但面试里建议先稳稳写出通用的 DP 或 BFS，数学定理当加分项提一嘴就够了。

**Q: 为什么这道题也能用广度优先搜索（BFS）来解？**

把每个剩余数字当成图里的一个节点，每减掉一个平方数就等于走过一条长度为 1 的边。从起点 `n` 出发按层向外扩散，BFS 第一次撞到节点 `0` 时经过的层数，天然就是最少步数。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

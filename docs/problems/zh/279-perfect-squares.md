# #279 完全平方数 (Perfect Squares)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/perfect-squares/](https://leetcode.cn/problems/perfect-squares/)

完全平方数问题可以抽象为最少物品数的完全背包动态规划，状态转移方程为 dp[i] = min(dp[i - j*j] + 1)。通过从小到大依次填表，算法能够在 O(n * sqrt(n)) 时间复杂度和 O(n) 空间复杂度内求得最少平方数个数。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n * sqrt(n))` | `O(n)` |

## 题目核心要求

给定一个正整数 n，请你用尽可能少的完全平方数（如 1、4、9、16 等）相加凑出 n，并返回所需完全平方数的最小个数。同一个完全平方数可以重复使用。例如当 n 为 10 时，10 可以拆成 9 + 1，最少只需要 2 个完全平方数。

遇到把一个数字拆成若干平方数之和的问题，很多人首先会尝试贪心策略：每次都挑一个不超过当前剩余值的最大平方数减掉。可惜这种做法很快就会翻车。以数字 12 为例，贪心会先选 9，剩下的 3 只能用三个 1 来凑，一共用了 4 个数；但真正最优的拆法其实是 4 + 4 + 4，只需要 3 个数。

贪心失效的根本原因在于，局部减去最大的平方数之后，剩下的余数可能会落入一个非常难凑的数值。为了让全局达到最优，我们可以把这道题看成一道标准的完全背包问题：目标容量是整数 $n$，可供无限次挑选的物品就是所有不超过 $n$ 的完全平方数 $1^2, 2^2, 3^2, \dots$，我们要找的是恰好装满容量 $n$ 所需的最少物品个数。

沿着这个思路，我们定义 $dp[i]$ 表示凑出整数 $i$ 所需的最少完全平方数个数，并设置起点 $dp[0] = 0$。对于任意正整数 $i$，凑出 $i$ 的最坏情况是全部使用 1，所以我们可以先把 $dp[i]$ 初始化为 $i$。接下来我们枚举最后一步加上的那个完全平方数 $j^2$（只要满足 $j^2 \le i$），如果最后一步用了 $j^2$，那么前面剩下的部分 $i - j^2$ 最少需要 $dp[i - j^2]$ 个数，合起来就是 $dp[i - j^2] + 1$。

我们在所有合法的 $j$ 中不断取最小值，就得到了核心状态转移方程 $dp[i] = \min_{j^2 \le i}(dp[i - j^2] + 1)$。外层循环让 $i$ 从 1 逐步增长到 $n$，内层循环只需要遍历 $j$ 从 1 到 $\lfloor \sqrt{i} \rfloor$。当外层循环结束时，$dp[n]$ 里面装的就是全局最优的最少个数。

## 手算推演示例

我们用 $n = 6$ 来完整手算一遍状态数组的变化。初始时 $dp[0] = 0$。当 $i = 1$ 时，只能尝试 $1^2 = 1$，因此 $dp[1] = dp[0] + 1 = 1$。同理，当 $i = 2$ 和 $i = 3$ 时，由于 $2^2 = 4$ 已经超过当前目标，它们都只能依赖 $1^2$，于是依次得到 $dp[2] = 2$ 和 $dp[3] = 3$。

当 $i = 4$ 时，我们可以尝试 $j = 1$ 得到 $dp[3] + 1 = 4$，再尝试 $j = 2$（即 $2^2 = 4$）得到 $dp[0] + 1 = 1$，取最小值后 $dp[4] = 1$。来到 $i = 5$ 时，$j = 1$ 给出 $dp[4] + 1 = 2$，$j = 2$ 给出 $dp[1] + 1 = 2$，于是 $dp[5] = 2$。最后看 $i = 6$，$j = 1$ 给出 $dp[5] + 1 = 3$，$j = 2$ 给出 $dp[2] + 1 = 3$，最终确定 $dp[6] = 3$（对应 $4 + 1 + 1$）。

**复杂度分析**: `O(n * sqrt(n))` / `O(n)` — 外层循环遍历整数 1 到 n，对于每个状态 i，内层循环最多枚举 sqrt(i) 个平方数，总运算次数约为 O(n * sqrt(n))；一维数组 dp 的长度为 n + 1，因此空间复杂度为 O(n)。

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

有的。根据数论中的拉格朗日四平方和定理，任何正整数最多只需要 4 个完全平方数就能表示，因此答案只可能是 1、2、3 或 4。借助勒让德三平方和定理判断 n 是否满足 4^k * (8m + 7) 的形式，可以把时间复杂度优化到 O(sqrt(n))。但在算法面试中，面试官通常更看重你能先稳妥写出通用的动态规划或广度优先搜索解法。

**Q: 为什么这道题也可以用广度优先搜索（BFS）来解？**

我们可以把剩余数值看作图中的节点，每次减去一个完全平方数相当于沿着一条权重为 1 的边走向下一个节点。从节点 n 出发，BFS 按层向外扩展，第一次抵达节点 0 时所走的层数就必然是最少步数。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

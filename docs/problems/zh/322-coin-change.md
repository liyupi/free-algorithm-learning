# #322 零钱兑换 (Coin Change)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/322-coin-change?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/322-coin-change?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/coin-change/](https://leetcode.cn/problems/coin-change/)

零钱兑换是最具代表性的完全背包求最值问题，核心递推式为 dp[a] = min(dp[a - c] + 1)。通过以 amount + 1 作为不可达哨兵并从小到大填表，算法以 O(n * amount) 时间与 O(amount) 空间精确求出最少硬币数。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n * amount)` | `O(amount)` |

## 题目核心要求

给定一组不同面额的硬币数组 coins 和一个非负目标金额 amount，每种面额的硬币都可以无限次使用。请你计算恰好凑出目标金额所需的最少硬币枚数；如果无论如何都凑不出来，则返回 -1。例如当硬币面额为 [1, 3, 4] 且目标金额为 6 时，选择两枚面额为 3 的硬币只需要 2 枚。

在日常生活中找零时，大家习惯了先拿最大面额的钞票，但这只是因为人民币或美元的面额设计恰好满足贪心性质。一旦把面额换成任意组合，贪心算法就会立刻出错。拿 `coins = [1, 3, 4]` 和目标金额 6 来检验，贪心会毫不犹豫先拿一枚 4，剩下的 2 只能靠两枚 1 补齐，总共花了 3 枚硬币；而实际上拿两枚 3 只需要 2 枚硬币。

既然局部最大不能保证全局最少，我们就需要用动态规划系统地考察每一种可达金额的最优方案。我们定义 $dp[a]$ 表示恰好凑出金额 $a$ 所需的最少硬币数。凑出 0 元当然不需要任何硬币，所以起点是 $dp[0] = 0$。对于从 1 到 $amount$ 的所有其他金额，我们一开始还不知道它们能不能被凑出来，于是把它们统一初始化为一个不可能达到的上限值 $amount + 1$（因为哪怕全用最小的 1 元硬币，最多也只需要 $amount$ 枚）。

接下来考虑如何求解某个金额 $a$ 的最少硬币数。我们可以枚举最后放入钱包的那一枚硬币面额 $c$。只要 $c \le a$，拿走这枚硬币后，剩余金额 $a - c$ 最少需要 $dp[a - c]$ 枚硬币，因此当前这条路径的总硬币数就是 $dp[a - c] + 1$。我们遍历所有可用硬币，在其中挑选最小值，状态转移方程就是 $dp[a] = \min_{c \le a}(dp[a - c] + 1)$。

用 $amount + 1$ 而不是无穷大或最大整数来当作不可达标记，是一个非常实用的工程技巧。它既能彻底避免 $INT\_MAX + 1$ 带来的整数溢出隐患，也能让无法凑出的状态在加 1 之后依然保持大于 $amount$。等整个一维数组从 1 填到 $amount$ 之后，我们只需要判断 $dp[amount]$ 是否仍然大于 $amount$：如果大于就说明无解返回 -1，否则直接返回 $dp[amount]$ 即可。

## 手算推演示例

我们来跟踪 `coins = [1, 3, 4]`、`amount = 6` 的填表全过程。上限哨兵值为 `7`，初始状态数组为 `[0, 7, 7, 7, 7, 7, 7]`。

计算金额 1 时，只有面额 1 可用，得到 $dp[1] = dp[0] + 1 = 1$。计算金额 2 时，同样只有面额 1 可用，得到 $dp[2] = dp[1] + 1 = 2$。来到金额 3，尝试面额 1 得到 $dp[2] + 1 = 3$，尝试面额 3 直接得到 $dp[0] + 1 = 1$，于是 $dp[3] = 1$。

继续看金额 4，尝试面额 1、3、4 分别给出 $dp[3] + 1 = 2$、$dp[1] + 1 = 2$ 和 $dp[0] + 1 = 1$，取最小值确定 $dp[4] = 1$。到金额 5 时，三种面额分别给出 $dp[4] + 1 = 2$、$dp[2] + 1 = 3$ 和 $dp[1] + 1 = 2$，于是 $dp[5] = 2$。最后看目标金额 6，面额 1 给出 $dp[5] + 1 = 3$，面额 3 给出 $dp[3] + 1 = 2$，面额 4 给出 $dp[2] + 1 = 3$。比较之后 $dp[6]$ 定格在 2，完美避开了贪心陷阱。

**复杂度分析**: `O(n * amount)` / `O(amount)` — 设硬币种类数为 n，外层循环遍历金额 1 到 amount，内层循环遍历所有 n 种硬币面额，因此时间复杂度为 O(n * amount)；一维 dp 数组占用 amount + 1 个单元，因此空间复杂度为 O(amount)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def coin_change(coins: list[int], amount: int) -> int:
    inf = amount + 1
    dp = [inf] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a and dp[a - coin] + 1 < dp[a]:
                dp[a] = dp[a - coin] + 1
    return -1 if dp[amount] > amount else dp[amount]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function coinChange(coins, amount) {
  const inf = amount + 1;
  const dp = new Array(amount + 1).fill(inf);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a && dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
      }
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function coinChange(coins: number[], amount: number): number {
  const inf = amount + 1;
  const dp: number[] = new Array(amount + 1).fill(inf);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a && dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
      }
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int coinChange(int[] coins, int amount) {
        int inf = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, inf);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int coin : coins) {
                if (coin <= a && dp[a - coin] + 1 < dp[a]) {
                    dp[a] = dp[a - coin] + 1;
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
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
    int coinChange(vector<int>& coins, int amount) {
        int inf = amount + 1;
        vector<int> dp(amount + 1, inf);
        dp[0] = 0;
        for (int a = 1; a <= amount; ++a) {
            for (int coin : coins) {
                if (coin <= a) {
                    dp[a] = min(dp[a], dp[a - coin] + 1);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func coinChange(coins []int, amount int) int {
	inf := amount + 1
	dp := make([]int, amount+1)
	for i := 1; i <= amount; i++ {
		dp[i] = inf
	}
	for a := 1; a <= amount; a++ {
		for _, coin := range coins {
			if coin <= a && dp[a-coin]+1 < dp[a] {
				dp[a] = dp[a-coin] + 1
			}
		}
	}
	if dp[amount] > amount {
		return -1
	}
	return dp[amount]
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 外层循环遍历金额、内层遍历硬币，和反过来遍历有什么区别？**

在求最少硬币数时，两种遍历顺序得到的最终答案完全一样，因为取最小值操作不在乎组合顺序。但只要题目改成求「凑出目标金额的组合总数」（零钱兑换 II），就必须外层遍历硬币、内层正序遍历金额，否则会把 [1, 2] 和 [2, 1] 重复算成两种方案。

**Q: 如果面试官追问怎么输出具体用了哪几枚硬币，该怎么扩展代码？**

我们可以额外开一个长度为 amount + 1 的数组 lastCoin，每当 dp[a] 被某枚硬币 coin 成功刷新更小时，就顺手记录 lastCoin[a] = coin。填表结束后，只要从 amount 出发不断减去 lastCoin[curr] 直到回到 0，就能还原出完整的硬币清单。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

# #322 零钱兑换 (Coin Change)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/322-coin-change?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/322-coin-change?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/coin-change/](https://leetcode.cn/problems/coin-change/)

零钱兑换是最经典的完全背包求最少个数问题，核心递推式是 dp[a] = min(dp[a - c] + 1)，拿 amount + 1 当哨兵防溢出，O(n * amount) 时间和 O(amount) 空间一次算清。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n * amount)` | `O(amount)` |

## 题目核心要求

给你一组不同面额的硬币数组 coins 和一个非负目标金额 amount，每种硬币都可以无限次取用。请你算出恰好凑出目标金额最少需要几枚硬币，如果怎么拼都凑不出来就返回 -1。比如硬币是 [1, 3, 4]、目标金额是 6 时，拿两枚 3 元只要 2 枚就够了。

## 贪心找零为什么失灵

平时鱼皮在楼下买东西找零，收银员肯定先抓大额钞票再补零钱，这一套在我们手里几乎从不出错。

但那是因为人民币和美元的面额本身就是特意设计过的。一旦题目给出任意面额组合，比如 `coins = [1, 3, 4]` 要凑 6 元，贪心会傻傻地先拿一枚 4 元，剩下 2 元只能补两枚 1 元，白白花了 3 枚硬币，而直接拿两枚 3 元明明只要 2 枚。

## 从小到大填表

既然只顾着抓最大面额靠不住，我们就老老实实用动态规划，把从 0 元到 $amount$ 元的最优凑法从小到大全算一遍。

我们定义 $dp[a]$ 表示恰好凑出金额 $a$ 所需的最少硬币枚数。凑出 0 元当然 1 枚都不用，所以起点稳稳设成 $dp[0] = 0$。

至于从 1 到 $amount$ 的其他金额，一开始还不知道能不能凑成，咱们先把它们全填成一个肯定不可能达到的上限值 $amount + 1$。就算全用最小的 1 元硬币，凑出 $amount$ 最多也才用 $amount$ 枚，所以 $amount + 1$ 用来当「暂时凑不出来」的哨兵刚刚好。

## 枚举最后一枚硬币

想求金额 $a$ 的最少硬币数，咱们只要试遍每一枚面额不超过 $a$ 的硬币 $c$，假设它就是最后放进钱包的那一枚。

拿走这枚面额 $c$ 的硬币后，前面剩下的金额 $a - c$ 最少需要 $dp[a - c]$ 枚，加上手头这 1 枚就是 $dp[a - c] + 1$。

**在所有能用的硬币里挑出最小结果，状态转移方程就是 $dp[a] = \min_{c \le a}(dp[a - c] + 1)$。**

这里特意用 $amount + 1$ 当哨兵，没有直接上整型最大值 `INT_MAX`，其实藏着个很实用的工程习惯。这么做能彻底避开 `INT_MAX + 1` 溢出的坑，而且无解的状态加完 1 依然大于 $amount$。等整张表填完，只要看 $dp[amount]$ 是不是还大于 $amount$，大于就说明无解返回 -1，否则直接返回 $dp[amount]$。

## 手算推演示例

咱们拿 `coins = [1, 3, 4]`、`amount = 6` 完整走一遍填表过程。上限哨兵是 `7`，数组一开场长成 `[0, 7, 7, 7, 7, 7, 7]`。

算金额 1 时只有面额 1 能用，得出 $dp[1] = dp[0] + 1 = 1$。算金额 2 时同样只够用面额 1，得出 $dp[2] = dp[1] + 1 = 2$。来到金额 3，试面额 1 是 $dp[2] + 1 = 3$，试面额 3 直接就是 $dp[0] + 1 = 1$，所以 $dp[3] = 1$。

接着算金额 4，试遍面额 1、3、4 分别算出 $dp[3] + 1 = 2$、$dp[1] + 1 = 2$ 和 $dp[0] + 1 = 1$，取最小得到 $dp[4] = 1$。到金额 5 时，三种面额分别给出 2、3、2，于是 $dp[5] = 2$。

最后冲刺目标金额 6，面额 1 给出 $dp[5] + 1 = 3$，面额 3 给出 $dp[3] + 1 = 2$，面额 4 给出 $dp[2] + 1 = 3$。比完大小，$dp[6]$ 稳稳落在了 2，漂亮躲开贪心陷阱。

**复杂度分析**: `O(n * amount)` / `O(amount)` — 设硬币种类数为 n，外层循环遍历金额 1 到 amount，内层循环检查全部 n 种硬币，所以时间复杂度是 O(n * amount)。一维 dp 数组只占了 amount + 1 个位置，额外空间复杂度是 O(amount)。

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

**Q: 外层循环遍历金额、内层遍历硬币，和反过来写有什么区别？**

只求最少硬币数时，两种顺序算出来的答案完全一样，因为取最小值压根不在乎硬币顺序。但只要题目改成求「凑出目标金额的组合总数」（零钱兑换 II），就必须外层遍历硬币、内层正序遍历金额，不然会把 `[1, 2]` 和 `[2, 1]` 重复算成两种方案。

**Q: 如果面试官追问怎么打印具体用了哪几枚硬币，代码该怎么改？**

多开一个长度为 `amount + 1` 的数组 `lastCoin`，每次某枚硬币 `coin` 让 `dp[a]` 变小了，就顺手记下 `lastCoin[a] = coin`。填完表之后，从 `amount` 出发一路减去 `lastCoin[curr]` 直到退回 0，就能把完整硬币清单倒推出来。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

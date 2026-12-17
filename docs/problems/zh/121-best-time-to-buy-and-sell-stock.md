# #121 买卖股票的最佳时机 (Best Time to Buy and Sell Stock)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/121-best-time-to-buy-and-sell-stock?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/121-best-time-to-buy-and-sell-stock?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/)

买卖股票的最佳时机只需单趟遍历数组，实时维护截至当天的历史最低买入价 minPrice 并用当前价差刷新最大利润 maxProfit，以 O(n) 时间与 O(1) 空间轻松替代 O(n²) 的两两枚举。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | greedy | `O(n)` | `O(1)` |

## 题目核心要求

给定一只股票连续多天的收盘价格数组，你最多只能完成一次买入和一次卖出，并且买入日期必须严格早于卖出日期。请你算出能够获得的最大利润；如果价格一路下跌无利可图，则返回 0。

如果枚举所有「第 i 天买、第 j 天卖（i < j）」的日期组合并计算差价，双重循环需要花费 O(n²) 时间，面对十万天的历史行情数据很快就会超时。而且你会发现这种暴力枚举里充斥着大量毫无意义的重复比较。

让我们换个最贴近直觉的思路：假设你已经决定必须在第 j 天把股票卖掉，为了赚到最多的钱，你会希望自己是在第 j 天之前的哪一天买入的？答案不言而喻——当然是第 j 天之前**价格最低**的那一天！我们完全不需要知道前面每一天的具体价格，只需要牢牢记住「截至今天为止见过的历史最低价 minPrice」就足够了。

沿着这个思路，整道题瞬间浓缩成一次从左到右的线性遍历。我们先初始化 minPrice 为无穷大（或者第一天的价格），maxProfit 为 0。每走到新的一天 price 时，如果今天的价格比历史最低价还便宜，我们就立刻把 minPrice 更新成今天的价格，相当于把未来的理想买入点前移到今天这个更划算的低谷；否则我们就试算「按历史最低价买入、在今天卖出」能赚到的差价 price - minPrice，如果它超越了之前的 maxProfit，就顺手刷新最高利润。

这道题同时还是状态机动态规划的绝佳入门模型：把每天的状态看成「尚未卖出前的最低持仓成本」和「已卖出后的最高现金收益」，单趟贪心维护的两个变量恰好就是状态压缩后的两个 DP 状态，既满足了买入必在卖出之前的时序约束，又把时间和空间压到了理论极限。

## 手算推演示例

我们用六天的股价 [9, 4, 6, 2, 8, 5] 来逐步演练。初始设定 minPrice = Infinity、maxProfit = 0。

第 0 天股价为 9，低于无穷大，minPrice 更新为 9，利润仍为 0。第 1 天股价跌至 4，刷新历史最低价 minPrice = 4，利润保持 0。第 2 天股价回升到 6，高于当前最低价 4，卖出可赚 6 - 4 = 2，maxProfit 刷新为 2。

第 3 天股价进一步探底到 2，再次刷新历史最低价 minPrice = 2，但此时之前已经锁定的最大利润 2 不会丢失。第 4 天股价冲高到 8，与最低买入价 2 形成 8 - 2 = 6 的丰厚差价，maxProfit 刷新为 6。第 5 天股价回落至 5，差价 5 - 2 = 3 小于 6，maxProfit 保持不变。遍历结束，最终返回最大利润 6。

**复杂度分析**: `O(n)` / `O(1)` — 只需单趟遍历价格数组一次，每天执行常数次比较与减法运算，时间复杂度严格为 O(n)。全过程仅维护 minPrice 和 maxProfit 两个标量，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def max_profit(prices: list[int]) -> int:
    min_price = float("inf")
    best_profit = 0

    for price in prices:
        if price < min_price:
            min_price = price
        elif price - min_price > best_profit:
            best_profit = int(price - min_price)
    return best_profit
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxProfit(prices) {
  let minPrice = Infinity;
  let bestProfit = 0;

  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price;
    } else if (price - minPrice > bestProfit) {
      bestProfit = price - minPrice;
    }
  }
  return bestProfit;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function maxProfit(prices: number[]): number {
  let minPrice = Infinity;
  let bestProfit = 0;

  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price;
    } else if (price - minPrice > bestProfit) {
      bestProfit = price - minPrice;
    }
  }
  return bestProfit;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int bestProfit = 0;

        for (int price : prices) {
            if (price < minPrice) {
                minPrice = price;
            } else if (price - minPrice > bestProfit) {
                bestProfit = price - minPrice;
            }
        }
        return bestProfit;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <climits>
#include <vector>
using namespace std;

class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int minPrice = INT_MAX;
        int bestProfit = 0;

        for (int price : prices) {
            if (price < minPrice) {
                minPrice = price;
            } else if (price - minPrice > bestProfit) {
                bestProfit = price - minPrice;
            }
        }
        return bestProfit;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "math"

func maxProfit(prices []int) int {
	minPrice := math.MaxInt
	bestProfit := 0

	for _, price := range prices {
		if price < minPrice {
			minPrice = price
		} else if price-minPrice > bestProfit {
			bestProfit = price - minPrice
		}
	}
	return bestProfit
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果允许不限次数地反复买卖股票（第 122 题），思路会怎么变化？**

在允许多次交易且无手续费的情况下，我们不再需要寻找全局单次最低谷和最高峰，而是只要相邻两天中后一天比前一天涨价，就把这段正收益 prices[i] - prices[i - 1] 直接收入囊中，累加所有上涨段即可拿到全局最大利润。

**Q: 如果输入数组只有一个元素，或者价格严格递减，代码会返回负数吗？**

绝不会。因为 bestProfit 初始值设为 0，并且代码只在 price - minPrice 严格大于 bestProfit 时才会更新它。如果价格一路下跌或者只有一天，最差结果就是选择「完全不交易」，稳稳返回 0。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

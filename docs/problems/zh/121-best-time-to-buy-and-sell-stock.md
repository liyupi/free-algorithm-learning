# #121 买卖股票的最佳时机 (Best Time to Buy and Sell Stock)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/121-best-time-to-buy-and-sell-stock?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/121-best-time-to-buy-and-sell-stock?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/)

买卖股票的最佳时机只需要从左到右走一遍数组，一边记下截至今天的历史最低买入价 minPrice，一边拿当前差价刷新最大利润 bestProfit，用 O(n) 时间和 O(1) 空间替代 O(n²) 两两枚举。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | greedy | `O(n)` | `O(1)` |

## 题目核心要求

给你一只股票连续多天的收盘价数组，你最多只能买一次、卖一次，而且必须先买后卖。请你算出最多能赚多少钱，如果股价一路跌没法赚钱，就返回 0。

## 站在卖出那天往回看

鱼皮某天复盘一只股票这几年的收盘价，忍不住感慨「要是能穿越回去只买卖一次，我最多能赚多少？」

最直白的双重循环枚举所有「第 `i` 天买、第 `j` 天卖」组合要花 $O(n^2)$，十万天行情直接跑超时，而且做了海量重复比较。

换个超级符合直觉的角度想一下。假设你铁了心就在今天（第 `j` 天）把股票卖掉，那为了赚得最多，你肯定希望自己当初买在今天之前**价格最低**的那一天！

**我们根本不需要记住前面每一天的价格，只需要盯紧「截至今天见过的历史最低价 `minPrice`」就够了。**

## 边走边记最低价和最高利润

按这个思路，整道题瞬间变成一趟从左到右的轻松遍历。开头把 `minPrice` 设成无穷大，`bestProfit` 设成 `0`。

每天看到新股价 `price`，只做两选一的判断。如果今天比历史最低价还便宜，立马更新 `minPrice = price`，相当于把以后卖出的最佳抄底点更新到今天。

否则，说明今天高于历史最低价，我们就试算「历史最低点买、今天卖」能赚到的差价 `price - minPrice`，要是比 `bestProfit` 还高，就顺手刷新最高利润。

## 它也是状态机 DP 原型

顺便提一句，这道题刚好是股票系列动态规划的入门敲门砖。你把每天的状态看成「还没卖出的最低持股成本」和「卖出后的最高现金收益」，这趟贪心维护的两个变量，正好就是压缩掉数组后的两个 DP 状态，既守住了先买后卖的时间顺序，又把时间和空间压到了极致。

## 手算推演示例

看这组 6 天的股价 `[9, 4, 6, 2, 8, 5]`，开头设 `minPrice = Infinity`、`bestProfit = 0`。

第 `0` 天股价 `9`，刷新 `minPrice = 9`，利润保持 `0`。第 `1` 天跌到 `4`，刷新 `minPrice = 4`，利润还是 `0`。第 `2` 天涨回 `6`，按历史最低 `4` 买入能赚 `6 - 4 = 2`，`bestProfit` 更新成 `2`。

第 `3` 天股价砸到新低 `2`，刷新 `minPrice = 2`，不过之前已经赚到的 `bestProfit = 2` 稳稳留着不会丢。

第 `4` 天一口气冲到 `8`，减去最低价 `2` 拿到差价 `6`，`bestProfit` 刷新成 `6`！第 `5` 天回落到 `5`，差价 `5 - 2 = 3` 没超过 `6`，保持不变。走完收工，返回最大利润 `6`。

**复杂度分析**: `O(n)` / `O(1)` — 只需要从左到右扫描一次股价数组，每天做常数次比较和减法，时间复杂度严格是 O(n)。全程只保存 minPrice 和 bestProfit 两个变量，额外空间复杂度为 O(1)。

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

**Q: 要是允许不限次数反复买卖股票（第 122 题），做法会怎么变？**

允许无限次买卖且没手续费时，压根不用找全局最低谷和最高峰。只要今天比昨天贵，就把这段上涨差价 `prices[i] - prices[i - 1]` 直接收进兜里，把所有正收益加在一起就是全局最大利润。

**Q: 要是只有一天行情，或者股价一直跌，代码会不会返回负数？**

绝对不会。因为 `bestProfit` 一开始就设成 `0`，只有算出来的 `price - minPrice` 严格大于 `bestProfit` 才会更新它。行情一路往下掉的话，大不了「躺平不买」，稳稳返回 `0`。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

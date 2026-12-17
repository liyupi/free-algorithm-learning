# #121 Best Time to Buy and Sell Stock (买卖股票的最佳时机)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/121-best-time-to-buy-and-sell-stock?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/121-best-time-to-buy-and-sell-stock?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/best-time-to-buy-and-sell-stock/](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)

Best Time to Buy and Sell Stock makes a single pass tracking the lowest price seen so far and updating the best profit at each day, improving O(n²) pair enumeration to O(n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | greedy | `O(n)` | `O(1)` |

## Original Summary

Given an array of daily stock prices, compute the maximum profit achievable from at most one buy followed by one later sell, returning 0 if no profitable transaction exists.

Testing every pair of days (buy on day i, sell on day j with i < j) takes O(n²) time and performs countless redundant comparisons.

A single question immediately collapses the problem to O(n): if you decide to sell on day j, which earlier day would give you the highest profit? Always the day before j with the **lowest price**. You never need to revisit every prior price—keeping track of the running minimum price seen so far is completely sufficient.

Initialize minPrice to Infinity and maxProfit to 0, then walk through the prices once from left to right. On each day, if the current price dips below minPrice, record it as the new lowest buying opportunity for future days; otherwise compute price - minPrice and update maxProfit whenever this trade beats our previous best.

Viewed through the lens of state-machine DP, those two scalar variables correspond directly to the optimal cost of holding one share and the optimal cash after selling once—enforcing the buy-before-sell timeline automatically in O(n) time and O(1) space.

## Fresh Dry-Run Example

Let us trace prices = [9, 4, 6, 2, 8, 5] with minPrice = Infinity and maxProfit = 0.

Day 0 (price 9) lowers minPrice to 9. Day 1 (price 4) lowers minPrice to 4. Day 2 (price 6) yields a profit of 6 - 4 = 2, updating maxProfit to 2.

Day 3 (price 2) lowers minPrice again to 2 without erasing our best profit so far. Day 4 (price 8) produces a gain of 8 - 2 = 6, pushing maxProfit to 6. Day 5 (price 5) gives 5 - 2 = 3, leaving maxProfit unchanged. The pass ends and returns 6.

**Complexity**: `O(n)` / `O(1)` — A single linear pass performs O(1) work per day for O(n) time, while storing only two scalar variables (minPrice and maxProfit) for O(1) space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: How does the strategy change if unlimited transactions are allowed (LC 122)?**

With unlimited transactions and no fees, you simply capture every positive day-over-day increase max(0, prices[i] - prices[i - 1])—collecting every upward slope sums to the exact global optimum.

**Q: Can the function ever return a negative profit on a single-day or strictly falling market?**

Never. Because bestProfit starts at 0 and only updates when price - minPrice exceeds it, declining markets or one-day arrays naturally choose not to trade and return 0.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

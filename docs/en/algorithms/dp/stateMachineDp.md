# State-Machine DP (股票 / 状态机 DP)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

State-Machine DP models constrained sequential decisions—such as holding a stock, staying in cash, or waiting through a cooldown—as a finite set of explicit states connected by legal transitions with reward or cost weights.

When rules forbid consecutive actions, impose cooldown days, charge transaction fees, or cap total trades at k, a single scalar dp[i] cannot remember yesterday's status. Splitting that status into explicit state nodes sweeps all 6 classic Stock Trading problems and House Robber variants under one template, typically in O(n) time and O(1) or O(k) space.

Production systems use the exact same state-transition framework for cloud instance start/stop scheduling, battery peak-shaving arbitrage, rate-limit backoff modeling, and Hidden Markov Model Viterbi decoding.

Remember one habit above all else: draw the state nodes and legal arrows first, then read every recurrence directly off the incoming arrows to each node.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n)` | `O(1)` | `O(n)` |

![State-Machine DP Whiteboard Diagram](../../../../assets/whiteboard/stateMachineDp-en.jpg)

## Understanding State-Machine DP Through Trading Status Cards

Imagine building a simplified stock-trading simulator where each day reveals a price `prices[i]`. You may hold **at most 1 share** at a time, you must sell before buying again, and selling triggers a mandatory 1-day cooldown before your next purchase.

A plain 1D array `dp[i]` meaning "max profit on day `i`" immediately gets stuck: looking only at a single scalar `dp[i - 1]`, you cannot tell whether you currently own a share or whether you are locked in cooldown today.

**State-Machine DP** resolves this cleanly by turning every distinct legal status into its own explicit state node and connecting them with directed transition arrows.

For **Best Time to Buy and Sell Stock with Cooldown (LC 309)**, you end every day in exactly one of three states:
- **`hold`**: holding 1 share (either kept from yesterday's `prevHold`, or bought today from yesterday's `prevRest - price`).
- **`sold`**: sold your share today (only reachable from yesterday's `prevHold + price`).
- **`rest`**: holding no share and eligible to buy tomorrow (either stayed resting `prevRest`, or finished cooldown after yesterday's `prevSold`).

Reading the incoming arrows gives all three recurrences straight off the diagram:

$$\text{hold} = \max(\text{prevHold}, \; \text{prevRest} - \text{price})$$

$$\text{sold} = \text{prevHold} + \text{price}$$

$$\text{rest} = \max(\text{prevRest}, \; \text{prevSold})$$

## Step-by-Step 5-Day Cooldown Trace

Let's trace `prices = [1, 2, 3, 0, 2]`, initializing day `0` with `hold = -1`, `sold = -∞`, and `rest = 0`:

![Price path (1, 2, 3, 0, 2) showing how the day-1 sell branch buys the dip at 0 on day 3 to reach max profit 3](../../../../assets/whiteboard/stateMachineDp-cooldown-trace-en.jpg)

| Day `i` | Price `p` | `hold` | `sold` | `rest` | Key Takeaway |
| --- | --- | --- | --- | --- | --- |
| Day 0 | `1` | `-1` | `-∞` | `0` | Buy at 1 or wait with 0 |
| Day 1 | `2` | `-1` | `1` | `0` | Selling day-0 share yields +1 |
| Day 2 | `3` | `-1` | `2` | `1` | Selling at 3 yields +2; day-1 sale exits cooldown into rest = 1 |
| Day 3 | `0` | `1` | `-1` | `2` | Branch that sold on day 1 buys at 0 -> hold = 1! |
| Day 4 | `2` | `1` | `3` | `2` | Selling that share at 2 reaches max profit 3! |

The final answer is `max(sold, rest) = 3`. Notice how the state machine silently preserves the day-1-sell branch so it can buy the dip at `0` on day 3 and overtake the greedy day-2 sale!

## Sweeping All 6 Stock Problems & House Robber With One Table

| Problem | Constraint | State Design | Time | Space |
| --- | --- | --- | --- | --- |
| Stock I (LC 121) | At most 1 transaction | `hold / cash` (or min price) | $O(n)$ | $O(1)$ |
| Stock II (LC 122) | Unlimited transactions | `hold / cash` | $O(n)$ | $O(1)$ |
| With Fee (LC 714) | Unlimited + fee per trade | Subtract `fee` on sell/buy | $O(n)$ | $O(1)$ |
| With Cooldown (LC 309) | 1-day rest after selling | 3 states: `hold / sold / rest` | $O(n)$ | $O(1)$ |
| At Most 2 / `k` (LC 123 / 188) | Transaction cap `k` | `buy[1..k]`, `sell[1..k]` | $O(nk)$ | $O(k)$ |
| House Robber (LC 198) | No adjacent houses | 2 states: `rob / skip` | $O(n)$ | $O(1)$ |

## Real-World Engineering Scenarios Powered by State-Machine DP

**Cloud & GPU instance scheduling** models nodes across `running`, `warming`, and `stopped` states with cold-start penalties to plan cost-optimal auto-scaling schedules over diurnal traffic curves.

**Grid-scale battery peak-shaving arbitrage** optimizes charge, discharge, idle, and thermal-cooldown decisions across 96 daily pricing intervals under wear-and-tear fees.

**Circuit-breaker & retry backoff evaluation** replays production traffic traces across `healthy`, `half-open`, and `open-cooldown` states to calibrate resilience policies.

**HMM Viterbi Decoding** generalizes the exact same finite-state recurrence to arbitrary `K`-state transition matrices powering speech recognition, POS tagging, and 5G error-correcting decoders.

## State-Machine DP vs. Greedy and Tree DP

While unlimited fee-free Stock II (LC 122) happens to match a simple greedy sum of positive daily deltas, adding any cooldown, fee, or transaction cap `k` breaks local greediness immediately—see [DP vs. Greedy](https://algo.codefather.cn/en/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for the decision criteria. And when linear adjacency rules move onto a tree (House Robber III), the exact same `[skip, take]` state card plugs straight into [Tree DP](https://algo.codefather.cn/en/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Cooldown 3-State DP, Then Generalize to k Transactions + Fee

### 1. Cooldown Stock Trading With Snapshot Safety (LC 309)

Always snapshot yesterday's states (`prevHold`, `prevSold`, `prevRest`) before computing today's values so you never accidentally mix today's newly overwritten `hold` into today's `sold`.

![Using yesterday's state snapshots to prevent today's newly overwritten hold from corrupting today's sold](../../../../assets/whiteboard/stateMachineDp-sync-update-en.jpg)

#### 💻 3-State Machine for Stock Trading With Cooldown (LC 309, O(1) Space)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def max_profit_with_cooldown(prices: List[int]) -> int:
    if len(prices) <= 1:
        return 0
    hold = -prices[0]
    sold = float("-inf")
    rest = 0
    for p in prices[1:]:
        prev_hold, prev_sold, prev_rest = hold, sold, rest
        hold = max(prev_hold, prev_rest - p)
        sold = prev_hold + p
        rest = max(prev_rest, prev_sold)
    return int(max(sold, rest))


if __name__ == "__main__":
    assert max_profit_with_cooldown([1, 2, 3, 0, 2]) == 3
    assert max_profit_with_cooldown([5, 4, 3, 1]) == 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 状态机 DP：买卖股票含一天冷冻期（LC 309）
// 三个状态：hold（收盘持股）、sold（今日刚卖）、rest（空仓且明日可买）
function maxProfitWithCooldown(prices) {
  if (prices.length <= 1) return 0;

  let hold = -prices[0];
  let sold = Number.NEGATIVE_INFINITY;
  let rest = 0;

  for (let i = 1; i < prices.length; i++) {
    const p = prices[i];
    // 先保存昨日快照，杜绝同一天状态互相覆盖
    const prevHold = hold;
    const prevSold = sold;
    const prevRest = rest;

    hold = Math.max(prevHold, prevRest - p);
    sold = prevHold + p;
    rest = Math.max(prevRest, prevSold);
  }

  return Math.max(sold, rest);
}

// 运行演示与自测校验
console.log("样例 [1, 2, 3, 0, 2] 最大利润:", maxProfitWithCooldown([1, 2, 3, 0, 2]));
console.log("持续下跌 [5, 4, 3, 1] 最大利润:", maxProfitWithCooldown([5, 4, 3, 1]));

const ok =
  maxProfitWithCooldown([1, 2, 3, 0, 2]) === 3 &&
  maxProfitWithCooldown([1]) === 0 &&
  maxProfitWithCooldown([5, 4, 3, 1]) === 0 &&
  maxProfitWithCooldown([1, 4, 2, 7]) === 6 &&
  maxProfitWithCooldown([2, 1, 4]) === 3;
console.log(ok ? "✅ 冷冻期三状态机 DP 全部自测通过" : "❌ 自测失败，请检查状态快照更新");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxProfitWithCooldown(prices: number[]): number {
  if (prices.length <= 1) return 0;

  let hold = -prices[0];
  let sold = Number.NEGATIVE_INFINITY;
  let rest = 0;

  for (let i = 1; i < prices.length; i++) {
    const p = prices[i];
    const prevHold = hold;
    const prevSold = sold;
    const prevRest = rest;

    hold = Math.max(prevHold, prevRest - p);
    sold = prevHold + p;
    rest = Math.max(prevRest, prevSold);
  }
  return Math.max(sold, rest);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class StockCooldownDP {
    public static int maxProfit(int[] prices) {
        if (prices.length <= 1) return 0;
        int hold = -prices[0];
        int sold = Integer.MIN_VALUE / 2;
        int rest = 0;

        for (int i = 1; i < prices.length; i++) {
            int p = prices[i];
            int prevHold = hold, prevSold = sold, prevRest = rest;
            hold = Math.max(prevHold, prevRest - p);
            sold = prevHold + p;
            rest = Math.max(prevRest, prevSold);
        }
        return Math.max(sold, rest);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <limits>
#include <vector>

int maxProfitWithCooldown(const std::vector<int>& prices) {
    if (prices.size() <= 1) return 0;
    int hold = -prices[0];
    int sold = std::numeric_limits<int>::min() / 2;
    int rest = 0;

    for (size_t i = 1; i < prices.size(); ++i) {
        int p = prices[i];
        int prevHold = hold, prevSold = sold, prevRest = rest;
        hold = std::max(prevHold, prevRest - p);
        sold = prevHold + p;
        rest = std::max(prevRest, prevSold);
    }
    return std::max(sold, rest);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

func maxProfitWithCooldown(prices []int) int {
	if len(prices) <= 1 {
		return 0
	}
	hold := -prices[0]
	sold := math.MinInt32 / 2
	rest := 0
	for i := 1; i < len(prices); i++ {
		p := prices[i]
		prevHold, prevSold, prevRest := hold, sold, rest
		if prevRest-p > prevHold {
			hold = prevRest - p
		} else {
			hold = prevHold
		}
		sold = prevHold + p
		if prevSold > prevRest {
			rest = prevSold
		} else {
			rest = prevRest
		}
	}
	if sold > rest {
		return sold
	}
	return rest
}
```

</details>


### 2. Unified k-Transaction + Fee Engine (LC 188 / 123 / 121 / 714)

One key production optimization: each completed trade needs at least 2 days (buy + sell), so whenever `k >= Math.floor(n / 2)`, the cap can never bind—immediately switch to the $O(n)$ time, $O(1)$ space unlimited-trade fast path to prevent memory blowups on huge `k`.

#### 💻 Unified k-Transaction + Fee Stock Engine (LC 121/122/123/188/714)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def max_profit_k_trades(prices: List[int], k: int, fee: int = 0) -> int:
    n = len(prices)
    if n <= 1 or k <= 0:
        return 0
    if k >= n // 2:
        hold, cash = -prices[0], 0
        for p in prices[1:]:
            hold, cash = max(hold, cash - p), max(cash, hold + p - fee)
        return cash

    buy = [float("-inf")] * (k + 1)
    sell = [0] * (k + 1)
    for p in prices:
        for t in range(k, 0, -1):
            sell[t] = max(sell[t], buy[t] + p - fee)
            buy[t] = max(buy[t], sell[t - 1] - p)
    return int(sell[k])


if __name__ == "__main__":
    assert max_profit_k_trades([3, 3, 5, 0, 0, 3, 1, 4], 2) == 6
    assert max_profit_k_trades([1, 3, 2, 8, 4, 9], 1000, 2) == 8
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 通用状态机引擎：支持最多 k 笔交易 + 每笔手续费 fee
function maxProfitKTrades(prices, k, fee = 0) {
  const n = prices.length;
  if (n <= 1 || k <= 0) return 0;

  // 关键剪枝：最多只能做 floor(n / 2) 次买卖，超出则退化为无限次 O(1) 空间快路径
  if (k >= Math.floor(n / 2)) {
    let hold = -prices[0];
    let cash = 0;
    for (let i = 1; i < n; i++) {
      const prevHold = hold;
      const prevCash = cash;
      hold = Math.max(prevHold, prevCash - prices[i]);
      cash = Math.max(prevCash, prevHold + prices[i] - fee);
    }
    return cash;
  }

  // buy[t]：完成第 t 笔买入后持股的最大利润；sell[t]：完成第 t 笔卖出后的最大利润
  const buy = new Array(k + 1).fill(Number.NEGATIVE_INFINITY);
  const sell = new Array(k + 1).fill(0);

  for (const p of prices) {
    // 倒序更新 t = k..1，确保同日严格依赖前置交易状态
    for (let t = k; t >= 1; t--) {
      sell[t] = Math.max(sell[t], buy[t] + p - fee);
      buy[t] = Math.max(buy[t], sell[t - 1] - p);
    }
  }
  return sell[k];
}

// 一次性验证全部 5 道经典 LeetCode 股票题场景
const lc121 = maxProfitKTrades([7, 1, 5, 3, 6, 4], 1, 0);
const lc122 = maxProfitKTrades([7, 1, 5, 3, 6, 4], 1000000, 0);
const lc123 = maxProfitKTrades([3, 3, 5, 0, 0, 3, 1, 4], 2, 0);
const lc188 = maxProfitKTrades([3, 2, 6, 5, 0, 3], 2, 0);
const lc714 = maxProfitKTrades([1, 3, 2, 8, 4, 9], 1000000, 2);

console.log("LC 121 (k=1):", lc121, "LC 122 (无限):", lc122, "LC 123 (k=2):", lc123);
console.log("LC 188 (k=2):", lc188, "LC 714 (fee=2):", lc714);

const ok = lc121 === 5 && lc122 === 7 && lc123 === 6 && lc188 === 7 && lc714 === 8;
console.log(ok ? "✅ 通用 k 次交易与手续费状态机全部自测通过" : "❌ 自测失败，请检查状态转移与剪枝");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxProfitKTrades(prices: number[], k: number, fee = 0): number {
  const n = prices.length;
  if (n <= 1 || k <= 0) return 0;

  if (k >= Math.floor(n / 2)) {
    let hold = -prices[0];
    let cash = 0;
    for (let i = 1; i < n; i++) {
      const prevHold = hold;
      const prevCash = cash;
      hold = Math.max(prevHold, prevCash - prices[i]);
      cash = Math.max(prevCash, prevHold + prices[i] - fee);
    }
    return cash;
  }

  const buy = new Array<number>(k + 1).fill(Number.NEGATIVE_INFINITY);
  const sell = new Array<number>(k + 1).fill(0);

  for (const p of prices) {
    for (let t = k; t >= 1; t--) {
      sell[t] = Math.max(sell[t], buy[t] + p - fee);
      buy[t] = Math.max(buy[t], sell[t - 1] - p);
    }
  }
  return sell[k];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class StockKTradesDP {
    public static int maxProfit(int[] prices, int k, int fee) {
        int n = prices.length;
        if (n <= 1 || k <= 0) return 0;
        if (k >= n / 2) {
            int hold = -prices[0], cash = 0;
            for (int i = 1; i < n; i++) {
                int prevHold = hold, prevCash = cash;
                hold = Math.max(prevHold, prevCash - prices[i]);
                cash = Math.max(prevCash, prevHold + prices[i] - fee);
            }
            return cash;
        }
        int[] buy = new int[k + 1];
        int[] sell = new int[k + 1];
        Arrays.fill(buy, Integer.MIN_VALUE / 2);
        for (int p : prices) {
            for (int t = k; t >= 1; t--) {
                sell[t] = Math.max(sell[t], buy[t] + p - fee);
                buy[t] = Math.max(buy[t], sell[t - 1] - p);
            }
        }
        return sell[k];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <limits>
#include <vector>

int maxProfitKTrades(const std::vector<int>& prices, int k, int fee = 0) {
    int n = static_cast<int>(prices.size());
    if (n <= 1 || k <= 0) return 0;
    if (k >= n / 2) {
        int hold = -prices[0], cash = 0;
        for (int i = 1; i < n; ++i) {
            int prevHold = hold, prevCash = cash;
            hold = std::max(prevHold, prevCash - prices[i]);
            cash = std::max(prevCash, prevHold + prices[i] - fee);
        }
        return cash;
    }
    const int NEG_INF = std::numeric_limits<int>::min() / 2;
    std::vector<int> buy(k + 1, NEG_INF);
    std::vector<int> sell(k + 1, 0);
    for (int p : prices) {
        for (int t = k; t >= 1; --t) {
            sell[t] = std::max(sell[t], buy[t] + p - fee);
            buy[t] = std::max(buy[t], sell[t - 1] - p);
        }
    }
    return sell[k];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

func maxProfitKTrades(prices []int, k int, fee int) int {
	n := len(prices)
	if n <= 1 || k <= 0 {
		return 0
	}
	if k >= n/2 {
		hold, cash := -prices[0], 0
		for i := 1; i < n; i++ {
			prevHold, prevCash := hold, cash
			if prevCash-prices[i] > prevHold {
				hold = prevCash - prices[i]
			}
			if prevHold+prices[i]-fee > prevCash {
				cash = prevHold + prices[i] - fee
			}
		}
		return cash
	}
	buy := make([]int, k+1)
	sell := make([]int, k+1)
	for t := range buy {
		buy[t] = math.MinInt32 / 2
	}
	for _, p := range prices {
		for t := k; t >= 1; t-- {
			if buy[t]+p-fee > sell[t] {
				sell[t] = buy[t] + p - fee
			}
			if sell[t-1]-p > buy[t] {
				buy[t] = sell[t-1] - p
			}
		}
	}
	return sell[k]
}
```

</details>


## Variants and What to Learn Next

Watch for circular House Robber II (split into `[0..n-2]` and `[1..n-1]`), monotonic binary-string flip counts (states `endWith0` and `endWith1`), and forbidden-substring automaton DP.

Next steps:
1. Practice [Best Time to Buy and Sell Stock](https://algo.codefather.cn/en/problems/121-best-time-to-buy-and-sell-stock?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [House Robber](https://algo.codefather.cn/en/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Carry your `[skip, take]` state intuition directly into [Tree DP](https://algo.codefather.cn/en/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and compare with [Kadane's Algorithm](https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#121 Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) (Easy)
- [#122 Best Time to Buy and Sell Stock II](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/) (Medium)
- [#309 Best Time to Buy and Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/) (Medium)
- [#188 Best Time to Buy and Sell Stock IV](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/) (Hard)
- [#714 Best Time to Buy and Sell Stock with Transaction Fee](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/) (Medium)

## Frequently Asked Questions

**Q: How can I remember all 6 classic LeetCode Stock problems without memorizing 6 different formulas?**

Unify all 6 under (day, maxTrades k, holding 0/1): k=1 (I), k=∞ (II), k=∞ with fee (714), k=∞ splitting empty into sold/rest (309), and k=2 / general k (III & IV). Every single one comes from the exact same diagram.

**Q: When can a State-Machine DP table be compressed from O(n) space down to O(1)?**

Whenever day i depends only on day i - 1 (or a fixed constant lag like i - 2) and you do not need to reconstruct the exact buy/sell days, drop the table and keep O(1) rolling variables.

**Q: How do I adapt the state machine if the cooldown lasts d days instead of 1 day?**

Either reference dp[i - d - 1][0] - prices[i] when buying (or 0 - prices[i] if i <= d), or keep a small circular buffer of the last d + 1 cash states for O(d) space and O(n) time.

**Q: When updating buy[t] and sell[t] in Stock IV, does the inner loop over t = 1..k need to run forward or backward?**

Because buying and selling on the same day nets 0 (or -fee), forward iteration is valid for standard stock rules, though iterating t from k down to 1 mirrors 0-1 Knapsack and prevents any same-day reuse cleanly.

**Q: Why are House Robber and Stock Trading grouped together under State-Machine DP?**

Both enforce local sequential transition constraints over a small finite state set ('sold blocks next buy' vs. 'robbed blocks next rob'). Recognizing this shared pattern unlocks Paint House, Attendance Record, and dozens of similar problems instantly.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Coin Change (零钱兑换)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Coin Change asks for the minimum number of unlimited-supply coins needed to reach an exact target amount—a classic minimum-count Unbounded Knapsack model and the clearest counterexample against blind greedy heuristics.

By defining `dp[a]` as the fewest coins required to make amount `a`, bottom-up DP solves every denomination set in $O(n \cdot \text{amount})$ time and $O(\text{amount})$ space, initializing unreachable states to a safe sentinel `amount + 1` with `dp[0] = 0`.

Production systems rely on this pattern in vending-machine coin dispensers with partial stock, cloud credit voucher bundling, standard logistics carton packing, and fixed-size audio/packet framing.

Hold onto two core rules first: greedy only works on special canonical currency systems and fails on arbitrary denominations, and minimum-count DP must initialize unreachable slots to `amount + 1` rather than `0` or overflow-prone `INT_MAX`.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n · amount)` | `O(amount)` | `O(n · amount)` |

![Coin Change Whiteboard Diagram](../../../../assets/whiteboard/coinChange-en.jpg)

## A Vending-Machine Coin Trap That Breaks Greedy

Picture buying a `6`-unit coffee from a quirky vending machine that only accepts coins of values `1`, `3`, and `4` (unlimited supply). Following everyday cashier intuition, grabbing the largest coin `4` first leaves `2`, forcing `4 + 1 + 1` (`3` coins)—even though `3 + 3` uses only `2` coins!

![Coins (1, 3, 4) making 6: greedy picks 4+1+1 (3 coins) while DP finds 3+3 (2 coins)](../../../../assets/whiteboard/coinChange-greedy-fail-en.jpg)

Worse still, suppose the denominations are `[2, 5, 10]` for target `6`. Greedy grabs `5`, leaves an unpayable `1`, and falsely declares no solution exists—while `2 + 2 + 2` solves it cleanly in `3` coins.

**Everyday currencies like USD `[1, 5, 10, 25]` are specially crafted canonical systems where greedy happens to work; on arbitrary coin sets, greedy can both overpay and miss valid solutions entirely.**

## Structuring Optimal Subproblems

Define `dp[a]` as **the minimum number of coins required to form exact amount `a`**. Whichever coin `c <= a` is placed as the final coin in an optimal solution, the remaining amount `a - c` must also be solved using its own minimum number of coins:

$$dp[a] = \min_{c \in \text{coins},\; c \le a} \big(dp[a - c] + 1\big)$$

## The Critical Sentinel Trap in Minimum-Count DP

Two beginner bugs dominate Coin Change implementations. First, initializing `dp` to `0` causes `min` to stay trapped at `0` forever. Second, initializing to `INT_MAX` in Java or C++ causes `dp[a - c] + 1` to **overflow into negative two billion** on unreachable states!

![Safe sentinel amount + 1 avoids both all-zero min trap and INT_MAX + 1 integer overflow](../../../../assets/whiteboard/coinChange-sentinel-overflow-en.jpg)

**Initialize `dp[1..amount]` to `amount + 1` and set `dp[0] = 0`.** Because the smallest possible positive coin is `1`, no valid solution can ever exceed `amount` coins, making `amount + 1` an overflow-safe infinity sentinel. After filling the table, return `-1` if `dp[amount] > amount`.

## Step-by-Step Trace for `coins = [1, 3, 4]`, `amount = 6`

With sentinel `INF = 7`, tracking both `dp[a]` and the chosen coin `choice[a]` produces:

![Three incoming transitions (-1, -3, -4) into dp(6) selecting min(dp(5), dp(3), dp(2)) + 1 = 2](../../../../assets/whiteboard/coinChange-dp-transitions-en.jpg)

| Amount `a` | Candidate Counts `dp[a - c] + 1` | Optimal `dp[a]` | `choice[a]` | Optimal Coins |
| --- | --- | --- | --- | --- |
| `0` | Base case | `0` | `-` | `[]` |
| `1` | `c=1`: `dp[0]+1 = 1` | `1` | `1` | `[1]` |
| `2` | `c=1`: `dp[1]+1 = 2` | `2` | `1` | `[1, 1]` |
| `3` | `c=1` -> `3`; `c=3` -> `dp[0]+1 = 1` | `1` | `3` | `[3]` |
| `4` | `c=1` -> `2`; `c=3` -> `2`; `c=4` -> `1` | `1` | `4` | `[4]` |
| `5` | `c=1` -> `2`; `c=3` -> `3`; `c=4` -> `2` | `2` | `1` | `[4, 1]` |
| `6` | `c=1` -> `3`; `c=3` -> `dp[3]+1 = 2`; `c=4` -> `3` | `2` | `3` | `[3, 3]` |

Walking backward through `choice` from `6 -> 3 -> 0` immediately reconstructs `[3, 3]`.

## Another Angle Coin Change Is Also Unweighted Shortest Path (BFS)

Viewing every amount `0..amount` as a graph node with unit-cost edges `a -> a - c`, finding the fewest coins is literally shortest path on an unweighted graph—solvable by [Breadth-First Search (BFS)](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)! BFS can terminate early when the answer uses very few large coins, though bottom-up 1D DP remains cleaner and faster in worst-case cache locality.

| Approach | Time | Space | Key Characteristic |
| --- | --- | --- | --- |
| Brute-Force Recursion | Exponential | $O(\text{amount})$ | Recomputes overlapping remainders repeatedly |
| Top-Down Memoization | $O(n \cdot \text{amount})$ | $O(\text{amount})$ | Skips unreachable states; watch recursion depth |
| Bottom-Up 1D DP | $O(n \cdot \text{amount})$ | $O(\text{amount})$ | Zero recursion stack, cache-friendly, interview default |
| Unweighted BFS | $O(n \cdot \text{amount})$ | $O(\text{amount})$ | Can exit early on shallow answers; needs `visited` queue |

## Where Coin Change Powers Real-World Engineering

**Vending & Ticketing Dispensers With Partial Coin Stock**: When a kiosk runs out of specific denominations, greedy change-making breaks; DP reliably dispenses minimum coins without false failures.

**Cloud Voucher & Credit Bundling**: Billing engines cover exact invoice amounts with the fewest fixed-denomination prepaid packages to keep ledger entries clean.

**Standard Carton Logistics Packing**: Warehouses pack exact aggregate volumes using the fewest standard box sizes to cut handling and base shipping surcharges.

**Fixed-Frame Audio & Network Framing**: Codecs supporting discrete frame lengths (10ms, 20ms, 40ms, 60ms) cover exact padding intervals with minimal packet header overhead.

## Coin Change vs. Greedy vs. Coin Change II

Use `[1, 3, 4]` for `6` as your instant proof whenever differentiating DP from Greedy (see [DP vs. Greedy](https://algo.codefather.cn/en/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)). Also separate **Coin Change (LC 322, minimum coins)** from **Coin Change II (LC 518, combination count)** covered in [Unbounded Knapsack](https://algo.codefather.cn/en/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning): LC 322 uses `min` with `amount + 1` initialization and is order-independent, whereas LC 518 uses `+=` with `dp[0] = 1` and requires coins in the outer loop.

## Build the 1D Minimum Solver, Then Reconstruct Exact Coins

### 1. Safe-Sentinel 1D Bottom-Up Coin Change (LC 322)

#### 💻 Standard 1D Coin Change With Safe Sentinel

<details open>
<summary><b>Python</b></summary>

```python
def coin_change(coins: list[int], amount: int) -> int:
    inf = amount + 1
    dp = [inf] * (amount + 1)
    dp[0] = 0

    for coin in coins:
        for a in range(coin, amount + 1):
            if dp[a - coin] + 1 < dp[a]:
                dp[a] = dp[a - coin] + 1

    return -1 if dp[amount] > amount else dp[amount]


if __name__ == "__main__":
    assert coin_change([1, 3, 4], 6) == 2
    assert coin_change([2, 5, 10], 6) == 3
    assert coin_change([2], 3) == -1
    assert coin_change([1, 2, 5], 0) == 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function coinChange(coins, amount) {
  const INF = amount + 1; // 永不溢出的安全无穷大哨兵
  const dp = new Array(amount + 1).fill(INF);
  dp[0] = 0;

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      if (dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
      }
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
}

const r1 = coinChange([1, 3, 4], 6);   // 期望 2（3+3，击败贪心的 4+1+1）
const r2 = coinChange([2, 5, 10], 6);  // 期望 3（2+2+2，击败贪心的无解）
const r3 = coinChange([2], 3);         // 期望 -1（凑不出）
const r4 = coinChange([1, 2, 5], 0);   // 期望 0
console.log("[1,3,4] 凑 6:", r1, "| [2,5,10] 凑 6:", r2, "| [2] 凑 3:", r3, "| 凑 0:", r4);
console.log(
  r1 === 2 && r2 === 3 && r3 === -1 && r4 === 0
    ? "✅ 一维零钱兑换安全哨兵版校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function coinChange(coins: number[], amount: number): number {
  const INF = amount + 1;
  const dp = new Array<number>(amount + 1).fill(INF);
  dp[0] = 0;

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      if (dp[a - coin] + 1 < dp[a]) {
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
import java.util.Arrays;

public class CoinChange {
    public static int coinChange(int[] coins, int amount) {
        int inf = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, inf);
        dp[0] = 0;

        for (int coin : coins) {
            for (int a = coin; a <= amount; a++) {
                if (dp[a - coin] + 1 < dp[a]) {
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

int coinChange(const std::vector<int>& coins, int amount) {
    int inf = amount + 1;
    std::vector<int> dp(amount + 1, inf);
    dp[0] = 0;

    for (int coin : coins) {
        for (int a = coin; a <= amount; ++a) {
            dp[a] = std::min(dp[a], dp[a - coin] + 1);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func CoinChange(coins []int, amount int) int {
	inf := amount + 1
	dp := make([]int, amount+1)
	for i := 1; i <= amount; i++ {
		dp[i] = inf
	}
	for _, coin := range coins {
		for a := coin; a <= amount; a++ {
			if dp[a-coin]+1 < dp[a] {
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


### 2. Reconstruct the Exact Coins Used + Count Combinations

#### 💻 Reconstruct Optimal Coin List + Count Combinations

<details open>
<summary><b>Python</b></summary>

```python
def coin_change_with_plan(coins: list[int], amount: int) -> tuple[int, list[int], int]:
    inf = amount + 1
    dp = [inf] * (amount + 1)
    choice = [-1] * (amount + 1)
    ways = [0] * (amount + 1)
    dp[0] = 0
    ways[0] = 1

    for coin in coins:
        for a in range(coin, amount + 1):
            ways[a] += ways[a - coin]
            if dp[a - coin] + 1 < dp[a]:
                dp[a] = dp[a - coin] + 1
                choice[a] = coin

    if dp[amount] > amount:
        return -1, [], 0

    picked: list[int] = []
    cur = amount
    while cur > 0:
        picked.append(choice[cur])
        cur -= choice[cur]
    return dp[amount], picked, ways[amount]


if __name__ == "__main__":
    cnt, used, total_ways = coin_change_with_plan([1, 3, 4], 6)
    assert cnt == 2 and sum(used) == 6 and total_ways == 4
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function coinChangeWithPlan(coins, amount) {
  const INF = amount + 1;
  const dp = new Array(amount + 1).fill(INF);
  const choice = new Array(amount + 1).fill(-1);
  const ways = new Array(amount + 1).fill(0);
  dp[0] = 0;
  ways[0] = 1;

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      // 同步统计无序组合数（LC 518）
      ways[a] += ways[a - coin];
      // 更新最少枚数并记录本次选用的硬币
      if (dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
        choice[a] = coin;
      }
    }
  }

  if (dp[amount] > amount) {
    return { minCoins: -1, picked: [], ways: 0 };
  }

  const picked = [];
  let cur = amount;
  while (cur > 0) {
    picked.push(choice[cur]);
    cur -= choice[cur];
  }
  return { minCoins: dp[amount], picked, ways: ways[amount] };
}

const plan = coinChangeWithPlan([1, 3, 4], 6);
const plan2 = coinChangeWithPlan([1, 2, 5], 11);
console.log("[1,3,4] 凑 6  -> 最少枚数:", plan.minCoins, "具体硬币:", plan.picked, "组合总数:", plan.ways);
console.log("[1,2,5] 凑 11 -> 最少枚数:", plan2.minCoins, "具体硬币:", plan2.picked, "组合总数:", plan2.ways);
const sum1 = plan.picked.reduce((s, x) => s + x, 0);
const sum2 = plan2.picked.reduce((s, x) => s + x, 0);
console.log(
  plan.minCoins === 2 && sum1 === 6 && plan.ways === 4 && plan2.minCoins === 3 && sum2 === 11
    ? "✅ 硬币方案还原与组合计数校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface CoinPlan {
  minCoins: number;
  picked: number[];
  ways: number;
}

export function coinChangeWithPlan(coins: number[], amount: number): CoinPlan {
  const INF = amount + 1;
  const dp = new Array<number>(amount + 1).fill(INF);
  const choice = new Array<number>(amount + 1).fill(-1);
  const ways = new Array<number>(amount + 1).fill(0);
  dp[0] = 0;
  ways[0] = 1;

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      ways[a] += ways[a - coin];
      if (dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
        choice[a] = coin;
      }
    }
  }

  if (dp[amount] > amount) return { minCoins: -1, picked: [], ways: 0 };

  const picked: number[] = [];
  let cur = amount;
  while (cur > 0) {
    picked.push(choice[cur]);
    cur -= choice[cur];
  }
  return { minCoins: dp[amount], picked, ways: ways[amount] };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class CoinChangePlan {
    public static List<Integer> solveAndReconstruct(int[] coins, int amount) {
        int inf = amount + 1;
        int[] dp = new int[amount + 1];
        int[] choice = new int[amount + 1];
        Arrays.fill(dp, inf);
        Arrays.fill(choice, -1);
        dp[0] = 0;

        for (int coin : coins) {
            for (int a = coin; a <= amount; a++) {
                if (dp[a - coin] + 1 < dp[a]) {
                    dp[a] = dp[a - coin] + 1;
                    choice[a] = coin;
                }
            }
        }
        List<Integer> picked = new ArrayList<>();
        if (dp[amount] > amount) return picked;
        for (int cur = amount; cur > 0; cur -= choice[cur]) {
            picked.add(choice[cur]);
        }
        return picked;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

std::vector<int> coinChangePlan(const std::vector<int>& coins, int amount) {
    int inf = amount + 1;
    std::vector<int> dp(amount + 1, inf);
    std::vector<int> choice(amount + 1, -1);
    dp[0] = 0;

    for (int coin : coins) {
        for (int a = coin; a <= amount; ++a) {
            if (dp[a - coin] + 1 < dp[a]) {
                dp[a] = dp[a - coin] + 1;
                choice[a] = coin;
            }
        }
    }
    if (dp[amount] > amount) return {};
    std::vector<int> picked;
    for (int cur = amount; cur > 0; cur -= choice[cur]) {
        picked.push_back(choice[cur]);
    }
    return picked;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func CoinChangePlan(coins []int, amount int) ([]int, int) {
	inf := amount + 1
	dp := make([]int, amount+1)
	choice := make([]int, amount+1)
	ways := make([]int, amount+1)
	for i := 1; i <= amount; i++ {
		dp[i] = inf
		choice[i] = -1
	}
	ways[0] = 1
	for _, coin := range coins {
		for a := coin; a <= amount; a++ {
			ways[a] += ways[a-coin]
			if dp[a-coin]+1 < dp[a] {
				dp[a] = dp[a-coin] + 1
				choice[a] = coin
			}
		}
	}
	if dp[amount] > amount {
		return nil, 0
	}
	var picked []int
	for cur := amount; cur > 0; cur -= choice[cur] {
		picked = append(picked, choice[cur])
	}
	return picked, ways[amount]
}
```

</details>


## Common Variants & What to Learn Next

Natural extensions include **Finite Coin Stock** (bounded knapsack via binary splitting), **Perfect Squares** ([LC 279](https://algo.codefather.cn/en/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), where coins are `1, 4, 9...`), and **Minimum Cost for Tickets** (LC 983, weighted costs over day passes).

Continue along this path:

1. Solve [Coin Change](https://algo.codefather.cn/en/problems/322-coin-change?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Perfect Squares](https://algo.codefather.cn/en/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) from memory.
2. Pivot into Sequence DP with the iconic two-solution classic [Longest Increasing Subsequence (LIS)](https://algo.codefather.cn/en/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Review [0-1 Knapsack](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Unbounded Knapsack](https://algo.codefather.cn/en/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) together to cement the entire Knapsack family.

## Curated LeetCode Practice

- [#322 Coin Change](https://leetcode.com/problems/coin-change/) (Medium)
- [#518 Coin Change II](https://leetcode.com/problems/coin-change-ii/) (Medium)
- [#279 Perfect Squares](https://leetcode.com/problems/perfect-squares/) (Medium)
- [#983 Minimum Cost For Tickets](https://leetcode.com/problems/minimum-cost-for-tickets/) (Medium)

## Frequently Asked Questions

**Q: Why does greedy change-making work for real-world USD or RMB notes but fail on general Coin Change?**

Real currencies like [1, 5, 10, 20, 50, 100] are deliberately chosen to form canonical coin systems where greedy is provably optimal. Arbitrary inputs like [1, 3, 4] violate that property and require DP.

**Q: In Coin Change (LC 322), is it better to put amount or coins in the outer loop?**

Both produce the exact same minimum count in O(n · amount). Putting coins outside and iterating a from coin to amount inside avoids the if (a >= coin) branch and matches the universal Unbounded Knapsack template cleanly.

**Q: How do you modify Coin Change to also output the exact list of coins used?**

Maintain a parallel choice[0..amount] array storing the coin that last improved dp[a]. After DP finishes, trace backward from cur = amount via cur -= choice[cur] until reaching 0.

**Q: When can BFS beat bottom-up DP on Coin Change?**

When amount is huge yet a few large coins reach it in 2–3 steps, BFS discovers 0 within a couple layers and exits early without visiting all intermediate amounts. On average inputs, flat-array 1D DP has much lower constant overhead.

**Q: Does Coin Change DP require the coins array to be sorted or filtered before running?**

No sorting or pre-filtering is needed. Starting the inner loop at a = coin automatically skips any coin larger than amount, and the DP yields the exact optimum regardless of coin order.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

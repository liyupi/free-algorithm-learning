# #322 Coin Change (零钱兑换)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/322-coin-change?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/322-coin-change?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/coin-change/](https://leetcode.com/problems/coin-change/)

Coin Change is the canonical minimum-cost unbounded knapsack DP problem using dp[a] = min(dp[a - c] + 1). Initializing unreachable states to amount + 1 avoids overflow and solves the problem in O(n * amount) time and O(amount) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | dp | `O(n * amount)` | `O(amount)` |

## Original Summary

Given an array of distinct coin denominations coins (each available in unlimited supply) and a target total amount, return the fewest coins needed to make exact change, or -1 if impossible. For coins = [1, 3, 4] and amount = 6, picking two coins of value 3 yields 2.

In everyday life, picking the largest bill first works only because real-world currency systems are carefully designed to be greedy-friendly. With arbitrary coins such as `[1, 3, 4]` and target `6`, greedy grabs `4 + 1 + 1` (3 coins) while the true optimum is `3 + 3` (2 coins).

To guarantee the global minimum across arbitrary denominations, we solve every sub-amount systematically via dynamic programming. Let $dp[a]$ store the fewest coins required to reach exact sum $a$. Reaching `0` requires `0` coins, so $dp[0] = 0$. Initialize every other entry $dp[1 \dots amount]$ to the sentinel value $amount + 1$, which is strictly larger than any valid answer because even all 1-unit coins use at most $amount$ coins.

For each amount $a$ from $1$ up to $amount$, consider every coin denomination $c \le a$ as the final coin added. That choice costs $dp[a - c] + 1$ coins in total, giving the transition $dp[a] = \min_{c \le a}(dp[a - c] + 1)$.

Using $amount + 1$ as the unreachable sentinel instead of `INT_MAX` is a clean defensive habit: adding `1` never overflows 32-bit integers, and unreachable states stay strictly above $amount$. Once the table finishes, check whether $dp[amount] > amount$: if so, return `-1`; otherwise return $dp[amount]$.

## Fresh Dry-Run Example

Let us trace `coins = [1, 3, 4]` with `amount = 6`. Using sentinel `7`, the table begins as `[0, 7, 7, 7, 7, 7, 7]`.

For amount 1, only coin 1 applies, giving $dp[1] = dp[0] + 1 = 1$. For amount 2, coin 1 yields $dp[2] = dp[1] + 1 = 2$. At amount 3, coin 1 gives $dp[2] + 1 = 3$, whereas coin 3 gives $dp[0] + 1 = 1$, setting $dp[3] = 1$.

At amount 4, coins 1, 3, and 4 yield `2`, `2`, and `1`, so $dp[4] = 1$. At amount 5, they yield `2`, `3`, and `2`, giving $dp[5] = 2$. Finally at amount 6, coin 1 gives $dp[5] + 1 = 3$, coin 3 gives $dp[3] + 1 = 2$, and coin 4 gives $dp[2] + 1 = 3$. The table concludes with $dp[6] = 2$, avoiding the greedy trap.

**Complexity**: `O(n * amount)` / `O(amount)` — With n coin denominations, the outer loop covers amounts 1 through amount while the inner loop checks each coin, taking O(n * amount) time. The 1D dp array of length amount + 1 uses O(amount) space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: Does loop order (amount outer vs. coins outer) change the result here?**

For finding the minimum coin count, both loop orders produce the exact same result because taking the minimum is order-insensitive. However, when counting distinct combinations (Coin Change II), you must iterate over coins in the outer loop and amounts in the inner loop so [1, 2] and [2, 1] are not double-counted.

**Q: How would you reconstruct which exact coins formed the optimal total?**

Keep a parallel array lastCoin of size amount + 1 and store lastCoin[a] = coin whenever coin improves dp[a]. Afterward, walk backward from amount subtracting lastCoin[curr] until reaching 0 to recover the exact coin list.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

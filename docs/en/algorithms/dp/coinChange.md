# Coin Change (零钱兑换)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Coin Change — Find the fewest coins to make an amount — learn why Greedy fails and how DP solves it cleanly. It runs in O(n · amount) time and O(amount) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n · amount)` | `O(amount)` | `O(n · amount)` |

## Intuition First

**Coin Change** is a foundational pillar of **Dynamic Programming**. In plain English: Find the fewest coins to make an amount — learn why Greedy fails and how DP solves it cleanly.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n · amount)` | Core asymptotic runtime |
| Space | `O(amount)` | Auxiliary buffers or recursion call stack |


## When to Reach for Coin Change

Whenever a problem mentions cues like 零钱兑换, Coin Change, coinChange, 硬币找零, or your brute-force draft risks Time Limit Exceeded, check whether **Coin Change** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def coin_change(coins, amount):
    """
    硬币找零问题的动态规划解法
    
    Args:
        coins: 硬币面值列表
        amount: 目标金额
    
    Returns:
        凑齐金额所需的最少硬币数量，如果无法凑齐则返回-1
    """
    if amount == 0:
        return 0
    
    # dp[i]表示凑齐金额i所需的最少硬币数量
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0  # 凑齐金额0不需要硬币
    
    # 填充DP数组
    for i in range(1, amount + 1):
        for coin in coins:
            if coin <= i:
                dp[i] = min(dp[i], dp[i - coin] + 1)
    
    # 如果dp[amount]仍为无穷大，表示无法凑齐
    return -1 if dp[amount] == float('inf') else dp[amount]

# 进阶版：同时追踪使用的硬币
def coin_change_with_tracking(coins, amount):
    """
    硬币找零问题的动态规划解法，并追踪使用的硬币
    
    Args:
        coins: 硬币面值列表
        amount: 目标金额
    
    Returns:
        包含最少硬币数量和使用的硬币的字典
    """
    if amount == 0:
        return {"count": 0, "used_coins": {}}
    
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    
    # 用于追踪每个金额使用的硬币
    coin_used = [-1] * (amount + 1)
    
    for i in range(1, amount + 1):
        for j, coin in enumerate(coins):
            if coin <= i and dp[i - coin] != float('inf') and dp[i - coin] + 1 < dp[i]:
                dp[i] = dp[i - coin] + 1
                coin_used[i] = j  # 记录使用的硬币索引
    
    if dp[amount] == float('inf'):
        return {"count": -1, "used_coins": {}}
    
    # 回溯找出所使用的硬币
    used_coins = {}
    remaining_amount = amount
    
    while remaining_amount > 0:
        coin_index = coin_used[remaining_amount]
        coin = coins[coin_index]
        used_coins[coin] = used_coins.get(coin, 0) + 1
        remaining_amount -= coin
    
    return {"count": dp[amount], "used_coins": used_coins}

# 示例使用
coins = [1, 2, 5]
amount = 11

print(f"凑齐金额 {amount} 需要的最少硬币数量: {coin_change(coins, amount)}")

result = coin_change_with_tracking(coins, amount)
print(f"凑齐金额 {amount} 需要的最少硬币数量: {result['count']}")
print("使用的硬币:")
for coin, count in result["used_coins"].items():
    print(f"面值 {coin}: {count} 个")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 硬币找零问题的动态规划解法
 * @param {number[]} coins - 硬币面值数组
 * @param {number} amount - 目标金额
 * @return {number} - 凑齐金额所需的最少硬币数量，如果无法凑齐则返回 -1
 */
function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] + 1 < dp[i]) {
        dp[i] = dp[i - coin] + 1;
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

function coinChangeWithTracking(coins, amount) {
  if (amount === 0) return { count: 0, usedCoins: {} };
  const dp = Array(amount + 1).fill(Infinity);
  const coinUsed = Array(amount + 1).fill(-1);
  dp[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (let j = 0; j < coins.length; j++) {
      const coin = coins[j];
      if (coin <= i && dp[i - coin] !== Infinity && dp[i - coin] + 1 < dp[i]) {
        dp[i] = dp[i - coin] + 1;
        coinUsed[i] = j;
      }
    }
  }

  if (dp[amount] === Infinity) return { count: -1, usedCoins: {} };

  const usedCoins = {};
  let remaining = amount;
  while (remaining > 0) {
    const coin = coins[coinUsed[remaining]];
    usedCoins[coin] = (usedCoins[coin] || 0) + 1;
    remaining -= coin;
  }
  return { count: dp[amount], usedCoins };
}

const coins = [1, 2, 5];
const amount = 11;
console.log(`最少硬币数量: ${coinChange(coins, amount)}`);
const result = coinChangeWithTracking(coins, amount);
console.log("硬币组合:", JSON.stringify(result.usedCoins));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Coin Change
/**
 * 硬币找零问题的动态规划解法
 * @param {number[]} coins - 硬币面值数组
 * @param {number} amount - 目标金额
 * @return {number} - 凑齐金额所需的最少硬币数量，如果无法凑齐则返回 -1
 */
function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] + 1 < dp[i]) {
        dp[i] = dp[i - coin] + 1;
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

function coinChangeWithTracking(coins, amount) {
  if (amount === 0) return { count: 0, usedCoins: {} };
  const dp = Array(amount + 1).fill(Infinity);
  const coinUsed = Array(amount + 1).fill(-1);
  dp[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (let j = 0; j < coins.length; j++) {
      const coin = coins[j];
      if (coin <= i && dp[i - coin] !== Infinity && dp[i - coin] + 1 < dp[i]) {
        dp[i] = dp[i - coin] + 1;
        coinUsed[i] = j;
      }
    }
  }

  if (dp[amount] === Infinity) return { count: -1, usedCoins: {} };

  const usedCoins = {};
  let remaining = amount;
  while (remaining > 0) {
    const coin = coins[coinUsed[remaining]];
    usedCoins[coin] = (usedCoins[coin] || 0) + 1;
    remaining -= coin;
  }
  return { count: dp[amount], usedCoins };
}

const coins = [1, 2, 5];
const amount = 11;
console.log(`最少硬币数量: ${coinChange(coins, amount)}`);
const result = coinChangeWithTracking(coins, amount);
console.log("硬币组合:", JSON.stringify(result.usedCoins));
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class CoinChange {
    public static int coinChange(int[] coins, int amount) {
        // 定义dp数组，dp[i]表示凑成金额i所需的最少硬币数
        int[] dp = new int[amount + 1];
        
        // 初始化dp数组，除了dp[0]=0外，其他都初始化为一个较大的值
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        
        // 遍历所有可能的金额
        for (int i = 1; i <= amount; i++) {
            // 遍历所有硬币面值
            for (int coin : coins) {
                // 只有当硬币面值小于等于当前金额时才能使用
                if (coin <= i) {
                    // 状态转移方程
                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                }
            }
        }
        
        // 如果dp[amount]仍然是初始值，说明无法凑出amount
        return dp[amount] > amount ? -1 : dp[amount];
    }
    
    public static void main(String[] args) {
        int[] coins = {1, 2, 5};
        int amount = 11;
        
        System.out.println("最少需要 " + coinChange(coins, amount) + " 个硬币");
        
        int[] coins2 = {2};
        int amount2 = 3;
        
        System.out.println("最少需要 " + coinChange(coins2, amount2) + " 个硬币");
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
#include <climits>

int coinChange(std::vector<int>& coins, int amount) {
    // 定义dp数组，dp[i]表示凑成金额i所需的最少硬币数
    std::vector<int> dp(amount + 1, amount + 1);
    
    // 初始化，凑成金额0需要0个硬币
    dp[0] = 0;
    
    // 遍历所有可能的金额
    for (int i = 1; i <= amount; i++) {
        // 遍历所有硬币面值
        for (int coin : coins) {
            // 只有当硬币面值小于等于当前金额时才能使用
            if (coin <= i) {
                // 状态转移方程
                dp[i] = std::min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    
    // 如果dp[amount]仍然是初始值，说明无法凑出amount
    return dp[amount] > amount ? -1 : dp[amount];
}

int main() {
    std::vector<int> coins = {1, 2, 5};
    int amount = 11;
    
    std::cout << "最少需要 " << coinChange(coins, amount) << " 个硬币" << std::endl;
    
    std::vector<int> coins2 = {2};
    int amount2 = 3;
    
    std::cout << "最少需要 " << coinChange(coins2, amount2) << " 个硬币" << std::endl;
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "fmt"
    "math"
)

func coinChange(coins []int, amount int) int {
    // 定义dp数组，dp[i]表示凑成金额i所需的最少硬币数
    dp := make([]int, amount+1)
    
    // 初始化dp数组，除了dp[0]=0外，其他都初始化为一个较大的值
    for i := 1; i <= amount; i++ {
        dp[i] = amount + 1
    }
    dp[0] = 0
    
    // 遍历所有可能的金额
    for i := 1; i <= amount; i++ {
        // 遍历所有硬币面值
        for _, coin := range coins {
            // 只有当硬币面值小于等于当前金额时才能使用
            if coin <= i {
                // 状态转移方程
                dp[i] = int(math.Min(float64(dp[i]), float64(dp[i-coin]+1)))
            }
        }
    }
    
    // 如果dp[amount]仍然是初始值，说明无法凑出amount
    if dp[amount] > amount {
        return -1
    }
    return dp[amount]
}

func main() {
    coins := []int{1, 2, 5}
    amount := 11
    
    fmt.Printf("最少需要 %d 个硬币\n", coinChange(coins, amount))
    
    coins2 := []int{2}
    amount2 := 3
    
    fmt.Printf("最少需要 %d 个硬币\n", coinChange(coins2, amount2))
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

int min(int a, int b) {
    return a < b ? a : b;
}

int coinChange(int* coins, int coinsSize, int amount) {
    // 定义dp数组，dp[i]表示凑成金额i所需的最少硬币数
    int* dp = (int*)malloc((amount + 1) * sizeof(int));
    
    // 初始化dp数组，除了dp[0]=0外，其他都初始化为一个较大的值
    dp[0] = 0;
    for (int i = 1; i <= amount; i++) {
        dp[i] = amount + 1;
    }
    
    // 遍历所有可能的金额
    for (int i = 1; i <= amount; i++) {
        // 遍历所有硬币面值
        for (int j = 0; j < coinsSize; j++) {
            // 只有当硬币面值小于等于当前金额时才能使用
            if (coins[j] <= i) {
                // 状态转移方程
                dp[i] = min(dp[i], dp[i - coins[j]] + 1);
            }
        }
    }
    
    // 如果dp[amount]仍然是初始值，说明无法凑出amount
    int result = dp[amount] > amount ? -1 : dp[amount];
    
    free(dp);
    return result;
}

int main() {
    int coins[] = {1, 2, 5};
    int coinsSize = sizeof(coins) / sizeof(coins[0]);
    int amount = 11;
    
    printf("最少需要 %d 个硬币\n", coinChange(coins, coinsSize, amount));
    
    int coins2[] = {2};
    int coinsSize2 = sizeof(coins2) / sizeof(coins2[0]);
    int amount2 = 3;
    
    printf("最少需要 %d 个硬币\n", coinChange(coins2, coinsSize2, amount2));
    
    return 0;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Coin Change?**

Coin Change operates in O(n · amount) time and O(amount) space.

**Q: What is the fastest way for beginners to master Coin Change?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Coin Change over alternatives?**

Find the fewest coins to make an amount — learn why Greedy fails and how DP solves it cleanly. Inside Dynamic Programming workflows, reach for Coin Change whenever you see 零钱兑换, Coin Change, coinChange requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Coin Change?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Coin Change actually used in real-world software engineering?**

As a core building block of Dynamic Programming, Coin Change powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Coin Change?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

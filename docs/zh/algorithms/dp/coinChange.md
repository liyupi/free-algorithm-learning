# 零钱兑换 (Coin Change)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

零钱兑换（Coin Change）是凑出目标金额的最少硬币数：为什么贪心会翻车，以及标准完全背包最小值转移写法。时间复杂度为 O(n · amount)，空间复杂度为 O(amount)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n · amount)` | `O(amount)` | `O(n · amount)` |

## 一句话建立直觉

**零钱兑换**属于「动态规划」核心板块。用最通俗的话来说：凑出目标金额的最少硬币数：为什么贪心会翻车，以及标准完全背包最小值转移写法。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **零钱兑换** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n · amount)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(amount)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「零钱兑换、Coin Change、coinChange、硬币找零」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **零钱兑换** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 零钱兑换 的时间和空间复杂度分别是多少？**

零钱兑换 的核心时间复杂度为 O(n · amount)，空间复杂度为 O(amount)。

**Q: 零基础怎么最快掌握 零钱兑换？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 零钱兑换？**

凑出目标金额的最少硬币数：为什么贪心会翻车，以及标准完全背包最小值转移写法。 遇到 零钱兑换、Coin Change、coinChange 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 零钱兑换 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 零钱兑换 (Coin Change)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/coinChange?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

零钱兑换（Coin Change）是凑出目标金额的最少硬币数：为什么贪心会翻车，以及标准完全背包最小值转移写法。时间复杂度为 O(n · amount)，空间复杂度为 O(amount)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n · amount)` | `O(amount)` | `O(n · amount)` |

## 一句话建立直觉

**零钱兑换** 属于「动态规划」核心板块。用最通俗的大白话来理解，凑出目标金额的最少硬币数：为什么贪心会翻车，以及标准完全背包最小值转移写法。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **零钱兑换**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n · amount)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(amount)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「零钱兑换、Coin Change、coinChange、硬币找零」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **零钱兑换** 来打破性能瓶颈。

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

零钱兑换 的核心时间复杂度为 O(n · amount)，空间复杂度为 O(amount)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 零钱兑换？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 零钱兑换？**

凑出目标金额的最少硬币数：为什么贪心会翻车，以及标准完全背包最小值转移写法。在动态规划相关的刷题或工程研发中，当你遇到与 零钱兑换、Coin Change、coinChange 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，零钱兑换 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 零钱兑换 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 零钱兑换 在真实后端或前端软件工程中有哪些应用？**

作为动态规划中的基础构建模块，零钱兑换 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 零钱兑换 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「动态规划」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

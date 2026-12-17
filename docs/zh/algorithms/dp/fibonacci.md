# 斐波那契与 DP 入门 (Fibonacci & DP Intro)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

斐波那契与 DP 入门（Fibonacci & DP Intro）是从 O(2ⁿ) 暴力递归 → 记忆化 → 滚动变量 O(1) 空间，用最经典的爬楼梯彻底悟透动态规划。时间复杂度为 O(n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(1)` | `O(n)` |

## 一句话建立直觉

**斐波那契与 DP 入门**属于「动态规划」核心板块。用最通俗的话来说：从 O(2ⁿ) 暴力递归 → 记忆化 → 滚动变量 O(1) 空间，用最经典的爬楼梯彻底悟透动态规划。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **斐波那契与 DP 入门** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「斐波那契与 DP 入门、Fibonacci & DP Intro、fibonacci、爬楼梯」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **斐波那契与 DP 入门** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def fib_recursive(n):
    """
    斐波那契数列的递归实现（未优化）
    :param n: 要计算的斐波那契数列项
    :return: 第n个斐波那契数
    """
    # 基本情况
    if n <= 1:
        return n
    
    # 递归计算
    return fib_recursive(n - 1) + fib_recursive(n - 2)

def fib_memo(n):
    """
    斐波那契数列的记忆化搜索实现（自顶向下的动态规划）
    :param n: 要计算的斐波那契数列项
    :return: 第n个斐波那契数
    """
    # 创建记忆化数组，用于标记已计算和未计算状态
    memo = [None] * (n + 1)
    
    def fib(n):
        # 已计算过，直接返回缓存结果（蓝色标记）
        if memo[n] is not None:
            return memo[n]
        
        # 基本情况
        if n <= 1:
            memo[n] = n
            return n
        
        # 计算并存储结果（绿色标记已计算）
        memo[n] = fib(n - 1) + fib(n - 2)
        return memo[n]
    
    return fib(n)

def fib_dp(n):
    """
    斐波那契数列的动态规划实现（自底向上）
    :param n: 要计算的斐波那契数列项
    :return: 第n个斐波那契数
    """
    # 处理基本情况
    if n <= 1:
        return n
    
    # 创建DP表，颜色标记不同状态
    dp = [0] * (n + 1)
    dp[1] = 1  # 初始状态（蓝色标记）
    
    # 自底向上填充DP表
    for i in range(2, n + 1):
        # 计算中的单元格（黄色标记）
        # 依赖关系dp[i-1]和dp[i-2]（淡蓝色标记）
        dp[i] = dp[i - 1] + dp[i - 2]
        # 计算完成的单元格（绿色标记）
    
    return dp[n]

def fib_dp_optimized(n):
    """
    斐波那契数列的空间优化版动态规划实现
    :param n: 要计算的斐波那契数列项
    :return: 第n个斐波那契数
    """
    # 处理基本情况
    if n <= 1:
        return n
    
    # 只使用两个变量存储前两个状态
    prev, curr = 0, 1  # F(0), F(1)
    
    for i in range(2, n + 1):
        # 计算下一个斐波那契数
        next_val = prev + curr
        
        # 更新前两个状态
        prev, curr = curr, next_val
    
    return curr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 斐波那契数列的递归实现（用于展示重复计算问题）
 * @param {number} n - 要计算的斐波那契数列项
 * @return {number} - 第n个斐波那契数
 */
function fibRecursive(n) {
  // 基本情况
  if (n <= 1) {
    return n;
  }
  
  // 递归计算
  return fibRecursive(n - 1) + fibRecursive(n - 2);
}

/**
 * 斐波那契数列的记忆化搜索实现（自顶向下的动态规划）
 * @param {number} n - 要计算的斐波那契数列项
 * @return {number} - 第n个斐波那契数
 */
function fibMemo(n) {
  // 创建记忆化数组，用颜色标记已计算和未计算状态
  const memo = new Array(n + 1).fill(null);
  
  function fib(n) {
    // 已计算过，直接返回（缓存命中，蓝色标记）
    if (memo[n] !== null) {
      return memo[n];
    }
    
    // 基本情况
    if (n <= 1) {
      memo[n] = n;
      return n;
    }
    
    // 计算并存储结果（绿色标记已计算）
    memo[n] = fib(n - 1) + fib(n - 2);
    return memo[n];
  }
  
  return fib(n);
}

/**
 * 斐波那契数列的动态规划实现（自底向上）
 * @param {number} n - 要计算的斐波那契数列项
 * @return {number} - 第n个斐波那契数
 */
function fibDP(n) {
  // 处理基本情况
  if (n <= 1) {
    return n;
  }
  
  // 创建DP表，使用颜色标记不同状态
  const dp = new Array(n + 1);
  dp[0] = 0; // 初始状态（蓝色标记）
  dp[1] = 1; // 初始状态（蓝色标记）
  
  // 自底向上填充DP表
  for (let i = 2; i <= n; i++) {
    // 计算中的单元格（黄色标记）
    // 依赖关系dp[i-1]和dp[i-2]（淡蓝色标记）
    dp[i] = dp[i - 1] + dp[i - 2];
    // 计算完成的单元格（绿色标记）
  }
  
  return dp[n];
}

/**
 * 斐波那契数列的空间优化版动态规划实现
 * @param {number} n - 要计算的斐波那契数列项
 * @return {number} - 第n个斐波那契数
 */
function fibDPOptimized(n) {
  // 处理基本情况
  if (n <= 1) {
    return n;
  }
  
  // 只使用两个变量存储前两个状态
  let prev = 0;   // F(0)
  let curr = 1;   // F(1)
  
  for (let i = 2; i <= n; i++) {
    // 计算下一个斐波那契数
    const next = prev + curr;
    
    // 更新前两个状态
    prev = curr;
    curr = next;
  }
  
  return curr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Fibonacci & DP Intro
/**
 * 斐波那契数列的递归实现（用于展示重复计算问题）
 * @param {number} n - 要计算的斐波那契数列项
 * @return {number} - 第n个斐波那契数
 */
function fibRecursive(n) {
  // 基本情况
  if (n <= 1) {
    return n;
  }
  
  // 递归计算
  return fibRecursive(n - 1) + fibRecursive(n - 2);
}

/**
 * 斐波那契数列的记忆化搜索实现（自顶向下的动态规划）
 * @param {number} n - 要计算的斐波那契数列项
 * @return {number} - 第n个斐波那契数
 */
function fibMemo(n) {
  // 创建记忆化数组，用颜色标记已计算和未计算状态
  const memo = new Array(n + 1).fill(null);
  
  function fib(n) {
    // 已计算过，直接返回（缓存命中，蓝色标记）
    if (memo[n] !== null) {
      return memo[n];
    }
    
    // 基本情况
    if (n <= 1) {
      memo[n] = n;
      return n;
    }
    
    // 计算并存储结果（绿色标记已计算）
    memo[n] = fib(n - 1) + fib(n - 2);
    return memo[n];
  }
  
  return fib(n);
}

/**
 * 斐波那契数列的动态规划实现（自底向上）
 * @param {number} n - 要计算的斐波那契数列项
 * @return {number} - 第n个斐波那契数
 */
function fibDP(n) {
  // 处理基本情况
  if (n <= 1) {
    return n;
  }
  
  // 创建DP表，使用颜色标记不同状态
  const dp = new Array(n + 1);
  dp[0] = 0; // 初始状态（蓝色标记）
  dp[1] = 1; // 初始状态（蓝色标记）
  
  // 自底向上填充DP表
  for (let i = 2; i <= n; i++) {
    // 计算中的单元格（黄色标记）
    // 依赖关系dp[i-1]和dp[i-2]（淡蓝色标记）
    dp[i] = dp[i - 1] + dp[i - 2];
    // 计算完成的单元格（绿色标记）
  }
  
  return dp[n];
}

/**
 * 斐波那契数列的空间优化版动态规划实现
 * @param {number} n - 要计算的斐波那契数列项
 * @return {number} - 第n个斐波那契数
 */
function fibDPOptimized(n) {
  // 处理基本情况
  if (n <= 1) {
    return n;
  }
  
  // 只使用两个变量存储前两个状态
  let prev = 0;   // F(0)
  let curr = 1;   // F(1)
  
  for (let i = 2; i <= n; i++) {
    // 计算下一个斐波那契数
    const next = prev + curr;
    
    // 更新前两个状态
    prev = curr;
    curr = next;
  }
  
  return curr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class Fibonacci {
    public static int fibonacci(int n) {
        if (n <= 0) {
            return 0;
        }
        if (n == 1) {
            return 1;
        }
        
        // 创建dp数组存储计算结果
        int[] dp = new int[n + 1];
        dp[0] = 0;
        dp[1] = 1;
        
        // 自底向上计算
        for (int i = 2; i <= n; i++) {
            dp[i] = dp[i - 1] + dp[i - 2];
        }
        
        return dp[n];
    }
    
    public static void main(String[] args) {
        int n = 10;
        System.out.println("F(" + n + ") = " + fibonacci(n));
        
        System.out.println("斐波那契数列前10项：");
        for (int i = 0; i < 10; i++) {
            System.out.print(fibonacci(i) + " ");
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
using namespace std;

int fibonacci(int n) {
    if (n <= 0) {
        return 0;
    }
    if (n == 1) {
        return 1;
    }
    
    // 创建dp数组存储计算结果
    vector<int> dp(n + 1);
    dp[0] = 0;
    dp[1] = 1;
    
    // 自底向上计算
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    
    return dp[n];
}

int main() {
    int n = 10;
    cout << "F(" << n << ") = " << fibonacci(n) << endl;
    
    cout << "斐波那契数列前10项：" << endl;
    for (int i = 0; i < 10; i++) {
        cout << fibonacci(i) << " ";
    }
    cout << endl;
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func fibonacci(n int) int {
    if n <= 0 {
        return 0
    }
    if n == 1 {
        return 1
    }
    
    // 创建dp数组存储计算结果
    dp := make([]int, n+1)
    dp[0] = 0
    dp[1] = 1
    
    // 自底向上计算
    for i := 2; i <= n; i++ {
        dp[i] = dp[i-1] + dp[i-2]
    }
    
    return dp[n]
}

func main() {
    n := 10
    fmt.Printf("F(%d) = %d\n", n, fibonacci(n))
    
    fmt.Println("斐波那契数列前10项：")
    for i := 0; i < 10; i++ {
        fmt.Printf("%d ", fibonacci(i))
    }
    fmt.Println()
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>

int fibonacci(int n) {
    if (n <= 0) {
        return 0;
    }
    if (n == 1) {
        return 1;
    }
    
    // 创建dp数组存储计算结果
    int* dp = (int*)malloc((n + 1) * sizeof(int));
    dp[0] = 0;
    dp[1] = 1;
    
    // 自底向上计算
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    
    int result = dp[n];
    free(dp);
    
    return result;
}

int main() {
    int n = 10;
    printf("F(%d) = %d\n", n, fibonacci(n));
    
    printf("斐波那契数列前10项：\n");
    for (int i = 0; i < 10; i++) {
        printf("%d ", fibonacci(i));
    }
    printf("\n");
    
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 斐波那契与 DP 入门 的时间和空间复杂度分别是多少？**

斐波那契与 DP 入门 的核心时间复杂度为 O(n)，空间复杂度为 O(1)。

**Q: 零基础怎么最快掌握 斐波那契与 DP 入门？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 斐波那契与 DP 入门？**

从 O(2ⁿ) 暴力递归 → 记忆化 → 滚动变量 O(1) 空间，用最经典的爬楼梯彻底悟透动态规划。 遇到 斐波那契与 DP 入门、Fibonacci & DP Intro、fibonacci 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 斐波那契与 DP 入门 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

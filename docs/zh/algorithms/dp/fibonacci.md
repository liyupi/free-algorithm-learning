# 斐波那契与 DP 入门 (Fibonacci & DP Intro)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

斐波那契与 DP 入门（Fibonacci & DP Intro），从 O(2ⁿ) 暴力递归 → 记忆化 → 滚动变量 O(1) 空间，用最经典的爬楼梯彻底悟透动态规划。它的典型时间复杂度为 O(n)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(1)` | `O(n)` |

## 从爬楼梯开始入门

鱼皮每天下班回租房都要爬一段楼梯，腿长任性，每次要么稳稳跨 1 级台阶，要么一步跨 2 级台阶。

如果门口只有 5 级台阶，鱼皮走到楼顶一共有多少种不同的爬法？

别小看这道「爬楼梯」，它跟大名鼎鼎的斐波那契数列底层规律一模一样，也是零基础小白悟透**动态规划（DP）**最友好、最无痛的入门第一题。

## 暴力递归为什么慢

我们先顺着直觉反推，想站上第 `n` 级台阶，最后迈出的那一步只有两种可能。要么刚才站在第 `n - 1` 级跨了 1 步上来，要么刚才站在第 `n - 2` 级跨了 2 步上来。

所以爬到第 `n` 级的方法数，就是前两级方法数加起来，写成式子就是 `f(n) = f(n - 1) + f(n - 2)`。

很多同学看到式子一激动，直接写成递归函数完事。结果一跑 `n = 45`，电脑风扇呼呼转了好几秒才出结果！

为啥慢成这样？画一棵递归树你立马就懂了，算 `f(5)` 会拆成算 `f(4)` 和 `f(3)`，算 `f(4)` 又会再算一遍 `f(3)` 和 `f(2)`，算 `f(3)` 又去重算 `f(2)`……**大量一模一样的子问题被反反复复白算了无数次**，时间复杂度一路狂飙到指数级 $O(2^n)$！

## 三步进化看懂 DP

怎么干掉这些冤枉的重复计算呢？整个优化路线就像打游戏升级，分成清晰的三步。

第一级进化叫**记忆化搜索**。拿个数组 `memo` 当小本本，每次算完 `f(k)` 就顺手记下来；下次递归再撞见 `f(k)`，直接翻小本本 $O(1)$ 抄答案！时间复杂度瞬间从 $O(2^n)$ 暴跌到 $O(n)$，空间 $O(n)$。

第二级进化叫**自底向上递推（标准 DP）**。既然小数字总归都要算，干脆别从顶往下递归了，直接从第 1 级、第 2 级老老实实往第 `n` 级循环填表，省掉函数递归调用栈开销。

第三级进化叫**滚动变量压缩空间**。仔细看看递推式 `dp[i] = dp[i - 1] + dp[i - 2]`，算今天的结果根本用不着 10 天前的数据，只需要记住**最近两个数**就够了！把整个数组扔掉，只留 `prev2` 和 `prev1` 两个变量交替往前滚，时间 $O(n)$，额外空间直接压到极致的 $O(1)$！

## 一步步手算演示

拿鱼皮爬 5 级台阶演示滚动递推过程（初始 `f(1) = 1`、`f(2) = 2`）。顺便提一句，标准斐波那契数列从 `F(0) = 0, F(1) = 1` 起步，跟爬楼梯刚好错开 1 位，递推逻辑分毫不差。

| 目标台阶 `i` | 前两级 `prev2` 与 `prev1` | 新算出的 `curr = prev2 + prev1` | 滚动更新后 `(prev2, prev1)` |
| --- | --- | --- | --- |
| 初始 | `prev2 = 1`，`prev1 = 2` | `f(1) = 1`，`f(2) = 2` | `(1, 2)` |
| 第 3 级 | `1` 和 `2` | `1 + 2 = 3` | `(2, 3)` |
| 第 4 级 | `2` 和 `3` | `2 + 3 = 5` | `(3, 5)` |
| 第 5 级 | `3` 和 `5` | `3 + 5 = 8` | `(5, 8)` |

轻轻松松 3 步循环，得出 5 级台阶共有 `8` 种爬法。

## 什么时候该用它

只要一个大问题可以拆成规模更小的同类子问题，而且拆分过程中存在大量**重叠子问题**，就可以果断掏出动态规划。像打家劫舍、最小花费爬楼梯、解码方法总数，全都是斐波那契模型的亲戚。

## 写代码容易踩的坑

第一，**初始边界千万别写混**。标准斐波那契 `F(0) = 0, F(1) = 1`，而爬楼梯 `n = 1` 是 `1`、`n = 2` 是 `2`，动手前先用手算核对前 3 项，同时单独处理 `n <= 1` 的输入避免直接进入循环算错。

第二，用滚动变量更新时，顺序别把自己坑了。一定要先拿临时变量存下 `curr = prev2 + prev1`，再依次执行 `prev2 = prev1` 和 `prev1 = curr`，否则 `prev1` 提前被覆盖，后面全算歪。

第三，斐波那契数列增长快得吓人，到 `F(47)` 就会把 32 位有符号整数撑爆溢出，做题或写工程时 `n` 偏大记得换 64 位 `long`、`BigInt`，或者按题目要求每步取模。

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

斐波那契与 DP 入门 的核心时间复杂度为 O(n)，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 斐波那契与 DP 入门？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 斐波那契与 DP 入门？**

从 O(2ⁿ) 暴力递归 → 记忆化 → 滚动变量 O(1) 空间，用最经典的爬楼梯彻底悟透动态规划。在动态规划相关的刷题或工程研发中，当你遇到与 斐波那契与 DP 入门、Fibonacci & DP Intro、fibonacci 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，斐波那契与 DP 入门 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 斐波那契与 DP 入门 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 斐波那契与 DP 入门 在真实后端或前端软件工程中有哪些应用？**

作为动态规划中的基础构建模块，斐波那契与 DP 入门 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 斐波那契与 DP 入门 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「动态规划」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

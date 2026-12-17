# 斐波那契与 DP 入门 (Fibonacci & DP Intro)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

斐波那契与 DP 入门（Fibonacci & DP Intro）是从 O(2ⁿ) 暴力递归 → 记忆化 → 滚动变量 O(1) 空间，用最经典的爬楼梯彻底悟透动态规划。时间复杂度为 O(n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(1)` | `O(n)` |

## 一句话建立直觉

**斐波那契与 DP 入门** 属于「动态规划」核心板块。用最通俗的大白话来理解，从 O(2ⁿ) 暴力递归 → 记忆化 → 滚动变量 O(1) 空间，用最经典的爬楼梯彻底悟透动态规划。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **斐波那契与 DP 入门**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「斐波那契与 DP 入门、Fibonacci & DP Intro、fibonacci、爬楼梯」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **斐波那契与 DP 入门** 来打破性能瓶颈。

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

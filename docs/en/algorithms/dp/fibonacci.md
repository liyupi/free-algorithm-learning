# Fibonacci & DP Intro (斐波那契与 DP 入门)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Fibonacci & DP Intro — Go from exponential recursion to memoization and O(1) space iteration — the cleanest doorway into DP. It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n)` | `O(1)` | `O(n)` |

## Climbing Five Stairs One or Two at a Time

Every evening Yupi climbs a flight of 5 stairs, taking either 1 step or 2 steps at a time. How many distinct ways can he reach the top?

This classic "Climbing Stairs" puzzle follows the exact same recurrence as the Fibonacci sequence and offers the clearest doorway into **Dynamic Programming (DP)**.

## Why Naive Recursion Blows Up

To land on step `n`, your final move came either from step `n - 1` (1 step) or step `n - 2` (2 steps), giving `f(n) = f(n - 1) + f(n - 2)`.

Translating that straight into plain recursion looks neat, yet computing `f(5)` recomputes `f(3)` twice and `f(2)` three times. Those overlapping subproblems multiply into an exponential $O(2^n)$ explosion that freezes around `n = 45`.

## Three Steps to Master DP

1. **Memoization** caches each computed `f(k)` in a lookup array so no subproblem runs twice, cutting time from $O(2^n)$ down to $O(n)$ with $O(n)$ space.
2. **Bottom-up tabulation** builds answers iteratively from `1` up to `n`, removing recursion overhead.
3. **Rolling variables** notice that `dp[i]` only depends on the previous two values. Keeping just `prev2` and `prev1` drops space all the way to **$O(1)$** while keeping **$O(n)$** time.

## Step-by-Step Hand Trace

Trace Climbing Stairs up to `n = 5` starting from `f(1) = 1` and `f(2) = 2` (standard Fibonacci starts at `F(0) = 0, F(1) = 1`, shifted by one index).

| Step `i` | `prev2`, `prev1` | `curr = prev2 + prev1` | Next `(prev2, prev1)` |
| --- | --- | --- | --- |
| Base | `1`, `2` | `f(1) = 1`, `f(2) = 2` | `(1, 2)` |
| `3` | `1`, `2` | `3` | `(2, 3)` |
| `4` | `2`, `3` | `5` | `(3, 5)` |
| `5` | `3`, `5` | `8` | `(5, 8)` |

## Common Pitfalls to Avoid

Double-check base cases before coding (`F(0) = 0, F(1) = 1` vs. Climbing Stairs `f(1) = 1, f(2) = 2`). Store `curr` before updating `prev2 = prev1` and `prev1 = curr` so values do not overwrite prematurely. And beware integer overflow, since `F(47)` already exceeds a signed 32-bit integer.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Fibonacci & DP Intro?**

Fibonacci & DP Intro operates in O(n) time and O(1) space.

**Q: What is the fastest way for beginners to master Fibonacci & DP Intro?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Fibonacci & DP Intro over alternatives?**

Go from exponential recursion to memoization and O(1) space iteration — the cleanest doorway into DP. Inside Dynamic Programming workflows, reach for Fibonacci & DP Intro whenever you see 斐波那契与 DP 入门, Fibonacci & DP Intro, fibonacci requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Fibonacci & DP Intro?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Fibonacci & DP Intro actually used in real-world software engineering?**

As a core building block of Dynamic Programming, Fibonacci & DP Intro powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Fibonacci & DP Intro?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

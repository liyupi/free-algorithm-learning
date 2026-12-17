# Euclidean GCD (欧几里得算法（GCD）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Euclidean GCD — Compute greatest common divisor via `gcd(a, b) = gcd(b, a % b)` in logarithmic steps. It runs in O(log min(a,b)) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(log min(a,b))` | `O(1)` | `O(log min(a,b))` |

## Cutting a Wooden Board With Zero Waste

Imagine Yupi has a 48 cm by 18 cm wooden board and wants to cut it into the largest possible identical square coasters with no scraps left over. The side length must divide both `48` and `18`, which is their Greatest Common Divisor (GCD).

Testing every candidate from `18` down to `1` works for tiny inputs, yet breaks down completely on 10-digit integers.

## Shrinking the Problem Without Changing the Answer

Euclid's algorithm rests on a clean geometric fact. From a 48 by 18 board, you can slice off two 18 by 18 squares, leaving an 18 by 12 rectangle. Any square that tiles the original board also tiles the leftover piece, and vice versa.

Algebraically, any common divisor of `a` and `b` also divides the remainder `a % b`. That yields the recurrence $\gcd(a, b) = \gcd(b, a \bmod b)$.

**Each remainder step shrinks the inputs dramatically until the second number hits `0`, leaving the exact GCD in the first slot.**

Every two iterations cut the value by at least half, so the algorithm runs in $O(\log(\min(a, b)))$ time and $O(1)$ space iteratively. Even 18-digit numbers finish in a few dozen steps.

## Hand Trace for gcd(48, 18)

1. `48 % 18 = 12` -> reduces to `gcd(18, 12)`.
2. `18 % 12 = 6` -> reduces to `gcd(12, 6)`.
3. `12 % 6 = 0` -> reduces to `gcd(6, 0)`.
4. The second number is `0`, so return `6`.

From GCD you also get the Least Common Multiple immediately via `lcm(a, b) = (a / gcd(a, b)) * b`, giving `48 / 6 * 18 = 144`.

## Where It Applies and Common Pitfalls

Euclidean GCD powers fraction simplification, coprimality checks (`gcd == 1`), schedule synchronization, and RSA cryptography (via Extended GCD solving $ax + by = \gcd(a, b)$).

Watch three common pitfalls. Never compute `a * b / gcd(a, b)` for LCM because `a * b` can overflow before division; always divide first. Take absolute values up front if negative inputs are possible, since negative remainder signs vary across languages. Finally, guard against `gcd(0, 0)` before dividing in LCM.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def gcd(a, b):
    """
    欧几里得算法 - 计算两个整数的最大公约数(GCD)
    
    Args:
        a: 第一个整数
        b: 第二个整数
        
    Returns:
        两个数的最大公约数
    """
    # 取绝对值确保处理正数
    a, b = abs(a), abs(b)
    
    # 处理特殊情况
    if b == 0:
        return a
    if a == 0:
        return b
    
    # 确保a >= b
    if a < b:
        a, b = b, a
    
    # 辗转相除法
    while b != 0:
        a, b = b, a % b
    
    return a

# Python标准库中的math.gcd函数已实现此算法
# 从Python 3.9开始，还可以使用math.gcd(*integers)计算多个数的GCD
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 欧几里得算法 - 计算两个整数的最大公约数(GCD)
 * @param {number} a - 第一个整数
 * @param {number} b - 第二个整数
 * @returns {number} - 最大公约数
 */
function gcd(a, b) {
  // 取绝对值确保处理正数
  a = Math.abs(a);
  b = Math.abs(b);
  
  // 处理特殊情况
  if (b === 0) return a;
  if (a === 0) return b;
  
  // 确保a >= b
  if (a < b) {
    [a, b] = [b, a];
  }
  
  // 辗转相除法
  while (b !== 0) {
    let r = a % b;
    a = b;
    b = r;
  }
  
  return a;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Euclidean GCD
/**
 * 欧几里得算法 - 计算两个整数的最大公约数(GCD)
 * @param {number} a - 第一个整数
 * @param {number} b - 第二个整数
 * @returns {number} - 最大公约数
 */
function gcd(a, b) {
  // 取绝对值确保处理正数
  a = Math.abs(a);
  b = Math.abs(b);
  
  // 处理特殊情况
  if (b === 0) return a;
  if (a === 0) return b;
  
  // 确保a >= b
  if (a < b) {
    [a, b] = [b, a];
  }
  
  // 辗转相除法
  while (b !== 0) {
    let r = a % b;
    a = b;
    b = r;
  }
  
  return a;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
/**
 * 欧几里得算法 - 计算两个整数的最大公约数(GCD)
 * 
 * @param a 第一个整数
 * @param b 第二个整数
 * @return 最大公约数
 */
public static int gcd(int a, int b) {
    // 取绝对值确保处理正数
    a = Math.abs(a);
    b = Math.abs(b);
    
    // 处理特殊情况
    if (b == 0) {
        return a;
    }
    if (a == 0) {
        return b;
    }
    
    // 确保a >= b
    if (a < b) {
        int temp = a;
        a = b;
        b = temp;
    }
    
    // 辗转相除法
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    
    return a;
}

// 递归实现版本
public static int gcdRecursive(int a, int b) {
    a = Math.abs(a);
    b = Math.abs(b);
    
    if (b == 0) {
        return a;
    }
    
    return gcdRecursive(b, a % b);
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>

// 递归实现
int gcd(int a, int b) {
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b);
}

// 迭代实现
int gcdIterative(int a, int b) {
    while (b != 0) {
        int temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

// 扩展欧几里得算法，计算ax + by = gcd(a,b)的整数解
struct ExtendedResult {
    int gcd;
    int x;
    int y;
};

ExtendedResult extendedGcd(int a, int b) {
    if (b == 0) {
        return {a, 1, 0};
    }
    
    ExtendedResult result = extendedGcd(b, a % b);
    int gcdValue = result.gcd;
    int x = result.y;
    int y = result.x - (a / b) * result.y;
    
    return {gcdValue, x, y};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

// 递归实现
func gcd(a, b int) int {
    if b == 0 {
        return a
    }
    return gcd(b, a%b)
}

// 迭代实现
func gcdIterative(a, b int) int {
    for b != 0 {
        a, b = b, a%b
    }
    return a
}

// 扩展欧几里得算法，计算ax + by = gcd(a,b)的整数解
func extendedGcd(a, b int) (int, int, int) {
    if b == 0 {
        return a, 1, 0
    }
    
    gcdValue, x, y := extendedGcd(b, a%b)
    newX := y
    newY := x - (a/b)*y
    return gcdValue, newX, newY
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Euclidean GCD?**

Euclidean GCD operates in O(log min(a,b)) time and O(1) space.

**Q: What is the fastest way for beginners to master Euclidean GCD?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Euclidean GCD over alternatives?**

Compute greatest common divisor via `gcd(a, b) = gcd(b, a % b)` in logarithmic steps. Inside Number Theory workflows, reach for Euclidean GCD whenever you see 欧几里得算法（GCD）, Euclidean GCD, gcd requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Euclidean GCD?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Euclidean GCD actually used in real-world software engineering?**

As a core building block of Number Theory, Euclidean GCD powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Euclidean GCD?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Number Theory, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

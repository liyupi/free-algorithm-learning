# Sieve of Eratosthenes (埃拉托斯特尼筛法)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Sieve of Eratosthenes — Mark multiples starting from p² for each prime to find all primes up to n in O(n log log n). It runs in O(n log log n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(n log log n)` | `O(n)` | `O(n log log n)` |

## Why Trial Division Slows Down

Suppose Yupi wants to count all prime numbers up to `1,000,000`. Checking each number `x` by dividing up to $\sqrt{x}$ works for small bounds, yet reaches $O(n \sqrt{n})$ work at a million and becomes noticeably sluggish.

## Crossing Out Composites in Bulk

The Sieve of Eratosthenes flips the question around. Instead of proving each number is prime individually, create a boolean table `isPrime` for `2..n` and systematically cross out all composite multiples. Whatever remains unmarked at the end is guaranteed prime.

Walk `p` from `2` upward. Whenever `isPrime[p]` is still true, `p` is prime, so cross out its multiples. Two tiny observations make it dramatically faster:

1. Start crossing out at `p * p` rather than `2 * p`. Any smaller multiple like `2 * p` or `3 * p` already has a smaller factor and was eliminated earlier.
2. Stop the outer loop once `p * p > n`, since larger primes have no multiples left inside `n`.

**This cuts total runtime down to $O(n \log \log n)$ (practically linear) using $O(n)$ space.**

## Tracing Up to n = 20

Start with `2..20` unmarked:
1. `p = 2` is prime. Cross out from `4` in steps of `2`: `4, 6, 8, 10, 12, 14, 16, 18, 20`.
2. `p = 3` is prime. Cross out from `9` in steps of `3`: `9, 12, 15, 18` (notice `12` and `18` are crossed out twice).
3. `p = 4` is already crossed out, so skip.
4. `p = 5`: since $5^2 = 25 > 20$, the outer loop finishes.

Unmarked survivors: `2, 3, 5, 7, 11, 13, 17, 19` (8 primes total).

## Practical Uses and Pitfalls

The Sieve of Eratosthenes is the go-to choice for batch primality queries (like LC 204) and building prime tables, offering tiny code and great CPU cache locality.

Watch three common mistakes. Explicitly mark `0` and `1` as non-prime. Guard against 32-bit overflow in `p * p` once `p > 46340` by checking `p <= n / p` or using 64-bit integers. If you must find primes in a narrow high range `[L, R]` where `R` is huge, switch to a Segmented Sieve so you do not allocate an array of size `R`.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def sieve_of_eratosthenes(n):
    """
    埃拉托斯特尼筛法实现 - 用于找出指定范围内的所有素数
    
    Args:
        n: 要筛选素数的范围上限，可以是单个数或[min, max]列表
        
    Returns:
        list: 指定范围内的所有素数列表
    """
    # 处理输入参数
    if isinstance(n, list) and len(n) == 2:
        min_val, max_val = n
    else:
        min_val, max_val = 0, n
    
    # 验证输入
    if max_val <= 1:
        return []
    
    # 创建大小为n+1的数组，初始假设所有数字都是素数
    is_prime = [True] * (max_val + 1)
    
    # 0和1不是素数
    is_prime[0] = is_prime[1] = False
    
    # 从2开始筛选过程
    p = 2
    while p * p <= max_val:
        # 如果p是素数，则标记其倍数
        if is_prime[p]:
            # 优化：如果有范围，从范围内第一个p的倍数开始
            start = max(p * p, (min_val // p + (1 if min_val % p else 0)) * p)
            
            # 标记p的所有倍数为非素数
            for i in range(start, max_val + 1, p):
                is_prime[i] = False
        p += 1
    
    # 收集范围内的所有素数
    primes = [i for i in range(max(2, min_val), max_val + 1) if is_prime[i]]
    
    return primes
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 埃拉托斯特尼筛法实现 - 用于找出指定范围内的所有素数
 * @param {number[]|number} input - 要筛选素数的范围[min, max]或范围上限
 * @returns {number[]} - 返回指定范围内的所有素数数组
 */
function sieveOfEratosthenes(input) {
  let min = 0, max = 0;
  
  // 处理输入参数
  if (Array.isArray(input) && input.length === 2) {
    [min, max] = input;
    if (min > max) [min, max] = [max, min];
  } else if (typeof input === 'number') {
    max = input;
  } else {
    return [];
  }
  
  // 验证输入
  if (max <= 1) return [];
  
  // 创建大小为max+1的数组，初始假设所有数字都是素数
  const isPrime = Array(max + 1).fill(true);
  
  // 0和1不是素数，标记为false
  isPrime[0] = isPrime[1] = false;
  
  // 从2开始筛选过程
  for (let p = 2; p * p <= max; p++) {
    // 如果p是素数，则标记其倍数
    if (isPrime[p]) {
      // 优化：如果有范围，从范围内第一个p的倍数开始
      const start = Math.max(p * p, Math.ceil(min / p) * p);
      
      // 从start开始标记p的所有倍数为非素数
      for (let i = start; i <= max; i += p) {
        isPrime[i] = false;
      }
    }
  }
  
  // 收集范围内的所有素数
  const primes = [];
  for (let i = Math.max(2, min); i <= max; i++) {
    if (isPrime[i]) {
      primes.push(i);
    }
  }
  
  return primes;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Sieve of Eratosthenes
/**
 * 埃拉托斯特尼筛法实现 - 用于找出指定范围内的所有素数
 * @param {number[]|number} input - 要筛选素数的范围[min, max]或范围上限
 * @returns {number[]} - 返回指定范围内的所有素数数组
 */
function sieveOfEratosthenes(input) {
  let min = 0, max = 0;
  
  // 处理输入参数
  if (Array.isArray(input) && input.length === 2) {
    [min, max] = input;
    if (min > max) [min, max] = [max, min];
  } else if (typeof input === 'number') {
    max = input;
  } else {
    return [];
  }
  
  // 验证输入
  if (max <= 1) return [];
  
  // 创建大小为max+1的数组，初始假设所有数字都是素数
  const isPrime = Array(max + 1).fill(true);
  
  // 0和1不是素数，标记为false
  isPrime[0] = isPrime[1] = false;
  
  // 从2开始筛选过程
  for (let p = 2; p * p <= max; p++) {
    // 如果p是素数，则标记其倍数
    if (isPrime[p]) {
      // 优化：如果有范围，从范围内第一个p的倍数开始
      const start = Math.max(p * p, Math.ceil(min / p) * p);
      
      // 从start开始标记p的所有倍数为非素数
      for (let i = start; i <= max; i += p) {
        isPrime[i] = false;
      }
    }
  }
  
  // 收集范围内的所有素数
  const primes = [];
  for (let i = Math.max(2, min); i <= max; i++) {
    if (isPrime[i]) {
      primes.push(i);
    }
  }
  
  return primes;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

/**
 * 埃拉托斯特尼筛法实现
 */
public class SieveOfEratosthenes {
    
    /**
     * 使用埃拉托斯特尼筛法找出指定范围内的所有素数
     * 
     * @param input 要筛选素数的范围，可以是单个上限值或包含[min, max]的数组
     * @return 范围内的所有素数列表
     */
    public static List<Integer> sieveOfEratosthenes(Object input) {
        int min = 0, max = 0;
        
        // 处理输入参数
        if (input instanceof int[]) {
            int[] range = (int[]) input;
            if (range.length == 2) {
                min = range[0];
                max = range[1];
            }
        } else if (input instanceof Integer) {
            max = (Integer) input;
        } else {
            return new ArrayList<>();
        }
        
        // 验证输入
        if (max <= 1) {
            return new ArrayList<>();
        }
        
        // 创建大小为max+1的布尔数组，初始假设所有数字都是素数
        boolean[] isPrime = new boolean[max + 1];
        for (int i = 2; i <= max; i++) {
            isPrime[i] = true;
        }
        
        // 从2开始筛选过程
        for (int p = 2; p * p <= max; p++) {
            // 如果p是素数，则标记其倍数
            if (isPrime[p]) {
                // 优化：如果有范围，从范围内第一个p的倍数开始
                int start = Math.max(p * p, (min / p + (min % p == 0 ? 0 : 1)) * p);
                
                // 标记p的所有倍数为非素数
                for (int i = start; i <= max; i += p) {
                    isPrime[i] = false;
                }
            }
        }
        
        // 收集范围内的所有素数
        List<Integer> primes = new ArrayList<>();
        for (int i = Math.max(2, min); i <= max; i++) {
            if (isPrime[i]) {
                primes.add(i);
            }
        }
        
        return primes;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>

// 查找小于等于n的所有素数
std::vector<int> findPrimes(int n) {
    // 创建一个布尔数组，初始假设所有数都是素数
    std::vector<bool> isPrime(n + 1, true);
    
    // 0和1不是素数
    if (n >= 0) isPrime[0] = false;
    if (n >= 1) isPrime[1] = false;
    
    // 埃氏筛法核心逻辑
    for (int i = 2; i * i <= n; i++) {
        // 如果i是素数
        if (isPrime[i]) {
            // 将i的倍数标记为合数，从i*i开始
            for (int j = i * i; j <= n; j += i) {
                isPrime[j] = false;
            }
        }
    }
    
    // 收集所有素数
    std::vector<int> primes;
    for (int i = 2; i <= n; i++) {
        if (isPrime[i]) {
            primes.push_back(i);
        }
    }
    
    return primes;
}

// 查找指定范围[min, max]内的所有素数
std::vector<int> findPrimesInRange(int min, int max) {
    // 验证输入
    if (max <= 1) {
        return std::vector<int>();
    }
    
    // 创建一个布尔数组，初始假设所有数都是素数
    std::vector<bool> isPrime(max + 1, true);
    
    // 0和1不是素数
    isPrime[0] = isPrime[1] = false;
    
    // 埃氏筛法核心逻辑
    for (int p = 2; p * p <= max; p++) {
        if (isPrime[p]) {
            // 优化：计算大于等于min的第一个p的倍数
            int start = std::max(p * p, ((min + p - 1) / p) * p);
            
            // 标记p的所有倍数为非素数
            for (int i = start; i <= max; i += p) {
                isPrime[i] = false;
            }
        }
    }
    
    // 收集范围内的所有素数
    std::vector<int> primes;
    for (int i = std::max(2, min); i <= max; i++) {
        if (isPrime[i]) {
            primes.push_back(i);
        }
    }
    
    return primes;
}

int main() {
    int n = 100;
    std::vector<int> primes = findPrimes(n);
    
    std::cout << "小于等于 " << n << " 的素数有:" << std::endl;
    
    // 打印所有素数
    std::cout << "[";
    for (size_t i = 0; i < primes.size(); i++) {
        std::cout << primes[i];
        if (i < primes.size() - 1) {
            std::cout << ", ";
        }
    }
    std::cout << "]" << std::endl;
    
    std::cout << "共 " << primes.size() << " 个素数" << std::endl;
    
    // 测试范围查询
    int min = 50, max = 100;
    std::vector<int> rangeprimes = findPrimesInRange(min, max);
    
    std::cout << "范围 [" << min << ", " << max << "] 内的素数有:" << std::endl;
    std::cout << "[";
    for (size_t i = 0; i < rangeprimes.size(); i++) {
        std::cout << rangeprimes[i];
        if (i < rangeprimes.size() - 1) {
            std::cout << ", ";
        }
    }
    std::cout << "]" << std::endl;
    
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
)

// 查找小于等于n的所有素数
func findPrimes(n int) []int {
    // 创建一个布尔数组，初始假设所有数都是素数
    isPrime := make([]bool, n+1)
    for i := range isPrime {
        isPrime[i] = true
    }
    
    // 0和1不是素数
    if n >= 0 {
        isPrime[0] = false
    }
    if n >= 1 {
        isPrime[1] = false
    }
    
    // 埃氏筛法核心逻辑
    for i := 2; i*i <= n; i++ {
        // 如果i是素数
        if isPrime[i] {
            // 将i的倍数标记为合数，从i*i开始
            for j := i * i; j <= n; j += i {
                isPrime[j] = false
            }
        }
    }
    
    // 收集所有素数
    primes := []int{}
    for i := 2; i <= n; i++ {
        if isPrime[i] {
            primes = append(primes, i)
        }
    }
    
    return primes
}

// 支持范围查询的素数筛法
func findPrimesInRange(min, max int) []int {
    // 验证输入
    if max <= 1 {
        return []int{}
    }
    
    // 创建一个布尔数组，初始假设所有数都是素数
    isPrime := make([]bool, max+1)
    for i := range isPrime {
        isPrime[i] = true
    }
    
    // 0和1不是素数
    isPrime[0] = false
    isPrime[1] = false
    
    // 埃氏筛法核心逻辑
    for p := 2; p*p <= max; p++ {
        if isPrime[p] {
            // 优化：从范围内第一个p的倍数开始
            start := p * p
            if min > p*p {
                // 计算大于等于min的第一个p的倍数
                start = (min + p - 1) / p * p
            }
            
            // 标记p的所有倍数为非素数
            for i := start; i <= max; i += p {
                isPrime[i] = false
            }
        }
    }
    
    // 收集范围内的所有素数
    primes := []int{}
    for i := max(2, min); i <= max; i++ {
        if isPrime[i] {
            primes = append(primes, i)
        }
    }
    
    return primes
}

// 辅助函数：返回两个数中的较大值
func max(a, b int) int {
    if a > b {
        return a
    }
    return b
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Sieve of Eratosthenes?**

Sieve of Eratosthenes operates in O(n log log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Sieve of Eratosthenes?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Sieve of Eratosthenes over alternatives?**

Mark multiples starting from p² for each prime to find all primes up to n in O(n log log n). Inside Number Theory workflows, reach for Sieve of Eratosthenes whenever you see 埃拉托斯特尼筛法, Sieve of Eratosthenes, primeSieve requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Sieve of Eratosthenes?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Sieve of Eratosthenes actually used in real-world software engineering?**

As a core building block of Number Theory, Sieve of Eratosthenes powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Sieve of Eratosthenes?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Number Theory, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

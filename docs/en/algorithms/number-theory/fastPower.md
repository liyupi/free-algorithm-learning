# Binary Exponentiation (快速幂（二进制幂）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Exponentiation — Square and multiply along the exponent's binary bits to compute a^n mod m in O(log n). It runs in O(log n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(log n)` | `O(1)` | `O(log n)` |

## Why Multiplying One Step at a Time Fails

Suppose Yupi needs to compute $2^{10^9} \bmod (10^9 + 7)$. Multiplying by `2` in a loop works for small exponents, yet running one billion iterations stalls any service or timed coding problem.

## Breaking the Exponent Into Binary Powers

You do not need 7 multiplications to compute $2^8$. Squaring `2` gives `4`, squaring `4` gives `16`, and squaring `16` gives `256` in only 3 steps.

Binary Exponentiation (Fast Power) applies that squaring trick to any integer exponent by reading it in binary. Take `13`, whose binary representation is `1101`, meaning $13 = 8 + 4 + 1$ and therefore $2^{13} = 2^8 \times 2^4 \times 2^1$.

Start with `ans = 1` and `base = 2`. In each iteration:
1. If `exp` is odd (lowest bit is `1`), multiply `ans` by `base`.
2. Square `base` (`base = base * base`) and halve `exp` (`exp = exp >> 1`).

**Because `exp` halves every round, a billion-step loop collapses to about 30 iterations**, giving $O(\log n)$ time and $O(1)$ space.

## Tracing 2 to the Power of 13

Start with `ans = 1, base = 2, exp = 13`:
1. `exp = 13` (odd): `ans = 1 * 2 = 2`, `base = 4`, `exp = 6`.
2. `exp = 6` (even): `ans` stays `2`, `base = 16`, `exp = 3`.
3. `exp = 3` (odd): `ans = 2 * 16 = 32`, `base = 256`, `exp = 1`.
4. `exp = 1` (odd): `ans = 32 * 256 = 8192`, `base = 65536`, `exp = 0`.

The loop terminates and returns `8192`, matching $2^{13}$ in just 4 rounds.

## Extensions and Common Pitfalls

Modular fast power is the engine behind RSA encryption and Fermat modular inverses. Even better, it generalizes to any associative operation, such as Matrix Exponentiation to compute the billionth Fibonacci number in $O(\log n)$ time.

Watch three bugs when implementing it. Always apply `% mod` to both `ans * base` and `base * base`. Use 64-bit integers (`long long`, `long`, or `BigInt`) because squaring numbers near $10^9$ overflows 32-bit integers. Finally, for negative exponents like `LC 50`, cast `n` to 64-bit before negating so `-2147483648` does not overflow.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def fast_power(base, exponent, modulo=None):
    """
    快速幂算法 - 计算base^exponent
    
    Args:
        base: 底数
        exponent: 指数
        modulo: 可选的模数，用于模幂运算
        
    Returns:
        计算结果
    """
    # 处理特殊情况
    if exponent == 0:
        return 1
    
    # 处理负指数
    if exponent < 0:
        return 1 / fast_power(base, -exponent, modulo)
    
    # 如果需要模运算，先对底数取模
    if modulo:
        base = base % modulo
    
    result = 1
    
    # 当指数大于0时继续循环
    while exponent > 0:
        # 如果当前指数为奇数，将当前底数乘到结果中
        if exponent % 2 == 1:
            result = result * base
            if modulo:
                result %= modulo
        
        # 底数平方
        base = base * base
        if modulo:
            base %= modulo
        
        # 指数除以2（右移一位）
        exponent //= 2
    
    return result

# Python内置的pow函数也实现了快速幂算法
# pow(base, exponent, modulo) 计算 (base^exponent) % modulo
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 快速幂算法 - 计算base^exponent
 * @param {number} base - 底数
 * @param {number} exponent - 指数
 * @param {number} modulo - 可选的模数，用于模幂运算
 * @returns {number} - 返回计算结果
 */
function fastPower(base, exponent, modulo) {

  let result = 1;

  // 处理特殊情况
  if (exponent === 0) return 1;
  
  // 处理负指数
  if (exponent < 0) {
    return 1 / fastPower(base, -exponent, modulo);
  }
  
  // 如果需要模运算，先对底数取模
  if (modulo) {
    base = base % modulo;
  }
  
  // 当指数大于0时继续循环
  while (exponent > 0) {
    // 如果当前指数为奇数，将当前底数乘到结果中
    if (exponent % 2 === 1) {
      result = result * base;
      if (modulo) result %= modulo;
    }
    
    // 底数平方
    base = base * base;
    if (modulo) base %= modulo;
    
    // 指数除以2（右移一位）
    exponent = Math.floor(exponent / 2);
  }
  
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Binary Exponentiation
/**
 * 快速幂算法 - 计算base^exponent
 * @param {number} base - 底数
 * @param {number} exponent - 指数
 * @param {number} modulo - 可选的模数，用于模幂运算
 * @returns {number} - 返回计算结果
 */
function fastPower(base, exponent, modulo) {

  let result = 1;

  // 处理特殊情况
  if (exponent === 0) return 1;
  
  // 处理负指数
  if (exponent < 0) {
    return 1 / fastPower(base, -exponent, modulo);
  }
  
  // 如果需要模运算，先对底数取模
  if (modulo) {
    base = base % modulo;
  }
  
  // 当指数大于0时继续循环
  while (exponent > 0) {
    // 如果当前指数为奇数，将当前底数乘到结果中
    if (exponent % 2 === 1) {
      result = result * base;
      if (modulo) result %= modulo;
    }
    
    // 底数平方
    base = base * base;
    if (modulo) base %= modulo;
    
    // 指数除以2（右移一位）
    exponent = Math.floor(exponent / 2);
  }
  
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
/**
 * 快速幂算法 - 计算base^exponent
 * 
 * @param base 底数
 * @param exponent 指数
 * @param modulo 可选的模数，用于模幂运算
 * @return 计算结果
 */
public static long fastPower(long base, long exponent, Long modulo) {
    // 处理特殊情况
    if (exponent == 0) {
        return 1;
    }
    
    // 处理负指数
    if (exponent < 0) {
        double result = 1.0 / fastPower(base, -exponent, modulo);
        return modulo == null ? (long)result : (long)(result % modulo);
    }
    
    // 如果需要模运算，先对底数取模
    if (modulo != null) {
        base = base % modulo;
    }
    
    long result = 1;
    
    // 当指数大于0时继续循环
    while (exponent > 0) {
        // 如果当前指数为奇数，将当前底数乘到结果中
        if (exponent % 2 == 1) {
            result = result * base;
            if (modulo != null) {
                result %= modulo;
            }
        }
        
        // 底数平方
        base = base * base;
        if (modulo != null) {
            base %= modulo;
        }
        
        // 指数除以2（右移一位）
        exponent = exponent / 2;
    }
    
    return result;
}

// 位操作版本的快速幂实现
public static long fastPowerBitwise(long base, long exponent, Long modulo) {
    // 处理特殊情况
    if (exponent == 0) {
        return 1;
    }
    
    // 处理负指数
    if (exponent < 0) {
        double result = 1.0 / fastPowerBitwise(base, -exponent, modulo);
        return modulo == null ? (long)result : (long)(result % modulo);
    }
    
    // 如果需要模运算，先对底数取模
    if (modulo != null) {
        base = base % modulo;
    }
    
    long result = 1;
    
    // 当指数大于0时继续循环
    while (exponent > 0) {
        // 如果最低位为1，将当前底数乘到结果中
        if ((exponent & 1) == 1) {
            result = result * base;
            if (modulo != null) {
                result %= modulo;
            }
        }
        
        // 底数平方
        base = base * base;
        if (modulo != null) {
            base %= modulo;
        }
        
        // 指数右移一位
        exponent >>= 1;
    }
    
    return result;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Binary Exponentiation?**

Binary Exponentiation operates in O(log n) time and O(1) space.

**Q: What is the fastest way for beginners to master Binary Exponentiation?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Binary Exponentiation over alternatives?**

Square and multiply along the exponent's binary bits to compute a^n mod m in O(log n). Inside Number Theory workflows, reach for Binary Exponentiation whenever you see 快速幂（二进制幂）, Binary Exponentiation, fastPower requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Binary Exponentiation?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Binary Exponentiation actually used in real-world software engineering?**

As a core building block of Number Theory, Binary Exponentiation powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Binary Exponentiation?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Number Theory, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Binary Exponentiation (快速幂（二进制幂）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Exponentiation — Square and multiply along the exponent's binary bits to compute a^n mod m in O(log n). It runs in O(log n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(log n)` | `O(1)` | `O(log n)` |

## Intuition First

**Binary Exponentiation** is a foundational pillar of **Number Theory**. In plain English: Square and multiply along the exponent's binary bits to compute a^n mod m in O(log n).

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(log n)` | Core asymptotic runtime |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |


## When to Reach for Binary Exponentiation

Whenever a problem mentions cues like 快速幂（二进制幂）, Binary Exponentiation, fastPower, pow(x,n), or your brute-force draft risks Time Limit Exceeded, check whether **Binary Exponentiation** eliminates the bottleneck.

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

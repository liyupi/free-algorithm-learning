# Modular Inverse (模逆元)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Modular Inverse — Perform division under modulo using Fermat's Little Theorem or Extended Euclidean Algorithm in O(log m). It runs in O(log m) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(log m)` | `O(1)` | `O(log m)` |

## Why Division Breaks Under Modulo

Suppose Yupi needs to compute a binomial coefficient modulo `7`, like $\binom{5}{2} \bmod 7 = \frac{5!}{2! \cdot 3!} \bmod 7$. Addition, subtraction, and multiplication play nicely with modulo at every intermediate step, yet division breaks immediately.

Take `(12 / 3) % 7 = 4`. If you take modulo first, `(12 % 7) / (3 % 7)` becomes `5 / 3`, which is not even an integer. When numerators are huge factorials like $100000!$, you cannot keep the exact numerator before dividing.

## Turning Division Into Multiplication

In ordinary arithmetic, dividing by `3` is identical to multiplying by its reciprocal $\frac{1}{3}$ because $3 \times \frac{1}{3} = 1$.

The **modular inverse** of `a` modulo `m` is an integer `x` satisfying $(a \times x) \bmod m = 1$.

**Once you know `x`, dividing by `a` modulo `m` simply becomes multiplying by `x` modulo `m`.**

Two $O(\log m)$ methods find it reliably:
1. **Fermat's Little Theorem (when `m` is prime and `a % m != 0`)**: $a^{m-1} \equiv 1 \pmod m$, so $x = a^{m-2} \bmod m$, computed cleanly with Fast Power. This handles standard interview moduli like $10^9 + 7$.
2. **Extended Euclidean Algorithm (any `m` coprime to `a`)**: Solve $ax + my = 1$ directly whenever $\gcd(a, m) = 1$.

## Hand Trace for (12 / 3) mod 7

Since `m = 7` is prime, the inverse of `a = 3` is $3^{7-2} \bmod 7 = 3^5 \bmod 7$:
- $3^1 \bmod 7 = 3$
- $3^2 \bmod 7 = 9 \bmod 7 = 2$
- $3^4 \bmod 7 = 2^2 \bmod 7 = 4$
- $3^5 \bmod 7 = (4 \times 3) \bmod 7 = 5$

Check: $3 \times 5 = 15 \equiv 1 \pmod 7$. Now replace `/ 3` with `* 5`: `(12 % 7) * 5 % 7 = 5 * 5 % 7 = 25 % 7 = 4`, matching `12 / 3 = 4`!

## Where It Helps and Pitfalls

Modular inverses show up in combinatorics, modular probability expectations, and RSA decryption keys.

Watch three traps: never apply Fermat's formula when `m` is composite, remember an inverse only exists when $\gcd(a, m) = 1$, and always normalize potentially negative Extended GCD results with `(x % m + m) % m`.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def mod_inverse(a, m):
    """
    使用扩展欧几里得算法计算模逆元
    
    Args:
        a: 需要求模逆元的数
        m: 模数
        
    Returns:
        模逆元，如果不存在则返回None
    """
    # 确保a为正数
    a = a % m
    
    # 检查是否能计算模逆元
    if m <= 1:
        return None
    
    # 使用扩展欧几里得算法
    gcd, x, y = extended_gcd(a, m)
    
    # 如果不互质，模逆元不存在
    if gcd != 1:
        return None
    
    # 计算模逆元并确保结果为正数
    return (x % m + m) % m

def extended_gcd(a, b):
    """
    扩展欧几里得算法，计算gcd和贝祖系数
    
    Args:
        a: 第一个整数
        b: 第二个整数
        
    Returns:
        (gcd, x, y) 满足 ax + by = gcd
    """
    if a == 0:
        return b, 0, 1
    
    gcd, x1, y1 = extended_gcd(b % a, a)
    x = y1 - (b // a) * x1
    y = x1
    
    return gcd, x, y

# Python可以使用pow()函数的第三个参数直接计算模逆元
# 如: pow(a, -1, m) 等价于mod_inverse(a, m)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 使用扩展欧几里得算法计算模逆元
 * @param {number} a - 需要求模逆元的数
 * @param {number} m - 模数
 * @returns {number|null} - 模逆元，如果不存在则返回null
 */
function modInverse(a, b) {
  // 确保a为正数
  a = ((a % m) + m) % m;
  
  // 检查是否能计算模逆元
  if (m <= 1) return null;
  
  // 使用扩展欧几里得算法
  const { gcd, x } = extendedGcd(a, m);
  
  // 如果不互质，模逆元不存在
  if (gcd !== 1) return null;
  
  // 计算模逆元并确保结果为正数
  return (x % m + m) % m;
}

/**
 * 扩展欧几里得算法
 * @param {number} a - 第一个整数
 * @param {number} b - 第二个整数
 * @returns {Object} - 返回{gcd, x, y}，满足ax + by = gcd
 */
function extendedGcd(a, b) {
  let x = 1, y = 0;
  let x1 = 0, y1 = 1;
  let q, temp;
  
  while (b !== 0) {
    q = Math.floor(a / b);
    
    // 更新贝祖系数
    temp = x;
    x = x1;
    x1 = temp - q * x1;
    
    temp = y;
    y = y1;
    y1 = temp - q * y1;
    
    // 更新a和b
    temp = a;
    a = b;
    b = temp % b;
  }
  
  return { gcd: a, x, y };
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Modular Inverse
/**
 * 使用扩展欧几里得算法计算模逆元
 * @param {number} a - 需要求模逆元的数
 * @param {number} m - 模数
 * @returns {number|null} - 模逆元，如果不存在则返回null
 */
function modInverse(a, b) {
  // 确保a为正数
  a = ((a % m) + m) % m;
  
  // 检查是否能计算模逆元
  if (m <= 1) return null;
  
  // 使用扩展欧几里得算法
  const { gcd, x } = extendedGcd(a, m);
  
  // 如果不互质，模逆元不存在
  if (gcd !== 1) return null;
  
  // 计算模逆元并确保结果为正数
  return (x % m + m) % m;
}

/**
 * 扩展欧几里得算法
 * @param {number} a - 第一个整数
 * @param {number} b - 第二个整数
 * @returns {Object} - 返回{gcd, x, y}，满足ax + by = gcd
 */
function extendedGcd(a, b) {
  let x = 1, y = 0;
  let x1 = 0, y1 = 1;
  let q, temp;
  
  while (b !== 0) {
    q = Math.floor(a / b);
    
    // 更新贝祖系数
    temp = x;
    x = x1;
    x1 = temp - q * x1;
    
    temp = y;
    y = y1;
    y1 = temp - q * y1;
    
    // 更新a和b
    temp = a;
    a = b;
    b = temp % b;
  }
  
  return { gcd: a, x, y };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
/**
 * 使用扩展欧几里得算法计算模逆元
 * 
 * @param a 需要求模逆元的数
 * @param m 模数
 * @return 模逆元，如果不存在则返回-1
 */
public static int modInverse(int a, int m) {
    // 确保a为正数
    a = ((a % m) + m) % m;
    
    // 检查是否能计算模逆元
    if (m <= 1) {
        return -1;
    }
    
    // 使用扩展欧几里得算法
    int[] result = extendedGcd(a, m);
    int gcd = result[0];
    int x = result[1];
    
    // 如果不互质，模逆元不存在
    if (gcd != 1) {
        return -1;
    }
    
    // 计算模逆元并确保结果为正数
    return (x % m + m) % m;
}

/**
 * 扩展欧几里得算法
 * 
 * @param a 第一个整数
 * @param b 第二个整数
 * @return 返回数组[gcd, x, y]，满足ax + by = gcd
 */
public static int[] extendedGcd(int a, int b) {
    int x = 1, y = 0;
    int x1 = 0, y1 = 1;
    int q, temp;
    
    while (b != 0) {
        q = a / b;
        
        // 更新贝祖系数
        temp = x;
        x = x1;
        x1 = temp - q * x1;
        
        temp = y;
        y = y1;
        y1 = temp - q * y1;
        
        // 更新a和b
        temp = a;
        a = b;
        b = temp % b;
    }
    
    return new int[] {a, x, y};
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <stdexcept>

// 使用扩展欧几里得算法计算模逆元
int modInverseExtGCD(int a, int m) {
    if (m == 1) return 0;
    
    int m0 = m, y = 0, x = 1;
    
    while (a > 1) {
        int q = a / m;
        int t = m;
        
        m = a % m;
        a = t;
        t = y;
        
        y = x - q * y;
        x = t;
    }
    
    // 确保结果为正数
    return x < 0 ? x + m0 : x;
}

// 快速幂计算 (base^exponent) % modulus
int fastPowerMod(int base, int exponent, int modulus) {
    long long result = 1;
    long long b = base % modulus;
    
    while (exponent > 0) {
        if (exponent & 1) {
            result = (result * b) % modulus;
        }
        
        exponent >>= 1;
        b = (b * b) % modulus;
    }
    
    return static_cast<int>(result);
}

// 计算最大公约数
int gcd(int a, int b) {
    while (b != 0) {
        int t = b;
        b = a % b;
        a = t;
    }
    return a;
}

// 使用费马小定理计算模逆元（仅适用于m为质数）
int modInverseFermat(int a, int m) {
    if (m == 1) return 0;
    
    // 检查a和m是否互质
    if (gcd(a, m) != 1) {
        throw std::invalid_argument("Modular inverse does not exist");
    }
    
    // 使用快速幂计算a^(m-2) mod m
    return fastPowerMod(a, m - 2, m);
}

// 计算欧拉函数φ(n)
int eulerPhi(int n) {
    int result = n;
    
    // 找出n的所有质因子，并应用欧拉函数性质
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            while (n % i == 0) {
                n /= i;
            }
            result -= result / i;
        }
    }
    
    if (n > 1) {
        result -= result / n;
    }
    
    return result;
}

// 使用欧拉定理计算模逆元（适用于a与m互质）
int modInverseEuler(int a, int m) {
    if (m == 1) return 0;
    
    // 检查a和m是否互质
    if (gcd(a, m) != 1) {
        throw std::invalid_argument("Modular inverse does not exist");
    }
    
    // 计算欧拉函数φ(m)
    int phi = eulerPhi(m);
    
    // 使用快速幂计算a^(φ(m)-1) mod m
    return fastPowerMod(a, phi - 1, m);
}

int main() {
    int a = 23;
    int m = 89;
    
    try {
        int invExtGCD = modInverseExtGCD(a, m);
        int invFermat = modInverseFermat(a, m);
        int invEuler = modInverseEuler(a, m);
        
        std::cout << a << "的模" << m << "逆元（扩展欧几里得）: " << invExtGCD << std::endl;
        std::cout << a << "的模" << m << "逆元（费马小定理）: " << invFermat << std::endl;
        std::cout << a << "的模" << m << "逆元（欧拉定理）: " << invEuler << std::endl;
        
        // 验证结果
        std::cout << "验证: (" << a << " * " << invExtGCD << ") % " << m << " = " 
                  << (a * invExtGCD) % m << std::endl;
    }
    catch (const std::exception& e) {
        std::cerr << "Error: " << e.what() << std::endl;
    }
    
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
    "errors"
)

// 使用扩展欧几里得算法计算模逆元
func modInverseExtGCD(a, m int) (int, error) {
    if m == 1 {
        return 0, nil
    }
    
    m0, x, y := m, 1, 0
    
    for a > 1 {
        q := a / m
        t := m
        
        m = a % m
        a = t
        t = y
        
        y = x - q * y
        x = t
    }
    
    // 确保结果为正数
    if x < 0 {
        x += m0
    }
    
    return x, nil
}

// 快速幂计算 (base^exponent) % modulus
func fastPowerMod(base, exponent, modulus int) int {
    result := 1
    base = base % modulus
    
    for exponent > 0 {
        if exponent & 1 == 1 {
            result = (result * base) % modulus
        }
        
        exponent >>= 1
        base = (base * base) % modulus
    }
    
    return result
}

// 计算最大公约数
func gcd(a, b int) int {
    for b != 0 {
        t := b
        b = a % b
        a = t
    }
    return a
}

// 使用费马小定理计算模逆元（仅适用于m为质数）
func modInverseFermat(a, m int) (int, error) {
    if m == 1 {
        return 0, nil
    }
    
    // 检查a和m是否互质
    if gcd(a, m) != 1 {
        return 0, errors.New("Modular inverse does not exist")
    }
    
    // 使用快速幂计算a^(m-2) mod m
    return fastPowerMod(a, m - 2, m), nil
}

// 计算欧拉函数φ(n)
func eulerPhi(n int) int {
    result := n
    
    // 找出n的所有质因子，并应用欧拉函数性质
    for i := 2; i * i <= n; i++ {
        if n % i == 0 {
            for n % i == 0 {
                n /= i
            }
            result -= result / i
        }
    }
    
    if n > 1 {
        result -= result / n
    }
    
    return result
}

// 使用欧拉定理计算模逆元（适用于a与m互质）
func modInverseEuler(a, m int) (int, error) {
    if m == 1 {
        return 0, nil
    }
    
    // 检查a和m是否互质
    if gcd(a, m) != 1 {
        return 0, errors.New("Modular inverse does not exist")
    }
    
    // 计算欧拉函数φ(m)
    phi := eulerPhi(m)
    
    // 使用快速幂计算a^(φ(m)-1) mod m
    return fastPowerMod(a, phi - 1, m), nil
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Modular Inverse?**

Modular Inverse operates in O(log m) time and O(1) space.

**Q: What is the fastest way for beginners to master Modular Inverse?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Modular Inverse over alternatives?**

Perform division under modulo using Fermat's Little Theorem or Extended Euclidean Algorithm in O(log m). Inside Number Theory workflows, reach for Modular Inverse whenever you see 模逆元, Modular Inverse, modularInverse requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Modular Inverse?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Modular Inverse actually used in real-world software engineering?**

As a core building block of Number Theory, Modular Inverse powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Modular Inverse?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Number Theory, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# 模逆元 (Modular Inverse)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

模逆元（Modular Inverse），解决模运算里不能直接做除法的难题，系统掌握费马小定理与扩展欧几里得两种求逆元方法。它的典型时间复杂度为 O(log m)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(log m)` | `O(1)` | `O(log m)` |

## 取模为什么不能除

鱼皮在做一道组合数学编程题，需要计算 $\binom{5}{2} \bmod 7$，公式展开来是 $\frac{5!}{2! \times 3!} \bmod 7$。

平时算加法、减法和乘法取模特别省心，边算边取模完全不影响最终余数，能把中间结果一直压在很小范围里不溢出。

可一碰到除法就彻底卡壳了。

不信你看一个极小的例子，`(12 / 3) % 7` 明显等于 `4`。可如果分子分母分别先取模，变成 `(12 % 7) / (3 % 7)`，算出来是 `5 / 3`，连整除都除不尽！

一旦分子变成 $100000!$ 这种天文数字，不先取模根本存不下，先取模又没法直接除，这就是模逆元登场的理由。

## 把除法变成乘法的替身

在普通实数运算里，「除以 `3`」等价于「乘以倒数 $\frac{1}{3}$」，因为 $3 \times \frac{1}{3} = 1$。

模逆元干的就是一模一样的事，只不过把舞台搬到了取模的整数世界里。

给定整数 `a` 和模数 `m`，如果能找到一个整数 `x`，满足 $(a \times x) \bmod m = 1$，我们就把 `x` 叫做 `a` 在模 `m` 意义下的「模逆元」。

**只要找到了 `a` 的模逆元 `x`，以后遇到「除以 `a` 再对 `m` 取模」，直接改成「乘以 `x` 再对 `m` 取模」就行了！**

怎么把 `x` 算出来呢？实战里主要用两招。

第一招最常用，条件是模数 `m` 必须是**质数**（刷题里最常见的 $10^9 + 7$ 和 `998244353` 都是质数），而且 `a` 不是 `m` 的倍数。根据费马小定理，$a^{m-1} \equiv 1 \pmod m$，把左边拆成 $a \times a^{m-2} \equiv 1 \pmod m$，立刻看出 `a` 的模逆元就是 $a^{m-2} \bmod m$！丢进快速幂，$O(\log m)$ 就能算完。

第二招更通用，就算 `m` 不是质数，只要 `a` 和 `m` 互质（也就是 $\gcd(a, m) = 1$），方程 $ax + my = 1$ 就一定有整数解，跑一遍「扩展欧几里得算法」就能在 $O(\log m)$ 时间内拿到 `x`。

## 手算除以 3 模 7

让我们回到开头的例子，用模逆元算出 `(12 / 3) % 7`，看看结果是不是真的等于 `4`。

这里 `a = 3`，模数 `m = 7` 是质数，直接请出费马小定理，算出 $3^{7-2} \bmod 7 = 3^5 \bmod 7$。

按快速幂的翻倍节奏一步步算下去。

$3^1 \bmod 7 = 3$。

$3^2 \bmod 7 = 9 \bmod 7 = 2$。

$3^4 \bmod 7 = 2^2 \bmod 7 = 4$。

把 $3^4$ 和 $3^1$ 乘起来再取模，$(4 \times 3) \bmod 7 = 12 \bmod 7 = 5$。

赶紧验算一下，$3 \times 5 = 15$，`15 % 7 = 1`！妥妥的，`5` 就是 `3` 在模 `7` 下的模逆元。

现在把 `(12 / 3) % 7` 里的「除以 `3`」替换成「乘以 `5`」，先对分子取模 `12 % 7 = 5`，再乘以逆元 `5` 得到 `25`，最后 `25 % 7 = 4`！和直接算 `12 / 3 = 4` 分毫不差。

顺手检验开头的组合数 $\binom{5}{2} \bmod 7$。分子 $5! = 120$，对 `7` 取模是 `1`；分母 $2! \times 3! = 12$，对 `7` 取模是 `5`；因为前面刚验过 `5 * 3 = 15` 模 `7` 余 `1`，所以 `5` 的逆元是 `3`；最后 `1 * 3 % 7 = 3`，刚好等于 $10 \bmod 7 = 3$！

## 适用场景与常见踩坑

只要你在算法题里看到「结果可能很大，请对 $10^9 + 7$ 取模」，而且计算过程涉及组合数、期望概率或者分数除法，模逆元就是标配工具。

实际使用时有三个坑很容易中招。

第一是忘记判断前提，如果模数 `m` 不是质数（比如 `m = 10`）却直接套费马小定理 $a^{m-2} \bmod m$，算出来的数根本不对，必须换扩展欧几里得算法。

第二是并非每个数都有模逆元！比如 `a = 2, m = 4`，不管 `2` 乘以哪个整数都是偶数，除以 `4` 永远不可能余 `1`。只有当 $\gcd(a, m) = 1$ 时模逆元才存在。

第三是用扩展欧几里得算出来的解 `x` 可能是负数，返回之前一定要修正成最小正整数，写成 `(x % m + m) % m`。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 模逆元 的时间和空间复杂度分别是多少？**

模逆元 的核心时间复杂度为 O(log m)，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 模逆元？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 模逆元？**

解决模运算里不能直接做除法的难题，系统掌握费马小定理与扩展欧几里得两种求逆元方法。在数论算法相关的刷题或工程研发中，当你遇到与 模逆元、Modular Inverse、modularInverse 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，模逆元 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 模逆元 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 模逆元 在真实后端或前端软件工程中有哪些应用？**

作为数论算法中的基础构建模块，模逆元 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 模逆元 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「数论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

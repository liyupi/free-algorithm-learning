# 模逆元 (Modular Inverse)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

模逆元（Modular Inverse）是解决模运算里不能直接做除法的难题：掌握费马小定理与扩展欧几里得两种求逆元方法。时间复杂度为 O(log m)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(log m)` | `O(1)` | `O(log m)` |

## 一句话建立直觉

**模逆元**属于「数论算法」核心板块。用最通俗的话来说：解决模运算里不能直接做除法的难题：掌握费马小定理与扩展欧几里得两种求逆元方法。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **模逆元** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(log m)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「模逆元、Modular Inverse、modularInverse、乘法逆元」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **模逆元** 能否把瓶颈降维打击。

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

模逆元 的核心时间复杂度为 O(log m)，空间复杂度为 O(1)。

**Q: 零基础怎么最快掌握 模逆元？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 模逆元？**

解决模运算里不能直接做除法的难题：掌握费马小定理与扩展欧几里得两种求逆元方法。 遇到 模逆元、Modular Inverse、modularInverse 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 模逆元 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 模逆元 (Modular Inverse)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

模逆元（Modular Inverse）是解决模运算里不能直接做除法的难题：掌握费马小定理与扩展欧几里得两种求逆元方法。时间复杂度为 O(log m)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(log m)` | `O(1)` | `O(log m)` |

## 一句话建立直觉

**模逆元** 属于「数论算法」核心板块。用最通俗的大白话来理解，解决模运算里不能直接做除法的难题：掌握费马小定理与扩展欧几里得两种求逆元方法。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **模逆元**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(log m)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「模逆元、Modular Inverse、modularInverse、乘法逆元」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **模逆元** 来打破性能瓶颈。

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

解决模运算里不能直接做除法的难题：掌握费马小定理与扩展欧几里得两种求逆元方法。在数论算法相关的刷题或工程研发中，当你遇到与 模逆元、Modular Inverse、modularInverse 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，模逆元 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 模逆元 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 模逆元 在真实后端或前端软件工程中有哪些应用？**

作为数论算法中的基础构建模块，模逆元 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 模逆元 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「数论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 快速幂（二进制幂） (Binary Exponentiation)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

快速幂（二进制幂）（Binary Exponentiation），按指数二进制位反复平方，把 O(n) 连乘压缩到 O(log n)，顺带打通矩阵快速幂。它的典型时间复杂度为 O(log n)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(log n)` | `O(1)` | `O(log n)` |

## 连乘十亿次怎么算

鱼皮在做一道数论编程题，要求算出 $2^{10^9}$ 对 $10^9 + 7$ 取模的结果。

按照小学数学的直觉，算 $a^n$ 只要把底数 `a` 自己乘自己 `n` 次就行。

指数 `n` 只有几千的时候，写个 `for` 循环连乘几千次毫无压力。

可一旦 `n` 涨到 10 亿，老老实实循环乘 10 亿次，单次查询就要跑好几秒，在笔试和线上接口里直接就会超时。

## 按二进制翻倍计算

仔细想想，算 $2^8$ 真的需要乘 7 次 `2` 吗？

其实你先算出 $2^2 = 4$，再把 `4` 自己平方得到 $2^4 = 16$，再把 `16` 平方就能直接拿到 $2^8 = 256$，总共只做了 3 次乘法！

快速幂（也叫「二进制幂」）就是把这个翻倍思路用到了极致。

任何一个正整数指数都可以写成二进制形式。拿 `13` 来说，它的二进制是 `1101`，拆分出来就是 $13 = 8 + 4 + 1$。

根据指数运算法则，$2^{13} = 2^8 \times 2^4 \times 2^1$。

那我们只需要准备一个结果变量 `ans = 1` 和一个不断翻倍的底数 `base = 2`，一边把指数 `exp` 不断除以 `2`（也就是二进制右移一位），一边盯着 `exp` 的最低位看。

如果当前最低位是 `1`（也就是 `exp` 是奇数），说明二进制拆分里用到了这一项，我们就把当前的 `base` 乘进 `ans` 里。

不管是奇数还是偶数，每一轮结束都让 `base = base * base` 自己平方一次，为下一位做好准备，再把 `exp` 除以 `2` 向下取整。

**原本要乘 `n` 次的漫长循环，因为每轮指数都砍掉一半，总次数瞬间压缩到了 $O(\log n)$。**

就算指数高达 $10^9$，因为 $2^{30}$ 就已经超过 10 亿，循环最多跑 30 轮就能出结果，空间复杂度更是只要 $O(1)$。

## 手算 2 的 13 次方

我们拿 `base = 2`、`exp = 13` 亲自跑完这 4 轮，起始结果 `ans = 1`。

第 1 轮，`exp = 13` 是奇数（二进制最低位是 `1`），把当前的 `base` 乘进结果，得到 `ans = 1 * 2 = 2`。然后 `base` 平方变成 `4`，`exp` 除以 `2` 变成 `6`。

第 2 轮，`exp = 6` 是偶数（最低位是 `0`），`ans` 保持 `2` 不动。`base` 平方变成 `16`，`exp` 除以 `2` 变成 `3`。

第 3 轮，`exp = 3` 是奇数（最低位是 `1`），把 `base` 乘进结果，得到 `ans = 2 * 16 = 32`。`base` 平方变成 `256`，`exp` 除以 `2` 变成 `1`。

第 4 轮，`exp = 1` 是奇数（最低位是 `1`），把 `base` 乘进结果，得到 `ans = 32 * 256 = 8192`。`base` 平方变成 `65536`，`exp` 除以 `2` 变成 `0`。

指数归零，循环结束，返回 `8192`！验算一下，$2^{13}$ 恰好就是 `8192`，整整 13 次幂只用了 4 轮就搞定了。

## 进阶扩展和常见坑

快速幂不只是用来算普通数字乘方，在密码学（像 RSA 加密里的模幂运算）、求模逆元（费马小定理）里都是天天见的基础件。

更妙的是，只要一种运算满足结合律，就能直接套快速幂模板。比如把普通数字换成 2 乘 2 的矩阵，就能在 $O(\log n)$ 时间内算出第 10 亿项斐波那契数，也就是大家常说的「矩阵快速幂」。

实际写代码时要注意三个坑。

第一个是取模遗漏，带模数的快速幂里，`ans = (ans * base) % mod` 和 `base = (base * base) % mod` 两处都要取模，而且循环开始前最好先把初始 `base` 也对 `mod` 取一次模。

第二个是乘法溢出，如果模数是 $10^9 + 7$，两个快到 $10^9$ 的数一相乘就会接近 $10^{18}$，32 位整型直接溢出，C++ 和 Java 必须转成 64 位整数（`long long` 或 `long`），JavaScript 里如果超过安全整数范围需要用 `BigInt`。

第三个是负指数边界，像刷题经典的 `myPow(x, n)`（LC 50），当 `n` 是 32 位最小负整数 `-2147483648` 时，直接写 `n = -n` 会溢出，必须先存进 64 位整数再取反。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 快速幂（二进制幂） 的时间和空间复杂度分别是多少？**

快速幂（二进制幂） 的核心时间复杂度为 O(log n)，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 快速幂（二进制幂）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 快速幂（二进制幂）？**

按指数二进制位反复平方，把 O(n) 连乘压缩到 O(log n)，顺带打通矩阵快速幂。在数论算法相关的刷题或工程研发中，当你遇到与 快速幂（二进制幂）、Binary Exponentiation、fastPower 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，快速幂（二进制幂） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 快速幂（二进制幂） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 快速幂（二进制幂） 在真实后端或前端软件工程中有哪些应用？**

作为数论算法中的基础构建模块，快速幂（二进制幂） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 快速幂（二进制幂） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「数论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

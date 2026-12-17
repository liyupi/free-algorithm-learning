# 快速幂（二进制幂） (Binary Exponentiation)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

快速幂（二进制幂）（Binary Exponentiation）是按指数二进制位反复平方，把 O(n) 连乘压缩到 O(log n)，顺带打通矩阵快速幂。时间复杂度为 O(log n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(log n)` | `O(1)` | `O(log n)` |

## 一句话建立直觉

**快速幂（二进制幂）** 属于「数论算法」核心板块。用最通俗的大白话来理解，按指数二进制位反复平方，把 O(n) 连乘压缩到 O(log n)，顺带打通矩阵快速幂。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **快速幂（二进制幂）**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「快速幂（二进制幂）、Binary Exponentiation、fastPower、pow(x,n)」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **快速幂（二进制幂）** 来打破性能瓶颈。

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

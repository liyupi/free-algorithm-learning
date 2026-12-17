# 快速幂（二进制幂） (Binary Exponentiation)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

快速幂（二进制幂）（Binary Exponentiation）是按指数二进制位反复平方，把 O(n) 连乘压缩到 O(log n)，顺带打通矩阵快速幂。时间复杂度为 O(log n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(log n)` | `O(1)` | `O(log n)` |

## 一句话建立直觉

**快速幂（二进制幂）**属于「数论算法」核心板块。用最通俗的话来说：按指数二进制位反复平方，把 O(n) 连乘压缩到 O(log n)，顺带打通矩阵快速幂。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **快速幂（二进制幂）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「快速幂（二进制幂）、Binary Exponentiation、fastPower、pow(x,n)」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **快速幂（二进制幂）** 能否把瓶颈降维打击。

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

快速幂（二进制幂） 的核心时间复杂度为 O(log n)，空间复杂度为 O(1)。

**Q: 零基础怎么最快掌握 快速幂（二进制幂）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 快速幂（二进制幂）？**

按指数二进制位反复平方，把 O(n) 连乘压缩到 O(log n)，顺带打通矩阵快速幂。 遇到 快速幂（二进制幂）、Binary Exponentiation、fastPower 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 快速幂（二进制幂） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

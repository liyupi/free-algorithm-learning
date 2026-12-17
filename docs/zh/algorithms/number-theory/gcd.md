# 欧几里得算法（GCD） (Euclidean GCD)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

欧几里得算法（GCD）（Euclidean GCD）是辗转相除法 `gcd(a, b) = gcd(b, a % b)` 与扩展欧几里得，O(log min(a, b)) 极速求最大公约数。时间复杂度为 O(log min(a,b))，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(log min(a,b))` | `O(1)` | `O(log min(a,b))` |

## 一句话建立直觉

**欧几里得算法（GCD）**属于「数论算法」核心板块。用最通俗的话来说：辗转相除法 `gcd(a, b) = gcd(b, a % b)` 与扩展欧几里得，O(log min(a, b)) 极速求最大公约数。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **欧几里得算法（GCD）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(log min(a,b))` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「欧几里得算法（GCD）、Euclidean GCD、gcd、辗转相除法」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **欧几里得算法（GCD）** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def gcd(a, b):
    """
    欧几里得算法 - 计算两个整数的最大公约数(GCD)
    
    Args:
        a: 第一个整数
        b: 第二个整数
        
    Returns:
        两个数的最大公约数
    """
    # 取绝对值确保处理正数
    a, b = abs(a), abs(b)
    
    # 处理特殊情况
    if b == 0:
        return a
    if a == 0:
        return b
    
    # 确保a >= b
    if a < b:
        a, b = b, a
    
    # 辗转相除法
    while b != 0:
        a, b = b, a % b
    
    return a

# Python标准库中的math.gcd函数已实现此算法
# 从Python 3.9开始，还可以使用math.gcd(*integers)计算多个数的GCD
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 欧几里得算法 - 计算两个整数的最大公约数(GCD)
 * @param {number} a - 第一个整数
 * @param {number} b - 第二个整数
 * @returns {number} - 最大公约数
 */
function gcd(a, b) {
  // 取绝对值确保处理正数
  a = Math.abs(a);
  b = Math.abs(b);
  
  // 处理特殊情况
  if (b === 0) return a;
  if (a === 0) return b;
  
  // 确保a >= b
  if (a < b) {
    [a, b] = [b, a];
  }
  
  // 辗转相除法
  while (b !== 0) {
    let r = a % b;
    a = b;
    b = r;
  }
  
  return a;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Euclidean GCD
/**
 * 欧几里得算法 - 计算两个整数的最大公约数(GCD)
 * @param {number} a - 第一个整数
 * @param {number} b - 第二个整数
 * @returns {number} - 最大公约数
 */
function gcd(a, b) {
  // 取绝对值确保处理正数
  a = Math.abs(a);
  b = Math.abs(b);
  
  // 处理特殊情况
  if (b === 0) return a;
  if (a === 0) return b;
  
  // 确保a >= b
  if (a < b) {
    [a, b] = [b, a];
  }
  
  // 辗转相除法
  while (b !== 0) {
    let r = a % b;
    a = b;
    b = r;
  }
  
  return a;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
/**
 * 欧几里得算法 - 计算两个整数的最大公约数(GCD)
 * 
 * @param a 第一个整数
 * @param b 第二个整数
 * @return 最大公约数
 */
public static int gcd(int a, int b) {
    // 取绝对值确保处理正数
    a = Math.abs(a);
    b = Math.abs(b);
    
    // 处理特殊情况
    if (b == 0) {
        return a;
    }
    if (a == 0) {
        return b;
    }
    
    // 确保a >= b
    if (a < b) {
        int temp = a;
        a = b;
        b = temp;
    }
    
    // 辗转相除法
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    
    return a;
}

// 递归实现版本
public static int gcdRecursive(int a, int b) {
    a = Math.abs(a);
    b = Math.abs(b);
    
    if (b == 0) {
        return a;
    }
    
    return gcdRecursive(b, a % b);
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>

// 递归实现
int gcd(int a, int b) {
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b);
}

// 迭代实现
int gcdIterative(int a, int b) {
    while (b != 0) {
        int temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

// 扩展欧几里得算法，计算ax + by = gcd(a,b)的整数解
struct ExtendedResult {
    int gcd;
    int x;
    int y;
};

ExtendedResult extendedGcd(int a, int b) {
    if (b == 0) {
        return {a, 1, 0};
    }
    
    ExtendedResult result = extendedGcd(b, a % b);
    int gcdValue = result.gcd;
    int x = result.y;
    int y = result.x - (a / b) * result.y;
    
    return {gcdValue, x, y};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

// 递归实现
func gcd(a, b int) int {
    if b == 0 {
        return a
    }
    return gcd(b, a%b)
}

// 迭代实现
func gcdIterative(a, b int) int {
    for b != 0 {
        a, b = b, a%b
    }
    return a
}

// 扩展欧几里得算法，计算ax + by = gcd(a,b)的整数解
func extendedGcd(a, b int) (int, int, int) {
    if b == 0 {
        return a, 1, 0
    }
    
    gcdValue, x, y := extendedGcd(b, a%b)
    newX := y
    newY := x - (a/b)*y
    return gcdValue, newX, newY
}
```

</details>

## 常见问题 (FAQ)

**Q: 欧几里得算法（GCD） 的时间和空间复杂度分别是多少？**

欧几里得算法（GCD） 的核心时间复杂度为 O(log min(a,b))，空间复杂度为 O(1)。

**Q: 零基础怎么最快掌握 欧几里得算法（GCD）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 欧几里得算法（GCD）？**

辗转相除法 `gcd(a, b) = gcd(b, a % b)` 与扩展欧几里得，O(log min(a, b)) 极速求最大公约数。 遇到 欧几里得算法（GCD）、Euclidean GCD、gcd 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 欧几里得算法（GCD） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

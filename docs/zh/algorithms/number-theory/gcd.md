# 欧几里得算法（GCD） (Euclidean GCD)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

欧几里得算法（GCD）（Euclidean GCD），用辗转相除法 gcd(a, b) = gcd(b, a % b) 与扩展欧几里得，O(log min(a, b)) 极速求最大公约数。它的典型时间复杂度为 O(log min(a,b))，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(log min(a,b))` | `O(1)` | `O(log min(a,b))` |

## 从裁切木板说起

鱼皮买了一块长 48 厘米、宽 18 厘米的木板，打算把它裁成尽量大的正方形杯垫，而且要求一点边角料都不浪费。

每块正方形的边长必须同时整除 `48` 和 `18`，这个最大的边长就是数学里的「最大公约数（GCD）」。

最朴素的办法是从较小的数 `18` 开始，一个一个往下试，看看能不能同时整除两个数。

数字小的时候这样勉强凑合，可要是让你算两个 10 位数的最大公约数，一个个试除下去，电脑跑到天荒地老也算不完。

## 越切越小答案不变

古希腊数学家欧几里得想出了一个非常省力的办法，国内课本上叫它「辗转相除法」。

我们回到刚才那块 48 乘 18 的木板，拿它当直观例子。

既然最终的小正方形能把整块木板严丝合缝铺满，那我们干脆先从长边切掉两块 18 乘 18 的大正方形。

切完之后，手里剩下了一块 18 乘 12 的小长方形。

神奇的事情来了，能刚好铺满原木板的最大正方形，和能刚好铺满这块 18 乘 12 余料的最大正方形，尺寸是一模一样的！

用数学式子写出来就是 $\gcd(a, b) = \gcd(b, a \bmod b)$。

只要任何整数 `d` 能同时整除 `a` 和 `b`，它一定也能整除 `a` 减去若干个 `b` 后留下的余数，反之也成立。

**我们每次只需要用大数对小数取余，就能把问题规模急速缩小，直到余数变成 `0`，剩下的那个非零数就是答案。**

可以证明，每执行两步取余，数值至少缩水一半，所以时间复杂度只有 $O(\log(\min(a, b)))$，就算两个数字大到 $10^{18}$，几十步也就搞定了，迭代写法空间复杂度还是 $O(1)$。

## 手算 48 和 18

让我们亲自跟着公式走一遍 `gcd(48, 18)`。

第 1 步，用 `48` 除以 `18`，商是 `2`，余数是 `12`。问题立刻缩小成 `gcd(18, 12)`。

第 2 步，用 `18` 除以 `12`，商是 `1`，余数是 `6`。问题继续缩小成 `gcd(12, 6)`。

第 3 步，用 `12` 除以 `6`，商是 `2`，余数是 `0`。问题变成 `gcd(6, 0)`。

第二个数碰到了 `0`，循环立刻结束，答案就是 `6`！

回到木板问题，最大的正方形杯垫边长就是 6 厘米，整块木板刚好能切出 24 块，一点不剩。

顺带还能白捡一个「最小公倍数（LCM）」的公式，也就是 `lcm(a, b) = a / gcd(a, b) * b`。算一下 `48 / 6 * 18 = 144`，既快又准。

## 常见用途与写代码避坑

分数化简、判断两个数是不是互质（`gcd == 1`）、任务周期同步计算、密码学密钥生成，背后全都离不开欧几里得算法。

如果还需要解形如 $ax + by = \gcd(a, b)$ 的整数方程，顺着辗转相除的逆过程往回代，就能得到进阶版的「扩展欧几里得算法」。

写代码的时候有三个容易疏忽的小坑。

第一是算最小公倍数时，千万别写成 `a * b / gcd(a, b)`。因为 `a * b` 在除之前就可能超出整数上限发生溢出，一定要先除后乘，写成 `(a / gcd(a, b)) * b`。

第二是输入里可能出现负数，不同编程语言对负数取余的结果符号不一样，最好在进入循环之前先对两个数取绝对值。

第三是边界情况 `gcd(0, x)` 等于 `|x|`，如果两个参数碰巧都是 `0`，记得提前按业务约定返回 `0`，避免算最小公倍数时出现除以 `0` 报错。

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

欧几里得算法（GCD） 的核心时间复杂度为 O(log min(a,b))，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 欧几里得算法（GCD）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 欧几里得算法（GCD）？**

用辗转相除法 gcd(a, b) = gcd(b, a % b) 与扩展欧几里得，O(log min(a, b)) 极速求最大公约数。在数论算法相关的刷题或工程研发中，当你遇到与 欧几里得算法（GCD）、Euclidean GCD、gcd 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，欧几里得算法（GCD） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 欧几里得算法（GCD） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 欧几里得算法（GCD） 在真实后端或前端软件工程中有哪些应用？**

作为数论算法中的基础构建模块，欧几里得算法（GCD） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 欧几里得算法（GCD） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「数论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 跳跃查找 (Jump Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

跳跃查找（Jump Search），在有序数组里每次固定跳跃 √n 步定位块再线性回扫，适合只能顺序前跳的存储结构。它的典型时间复杂度为 O(√n)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(√n)` | `O(1)` | `O(√n)` |

## 翻厚手册的小窍门

鱼皮有一本按错误码从小到大编好页码的排错手册，里面按顺序记着 9 个常见报错编号 `[10, 18, 25, 34, 42, 56, 68, 79, 91]`，现在急着查 `68` 的解决方案。

一页一页从头翻（线性查找）太磨叽；如果这本手册装订得特别紧，或者放在只能顺着往前翻的顺序存储介质里，像二分查找那样一会儿往前跳几十页、一会儿又往回翻几十页非常别扭。

鱼皮采取了一个折中又机灵的办法，每次干脆**固定往前大跨步翻 3 页**，瞄一眼当前页的编号，发现还没到 `68` 就继续大步往前跳，一旦发现翻过头了，就退回刚才那 3 页的小区间里一页一页仔细找！

这就是跳跃查找（Jump Search），也叫分块查找的极简版。

## 步长怎么选最划算

你可能会好奇，跨步大小 `step` 设成多少最好呢？

如果 `step` 设得太小（比如每次跳 1 格），那就退化成线性查找了；如果 `step` 设得太大（比如直接跳一半），大跳虽然只跳 2 次，可退回来块内线性检查还得翻大半个数组，一样很慢。

咱们稍微算笔小账。假设数组长度是 $n$，步长是 $m$。最坏情况下，大跨步往前最多跳 $n / m$ 次，退回目标块内线性查找最多比对 $m - 1$ 次，总比较次数大约是 $n / m + m$。

还记得中学学过的基本不等式吗？**当 $n / m = m$ 也就是步长 $m = \sqrt{n}$ 时，总比较次数达到理论最小值 $2\sqrt{n}$！**

所以跳跃查找的标准时间复杂度是 $O(\sqrt{n})$，空间复杂度依然只需 $O(1)$。

## 一步步手算演示

拿刚才排好序的 9 个报错码 `[10, 18, 25, 34, 42, 56, 68, 79, 91]`（`n = 9`，最优步长 `step = 3`），查找目标 `68`。

| 阶段 | 检查下标与对应值 | 与目标 `68` 对比 | 决策动作 |
| --- | --- | --- | --- |
| 第 1 跳 | 下标 `2`（值 `25`） | `25 < 68` | 目标在后面，继续大跳 |
| 第 2 跳 | 下标 `5`（值 `56`） | `56 < 68` | 目标在后面，继续大跳 |
| 第 3 跳 | 下标 `8`（值 `91`） | `91 >= 68` | 锁定区间 `[6..8]`，停跳回查 |
| 块内查找 | 下标 `6`（值 `68`） | `68 == 68` | 命中，直接返回下标 `6` |

一共只比较了 4 次就拿下了结果，比线性查找的 7 次省了一大截！

## 什么时候该用它

前提必须牢记，**数组一定要先排好序**。

虽然在普通内存数组里，二分查找 $O(\log n)$ 明显比跳跃查找 $O(\sqrt{n})$ 更快，但跳跃查找全程只朝前跳、最多只回退一次，在「顺向快进很便宜、反向回跳代价很高」的顺序存储系统里反而更有优势。它也是以后理解跳表（Skip List）和数据库块级索引的绝佳桥梁。

## 写代码容易踩的坑

第一，数组长度往往不是步长的整数倍，最后一块可能残缺不全。大跨步检查块尾下标时，必须用 `Math.min(curr, n) - 1` 把右边界兜住，防止下标直接冲出数组报错。

第二，退回目标块做线性查找时，如果发现当前值已经**大于**目标值 `target`，说明目标根本不在数组里，立刻返回 `-1` 提前结束，别傻傻把整块遍历完。

第三，千万别忘了大前提，输入数组如果有序性被破坏，跳跃查找极容易直接跳漏目标返回错误结果。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def jump_search(arr, target):
    n = len(arr)
    
    # 确定最佳步长
    step = int(n ** 0.5)
    
    # 跳跃查找阶段
    prev = 0
    while arr[min(step, n) - 1] < target:
        prev = step
        step += int(n ** 0.5)
        if prev >= n:
            return -1  # 未找到元素
    
    # 线性查找阶段
    while arr[prev] < target:
        prev += 1
        
        # 如果已到达下一步长或数组末尾，则未找到元素
        if prev == min(step, n):
            return -1
    
    # 检查是否找到目标元素
    if arr[prev] == target:
        return prev  # 返回元素索引
    
    return -1  # 未找到元素
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function jumpSearch(arr, target) {
    const n = arr.length;
    
    // 最佳步长
    const step = Math.floor(Math.sqrt(n));
    
    // 跳跃查找阶段
    let prev = 0;
    while (arr[Math.min(step, n) - 1] < target) {
        prev = step;
        step += Math.floor(Math.sqrt(n));
        if (prev >= n) {
            return -1; // 未找到元素
        }
    }
    
    // 线性查找阶段
    while (arr[prev] < target) {
        prev++;
        
        // 如果已到达下一步长或数组末尾，则未找到元素
        if (prev == Math.min(step, n)) {
            return -1;
        }
    }
    
    // 检查是否找到目标元素
    if (arr[prev] == target) {
        return prev; // 返回元素索引
    }
    
    return -1; // 未找到元素
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Jump Search
function jumpSearch(arr, target) {
    const n = arr.length;
    
    // 最佳步长
    const step = Math.floor(Math.sqrt(n));
    
    // 跳跃查找阶段
    let prev = 0;
    while (arr[Math.min(step, n) - 1] < target) {
        prev = step;
        step += Math.floor(Math.sqrt(n));
        if (prev >= n) {
            return -1; // 未找到元素
        }
    }
    
    // 线性查找阶段
    while (arr[prev] < target) {
        prev++;
        
        // 如果已到达下一步长或数组末尾，则未找到元素
        if (prev == Math.min(step, n)) {
            return -1;
        }
    }
    
    // 检查是否找到目标元素
    if (arr[prev] == target) {
        return prev; // 返回元素索引
    }
    
    return -1; // 未找到元素
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class JumpSearch {
    public static int jumpSearch(int[] arr, int target) {
        int n = arr.length;
        
        // 确定最佳步长
        int step = (int) Math.floor(Math.sqrt(n));
        
        // 跳跃查找阶段
        int prev = 0;
        while (arr[Math.min(step, n) - 1] < target) {
            prev = step;
            step += (int) Math.floor(Math.sqrt(n));
            if (prev >= n) {
                return -1;  // 未找到元素
            }
        }
        
        // 线性查找阶段
        while (arr[prev] < target) {
            prev++;
            
            // 如果已到达下一步长或数组末尾，则未找到元素
            if (prev == Math.min(step, n)) {
                return -1;
            }
        }
        
        // 检查是否找到目标元素
        if (arr[prev] == target) {
            return prev;  // 返回元素索引
        }
        
        return -1;  // 未找到元素
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
int jumpSearch(const std::vector<int>& arr, int target) {
    int n = arr.size();
    
    // 确定最佳步长
    int step = std::floor(std::sqrt(n));
    
    // 跳跃查找阶段
    int prev = 0;
    while (arr[std::min(step, n) - 1] < target) {
        prev = step;
        step += std::floor(std::sqrt(n));
        if (prev >= n) {
            return -1; // 未找到元素
        }
    }
    
    // 线性查找阶段
    while (arr[prev] < target) {
        prev++;
        
        // 如果已到达下一步长或数组末尾，则未找到元素
        if (prev == std::min(step, n)) {
            return -1;
        }
    }
    
    // 检查是否找到目标元素
    if (arr[prev] == target) {
        return prev; // 返回元素索引
    }
    
    return -1; // 未找到元素
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func jumpSearch(arr []int, target int) int {
    n := len(arr)
    
    // 确定最佳步长
    step := int(math.Floor(math.Sqrt(float64(n))))
    
    // 跳跃查找阶段
    prev := 0
    for arr[min(step, n) - 1] < target {
        prev = step
        step += int(math.Floor(math.Sqrt(float64(n))))
        if prev >= n {
            return -1 // 未找到元素
        }
    }
    
    // 线性查找阶段
    for arr[prev] < target {
        prev++
        
        // 如果已到达下一步长或数组末尾，则未找到元素
        if prev == min(step, n) {
            return -1
        }
    }
    
    // 检查是否找到目标元素
    if arr[prev] == target {
        return prev // 返回元素索引
    }
    
    return -1 // 未找到元素
}

func min(a, b int) int {
    if a < b {
        return a
    }
    return b
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <math.h>

static int minInt(int a, int b) {
    return (a < b) ? a : b;
}

int jumpSearch(int arr[], int n, int target) {
    if (n <= 0) return -1;
    int block = (int)sqrt((double)n);
    if (block < 1) block = 1;
    int step = block;
    int prev = 0;

    // 跳跃查找阶段
    while (arr[minInt(step, n) - 1] < target) {
        prev = step;
        step += block;
        if (prev >= n) return -1;
    }

    // 块内线性查找阶段
    int limit = minInt(step, n);
    while (prev < limit && arr[prev] < target) {
        prev++;
    }

    if (prev < limit && arr[prev] == target) {
        return prev;
    }
    return -1;
}
```

</details>

## 常见问题 (FAQ)

**Q: 跳跃查找 的时间和空间复杂度分别是多少？**

跳跃查找 的核心时间复杂度为 O(√n)，空间复杂度为 O(1)。在极端最坏输入下时间复杂度可能退化到 O(√n)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 跳跃查找？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 跳跃查找？**

在有序数组里每次固定跳跃 √n 步定位块再线性回扫，适合只能顺序前跳的存储结构。在查找算法相关的刷题或工程研发中，当你遇到与 跳跃查找、Jump Search、jumpSearch 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，跳跃查找 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 跳跃查找 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 跳跃查找 在真实后端或前端软件工程中有哪些应用？**

作为查找算法中的基础构建模块，跳跃查找 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 跳跃查找 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「查找算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 线性查找 (Linear Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

线性查找（Linear Search），从头到尾逐个比对的最基础查找方式，不要求数据有序，小规模数据直接上最省事。它的典型时间复杂度为 O(n)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(n)` | `O(1)` | `O(n)` |

## 找一张快递便签

鱼皮的办公桌上随手摊着 5 张快递取件码便签，上面的尾号依次是 `[308, 114, 520, 209, 416]`。

这些便签既没按号码排序，也没贴分类标签，现在快递柜提示要输 `209`。你能怎么办？除了从第一张开始一张一张低头核对，直到看见 `209` 或者翻完最后一张，压根没有更快的捷径。

这个最朴素、最符合人类本能的动作，就是线性查找（顺序查找）。

## 它真的过时了吗

很多刚学完二分查找和哈希表的同学，往往会瞧不上线性查找，觉得 $O(n)$ 太慢、太没技术含量。

但真实工程开发里，线性查找其实每天都在悄悄跑着，因为它有两大别的查找算法比不了的硬核优势。

第一，**它对数据零要求**。数组乱序没关系，链表不支持随机下标访问也没关系，拿过来就能直接遍历，不需要任何前期排序或建表准备。

第二，**它不需要一丁点额外内存**，空间复杂度稳稳是 $O(1)$，而且内存按顺序连续读取，现代 CPU 硬件预取器爱死这种访问方式了。

假设你手上只有一条包含 15 个元素的乱序小数组，而且整个程序生命周期里只查这一次。如果你非要先花 $O(n \log n)$ 排序再二分，或者花 $O(n)$ 空间建个哈希表，不仅代码写得长，跑起来反而比直接从头找一遍还慢！

## 一步步手算演示

拿刚才的 5 张取件码 `[308, 114, 520, 209, 416]`，查找目标 `209`。

| 检查下标 `i` | 当前便签值 `arr[i]` | 是否等于 `209` | 执行动作 |
| --- | --- | --- | --- |
| `0` | `308` | 不等 | 继续看下一张 |
| `1` | `114` | 不等 | 继续看下一张 |
| `2` | `520` | 不等 | 继续看下一张 |
| `3` | `209` | 相等 | 命中，立刻返回下标 `3` |

如果查找一个不存在的号码 `999`，程序会把下标 `0` 到 `4` 全部检查完，循环结束还没有命中，就统一返回 `-1` 代表查无此项。

最好情况第 1 个就撞上，时间复杂度 $O(1)$；平均要走一半左右，最坏走完整个数组，时间复杂度都是 $O(n)$；空间复杂度 $O(1)$。

## 两个实用小优化

如果允许修改数组，老派教科书里常提一个叫「哨兵技巧」的招式，把目标值临时放到数组末尾，这样循环里就不用每次都判断 `i < n` 越界，只比值相不相等就行。

另一个更贴近日常业务的思路是「热点前置」，如果发现某几个元素老是被查，每次查到它就顺手往数组前面挪一格，久而久之高频目标都蹲在最前面，平均查找步数能少一大截。

## 写代码容易踩的坑

第一，找不到目标时的约定返回值一定要选得安全。数组有效下标是从 `0` 开始的，所以通常返回 `-1`（或者语言里的 `null` / `None`），千万别糊里糊涂返回 `0`，否则调用方分不清是「没找到」还是「在第 0 位找到了」。

第二，如果数组里可能存在多个相同的目标值，动笔前先和需求确认清楚，是要返回第一次出现的下标、最后一次出现的下标，还是把所有匹配下标收集成一个列表。

第三，一旦遇到数据量上万且需要反复高频查询的场景，千万别硬撑着用线性查找，该排序二分就二分，该建哈希表就建哈希表。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Linear Search
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LinearSearch {
    public static int linearSearch(int[] arr, int target) {
        // 遍历数组
        for (int i = 0; i < arr.length; i++) {
            // 找到目标值，返回索引
            if (arr[i] == target) {
                return i;
            }
        }
        // 未找到目标值，返回-1
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
int linearSearch(const std::vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func linearSearch(arr []int, target int) int {
    for i := 0; i < len(arr); i++ {
        if arr[i] == target {
            return i
        }
    }
    return -1
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}
```

</details>

## 常见问题 (FAQ)

**Q: 线性查找 的时间和空间复杂度分别是多少？**

线性查找 的核心时间复杂度为 O(n)，空间复杂度为 O(1)。在极端最坏输入下时间复杂度可能退化到 O(n)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 线性查找？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 线性查找？**

从头到尾逐个比对的最基础查找方式，不要求数据有序，小规模数据直接上最省事。在查找算法相关的刷题或工程研发中，当你遇到与 线性查找、Linear Search、linearSearch 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，线性查找 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 线性查找 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 线性查找 在真实后端或前端软件工程中有哪些应用？**

作为查找算法中的基础构建模块，线性查找 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 线性查找 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「查找算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

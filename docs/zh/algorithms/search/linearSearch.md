# 线性查找 (Linear Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

线性查找（Linear Search）是从头到尾逐个比对的最基础查找方式，不要求数据有序，小规模数据直接上最省事。时间复杂度为 O(n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(n)` | `O(1)` | `O(n)` |

## 一句话建立直觉

**线性查找** 属于「查找算法」核心板块。用最通俗的大白话来理解，从头到尾逐个比对的最基础查找方式，不要求数据有序，小规模数据直接上最省事。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **线性查找**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n)` | 最好 O(1)，最坏 O(n) |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「线性查找、Linear Search、linearSearch、顺序查找」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **线性查找** 来打破性能瓶颈。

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

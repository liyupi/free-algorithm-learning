# 位运算技巧 (Bit Manipulation)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

位运算技巧（Bit Manipulation）是用异或抵消、lowbit、Brian Kernighan 消 1 与状态位掩码写出极速且 O(1) 空间的精妙解法。时间复杂度为 O(1) / O(n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(1) / O(n)` | `O(1)` | `O(1) / O(n)` |

## 一句话建立直觉

**位运算技巧** 属于「高频面试模式」核心板块。用最通俗的大白话来理解，用异或抵消、lowbit、Brian Kernighan 消 1 与状态位掩码写出极速且 O(1) 空间的精妙解法。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **位运算技巧**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(1) / O(n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「位运算技巧、Bit Manipulation、bitManipulation、异或」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **位运算技巧** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def single_number(nums: list[int]) -> int:
    ans = 0
    for x in nums:
        ans ^= x
    return ans

def hamming_weight(n: int) -> int:
    cnt = 0
    while n:
        n &= n - 1
        cnt += 1
    return cnt
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. 异或找唯一只出现一次的数 (LC 136)
function singleNumber(nums) {
  return nums.reduce((acc, x) => acc ^ x, 0);
}

// 2. Brian Kernighan 消除最低位 1，统计汉明重量 (LC 191)
function hammingWeight(n) {
  let count = 0;
  while (n !== 0) {
    n &= n - 1;
    count++;
  }
  return count;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Bit Manipulation
// 1. 异或找唯一只出现一次的数 (LC 136)
function singleNumber(nums) {
  return nums.reduce((acc, x) => acc ^ x, 0);
}

// 2. Brian Kernighan 消除最低位 1，统计汉明重量 (LC 191)
function hammingWeight(n) {
  let count = 0;
  while (n !== 0) {
    n &= n - 1;
    count++;
  }
  return count;
}
```

</details>

## 配套 LeetCode 真题

- [#136 只出现一次的数字](https://leetcode.cn/problems/single-number/) (Easy)
- [#191 位 1 的个数](https://leetcode.cn/problems/number-of-1-bits/) (Easy)
- [#338 比特位计数](https://leetcode.cn/problems/counting-bits/) (Easy)

## 常见问题 (FAQ)

**Q: 位运算技巧 的时间和空间复杂度分别是多少？**

位运算技巧 的核心时间复杂度为 O(1) / O(n)，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 位运算技巧？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 位运算技巧？**

用异或抵消、lowbit、Brian Kernighan 消 1 与状态位掩码写出极速且 O(1) 空间的精妙解法。在高频面试模式相关的刷题或工程研发中，当你遇到与 位运算技巧、Bit Manipulation、bitManipulation 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，位运算技巧 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 位运算技巧 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 位运算技巧 在真实后端或前端软件工程中有哪些应用？**

作为高频面试模式中的基础构建模块，位运算技巧 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 位运算技巧 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「高频面试模式」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

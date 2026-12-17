# Kadane 最大子数组和 (Kadane's Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Kadane 最大子数组和（Kadane's Algorithm），核心状态转移 cur = max(x, cur + x)，前面的累加和拖后腿就果断重开，O(n) 解决连续子数组极值。它的典型时间复杂度为 O(n)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(1)` | `O(n)` |

## 奶茶店六天盈亏账本

假设鱼皮在楼下开了家小奶茶店，连续 6 天记下了每天的盈亏（正数是赚钱，负数是赔钱），账本上的数字是 `[-2, 3, -1, 4, -8, 5]`。

鱼皮想复盘一下，在这 6 天里，挑出**连续的若干天**，最多一共赚了多少钱？注意必须连续，不能跳过中间亏钱的日子只捡赚钱的日子算。

## 为什么双重循环太慢

最容易想到的办法，就是枚举所有可能的起始天数 `i` 和结束天数 `j`，把这段时间每天的盈亏加起来，记下最大值。

哪怕你顺手累加省掉最里层循环，两层嵌套循环的时间复杂度依然是 $O(n^2)$。如果账本记录了一整年几万条流水，这种写法耗时就会急剧拉长。

## 换个思路一遍算完

Kadane 算法的思路特别痛快，我们按天数从左往右遍历一遍，随时维护一个变量 `cur`，表示「必须以今天结尾的连续子数组，最大和是多少」。

走到第 `i` 天，手里拿着今天的盈亏 `x`，鱼皮只面临一个极简的选择。

如果前一天攒下来的 `cur` 已经是负数，说明之前的账单全在拖后腿，带着它只会越算越亏，还不如直接甩掉历史包袱，从今天 `x` 重新开始算起。如果之前的 `cur` 是正数，带着它肯定比单干更赚钱，那就把今天加上去继续连着算。

写成代码就是短短一行状态转移 `cur = max(x, cur + x)`，同时用 `best` 随时记录历史上出现过的最高值。

我们拿 `[-2, 3, -1, 4, -8, 5]` 完整手算一遍。

| 天数 | 当天盈亏 `x` | 决策过程 | 当前结尾最大 `cur` | 历史最高 `best` |
| --- | --- | --- | --- | --- |
| 第 1 天 | -2 | 起点直接初始化 | -2 | -2 |
| 第 2 天 | 3 | 前面 -2 拖后腿，果断重开 | 3 | 3 |
| 第 3 天 | -1 | 带着 3 还能剩 2，继续连着 | 2 | 3 |
| 第 4 天 | 4 | 带着 2 涨到 6，大赚一笔 | 6 | 6 |
| 第 5 天 | -8 | 6 加上 -8 掉成 -2 | -2 | 6 |
| 第 6 天 | 5 | 前面 -2 拖后腿，从 5 重开 | 5 | 6 |

看看第 3 天那个 `-1`，特别值得细品。当天虽然小亏 1 块，但前面攒的 `+3` 兜住了底，合起来还有 `+2`，所以没有放弃它；果然第 4 天来个 `+4`，直接冲出全场最高分 `6`（对应区间 `[3, -1, 4]`）。

整个过程只需要遍历数组 1 次，时间复杂度 $O(n)$，只用了 2 个变量，空间复杂度 $O(1)$。

## 什么时候该用它

只要题目要求在数组里找「连续子数组的最大和」，比如股票单次波动分析、信号能量峰值检测、二维矩阵压缩成一维后的最大子矩阵和，第一时间就该想到 Kadane 算法。

## 几个容易踩的坑

第一个坑是把 `best` 初始化成 0。万一数组里全是负数，像 `[-5, -2, -8]`，真实答案应该是 `-2`，初始化成 0 就会错返回一个压根不存在的空区间。正确做法是把 `cur` 和 `best` 都初始化成第一个元素 `nums[0]`，循环从下标 1 开始。

第二个坑是返回错变量。上面手算的最后一天，`cur` 是 5，但全场冠军 `best` 是 6，千万别顺手把 `cur` 返回出去了。

第三个坑是碰到变形题「最大子数组乘积」。加法里负数永远拖后腿，但乘法里两个负数相乘会负负得正，所以做乘积题时不能只记当前最大值，还得同步维护当前最小值。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def max_sub_array(nums: list[int]) -> int:
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 53: 最大子数组和 — Kadane O(n) 时间 O(1) 空间
function maxSubArray(nums) {
  let cur = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Kadane's Algorithm
// LC 53: 最大子数组和 — Kadane O(n) 时间 O(1) 空间
function maxSubArray(nums) {
  let cur = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}
```

</details>

## 配套 LeetCode 真题

- [#53 最大子数组和](https://leetcode.cn/problems/maximum-subarray/) (Medium)
- [#152 乘积最大子数组](https://leetcode.cn/problems/maximum-product-subarray/) (Medium)

## 常见问题 (FAQ)

**Q: Kadane 最大子数组和 的时间和空间复杂度分别是多少？**

Kadane 最大子数组和 的核心时间复杂度为 O(n)，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Kadane 最大子数组和？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Kadane 最大子数组和？**

核心状态转移 cur = max(x, cur + x)，前面的累加和拖后腿就果断重开，O(n) 解决连续子数组极值。在动态规划相关的刷题或工程研发中，当你遇到与 Kadane 最大子数组和、Kadane's Algorithm、kadane 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Kadane 最大子数组和 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Kadane 最大子数组和 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Kadane 最大子数组和 在真实后端或前端软件工程中有哪些应用？**

作为动态规划中的基础构建模块，Kadane 最大子数组和 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Kadane 最大子数组和 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「动态规划」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 差分数组 (Difference Array)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

差分数组（Difference Array），作为前缀和的逆运算，把频繁的「给区间 [L, R] 统一加减 v」从 O(n) 优化为 O(1) 端点打标。它的典型时间复杂度为 O(1) / O(n)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## 先看一个日常场景

鱼皮最近在「鱼厂」搞了一场为期 5 天的编程训练营，准备给每天安排一笔临时加餐预算，初始 5 天的预算都是 `[0, 0, 0, 0, 0]`（对应下标 `0` 到 `4`）。

活动期间临时来了 3 条通知，第 1 到 3 天每天加 50 元，第 2 到 5 天每天加 30 元，然后第 1 到 2 天因为有赞助，每天少批 20 元。现在需要算出这 5 天最终每天的预算。

## 暴力做法慢在哪

正常人拿到这个需求，多半会写个 `for` 循环，每来一条区间增减通知，就把 `[L, R]` 里的每一天挨个加上去。

只有 5 天当然眨眼就算完，可如果换成 10 万个航班座位，连续发来 10 万条「给第 L 站到第 R 站统统加上 v 位乘客」的指令，每次都老老实实遍历修改，总操作数会飙到 $O(qn)$，直接超时。

## 差分数组是怎么偷懒的

差分数组的思路特别巧妙，它就像给一段路立两块路牌。

数组 `diff[i]` 记录的其实是「今天比前一天多出多少钱」，也就是 `arr[i] - arr[i - 1]`。如果你把所有增量从左到右一路累加起来（做一次前缀和），就能把原数组完整还原出来。

妙的地方来了，想要给 `[L, R]` 这整段区间全部加上 `v`，根本不用挨个碰中间的元素！

你只要在入口 `diff[L]` 加上 `v`，告诉后面的累加器「从这里开始整体抬高 `v`」，再在出口后面一格 `diff[R + 1]` 减去 `v`，告诉累加器「走出区间后把刚加的 `v` 撤回来」。

**原本要修改几万个数字的活儿，现在只需要改 2 个位置，$O(1)$ 就能打完收工！**

## 一步步手算演示

拿鱼皮那 5 天预算演示一遍，初始差分数组 `diff = [0, 0, 0, 0, 0]`。

| 通知操作（0 起始下标） | 修改哪两个位置 | 修改后的 `diff` 数组 |
| --- | --- | --- |
| 区间 `[0, 2]` 加 `50` | `diff[0] += 50`，`diff[3] -= 50` | `[50, 0, 0, -50, 0]` |
| 区间 `[1, 4]` 加 `30` | `diff[1] += 30`，`4 + 1 = 5` 越界不管 | `[50, 30, 0, -50, 0]` |
| 区间 `[0, 1]` 减 `20` | `diff[0] -= 20`，`diff[2] += 20` | `[30, 30, 20, -50, 0]` |

3 条通知全部打完标记后，对 `[30, 30, 20, -50, 0]` 从左到右做一次前缀和累加。

第 0 天是 `30`，第 1 天是 `30 + 30 = 60`，第 2 天是 `60 + 20 = 80`，第 3 天是 `80 - 50 = 30`，第 4 天是 `30 + 0 = 30`。

最终预算 `[30, 60, 80, 30, 30]`，和逐天手算的结果分毫不差！总共 $q$ 次区间更新加最后 1 次还原，时间复杂度只有 $O(q + n)$，空间复杂度 $O(n)$。

## 什么时候该用它

差分数组最擅长处理「批量区间统一加减，最后统一查询结果」的场景，比如航班预订统计、拼车超载检测、活动高峰时段人数统计，甚至还能扩展成二维差分给矩阵里一块矩形区域批量加值。

## 写代码容易踩的坑

第一要注意右端点越界问题，当 `R` 刚好是数组最后一个下标时，`R + 1` 已经超界了。要么在减之前判断 `if (R + 1 < n)`，要么干脆把 `diff` 数组多开 1 格长度 `n + 1`，省心又不容易出 Bug。

第二要记住它的局限，差分数组只适合「先集中改、最后统一查」。如果业务要求「一边频繁区间修改、一边随时查某个位置的最新值」，每次查询都要重算前缀和就划不来了，这时候应该升级成树状数组或者线段树。

第三如果初始数组不全是 `0`，别忘了先把初始差分算好，让 `diff[0] = arr[0]`，其余位置 `diff[i] = arr[i] - arr[i - 1]`。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def corp_flight_bookings(bookings: list[list[int]], n: int) -> list[int]:
    diff = [0] * (n + 1)
    for first, last, seats in bookings:
        diff[first - 1] += seats
        diff[last] -= seats
    ans, cur = [], 0
    for i in range(n):
        cur += diff[i]
        ans.append(cur)
    return ans
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 1109: 航班预订统计 — 差分数组 O(1) 区间修改
function corpFlightBookings(bookings, n) {
  const diff = new Array(n + 1).fill(0);
  for (const [first, last, seats] of bookings) {
    diff[first - 1] += seats;
    diff[last] -= seats;
  }
  const ans = new Array(n);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    cur += diff[i];
    ans[i] = cur;
  }
  return ans;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Difference Array
// LC 1109: 航班预订统计 — 差分数组 O(1) 区间修改
function corpFlightBookings(bookings, n) {
  const diff = new Array(n + 1).fill(0);
  for (const [first, last, seats] of bookings) {
    diff[first - 1] += seats;
    diff[last] -= seats;
  }
  const ans = new Array(n);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    cur += diff[i];
    ans[i] = cur;
  }
  return ans;
}
```

</details>

## 配套 LeetCode 真题

- [#1109 航班预订统计](https://leetcode.cn/problems/corporate-flight-bookings/) (Medium)
- [#1094 拼车](https://leetcode.cn/problems/car-pooling/) (Medium)

## 常见问题 (FAQ)

**Q: 差分数组 的时间和空间复杂度分别是多少？**

差分数组 的核心时间复杂度为 O(1) / O(n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 差分数组？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 差分数组？**

作为前缀和的逆运算，把频繁的「给区间 [L, R] 统一加减 v」从 O(n) 优化为 O(1) 端点打标。在高频面试模式相关的刷题或工程研发中，当你遇到与 差分数组、Difference Array、differenceArray 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，差分数组 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 差分数组 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 差分数组 在真实后端或前端软件工程中有哪些应用？**

作为高频面试模式中的基础构建模块，差分数组 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 差分数组 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「高频面试模式」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

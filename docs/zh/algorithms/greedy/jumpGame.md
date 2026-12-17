# 跳跃游戏 (Jump Game)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

跳跃游戏（Jump Game），不断刷新「当前最远能跳到的覆盖范围」，用 O(n) 一步看透贪心如何替代 O(n²) DP。它的典型时间复杂度为 O(n)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n)` | `O(1)` | `O(n)` |

## 先看一个跳格子小游戏

鱼皮在玩一款跳格子闯关游戏，地面上排着一列数字地砖，比如 `[2, 3, 1, 1, 4]`。你一开始站在下标 `0`，每块地砖上的数字代表你站在这里**最多**能往前跳几步（可以跳满，也可以少跳几步）。

摆在眼前有两个问题。第一关问你，到底能不能跳到最后一块地砖？第二关更进一步，如果保证能到达终点，最少需要跳几步？

## 为什么不用双重循环

刚接触算法的同学看到这道题，很容易陷入「每一步我到底该跳 1 格还是跳 2 格」的纠结里。如果顺着动态规划去写，开一个数组记录每个格子能不能到达，再嵌套两层循环去枚举所有起跳点，时间复杂度会冲到 `O(n²)`。

一旦地砖拉长到几万块，双重循环就慢得受不了。其实这道题压根不用操心每一步具体落在哪块砖上！

## 只盯住最远能摸到哪

换个视角，把注意力放在一个变量上，**当前能覆盖到的最远下标 `maxReach`**。

你可以把 `maxReach` 想象成手电筒能照到的最远边界。站在下标 `0`，手电筒最远能照到 `0 + nums[0]`。接着从左到右逐格往前遍历。

每走到下标 `i`，先问自己一句，`i` 有没有超出当前的 `maxReach`？如果 `i > maxReach`，说明前面所有能站的地砖加起来都跨不到这里，中间彻底断路了，直接返回 `false`！

只要 `i <= maxReach`，就代表这一格你一定能站上来。那就顺手把这里能跳到的最远距离 `i + nums[i]` 和 `maxReach` 比一比，取更大的那个继续把光束往右推。只要某一步发现 `maxReach` 已经摸到或者超过了终点下标 `n - 1`，直接通关返回 `true`！

那第二关「求最少跳几步」（跳跃游戏 II）怎么顺手拿下呢？思路完全一脉相承！

多维护两个小变量，`curEnd` 表示「当前这一跳最远能覆盖的边界」，`nextReach` 表示「在抵达 `curEnd` 之前，顺路攒出来的下一跳最远边界」。你一路往前走，顺手不断刷新 `nextReach`，平时绝不轻易起跳；直到实在走到了 `curEnd` 的尽头、不跳就过不去了，才把步数 `steps` 加 1，同时把新边界 `curEnd` 一口气推到 `nextReach`。

## 拿两个例子手算一遍

先看能通关的 `[2, 3, 1, 1, 4]`（终点下标是 `4`）。

1. `i = 0`，砖上是 `2`，更新 `maxReach = max(0, 0 + 2) = 2`。
2. `i = 1`，在范围 `2` 以内，砖上是 `3`，更新 `maxReach = max(2, 1 + 3) = 4`。已经摸到终点 `4`，直接返回 `true`！

再看会卡死的 `[3, 2, 1, 0, 4]`。

1. `i = 0`，`maxReach = 3`。
2. `i = 1`，`1 + 2 = 3`，`maxReach` 保持 `3`。
3. `i = 2`，`2 + 1 = 3`，`maxReach` 保持 `3`。
4. `i = 3`，砖上是 `0`，`3 + 0 = 3`，`maxReach` 依然卡死在 `3`。
5. 轮到 `i = 4`，发现 `4 > 3`，压根跳不过 `0` 这道沟，直接返回 `false`！

**整个过程只从左到右遍历了一遍数组，时间复杂度 `O(n)`，额外空间只用了几个变量 `O(1)`，把 `O(n²)` 动态规划按在地上摩擦。**

## 哪些题能直接套

面试里除了原题 LC 55（跳跃游戏）和 LC 45（跳跃游戏 II），还有好几道披着不同外衣的变种题，比如 LC 1024（视频拼接，最少选几段短视频拼满整段时长）、LC 1326（灌溉花园的最少水龙头数目）。只要本质是「用最少的区间覆盖从起点到终点的整条数轴」，都能直接复用这套最远覆盖贪心模型。

## 写代码容易踩的坑

写跳跃游戏 II（求最少步数）时，最经典的失误是把 `for` 循环跑到了最后一个元素 `n - 1`。如果恰好在 `n - 1` 这一步触发了 `i === curEnd`，程序会在明明已经站上终点的情况下多算一次「原地起跳」！记住循环只遍历到 `n - 2` 就足够了。

第二个坑是漏看数组长度为 `1` 的情况（比如 `[0]`）。起点本身就已经是终点了，压根不用跳，应该返回可达（以及最少 `0` 步），千万别因为看到数字 `0` 就一刀切返回 `false`。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def min_jumps(nums: list[int]) -> int:
    jumps = cur_end = farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == cur_end:
            jumps += 1
            cur_end = farthest
    return jumps
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 45: 跳跃游戏 II — 贪心维护当前边界与最远覆盖
function minJumps(nums) {
  let jumps = 0, curEnd = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === curEnd) { jumps++; curEnd = farthest; }
  }
  return jumps;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Jump Game
// LC 45: 跳跃游戏 II — 贪心维护当前边界与最远覆盖
function minJumps(nums) {
  let jumps = 0, curEnd = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === curEnd) { jumps++; curEnd = farthest; }
  }
  return jumps;
}
```

</details>

## 配套 LeetCode 真题

- [#55 跳跃游戏](https://leetcode.cn/problems/jump-game/) (Medium)
- [#45 跳跃游戏 II](https://leetcode.cn/problems/jump-game-ii/) (Medium)

## 常见问题 (FAQ)

**Q: 跳跃游戏 的时间和空间复杂度分别是多少？**

跳跃游戏 的核心时间复杂度为 O(n)，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 跳跃游戏？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 跳跃游戏？**

不断刷新「当前最远能跳到的覆盖范围」，用 O(n) 一步看透贪心如何替代 O(n²) DP。在贪心算法相关的刷题或工程研发中，当你遇到与 跳跃游戏、Jump Game、jumpGame 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，跳跃游戏 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 跳跃游戏 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 跳跃游戏 在真实后端或前端软件工程中有哪些应用？**

作为贪心算法中的基础构建模块，跳跃游戏 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 跳跃游戏 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「贪心算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

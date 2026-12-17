# 股票 / 状态机 DP (State-Machine DP)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

股票 / 状态机 DP（State-Machine DP），用「持有 / 空仓 / 冷冻期」状态转换图一口气通杀 LeetCode 全部 6 道买卖股票与打家劫舍题。它的典型时间复杂度为 O(n)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(1)` | `O(n)` |

## 把每天操作画成状态图

鱼皮最近研究一只股票的每日收盘价，想算算怎么低买高卖赚得最多。如果只是买一次卖一次，看一眼历史最低价就能算出来。

可一旦规则加上限制，比如「卖出后必须歇 1 天冷冻期才能再买」，或者「最多只能交易 2 次」，脑子直接模拟买卖组合很快就会绕晕。

状态机 DP 的核心非常直白。每天收盘的时候，你手里其实只有少数几种固定的「身份」，把所有身份和它们之间允许的切换路线画成一张图，递推公式就自动长出来了。

## 为什么直接搜索会超时

如果每天都硬试「买」「卖」「观望」 3 种动作，30 天下来就是 $3^{30}$ 种操作序列，早把机器跑爆了。

仔细想想就会发现，你昨天到底是怎么折腾才赚到这笔钱的，其实根本不重要。决定明天能干嘛的，只取决于「今天收盘时你处于什么状态」以及「手里最多剩多少钱」。

## 五天股价手算演练

我们拿经典难题「含 1 天冷冻期的股票买卖」来练手，假设连续 5 天的股价是 `[1, 5, 3, 2, 7]`。

每天收盘后，鱼皮只可能处于 3 种状态之一。

- `hold` 表示手里正拿着股票。
- `sold` 表示今天刚刚把股票卖掉，明天被迫进入冷冻期。
- `rest` 表示手里没股票，而且明天随时可以买入。

再看看今天的状态怎么从昨天切换过来。

1. 今天想变成 `hold`，要么昨天就拿着没动，要么昨天处于 `rest` 今天花钱买入，公式是 `newHold = max(hold, rest - price)`。注意不能从 `sold` 买入，因为还在冷冻期！
2. 今天想变成 `sold`，只能昨天手里有股今天卖掉，公式是 `newSold = hold + price`。
3. 今天想变成 `rest`，要么昨天就在观望，要么昨天刚卖完今天熬过冷冻期解禁，公式是 `newRest = max(rest, sold)`。

下面用 `[1, 5, 3, 2, 7]` 把 5 天完整推演一遍。第 0 天股价 1，买入的话账面是 `-1`，没买的话 `sold` 和 `rest` 都是 0。

| 天数 | 股价 | 持有 `hold` | 刚卖出 `sold` | 可买空仓 `rest` |
| --- | --- | --- | --- | --- |
| 第 0 天 | 1 | -1 | 0 | 0 |
| 第 1 天 | 5 | -1 | 4 | 0 |
| 第 2 天 | 3 | -1 | 2 | 4 |
| 第 3 天 | 2 | 2 | 1 | 4 |
| 第 4 天 | 7 | 2 | 9 | 4 |

重点盯一下第 2 天和第 3 天。第 1 天以 5 块卖出赚了 4 块后，第 2 天这笔利润还锁在 `sold` 里，没法直接用来买 3 块的股票，只能先转进 `rest = 4`。

熬过第 2 天冷冻期，第 3 天股价降到 2 块，鱼皮用 `rest` 里解锁的 4 块买入，`hold` 变成了 `4 - 2 = 2`。第 4 天涨到 7 块立刻卖出，`2 + 7 = 9`，总利润稳拿 9 块，比死拿到最后（`7 - 1 = 6`）多赚了整整 3 块！

整个算法只需要 1 趟遍历，时间复杂度 $O(n)$，只存 3 个状态变量，空间复杂度 $O(1)$。

## 还有哪些题能直接套用

LeetCode 上全部 6 道买卖股票系列、打家劫舍、含手续费交易，甚至限制连续操作次数的排班问题，全都能先画出 2 到 4 个状态节点，再照着入边写出转移方程，思路完全通用。

## 写代码容易踩的坑

最隐蔽的 Bug 是直接原地覆盖变量。如果你先改了 `hold`，同一轮紧接着用新的 `hold` 去算 `sold`，就相当于当天买了当天又卖，逻辑全乱了。务必先用临时变量算出 `newHold`、`newSold`、`newRest`，最后统一赋值。

另外，初始状态要严格守住现实含义。第 0 天还没开盘时手里不可能凭空有股票，所以 `hold` 要初始化成 `-prices[0]`（或负无穷），千万别偷懒设成 0。最后返回结果时，记得取所有空仓状态的最大值 `max(sold, rest)`。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def max_profit_cooldown(prices: list[int]) -> int:
    hold, sold, rest = float("-inf"), 0, 0
    for p in prices:
        hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
    return max(sold, rest)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 309: 买卖股票的最佳时机含冷冻期 — 状态机 DP
function maxProfitWithCooldown(prices) {
  let hold = -Infinity, sold = 0, rest = 0;
  for (const p of prices) {
    const prevSold = sold;
    sold = hold + p;                 // 卖出进入冷冻期
    hold = Math.max(hold, rest - p); // 继续持有 或 从空闲买入
    rest = Math.max(rest, prevSold); // 保持空闲 或 冷冻结束
  }
  return Math.max(sold, rest);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of State-Machine DP
// LC 309: 买卖股票的最佳时机含冷冻期 — 状态机 DP
function maxProfitWithCooldown(prices) {
  let hold = -Infinity, sold = 0, rest = 0;
  for (const p of prices) {
    const prevSold = sold;
    sold = hold + p;                 // 卖出进入冷冻期
    hold = Math.max(hold, rest - p); // 继续持有 或 从空闲买入
    rest = Math.max(rest, prevSold); // 保持空闲 或 冷冻结束
  }
  return Math.max(sold, rest);
}
```

</details>

## 配套 LeetCode 真题

- [#121 买卖股票的最佳时机](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/) (Easy)
- [#309 买卖股票的最佳时机含冷冻期](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-with-cooldown/) (Medium)
- [#198 打家劫舍](https://leetcode.cn/problems/house-robber/) (Medium)

## 常见问题 (FAQ)

**Q: 股票 / 状态机 DP 的时间和空间复杂度分别是多少？**

股票 / 状态机 DP 的核心时间复杂度为 O(n)，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 股票 / 状态机 DP？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 股票 / 状态机 DP？**

用「持有 / 空仓 / 冷冻期」状态转换图一口气通杀 LeetCode 全部 6 道买卖股票与打家劫舍题。在动态规划相关的刷题或工程研发中，当你遇到与 股票 / 状态机 DP、State-Machine DP、stateMachineDp 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，股票 / 状态机 DP 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 股票 / 状态机 DP 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 股票 / 状态机 DP 在真实后端或前端软件工程中有哪些应用？**

作为动态规划中的基础构建模块，股票 / 状态机 DP 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 股票 / 状态机 DP 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「动态规划」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

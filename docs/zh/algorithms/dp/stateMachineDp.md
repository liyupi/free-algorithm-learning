# 股票 / 状态机 DP (State-Machine DP)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

股票 / 状态机 DP（State-Machine DP）是用「持有 / 空仓 / 冷冻期」状态转换图一口气通杀 LeetCode 全部 6 道买卖股票与打家劫舍题。时间复杂度为 O(n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(1)` | `O(n)` |

## 一句话建立直觉

**股票 / 状态机 DP**属于「动态规划」核心板块。用最通俗的话来说：用「持有 / 空仓 / 冷冻期」状态转换图一口气通杀 LeetCode 全部 6 道买卖股票与打家劫舍题。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **股票 / 状态机 DP** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「股票 / 状态机 DP、State-Machine DP、stateMachineDp、买卖股票的最佳时机」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **股票 / 状态机 DP** 能否把瓶颈降维打击。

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

股票 / 状态机 DP 的核心时间复杂度为 O(n)，空间复杂度为 O(1)。

**Q: 零基础怎么最快掌握 股票 / 状态机 DP？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 股票 / 状态机 DP？**

用「持有 / 空仓 / 冷冻期」状态转换图一口气通杀 LeetCode 全部 6 道买卖股票与打家劫舍题。 遇到 股票 / 状态机 DP、State-Machine DP、stateMachineDp 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 股票 / 状态机 DP 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

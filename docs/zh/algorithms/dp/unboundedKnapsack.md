# 完全背包问题 (Unbounded Knapsack)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

完全背包问题（Unbounded Knapsack）是每种物品可无限重复拿取：只需把 0-1 背包的内层循环改成正序遍历，看清一字之差的底层原因。时间复杂度为 O(nW)，空间复杂度为 O(W)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(nW)` | `O(W)` | `O(nW)` |

## 一句话建立直觉

**完全背包问题**属于「动态规划」核心板块。用最通俗的话来说：每种物品可无限重复拿取：只需把 0-1 背包的内层循环改成正序遍历，看清一字之差的底层原因。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **完全背包问题** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(nW)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(W)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「完全背包问题、Unbounded Knapsack、unboundedKnapsack、无限背包」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **完全背包问题** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def unbounded_knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    dp = [0] * (capacity + 1)
    for wt, val in zip(weights, values):
        for w in range(wt, capacity + 1):
            dp[w] = max(dp[w], dp[w - wt] + val)
    return dp[capacity]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 完全背包：内层容量正序遍历，允许每种物品无限次选取
function unboundedKnapsack(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    for (let w = weights[i]; w <= capacity; w++) {
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Unbounded Knapsack
// 完全背包：内层容量正序遍历，允许每种物品无限次选取
function unboundedKnapsack(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    for (let w = weights[i]; w <= capacity; w++) {
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}
```

</details>

## 配套 LeetCode 真题

- [#518 零钱兑换 II](https://leetcode.cn/problems/coin-change-ii/) (Medium)
- [#279 完全平方数](https://leetcode.cn/problems/perfect-squares/) (Medium)

## 常见问题 (FAQ)

**Q: 完全背包问题 的时间和空间复杂度分别是多少？**

完全背包问题 的核心时间复杂度为 O(nW)，空间复杂度为 O(W)。

**Q: 零基础怎么最快掌握 完全背包问题？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 完全背包问题？**

每种物品可无限重复拿取：只需把 0-1 背包的内层循环改成正序遍历，看清一字之差的底层原因。 遇到 完全背包问题、Unbounded Knapsack、unboundedKnapsack 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 完全背包问题 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

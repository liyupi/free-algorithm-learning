# 组合与组合总和 (Combinations & Combination Sum)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

组合与组合总和（Combinations & Combination Sum）是靠 startIndex 避免回头选出重复组合，加上排序剪枝高效解决组合总和 I/II/III。时间复杂度为 O(C(n,k) · k)，空间复杂度为 O(k)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(C(n,k) · k)` | `O(k)` | `O(C(n,k) · k)` |

## 一句话建立直觉

**组合与组合总和**属于「回溯算法」核心板块。用最通俗的话来说：靠 startIndex 避免回头选出重复组合，加上排序剪枝高效解决组合总和 I/II/III。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **组合与组合总和** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(C(n,k) · k)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(k)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「组合与组合总和、Combinations & Combination Sum、combinations、组合总和」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **组合与组合总和** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 组合与组合总和 (Combinations & Combination Sum) — Reference Skeleton
// Time: O(C(n,k) · k) | Space: O(k)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Combinations & Combination Sum
// 组合与组合总和 (Combinations & Combination Sum) — Reference Skeleton
// Time: O(C(n,k) · k) | Space: O(k)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## 常见问题 (FAQ)

**Q: 组合与组合总和 的时间和空间复杂度分别是多少？**

组合与组合总和 的核心时间复杂度为 O(C(n,k) · k)，空间复杂度为 O(k)。

**Q: 零基础怎么最快掌握 组合与组合总和？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 组合与组合总和？**

靠 startIndex 避免回头选出重复组合，加上排序剪枝高效解决组合总和 I/II/III。 遇到 组合与组合总和、Combinations & Combination Sum、combinations 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 组合与组合总和 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

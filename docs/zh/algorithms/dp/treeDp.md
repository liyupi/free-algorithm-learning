# 树形 DP (Tree DP)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

树形 DP（Tree DP）是结合后序遍历把子树状态汇总给父节点，轻松拿下打家劫舍 III、二叉树直径与最大路径和。时间复杂度为 O(n)，空间复杂度为 O(h)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(h)` | `O(n)` |

## 一句话建立直觉

**树形 DP**属于「动态规划」核心板块。用最通俗的话来说：结合后序遍历把子树状态汇总给父节点，轻松拿下打家劫舍 III、二叉树直径与最大路径和。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **树形 DP** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(h)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「树形 DP、Tree DP、treeDp、打家劫舍III」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **树形 DP** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def rob_tree(root) -> int:
    def dfs(node):
        if not node:
            return (0, 0)
        ls, lt = dfs(node.left)
        rs, rt = dfs(node.right)
        return (max(ls, lt) + max(rs, rt), node.val + ls + rs)
    return max(dfs(root))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 337: 打家劫舍 III — 后序遍历返回 [不偷当前, 偷当前]
function robTree(root) {
  function dfs(node) {
    if (!node) return [0, 0];
    const [lSkip, lTake] = dfs(node.left);
    const [rSkip, rTake] = dfs(node.right);
    const skip = Math.max(lSkip, lTake) + Math.max(rSkip, rTake);
    const take = node.val + lSkip + rSkip;
    return [skip, take];
  }
  return Math.max(...dfs(root));
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Tree DP
// LC 337: 打家劫舍 III — 后序遍历返回 [不偷当前, 偷当前]
function robTree(root) {
  function dfs(node) {
    if (!node) return [0, 0];
    const [lSkip, lTake] = dfs(node.left);
    const [rSkip, rTake] = dfs(node.right);
    const skip = Math.max(lSkip, lTake) + Math.max(rSkip, rTake);
    const take = node.val + lSkip + rSkip;
    return [skip, take];
  }
  return Math.max(...dfs(root));
}
```

</details>

## 配套 LeetCode 真题

- [#337 打家劫舍 III](https://leetcode.cn/problems/house-robber-iii/) (Medium)
- [#124 二叉树中的最大路径和](https://leetcode.cn/problems/binary-tree-maximum-path-sum/) (Hard)

## 常见问题 (FAQ)

**Q: 树形 DP 的时间和空间复杂度分别是多少？**

树形 DP 的核心时间复杂度为 O(n)，空间复杂度为 O(h)。

**Q: 零基础怎么最快掌握 树形 DP？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 树形 DP？**

结合后序遍历把子树状态汇总给父节点，轻松拿下打家劫舍 III、二叉树直径与最大路径和。 遇到 树形 DP、Tree DP、treeDp 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 树形 DP 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

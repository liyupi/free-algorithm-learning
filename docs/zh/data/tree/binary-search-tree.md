# 二叉搜索树（BST） (Binary Search Tree (BST))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉搜索树（BST）（Binary Search Tree (BST)）是左子树全小于根、右子树全大于根，中序遍历直接输出有序序列，平均 O(log n) 查插删。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**二叉搜索树（BST）**属于「树形结构」核心板块。用最通俗的话来说：左子树全小于根、右子树全大于根，中序遍历直接输出有序序列，平均 O(log n) 查插删。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **二叉搜索树（BST）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「二叉搜索树（BST）、Binary Search Tree (BST)、binary-search-tree、BST」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **二叉搜索树（BST）** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 二叉搜索树（BST） (Binary Search Tree (BST)) — Reference Skeleton
// Time: O(log n) | Space: O(n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Binary Search Tree (BST)
// 二叉搜索树（BST） (Binary Search Tree (BST)) — Reference Skeleton
// Time: O(log n) | Space: O(n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## 常见问题 (FAQ)

**Q: 二叉搜索树（BST） 的时间和空间复杂度分别是多少？**

二叉搜索树（BST） 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 二叉搜索树（BST）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 二叉搜索树（BST）？**

左子树全小于根、右子树全大于根，中序遍历直接输出有序序列，平均 O(log n) 查插删。 遇到 二叉搜索树（BST）、Binary Search Tree (BST)、binary-search-tree 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 二叉搜索树（BST） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

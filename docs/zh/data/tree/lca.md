# 最近公共祖先（LCA） (Lowest Common Ancestor (LCA))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最近公共祖先（LCA）（Lowest Common Ancestor (LCA)）是自底向上后序递归精髓 + 二进制倍增 O(log n) 在线查询，大厂二叉树面试最高频压轴题。典型操作复杂度：访问 O(n)、查找 O(n)、插入 —、删除 —，空间复杂度 O(h)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(n)` | `O(h)` | `O(n)` |

## 一句话建立直觉

**最近公共祖先（LCA）**属于「树形结构」核心板块。用最通俗的话来说：自底向上后序递归精髓 + 二进制倍增 O(log n) 在线查询，大厂二叉树面试最高频压轴题。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **最近公共祖先（LCA）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(n)` | 按位置或键读取元素 |
| 查找（Search） | `O(n)` | 定位目标元素是否存在 |
| 插入（Insert） | `—` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `—` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(h)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「最近公共祖先（LCA）、Lowest Common Ancestor (LCA)、lca、最近公共祖先」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **最近公共祖先（LCA）** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def lowest_common_ancestor(root, p, q):
    if not root or root is p or root is q:
        return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    return root if left and right else (left or right)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 236: 二叉树的最近公共祖先 — 6 行后序递归巅峰之作
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root; // p 和 q 分居左右子树，当前节点即 LCA
  return left || right;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Lowest Common Ancestor (LCA)
// LC 236: 二叉树的最近公共祖先 — 6 行后序递归巅峰之作
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root; // p 和 q 分居左右子树，当前节点即 LCA
  return left || right;
}
```

</details>

## 配套 LeetCode 真题

- [#236 二叉树的最近公共祖先](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/) (Medium)
- [#235 二叉搜索树的最近公共祖先](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-search-tree/) (Medium)

## 常见问题 (FAQ)

**Q: 最近公共祖先（LCA） 的时间和空间复杂度分别是多少？**

最近公共祖先（LCA） 的核心时间复杂度为 O(n)，空间复杂度为 O(h)。

**Q: 零基础怎么最快掌握 最近公共祖先（LCA）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 最近公共祖先（LCA）？**

自底向上后序递归精髓 + 二进制倍增 O(log n) 在线查询，大厂二叉树面试最高频压轴题。 遇到 最近公共祖先（LCA）、Lowest Common Ancestor (LCA)、lca 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 最近公共祖先（LCA） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

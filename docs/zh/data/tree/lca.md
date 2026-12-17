# 最近公共祖先（LCA） (Lowest Common Ancestor (LCA))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最近公共祖先（LCA）（Lowest Common Ancestor (LCA)），自底向上后序递归精髓 + 二进制倍增 O(log n) 在线查询，大厂二叉树面试最高频压轴题。它的典型操作复杂度为访问 O(n)、查找 O(n)、插入 —、删除 —，空间复杂度为 O(h)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(n)` | `O(h)` | `O(n)` |

## 像 Git 找分叉起点

鱼皮平时用 Git 合并两条功能分支时，Git 会沿着提交历史一路往回找，先确定两条分支当年是从哪次提交分叉出去的。

放到二叉树里，给你两个节点 `p` 和 `q`，找出深度最深、同时是它们俩祖先的节点（一个节点也可以算自己的祖先），这就是面试超高频题「最近公共祖先（LCA）」。

朴素做法是先分别记录从根到 `p` 和 `q` 的两条路径数组，再逐个比对找分叉点，虽然直白，却需要额外存路径。换个后序递归思路，不到 10 行代码就能一步到位！

## 让左右子树向上汇报

给递归函数 `findLCA(root, p, q)` 定一个清晰职责，负责在当前子树里寻找 `p` 和 `q`。两个都找到就返回最近公共祖先，只找到一个就原样把那个节点报上去，都没找到就返回空。

第 1 步，如果 `root` 为空，或者 `root` 本身就是 `p` 或 `q`，直接返回 `root`，连下面都不用继续钻了。

第 2 步，分别让左子树去查找拿到 `left`，让右子树去查找拿到 `right`。

第 3 步，看两边汇报结果。**如果 `left` 和 `right` 都不为空，说明 `p` 和 `q` 刚好一左一右分居在两侧，那 `root` 就是它们第一次汇合的最近公共祖先，直接返回 `root`！**

如果只有一边不为空，说明两个节点都在那一侧（或者目前只发现了其中一个），把非空那边原样往上汇报就行；两边全空就返回空。每个节点最多访问一次，时间复杂度 $O(n)$，空间复杂度为树高 $O(h)$。

## 6 节点手算演示

来看下面这棵 6 节点树，先找 `LCA(6, 2)`。

```text
      3
     / \
    5   1
   / \   \
  6   2   8
```

往左钻到 `6` 命中 `p = 6`，返回 `6`；到 `2` 命中 `q = 2`，返回 `2`。回到节点 `5`，收到 `left = 6` 和 `right = 2` 全非空，节点 `5` 立刻确认自己就是答案并向上汇报 `5`。

另一边根节点 `3` 让右子树 `1` 去查找，`1` 和 `8` 都没命中目标，返回空。根节点 `3` 收到 `left = 5`、`right = null`，直接返回 `5`！

再验算上下级情况 `LCA(5, 6)`。走到 `5` 时直接命中 `p = 5` 立刻返回 `5`，右子树返回空，根节点 `3` 依然稳稳返回 `5`！

## 进阶加速与避坑

如果是二叉搜索树（LC 235），根本不用两边都找，比较大小一路往左或往右走就能在 $O(h)$ 出结果。如果要对静态树做几十万次在线查询，工程上会用「二进制倍增（Binary Lifting）」预处理往上跳 $2^k$ 步的祖先，单次查询压到 $O(\log n)$。

写普通二叉树 LCA（LC 236）要防住三个坑。第一，上面提前返回的模板默认 `p` 和 `q` **一定都在树里**；如果题目允许其中一个节点不存在，必须完整遍历整棵树并用计数器确认两个都找到。第二，牢记节点可以是自己的祖先，千万别找到 `p` 之后硬去返回它的父节点。第三，遇到深度十万级的退化链状树时，递归可能栈溢出，可以改用循环记录每个节点的父指针再向上找交点。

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

最近公共祖先（LCA） 的核心时间复杂度为 O(n)，空间复杂度为 O(h)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 最近公共祖先（LCA）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 最近公共祖先（LCA）？**

自底向上后序递归精髓 + 二进制倍增 O(log n) 在线查询，大厂二叉树面试最高频压轴题。在树形结构相关的刷题或工程研发中，当你遇到与 最近公共祖先（LCA）、Lowest Common Ancestor (LCA)、lca 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，最近公共祖先（LCA） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 最近公共祖先（LCA） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 最近公共祖先（LCA） 在真实后端或前端软件工程中有哪些应用？**

作为树形结构中的基础构建模块，最近公共祖先（LCA） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 最近公共祖先（LCA） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「树形结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

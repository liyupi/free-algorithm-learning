# 树形 DP (Tree DP)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

树形 DP（Tree DP），结合后序遍历把子树状态汇总给父节点，轻松拿下打家劫舍 III、二叉树直径与最大路径和。它的典型时间复杂度为 O(n)，空间复杂度为 O(h)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(h)` | `O(n)` |

## 年会聚餐怎么选人

鱼皮公司准备办一场年会聚餐，团队组织架构正好是一棵树。为了让大伙儿放开玩，规矩定得很直白，**直接上下级不能同时参加**。

每个人都有一个活跃度分数，怎么挑名单才能让到场员工的总活跃度最高？这就是经典的树形 DP 问题，也是面试高频题「打家劫舍 III」背后的同一套模型。

## 为什么隔层选会算错

不少零基础朋友看到这题，第一反应就是按层级「选奇数层，或者选偶数层」，比一比哪边总分高。

可惜这个想法在树上很容易漏算最优解！假设公司有 5 个人，老板 `A` 活跃度 6，手下带 2 个组长 `B`（4 分）和 `C`（7 分），`B` 下面还有 2 个员工 `D`（3 分）和 `E`（2 分）。

如果选奇数层（`A + D + E`），总分是 `6 + 3 + 2 = 11`。如果选偶数层（`B + C`），总分也是 `4 + 7 = 11`。

可实际上，我们可以让 `A` 和 `B` 都不去，把第 2 层的 `C` 和第 3 层的 `D`、`E` 一起请过来！他们之间没有任何直接上下级关系，总分直接冲到 `7 + 3 + 2 = 12`，把隔层选法稳稳比下去了。

## 从叶子往上汇报状态

树形 DP 解决这类问题的核心姿势，是**后序遍历**（先算完所有子节点，再汇总给父节点）。

给每个节点 `u` 算 2 个数字。`dp[u][0]` 表示「不选 `u` 时，这棵子树能拿到的最高分」；`dp[u][1]` 表示「选了 `u` 时，这棵子树能拿到的最高分」。

规则一清二楚。

- 如果不选 `u`，它的每个直接下属 `v` 去不去都行，挑更高的一种加起来，也就是 `dp[u][0] = sum(max(dp[v][0], dp[v][1]))`。
- 如果选了 `u`，它的直接下属 `v` 全部不能去，只能拿下属「不去」的分数，也就是 `dp[u][1] = score[u] + sum(dp[v][0])`。

我们把刚才那棵 5 人公司树从底往上算一遍。

1. 叶子节点 `D` 没下属，`dp[D] = [0, 3]`；同理 `dp[E] = [0, 2]`，`dp[C] = [0, 7]`。
2. 汇总到组长 `B`（4 分），不选 `B` 时拿到 `max(0, 3) + max(0, 2) = 5`；选 `B` 时拿到 `4 + 0 + 0 = 4`，所以 `dp[B] = [5, 4]`。
3. 最后汇总到老板 `A`（6 分），不选 `A` 时拿到 `max(5, 4) + max(0, 7) = 12`；选 `A` 时拿到 `6 + 5 + 0 = 11`，所以 `dp[A] = [12, 11]`。

根节点取最大值 `max(12, 11) = 12`，刚好抓出了 `C + D + E` 这个跨层最优解！整棵树每个节点只访问 1 次，时间复杂度 $O(n)$，空间复杂度等于树高 $O(h)$。

## 什么时候该用它

凡是数据天然长成树形结构（二叉树、公司层级、目录树、无环连通图），并且父节点的答案需要靠合并子树信息才能算出来，像「二叉树最大路径和」「树的直径」「监控二叉树」，都是树形 DP 的典型战场。

## 写代码要注意什么

最常踩的坑是把不选父节点误写成「必须选子节点」。你看刚才组长 `B` 和老板 `A` 都没选，才腾出空间让 `C`、`D`、`E` 一起上场，所以不选 `u` 时子节点必须取 `max(dp[v][0], dp[v][1])`，千万别写死成 `dp[v][1]`。

另外一个坑出现在无向邻接表存的通用树里。由于边是双向存的，写 DFS 时必须把 `parent` 参数传下去，遇到父节点直接跳过，否则父子来回互跳，程序瞬间栈溢出。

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

树形 DP 的核心时间复杂度为 O(n)，空间复杂度为 O(h)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 树形 DP？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 树形 DP？**

结合后序遍历把子树状态汇总给父节点，轻松拿下打家劫舍 III、二叉树直径与最大路径和。在动态规划相关的刷题或工程研发中，当你遇到与 树形 DP、Tree DP、treeDp 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，树形 DP 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 树形 DP 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 树形 DP 在真实后端或前端软件工程中有哪些应用？**

作为动态规划中的基础构建模块，树形 DP 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 树形 DP 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「动态规划」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

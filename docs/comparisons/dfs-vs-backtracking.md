# DFS vs Backtracking / 深度优先搜索（DFS）vs 回溯算法

> Live interactive comparison: [https://algo.codefather.cn/en/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** DFS is a linear O(V + E) graph/tree traversal where visited nodes typically stay marked permanently. Backtracking is a decision-tree search that adds explicit state restoration (choose → recurse → undo) so elements can be reused across sibling solution branches.

**核心结论 (ZH):** 深度优先搜索泛指沿着树或图纵向探索全部可达节点的遍历策略，每个节点标记访问后通常不再取消，总耗时与节点边数成线性关系；回溯算法是在决策树上通过「做选择、进入下一层、撤销选择」枚举所有合法组合或排列的搜索框架，撤销状态让同一元素能在其他分支中被重新选择。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Undo / State Restore (是否撤销访问标记) | Visited stays marked permanently / 普通图遍历访问过即永久标记 | Explicitly restores path and visited state / 返回上层前必须撤销当前选择与标记 |
| Typical Complexity (复杂度量级) | Polynomial O(V + E) / 多项式时间 O(V + E) | Exponential / factorial O(2ⁿ) or O(n!) / 指数或阶乘级 O(2ⁿ) / O(n!) |
| Classic Problems (典型题目) | Number of Islands, tree traversals / 岛屿数量、二叉树遍历、连通分量 | Permutations, Subsets, N-Queens, Word Search / 全排列、子集、N 皇后、单词搜索 |

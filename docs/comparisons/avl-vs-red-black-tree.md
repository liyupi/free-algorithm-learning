# AVL Tree vs Red-Black Tree / AVL 树 vs 红黑树

> Live interactive comparison: [https://algo.codefather.cn/en/compare/avl-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/avl-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/avl-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** AVL trees enforce strict height balance (|diff| ≤ 1) for slightly faster lookups but up to O(log n) rotations on deletion. Red-Black trees relax balance (longest path ≤ 2× shortest), bounding rotations to ≤ 2 on insert and ≤ 3 on delete — ideal for mixed read/write workloads.

**核心结论 (ZH):** AVL 树要求任意节点左右子树高度差不超过 1，查询速度略快但插入/删除可能触发多达 O(log n) 次旋转；红黑树放宽平衡条件（最长路径不超过最短路径 2 倍），插入最多 2 次旋转、删除最多 3 次旋转，在写多读多的综合工程场景下性能更均衡。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Balance Strictness (平衡严格度) | Strict (height diff ≤ 1) / 严格平衡（高度差 ≤ 1） | Relaxed (max path ≤ 2× min) / 近似平衡（最长路径 ≤ 2×最短） |
| Lookup Speed (查询速度) | Slightly faster (shorter height) / 略快（树高更矮） | O(log n) (slightly taller) / O(log n)（略高于 AVL） |
| Rotations on Update (插入/删除旋转次数) | Up to O(log n) on delete / 删除最坏需 O(log n) 次旋转 | ≤ 2 on insert, ≤ 3 on delete / 插入 ≤ 2 次，删除 ≤ 3 次（常数级） |
| Real-World Usage (工程代表) | Read-heavy in-memory lookups / 读极多写极少的内存字典 | Java TreeMap, C++ std::map, Linux epoll/CFS / Java TreeMap/HashMap、C++ map、Linux epoll/CFS |

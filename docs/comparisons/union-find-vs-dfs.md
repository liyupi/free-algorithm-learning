# Union-Find vs DFS / 并查集（Union-Find）vs 深度优先搜索（DFS）

> Live interactive comparison: [https://algo.codefather.cn/en/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** DFS is simplest when the entire graph or grid is static and known upfront. Union-Find shines when edges arrive dynamically or you need near-O(1) online connectivity and cycle checks (such as Kruskal's MST and Redundant Connection).

**核心结论 (ZH):** 如果整张图在一开始就完全给定且只需要静态遍历连通块，深度优先搜索直接顺着邻接表或网格递归即可，无需额外数据结构；如果边是动态一条条加入的，或者需要边连边实时判断两个节点是否已经连通、是否构成环路，并查集接近常数时间的动态合并能力拥有压倒性优势。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Dynamic Edge Additions (动态加边查询连通性) | Near-O(1) online union & find / 接近 O(1) 实时合并与查询 | Must re-traverse after updates / 每次加边后需重新搜索或维护状态 |
| Concrete Path Reconstruction (找具体路径) | Connectivity only — no exact path / 只知道是否连通，不记录具体路径 | Naturally reconstructs concrete paths / 天然记录遍历路径与父子关系 |
| Graph Direction (适用方向性) | Designed for undirected equivalence classes / 主要用于无向图的等价关系合并 | Works on both directed and undirected graphs / 有向图与无向图全面通吃 |

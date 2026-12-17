# BFS vs DFS / 广度优先搜索 BFS vs 深度优先搜索 DFS

> Live interactive comparison: [https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** BFS explores level-by-level with a queue and guarantees the shortest path in unweighted graphs, using O(width) memory. DFS dives deep via recursion or a stack using O(height) memory, making it ideal for cycle detection, topological sort, connected components, and backtracking.

**核心结论 (ZH):** BFS（广度优先搜索）使用队列按层向外扩张，能保证在无权图中第一次到达终点即为最短路径，但空间复杂度与最宽层节点数成正比；DFS（深度优先搜索）使用递归或显式栈一条路走到底再回溯，空间仅与最大深度成正比，适合连通性检测、拓扑排序、判环与全排列/组合回溯。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Core Data Structure (底层数据结构) | Queue (FIFO) / 队列（FIFO） | Call Stack / Explicit Stack (LIFO) / 递归调用栈 / 显式栈（LIFO） |
| Unweighted Shortest Path (无权图最短路径) | Guaranteed shortest path / 天然保证首次到达即最短 | Not guaranteed / 不保证（需穷举所有路径） |
| Space Complexity (空间复杂度) | O(max breadth) / O(最宽层宽度)，宽树较费内存 | O(max depth) / O(最大深度)，极深图需防爆栈 |
| Best Use Cases (典型应用) | Shortest maze path, level-order traversal, multi-source spread / 迷宫最少步数、社交 N 度好友、层序遍历 | Backtracking, cycle detection, topological sort, Tarjan / 岛屿连通块、回溯组合/子集、判环、Tarjan |

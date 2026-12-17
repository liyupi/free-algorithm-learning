# Dijkstra vs Bellman-Ford / Dijkstra vs Bellman-Ford 最短路径

> Live interactive comparison: [https://algo.codefather.cn/en/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Dijkstra uses a greedy min-heap to solve non-negative single-source shortest paths in O((V+E) log V), while Bellman-Ford relaxes all edges V-1 times in O(VE) to handle negative edge weights and detect negative cycles.

**核心结论 (ZH):** Dijkstra 算法基于贪心与小根堆，在所有边权非负时以 O((V+E) log V) 高速求出单源最短路径，但无法处理负权边；Bellman-Ford 通过对所有边执行 V-1 轮松弛，支持负权边并能在第 V 轮检测负权环，时间复杂度为 O(VE)。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Time Complexity (时间复杂度) | O((V + E) log V) with min-heap / O((V + E) log V)（优先队列） | O(V · E) / O(V · E) |
| Negative Weights (支持负权边) | No (breaks greedy invariant) / 不支持（会错锁距离） | Yes / 完全支持 |
| Negative Cycle Detection (检测负权环) | No / 不能 | Yes (V-th pass detects) / 第 V 轮仍可松弛即存在负环 |
| At-Most-K-Stops Variant (限制最多 K 条边) | Tricky with visited locking / 较难直接约束 | Natural — simply run K iterations (LC 787) / 天然只需循环 K 轮（LeetCode 787） |

# Floyd-Warshall vs Dijkstra / Floyd-Warshall vs Dijkstra 最短路

> Live interactive comparison: [https://algo.codefather.cn/en/compare/floyd-vs-dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/floyd-vs-dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/floyd-vs-dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Dijkstra solves single-source shortest paths on non-negative graphs in O((V+E) log V), scaling effortlessly to tens of thousands of vertices. Floyd-Warshall computes all-pairs shortest paths in 5 lines of O(V³) DP and handles negative edges (without negative cycles), ideal for small dense graphs (V ≤ 400).

**核心结论 (ZH):** Dijkstra 算法面向单一起点出发的非负权图，借助优先队列可以在 O((V+E) log V) 内飞速处理数万个节点的大图；Floyd-Warshall 算法通过三层极简循环一次性求出图中任意两点之间的最短距离，并能容忍无负环的负权边，非常适合顶点数在几百以内的小规模稠密图。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Query Scope (求解范围) | All-pairs shortest paths at once / 一次求出任意两点间的全源最短路 | Single-source to all destinations / 单一起点到其余所有点的最短路 |
| Time Complexity (时间复杂度) | O(V³) / O(V³) | O((V + E) log V) / O((V + E) log V) |
| Negative Edge Support (负权边支持) | Supported (no negative cycles) / 支持无负环的负权边 | Unsupported / 不支持负权边 |

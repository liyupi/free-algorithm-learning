# Prim vs Kruskal (MST) / Prim vs Kruskal 最小生成树

> Live interactive comparison: [https://algo.codefather.cn/en/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Prim grows an MST vertex-by-vertex in O(E log V) (or O(V²) dense), excelling on dense graphs. Kruskal sorts all edges and merges components with Union-Find in O(E log E), offering simpler code and top speed on sparse graphs.

**核心结论 (ZH):** Prim 算法从单个顶点出发每次选连向未访问集合的最小边，时间复杂度 O(E log V)（邻接矩阵朴素版 O(V²)），适合边很多的稠密图；Kruskal 算法将全部边按权值排序后配合并查集依次挑不构成环的最小边，复杂度 O(E log E)，代码极简且特别适合稀疏图。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Strategy (扩张视角) | Vertex-centric growth / 加点法（维护已选点集） | Edge-centric sort + Union-Find / 加边法（全局边排序 + 并查集） |
| Time Complexity (时间复杂度) | O(E log V) or O(V²) dense / O(E log V) 或 稠密图 O(V²) | O(E log E) / O(E log E) |
| Best Graph Type (最适合图类型) | Dense graphs (E ≈ V²) / 稠密图（E ≈ V²） | Sparse graphs & edge-list inputs / 稀疏图（E ≈ V）与边列表输入 |

# Quick Sort vs Heap Sort / 快速排序 vs 堆排序

> Live interactive comparison: [https://algo.codefather.cn/en/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Quick Sort wins in practice (often 2–3× faster) due to sequential memory scans and superb CPU cache locality, despite an O(n²) worst case. Heap Sort guarantees O(n log n) worst-case time in O(1) space, making it the ideal fallback inside Introsort.

**核心结论 (ZH):** 快速排序虽然在极端基准下存在退化到平方时间的风险，但它在连续内存上的顺序扫描带来了极高的 CPU 缓存命中率，实战速度常常比堆排序快两到三倍；堆排序胜在最坏时间严格封顶且原地零递归栈，因此常作为快速排序递归过深时的兜底方案。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Worst-Case Time (最坏时间复杂度) | O(n²) (rare with random/median pivot) / O(n²)（随机基准几乎不会触发） | Strictly guaranteed O(n log n) / 严格稳定在 O(n log n) |
| Space Complexity (空间复杂度) | O(log n) call stack / O(log n) 递归调用栈 | Strict O(1) auxiliary space / 严格 O(1) 原地排序 |
| CPU Cache Locality (CPU 缓存局部性) | Excellent sequential scans / 极佳（相邻元素连续读写） | Poor (jumps between i and 2i+1) / 较差（父子节点按倍增下标跳跃访问） |

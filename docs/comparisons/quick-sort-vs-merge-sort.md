# Quick Sort vs Merge Sort / 快速排序 vs 归并排序

> Live interactive comparison: [https://algo.codefather.cn/en/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Both Quick Sort and Merge Sort are O(n log n) divide-and-conquer algorithms. Quick Sort sorts in-place in O(log n) stack space with superior CPU cache locality, but is unstable and degrades to O(n²) on bad pivots. Merge Sort guarantees O(n log n) worst-case time and stability at the cost of O(n) auxiliary array space, making it ideal for linked lists and external disk sorting.

**核心结论 (ZH):** 快速排序与归并排序都是平均时间复杂度 O(n log n) 的分治排序算法。快速排序是原地排序（空间 O(log n)）、缓存局部性极好，但最坏退化为 O(n²) 且不稳定；归并排序无论输入如何都稳定保证 O(n log n) 且保持相等元素相对顺序，但数组实现需要 O(n) 额外空间，且在链表排序和外部大文件排序中具有绝对优势。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Average Time (平均时间复杂度) | O(n log n) / O(n log n) | O(n log n) / O(n log n) |
| Worst-Case Time (最坏时间复杂度) | O(n²) (mitigated via random/median-of-3 pivot) / O(n²)（随机基准/三数取中可规避） | Guaranteed O(n log n) / 稳定 O(n log n) |
| Space Complexity (空间复杂度) | O(log n) in-place / O(log n) 原地排序 | O(n) array buffer (O(log n) for linked list) / O(n) 辅助数组（链表为 O(log n)） |
| Stability (稳定性) | Unstable / 不稳定 | Stable / 稳定（相等元素次序不变） |
| Cache Locality (CPU 缓存友好度) | Excellent (in-place sequential scans) / 极高（连续内存原地分区） | Moderate (copies across buffers) / 中等（需跨缓冲区读写） |
| Best Data Structure (最佳适用数据结构) | Arrays & primitive slices / 数组 / 基本类型切片 | Linked lists, object sorting, external sort / 链表、对象多字段排序、外排 |

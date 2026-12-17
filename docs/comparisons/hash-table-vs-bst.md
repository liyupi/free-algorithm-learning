# Hash Table vs Binary Search Tree / 哈希表 vs 二叉搜索树（BST）

> Live interactive comparison: [https://algo.codefather.cn/en/compare/hash-table-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/hash-table-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/hash-table-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Hash Tables offer amortized O(1) exact lookups but store keys unordered. Balanced BSTs take O(log n) yet preserve sorted order for predecessor/successor queries, range scans, and predictable latency without rehash spikes.

**核心结论 (ZH):** 哈希表提供均摊 O(1) 的精确查找、插入与删除，但内部键完全无序，无法高效执行范围查询或找前驱/后继；平衡二叉搜索树（如红黑树/AVL）维护键的全局有序性，虽查找为 O(log n)，但支持 O(log n) 找前驱后继、第 K 小与有序区间遍历，且无哈希冲突退化与扩容抖动。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Exact Lookup/Update (精确查找/增删) | Amortized O(1) (worst O(n)) / 均摊 O(1)（最坏 O(n)） | Guaranteed O(log n) (balanced) / 稳定 O(log n)（平衡树） |
| Sorted & Range Queries (有序遍历 / 范围查) | Unsupported without full O(n log n) sort / 不支持（需全量取出再 O(n log n) 排序） | Native O(log n + k) range scan / 天然支持 O(log n + k) 范围输出 |
| Floor / Ceiling (前驱/后继/floor/ceil) | Unsupported / 不支持 | O(log n) native support / O(log n) 直接定位 |

# Segment Tree vs Fenwick Tree (BIT) / 线段树 vs 树状数组（Fenwick Tree）

> Live interactive comparison: [https://algo.codefather.cn/en/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** A Fenwick Tree (BIT) takes ~15 lines and O(n) memory with tiny constants, ideal for invertible prefix operations like sums or XOR. A Segment Tree uses 4n memory and more code, but handles non-invertible operations like range min/max and lazy range updates.

**核心结论 (ZH):** 树状数组依靠 lowbit 位运算只用十几行代码和一倍数组空间就能高速维护满足可逆运算的前缀和，常数极小；线段树需要四倍空间且代码更长，但它不要求运算具备逆元，能够轻松支持区间最值、区间赋值以及带懒标记的复杂区间修改。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Code Size & Speed (代码量与常数速度) | 50–80 lines, moderate constant / 约 50 到 80 行，递归常数略大 | ~15 lines, blazing fast bit ops / 仅十余行循环，位运算极快 |
| Memory Footprint (空间占用) | 4n array slots / 约 4n 数组空间 | n + 1 array slots / 严格 n + 1 数组空间 |
| Range Min/Max & Lazy Updates (区间最值与懒标记修改) | Fully supported natively / 原生全面支持 | Cannot directly answer arbitrary range min/max / 不支持任意区间最值（减法不可逆） |

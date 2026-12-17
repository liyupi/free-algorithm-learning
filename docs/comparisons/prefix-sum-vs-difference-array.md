# Prefix Sum vs Difference Array / 前缀和 vs 差分数组

> Live interactive comparison: [https://algo.codefather.cn/en/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Prefix Sum precomputes cumulative sums for O(1) static range-sum queries (at O(n) update cost). Difference Array is its exact inverse: it applies range-add updates in O(1) by editing just two endpoints, then reconstructs the final array via one prefix sum pass.

**核心结论 (ZH):** 前缀和通过提前累加前 i 项之和，把静态数组的任意区间求和查询压缩到 O(1)，但修改单个元素需要重新计算后续前缀；差分数组恰好相反，它把对一整段区间统一加上某个数值的操作压缩到只需改两个端点的 O(1)，全部修改结束后再做一次前缀和就能还原最终数组。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| O(1) Superpower (高频优势操作) | O(1) range sum query [L..R] / 任意区间 [L..R] 求和 O(1) | O(1) range add update [L..R] / 任意区间 [L..R] 统一加值 O(1) |
| Workload Shape (数据形态前提) | Static array with many range queries / 数组构建后不再修改，只做大量查询 | Batch range updates followed by final read / 先集中做大量区间修改，最后统一读取结果 |
| Signature Problems (经典面试代表题) | Subarray Sum Equals K, 2D Range Sum / 和为 K 的子数组、二维区域和检索 | Corporate Flight Bookings, Car Pooling / 航班预订统计、拼车容量校验 |

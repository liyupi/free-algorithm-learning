# Sliding Window vs Two Pointers / 滑动窗口 vs 双指针

> Live interactive comparison: [https://algo.codefather.cn/en/compare/sliding-window-vs-two-pointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/sliding-window-vs-two-pointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/sliding-window-vs-two-pointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Sliding Window is a specialized same-direction Two Pointers technique for contiguous subarrays or substrings that maintains a dynamic range invariant. General Two Pointers also covers opposite-direction convergence on sorted arrays and fast/slow pointers on linked lists.

**核心结论 (ZH):** 滑动窗口本质上是双指针在连续子数组和子串问题上的特化形态，两个指针同向向右移动并维护区间内的聚合信息；广义双指针既包含排序数组上的相向夹逼，也包含链表上的快慢指针，用于寻找两数之和、原地去重或者判断链表是否有环。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Pointer Direction (指针移动方向) | Both move forward in the same direction / 左右指针同向向右扩张与收缩 | Converging ends or fast/slow speeds / 支持相向夹逼、同向快慢等多种形态 |
| Contiguous Requirement (是否要求数据连续) | Strictly contiguous subarrays / substrings / 专门针对连续子数组或连续子串 | Matches non-adjacent pairs or partitions in-place / 常用于在排序数组中配对不相邻元素 |
| Requires Sorting (是否需要事先排序) | No sorting — preserves original order / 不需要排序，保持原始顺序 | Converging pairs usually require sorted input / 相向双指针通常要求数组提前排序 |

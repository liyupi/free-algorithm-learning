# Monotonic Stack vs Monotonic Queue / 单调栈 vs 单调队列

> Live interactive comparison: [https://algo.codefather.cn/en/compare/monotonic-stack-vs-monotonic-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/monotonic-stack-vs-monotonic-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/monotonic-stack-vs-monotonic-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** A Monotonic Stack pops from one end to find the nearest greater or smaller element to the left or right (Daily Temperatures, Largest Rectangle). A Monotonic Queue also evicts expired indices from the front to track sliding window extrema in O(1) per step.

**核心结论 (ZH):** 单调栈只在一端弹出元素，专门用来寻找每个元素左侧或右侧第一个比它更大或者更小的边界，典型代表是每日温度与柱状图最大矩形；单调队列支持队尾维护单调性同时从队头淘汰过期元素，专门用来动态维护固定宽度滑动窗口内的最大值或最小值。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Eviction Ends (淘汰端点) | Pops only from the top / 只在栈顶弹出被破坏单调性的元素 | Back maintains order; front evicts expired indices / 队尾维护单调性，队头淘汰滑出窗口的旧下标 |
| Core Problem Pattern (核心解题场景) | Next greater element, Trapping Rain Water, Histogram / 下一个更大元素、接雨水、直方图最大矩形 | Sliding Window Maximum, bounded-window DP / 滑动窗口最大值、带长度限制的子数组最值 |
| Time Complexity (时间复杂度) | Strict O(n) / 严格 O(n) | Strict O(n) / 严格 O(n) |

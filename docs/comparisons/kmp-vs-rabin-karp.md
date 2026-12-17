# KMP vs Rabin-Karp / KMP vs Rabin-Karp 字符串匹配

> Live interactive comparison: [https://algo.codefather.cn/en/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** KMP precomputes a longest-prefix-suffix (LPS) table for guaranteed O(n + m) worst-case matching with zero text-pointer backtracking. Rabin-Karp uses rolling polynomial hashes for average O(n + m) matching, simpler code, and natural support for multi-pattern and 2D matching.

**核心结论 (ZH):** KMP 通过预处理模式串的最长公共前后缀（LPS/next 数组），严格保证 O(n + m) 最坏时间复杂度且主串指针绝不回退；Rabin-Karp 利用多项式滚动哈希把子串比较变成 O(1) 整数比对，平均 O(n + m)，代码更直观且天然擅长「多模式匹配」「二维矩阵匹配」与「最长重复子串」。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Avg / Worst Time (平均 / 最坏时间) | O(n+m) / Guaranteed O(n+m) / O(n+m) / 严格 O(n+m) | O(n+m) / Worst O(nm) on collisions / O(n+m) / 最坏 O(nm)（极罕见冲突） |
| Multi-Pattern Search (多模式同时匹配) | Requires Aho-Corasick / 需升级为 AC 自动机 | Trivial — store pattern hashes in a Set / 天然把所有模式哈希放进 HashSet |
| Coding Ease (面试手写难度) | LPS indexing is error-prone / next 数组易写错下标 | Intuitive rolling math (watch overflow) / 滚动哈希逻辑直观（注意取模防溢出） |

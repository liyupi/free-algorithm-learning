# Dynamic Programming vs Greedy / 动态规划 DP vs 贪心算法

> Live interactive comparison: [https://algo.codefather.cn/en/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Greedy commits to the locally best choice at each step without backtracking (fast O(n) or O(n log n)), valid only when the greedy-choice property holds. Dynamic Programming evaluates overlapping subproblems to guarantee the global optimum when local choices can conflict (like 0-1 Knapsack or arbitrary-coin change).

**核心结论 (ZH):** 贪心算法每一步直接做当下最优选择且绝不反悔，时间复杂度低（通常 O(n) 或 O(n log n)），但必须满足「贪心选择性质」；动态规划会保存并综合所有子问题的最优解，适合存在后效性权衡的问题（如 0-1 背包、普通币值找零），速度慢于贪心但能确保全局最优。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Decision Rule (决策机制) | Evaluates & caches subproblem states / 枚举所有子状态权衡取最优 | Commits to local best immediately / 每步直接选当下最好，绝不回头 |
| Quick Sanity Test (反例检验法) | Works whenever overlapping subproblems exist / 只要存在重叠子问题 + 最优子结构皆可用 | Try a 3-item counterexample — if it breaks, switch to DP! / 试着造 1 组 3 元素反例，造出来就改用 DP！ |
| Classic Contrast (经典反差案例) | 0-1 Knapsack, coins [1,3,4] for 6 / 0-1 背包、任意硬币 [1,3,4] 凑 6 | Fractional Knapsack, Interval Scheduling, Jump Game / 分数背包、区间调度、跳跃游戏 |

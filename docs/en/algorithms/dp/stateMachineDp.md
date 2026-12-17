# State-Machine DP (股票 / 状态机 DP)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

State-Machine DP — Model holding, cooldown, and transaction limits as a clean finite-state machine to sweep all Stock & Robber DP problems. It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n)` | `O(1)` | `O(n)` |

## Intuition First

**State-Machine DP** is a foundational pillar of **Dynamic Programming**. In plain English: Model holding, cooldown, and transaction limits as a clean finite-state machine to sweep all Stock & Robber DP problems.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n)` | Core asymptotic runtime |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |


## When to Reach for State-Machine DP

Whenever a problem mentions cues like 股票 / 状态机 DP, State-Machine DP, stateMachineDp, 买卖股票的最佳时机, or your brute-force draft risks Time Limit Exceeded, check whether **State-Machine DP** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def max_profit_cooldown(prices: list[int]) -> int:
    hold, sold, rest = float("-inf"), 0, 0
    for p in prices:
        hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
    return max(sold, rest)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 309: 买卖股票的最佳时机含冷冻期 — 状态机 DP
function maxProfitWithCooldown(prices) {
  let hold = -Infinity, sold = 0, rest = 0;
  for (const p of prices) {
    const prevSold = sold;
    sold = hold + p;                 // 卖出进入冷冻期
    hold = Math.max(hold, rest - p); // 继续持有 或 从空闲买入
    rest = Math.max(rest, prevSold); // 保持空闲 或 冷冻结束
  }
  return Math.max(sold, rest);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of State-Machine DP
// LC 309: 买卖股票的最佳时机含冷冻期 — 状态机 DP
function maxProfitWithCooldown(prices) {
  let hold = -Infinity, sold = 0, rest = 0;
  for (const p of prices) {
    const prevSold = sold;
    sold = hold + p;                 // 卖出进入冷冻期
    hold = Math.max(hold, rest - p); // 继续持有 或 从空闲买入
    rest = Math.max(rest, prevSold); // 保持空闲 或 冷冻结束
  }
  return Math.max(sold, rest);
}
```

</details>

## Curated LeetCode Practice

- [#121 Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) (Easy)
- [#309 Best Time to Buy and Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/) (Medium)
- [#198 House Robber](https://leetcode.com/problems/house-robber/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of State-Machine DP?**

State-Machine DP operates in O(n) time and O(1) space.

**Q: What is the fastest way for beginners to master State-Machine DP?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose State-Machine DP over alternatives?**

Model holding, cooldown, and transaction limits as a clean finite-state machine to sweep all Stock & Robber DP problems. Inside Dynamic Programming workflows, reach for State-Machine DP whenever you see 股票 / 状态机 DP, State-Machine DP, stateMachineDp requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with State-Machine DP?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is State-Machine DP actually used in real-world software engineering?**

As a core building block of Dynamic Programming, State-Machine DP powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering State-Machine DP?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

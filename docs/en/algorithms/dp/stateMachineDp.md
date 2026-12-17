# State-Machine DP (股票 / 状态机 DP)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

State-Machine DP — Model holding, cooldown, and transaction limits as a clean finite-state machine to sweep all Stock & Robber DP problems. It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n)` | `O(1)` | `O(n)` |

## Modeling Daily Decisions as States

Imagine Yupi tracking daily prices of a stock to maximize profit. When you can only buy and sell once, a single scan for the lowest prior price solves it.

Once rules add constraints like a one-day cooldown after selling or a cap of two transactions, manually juggling every buy-and-sell combo gets messy fast. **State-Machine DP** simplifies this by listing the handful of legal end-of-day states and drawing arrows for every valid transition.

## Why Brute Force Breaks Down

Testing buy, sell, or wait every day explodes to $3^n$ decision trees. Yet tomorrow's choices never depend on your full trading history. They only depend on which state you end today in and the maximum cash you hold in that state.

## Hand-Tracing Stock with Cooldown

Consider stock prices `[1, 5, 3, 2, 7]` with a mandatory one-day cooldown after every sale. At the close of each day, Yupi is in one of three states.

- `hold` means currently owning one share.
- `sold` means having just sold today (locked out from buying tomorrow).
- `rest` means holding no share and free to buy tomorrow.

Each day updates from yesterday via three crisp rules.
1. `newHold = max(hold, rest - price)` (keep holding, or buy from `rest`, never from `sold`).
2. `newSold = hold + price` (sell the share held yesterday).
3. `newRest = max(rest, sold)` (stay idle, or finish yesterday's cooldown).

On day 0 with price 1, initialize `hold = -1`, `sold = 0`, and `rest = 0`.

| Day | Price | `hold` | `sold` | `rest` |
| --- | --- | --- | --- | --- |
| 0 | 1 | -1 | 0 | 0 |
| 1 | 5 | -1 | 4 | 0 |
| 2 | 3 | -1 | 2 | 4 |
| 3 | 2 | 2 | 1 | 4 |
| 4 | 7 | 2 | 9 | 4 |

Look at days 2 and 3. After selling at 5 on day 1, day 2 cools down and unlocks profit 4 into `rest`. On day 3, Yupi buys at 2 (`hold = 4 - 2 = 2`), then sells at 7 on day 4 for `max(9, 4) = 9`, beating buy-and-hold (`6`) in $O(n)$ time and $O(1)$ space.

## Where This Pattern Applies

This finite-state blueprint solves all six LeetCode stock problems, House Robber variants, fee models, and shift scheduling.

## Pitfalls to Avoid

Compute `newHold`, `newSold`, and `newRest` into temporary variables before updating so you never buy and sell on the same day. Initialize `hold = -prices[0]` (never 0), and return the max across non-holding states.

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

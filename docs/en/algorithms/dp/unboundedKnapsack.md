# Unbounded Knapsack (完全背包问题)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Unbounded Knapsack — Unlimited copies of each item: flipping the inner capacity loop forward unlocks Coin Change & Rod Cutting. It runs in O(nW) time and O(W) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(nW)` | `O(W)` | `O(nW)` |

## Packing Unlimited Camping Supplies

Yupi is packing a backpack with a `5` kg limit. The store has unlimited stock of three snacks.

- Crackers, weight `2` kg, energy `3`
- Sports drink, weight `3` kg, energy `4`
- Beef jerky, weight `4` kg, energy `5`

What is the maximum energy Yupi can pack without exceeding `5` kg?

## One Loop Direction Changes Everything

In 0-1 Knapsack (each item used at most once), the 1D `dp[j]` capacity loop runs **backwards** from `W` down to `w` so each item is never reused within the same round.

In Unbounded Knapsack, unlimited copies are allowed. **Simply flipping that inner capacity loop to run forwards from `w` up to `W` solves it.** When computing `dp[j]`, `dp[j - w]` has already been updated for the current item, naturally capturing 1, 2, or more copies of that item in one clean pass.

## Step-by-Step Hand Trace

Start with `dp = [0, 0, 0, 0, 0, 0]` for capacities `0..5`, updating `dp[j] = max(dp[j], dp[j - w] + v)`.

| Item | Forward Capacity Updates (`j = w..5`) | Resulting `dp[0..5]` |
| --- | --- | --- |
| Crackers (`w=2, v=3`) | `j=2 -> 3`, `j=3 -> 3`, `j=4 -> dp[2]+3 = 6`, `j=5 -> 6` | `[0, 0, 3, 3, 6, 6]` |
| Drink (`w=3, v=4`) | `j=3 -> 4`, `j=4 -> 6`, `j=5 -> dp[2]+4 = 7` | `[0, 0, 3, 4, 6, 7]` |
| Jerky (`w=4, v=5`) | `j=4 -> 6`, `j=5 -> 7` | `[0, 0, 3, 4, 6, 7]` |

Notice how `dp[4]` reuses `dp[2]` in row 1 to pack two boxes of crackers. The final answer is `dp[5] = 7`. Total runtime is $O(nW)$ with $O(W)$ space.

## Common Pitfalls to Avoid

When counting **ways** instead of maximizing value, loop order changes the meaning. Putting **items outer, capacity inner** counts combinations (`1 + 2` equals `2 + 1`), whereas **capacity outer, items inner** counts permutations (`1 + 2` and `2 + 1` count separately).

Also start the inner loop at `j = w` so `j - w` stays non-negative, and initialize `dp[1..W]` to `-infinity` (or `+infinity` for minimums) whenever exact capacity fill is required.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def unbounded_knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    dp = [0] * (capacity + 1)
    for wt, val in zip(weights, values):
        for w in range(wt, capacity + 1):
            dp[w] = max(dp[w], dp[w - wt] + val)
    return dp[capacity]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 完全背包：内层容量正序遍历，允许每种物品无限次选取
function unboundedKnapsack(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    for (let w = weights[i]; w <= capacity; w++) {
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Unbounded Knapsack
// 完全背包：内层容量正序遍历，允许每种物品无限次选取
function unboundedKnapsack(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    for (let w = weights[i]; w <= capacity; w++) {
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}
```

</details>

## Curated LeetCode Practice

- [#518 Coin Change II](https://leetcode.com/problems/coin-change-ii/) (Medium)
- [#279 Perfect Squares](https://leetcode.com/problems/perfect-squares/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Unbounded Knapsack?**

Unbounded Knapsack operates in O(nW) time and O(W) space.

**Q: What is the fastest way for beginners to master Unbounded Knapsack?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Unbounded Knapsack over alternatives?**

Unlimited copies of each item: flipping the inner capacity loop forward unlocks Coin Change & Rod Cutting. Inside Dynamic Programming workflows, reach for Unbounded Knapsack whenever you see 完全背包问题, Unbounded Knapsack, unboundedKnapsack requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Unbounded Knapsack?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Unbounded Knapsack actually used in real-world software engineering?**

As a core building block of Dynamic Programming, Unbounded Knapsack powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Unbounded Knapsack?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

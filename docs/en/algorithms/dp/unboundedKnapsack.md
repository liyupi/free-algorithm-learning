# Unbounded Knapsack (完全背包问题)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Unbounded Knapsack — Unlimited copies of each item: flipping the inner capacity loop forward unlocks Coin Change & Rod Cutting. It runs in O(nW) time and O(W) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(nW)` | `O(W)` | `O(nW)` |

## Intuition First

**Unbounded Knapsack** is a foundational pillar of **Dynamic Programming**. In plain English: Unlimited copies of each item: flipping the inner capacity loop forward unlocks Coin Change & Rod Cutting.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(nW)` | Core asymptotic runtime |
| Space | `O(W)` | Auxiliary buffers or recursion call stack |


## When to Reach for Unbounded Knapsack

Whenever a problem mentions cues like 完全背包问题, Unbounded Knapsack, unboundedKnapsack, 无限背包, or your brute-force draft risks Time Limit Exceeded, check whether **Unbounded Knapsack** eliminates the bottleneck.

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

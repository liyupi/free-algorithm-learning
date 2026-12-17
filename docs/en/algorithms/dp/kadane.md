# Kadane's Algorithm (Kadane 最大子数组和)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Kadane's Algorithm — One recurrence `cur = max(x, cur + x)` — restart whenever the running prefix hurts you. It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n)` | `O(1)` | `O(n)` |

## Six Days at a Milk Tea Shop

Suppose Yupi runs a tiny milk tea shop and logs daily net profit over six days as `[-2, 3, -1, 4, -8, 5]`, where negative numbers represent losses.

He wants to find the **contiguous** stretch of days with the highest total profit. Skipping a bad day in the middle is not allowed.

## Why Nested Loops Waste Time

A brute-force scan tries every starting day `i` and ending day `j`, summing each range to track the best total. Even when accumulating sums on the fly, two nested loops take $O(n^2)$ time, which becomes sluggish on large streams of transactions.

## One Line That Solves Everything

Kadane's Algorithm sweeps through the array once while tracking `cur`, the largest subarray sum that **must end at today**.

When you read today's value `x`, the decision is crystal clear. If yesterday's running total `cur` is negative, carrying it forward can only drag today down, so discard the past and restart at `x`. Otherwise extend the streak by adding `x`.

That collapses into one recurrence `cur = max(x, cur + x)`, alongside a global record `best = max(best, cur)`. Let us trace `[-2, 3, -1, 4, -8, 5]` step by step.

| Day | Value `x` | Decision | `cur` | `best` |
| --- | --- | --- | --- | --- |
| 1 | -2 | Initialize at first element | -2 | -2 |
| 2 | 3 | Previous -2 hurts, restart at 3 | 3 | 3 |
| 3 | -1 | Carrying 3 still leaves +2, keep going | 2 | 3 |
| 4 | 4 | Extend +2 to hit peak +6 | 6 | 6 |
| 5 | -8 | Streak drops to -2 | -2 | 6 |
| 6 | 5 | Previous -2 hurts, restart at 5 | 5 | 6 |

Notice day 3. Carrying `+3` buffers the `-1` dip to `+2`, letting day 4 reach the peak of `6` for `[3, -1, 4]`. Runtime is $O(n)$ with $O(1)$ space.

## Where Kadane Shines

Use Kadane for maximum contiguous subarray sums, 2D maximum submatrix compression, or signal energy peaks.

## Classic Mistakes to Avoid

Never initialize `best = 0`, or an all-negative input like `[-5, -2, -8]` returns `0` instead of `-2`. Always start both `cur` and `best` at `nums[0]`, return `best` (not `cur`), and track both running max and min for the Maximum Product Subarray variant.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def max_sub_array(nums: list[int]) -> int:
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 53: 最大子数组和 — Kadane O(n) 时间 O(1) 空间
function maxSubArray(nums) {
  let cur = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Kadane's Algorithm
// LC 53: 最大子数组和 — Kadane O(n) 时间 O(1) 空间
function maxSubArray(nums) {
  let cur = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}
```

</details>

## Curated LeetCode Practice

- [#53 Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) (Medium)
- [#152 Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Kadane's Algorithm?**

Kadane's Algorithm operates in O(n) time and O(1) space.

**Q: What is the fastest way for beginners to master Kadane's Algorithm?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Kadane's Algorithm over alternatives?**

One recurrence `cur = max(x, cur + x)` — restart whenever the running prefix hurts you. Inside Dynamic Programming workflows, reach for Kadane's Algorithm whenever you see Kadane 最大子数组和, Kadane's Algorithm, kadane requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Kadane's Algorithm?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Kadane's Algorithm actually used in real-world software engineering?**

As a core building block of Dynamic Programming, Kadane's Algorithm powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Kadane's Algorithm?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

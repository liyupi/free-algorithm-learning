# Kadane's Algorithm (Kadane 最大子数组和)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Kadane's Algorithm — One recurrence `cur = max(x, cur + x)` — restart whenever the running prefix hurts you. It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n)` | `O(1)` | `O(n)` |

## Intuition First

**Kadane's Algorithm** is a foundational pillar of **Dynamic Programming**. In plain English: One recurrence `cur = max(x, cur + x)` — restart whenever the running prefix hurts you.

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


## When to Reach for Kadane's Algorithm

Whenever a problem mentions cues like Kadane 最大子数组和, Kadane's Algorithm, kadane, 最大子序和, or your brute-force draft risks Time Limit Exceeded, check whether **Kadane's Algorithm** eliminates the bottleneck.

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

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Kadane's Algorithm over alternatives?**

One recurrence `cur = max(x, cur + x)` — restart whenever the running prefix hurts you. Reach for it whenever you encounter Kadane 最大子数组和, Kadane's Algorithm, kadane requirements.

**Q: What is the #1 interview pitfall with Kadane's Algorithm?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

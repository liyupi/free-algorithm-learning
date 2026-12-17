# Merge Intervals (合并区间)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Merge Intervals — Sort by start time and sweep once to merge overlapping intervals — an interview warm-up staple. It runs in O(n log n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n log n)` | `O(n)` | `O(n log n)` |

## Intuition First

**Merge Intervals** is a foundational pillar of **Greedy Algorithms**. In plain English: Sort by start time and sweep once to merge overlapping intervals — an interview warm-up staple.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n log n)` | Core asymptotic runtime |
| Space | `O(n)` | Auxiliary buffers or recursion call stack |


## When to Reach for Merge Intervals

Whenever a problem mentions cues like 合并区间, Merge Intervals, mergeIntervals, 区间合并, or your brute-force draft risks Time Limit Exceeded, check whether **Merge Intervals** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 合并区间 (Merge Intervals) — Reference Skeleton
// Time: O(n log n) | Space: O(n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Merge Intervals
// 合并区间 (Merge Intervals) — Reference Skeleton
// Time: O(n log n) | Space: O(n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Merge Intervals?**

Merge Intervals operates in O(n log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Merge Intervals?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Merge Intervals over alternatives?**

Sort by start time and sweep once to merge overlapping intervals — an interview warm-up staple. Reach for it whenever you encounter 合并区间, Merge Intervals, mergeIntervals requirements.

**Q: What is the #1 interview pitfall with Merge Intervals?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

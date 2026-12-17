# Divide and Conquer (分治算法思想)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Divide and Conquer — Split, solve independently, and combine — plus how to read complexity instantly via the Master Theorem. It runs in O(n log n) time and O(log n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Recursion & Divide-Conquer | `O(n log n)` | `O(log n)` | `O(n log n)` |

## Intuition First

**Divide and Conquer** is a foundational pillar of **Recursion & Divide-Conquer**. In plain English: Split, solve independently, and combine — plus how to read complexity instantly via the Master Theorem.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n log n)` | Core asymptotic runtime |
| Space | `O(log n)` | Auxiliary buffers or recursion call stack |


## When to Reach for Divide and Conquer

Whenever a problem mentions cues like 分治算法思想, Divide and Conquer, divideAndConquer, 主定理, or your brute-force draft risks Time Limit Exceeded, check whether **Divide and Conquer** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 分治算法思想 (Divide and Conquer) — Reference Skeleton
// Time: O(n log n) | Space: O(log n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Divide and Conquer
// 分治算法思想 (Divide and Conquer) — Reference Skeleton
// Time: O(n log n) | Space: O(log n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Divide and Conquer?**

Divide and Conquer operates in O(n log n) time and O(log n) space.

**Q: What is the fastest way for beginners to master Divide and Conquer?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Divide and Conquer over alternatives?**

Split, solve independently, and combine — plus how to read complexity instantly via the Master Theorem. Reach for it whenever you encounter 分治算法思想, Divide and Conquer, divideAndConquer requirements.

**Q: What is the #1 interview pitfall with Divide and Conquer?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

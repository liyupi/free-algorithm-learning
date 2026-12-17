# Combinations & Combination Sum (组合与组合总和)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Combinations & Combination Sum — Advance a startIndex pointer to avoid duplicate sets and prune sorted branches early. It runs in O(C(n,k) · k) time and O(k) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(C(n,k) · k)` | `O(k)` | `O(C(n,k) · k)` |

## Intuition First

**Combinations & Combination Sum** is a foundational pillar of **Backtracking**. In plain English: Advance a startIndex pointer to avoid duplicate sets and prune sorted branches early.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(C(n,k) · k)` | Core asymptotic runtime |
| Space | `O(k)` | Auxiliary buffers or recursion call stack |


## When to Reach for Combinations & Combination Sum

Whenever a problem mentions cues like 组合与组合总和, Combinations & Combination Sum, combinations, 组合总和, or your brute-force draft risks Time Limit Exceeded, check whether **Combinations & Combination Sum** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 组合与组合总和 (Combinations & Combination Sum) — Reference Skeleton
// Time: O(C(n,k) · k) | Space: O(k)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Combinations & Combination Sum
// 组合与组合总和 (Combinations & Combination Sum) — Reference Skeleton
// Time: O(C(n,k) · k) | Space: O(k)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Combinations & Combination Sum?**

Combinations & Combination Sum operates in O(C(n,k) · k) time and O(k) space.

**Q: What is the fastest way for beginners to master Combinations & Combination Sum?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Combinations & Combination Sum over alternatives?**

Advance a startIndex pointer to avoid duplicate sets and prune sorted branches early. Reach for it whenever you encounter 组合与组合总和, Combinations & Combination Sum, combinations requirements.

**Q: What is the #1 interview pitfall with Combinations & Combination Sum?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

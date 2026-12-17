# Palindrome Partitioning (分割回文串)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Palindrome Partitioning — Model string cut positions as backtracking branches with precomputed palindrome checks. It runs in O(n · 2ⁿ) time and O(n²) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(n · 2ⁿ)` | `O(n²)` | `O(n · 2ⁿ)` |

## Intuition First

**Palindrome Partitioning** is a foundational pillar of **Backtracking**. In plain English: Model string cut positions as backtracking branches with precomputed palindrome checks.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n · 2ⁿ)` | Core asymptotic runtime |
| Space | `O(n²)` | Auxiliary buffers or recursion call stack |


## When to Reach for Palindrome Partitioning

Whenever a problem mentions cues like 分割回文串, Palindrome Partitioning, palindromePartitioning, 回文分割, or your brute-force draft risks Time Limit Exceeded, check whether **Palindrome Partitioning** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 分割回文串 (Palindrome Partitioning) — Reference Skeleton
// Time: O(n · 2ⁿ) | Space: O(n²)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Palindrome Partitioning
// 分割回文串 (Palindrome Partitioning) — Reference Skeleton
// Time: O(n · 2ⁿ) | Space: O(n²)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Palindrome Partitioning?**

Palindrome Partitioning operates in O(n · 2ⁿ) time and O(n²) space.

**Q: What is the fastest way for beginners to master Palindrome Partitioning?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Palindrome Partitioning over alternatives?**

Model string cut positions as backtracking branches with precomputed palindrome checks. Reach for it whenever you encounter 分割回文串, Palindrome Partitioning, palindromePartitioning requirements.

**Q: What is the #1 interview pitfall with Palindrome Partitioning?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

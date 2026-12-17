# Manacher's Algorithm (Manacher 最长回文子串)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Manacher's Algorithm — Mirror previously computed palindrome radii around the rightmost center to find the longest palindrome in O(n). It runs in O(n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| String Algorithms | `O(n)` | `O(n)` | `O(n)` |

## Intuition First

**Manacher's Algorithm** is a foundational pillar of **String Algorithms**. In plain English: Mirror previously computed palindrome radii around the rightmost center to find the longest palindrome in O(n).

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n)` | Core asymptotic runtime |
| Space | `O(n)` | Auxiliary buffers or recursion call stack |


## When to Reach for Manacher's Algorithm

Whenever a problem mentions cues like Manacher 最长回文子串, Manacher's Algorithm, manacher, 马拉车, or your brute-force draft risks Time Limit Exceeded, check whether **Manacher's Algorithm** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// Manacher 最长回文子串 (Manacher's Algorithm) — Reference Skeleton
// Time: O(n) | Space: O(n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Manacher's Algorithm
// Manacher 最长回文子串 (Manacher's Algorithm) — Reference Skeleton
// Time: O(n) | Space: O(n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Manacher's Algorithm?**

Manacher's Algorithm operates in O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master Manacher's Algorithm?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Manacher's Algorithm over alternatives?**

Mirror previously computed palindrome radii around the rightmost center to find the longest palindrome in O(n). Reach for it whenever you encounter Manacher 最长回文子串, Manacher's Algorithm, manacher requirements.

**Q: What is the #1 interview pitfall with Manacher's Algorithm?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

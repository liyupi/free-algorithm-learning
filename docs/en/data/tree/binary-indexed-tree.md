# Fenwick Tree (BIT) (树状数组（Fenwick Tree）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Fenwick Tree (BIT) — Use `lowbit = x & -x` in 15 lines for O(log n) point updates and prefix sums with half a Segment Tree's memory. Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

## Intuition First

**Fenwick Tree (BIT)** is a foundational pillar of **Tree Data Structures**. In plain English: Use `lowbit = x & -x` in 15 lines for O(log n) point updates and prefix sums with half a Segment Tree's memory.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(log n)` | Read an element by position or key |
| Search | `O(log n)` | Check membership or locate a target |
| Insert | `O(log n)` | Add an item while preserving invariants |
| Delete | `O(log n)` | Remove an item and restore structure |
| Space | `O(n)` | Total memory footprint |

## When to Reach for Fenwick Tree (BIT)

Whenever a problem mentions cues like 树状数组（Fenwick Tree）, Fenwick Tree (BIT), binary-indexed-tree, Fenwick, or your brute-force draft risks Time Limit Exceeded, check whether **Fenwick Tree (BIT)** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 树状数组（Fenwick Tree） (Fenwick Tree (BIT)) — Reference Skeleton
// Time: O(log n) | Space: O(n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Fenwick Tree (BIT)
// 树状数组（Fenwick Tree） (Fenwick Tree (BIT)) — Reference Skeleton
// Time: O(log n) | Space: O(n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Fenwick Tree (BIT)?**

Fenwick Tree (BIT) operates in O(log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Fenwick Tree (BIT)?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Fenwick Tree (BIT) over alternatives?**

Use `lowbit = x & -x` in 15 lines for O(log n) point updates and prefix sums with half a Segment Tree's memory. Reach for it whenever you encounter 树状数组（Fenwick Tree）, Fenwick Tree (BIT), binary-indexed-tree requirements.

**Q: What is the #1 interview pitfall with Fenwick Tree (BIT)?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

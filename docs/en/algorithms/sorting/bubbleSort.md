# Bubble Sort (冒泡排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bubble Sort — Repeatedly compare and swap adjacent pairs so the largest unsorted element bubbles to the end each pass. It runs in O(n²) time and O(1) space and is stable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n²)` | `O(1)` | `O(n²)` |

## Intuition First

**Bubble Sort** is a foundational pillar of **Sorting Algorithms**. In plain English: Repeatedly compare and swap adjacent pairs so the largest unsorted element bubbles to the end each pass.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n²)` | Best O(n), Worst O(n²) |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |
| Stability | Stable | Preserves relative order of equal keys |

## When to Reach for Bubble Sort

Whenever a problem mentions cues like 冒泡排序, Bubble Sort, bubbleSort, 冒泡, or your brute-force draft risks Time Limit Exceeded, check whether **Bubble Sort** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 冒泡排序 (Bubble Sort) — Reference Skeleton
// Time: O(n²) | Space: O(1)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Bubble Sort
// 冒泡排序 (Bubble Sort) — Reference Skeleton
// Time: O(n²) | Space: O(1)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Bubble Sort?**

Bubble Sort operates in O(n²) time and O(1) space. Worst-case time can reach O(n²).

**Q: What is the fastest way for beginners to master Bubble Sort?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Bubble Sort over alternatives?**

Repeatedly compare and swap adjacent pairs so the largest unsorted element bubbles to the end each pass. Reach for it whenever you encounter 冒泡排序, Bubble Sort, bubbleSort requirements.

**Q: What is the #1 interview pitfall with Bubble Sort?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

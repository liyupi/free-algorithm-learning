# String (字符串)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

String — Character sequence fundamentals: immutability, StringBuilder amortized appends, and UTF-8 pitfalls. Typical complexities: Access O(1), Search O(n), Insert O(n), Delete O(n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(n)` | `O(n)` | `O(n)` |

## Intuition First

**String** is a foundational pillar of **Linear Data Structures**. In plain English: Character sequence fundamentals: immutability, StringBuilder amortized appends, and UTF-8 pitfalls.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(1)` | Read an element by position or key |
| Search | `O(n)` | Check membership or locate a target |
| Insert | `O(n)` | Add an item while preserving invariants |
| Delete | `O(n)` | Remove an item and restore structure |
| Space | `O(n)` | Total memory footprint |

## When to Reach for String

Whenever a problem mentions cues like 字符串, String, string, 字符数组, or your brute-force draft risks Time Limit Exceeded, check whether **String** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 字符串 (String) — Reference Skeleton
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
// TypeScript edition of String
// 字符串 (String) — Reference Skeleton
// Time: O(n) | Space: O(n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of String?**

String operates in O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master String?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose String over alternatives?**

Character sequence fundamentals: immutability, StringBuilder amortized appends, and UTF-8 pitfalls. Reach for it whenever you encounter 字符串, String, string requirements.

**Q: What is the #1 interview pitfall with String?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

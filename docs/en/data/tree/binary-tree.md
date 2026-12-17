# Binary Tree (二叉树)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Tree — Hierarchical nodes with at most two children — the doorway to recursive tree thinking. Typical complexities: Access O(n), Search O(n), Insert O(1), Delete O(n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(n)` | `O(n)` | `O(n)` |

## Intuition First

**Binary Tree** is a foundational pillar of **Tree Data Structures**. In plain English: Hierarchical nodes with at most two children — the doorway to recursive tree thinking.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(n)` | Read an element by position or key |
| Search | `O(n)` | Check membership or locate a target |
| Insert | `O(1)` | Add an item while preserving invariants |
| Delete | `O(n)` | Remove an item and restore structure |
| Space | `O(n)` | Total memory footprint |

## When to Reach for Binary Tree

Whenever a problem mentions cues like 二叉树, Binary Tree, binary-tree, 二叉树基础, or your brute-force draft risks Time Limit Exceeded, check whether **Binary Tree** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 二叉树 (Binary Tree) — Reference Skeleton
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
// TypeScript edition of Binary Tree
// 二叉树 (Binary Tree) — Reference Skeleton
// Time: O(n) | Space: O(n)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Binary Tree?**

Binary Tree operates in O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master Binary Tree?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Binary Tree over alternatives?**

Hierarchical nodes with at most two children — the doorway to recursive tree thinking. Reach for it whenever you encounter 二叉树, Binary Tree, binary-tree requirements.

**Q: What is the #1 interview pitfall with Binary Tree?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

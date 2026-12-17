# Adjacency Matrix (邻接矩阵)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Adjacency Matrix — V×V 2D matrix giving O(1) edge existence checks at O(V²) space — ideal for small dense graphs. Typical complexities: Access O(1), Search O(1), Insert O(1), Delete O(1), Space O(V²). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(1)` | `O(V²)` | `O(1)` |

## Intuition First

**Adjacency Matrix** is a foundational pillar of **Graph Representations**. In plain English: V×V 2D matrix giving O(1) edge existence checks at O(V²) space — ideal for small dense graphs.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(1)` | Read an element by position or key |
| Search | `O(1)` | Check membership or locate a target |
| Insert | `O(1)` | Add an item while preserving invariants |
| Delete | `O(1)` | Remove an item and restore structure |
| Space | `O(V²)` | Total memory footprint |

## When to Reach for Adjacency Matrix

Whenever a problem mentions cues like 邻接矩阵, Adjacency Matrix, adjacencyMatrix, 二维矩阵存图, or your brute-force draft risks Time Limit Exceeded, check whether **Adjacency Matrix** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 邻接矩阵 (Adjacency Matrix) — Reference Skeleton
// Time: O(1) | Space: O(V²)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Adjacency Matrix
// 邻接矩阵 (Adjacency Matrix) — Reference Skeleton
// Time: O(1) | Space: O(V²)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Adjacency Matrix?**

Adjacency Matrix operates in O(1) time and O(V²) space.

**Q: What is the fastest way for beginners to master Adjacency Matrix?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Adjacency Matrix over alternatives?**

V×V 2D matrix giving O(1) edge existence checks at O(V²) space — ideal for small dense graphs. Reach for it whenever you encounter 邻接矩阵, Adjacency Matrix, adjacencyMatrix requirements.

**Q: What is the #1 interview pitfall with Adjacency Matrix?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

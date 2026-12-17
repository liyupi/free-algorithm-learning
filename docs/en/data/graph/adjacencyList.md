# Adjacency List (邻接表)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Adjacency List — Store each vertex's neighbor list in O(V + E) space — the default choice for 95% of sparse graph problems. Typical complexities: Access O(deg), Search O(deg), Insert O(1), Delete O(deg), Space O(V + E). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(deg)` | `O(V + E)` | `O(deg)` |

## Intuition First

**Adjacency List** is a foundational pillar of **Graph Representations**. In plain English: Store each vertex's neighbor list in O(V + E) space — the default choice for 95% of sparse graph problems.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(deg)` | Read an element by position or key |
| Search | `O(deg)` | Check membership or locate a target |
| Insert | `O(1)` | Add an item while preserving invariants |
| Delete | `O(deg)` | Remove an item and restore structure |
| Space | `O(V + E)` | Total memory footprint |

## When to Reach for Adjacency List

Whenever a problem mentions cues like 邻接表, Adjacency List, adjacencyList, 存图方式, or your brute-force draft risks Time Limit Exceeded, check whether **Adjacency List** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 邻接表 (Adjacency List) — Reference Skeleton
// Time: O(deg) | Space: O(V + E)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Adjacency List
// 邻接表 (Adjacency List) — Reference Skeleton
// Time: O(deg) | Space: O(V + E)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Adjacency List?**

Adjacency List operates in O(deg) time and O(V + E) space.

**Q: What is the fastest way for beginners to master Adjacency List?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Adjacency List over alternatives?**

Store each vertex's neighbor list in O(V + E) space — the default choice for 95% of sparse graph problems. Reach for it whenever you encounter 邻接表, Adjacency List, adjacencyList requirements.

**Q: What is the #1 interview pitfall with Adjacency List?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

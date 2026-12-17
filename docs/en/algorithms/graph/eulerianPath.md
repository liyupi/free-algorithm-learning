# Eulerian Path (Hierholzer) (欧拉路径（一笔画）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Eulerian Path (Hierholzer) — Traverse every edge exactly once in O(E) time with Hierholzer's post-order stack algorithm. It runs in O(E log E) time and O(V + E) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(E log E)` | `O(V + E)` | `O(E log E)` |

## Intuition First

**Eulerian Path (Hierholzer)** is a foundational pillar of **Graph Algorithms**. In plain English: Traverse every edge exactly once in O(E) time with Hierholzer's post-order stack algorithm.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(E log E)` | Core asymptotic runtime |
| Space | `O(V + E)` | Auxiliary buffers or recursion call stack |


## When to Reach for Eulerian Path (Hierholzer)

Whenever a problem mentions cues like 欧拉路径（一笔画）, Eulerian Path (Hierholzer), eulerianPath, 一笔画, or your brute-force draft risks Time Limit Exceeded, check whether **Eulerian Path (Hierholzer)** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 欧拉路径（一笔画） (Eulerian Path (Hierholzer)) — Reference Skeleton
// Time: O(E log E) | Space: O(V + E)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Eulerian Path (Hierholzer)
// 欧拉路径（一笔画） (Eulerian Path (Hierholzer)) — Reference Skeleton
// Time: O(E log E) | Space: O(V + E)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Eulerian Path (Hierholzer)?**

Eulerian Path (Hierholzer) operates in O(E log E) time and O(V + E) space.

**Q: What is the fastest way for beginners to master Eulerian Path (Hierholzer)?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Eulerian Path (Hierholzer) over alternatives?**

Traverse every edge exactly once in O(E) time with Hierholzer's post-order stack algorithm. Reach for it whenever you encounter 欧拉路径（一笔画）, Eulerian Path (Hierholzer), eulerianPath requirements.

**Q: What is the #1 interview pitfall with Eulerian Path (Hierholzer)?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

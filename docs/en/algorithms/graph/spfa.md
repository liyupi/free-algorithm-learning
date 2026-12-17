# SPFA Algorithm (SPFA 最短路算法)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

SPFA Algorithm — Queue-optimized Bellman-Ford that only re-relaxes nodes whose distance improved — fast on sparse graphs. It runs in O(kE) / O(VE) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(kE) / O(VE)` | `O(V)` | `O(kE) / O(VE)` |

## Intuition First

**SPFA Algorithm** is a foundational pillar of **Graph Algorithms**. In plain English: Queue-optimized Bellman-Ford that only re-relaxes nodes whose distance improved — fast on sparse graphs.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(kE) / O(VE)` | Core asymptotic runtime |
| Space | `O(V)` | Auxiliary buffers or recursion call stack |


## When to Reach for SPFA Algorithm

Whenever a problem mentions cues like SPFA 最短路算法, SPFA Algorithm, spfa, 队列优化Bellman-Ford, or your brute-force draft risks Time Limit Exceeded, check whether **SPFA Algorithm** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// SPFA 最短路算法 (SPFA Algorithm) — Reference Skeleton
// Time: O(kE) / O(VE) | Space: O(V)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of SPFA Algorithm
// SPFA 最短路算法 (SPFA Algorithm) — Reference Skeleton
// Time: O(kE) / O(VE) | Space: O(V)
export function solve(input) {
  // Refer to the interactive workshop above for step-by-step state transitions
  return input;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of SPFA Algorithm?**

SPFA Algorithm operates in O(kE) / O(VE) time and O(V) space.

**Q: What is the fastest way for beginners to master SPFA Algorithm?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose SPFA Algorithm over alternatives?**

Queue-optimized Bellman-Ford that only re-relaxes nodes whose distance improved — fast on sparse graphs. Reach for it whenever you encounter SPFA 最短路算法, SPFA Algorithm, spfa requirements.

**Q: What is the #1 interview pitfall with SPFA Algorithm?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

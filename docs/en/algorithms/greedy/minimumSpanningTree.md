# Minimum Spanning Tree (Greedy) (最小生成树贪心策略)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Minimum Spanning Tree (Greedy) — Understand the Cut Property behind MSTs and compare Prim's and Kruskal's greedy implementations side by side. It runs in O(E log E) time and O(V + E) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(E log E)` | `O(V + E)` | `O(E log E)` |

## Intuition First

**Minimum Spanning Tree (Greedy)** is a foundational pillar of **Greedy Algorithms**. In plain English: Understand the Cut Property behind MSTs and compare Prim's and Kruskal's greedy implementations side by side.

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


## When to Reach for Minimum Spanning Tree (Greedy)

Whenever a problem mentions cues like 最小生成树贪心策略, Minimum Spanning Tree (Greedy), minimumSpanningTree, MST, or your brute-force draft risks Time Limit Exceeded, check whether **Minimum Spanning Tree (Greedy)** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def kruskal_mst(n: int, edges: list[tuple[int, int, int]]) -> int:
    edges.sort(key=lambda e: e[2])
    p = list(range(n))
    def find(x: int) -> int:
        while p[x] != x: p[x] = p[p[x]]; x = p[x]
        return x
    total = used = 0
    for u, v, w in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            p[ru] = rv; total += w; used += 1
            if used == n - 1: break
    return total if used == n - 1 else -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// Kruskal 最小生成树（按边权排序 + 并查集判环）O(E log E)
function kruskalMST(n, edges) {
  edges.sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  let totalWeight = 0, used = 0;
  for (const [u, v, w] of edges) {
    const ru = find(u), rv = find(v);
    if (ru !== rv) {
      parent[ru] = rv;
      totalWeight += w;
      if (++used === n - 1) break;
    }
  }
  return used === n - 1 ? totalWeight : -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Minimum Spanning Tree (Greedy)
// Kruskal 最小生成树（按边权排序 + 并查集判环）O(E log E)
function kruskalMST(n, edges) {
  edges.sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  let totalWeight = 0, used = 0;
  for (const [u, v, w] of edges) {
    const ru = find(u), rv = find(v);
    if (ru !== rv) {
      parent[ru] = rv;
      totalWeight += w;
      if (++used === n - 1) break;
    }
  }
  return used === n - 1 ? totalWeight : -1;
}
```

</details>

## Curated LeetCode Practice

- [#1584 Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Minimum Spanning Tree (Greedy)?**

Minimum Spanning Tree (Greedy) operates in O(E log E) time and O(V + E) space.

**Q: What is the fastest way for beginners to master Minimum Spanning Tree (Greedy)?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Minimum Spanning Tree (Greedy) over alternatives?**

Understand the Cut Property behind MSTs and compare Prim's and Kruskal's greedy implementations side by side. Reach for it whenever you encounter 最小生成树贪心策略, Minimum Spanning Tree (Greedy), minimumSpanningTree requirements.

**Q: What is the #1 interview pitfall with Minimum Spanning Tree (Greedy)?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

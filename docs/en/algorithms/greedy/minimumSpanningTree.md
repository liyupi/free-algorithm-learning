# Minimum Spanning Tree (Greedy) (最小生成树贪心策略)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Minimum Spanning Tree (Greedy) — Understand the Cut Property behind MSTs and compare Prim's and Kruskal's greedy implementations side by side. It runs in O(E log E) time and O(V + E) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(E log E)` | `O(V + E)` | `O(E log E)` |

## Start with Wiring Four Villages

Suppose you want to lay fiber-optic cables connecting four mountain villages so every village can reach every other village at the **lowest total construction cost**. Choosing `V - 1` edges that connect all `V` vertices with minimum total weight (and zero cycles) builds a **Minimum Spanning Tree (MST)**.

## Why Greedy Never Regrets Choosing the Cheapest Crossing

Picking cheap edges right away sounds risky: could saving money early force an expensive edge later? Remarkably, no, thanks to one cornerstone rule called the **Cut Property**.

Imagine slicing the vertices into any two non-empty groups, Left and Right. Any edge with one endpoint in Left and the other in Right is a **crossing edge**. The Cut Property guarantees that **the cheapest crossing edge across any cut is always safe to include in an MST**.

Why? Suppose an optimal tree skipped that cheapest crossing edge. Adding it creates a single cycle that must contain some other, pricier crossing edge bridging Left and Right. Swapping the pricier edge out for the cheaper one keeps the entire graph connected at a strictly lower (or equal) total cost, proving our greedy choice can never hurt.

## Two Famous Algorithms, One Shared Theorem

Both flagship MST algorithms simply apply the Cut Property in different orders:

- **Kruskal's algorithm (edge-first)**: sort all edges by weight ascending, then inspect each edge using a **Union-Find** structure. If its endpoints sit in different components, add it; otherwise discard it to avoid a cycle. Great for sparse graphs in `O(E log E)` time.
- **Prim's algorithm (vertex-first)**: grow a connected tree outward from one start vertex. The cut is always "inside the tree" vs "outside the tree". Use a min-heap to repeatedly grab the cheapest edge reaching a new vertex. Great for dense graphs in `O(E log V)` time.

## Hand Trace on Four Villages

Edges: `A-B(1)`, `B-C(2)`, `C-D(3)`, `A-C(4)`, `B-D(5)`.

With Kruskal, we pick `A-B(1)`, `B-C(2)`, and `C-D(3)`. That reaches `V - 1 = 3` edges with total cost `6`, skipping `A-C(4)` and `B-D(5)` because they would create cycles. Prim starting from `A` selects the exact same three safe edges step by step.

## When to Reach for It

MST algorithms power utility grid design, network cabling, clustering, and interview staples like LeetCode 1584 (Min Cost to Connect All Points).

## Common Coding Pitfalls

Never confuse an MST with Shortest Path (Dijkstra): an MST minimizes **total network cost**, not the distance between a specific pair of nodes. Always check at the end that you picked exactly `V - 1` edges in case the input graph is disconnected. For Prim, remember to insert undirected edges in both directions into your adjacency list.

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

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Minimum Spanning Tree (Greedy) over alternatives?**

Understand the Cut Property behind MSTs and compare Prim's and Kruskal's greedy implementations side by side. Inside Greedy Algorithms workflows, reach for Minimum Spanning Tree (Greedy) whenever you see 最小生成树贪心策略, Minimum Spanning Tree (Greedy), minimumSpanningTree requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Minimum Spanning Tree (Greedy)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Minimum Spanning Tree (Greedy) actually used in real-world software engineering?**

As a core building block of Greedy Algorithms, Minimum Spanning Tree (Greedy) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Minimum Spanning Tree (Greedy)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Greedy Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Bipartite Graph & Matching (二分图判定与匹配)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bipartite Graph & Matching — Two-color a graph via BFS/DFS to check bipartiteness and find maximum matchings with Hungarian algorithm. It runs in O(V + E) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

## Intuition First

**Bipartite Graph & Matching** is a foundational pillar of **Graph Algorithms**. In plain English: Two-color a graph via BFS/DFS to check bipartiteness and find maximum matchings with Hungarian algorithm.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(V + E)` | Core asymptotic runtime |
| Space | `O(V)` | Auxiliary buffers or recursion call stack |


## When to Reach for Bipartite Graph & Matching

Whenever a problem mentions cues like 二分图判定与匹配, Bipartite Graph & Matching, bipartiteGraph, 二分图, or your brute-force draft risks Time Limit Exceeded, check whether **Bipartite Graph & Matching** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def is_bipartite(graph: list[list[int]]) -> bool:
    color = [0] * len(graph)
    for i in range(len(graph)):
        if color[i]: continue
        color[i], q = 1, deque([i])
        while q:
            u = q.popleft()
            for v in graph[u]:
                if not color[v]: color[v] = -color[u]; q.append(v)
                elif color[v] == color[u]: return False
    return True
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 785: 判断二分图 — BFS 红蓝双色染色
function isBipartite(graph) {
  const color = new Array(graph.length).fill(0); // 0未染, 1红, -1蓝
  for (let i = 0; i < graph.length; i++) {
    if (color[i] !== 0) continue;
    color[i] = 1;
    const q = [i];
    for (let h = 0; h < q.length; h++) {
      const u = q[h];
      for (const v of graph[u]) {
        if (color[v] === 0) { color[v] = -color[u]; q.push(v); }
        else if (color[v] === color[u]) return false;
      }
    }
  }
  return true;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Bipartite Graph & Matching
// LC 785: 判断二分图 — BFS 红蓝双色染色
function isBipartite(graph) {
  const color = new Array(graph.length).fill(0); // 0未染, 1红, -1蓝
  for (let i = 0; i < graph.length; i++) {
    if (color[i] !== 0) continue;
    color[i] = 1;
    const q = [i];
    for (let h = 0; h < q.length; h++) {
      const u = q[h];
      for (const v of graph[u]) {
        if (color[v] === 0) { color[v] = -color[u]; q.push(v); }
        else if (color[v] === color[u]) return false;
      }
    }
  }
  return true;
}
```

</details>

## Curated LeetCode Practice

- [#785 Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/) (Medium)
- [#886 Possible Bipartition](https://leetcode.com/problems/possible-bipartition/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Bipartite Graph & Matching?**

Bipartite Graph & Matching operates in O(V + E) time and O(V) space.

**Q: What is the fastest way for beginners to master Bipartite Graph & Matching?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Bipartite Graph & Matching over alternatives?**

Two-color a graph via BFS/DFS to check bipartiteness and find maximum matchings with Hungarian algorithm. Inside Graph Algorithms workflows, reach for Bipartite Graph & Matching whenever you see 二分图判定与匹配, Bipartite Graph & Matching, bipartiteGraph requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Bipartite Graph & Matching?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Bipartite Graph & Matching actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Bipartite Graph & Matching powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Bipartite Graph & Matching?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

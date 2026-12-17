# Bipartite Graph & Matching (二分图判定与匹配)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bipartite Graph & Matching — Two-color a graph via BFS/DFS to check bipartiteness and find maximum matchings with Hungarian algorithm. It runs in O(V + E) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

## Splitting People Into Two Conflict-Free Teams

Yupi is organizing a coding debate and has a list of pairs who know each other and cannot sit on the same team. Can everyone be split into a Red team and a Blue team so every edge crosses strictly between Red and Blue?

A graph that can be partitioned into two independent camps like this is a **Bipartite Graph**.

## Two-Coloring Test for Bipartiteness

Testing bipartiteness takes only a short BFS or DFS pass called **two-coloring**. Pick any uncolored node, color it Red, color all its neighbors Blue, their neighbors Red, and keep going. If any edge ever connects two nodes of the **same color**, the graph is not bipartite.

Compare two tiny graphs. A 4-cycle `1 - 2 - 3 - 4 - 1` colors cleanly as Red `{1, 3}` and Blue `{2, 4}`. Add edge `1 - 3` to form an odd 3-cycle `1 - 2 - 3 - 1`, and `1` clashes with `3` immediately. In fact, a graph is bipartite **if and only if it contains no odd-length cycles**. Runtime is $O(V + E)$ with $O(V)$ space.

## Hand-Tracing Hungarian Maximum Matching

Once vertices form two camps, say developers `A, B, C` and projects `P1, P2, P3`, we often want the largest number of pairings. Suppose `A` can do `{P1, P2}`, `B` can only do `{P1}`, and `C` can do `{P2, P3}`.

The **Hungarian Algorithm** matches left nodes one by one, politely asking earlier matches to switch if needed (finding an augmenting path).

1. `A` claims free project `P1`.
2. `B` wants `P1`, currently held by `A`. Ask `A` if another option is free. `A` switches to `P2`, freeing `P1` for `B`. Matches become `B - P1` and `A - P2`.
3. `C` tries `P2` (negotiation fails because `B` has no fallback), then claims free `P3`, reaching 3 full matches `B - P1`, `A - P2`, `C - P3` in $O(VE)$ time.

## Pitfalls to Watch Out For

For two-coloring, always loop over **every uncolored vertex** in case the graph has disconnected components hiding an odd cycle elsewhere. In the Hungarian algorithm, reset the `visited` array before matching each new left vertex so later candidates can renegotiate, while keeping `visited` active inside a single recursive search to prevent infinite swap loops. On huge graphs ($V \sim 10^4$), upgrade to Hopcroft-Karp or Dinic.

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

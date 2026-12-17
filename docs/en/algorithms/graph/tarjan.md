# Tarjan's Algorithm (Tarjan 割点、桥与强连通)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Tarjan's Algorithm — Track discovery time (dfn) and low-link values in one DFS to find bridges, articulation points, and SCCs. It runs in O(V + E) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

## Spotting Single Points of Failure in One Pass

Imagine Yupi auditing a data center network for single points of failure. A **Bridge** (cut edge) is a cable whose failure splits the network in two; an **Articulation Point** (cut vertex) is a router whose crash disconnects remaining machines.

Naively removing each edge and running DFS costs $O(E(V + E))$. **Tarjan's Algorithm** finds every bridge, articulation point, or directed SCC in a **single $O(V + E)$ DFS pass** using just two timestamps per node.

## Understanding `dfn` and `low`

- `dfn[u]` is the discovery timestamp when DFS first enters `u`.
- `low[u]` is the earliest discovery timestamp reachable from `u`'s subtree via at most one back-edge (without reusing the incoming parent edge).

If child `v`'s entire subtree cannot climb back to `u` or any earlier ancestor, then edge `u - v` is `v`'s only lifeline.

## Hand-Tracing a 4-Router Network

Suppose routers `A - B - C - A` form a redundant triangle ring, with one extra cable `C - D`. Start DFS at `A`.

1. Visit `A` (`dfn = 1, low = 1`), move to `B` (`dfn = 2, low = 2`), move to `C` (`dfn = 3, low = 3`).
2. From `C`, neighbor `A` is already visited and is not parent `B`, forming a back-edge! Update `low[C] = min(3, dfn[A] = 1) = 1`.
3. From `C`, visit `D` (`dfn = 4, low = 4`). `D` hits a dead end and returns to `C`.
4. Back at `C`, test **`low[D] > dfn[C]`**. Since `4 > 3`, `D` has no detour around `C`, marking **`C - D` as a Bridge** and non-root **`C` as an Articulation Point** (`low[D] >= dfn[C]`).
5. Returning to `B` sets `low[B] = min(2, low[C] = 1) = 1`. Because `low[C] <= dfn[B]`, edges `B - C` and `A - B` are safely backed up and not bridges.

## Three Problems, One Core Engine

- **Bridges** check `low[v] > dfn[u]`.
- **Articulation Points** check `low[v] >= dfn[u]` for non-roots, and `dfsChildren >= 2` for the DFS root.
- **Directed SCCs** keep an active stack with an `inStack` flag, update `low[u]` only along edges to nodes currently `inStack`, and pop nodes down to `u` whenever `low[u] === dfn[u]`.

## Pitfalls to Watch Out For

In undirected graphs with parallel (duplicate) edges between two nodes, skipping `v === parent` mistakenly ignores the backup cable; pass `parentEdgeId` instead. In directed Tarjan SCC, never relax `low[u]` across cross-edges pointing to already popped nodes, and always guard that branch with `inStack[v]`.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def critical_connections(n: int, connections: list[list[int]]) -> list[list[int]]:
    adj = [[] for _ in range(n)]
    for u, v in connections:
        adj[u].append(v); adj[v].append(u)
    disc, low, bridges, timer = [0] * n, [0] * n, [], [0]
    def dfs(u: int, parent: int):
        timer[0] += 1
        disc[u] = low[u] = timer[0]
        for v in adj[u]:
            if v == parent: continue
            if not disc[v]:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]: bridges.append([u, v])
            else:
                low[u] = min(low[u], disc[v])
    dfs(0, -1)
    return bridges
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 1192: 查找集群内的关键连接（Tarjan 求桥）
function criticalConnections(n, connections) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of connections) { adj[u].push(v); adj[v].push(u); }
  const disc = new Array(n).fill(0), low = new Array(n).fill(0);
  let timer = 0;
  const bridges = [];
  function dfs(u, parent) {
    disc[u] = low[u] = ++timer;
    for (const v of adj[u]) {
      if (v === parent) continue;
      if (!disc[v]) {
        dfs(v, u);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > disc[u]) bridges.push([u, v]);
      } else {
        low[u] = Math.min(low[u], disc[v]);
      }
    }
  }
  dfs(0, -1);
  return bridges;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Tarjan's Algorithm
// LC 1192: 查找集群内的关键连接（Tarjan 求桥）
function criticalConnections(n, connections) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of connections) { adj[u].push(v); adj[v].push(u); }
  const disc = new Array(n).fill(0), low = new Array(n).fill(0);
  let timer = 0;
  const bridges = [];
  function dfs(u, parent) {
    disc[u] = low[u] = ++timer;
    for (const v of adj[u]) {
      if (v === parent) continue;
      if (!disc[v]) {
        dfs(v, u);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > disc[u]) bridges.push([u, v]);
      } else {
        low[u] = Math.min(low[u], disc[v]);
      }
    }
  }
  dfs(0, -1);
  return bridges;
}
```

</details>

## Curated LeetCode Practice

- [#1192 Critical Connections in a Network](https://leetcode.com/problems/critical-connections-in-a-network/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Tarjan's Algorithm?**

Tarjan's Algorithm operates in O(V + E) time and O(V) space.

**Q: What is the fastest way for beginners to master Tarjan's Algorithm?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Tarjan's Algorithm over alternatives?**

Track discovery time (dfn) and low-link values in one DFS to find bridges, articulation points, and SCCs. Inside Graph Algorithms workflows, reach for Tarjan's Algorithm whenever you see Tarjan 割点、桥与强连通, Tarjan's Algorithm, tarjan requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Tarjan's Algorithm?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Tarjan's Algorithm actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Tarjan's Algorithm powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Tarjan's Algorithm?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Tarjan's Algorithm (Tarjan 割点、桥与强连通)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Tarjan's Algorithm — Track discovery time (dfn) and low-link values in one DFS to find bridges, articulation points, and SCCs. It runs in O(V + E) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

## Intuition First

**Tarjan's Algorithm** is a foundational pillar of **Graph Algorithms**. In plain English: Track discovery time (dfn) and low-link values in one DFS to find bridges, articulation points, and SCCs.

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


## When to Reach for Tarjan's Algorithm

Whenever a problem mentions cues like Tarjan 割点、桥与强连通, Tarjan's Algorithm, tarjan, 关键连接, or your brute-force draft risks Time Limit Exceeded, check whether **Tarjan's Algorithm** eliminates the bottleneck.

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

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Tarjan's Algorithm over alternatives?**

Track discovery time (dfn) and low-link values in one DFS to find bridges, articulation points, and SCCs. Reach for it whenever you encounter Tarjan 割点、桥与强连通, Tarjan's Algorithm, tarjan requirements.

**Q: What is the #1 interview pitfall with Tarjan's Algorithm?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

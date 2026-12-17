# Bitmask DP (状态压缩 DP)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bitmask DP — Encode visited subsets (n ≤ 20) as bitmasks to solve Traveling Salesman (TSP) and assignment problems. It runs in O(n² · 2ⁿ) time and O(n · 2ⁿ) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n² · 2ⁿ)` | `O(n · 2ⁿ)` | `O(n² · 2ⁿ)` |

## Intuition First

**Bitmask DP** is a foundational pillar of **Dynamic Programming**. In plain English: Encode visited subsets (n ≤ 20) as bitmasks to solve Traveling Salesman (TSP) and assignment problems.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n² · 2ⁿ)` | Core asymptotic runtime |
| Space | `O(n · 2ⁿ)` | Auxiliary buffers or recursion call stack |


## When to Reach for Bitmask DP

Whenever a problem mentions cues like 状态压缩 DP, Bitmask DP, bitmaskDp, 状压DP, or your brute-force draft risks Time Limit Exceeded, check whether **Bitmask DP** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def tsp(dist: list[list[int]]) -> int:
    n = len(dist)
    dp = [[float("inf")] * n for _ in range(1 << n)]
    dp[1][0] = 0
    for mask in range(1, 1 << n):
        for u in range(n):
            if not (mask & (1 << u)) or dp[mask][u] == float("inf"):
                continue
            for v in range(n):
                if not (mask & (1 << v)):
                    nxt = mask | (1 << v)
                    dp[nxt][v] = min(dp[nxt][v], dp[mask][u] + dist[u][v])
    return min(dp[(1 << n) - 1][u] + dist[u][0] for u in range(1, n))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 旅行商问题 (TSP) 状态压缩 DP
function tsp(dist) {
  const n = dist.length, FULL = (1 << n) - 1;
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(Infinity));
  dp[1][0] = 0;
  for (let mask = 1; mask <= FULL; mask++) {
    for (let u = 0; u < n; u++) {
      if (!(mask & (1 << u)) || dp[mask][u] === Infinity) continue;
      for (let v = 0; v < n; v++) {
        if (mask & (1 << v)) continue;
        const next = mask | (1 << v);
        dp[next][v] = Math.min(dp[next][v], dp[mask][u] + dist[u][v]);
      }
    }
  }
  let ans = Infinity;
  for (let u = 1; u < n; u++) ans = Math.min(ans, dp[FULL][u] + dist[u][0]);
  return ans;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Bitmask DP
// 旅行商问题 (TSP) 状态压缩 DP
function tsp(dist) {
  const n = dist.length, FULL = (1 << n) - 1;
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(Infinity));
  dp[1][0] = 0;
  for (let mask = 1; mask <= FULL; mask++) {
    for (let u = 0; u < n; u++) {
      if (!(mask & (1 << u)) || dp[mask][u] === Infinity) continue;
      for (let v = 0; v < n; v++) {
        if (mask & (1 << v)) continue;
        const next = mask | (1 << v);
        dp[next][v] = Math.min(dp[next][v], dp[mask][u] + dist[u][v]);
      }
    }
  }
  let ans = Infinity;
  for (let u = 1; u < n; u++) ans = Math.min(ans, dp[FULL][u] + dist[u][0]);
  return ans;
}
```

</details>

## Curated LeetCode Practice

- [#847 Shortest Path Visiting All Nodes](https://leetcode.com/problems/shortest-path-visiting-all-nodes/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Bitmask DP?**

Bitmask DP operates in O(n² · 2ⁿ) time and O(n · 2ⁿ) space.

**Q: What is the fastest way for beginners to master Bitmask DP?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Bitmask DP over alternatives?**

Encode visited subsets (n ≤ 20) as bitmasks to solve Traveling Salesman (TSP) and assignment problems. Inside Dynamic Programming workflows, reach for Bitmask DP whenever you see 状态压缩 DP, Bitmask DP, bitmaskDp requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Bitmask DP?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Bitmask DP actually used in real-world software engineering?**

As a core building block of Dynamic Programming, Bitmask DP powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Bitmask DP?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Bitmask DP (状态压缩 DP)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bitmask DP — Encode visited subsets (n ≤ 20) as bitmasks to solve Traveling Salesman (TSP) and assignment problems. It runs in O(n² · 2ⁿ) time and O(n · 2ⁿ) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n² · 2ⁿ)` | `O(n · 2ⁿ)` | `O(n² · 2ⁿ)` |

## Planning Four Weekend Errands

Yupi needs to leave home (node 0) and visit three spots, a supermarket (1), a parcel locker (2), and a barbershop (3), minimizing total travel distance.

Suppose distances are `0-1 = 2`, `0-2 = 3`, `1-2 = 2`, `1-3 = 1`, while `0-3 = 10` and `2-3 = 10`. Always picking the closest unvisited spot greedily goes `0 -> 1 (2) -> 3 (1) -> 2 (10) = 13`. Yet visiting the parcel locker first via `0 -> 2 (3) -> 1 (2) -> 3 (1)` costs only **6**.

## Packing a Set Into One Integer

Checking every permutation takes $O(n!)$, which already explodes past $6 \times 10^{15}$ at $n = 18$.

**Bitmask DP** encodes any subset of visited places as a single integer `mask`, where bit `i` is `1` if spot `i` has been visited and `0` otherwise. Visiting `{0, 2}` becomes binary `0101` (5), and visiting all four becomes `1111` (15).

Three tiny bit tricks drive the entire implementation. Check bit `i` with `(mask >> i) & 1`, turn it on with `mask | (1 << i)`, and toggle it off with `mask ^ (1 << i)`.

## Hand-Tracing the Four-Stop Route

Define `dp[mask][u]` as the shortest distance after visiting subset `mask` and standing at `u`. Initialize `dp[0001][0] = 0` and all other states to infinity.

1. Two places visited gives `dp[0011][1] = 2`, `dp[0101][2] = 3`, and `dp[1001][3] = 10`.
2. Three places visited gives `dp[0111][1] = dp[0101][2] + 2 = 5`, `dp[0111][2] = dp[0011][1] + 2 = 4`, and `dp[1011][3] = dp[0011][1] + 1 = 3`.
3. All four visited (`mask = 1111`) checks ending at 3 via `min(dp[0111][1] + 1, dp[0111][2] + 10) = min(6, 14) = 6`, beating ending at 2 (13) or 1 (14).

The shortest tour costs 6 along `0 -> 2 -> 1 -> 3`. Complexity drops from $O(n!)$ to $O(n^2 \cdot 2^n)$, easily handling $n \le 20$.

## When to Reach for Bitmask DP

Whenever a problem specifies a small set size ($n \le 20$) and tracks visited subsets or assignments (Traveling Salesperson, job assignment, grid tiling), bitmask DP is your prime suspect.

## Common Bugs to Avoid

Avoid bitmask DP when $n > 22$ because $2^n$ quickly exhausts RAM. Wrap bit operations in parentheses like `(mask & (1 << i)) === 0` since `==` binds tighter than `&`. Looping `mask` from `0` up to `(1 << n) - 1` naturally computes smaller subsets before supersets.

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

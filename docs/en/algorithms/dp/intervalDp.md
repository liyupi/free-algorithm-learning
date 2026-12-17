# Interval DP (区间 DP)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Interval DP — Grow solutions by subinterval length to solve Burst Balloons, Stone Game, and Longest Palindromic Subsequence. It runs in O(n³) time and O(n²) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n³)` | `O(n²)` | `O(n³)` |

## Intuition First

**Interval DP** is a foundational pillar of **Dynamic Programming**. In plain English: Grow solutions by subinterval length to solve Burst Balloons, Stone Game, and Longest Palindromic Subsequence.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n³)` | Core asymptotic runtime |
| Space | `O(n²)` | Auxiliary buffers or recursion call stack |


## When to Reach for Interval DP

Whenever a problem mentions cues like 区间 DP, Interval DP, intervalDp, 戳气球, or your brute-force draft risks Time Limit Exceeded, check whether **Interval DP** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def longest_palindrome_subseq(s: str) -> int:
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        for j in range(i + 1, n):
            dp[i][j] = dp[i + 1][j - 1] + 2 if s[i] == s[j] else max(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 516: 最长回文子序列 — 经典区间 DP
function longestPalindromeSubseq(s) {
  const n = s.length;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    dp[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      if (s[i] === s[j]) dp[i][j] = dp[i + 1][j - 1] + 2;
      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
    }
  }
  return dp[0][n - 1];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Interval DP
// LC 516: 最长回文子序列 — 经典区间 DP
function longestPalindromeSubseq(s) {
  const n = s.length;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    dp[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      if (s[i] === s[j]) dp[i][j] = dp[i + 1][j - 1] + 2;
      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
    }
  }
  return dp[0][n - 1];
}
```

</details>

## Curated LeetCode Practice

- [#516 Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/) (Medium)
- [#312 Burst Balloons](https://leetcode.com/problems/burst-balloons/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Interval DP?**

Interval DP operates in O(n³) time and O(n²) space.

**Q: What is the fastest way for beginners to master Interval DP?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Interval DP over alternatives?**

Grow solutions by subinterval length to solve Burst Balloons, Stone Game, and Longest Palindromic Subsequence. Inside Dynamic Programming workflows, reach for Interval DP whenever you see 区间 DP, Interval DP, intervalDp requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Interval DP?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Interval DP actually used in real-world software engineering?**

As a core building block of Dynamic Programming, Interval DP powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Interval DP?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

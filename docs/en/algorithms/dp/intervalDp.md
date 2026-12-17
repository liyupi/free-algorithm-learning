# Interval DP (区间 DP)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Interval DP — Grow solutions by subinterval length to solve Burst Balloons, Stone Game, and Longest Palindromic Subsequence. It runs in O(n³) time and O(n²) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n³)` | `O(n²)` | `O(n³)` |

## Merging Four Stacks of Files

Yupi has four stacks of old files lined up on his desk with page counts `[4, 2, 3, 4]`. On each move, he may only merge two **adjacent** stacks into one, paying an effort cost equal to the combined pages of the new stack.

What merge order minimizes total effort until all four stacks become a single pile?

## Why Greedy Falls Into a Trap

Merging the smallest adjacent pair first merges `(2, 3)` for 5, then `(4, 5)` for 9, then `(9, 4)` for 13, totaling `27`.

Merging the two ends first instead combines `(4, 2)` for 6 and `(3, 4)` for 7, then `(6, 7)` for 13, dropping total effort to `26`. Local savings missed the global optimum, which is why we need **Interval DP**.

## Growing Solutions by Length

Let `dp[i][j]` be the minimum cost to merge stacks `i` through `j`. The final merge unites left half `[i, k]` with right half `[k + 1, j]`, giving `dp[i][j] = min(dp[i][k] + dp[k + 1][j] + sum(i, j))`. Grow the outer loop by **interval length `len` from 2 to `n`** so shorter subintervals are ready first.

Let us trace `[4, 2, 3, 4]` (indices 0 to 3).

1. Length 1 takes zero effort, so every `dp[i][i] = 0`.
2. Length 2 adds adjacent pairs, yielding `dp[0][1] = 6`, `dp[1][2] = 5`, and `dp[2][3] = 7`.
3. Length 3 computes `dp[0][2] = min(0 + 5, 6 + 0) + 9 = 14` and `dp[1][3] = min(0 + 7, 5 + 0) + 9 = 14`.
4. Length 4 tests all three splits for `dp[0][3]` (sum 13), getting `0 + 14 + 13 = 27` at `k = 0`, `6 + 7 + 13 = 26` at `k = 1`, and `14 + 0 + 13 = 27` at `k = 2`.

The optimal cost is 26 at split `k = 1`, running in $O(n^3)$ time and $O(n^2)$ space.

## When Interval DP Fits

Use it for merging, popping, parenthesizing, or shrinking ranges (Stone Merge, Burst Balloons, Longest Palindromic Subsequence) when $n$ is a few hundred.

## Common Bugs to Dodge

Never loop `i` and `j` in plain ascending order, or `dp[k + 1][j]` stays uncomputed. Precompute prefix sums to avoid $O(n^4)$ runtime, and initialize `dp[i][j] = Infinity` for `i < j` when taking minimums.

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

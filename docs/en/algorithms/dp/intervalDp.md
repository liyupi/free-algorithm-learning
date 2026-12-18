# Interval DP (区间 DP)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Interval DP defines each dynamic programming state over a contiguous subarray or substring [i, j] and solves larger intervals by combining optimal results from strictly shorter subintervals. It is the core framework behind Stone Merging, Burst Balloons, Cutting Sticks, and Longest Palindromic Subsequence.

Because dp[i][j] depends on shorter spans inside [i, j], bottom-up iteration must grow by interval length from shortest to longest—filling the upper-right triangle diagonal by diagonal rather than row by row from top to bottom.

Beyond coding interviews, Interval DP powers CYK context-free grammar parsing in NLP, Nussinov RNA secondary-structure folding in bioinformatics, optimal binary search tree construction, and matrix-chain parenthesization.

Anchor on two rules: always solve shorter spans before longer spans, and split [i, j] at every midpoint k to combine subproblems in O(n³) time and O(n²) space (or O(n²) when only endpoints interact).

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n³)` | `O(n²)` | `O(n³)` |

![Interval DP Whiteboard Diagram](../../../../assets/whiteboard/intervalDp-en.jpg)

## Understanding Interval DP Through Stone Merging

Suppose 4 piles of stones sit in a row with weights `[3, 2, 4, 1]`. In each move you may only merge two **adjacent** piles, paying energy equal to their combined weight, until only 1 pile remains.

Merge order dramatically changes the total cost: merging `(3, 2)` and `(4, 1)` first then joining `5 + 5` costs `5 + 5 + 10 = 20`, whereas merging `(2, 4)` then `(6, 1)` then `(3, 7)` costs `6 + 7 + 10 = 23`.

A plain 1D prefix state `dp[i]` fails here because the final merge that creates `[0, 3]` joins some left super-pile `[0, k]` with a right super-pile `[k + 1, 3]`—and `[k + 1, 3]` starts in the middle of the array.

**Interval DP** makes every contiguous range `[i, j]` its own state `dp[i][j]`. Regardless of earlier choices, the final merge of `[i, j]` always pays `sum(i, j)` (computed in $O(1)$ via [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), plus the optimal costs of left and right halves:

$$\text{dp}[i][j] = \min_{i \le k < j} \Big( \text{dp}[i][k] + \text{dp}[k + 1][j] \Big) + \text{sum}(i, j)$$

## Why the Outer Loop Must Grow by Interval Length

A classic beginner bug is iterating `i` from `0` to `n - 1` and `j` from `i` to `n - 1`. When computing `dp[0][3]`, the loop tries to read `dp[1][3]` and `dp[2][3]`, which have not been computed yet!

![Upper-triangular Interval DP matrix filled diagonal-by-diagonal from len = 1 outward toward dp(0)(n-1)](../../../../assets/whiteboard/intervalDp-diag-order-en.jpg)

Every dependency—`dp[i][k]` to the left and `dp[k + 1][j]` below—has strictly **smaller length** than `[i, j]`. Therefore, bottom-up Interval DP must either:
1. Loop **interval length `len` from `2` up to `n`** (sweeping upper-right diagonals outward from the main diagonal), or
2. Loop `i` **downward** from `n - 1` to `0` and `j` **upward** from `i + 1` to `n - 1`.

## Step-by-Step Length-First Trace on [3, 2, 4, 1]

| Length `len` | Interval `[i, j]` | Range Sum | Split Evaluation over `k` | Optimal `dp[i][j]` |
| --- | --- | --- | --- | --- |
| `1` | All singletons | Individual weight | Already 1 pile | `0` |
| `2` | `[0, 1]` | `5` | `k=0`: `0 + 0 + 5 = 5` | `5` |
| `2` | `[1, 2]` | `6` | `k=1`: `0 + 0 + 6 = 6` | `6` |
| `2` | `[2, 3]` | `5` | `k=2`: `0 + 0 + 5 = 5` | `5` |
| `3` | `[0, 2]` | `9` | `k=0`: `15` vs `k=1`: `14` | `14` |
| `3` | `[1, 3]` | `7` | `k=1`: `12` vs `k=2`: `13` | `12` |
| `4` | `[0, 3]` | `10` | `k=0`: `22`, `k=1`: `20`, `k=2`: `24` | `20` |

| Interval DP Pattern | Classic Examples | Loops Over Split `k`? | Time | Space |
| --- | --- | --- | --- | --- |
| Endpoint Shrink/Expand | Longest Palindromic Subsequence (LC 516) | No (only compare `s[i]`, `s[j]`) | $O(n^2)$ | $O(n^2)$ |
| Split-Point Merge/Cut | Stone Merging, Burst Balloons (LC 312), Cut Stick (LC 1547) | Yes | $O(n^3)$ | $O(n^2)$ |
| Circular Unrolling | Circular Stones, Polygon Triangulation | Yes (duplicate array to `2n`) | $O(n^3)$ | $O(n^2)$ |

## Real-World Engineering Scenarios Powered by Interval DP

**CYK Context-Free Grammar Parsing** in NLP and compilers builds parse trees bottom-up over spans of length `len = 1..n`, splitting each phrase `[i, j]` at `k` to combine valid non-terminal productions.

**RNA Secondary-Structure Prediction (Nussinov / Zuker algorithms)** maximizes non-crossing base-pair bonds (A-U, C-G) inside RNA strands using endpoint-pairing plus split-point Interval DP.

**Optimal Binary Search Tree construction** minimizes expected lookup depth for static dictionaries with skewed query frequencies by choosing the optimal root `k` for every key interval `[i, j]`.

**Associative expression & tensor contraction ordering** leads straight into [Matrix Chain Multiplication](https://algo.codefather.cn/en/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), Interval DP's textbook sibling.

## Interval DP vs. Interval Greedy and Matrix Chain Multiplication

Do not confuse Interval DP with [Activity Selection](https://algo.codefather.cn/en/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). When fixed `[start, end]` intervals are merely selected without modifying neighbors, greedy end-time sorting runs in $O(n \log n)$. When merging or cutting alters subsequent costs, greedy fails and Interval DP takes over (see [DP vs. Greedy](https://algo.codefather.cn/en/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)). Meanwhile, [Matrix Chain Multiplication](https://algo.codefather.cn/en/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) is a direct specialization of Interval DP where the merge cost is `dims[i-1] * dims[k] * dims[j]`.

## Build Top-Down Memoized Stone Merging, Then Bottom-Up Burst Balloons

### 1. Top-Down Memoized Stone Merging With Prefix Sums

Memoization lets you write the recurrence almost verbatim without worrying about diagonal iteration order, while prefix sums compute any range weight in $O(1)$.

#### 💻 Intuitive Top-Down Memoization + Prefix Sum for Stone Merging (O(n³))

<details open>
<summary><b>Python</b></summary>

```python
from functools import lru_cache
from typing import List


def merge_stones_min_cost(stones: List[int]) -> int:
    n = len(stones)
    if n <= 1:
        return 0
    prefix = [0] * (n + 1)
    for i, w in enumerate(stones):
        prefix[i + 1] = prefix[i] + w

    @lru_cache(maxsize=None)
    def dfs(i: int, j: int) -> int:
        if i == j:
            return 0
        total = prefix[j + 1] - prefix[i]
        return min(dfs(i, k) + dfs(k + 1, j) + total for k in range(i, j))

    return dfs(0, n - 1)


if __name__ == "__main__":
    assert merge_stones_min_cost([3, 2, 4, 1]) == 20
    assert merge_stones_min_cost([1, 3, 5, 2]) == 22
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 自顶向下记忆化区间 DP：合并相邻石子的最小总体力
function mergeStonesMinCost(stones) {
  const n = stones.length;
  if (n <= 1) return 0;

  // 预处理前缀和，O(1) 计算任意闭区间 [i, j] 的重量总和
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stones[i];
  const rangeSum = (i, j) => prefix[j + 1] - prefix[i];

  const memo = Array.from({ length: n }, () => new Array(n).fill(-1));

  function dfs(i, j) {
    if (i === j) return 0; // 单堆石子无需合并
    if (memo[i][j] !== -1) return memo[i][j];

    let best = Number.POSITIVE_INFINITY;
    const mergeWeight = rangeSum(i, j);
    for (let k = i; k < j; k++) {
      const cost = dfs(i, k) + dfs(k + 1, j) + mergeWeight;
      if (cost < best) best = cost;
    }
    memo[i][j] = best;
    return best;
  }

  return dfs(0, n - 1);
}

// 运行演示与自测校验
console.log("石子 [3, 2, 4, 1] 最小合并体力:", mergeStonesMinCost([3, 2, 4, 1]));
console.log("石子 [1, 3, 5, 2] 最小合并体力:", mergeStonesMinCost([1, 3, 5, 2]));

const ok =
  mergeStonesMinCost([3, 2, 4, 1]) === 20 &&
  mergeStonesMinCost([1, 3, 5, 2]) === 22 &&
  mergeStonesMinCost([7]) === 0 &&
  mergeStonesMinCost([4, 6]) === 10;
console.log(ok ? "✅ 记忆化石子合并区间 DP 全部自测通过" : "❌ 自测失败，请检查前缀和与切分边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function mergeStonesMinCost(stones: number[]): number {
  const n = stones.length;
  if (n <= 1) return 0;

  const prefix = new Array<number>(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stones[i];

  const memo: number[][] = Array.from({ length: n }, () => new Array(n).fill(-1));

  const dfs = (i: number, j: number): number => {
    if (i === j) return 0;
    if (memo[i][j] !== -1) return memo[i][j];

    let best = Number.POSITIVE_INFINITY;
    const mergeWeight = prefix[j + 1] - prefix[i];
    for (let k = i; k < j; k++) {
      best = Math.min(best, dfs(i, k) + dfs(k + 1, j) + mergeWeight);
    }
    memo[i][j] = best;
    return best;
  };

  return dfs(0, n - 1);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class StoneMergeMemoDP {
    private static int[] prefix;
    private static int[][] memo;

    public static int mergeStonesMinCost(int[] stones) {
        int n = stones.length;
        if (n <= 1) return 0;
        prefix = new int[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stones[i];
        memo = new int[n][n];
        for (int[] row : memo) Arrays.fill(row, -1);
        return dfs(0, n - 1);
    }

    private static int dfs(int i, int j) {
        if (i == j) return 0;
        if (memo[i][j] != -1) return memo[i][j];
        int best = Integer.MAX_VALUE;
        int total = prefix[j + 1] - prefix[i];
        for (int k = i; k < j; k++) {
            best = Math.min(best, dfs(i, k) + dfs(k + 1, j) + total);
        }
        return memo[i][j] = best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <functional>
#include <limits>
#include <vector>

int mergeStonesMinCost(const std::vector<int>& stones) {
    int n = static_cast<int>(stones.size());
    if (n <= 1) return 0;
    std::vector<int> prefix(n + 1, 0);
    for (int i = 0; i < n; ++i) prefix[i + 1] = prefix[i] + stones[i];
    std::vector<std::vector<int>> memo(n, std::vector<int>(n, -1));

    std::function<int(int, int)> dfs = [&](int i, int j) -> int {
        if (i == j) return 0;
        if (memo[i][j] != -1) return memo[i][j];
        int best = std::numeric_limits<int>::max();
        int total = prefix[j + 1] - prefix[i];
        for (int k = i; k < j; ++k) {
            best = std::min(best, dfs(i, k) + dfs(k + 1, j) + total);
        }
        return memo[i][j] = best;
    };
    return dfs(0, n - 1);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

func mergeStonesMinCost(stones []int) int {
	n := len(stones)
	if n <= 1 {
		return 0
	}
	prefix := make([]int, n+1)
	for i, w := range stones {
		prefix[i+1] = prefix[i] + w
	}
	memo := make([][]int, n)
	for i := range memo {
		memo[i] = make([]int, n)
		for j := range memo[i] {
			memo[i][j] = -1
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i == j {
			return 0
		}
		if memo[i][j] != -1 {
			return memo[i][j]
		}
		best := math.MaxInt32
		total := prefix[j+1] - prefix[i]
		for k := i; k < j; k++ {
			cost := dfs(i, k) + dfs(k+1, j) + total
			if cost < best {
				best = cost
			}
		}
		memo[i][j] = best
		return best
	}
	return dfs(0, n-1)
}
```

</details>


### 2. Bottom-Up Length-First Burst Balloons (LC 312)

Bursting balloon `k` **first** couples its left and right neighbors together, ruining subproblem independence. Flip the perspective: pad both ends with virtual `1`s, define open interval `(i, j)`, and choose `k` as the **final** balloon burst inside `(i, j)`. Because `(i, k)` and `(k, j)` are already empty when `k` bursts, its neighbors are fixed at `i` and `j` (reward `vals[i] * vals[k] * vals[j]`), and the two subintervals stay 100% independent!

![Burst Balloons choosing k as the final balloon popped in open interval (i, j) so left and right stay independent](../../../../assets/whiteboard/intervalDp-balloon-reverse-en.jpg)

#### 💻 Bottom-Up Length-First Interval DP: Burst Balloons (LC 312)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def max_coins(nums: List[int]) -> int:
    vals = [1] + nums + [1]
    m = len(vals)
    dp = [[0] * m for _ in range(m)]

    for span in range(2, m):
        for i in range(0, m - span):
            j = i + span
            best = 0
            for k in range(i + 1, j):
                coins = dp[i][k] + dp[k][j] + vals[i] * vals[k] * vals[j]
                if coins > best:
                    best = coins
            dp[i][j] = best
    return dp[0][m - 1]


if __name__ == "__main__":
    assert max_coins([3, 1, 5, 8]) == 167
    assert max_coins([1, 5]) == 10
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 自底向上区间 DP：戳气球最大硬币（LC 312）
// 核心技巧：首尾补 1 当边界哨兵，dp[i][j] 表示戳光开区间 (i, j) 全部气球的最大得分
function maxCoins(nums) {
  const n = nums.length;
  const vals = [1, ...nums, 1];
  const m = vals.length; // m = n + 2
  const dp = Array.from({ length: m }, () => new Array(m).fill(0));

  // 外层按开区间跨度 span = j - i 从 2 递增到 n + 1（span < 2 时区间内无气球）
  for (let span = 2; span < m; span++) {
    for (let i = 0; i + span < m; i++) {
      const j = i + span;
      let best = 0;
      // 逆向枚举 k：让气球 k 成为开区间 (i, j) 里压轴被戳破的那一个
      for (let k = i + 1; k < j; k++) {
        const coins = dp[i][k] + dp[k][j] + vals[i] * vals[k] * vals[j];
        if (coins > best) best = coins;
      }
      dp[i][j] = best;
    }
  }
  return dp[0][m - 1];
}

// 运行演示与自测校验
console.log("戳气球 [3, 1, 5, 8] 最高硬币:", maxCoins([3, 1, 5, 8]));
console.log("戳气球 [1, 5] 最高硬币:", maxCoins([1, 5]));

const ok =
  maxCoins([3, 1, 5, 8]) === 167 &&
  maxCoins([1, 5]) === 10 &&
  maxCoins([7]) === 7 &&
  maxCoins([9, 76, 64, 21]) === 116718;
console.log(ok ? "✅ 自底向上长度优先戳气球区间 DP 全部自测通过" : "❌ 自测失败，请检查开区间跨度与哨兵");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxCoins(nums: number[]): number {
  const vals = [1, ...nums, 1];
  const m = vals.length;
  const dp: number[][] = Array.from({ length: m }, () => new Array(m).fill(0));

  for (let span = 2; span < m; span++) {
    for (let i = 0; i + span < m; i++) {
      const j = i + span;
      let best = 0;
      for (let k = i + 1; k < j; k++) {
        const coins = dp[i][k] + dp[k][j] + vals[i] * vals[k] * vals[j];
        if (coins > best) best = coins;
      }
      dp[i][j] = best;
    }
  }
  return dp[0][m - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BurstBalloonsDP {
    public static int maxCoins(int[] nums) {
        int n = nums.length;
        int m = n + 2;
        int[] vals = new int[m];
        vals[0] = 1;
        vals[m - 1] = 1;
        System.arraycopy(nums, 0, vals, 1, n);

        int[][] dp = new int[m][m];
        for (int span = 2; span < m; span++) {
            for (int i = 0; i + span < m; i++) {
                int j = i + span;
                int best = 0;
                for (int k = i + 1; k < j; k++) {
                    int coins = dp[i][k] + dp[k][j] + vals[i] * vals[k] * vals[j];
                    if (coins > best) best = coins;
                }
                dp[i][j] = best;
            }
        }
        return dp[0][m - 1];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

int maxCoins(const std::vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    int m = n + 2;
    std::vector<int> vals(m, 1);
    for (int i = 0; i < n; ++i) vals[i + 1] = nums[i];

    std::vector<std::vector<int>> dp(m, std::vector<int>(m, 0));
    for (int span = 2; span < m; ++span) {
        for (int i = 0; i + span < m; ++i) {
            int j = i + span;
            int best = 0;
            for (int k = i + 1; k < j; ++k) {
                int coins = dp[i][k] + dp[k][j] + vals[i] * vals[k] * vals[j];
                if (coins > best) best = coins;
            }
            dp[i][j] = best;
        }
    }
    return dp[0][m - 1];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func maxCoins(nums []int) int {
	n := len(nums)
	m := n + 2
	vals := make([]int, m)
	vals[0], vals[m-1] = 1, 1
	copy(vals[1:], nums)

	dp := make([][]int, m)
	for i := range dp {
		dp[i] = make([]int, m)
	}
	for span := 2; span < m; span++ {
		for i := 0; i+span < m; i++ {
			j := i + span
			best := 0
			for k := i + 1; k < j; k++ {
				coins := dp[i][k] + dp[k][j] + vals[i]*vals[k]*vals[j]
				if coins > best {
					best = coins
				}
			}
			dp[i][j] = best
		}
	}
	return dp[0][m-1]
}
```

</details>


## Variants and What to Learn Next

Key extensions include **unrolling circular arrays** to length `2n`, **two-player zero-sum game intervals** (`dp[i][j] = max(nums[i] - dp[i+1][j], nums[j] - dp[i][j-1])`), and **Knuth / quadrangle-inequality optimization** compressing monotonic $O(n^3)$ splits down to $O(n^2)$.

Next steps:
1. Continue straight into [Matrix Chain Multiplication](https://algo.codefather.cn/en/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to master optimal parenthesization reconstruction.
2. Practice [Longest Palindromic Substring](https://algo.codefather.cn/en/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Palindrome Partitioning](https://algo.codefather.cn/en/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#312 Burst Balloons](https://leetcode.com/problems/burst-balloons/) (Hard)
- [#516 Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/) (Medium)
- [#1547 Minimum Cost to Cut a Stick](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/) (Hard)
- [#1000 Minimum Cost to Merge Stones](https://leetcode.com/problems/minimum-cost-to-merge-stones/) (Hard)
- [#486 Predict the Winner](https://leetcode.com/problems/predict-the-winner/) (Medium)

## Frequently Asked Questions

**Q: Since split-point Interval DP takes O(n³), what input size constraints signal Interval DP in interviews?**

Input constraints are a strong clue: O(n³) split-point Interval DP problems typically cap n at 100–500 (e.g., Burst Balloons n <= 300), while O(n²) endpoint-only Interval DP allows n up to 1,000–3,000.

**Q: Should I write Interval DP using top-down memoization or bottom-up length-first loops?**

Both share O(n³) time. Top-down memoization removes loop-ordering bugs on tricky recurrences, while bottom-up len loops avoid call-stack overhead and run 2–3x faster in practice.

**Q: Why can't Huffman Coding's min-heap greedy approach solve adjacent Stone Merging?**

Huffman Coding can merge any two smallest piles globally, whereas Stone Merging restricts merges to strictly adjacent piles—requiring Interval DP to evaluate every valid split.

**Q: How does Interval DP differ between Longest Palindromic Subsequence (LC 516) and Substring (LC 5)?**

Both inspect only endpoints in O(n²). Substrings must be contiguous, so s[i] != s[j] forces false; subsequences may skip chars, taking max(dp[i+1][j], dp[i][j-1]).

**Q: In Minimum Cost to Cut a Stick (LC 1547), stick length reaches 10⁶—how does Interval DP stay fast?**

Compress coordinates to the sorted cuts array padded with 0 and n (size m + 2 <= 102). Running open-interval DP on indices of cuts takes only O(m³) regardless of how large n is.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

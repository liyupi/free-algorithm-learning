# Longest Increasing Subsequence (最长递增子序列（LIS）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Longest Increasing Subsequence (LIS) finds the longest strictly increasing subsequence within an array—preserving relative order while allowing elements in between to be skipped.

It is an interview benchmark because it showcases two distinct optimization tiers: a clean $O(n^2)$ DP defining `dp[i]` as the LIS ending at index `i`, followed by an $O(n \log n)$ Patience Sorting optimization pairing a greedy `tails` array with Binary Search.

Production systems rely heavily on LIS—most famously Vue 3's virtual DOM `patchKeyedChildren` diff engine to minimize DOM node moves, alongside genome anchor alignment and multi-dimensional scheduling.

Keep two intuitions sharp from the start: subsequences do not need to be contiguous, and the $O(n \log n)$ `tails` array tracks the smallest possible tail for each length—guaranteeing exact LIS length even when `tails` itself is not a valid subsequence.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n log n)` | `O(n)` | `O(n log n)` |

![Longest Increasing Subsequence Whiteboard Diagram](../../../../assets/whiteboard/longestIncreasingSubsequence-en.jpg)

## Extracting a Strictly Rising Growth Curve

Suppose you log daily difficulty scores over eight days as `[10, 9, 2, 5, 3, 7, 101, 18]` and want the longest strictly rising progression while keeping original chronological order—skipping off-days in between. Picking `2 -> 3 -> 7 -> 18` (or `2 -> 5 -> 7 -> 101`) achieves length `4`.

Separate **Subsequence** from **Subarray** immediately: subarrays must be contiguous (solvable in one $O(n)$ scan), whereas subsequences may skip arbitrary elements, creating $2^n$ subsets and calling for Dynamic Programming.

## Foundation Classic $O(n^2)$ Dynamic Programming

The breakthrough step is anchoring the state to the **ending element**. Define `dp[i]` as **the length of the longest strictly increasing subsequence ending specifically at index `i`**. Every element starts at length `1`, and for every earlier index `j < i` with `nums[j] < nums[i]`, we can extend that subsequence by `1`:

$$dp[i] = 1 + \max_{0 \le j < i,\; nums[j] < nums[i]} dp[j]$$

Watch a classic beginner bug: the overall answer is **`max(dp[0..n - 1])`**, never automatically `dp[n - 1]`, because the longest subsequence may end before the final index.

| Index `i` | `nums[i]` | Valid Predecessors `nums[j] < nums[i]` | `dp[i]` | Sample LIS Ending at `i` |
| --- | --- | --- | --- | --- |
| `0` | `10` | None | `1` | `[10]` |
| `1` | `9` | None | `1` | `[9]` |
| `2` | `2` | None | `1` | `[2]` |
| `3` | `5` | `j=2 (2)` | `2` | `[2, 5]` |
| `4` | `3` | `j=2 (2)` | `2` | `[2, 3]` |
| `5` | `7` | `j=2, 3, 4` (best `dp=2`) | `3` | `[2, 3, 7]` |
| `6` | `101` | `j=0..5` (best `dp=3`) | `4` | `[2, 3, 7, 101]` |
| `7` | `18` | `j=0..5` (best `dp=3`) | `4` | `[2, 3, 7, 18]` |

## Breakthrough Patience Sorting & Binary Search in $O(n \log n)$

To handle `n = 100,000`, picture dealing cards onto piles on a table: place each new card `x` onto the **leftmost pile whose top card is `>= x`**, or start a new pile on the right if `x` beats every pile top.

![Patience Sorting card piles & tails binary search lowering pile-2 top from 5 down to 3](../../../../assets/whiteboard/lis-tails-patience-en.jpg)

The array of pile tops—**`tails`**—obeys a powerful invariant: **`tails[k]` stores the smallest possible ending value among all increasing subsequences of length `k + 1`**. Keeping `[2, 3]` instead of `[2, 5]` strictly lowers the threshold for future numbers to attach.

Because `tails` always remains **strictly sorted**, [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (`lower_bound`, first index `>= x`) finds the target pile in $O(\log n)$, giving **$O(n \log n)$** total time!

| Input `x` | Binary Search Action | Updated `tails` | Current LIS Length |
| --- | --- | --- | --- |
| `10` | Append | `[10]` | `1` |
| `9` | Replace `10` | `[9]` | `1` |
| `2` | Replace `9` | `[2]` | `1` |
| `5` | Append | `[2, 5]` | `2` |
| `3` | Replace `5` | `[2, 3]` | `2` |
| `7` | Append | `[2, 3, 7]` | `3` |
| `101` | Append | `[2, 3, 7, 101]` | `4` |
| `18` | Replace `101` | `[2, 3, 7, 18]` | `4` |

**Critical caveat: `tails.length` is always the exact LIS length, yet `tails` itself is NOT guaranteed to be a valid subsequence!** On `[2, 5, 3, 1]`, `tails` ends as `[1, 3]`—right length `2`, invalid order since `1` appeared after `3`. Recording original pile indices `tailIdx` plus predecessor pointers `parent[i]` reconstructs a 100% genuine LIS (`[2, 3]`) still in $O(n \log n)$. For **non-decreasing** subsequences (`a <= b`), simply swap `lower_bound` (`>= x`) for `upper_bound` (`> x`).

| Strategy | Time | Space | Best Use Case |
| --- | --- | --- | --- |
| Brute Force | $O(2^n)$ | $O(n)$ | Tiny conceptual validation only |
| Classic 1D DP | $O(n^2)$ | $O(n)$ | Clean baseline; easy to extend to counts or weights |
| Greedy `tails` + Binary Search | $O(n \log n)$ | $O(n)$ | Standard optimal solution & Vue 3 diff engine |
| Coordinate Compression + BIT / SegTree | $O(n \log n)$ | $O(n)$ | Fast $O(n \log n)$ LIS counting or max-weight LIS |

## Where LIS Powers Real-World Engineering

**Vue 3 Virtual DOM Diff (`patchKeyedChildren`)**: Vue 3 computes the $O(n \log n)$ LIS (with parent-pointer reconstruction) over old-to-new keyed child indices so nodes in the longest ordered chain stay untouched in the DOM while only out-of-order siblings move.

![Vue 3 DOM diff pinning LIS nodes B, C, D stationary while moving only out-of-order node E](../../../../assets/whiteboard/lis-vue3-diff-en.jpg)

**Minimal-Move List Synchronization**: Outline editors and cross-device playlist syncers identify the largest stationary subset via LIS to transmit minimal reorder patches.

**Whole-Genome Alignment Anchors**: Bioinformatics aligners like MUMmer chain exact sequence matches into the longest colinear genome backbone using LIS.

**2D Partial-Order Scheduling**: Sorting jobs by dimension 1 ascending and dimension 2 descending reduces 2D nesting (Russian Doll Envelopes, LC 354) directly to 1D $O(n \log n)$ LIS.

## LIS vs. Contiguous Subarray vs. LCS vs. Fenwick Tree

Longest contiguous increasing subarray needs only a single $O(n)$ scan (see [Sliding Window](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)). [Longest Common Subsequence (LCS)](https://algo.codefather.cn/en/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) compares two strings in $O(mn)$—and remarkably reduces to $O(n \log n)$ LIS whenever one sequence has all distinct elements! When you need $O(n \log n)$ LIS counts or maximum-sum LIS, pair coordinate compression with a Fenwick or Segment Tree (compare in [Segment Tree vs. Fenwick Tree](https://algo.codefather.cn/en/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)).

## Build Classic $O(n^2)$ DP, Then Upgrade to $O(n \log n)$ With Reconstruction

### 1. Classic $O(n^2)$ DP With Sequence Reconstruction

#### 💻 Classic O(n²) LIS DP With Path Reconstruction

<details open>
<summary><b>Python</b></summary>

```python
def lis_dp(nums: list[int]) -> tuple[int, list[int]]:
    n = len(nums)
    if n == 0:
        return 0, []
    dp = [1] * n
    prev = [-1] * n
    best_len, best_end = 1, 0

    for i in range(1, n):
        for j in range(i):
            if nums[j] < nums[i] and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
                prev[i] = j
        if dp[i] > best_len:
            best_len, best_end = dp[i], i

    seq: list[int] = []
    cur = best_end
    while cur != -1:
        seq.append(nums[cur])
        cur = prev[cur]
    seq.reverse()
    return best_len, seq


if __name__ == "__main__":
    length, seq = lis_dp([10, 9, 2, 5, 3, 7, 101, 18])
    assert length == 4 and len(seq) == 4 and all(seq[k] < seq[k + 1] for k in range(3))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lisDP(nums) {
  const n = nums.length;
  if (n === 0) return { length: 0, seq: [] };
  const dp = new Array(n).fill(1);
  const prev = new Array(n).fill(-1);

  let bestLen = 1;
  let bestEnd = 0;

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        prev[i] = j;
      }
    }
    if (dp[i] > bestLen) {
      bestLen = dp[i];
      bestEnd = i;
    }
  }

  const seq = [];
  for (let cur = bestEnd; cur !== -1; cur = prev[cur]) {
    seq.push(nums[cur]);
  }
  seq.reverse();
  return { length: bestLen, seq };
}

const r1 = lisDP([10, 9, 2, 5, 3, 7, 101, 18]);
const r2 = lisDP([2, 5, 3, 1]);
console.log("[10,9,2,5,3,7,101,18] -> 长度:", r1.length, "序列:", r1.seq);
console.log("[2,5,3,1]             -> 长度:", r2.length, "序列:", r2.seq);
console.log(
  r1.length === 4 && r1.seq.length === 4 && r2.length === 2 && r2.seq[0] < r2.seq[1]
    ? "✅ 经典 O(n²) LIS 动态规划与还原校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface LisResult {
  length: number;
  seq: number[];
}

export function lisDP(nums: number[]): LisResult {
  const n = nums.length;
  if (n === 0) return { length: 0, seq: [] };
  const dp = new Array<number>(n).fill(1);
  const prev = new Array<number>(n).fill(-1);

  let bestLen = 1;
  let bestEnd = 0;

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        prev[i] = j;
      }
    }
    if (dp[i] > bestLen) {
      bestLen = dp[i];
      bestEnd = i;
    }
  }

  const seq: number[] = [];
  for (let cur = bestEnd; cur !== -1; cur = prev[cur]) {
    seq.push(nums[cur]);
  }
  seq.reverse();
  return { length: bestLen, seq };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class LisDP {
    public static List<Integer> lisWithPath(int[] nums) {
        int n = nums.length;
        if (n == 0) return Collections.emptyList();
        int[] dp = new int[n];
        int[] prev = new int[n];
        Arrays.fill(dp, 1);
        Arrays.fill(prev, -1);

        int bestLen = 1, bestEnd = 0;
        for (int i = 1; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
                    dp[i] = dp[j] + 1;
                    prev[i] = j;
                }
            }
            if (dp[i] > bestLen) {
                bestLen = dp[i];
                bestEnd = i;
            }
        }
        List<Integer> seq = new ArrayList<>();
        for (int cur = bestEnd; cur != -1; cur = prev[cur]) seq.add(nums[cur]);
        Collections.reverse(seq);
        return seq;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>

std::vector<int> lisDP(const std::vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    if (n == 0) return {};
    std::vector<int> dp(n, 1), prev(n, -1);
    int bestLen = 1, bestEnd = 0;

    for (int i = 1; i < n; ++i) {
        for (int j = 0; j < i; ++j) {
            if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1;
                prev[i] = j;
            }
        }
        if (dp[i] > bestLen) {
            bestLen = dp[i];
            bestEnd = i;
        }
    }
    std::vector<int> seq;
    for (int cur = bestEnd; cur != -1; cur = prev[cur]) seq.push_back(nums[cur]);
    std::reverse(seq.begin(), seq.end());
    return seq;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func LisDP(nums []int) []int {
	n := len(nums)
	if n == 0 {
		return nil
	}
	dp := make([]int, n)
	prev := make([]int, n)
	for i := range dp {
		dp[i] = 1
		prev[i] = -1
	}
	bestLen, bestEnd := 1, 0
	for i := 1; i < n; i++ {
		for j := 0; j < i; j++ {
			if nums[j] < nums[i] && dp[j]+1 > dp[i] {
				dp[i] = dp[j] + 1
				prev[i] = j
			}
		}
		if dp[i] > bestLen {
			bestLen, bestEnd = dp[i], i
		}
	}
	var seq []int
	for cur := bestEnd; cur != -1; cur = prev[cur] {
		seq = append(seq, nums[cur])
	}
	for l, r := 0, len(seq)-1; l < r; l, r = l+1, r-1 {
		seq[l], seq[r] = seq[r], seq[l]
	}
	return seq
}
```

</details>


### 2. $O(n \log n)$ Patience Sorting + Binary Search + Genuine Sequence Recovery

![Counterexample (2, 5, 3, 1) proving tails=(1, 3) has right length only while parent pointers recover true (2, 3)](../../../../assets/whiteboard/lis-tails-not-sequence-en.jpg)

#### 💻 O(n log n) Patience Sorting + Binary Search + Real Sequence

<details open>
<summary><b>Python</b></summary>

```python
from bisect import bisect_left


def lis_binary_search(nums: list[int]) -> tuple[int, list[int]]:
    n = len(nums)
    if n == 0:
        return 0, []
    tails: list[int] = []
    tail_idx: list[int] = []
    parent = [-1] * n

    for i, x in enumerate(nums):
        pos = bisect_left(tails, x)
        if pos == len(tails):
            tails.append(x)
            tail_idx.append(i)
        else:
            tails[pos] = x
            tail_idx[pos] = i
        if pos > 0:
            parent[i] = tail_idx[pos - 1]

    seq: list[int] = []
    cur = tail_idx[-1]
    while cur != -1:
        seq.append(nums[cur])
        cur = parent[cur]
    seq.reverse()
    return len(tails), seq


if __name__ == "__main__":
    assert lis_binary_search([10, 9, 2, 5, 3, 7, 101, 18])[0] == 4
    length, seq = lis_binary_search([2, 5, 3, 1])
    assert length == 2 and seq == [2, 3]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lisBinarySearch(nums) {
  const n = nums.length;
  if (n === 0) return { length: 0, tails: [], seq: [] };

  const tails = [];              // tails[k]：长度为 k+1 的最小末尾值
  const tailIdx = [];            // tailIdx[k]：对应元素在原数组中的下标
  const parent = new Array(n).fill(-1); // 前驱下标链，用于还原真实 LIS

  for (let i = 0; i < n; i++) {
    const x = nums[i];
    // lower_bound：寻找第一个 >= x 的位置（非递减则改为 > x）
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (tails[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = x;
    tailIdx[lo] = i;
    if (lo > 0) parent[i] = tailIdx[lo - 1];
  }

  // 从末位牌堆顶顺着 parent 倒推真实合法子序列
  const seq = [];
  for (let cur = tailIdx[tailIdx.length - 1]; cur !== -1; cur = parent[cur]) {
    seq.push(nums[cur]);
  }
  seq.reverse();
  return { length: tails.length, tails, seq };
}

const demo = lisBinarySearch([10, 9, 2, 5, 3, 7, 101, 18]);
const trap = lisBinarySearch([2, 5, 3, 1]);
console.log("常规例 -> 长度:", demo.length, "真实序列:", demo.seq);
console.log("反例 [2,5,3,1] -> tails(非合法序):", trap.tails, "| 真实合法 LIS:", trap.seq);
console.log(
  demo.length === 4 && trap.length === 2 && trap.tails.join(",") === "1,3" && trap.seq.join(",") === "2,3"
    ? "✅ O(n log n) 二分 LIS 与真实序列还原校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface FastLisResult {
  length: number;
  tails: number[];
  seq: number[];
}

export function lisBinarySearch(nums: number[]): FastLisResult {
  const n = nums.length;
  if (n === 0) return { length: 0, tails: [], seq: [] };

  const tails: number[] = [];
  const tailIdx: number[] = [];
  const parent = new Array<number>(n).fill(-1);

  for (let i = 0; i < n; i++) {
    const x = nums[i];
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (tails[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = x;
    tailIdx[lo] = i;
    if (lo > 0) parent[i] = tailIdx[lo - 1];
  }

  const seq: number[] = [];
  for (let cur = tailIdx[tailIdx.length - 1]; cur !== -1; cur = parent[cur]) {
    seq.push(nums[cur]);
  }
  seq.reverse();
  return { length: tails.length, tails, seq };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class LisBinarySearch {
    public static List<Integer> solve(int[] nums) {
        int n = nums.length;
        if (n == 0) return Collections.emptyList();
        int[] tails = new int[n];
        int[] tailIdx = new int[n];
        int[] parent = new int[n];
        Arrays.fill(parent, -1);

        int len = 0;
        for (int i = 0; i < n; i++) {
            int lo = 0, hi = len;
            while (lo < hi) {
                int mid = (lo + hi) >>> 1;
                if (tails[mid] < nums[i]) lo = mid + 1;
                else hi = mid;
            }
            tails[lo] = nums[i];
            tailIdx[lo] = i;
            if (lo > 0) parent[i] = tailIdx[lo - 1];
            if (lo == len) len++;
        }
        List<Integer> seq = new ArrayList<>();
        for (int cur = tailIdx[len - 1]; cur != -1; cur = parent[cur]) seq.add(nums[cur]);
        Collections.reverse(seq);
        return seq;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>

std::vector<int> lisBinarySearch(const std::vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    if (n == 0) return {};
    std::vector<int> tails, tailIdx, parent(n, -1);

    for (int i = 0; i < n; ++i) {
        auto it = std::lower_bound(tails.begin(), tails.end(), nums[i]);
        int pos = static_cast<int>(it - tails.begin());
        if (it == tails.end()) {
            tails.push_back(nums[i]);
            tailIdx.push_back(i);
        } else {
            *it = nums[i];
            tailIdx[pos] = i;
        }
        if (pos > 0) parent[i] = tailIdx[pos - 1];
    }

    std::vector<int> seq;
    for (int cur = tailIdx.back(); cur != -1; cur = parent[cur]) {
        seq.push_back(nums[cur]);
    }
    std::reverse(seq.begin(), seq.end());
    return seq;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

import "sort"

func LisBinarySearch(nums []int) []int {
	n := len(nums)
	if n == 0 {
		return nil
	}
	var tails, tailIdx []int
	parent := make([]int, n)
	for i := range parent {
		parent[i] = -1
	}
	for i, x := range nums {
		pos := sort.SearchInts(tails, x)
		if pos == len(tails) {
			tails = append(tails, x)
			tailIdx = append(tailIdx, i)
		} else {
			tails[pos] = x
			tailIdx[pos] = i
		}
		if pos > 0 {
			parent[i] = tailIdx[pos-1]
		}
	}
	var seq []int
	for cur := tailIdx[len(tailIdx)-1]; cur != -1; cur = parent[cur] {
		seq = append(seq, nums[cur])
	}
	for l, r := 0, len(seq)-1; l < r; l, r = l+1, r-1 {
		seq[l], seq[r] = seq[r], seq[l]
	}
	return seq
}
```

</details>


## High-Yield Variants & What to Learn Next

Top interview variations include **Russian Doll Envelopes (LC 354)** (sort width ascending, height descending to prevent equal-width chaining, then run $O(n \log n)$ LIS on heights), **Number of LIS (LC 673)** (maintain parallel `count[i]`), and **Minimum Removals to Make Mountain Array (LC 1671)** (left-to-right LIS plus right-to-left LIS).

Next steps:

1. Implement both $O(n^2)$ and $O(n \log n)$ solutions on [Longest Increasing Subsequence](https://algo.codefather.cn/en/problems/300-longest-increasing-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Move to 2D two-sequence DP with [Longest Common Subsequence (LCS)](https://algo.codefather.cn/en/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Sharpen `lower_bound` / `upper_bound` precision in [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#300 Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) (Medium)
- [#354 Russian Doll Envelopes](https://leetcode.com/problems/russian-doll-envelopes/) (Hard)
- [#673 Number of Longest Increasing Subsequence](https://leetcode.com/problems/number-of-longest-increasing-subsequence/) (Medium)
- [#646 Maximum Length of Pair Chain](https://leetcode.com/problems/maximum-length-of-pair-chain/) (Medium)

## Frequently Asked Questions

**Q: Why is the tails array in the O(n log n) LIS algorithm guaranteed to stay strictly sorted?**

By contradiction: if some length-(k+1) sequence ended at tails[k] <= tails[k-1], dropping its final element would yield a valid length-k increasing subsequence ending strictly below tails[k-1], contradicting tails[k-1]'s minimality. Hence tails is strictly increasing.

**Q: If O(n log n) is faster, why should I still know the classic O(n²) DP solution?**

Yes — interviewers love seeing the progression from O(n²) DP to O(n log n), and variants like counting all LIS paths (LC 673) or maximum-sum increasing subsequence extend naturally from O(n²) DP in just a few lines.

**Q: Can you still reconstruct an actual valid LIS in O(n log n) time?**

Yes! Store the original index of each pile top in tailIdx[k] and link each element i to parent[i] = tailIdx[pos - 1] upon placement. Backtracking from tailIdx[len - 1] takes O(n), keeping total time O(n log n).

**Q: How does LIS accelerate Longest Common Subsequence (LCS) from O(mn) to O(n log n)?**

When sequence A contains all distinct elements, map each element of A to its index, replace matching elements in B with those indices, and run O(n log n) LIS on the resulting index list.

**Q: In Russian Doll Envelopes (LC 354), what goes wrong if equal widths are sorted by height ascending instead of descending?**

Sorting [3, 4] before [3, 5] lets LIS on heights [4, 5] pick both even though equal width 3 cannot nest. Reversing height order to [5, 4] forces strict LIS to pick at most one envelope per width.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

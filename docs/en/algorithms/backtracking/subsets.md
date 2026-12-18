# Subsets (Power Set) (子集与去重子集)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Subsets (the Power Set) enumerates every possible selection of 0 through n elements from an input set, producing exactly 2ⁿ subsets in total. Moving the snapshot collection from leaves to the entry of every recursive node transforms the Combinations tree directly into a complete Subsets generator.

Its strength is dual flexibility: backtracking handles duplicate elements cleanly via sorting and horizontal tree-level deduplication (Subsets II), while bitmask iteration over integers 0 to 2ⁿ - 1 gives a concise loop alternative when items are distinct. Because output size grows as 2ⁿ, full enumeration stays practical up to roughly n <= 20.

Real engineering uses include e-commerce facet cache warming, SQL GROUP BY CUBE multi-dimensional rollups, RBAC privilege-escalation audits, and ML feature ablation studies. Remember one core intuition: permutations and fixed combinations harvest leaves, whereas subsets harvest every single node in the backtracking tree.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(n · 2ⁿ)` | `O(n)` | `O(n · 2ⁿ)` |

![Subsets (Power Set) Whiteboard Diagram](../../../../assets/whiteboard/subsets-en.jpg)

## Customizing Toppings to Understand Subsets

Imagine ordering a bowl of spicy hotpot with 3 optional toppings: `[1: Beef, 2: Tofu Roll, 3: Glass Noodles]`. For each topping you make an independent yes/no decision—you can pick nothing at all (the empty set `[]`), any one, any two, or all three. Multiplying 2 choices per item produces $2 \times 2 \times 2 = 2^3 = 8$ combinations.

In mathematics this collection of all $2^n$ selections is the **Power Set**; in coding interviews it is the **Subsets** problem.

## Why Subsets Collects Every Single Tree Node

Instead of looping `k = 0..n` around a fixed-length combination routine, draw the monotonic `startIndex` decision tree for `[1, 2, 3]`. The root `[]` is a valid subset; depth-1 nodes `[1]`, `[2]`, `[3]` are valid subsets; depth-2 nodes `[1,2]`, `[1,3]`, `[2,3]` are valid subsets; and the leaf `[1,2,3]` is a valid subset too.

**Permutations and fixed Combinations harvest leaves only; Subsets harvests a snapshot of `path` upon entering every single node in the tree.**

| Call # | `start` | Snapshot Collected | Loop Candidates | Next Action |
| --- | --- | --- | --- | --- |
| 1 | `0` | `[]` | `0 (1), 1 (2), 2 (3)` | Choose `1`, recurse |
| 2 | `1` | `[1]` | `1 (2), 2 (3)` | Choose `2`, recurse |
| 3 | `2` | `[1, 2]` | `2 (3)` | Choose `3`, recurse |
| 4 | `3` | `[1, 2, 3]` | empty loop | Undo `3`, return |
| 5 | `3` | `[1, 3]` | empty loop | Undo `3, 1`, return to root |
| 6 | `2` | `[2]` | `2 (3)` | Choose `3`, recurse |
| 7 | `3` | `[2, 3]` | empty loop | Undo `3, 2`, return to root |
| 8 | `3` | `[3]` | empty loop | All 8 subsets collected |

Across all $2^n$ subsets, the average subset length is $n / 2$, giving $O(n \cdot 2^n)$ total time to build and copy results, with $O(n)$ auxiliary space for `path` and the recursion stack.

| Metric | Result | Why |
| --- | --- | --- |
| Total Subsets | $2^n$ | Each item toggles in/out: $\sum_{k=0}^{n} \binom{n}{k} = 2^n$ |
| Time Complexity | $O(n \cdot 2^n)$ | $2^n$ nodes, average $O(n)$ path copy |
| Auxiliary Space | $O(n)$ | Shared `path` and stack depth at most $n$ |
| Practical Limit | $n \le 20$ | $2^{10} = 1{,}024$; $2^{20} \approx 1.05 \times 10^6$ |

## Why Same-Level Deduplication Never Drops Valid Duplicates

When the input contains duplicates such as `[1, 2, 2]`, valid answers include `[2, 2]` and `[1, 2, 2]`, yet `[1, 2]` must appear only once. Sorting upfront and guarding the loop with `if (i > start && nums[i] === nums[i - 1]) continue;` distinguishes both cases with surgical precision.

![Subsets II on (1, 2a, 2b) keeping vertical branch (1, 2a, 2b) while pruning horizontal duplicate sibling 2b](../../../../assets/whiteboard/subsets-level-dedup-en.jpg)

Moving vertically down a branch after choosing the first `2` sets `start` to the second `2`, so `i === start` passes cleanly and permits `[1, 2, 2]`. Moving horizontally across siblings at the same depth makes `i > start` true on the second `2`, pruning the duplicate sibling subtree immediately.

## Bitmask Iteration vs. Backtracking

For distinct inputs with no pruning rules, [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) offers an elegant recursion-free alternative. Every integer `mask` from `0` to `(1 << n) - 1` maps its `i`-th bit directly to whether `nums[i]` is included.

![One-to-one mapping between 3-bit binary integers 0..7 and all 8 subsets of (1, 2, 3)](../../../../assets/whiteboard/subsets-bitmask-map-en.jpg)

| Integer `mask` | 3-Bit Binary (LSB = idx 0) | Active Bits | Subset |
| --- | --- | --- | --- |
| `0` | `000` | none | `[]` |
| `1` | `001` | idx 0 | `[1]` |
| `2` | `010` | idx 1 | `[2]` |
| `3` | `011` | idx 0, 1 | `[1, 2]` |
| `4` | `100` | idx 2 | `[3]` |
| `5` | `101` | idx 0, 2 | `[1, 3]` |
| `6` | `110` | idx 1, 2 | `[2, 3]` |
| `7` | `111` | idx 0, 1, 2 | `[1, 2, 3]` |

Bitmask iteration avoids call-stack overhead and shines on small unconstrained sets ($n \le 20$). As soon as duplicates, sum bounds, or order constraints enter the picture, backtracking wins decisively because it prunes entire invalid subtrees early instead of checking all $2^n$ masks.

## Where Subsets Power Real-World Engineering

In data warehousing, SQL `GROUP BY CUBE(region, category, channel)` computes all $2^3 = 8$ subsets of grouping dimensions in one analytical plan. In e-commerce and content platforms, cache warmers precompute Redis entries for the $2^k$ subsets of top filter tags so arbitrary multi-tag clicks resolve in milliseconds. In security engineering, RBAC auditors inspect small permission subsets to detect toxic privilege combinations that escalate access only when held together. In machine learning, feature ablation studies evaluate subsets of candidate feature groups to measure marginal lift cleanly.

## Subsets vs. Combinations and 0-1 Knapsack

Compare the core trio: [Permutations](https://algo.codefather.cn/en/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) restarts from `0` with `used[]`, [Combinations](https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) advances `startIndex` and collects leaves only, and **Subsets** advances `startIndex` while collecting every node. Also watch out for disguises like [Partition Equal Subset Sum](https://algo.codefather.cn/en/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning): when `n` reaches 200 and only a yes/no reachability answer is needed, switch immediately to [0-1 Knapsack](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Basic Subsets, Then Deduplicated Subsets and Bitmask Enumeration

### 1. Standard Every-Node Backtracking Template (LC 78)

Notice `res.push(path.slice())` runs right at function entry—no separate base-case `if` is even required. Click **Run** in the JavaScript tab to verify the output.

#### 💻 Standard Backtracking Subsets (LC 78)

<details open>
<summary><b>Python</b></summary>

```python
def subsets(nums: list[int]) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int) -> None:
        # 每个递归节点本身就是一个合法子集
        res.append(path.copy())
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function subsets(nums) {
  const res = [];
  const path = [];

  function backtrack(start) {
    // 关键：走进决策树每一个节点立刻收集快照，覆盖长度 0..n
    res.push(path.slice());
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}

const r1 = subsets([1, 2, 3]);
const r2 = subsets([]);

console.log("[1,2,3] 子集总数:", r1.length);
console.log("全部子集:", JSON.stringify(r1));
console.log("空集输入:", JSON.stringify(r2));

const ok =
  r1.length === 8 &&
  JSON.stringify(r1[0]) === "[]" &&
  r1.some((s) => JSON.stringify(s) === "[1,2,3]") &&
  JSON.stringify(r2) === "[[]]";
console.log(ok ? "✅ 标准子集回溯自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function subsets(nums: number[]): number[][] {
  const res: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number): void {
    res.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SubsetsBasic {
    public static List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(nums, 0, path, res);
        return res;
    }

    private static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
        res.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            backtrack(nums, i + 1, path, res);
            path.remove(path.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class SubsetsBasic {
public:
    std::vector<std::vector<int>> subsets(const std::vector<int>& nums) {
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        backtrack(nums, 0, path, res);
        return res;
    }

private:
    void backtrack(const std::vector<int>& nums, size_t start,
                   std::vector<int>& path, std::vector<std::vector<int>>& res) {
        res.push_back(path);
        for (size_t i = start; i < nums.size(); ++i) {
            path.push_back(nums[i]);
            backtrack(nums, i + 1, path, res);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func Subsets(nums []int) [][]int {
	var res [][]int
	path := make([]int, 0, len(nums))

	var backtrack func(start int)
	backtrack = func(start int) {
		snap := make([]int, len(path))
		copy(snap, path)
		res = append(res, snap)
		for i := start; i < len(nums); i++ {
			path = append(path, nums[i])
			backtrack(i + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return res
}
```

</details>


### 2. Deduplicated Subsets II (LC 90) Plus Bitmask Comparison

This lab pairs sorted horizontal deduplication for duplicate inputs alongside a clean bitmask power-set generator for distinct inputs so you can compare both approaches side by side.

#### 💻 Subsets II Level Dedup (LC 90) & Bitmask Enumeration

<details open>
<summary><b>Python</b></summary>

```python
def subsets_with_dup(nums: list[int]) -> list[list[int]]:
    sorted_nums = sorted(nums)
    res: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int) -> None:
        res.append(path.copy())
        for i in range(start, len(sorted_nums)):
            if i > start and sorted_nums[i] == sorted_nums[i - 1]:
                continue
            path.append(sorted_nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return res

def subsets_bitmask(nums: list[int]) -> list[list[int]]:
    n = len(nums)
    return [
        [nums[i] for i in range(n) if (mask >> i) & 1]
        for mask in range(1 << n)
    ]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. 含重复元素的树层去重回溯版（LC 90）
function subsetsWithDup(nums) {
  const sorted = nums.slice().sort((a, b) => a - b);
  const res = [];
  const path = [];

  function backtrack(start) {
    res.push(path.slice());
    for (let i = start; i < sorted.length; i++) {
      // 同树层遇到已搜索过的相等兄弟直接跳过，树枝纵向合法重复不受影响
      if (i > start && sorted[i] === sorted[i - 1]) continue;
      path.push(sorted[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}

// 2. 无重复小集合的二进制位掩码迭代版
function subsetsBitmask(nums) {
  const n = nums.length;
  const total = 1 << n;
  const res = [];
  for (let mask = 0; mask < total; mask++) {
    const cur = [];
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) cur.push(nums[i]);
    }
    res.push(cur);
  }
  return res;
}

const rDup = subsetsWithDup([1, 2, 2]);
const rMask = subsetsBitmask([1, 2, 3]);

console.log("[1,2,2] 去重子集:", JSON.stringify(rDup));
console.log("[1,2,3] 位掩码枚举:", JSON.stringify(rMask));

const ok =
  JSON.stringify(rDup) === "[[],[1],[1,2],[1,2,2],[2],[2,2]]" &&
  rMask.length === 8 &&
  JSON.stringify(rMask[5]) === "[1,3]";
console.log(ok ? "✅ 去重子集与位掩码枚举自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function subsetsWithDup(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const res: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number): void {
    res.push([...path]);
    for (let i = start; i < sorted.length; i++) {
      if (i > start && sorted[i] === sorted[i - 1]) continue;
      path.push(sorted[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}

export function subsetsBitmask(nums: number[]): number[][] {
  const n = nums.length;
  const res: number[][] = [];
  for (let mask = 0; mask < (1 << n); mask++) {
    const cur: number[] = [];
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) cur.push(nums[i]);
    }
    res.push(cur);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SubsetsWithDupAndBitmask {
    public static List<List<Integer>> subsetsWithDup(int[] nums) {
        int[] sorted = nums.clone();
        Arrays.sort(sorted);
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(sorted, 0, path, res);
        return res;
    }

    private static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
        res.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            if (i > start && nums[i] == nums[i - 1]) continue;
            path.add(nums[i]);
            backtrack(nums, i + 1, path, res);
            path.remove(path.size() - 1);
        }
    }

    public static List<List<Integer>> subsetsBitmask(int[] nums) {
        int n = nums.length;
        List<List<Integer>> res = new ArrayList<>(1 << n);
        for (int mask = 0; mask < (1 << n); mask++) {
            List<Integer> cur = new ArrayList<>();
            for (int i = 0; i < n; i++) {
                if (((mask >> i) & 1) != 0) cur.add(nums[i]);
            }
            res.add(cur);
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

class SubsetsAdvanced {
public:
    std::vector<std::vector<int>> subsetsWithDup(std::vector<int> nums) {
        std::sort(nums.begin(), nums.end());
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        backtrack(nums, 0, path, res);
        return res;
    }

    std::vector<std::vector<int>> subsetsBitmask(const std::vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        std::vector<std::vector<int>> res;
        res.reserve(1 << n);
        for (int mask = 0; mask < (1 << n); ++mask) {
            std::vector<int> cur;
            for (int i = 0; i < n; ++i) {
                if ((mask >> i) & 1) cur.push_back(nums[i]);
            }
            res.push_back(std::move(cur));
        }
        return res;
    }

private:
    void backtrack(const std::vector<int>& nums, size_t start,
                   std::vector<int>& path, std::vector<std::vector<int>>& res) {
        res.push_back(path);
        for (size_t i = start; i < nums.size(); ++i) {
            if (i > start && nums[i] == nums[i - 1]) continue;
            path.push_back(nums[i]);
            backtrack(nums, i + 1, path, res);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

import "sort"

func SubsetsWithDup(nums []int) [][]int {
	sorted := make([]int, len(nums))
	copy(sorted, nums)
	sort.Ints(sorted)

	var res [][]int
	path := make([]int, 0, len(sorted))

	var backtrack func(start int)
	backtrack = func(start int) {
		snap := make([]int, len(path))
		copy(snap, path)
		res = append(res, snap)
		for i := start; i < len(sorted); i++ {
			if i > start && sorted[i] == sorted[i-1] {
				continue
			}
			path = append(path, sorted[i])
			backtrack(i + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return res
}

func SubsetsBitmask(nums []int) [][]int {
	n := len(nums)
	res := make([][]int, 0, 1<<n)
	for mask := 0; mask < (1 << n); mask++ {
		var cur []int
		for i := 0; i < n; i++ {
			if (mask>>i)&1 == 1 {
				cur = append(cur, nums[i])
			}
		}
		res = append(res, cur)
	}
	return res
}
```

</details>


## Notable Variants and Next Steps

When inputs cannot be reordered—such as Non-decreasing Subsequences (LC 491)—replace sorting with a fresh per-level hash set `levelUsed` inside each recursive frame to deduplicate siblings horizontally. In [Bitmask DP](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), iterating only the submasks of a bitmask via `for (let sub = mask; sub > 0; sub = (sub - 1) & mask)` enumerates all mask/submask pairs in $O(3^n)$ total time.

1. Bridge selection trees into string cutting with [Palindrome Partitioning](https://algo.codefather.cn/en/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Sharpen mask tricks in [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice [Subsets](https://algo.codefather.cn/en/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and contrast it with DP on [Partition Equal Subset Sum](https://algo.codefather.cn/en/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#78 Subsets](https://leetcode.com/problems/subsets/) (Medium)
- [#90 Subsets II](https://leetcode.com/problems/subsets-ii/) (Medium)
- [#491 Non-decreasing Subsequences](https://leetcode.com/problems/non-decreasing-subsequences/) (Medium)
- [#416 Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) (Medium)
- [#784 Letter Case Permutation](https://leetcode.com/problems/letter-case-permutation/) (Medium)

## Frequently Asked Questions

**Q: What is the difference between the binary 'pick/skip' tree and the multi-way startIndex tree for Subsets?**

Both produce the exact same 2ⁿ subsets in O(n · 2ⁿ) time. Pick/skip collects at leaves and mirrors the binary choice definition directly, whereas the startIndex tree collects at every node and unifies seamlessly with Combinations, Subsets II deduplication, and string partitioning.

**Q: Why does a set of size n always have 2ⁿ subsets, and does the empty set count?**

Yes, the empty set counts as selecting zero elements. Each of the n items independently has 2 states (included or excluded), yielding 2ⁿ total subsets, which also equals the sum of binomial coefficients C(n, 0) + ... + C(n, n).

**Q: Why can't you just deduplicate the input array with a Set before running basic Subsets on LC 90?**

Deduplicating [1, 2, 2] into [1, 2] would erase valid subsets containing multiple 2s such as [2, 2] and [1, 2, 2]. You must preserve repeated values and prune only duplicate horizontal siblings after sorting.

**Q: Is bitmask subset enumeration asymptotically faster than backtracking?**

Asymptotically both are O(n · 2ⁿ) since constructing all subsets takes that much work. Bitmask iteration simply has a smaller constant factor on unconstrained distinct sets because it avoids recursion overhead.

**Q: When n = 30 makes 2³⁰ subset enumeration too slow, what classic technique rescues it?**

Use Meet in the Middle: split the 30 items into two halves of 15, enumerate all 2¹⁵ ≈ 32,768 subset sums for each half separately, then sort and pair them with Two Pointers or Binary Search in milliseconds.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

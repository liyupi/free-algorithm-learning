# Combinations & Combination Sum (组合与组合总和)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Combinations and Combination Sum form a core backtracking family for choosing elements from a candidate pool when selection order does not matter. Advancing a monotonic startIndex pointer prevents generating order-swapped duplicates, while remaining-count upper bounds and sorted target cutoffs prune dead branches aggressively.

Its strength is unifying fixed-k selection, reusable target sums, and deduplicated target sums under one clean template; its limitation is exponential C(n, k) output growth on large inputs when full concrete combinations are requested.

Production use cases include e-commerce coupon stacking, automated invoice reconciliation, cloud resource quota packing, and pairwise test-matrix generation. Remember one anchor rule first: enforcing strictly non-decreasing indices guarantees every unordered combination appears along exactly one canonical branch.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(C(n,k) · k)` | `O(k)` | `O(C(n,k) · k)` |

![Combinations & Combination Sum Whiteboard Diagram](../../../../assets/whiteboard/combinations-en.jpg)

## Picking Hackathon Teammates to Grasp Combinations

Suppose Yupi is choosing 2 teammates from 4 applicants numbered `1, 2, 3, 4`. Picking `1` then `2` forms the exact same team as picking `2` then `1`: **order does not matter**. There are $C(4, 2) = 6$ valid teams: `[1,2], [1,3], [1,4], [2,3], [2,4], [3,4]`.

If you reused a permutation loop starting from `1` at every depth, you would output both `[1, 2]` and `[2, 1]`. The fix is wonderfully clean: enforce strictly increasing order by passing a monotonic `startIndex`. Once you choose `i`, the next recursive level may only inspect indices starting at `i + 1` (or `i` when reuse is allowed), giving every unordered set a single canonical path.

## Cutting Dead Branches With Remaining-Count Upper Bounds

Even with `startIndex`, naive loops still walk into guaranteed dead ends. Suppose we want $C(4, 3)$ and `path` is currently empty, so we still need `3` items. Starting at `i = 3` leaves only `[3, 4]`—2 items total—making it mathematically impossible to reach length 3.

![How remaining required count need bounds the maximum valid start index i <= n - need + 1](../../../../assets/whiteboard/combinations-upper-bound-en.jpg)

Let `need = k - path.length`. Because all remaining elements must come from `[i, n]`, we require `n - i + 1 >= need`, yielding the classic **upper-bound pruning formula**:

$$i \le n - (k - \text{path.length}) + 1$$

| Step | `startIndex` | `path` | `need` | Pruned Upper Bound | Action & Collected Results |
| --- | --- | --- | --- | --- | --- |
| 1 | `1` | `[]` | `2` | `3` | Try `i = 1, 2, 3` only; `i = 4` pruned immediately |
| 2 | `2` | `[1]` | `1` | `4` | Pick `2, 3, 4` → `[1,2], [1,3], [1,4]` |
| 3 | `3` | `[2]` | `1` | `4` | Pick `3, 4` → `[2,3], [2,4]` |
| 4 | `4` | `[3]` | `1` | `4` | Pick `4` → `[3,4]`, done |

On larger inputs such as $C(20, 10)$, that single bound trims over half of all recursive calls without changing a single output.

## Combination Sum Variants, Sorting Cutoffs, and Level Dedup

Interviewers quickly escalate from fixed-$k$ combinations (LC 77) to the **Combination Sum** family controlled by two clean switches:

![Sorted Combination Sum II skipping horizontal duplicates and breaking the entire tail once candidates(i) > remain](../../../../assets/whiteboard/combinations-sum-prune-en.jpg)

1. **Reusable elements (LC 39)**: Pass `i` (not `i + 1`) into the next recursive call so the current value can be picked again while still refusing earlier indices `0..i-1`.
2. **Duplicate inputs, single use (LC 40)**: Sort `candidates` upfront, pass `i + 1`, and skip horizontal duplicates via `if (i > start && candidates[i] === candidates[i - 1]) continue`. Notice no `used` array is needed—`i > start` detects a same-level duplicate sibling directly, whereas going deeper resets `i === start` so legitimate duplicate numbers remain selectable along a branch.

Sorting unlocks one more huge speed boost: as soon as `candidates[i] > remain`, every element to its right is even larger, so `break` exits the entire loop immediately.

| Variant | Next `startIndex` | Key Pruning Rule | Complexity |
| --- | --- | --- | --- |
| Fixed $C(n, k)$ | `i + 1` | `i <= n - (k - path.length) + 1` | $O(C(n, k) \cdot k)$ |
| Combination Sum I (reuse) | `i` | Sort + `if (cand[i] > remain) break` | Output-sensitive $O(S)$ |
| Combination Sum II (dedup) | `i + 1` | Sort + `> remain` `break` + `i > start` dedup | $O(2^n \cdot n)$ worst-case |

## Where Combinations Power Real-World Engineering

E-commerce **coupon & bundle optimizers** search small sets of eligible discounts with target-threshold pruning to find the lowest checkout price above a promo minimum. Enterprise **invoice reconciliation** engines run sorted Combination Sum with pruning to identify which subset of open invoices matches a single lump-sum wire payment. Cloud **quota packers** combine standard instance sizes to hit exact CPU/RAM allocations at minimal cost. Finally, QA frameworks apply $k$-way **combinatorial (pairwise) testing** to cover parameter interaction bugs without exploding into a full Cartesian product.

## Combinations vs. Permutations and Knapsack DP

If `[1, 2]` and `[2, 1]` represent the same answer, use `startIndex` instead of [Permutations](https://algo.codefather.cn/en/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Equally important: know when to switch from Combination Sum backtracking to [0-1 Knapsack](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [Unbounded Knapsack](https://algo.codefather.cn/en/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). When you must enumerate every concrete combination list, backtracking is required; when you only need the **count of ways** or **minimum number of items**, Dynamic Programming collapses overlapping subproblems into polynomial time.

## Build Pruned Combinations, Then Combination Sum II

### 1. Fixed-$k$ Combinations With Remaining-Count Pruning (LC 77)

Run the JavaScript tab below to compare visited node counts with and without the upper-bound formula on $C(6, 3)$.

#### 💻 Pruned Fixed-k Combinations (LC 77)

<details open>
<summary><b>Python</b></summary>

```python
def combine(n: int, k: int) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int) -> None:
        if len(path) == k:
            res.append(path.copy())
            return
        # 剩余所需个数决定最大合法起点
        upper = n - (k - len(path)) + 1
        for i in range(start, upper + 1):
            path.append(i)
            backtrack(i + 1)
            path.pop()

    backtrack(1)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function combine(n, k, enablePrune = true) {
  const res = [];
  const path = [];
  let visitedNodes = 0;

  function backtrack(start) {
    visitedNodes++;
    if (path.length === k) {
      res.push(path.slice());
      return;
    }
    // 还差 need = k - path.length 个，起点最晚只能到 n - need + 1
    const upper = enablePrune ? n - (k - path.length) + 1 : n;
    for (let i = start; i <= upper; i++) {
      path.push(i);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(1);
  return { res, visitedNodes };
}

const rSmall = combine(4, 2, true);
const rNoPrune = combine(6, 3, false);
const rPruned = combine(6, 3, true);

console.log("C(4, 2) 全部组合:", JSON.stringify(rSmall.res));
console.log("C(6, 3) 节点访问对比 -> 未剪枝:", rNoPrune.visitedNodes, "次 vs 剪枝后:", rPruned.visitedNodes, "次");

const ok =
  rSmall.res.length === 6 &&
  rPruned.res.length === 20 &&
  JSON.stringify(rNoPrune.res) === JSON.stringify(rPruned.res) &&
  rPruned.visitedNodes < rNoPrune.visitedNodes;
console.log(ok ? "✅ 上界剪枝组合枚举自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function combine(n: number, k: number): number[][] {
  const res: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number): void {
    if (path.length === k) {
      res.push([...path]);
      return;
    }
    const upper = n - (k - path.length) + 1;
    for (let i = start; i <= upper; i++) {
      path.push(i);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(1);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class CombinationsPruned {
    public static List<List<Integer>> combine(int n, int k) {
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(1, n, k, path, res);
        return res;
    }

    private static void backtrack(int start, int n, int k, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == k) {
            res.add(new ArrayList<>(path));
            return;
        }
        int upper = n - (k - path.size()) + 1;
        for (int i = start; i <= upper; i++) {
            path.add(i);
            backtrack(i + 1, n, k, path, res);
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

class CombinationsPruned {
public:
    std::vector<std::vector<int>> combine(int n, int k) {
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        backtrack(1, n, k, path, res);
        return res;
    }

private:
    void backtrack(int start, int n, int k, std::vector<int>& path,
                   std::vector<std::vector<int>>& res) {
        if (static_cast<int>(path.size()) == k) {
            res.push_back(path);
            return;
        }
        int upper = n - (k - static_cast<int>(path.size())) + 1;
        for (int i = start; i <= upper; ++i) {
            path.push_back(i);
            backtrack(i + 1, n, k, path, res);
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

func Combine(n, k int) [][]int {
	var res [][]int
	path := make([]int, 0, k)

	var backtrack func(start int)
	backtrack = func(start int) {
		if len(path) == k {
			snap := make([]int, k)
			copy(snap, path)
			res = append(res, snap)
			return
		}
		upper := n - (k - len(path)) + 1
		for i := start; i <= upper; i++ {
			path = append(path, i)
			backtrack(i + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(1)
	return res
}
```

</details>


### 2. Sorted Target Cutoff + Same-Level Dedup (LC 40)

This implementation unites sorting, immediate `break` pruning when `candidates[i] > remain`, and `i > start` horizontal deduplication in one tight template.

#### 💻 Combination Sum II With Sorting & Dedup (LC 40)

<details open>
<summary><b>Python</b></summary>

```python
def combination_sum2(candidates: list[int], target: int) -> list[list[int]]:
    sorted_nums = sorted(candidates)
    res: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int, remain: int) -> None:
        if remain == 0:
            res.append(path.copy())
            return
        for i in range(start, len(sorted_nums)):
            if sorted_nums[i] > remain:
                break
            if i > start and sorted_nums[i] == sorted_nums[i - 1]:
                continue
            path.append(sorted_nums[i])
            backtrack(i + 1, remain - sorted_nums[i])
            path.pop()

    backtrack(0, target)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function combinationSum2(candidates, target) {
  const sorted = candidates.slice().sort((a, b) => a - b);
  const res = [];
  const path = [];

  function backtrack(start, remain) {
    if (remain === 0) {
      res.push(path.slice());
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      // 排序后只要当前数大于剩余目标，后续全部更大，直接截断整层
      if (sorted[i] > remain) break;
      // 同层遇到相同数值直接跳过，避免重复组合
      if (i > start && sorted[i] === sorted[i - 1]) continue;

      path.push(sorted[i]);
      backtrack(i + 1, remain - sorted[i]);
      path.pop();
    }
  }

  backtrack(0, target);
  return res;
}

const r1 = combinationSum2([10, 1, 2, 7, 6, 1, 5], 8);
const r2 = combinationSum2([2, 5, 2, 1, 2], 5);

console.log("目标 8 的去重组合:", JSON.stringify(r1));
console.log("目标 5 的去重组合:", JSON.stringify(r2));

const ok =
  JSON.stringify(r1) === "[[1,1,6],[1,2,5],[1,7],[2,6]]" &&
  JSON.stringify(r2) === "[[1,2,2],[5]]";
console.log(ok ? "✅ 组合总和 II 剪枝与去重自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function combinationSum2(candidates: number[], target: number): number[][] {
  const sorted = [...candidates].sort((a, b) => a - b);
  const res: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number, remain: number): void {
    if (remain === 0) {
      res.push([...path]);
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      if (sorted[i] > remain) break;
      if (i > start && sorted[i] === sorted[i - 1]) continue;
      path.push(sorted[i]);
      backtrack(i + 1, remain - sorted[i]);
      path.pop();
    }
  }

  backtrack(0, target);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class CombinationSumDedup {
    public static List<List<Integer>> combinationSum2(int[] candidates, int target) {
        int[] sorted = candidates.clone();
        Arrays.sort(sorted);
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(sorted, 0, target, path, res);
        return res;
    }

    private static void backtrack(int[] nums, int start, int remain, List<Integer> path, List<List<Integer>> res) {
        if (remain == 0) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < nums.length; i++) {
            if (nums[i] > remain) break;
            if (i > start && nums[i] == nums[i - 1]) continue;
            path.add(nums[i]);
            backtrack(nums, i + 1, remain - nums[i], path, res);
            path.remove(path.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

class CombinationSumDedup {
public:
    std::vector<std::vector<int>> combinationSum2(std::vector<int> candidates, int target) {
        std::sort(candidates.begin(), candidates.end());
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        backtrack(candidates, 0, target, path, res);
        return res;
    }

private:
    void backtrack(const std::vector<int>& nums, size_t start, int remain,
                   std::vector<int>& path, std::vector<std::vector<int>>& res) {
        if (remain == 0) {
            res.push_back(path);
            return;
        }
        for (size_t i = start; i < nums.size(); ++i) {
            if (nums[i] > remain) break;
            if (i > start && nums[i] == nums[i - 1]) continue;
            path.push_back(nums[i]);
            backtrack(nums, i + 1, remain - nums[i], path, res);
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

func CombinationSum2(candidates []int, target int) [][]int {
	sorted := make([]int, len(candidates))
	copy(sorted, candidates)
	sort.Ints(sorted)

	var res [][]int
	path := make([]int, 0)

	var backtrack func(start, remain int)
	backtrack = func(start, remain int) {
		if remain == 0 {
			snap := make([]int, len(path))
			copy(snap, path)
			res = append(res, snap)
			return
		}
		for i := start; i < len(sorted); i++ {
			if sorted[i] > remain {
				break
			}
			if i > start && sorted[i] == sorted[i-1] {
				continue
			}
			path = append(path, sorted[i])
			backtrack(i+1, remain-sorted[i])
			path = path[:len(path)-1]
		}
	}

	backtrack(0, target)
	return res
}
```

</details>


## Classic Variants and Next Steps

From here, [Letter Combinations of a Phone Number](https://algo.codefather.cn/en/problems/17-letter-combinations-of-a-phone-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) maps each depth to a distinct character pool, [Generate Parentheses](https://algo.codefather.cn/en/problems/22-generate-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) prunes invalid prefixes using left/right bracket invariants, and Combination Sum III (LC 216) fuses both length and sum bounds together.

1. Continue straight to [Subsets](https://algo.codefather.cn/en/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—the same `startIndex` tree collecting every node instead of leaves only.
2. Apply cut-position modeling in [Palindrome Partitioning](https://algo.codefather.cn/en/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice [Combination Sum](https://algo.codefather.cn/en/problems/39-combination-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Letter Combinations of a Phone Number](https://algo.codefather.cn/en/problems/17-letter-combinations-of-a-phone-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#77 Combinations](https://leetcode.com/problems/combinations/) (Medium)
- [#39 Combination Sum](https://leetcode.com/problems/combination-sum/) (Medium)
- [#40 Combination Sum II](https://leetcode.com/problems/combination-sum-ii/) (Medium)
- [#216 Combination Sum III](https://leetcode.com/problems/combination-sum-iii/) (Medium)
- [#17 Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) (Medium)

## Frequently Asked Questions

**Q: How can I quickly re-derive the combination pruning bound i <= n - (k - path.length) + 1 without memorizing it?**

Derive it in two seconds: you still need (k - path.length) elements, and slots [i..n] provide (n - i + 1) candidates. Requiring n - i + 1 >= k - path.length rearranges immediately to i <= n - (k - path.length) + 1.

**Q: Why does Combination Sum II deduplication work with i > start alone, without a used array?**

Because combinations strictly advance start to i + 1 on recursion. Inside any call, i === start continues vertically down the branch, while i > start guarantees candidates[i - 1] was just explored and undone at this exact horizontal level.

**Q: Does sorting + break pruning still work if candidates contains zero or negative numbers?**

No. Reusable zeros cause infinite loops, and negative numbers break monotonicity because adding a later negative could bring an exceeded sum back down to target. Standard sorted break pruning requires strictly positive candidates.

**Q: How do I decide immediately between Backtracking and Dynamic Programming on target-sum problems?**

Check the return type: if you must list every concrete combination, use backtracking; if you only need feasibility (boolean), total count, or minimum items, choose Knapsack DP to avoid exponential recomputation.

**Q: How is the time complexity of generating all C(n, k) combinations analyzed?**

There are C(n, k) valid leaves and each requires an O(k) snapshot copy, costing O(C(n, k) · k). With upper-bound pruning, every visited branch reaches at least one leaf, bounding total time cleanly at O(C(n, k) · k).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

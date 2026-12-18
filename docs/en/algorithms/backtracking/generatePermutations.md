# Permutations (全排列)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Permutations enumerates every possible ordering of a given set of elements—all n! arrangements—by walking a backtracking decision tree with three repeating steps: choose an unused item, recurse deeper, and undo the choice on return.

Its strength is exhaustive, structured exploration that scales cleanly to duplicate elements via sorting and same-level pruning; its fundamental constraint is factorial n! growth, keeping exact enumeration practical for small sets (typically n <= 11).

In engineering, permutation search powers top-K feed re-ranking, concurrency race-order fuzzing, tiny warehouse picking routes, and credential rule auditing. For beginners, one intuition anchors all of backtracking: you are walking a decision tree with DFS, and leaving a branch must restore state to the exact snapshot it had on entry.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(n · n!)` | `O(n)` | `O(n · n!)` |

![Permutations Whiteboard Diagram](../../../../assets/whiteboard/generatePermutations-en.jpg)

## Ordering Homepage Modules to Understand Permutations

Imagine Yupi is redesigning the top navigation bar with 3 core tabs—Problems, Roadmaps, and Resume—and wants to inspect every possible left-to-right ordering. You have 3 choices for slot 1, 2 remaining choices for slot 2, and 1 final choice for slot 3, giving $3 \times 2 \times 1 = 6$ distinct arrangements.

Enumerating every ordering that uses all $n$ elements where **order matters** is **Permutations**, the gateway problem to all backtracking algorithms. Hard-coding nested loops breaks as soon as input length $n$ varies; recursion expands an arbitrary number of nested choices cleanly.

## Anatomy of the Decision Tree and Undoing State

Picture a decision tree for `nums = [1, 2, 3]`. We keep two lightweight state structures: `path` (the partial arrangement built so far) and `used` (a boolean array marking which indices are already taken so we never pick the same slot twice).

![Symmetric push/pop mutation of path and used() with snapshot copying at leaf nodes](../../../../assets/whiteboard/generatePermutations-tree-undo-en.jpg)

At the root, we branch across indices `0, 1, 2`. Picking `1` appends it to `path` and flips `used[0] = true`. At depth 1, the loop scans from `0` again, skips `1` because `used[0]` is true, picks `2`, and at depth 2 picks `3`. Once `path.length === nums.length`, we hit a leaf and save a snapshot copy `[1, 2, 3]`.

The decisive step happens on return: before trying the next sibling branch, we pop `3` from `path` and reset `used[2] = false`, then pop `2` and reset `used[1] = false`. Only by restoring state cleanly can the sibling branch pick `3` at depth 1 and still find `2` available at depth 2 to form `[1, 3, 2]`.

**Backtracking is simply DFS over an implicit decision tree following one discipline: choose, explore, and restore state verbatim when leaving a branch.**

| Step | Depth | Action | `path` | `used` | Outcome |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 → 1 | Pick `1` (idx 0) | `[1]` | `[T, F, F]` | Recurse |
| 2 | 1 → 2 | Skip `1`, pick `2` (idx 1) | `[1, 2]` | `[T, T, F]` | Recurse |
| 3 | 2 → 3 | Skip `1, 2`, pick `3` (idx 2) | `[1, 2, 3]` | `[T, T, T]` | Leaf: copy `[1, 2, 3]` |
| 4 | 3 → 2 | Undo `3`, depth-2 loop ends | `[1, 2]` | `[T, T, F]` | Return to depth 1 |
| 5 | 2 → 1 | Undo `2`, loop picks `3` | `[1, 3]` | `[T, F, T]` | Explore sibling branch |
| 6 | 1 → 3 | Skip `1`, pick `2` (idx 1) | `[1, 3, 2]` | `[T, T, T]` | Leaf: copy `[1, 3, 2]` |

Notice Step 3 saves a **copy** (`path.slice()` / `[...path]`). Pushing the live reference `path` directly is the classic beginner bug: once backtracking finishes, `path` unwinds back to empty, turning every stored result into `[]`.

## Why Complexity Hits Factorial Scale

A permutation tree has $n!$ leaves, and copying each length-$n$ arrangement into the answer takes $O(n)$, totaling $O(n \cdot n!)$ time. Internal nodes sum to $\sum_{k=1}^{n} \frac{n!}{(n - k)!} < e \cdot n!$, dominated by leaf copying. Excluding the output list, auxiliary space is just $O(n)$ for `path`, `used`, and the call stack.

| Metric | Result | Reason |
| --- | --- | --- |
| Total Permutations | $n!$ | Level $k$ branches across $n - k + 1$ remaining choices |
| Time Complexity | $O(n \cdot n!)$ | $n!$ leaves, each requiring an $O(n)$ copy |
| Auxiliary Space | $O(n)$ | Active `path`, `used` flags, and depth-$n$ recursion stack |
| Practical Limit | $n \le 10$–$11$ | $10! \approx 3.6 \times 10^6$; $12! \approx 4.79 \times 10^8$ |

Whenever an engineering problem asks for permutations on $n > 12$, exhaustive search will blow up—switch to branch-and-bound pruning, [Bitmask DP](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), or heuristics.

## Where Permutations Power Real-World Engineering

When upstream filters shrink candidate pools to single digits, exact permutation search shines because it guarantees global optimality.

In recommendation and ad **re-ranking**, once ranking models shortlist the top 5–6 feed cards, a re-ranker scores all $5! = 120$ orderings to balance relevance with visual and topic diversity. In distributed systems testing, **race-order fuzzing** replays 4–5 concurrent webhook or callback events across all arrival permutations to catch subtle state-machine bugs. In micro-routing for warehouse pickers or delivery riders with 5–7 stops, pruned permutation search finds exact shortest tours in microseconds before transitioning to [Bitmask DP](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for larger stops. Security teams also combine small sets of personal tokens in permutation rulesets to audit weak composite passwords offline.

## Same-Level Deduplication for Duplicate Elements

What if the input contains duplicates like `[1, 1, 2]`? Generating all permutations and deduplicating with a hash set wastes massive work. Instead, sort the array so equal values sit side by side, then add one pruning rule: `if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue;`.

![Same-level pruning (!used(i-1)) on (1a, 1b, 2) cutting duplicate sibling subtrees at the top level](../../../../assets/whiteboard/generatePermutations-level-dedup-en.jpg)

Why `!used[i - 1]`? Trace `[1a, 1b, 2]`. Along a single vertical branch, `1a` is currently active (`used[0] === true`), so picking `1b` at the next level to build `[1a, 1b, 2]` is completely valid. Once the entire `1a` subtree finishes and backtracks, `used[0]` resets to `false`. Now, at the **same horizontal tree level**, the loop reaches `1b`. Every valid permutation starting with `1b` was already produced by `1a`, so `!used[i - 1]` cuts off the duplicate sibling subtree immediately at the top rather than pruning late at the leaves.

## Permutations vs. Combinations, Subsets, and DFS

Permutations care about order (`[1, 2] != [2, 1]`), so each level restarts its loop from `0` and guards slots with `used`. [Combinations](https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) ignore order and advance a monotonic `startIndex`; [Subsets](https://algo.codefather.cn/en/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) collect every node in that tree rather than leaves only. Compared to standard graph [DFS](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) where visited nodes stay permanently marked, backtracking explicitly unmarks state on exit so sibling branches can reuse choices—see our [DFS vs. Backtracking Guide](https://algo.codefather.cn/en/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Basic Permutations, Then Add Same-Level Deduplication

Let's implement the clean `used`-array template first, then upgrade it to handle duplicate elements with sorting and early tree-level pruning.

### 1. Standard Permutations Template (LC 46)

Focus on the symmetric choose/undo pair and snapshot copying at leaves. Switch across 6 languages below, or click **Run** on JavaScript to execute the self-checked tests.

#### 💻 Standard Permutations Backtracking (LC 46)

<details open>
<summary><b>Python</b></summary>

```python
def permute(nums: list[int]) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []
    used = [False] * len(nums)

    def backtrack() -> None:
        if len(path) == len(nums):
            res.append(path.copy())
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function permute(nums) {
  const res = [];
  const path = [];
  const used = new Array(nums.length).fill(false);

  function backtrack() {
    if (path.length === nums.length) {
      // 必须浅拷贝副本，防止后续 pop 清空已存结果
      res.push(path.slice());
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      // 1. 做选择
      used[i] = true;
      path.push(nums[i]);
      // 2. 递归深入
      backtrack();
      // 3. 撤销选择，恢复现场
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return res;
}

const r1 = permute([1, 2, 3]);
const r2 = permute([7]);
const r3 = permute([]);

console.log("[1,2,3] 全排列数量:", r1.length);
console.log("具体方案:", JSON.stringify(r1));
console.log("边界单元素:", JSON.stringify(r2), "空数组:", JSON.stringify(r3));

const ok =
  r1.length === 6 &&
  JSON.stringify(r1[0]) === "[1,2,3]" &&
  JSON.stringify(r1[5]) === "[3,2,1]" &&
  JSON.stringify(r2) === "[[7]]" &&
  JSON.stringify(r3) === "[[]]";
console.log(ok ? "✅ 标准全排列回溯自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function permute(nums: number[]): number[][] {
  const res: number[][] = [];
  const path: number[] = [];
  const used: boolean[] = new Array(nums.length).fill(false);

  function backtrack(): void {
    if (path.length === nums.length) {
      res.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PermutationsBasic {
    public static List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        boolean[] used = new boolean[nums.length];
        backtrack(nums, used, path, res);
        return res;
    }

    private static void backtrack(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == nums.length) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, used, path, res);
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class PermutationsBasic {
public:
    std::vector<std::vector<int>> permute(const std::vector<int>& nums) {
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        std::vector<bool> used(nums.size(), false);
        backtrack(nums, used, path, res);
        return res;
    }

private:
    void backtrack(const std::vector<int>& nums, std::vector<bool>& used,
                   std::vector<int>& path, std::vector<std::vector<int>>& res) {
        if (path.size() == nums.size()) {
            res.push_back(path);
            return;
        }
        for (size_t i = 0; i < nums.size(); ++i) {
            if (used[i]) continue;
            used[i] = true;
            path.push_back(nums[i]);
            backtrack(nums, used, path, res);
            path.pop_back();
            used[i] = false;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func Permute(nums []int) [][]int {
	var res [][]int
	path := make([]int, 0, len(nums))
	used := make([]bool, len(nums))

	var backtrack func()
	backtrack = func() {
		if len(path) == len(nums) {
			snap := make([]int, len(path))
			copy(snap, path)
			res = append(res, snap)
			return
		}
		for i := 0; i < len(nums); i++ {
			if used[i] {
				continue
			}
			used[i] = true
			path = append(path, nums[i])
			backtrack()
			path = path[:len(path)-1]
			used[i] = false
		}
	}

	backtrack()
	return res
}
```

</details>


### 2. Unique Permutations With Tree-Level Pruning (LC 47)

Sorting brings equal numbers together so `!used[i - 1]` prunes duplicate horizontal branches right where they start, cutting wasted recursion dramatically.

#### 💻 Unique Permutations With Level Pruning (LC 47)

<details open>
<summary><b>Python</b></summary>

```python
def permute_unique(nums: list[int]) -> list[list[int]]:
    sorted_nums = sorted(nums)
    res: list[list[int]] = []
    path: list[int] = []
    used = [False] * len(sorted_nums)

    def backtrack() -> None:
        if len(path) == len(sorted_nums):
            res.append(path.copy())
            return
        for i in range(len(sorted_nums)):
            if used[i]:
                continue
            # 同一树层遇到已回溯过的相等兄弟，直接跳过剪枝
            if i > 0 and sorted_nums[i] == sorted_nums[i - 1] and not used[i - 1]:
                continue
            used[i] = True
            path.append(sorted_nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function permuteUnique(nums) {
  const sorted = nums.slice().sort((a, b) => a - b);
  const res = [];
  const path = [];
  const used = new Array(sorted.length).fill(false);
  let prunedBranches = 0;

  function backtrack() {
    if (path.length === sorted.length) {
      res.push(path.slice());
      return;
    }
    for (let i = 0; i < sorted.length; i++) {
      if (used[i]) continue;
      // 树层去重：同层前一个相等元素刚撤销完，再选当前元素必产生重复子树
      if (i > 0 && sorted[i] === sorted[i - 1] && !used[i - 1]) {
        prunedBranches++;
        continue;
      }
      used[i] = true;
      path.push(sorted[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return { res, prunedBranches };
}

const r1 = permuteUnique([1, 1, 2]);
const r2 = permuteUnique([2, 2, 1, 1]);

console.log("[1,1,2] 去重排列:", JSON.stringify(r1.res), "剪枝次数:", r1.prunedBranches);
console.log("[2,2,1,1] 去重排列数量:", r2.res.length, "剪枝次数:", r2.prunedBranches);

const uniqueCheck = new Set(r2.res.map((p) => p.join(","))).size === r2.res.length;
const ok =
  r1.res.length === 3 &&
  JSON.stringify(r1.res) === "[[1,1,2],[1,2,1],[2,1,1]]" &&
  r2.res.length === 6 &&
  uniqueCheck &&
  r2.prunedBranches > 0;
console.log(ok ? "✅ 树层去重全排列自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function permuteUnique(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const res: number[][] = [];
  const path: number[] = [];
  const used: boolean[] = new Array(sorted.length).fill(false);

  function backtrack(): void {
    if (path.length === sorted.length) {
      res.push([...path]);
      return;
    }
    for (let i = 0; i < sorted.length; i++) {
      if (used[i]) continue;
      if (i > 0 && sorted[i] === sorted[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      path.push(sorted[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PermutationsUnique {
    public static List<List<Integer>> permuteUnique(int[] nums) {
        int[] sorted = nums.clone();
        Arrays.sort(sorted);
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        boolean[] used = new boolean[sorted.length];
        backtrack(sorted, used, path, res);
        return res;
    }

    private static void backtrack(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == nums.length) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, used, path, res);
            path.remove(path.size() - 1);
            used[i] = false;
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

class PermutationsUnique {
public:
    std::vector<std::vector<int>> permuteUnique(std::vector<int> nums) {
        std::sort(nums.begin(), nums.end());
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        std::vector<bool> used(nums.size(), false);
        backtrack(nums, used, path, res);
        return res;
    }

private:
    void backtrack(const std::vector<int>& nums, std::vector<bool>& used,
                   std::vector<int>& path, std::vector<std::vector<int>>& res) {
        if (path.size() == nums.size()) {
            res.push_back(path);
            return;
        }
        for (size_t i = 0; i < nums.size(); ++i) {
            if (used[i]) continue;
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            path.push_back(nums[i]);
            backtrack(nums, used, path, res);
            path.pop_back();
            used[i] = false;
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

func PermuteUnique(nums []int) [][]int {
	sorted := make([]int, len(nums))
	copy(sorted, nums)
	sort.Ints(sorted)

	var res [][]int
	path := make([]int, 0, len(sorted))
	used := make([]bool, len(sorted))

	var backtrack func()
	backtrack = func() {
		if len(path) == len(sorted) {
			snap := make([]int, len(path))
			copy(snap, path)
			res = append(res, snap)
			return
		}
		for i := 0; i < len(sorted); i++ {
			if used[i] {
				continue
			}
			if i > 0 && sorted[i] == sorted[i-1] && !used[i-1] {
				continue
			}
			used[i] = true
			path = append(path, sorted[i])
			backtrack()
			path = path[:len(path)-1]
			used[i] = false
		}
	}

	backtrack()
	return res
}
```

</details>


## Common Variants and Next Steps

Three classic extensions build directly on permutations: **in-place swap backtracking** (avoids the `used` array by swapping choices into index `first`, though it breaks lexicographical order), **Next Permutation** ($O(n)$ time and $O(1)$ space via rightmost ascent + suffix reverse, as in C++ `std::next_permutation`), and **Cantor expansion** ($O(n^2)$ direct jump to the $k$-th lexicographical permutation).

1. Move right into [Combinations & Combination Sum](https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how replacing `used` with `startIndex` eliminates order duplicates.
2. Complete the core backtracking trio with [Subsets](https://algo.codefather.cn/en/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice [Permutations](https://algo.codefather.cn/en/problems/46-permutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Next Permutation](https://algo.codefather.cn/en/problems/31-next-permutation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to lock in both backtracking and $O(n)$ lexicographical transitions.

## Curated LeetCode Practice

- [#46 Permutations](https://leetcode.com/problems/permutations/) (Medium)
- [#47 Permutations II](https://leetcode.com/problems/permutations-ii/) (Medium)
- [#31 Next Permutation](https://leetcode.com/problems/next-permutation/) (Medium)
- [#60 Permutation Sequence](https://leetcode.com/problems/permutation-sequence/) (Hard)

## Frequently Asked Questions

**Q: Do I have to use a used array for permutations, or can I swap in-place?**

In-place swapping works and saves the boolean array, but it disrupts lexicographical order and needs a per-level set when duplicates exist. The used-array template is cleaner, preserves sorted order, and pairs effortlessly with same-level deduplication.

**Q: Both !used[i - 1] and used[i - 1] pass LC 47 — why is !used[i - 1] better?**

!used[i - 1] prunes horizontally at the earliest tree level, discarding entire duplicate subtrees immediately. used[i - 1] prunes vertically only after descending deeper, visiting significantly more redundant states.

**Q: At what input size n does full permutation backtracking start timing out?**

10! is 3.6 million and 12! reaches 479 million. Under typical 1-second limits, full permutation enumeration tops out around n = 10–11; larger inputs demand heavy pruning or Bitmask DP.

**Q: What is the key template difference between Permutations and Combinations?**

Permutations care about order, so every recursive call loops from index 0 with a used[] guard. Combinations ignore order, looping from startIndex and recursing with i + 1 so earlier elements are never revisited.

**Q: If a problem asks only for the k-th lexicographical permutation, do I need to generate all n!?**

No. Each choice of the leading digit groups (n - 1)! permutations together. Repeatedly dividing the zero-based rank k by remaining factorials determines each digit directly in O(n²) time.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

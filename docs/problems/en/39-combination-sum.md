# #39 Combination Sum (组合总和)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/39-combination-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/39-combination-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/combination-sum/](https://leetcode.com/problems/combination-sum/)

Combination Sum sorts candidates, backtracks with `start = i` to allow unlimited reuse without order duplicates, and breaks early whenever `candidates[i] > remain` to prune hopeless branches.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n^(T / M + 1))` | `O(T / M)` |

## Original Summary

Given an array of distinct positive integers `candidates` and a positive integer `target`, return all unique combinations of candidates that sum to `target`, where each candidate may be chosen an unlimited number of times.

This problem blends two seemingly conflicting rules: every candidate may be reused infinitely many times, yet order does not matter (`[2, 4]` and `[4, 2]` count as one single combination).

That tension resolves cleanly with a single index tweak to our Subsets template. Pass a `start` index and loop `i` from `start` to `candidates.length - 1`, but recurse with `i` instead of `i + 1`. Recursing at `i` lets you keep reusing `candidates[i]` as many times as needed while strictly forbidding backtracking to earlier indices `< i`. Because earlier numbers can never be picked after later ones, reordered duplicates like `[4, 2]` simply cannot be born.

Before starting recursion, sort `candidates` in ascending order to unlock powerful **early pruning**. Track the remaining target `remain`: when `remain === 0`, snapshot `path` into `result`. Inside the loop, the instant `candidates[i] > remain`, every subsequent candidate is even larger, so we can immediately `break` out of the loop and prune the entire rest of that level.

## Fresh Dry-Run Example

Let us trace `candidates = [5, 2, 4]` with `target = 6`.

First sort to `[2, 4, 5]` and call `backtrack(0, 6)`. Picking `2` -> `[2]` (`remain = 4`), picking `2` again -> `[2, 2]` (`remain = 2`), and picking `2` a third time -> `[2, 2, 2]` (`remain = 0`), recording `[2, 2, 2]`.

Unwinding to `[2, 2]` (`remain = 2`), the next candidate `4 > 2`, triggering an immediate `break` that skips both `4` and `5`. Unwinding to `[2]` (`remain = 4`), picking `4` reaches `remain = 0`, recording `[2, 4]`. Popping `4`, the next candidate `5 > 4` triggers `break`.

Back at the root, picking `4` enters `backtrack(1, 2)` where `4 > 2` breaks immediately, and picking `5` enters `backtrack(2, 1)` where `5 > 1` breaks immediately. The search finishes cleanly with `[[2, 2, 2], [2, 4]]`.

**Complexity**: `O(n^(T / M + 1))` / `O(T / M)` — Let T be `target` and M be the smallest candidate. The recursion tree depth is at most T / M with up to n branches per node, giving a loose upper bound of O(n^(T/M + 1)) time (much faster in practice due to sorted pruning) and O(T / M) auxiliary stack space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    sorted_nums = sorted(candidates)
    result: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int, remain: int) -> None:
        if remain == 0:
            result.append(path[:])
            return
        for i in range(start, len(sorted_nums)):
            if sorted_nums[i] > remain:
                break
            path.append(sorted_nums[i])
            backtrack(i, remain - sorted_nums[i])
            path.pop()

    backtrack(0, target)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function combinationSum(candidates, target) {
  const sorted = [...candidates].sort((a, b) => a - b);
  const result = [];
  const path = [];

  function backtrack(start, remain) {
    if (remain === 0) {
      result.push([...path]);
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      if (sorted[i] > remain) break;
      path.push(sorted[i]);
      backtrack(i, remain - sorted[i]);
      path.pop();
    }
  }

  backtrack(0, target);
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function combinationSum(candidates: number[], target: number): number[][] {
  const sorted = [...candidates].sort((a, b) => a - b);
  const result: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number, remain: number): void {
    if (remain === 0) {
      result.push([...path]);
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      if (sorted[i] > remain) break;
      path.push(sorted[i]);
      backtrack(i, remain - sorted[i]);
      path.pop();
    }
  }

  backtrack(0, target);
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        int[] sorted = candidates.clone();
        Arrays.sort(sorted);
        List<List<Integer>> result = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(sorted, 0, target, path, result);
        return result;
    }

    private void backtrack(
        int[] sorted,
        int start,
        int remain,
        List<Integer> path,
        List<List<Integer>> result
    ) {
        if (remain == 0) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < sorted.length; i++) {
            if (sorted[i] > remain) break;
            path.add(sorted[i]);
            backtrack(sorted, i, remain - sorted[i], path, result);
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
using namespace std;

class Solution {
public:
    vector<vector<int>> combinationSum(vector<int> candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> result;
        vector<int> path;
        backtrack(candidates, 0, target, path, result);
        return result;
    }

private:
    void backtrack(const vector<int>& sorted, size_t start, int remain,
                   vector<int>& path, vector<vector<int>>& result) {
        if (remain == 0) {
            result.push_back(path);
            return;
        }
        for (size_t i = start; i < sorted.size(); ++i) {
            if (sorted[i] > remain) break;
            path.push_back(sorted[i]);
            backtrack(sorted, i, remain - sorted[i], path, result);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "sort"

func combinationSum(candidates []int, target int) [][]int {
	sorted := append([]int(nil), candidates...)
	sort.Ints(sorted)

	result := [][]int{}
	path := []int{}

	var backtrack func(start, remain int)
	backtrack = func(start, remain int) {
		if remain == 0 {
			snapshot := make([]int, len(path))
			copy(snapshot, path)
			result = append(result, snapshot)
			return
		}
		for i := start; i < len(sorted); i++ {
			if sorted[i] > remain {
				break
			}
			path = append(path, sorted[i])
			backtrack(i, remain-sorted[i])
			path = path[:len(path)-1]
		}
	}

	backtrack(0, target)
	return result
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why does the problem guarantee all candidates are strictly positive integers?**

With unlimited reuse, having `0` or negative numbers could produce infinitely many valid combinations (e.g., adding arbitrary zeros or cancelling `+a` with `-a`), causing infinite recursion. Strictly positive numbers guarantee `remain` strictly shrinks every step.

**Q: What if we only needed the *count* of combinations rather than listing every combination?**

If only the count is required, switch to unbounded knapsack DP (Coin Change II): iterate coins in the outer loop and accumulate `dp[s] += dp[s - coin]`, reducing exponential backtracking down to polynomial O(n * target) time.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

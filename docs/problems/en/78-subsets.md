# #78 Subsets (子集)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/subsets/](https://leetcode.com/problems/subsets/)

Subsets uses start-index backtracking to enforce strictly increasing picks and records a copy of `path` at every recursion node, generating all 2^n subsets in O(n * 2^n) time and O(n) auxiliary space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n * 2^n)` | `O(n)` |

## Original Summary

Given an array of distinct integers, return its power set—all possible subsets, including the empty subset and the full array—without duplicate subsets.

Comparing Subsets directly with Permutations clarifies the two core patterns of backtracking. In Permutations, order matters and answers live only at the leaves when `path.length === n`. In Subsets, order does not matter (`[2, 5]` and `[5, 2]` are identical), and **every** intermediate length from `0` through `n` is a valid answer.

Those two differences require just two crisp adjustments to our backtracking template. First, pass a `start` index and loop `i` from `start` to `nums.length - 1`, recursing with `i + 1`. Enforcing strictly increasing indices guarantees no element is reused and no reordered duplicate subset is ever generated—eliminating the need for a `used` array altogether.

Second, instead of waiting for a base case at the leaves, copy the current `path` into `result` **immediately upon entering** `backtrack(start)`. Every node in the recursion tree corresponds to one unique subset, starting with the empty set `[]` at the root.

When `start` reaches `nums.length`, the `for` loop executes zero times and unwinds cleanly. Across `n` distinct numbers, each element is either included or excluded, producing all $2^n$ subsets with zero duplicates.

## Fresh Dry-Run Example

Let us trace `nums = [2, 5, 8]`, which should produce `2^3 = 8` subsets.

Entering `backtrack(0)` records `[]`. Picking `2` enters `backtrack(1)` and records `[2]`. Picking `5` enters `backtrack(2)` and records `[2, 5]`. Picking `8` enters `backtrack(3)` and records `[2, 5, 8]`, then unwinds `8` and `5` back to `[2]`.

Continuing `backtrack(1)` picks `8`, enters `backtrack(3)`, records `[2, 8]`, and unwinds back to `[]`.

The root loop next picks `5` (recording `[5]` and `[5, 8]`) and finally picks `8` (recording `[8]`). All 8 subsets are captured cleanly in one pass.

**Complexity**: `O(n * 2^n)` / `O(n)` — There are 2^n subsets and copying each into the result takes up to O(n) time, giving O(n * 2^n) total time. Auxiliary memory for `path` and the recursion stack is bounded by O(n).

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def subsets(nums: list[int]) -> list[list[int]]:
    result: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int) -> None:
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function subsets(nums) {
  const result = [];
  const path = [];

  function backtrack(start) {
    result.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function subsets(nums: number[]): number[][] {
  const result: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number): void {
    result.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(nums, 0, path, result);
        return result;
    }

    private void backtrack(
        int[] nums,
        int start,
        List<Integer> path,
        List<List<Integer>> result
    ) {
        result.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            backtrack(nums, i + 1, path, result);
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
using namespace std;

class Solution {
public:
    vector<vector<int>> subsets(const vector<int>& nums) {
        vector<vector<int>> result;
        vector<int> path;
        backtrack(nums, 0, path, result);
        return result;
    }

private:
    void backtrack(const vector<int>& nums, size_t start,
                   vector<int>& path, vector<vector<int>>& result) {
        result.push_back(path);
        for (size_t i = start; i < nums.size(); ++i) {
            path.push_back(nums[i]);
            backtrack(nums, i + 1, path, result);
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

func subsets(nums []int) [][]int {
	result := [][]int{}
	path := make([]int, 0, len(nums))

	var backtrack func(start int)
	backtrack = func(start int) {
		snapshot := make([]int, len(path))
		copy(snapshot, path)
		result = append(result, snapshot)

		for i := start; i < len(nums); i++ {
			path = append(path, nums[i])
			backtrack(i + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return result
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How can Subsets be solved iteratively using bitmasks?**

Loop an integer `mask` from `0` to `(1 << n) - 1`, including `nums[i]` whenever the `i`-th bit `(mask >> i) & 1` is set. It avoids recursion completely for small `n`.

**Q: How do we avoid duplicate subsets if `nums` has duplicate values (Subsets II)?**

Sort `nums` first and add `if (i > start && nums[i] === nums[i - 1]) continue;` inside the loop so duplicate values are skipped at the same tree level while still allowed along deeper levels.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

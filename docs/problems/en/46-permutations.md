# #46 Permutations (全排列)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/46-permutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/46-permutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/permutations/](https://leetcode.com/problems/permutations/)

Permutations uses backtracking with a shared `path` and boolean `used` array to try every unused element at each position, running in O(n * n!) time and O(n) auxiliary space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n * n!)` | `O(n)` |

## Original Summary

Given an array of distinct integers, generate and return all possible orderings (permutations) of its elements.

Permutations is the quintessential gateway to backtracking. If the array always had 3 items you could write 3 nested loops, but for arbitrary length `n` we need recursion to grow a dynamic decision tree of choices.

Picture `n` empty slots filled from left to right. At each recursion depth we scan `nums` for any element not yet marked in a boolean `used` array. When we pick `nums[i]`, we mark `used[i] = true`, append it to our shared `path`, and recurse to fill the next slot. The moment `path.length === nums.length`, we have a complete ordering and push a **fresh copy** of `path` into `result`.

That copy step is crucial because the entire search shares a single mutable `path` array. Immediately after the recursive call returns, we **undo the choice** symmetrically—popping the last element from `path` and resetting `used[i] = false`—so the loop can try the next unused number in that exact slot. Pushing `path` directly by reference would leave every recorded answer empty by the end of the search.

## Fresh Dry-Run Example

Let us trace `nums = [4, 7, 9]`, which yields `3! = 6` permutations.

Start with `path = []` and `used = [false, false, false]`. Pick `4` -> `path = [4]`. At depth 1, pick `7` -> `path = [4, 7]`. At depth 2, pick `9` -> `path = [4, 7, 9]`. Length hits 3, so we record a copy `[4, 7, 9]`.

Unwinding pops `9` and `7`, returning to `path = [4]`. The loop at depth 1 now picks `9` -> `[4, 9]`, then depth 2 picks `7` -> records `[4, 9, 7]`.

Unwinding back to the root releases `4`. Starting from `7` produces `[7, 4, 9]` and `[7, 9, 4]`; starting from `9` produces `[9, 4, 7]` and `[9, 7, 4]`, completing all 6 permutations.

**Complexity**: `O(n * n!)` / `O(n)` — There are n! permutations and copying each length-n path takes O(n) work, giving O(n * n!) total time. Excluding the output list, the recursion stack, `path`, and `used` arrays each take O(n) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def permute(nums: list[int]) -> list[list[int]]:
    result: list[list[int]] = []
    path: list[int] = []
    used = [False] * len(nums)

    def backtrack() -> None:
        if len(path) == len(nums):
            result.append(path[:])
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
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function permute(nums) {
  const result = [];
  const path = [];
  const used = new Array(nums.length).fill(false);

  function backtrack() {
    if (path.length === nums.length) {
      result.push([...path]);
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
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function permute(nums: number[]): number[][] {
  const result: number[][] = [];
  const path: number[] = [];
  const used: boolean[] = new Array(nums.length).fill(false);

  function backtrack(): void {
    if (path.length === nums.length) {
      result.push([...path]);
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
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        boolean[] used = new boolean[nums.length];
        backtrack(nums, used, path, result);
        return result;
    }

    private void backtrack(
        int[] nums,
        boolean[] used,
        List<Integer> path,
        List<List<Integer>> result
    ) {
        if (path.size() == nums.length) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, used, path, result);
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
using namespace std;

class Solution {
public:
    vector<vector<int>> permute(const vector<int>& nums) {
        vector<vector<int>> result;
        vector<int> path;
        vector<bool> used(nums.size(), false);
        backtrack(nums, used, path, result);
        return result;
    }

private:
    void backtrack(const vector<int>& nums, vector<bool>& used,
                   vector<int>& path, vector<vector<int>>& result) {
        if (path.size() == nums.size()) {
            result.push_back(path);
            return;
        }
        for (size_t i = 0; i < nums.size(); ++i) {
            if (used[i]) continue;
            used[i] = true;
            path.push_back(nums[i]);
            backtrack(nums, used, path, result);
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
package solution

func permute(nums []int) [][]int {
	result := [][]int{}
	path := make([]int, 0, len(nums))
	used := make([]bool, len(nums))

	var backtrack func()
	backtrack = func() {
		if len(path) == len(nums) {
			snapshot := make([]int, len(path))
			copy(snapshot, path)
			result = append(result, snapshot)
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
	return result
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why does Permutations always loop from `i = 0` instead of passing a `start` index like Combinations?**

Order matters in permutations (`[4, 7]` and `[7, 4]` are distinct). After picking `7`, we still need access to earlier elements like `4`, so every depth scans from index 0 and relies on `used` to prevent reusing an element within the same path.

**Q: How should this template change if `nums` contains duplicate values like `[1, 1, 2]`?**

Sort `nums` first so duplicates are adjacent, then add a same-level pruning check: `if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue;` so identical values are never picked twice for the same slot.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

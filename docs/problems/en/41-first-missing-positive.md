# #41 First Missing Positive (缺失的第一个正数)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/41-first-missing-positive?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/41-first-missing-positive?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/first-missing-positive/](https://leetcode.com/problems/first-missing-positive/)

First Missing Positive (LC 41) is the signature in-place cyclic-hashing problem. Since the answer lies in `[1, n + 1]`, swapping each value `x` in `[1, n]` to index `x - 1` locates the first missing positive in O(n) time and O(1) extra space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | array | `O(n)` | `O(1)` |

## Original Summary

Given an unsorted integer array that may include negative numbers, zeros, duplicates, and huge values, find the smallest positive integer (`>= 1`) missing from the array in O(n) time and O(1) auxiliary space.

A hash set solves this in O(n) time but O(n) space, while sorting uses O(1) space but O(n log n) time. Meeting both O(n) time and O(1) extra space simultaneously requires turning the input array itself into an in-place hash table.

Start with the pigeonhole insight: for an array of length `n`, the smallest missing positive integer must lie in `[1, n + 1]`. If every slot holds a distinct value from `1` through `n`, the answer is `n + 1`; otherwise at least one value in `[1, n]` is missing because negatives, zeros, duplicates, or values `> n` stole its slot.

So we assign every value `x` in `[1, n]` a home index `x - 1`. Scanning `i` from `0` to `n - 1`, while `1 <= nums[i] <= n` and `nums[nums[i] - 1] !== nums[i]`, we swap `nums[i]` into its home slot `target = nums[i] - 1`. Although there is a `while` inside a `for`, every swap permanently places at least one number into its final home, so at most `n` swaps occur in total across the entire algorithm. Afterward, a second linear scan finds the first index `i` where `nums[i] !== i + 1` and returns `i + 1` (or `n + 1` if every slot matches).

Watch out for two classic bugs. First, guard the loop with `nums[target] !== nums[i]` rather than `nums[i] !== i + 1` so duplicate numbers never cause an infinite swap loop. Second, store `target = nums[i] - 1` in a local variable before swapping—especially in Python where tuple unpacking `nums[i], nums[nums[i] - 1] = ...` evaluates targets left to right and corrupts the second index.

## Fresh Dry-Run Example

Trace `[3, -1, 4, 1]` with `n = 4`, so valid values are `1..4`.

At `i = 0`, `nums[0] = 3` belongs at index `2` (currently `4`); swapping gives `[4, -1, 3, 1]`. Still at `i = 0`, `nums[0] = 4` belongs at index `3` (currently `1`); swapping gives `[1, -1, 3, 4]`. Now `1` sits at its home index `0`, so the inner loop ends.

At `i = 1`, `-1` is out of range. At `i = 2` (`3`) and `i = 3` (`4`), both values are already home. Finally scanning from index `0`, `nums[0] == 1` passes while `nums[1] == -1 != 2`, so we return `2`.

**Complexity**: `O(n)` / `O(1)` — Every swap inside the while loop permanently places at least one value into its correct index and never moves it again, bounding total swaps by `n`. Combined with the final linear scan, runtime is O(n) and auxiliary space is O(1).

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def first_missing_positive(nums: List[int]) -> int:
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n:
            target = nums[i] - 1
            if nums[target] == nums[i]:
                break
            nums[i], nums[target] = nums[target], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function firstMissingPositive(nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n) {
      const target = nums[i] - 1;
      if (nums[target] === nums[i]) break;
      const temp = nums[i];
      nums[i] = nums[target];
      nums[target] = temp;
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) {
      return i + 1;
    }
  }
  return n + 1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function firstMissingPositive(nums: number[]): number {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n) {
      const target = nums[i] - 1;
      if (nums[target] === nums[i]) break;
      const temp = nums[i];
      nums[i] = nums[target];
      nums[target] = temp;
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) {
      return i + 1;
    }
  }
  return n + 1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int firstMissingPositive(int[] nums) {
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 && nums[i] <= n) {
                int target = nums[i] - 1;
                if (nums[target] == nums[i]) break;
                int temp = nums[i];
                nums[i] = nums[target];
                nums[target] = temp;
            }
        }
        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }
        return n + 1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>
using namespace std;

class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 && nums[i] <= n) {
                int target = nums[i] - 1;
                if (nums[target] == nums[i]) break;
                swap(nums[i], nums[target]);
            }
        }
        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }
        return n + 1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func firstMissingPositive(nums []int) int {
	n := len(nums)
	for i := 0; i < n; i++ {
		for nums[i] >= 1 && nums[i] <= n {
			target := nums[i] - 1
			if nums[target] == nums[i] {
				break
			}
			nums[i], nums[target] = nums[target], nums[i]
		}
	}
	for i := 0; i < n; i++ {
		if nums[i] != i+1 {
			return i + 1
		}
	}
	return n + 1
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why can writing `nums[i] !== i + 1` as the swap condition trigger an infinite loop?**

Consider `[2, 2]`: at `i = 0`, `nums[0] = 2 != 1`, and its home slot `nums[1]` already holds `2`. Without checking `nums[target] == nums[i]`, the loop swaps the two `2`s forever.

**Q: Sign-marking also solves this in O(1) space—how does it compare with cyclic swapping?**

Sign-marking requires an extra cleanup pass to replace non-positives with `n + 1` and repeated `abs()` calls when indexing. In-place swapping is shorter, avoids `abs()` overflow subtleties, and directly reflects the index-hash invariant.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

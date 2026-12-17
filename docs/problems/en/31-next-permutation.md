# #31 Next Permutation (下一个排列)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/31-next-permutation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/31-next-permutation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/next-permutation/](https://leetcode.com/problems/next-permutation/)

Next Permutation runs in O(n) time and O(1) space in three steps: find the rightmost ascent pivot i, swap it with the rightmost suffix value strictly larger than nums[i], and reverse the remaining descending suffix into ascending order.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | tricks | `O(n)` | `O(1)` |

## Original Summary

Rearrange an integer array nums in place into the lexicographically next greater permutation. If no greater permutation exists because it is already in descending order, rearrange it into the smallest ascending order instead. For [1, 4, 6, 5, 2], the next permutation is [1, 5, 2, 4, 6].

To reach the very next lexicographically larger permutation, we must increase the sequence by the smallest possible margin—meaning we keep the longest possible left prefix untouched and alter only the rightmost suffix that can still grow.

Any purely non-increasing suffix such as `[6, 5, 2]` is already at its maximum possible ordering and cannot be rearranged to grow larger. Therefore, scan leftward from `n - 2` to locate the rightmost pivot index `i` where `nums[i] < nums[i + 1]`.

Because the entire suffix `nums[i + 1 .. n - 1]` is guaranteed to be non-increasing, we should raise `nums[i]` using the smallest value in that suffix that is still strictly greater than `nums[i]`. Scanning leftward from `n - 1`, the very first index `j` with `nums[j] > nums[i]` is guaranteed to be that exact minimal replacement. Swap `nums[i]` and `nums[j]`.

Now that index `i` has increased, minimizing the rest of the number requires arranging the suffix `nums[i + 1 .. n - 1]` in ascending order. Here is the beauty of the invariant: replacing `nums[j]` with the smaller `nums[i]` preserves the non-increasing order of that suffix! Instead of sorting, a simple two-pointer reversal on `[i + 1, n - 1]` turns it into ascending order in linear time. And if the whole array was descending (`i === -1`), skipping the swap and reversing `[0, n - 1]` wraps cleanly around to the smallest ascending permutation.

## Fresh Dry-Run Example

Let us trace `nums = [1, 4, 6, 5, 2]` through all three in-place steps.

Scanning right to left for the first ascent `nums[i] < nums[i + 1]`: `5 > 2`, `6 > 5`, and then `4 < 6`, identifying pivot `i = 1` (value `4`) with descending suffix `[6, 5, 2]`.

Scanning right to left for the first element larger than `4`: `2 <= 4`, then `nums[3] = 5 > 4`, locking `j = 3`. Swapping indices `1` and `3` gives `[1, 5, 6, 4, 2]`, where the suffix `[6, 4, 2]` remains descending.

Finally, reversing the suffix slice `[2, 4]` with two pointers flips `[6, 4, 2]` into `[2, 4, 6]`, producing the exact next permutation `[1, 5, 2, 4, 6]`.

**Complexity**: `O(n)` / `O(1)` — Finding the pivot, finding the successor, and reversing the suffix each scan at most n elements for O(n) total time, and all mutations happen in place with O(1) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def next_permutation(nums: list[int]) -> None:
    n = len(nums)
    i = n - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i >= 0:
        j = n - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    left, right = i + 1, n - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function nextPermutation(nums) {
  const n = nums.length;
  let i = n - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) {
    i--;
  }
  if (i >= 0) {
    let j = n - 1;
    while (nums[j] <= nums[i]) {
      j--;
    }
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  let left = i + 1;
  let right = n - 1;
  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left++;
    right--;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function nextPermutation(nums: number[]): void {
  const n = nums.length;
  let i = n - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) {
    i--;
  }
  if (i >= 0) {
    let j = n - 1;
    while (nums[j] <= nums[i]) {
      j--;
    }
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  let left = i + 1;
  let right = n - 1;
  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left++;
    right--;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void nextPermutation(int[] nums) {
        int n = nums.length;
        int i = n - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) {
            i--;
        }
        if (i >= 0) {
            int j = n - 1;
            while (nums[j] <= nums[i]) {
                j--;
            }
            swap(nums, i, j);
        }
        int left = i + 1;
        int right = n - 1;
        while (left < right) {
            swap(nums, left, right);
            left++;
            right--;
        }
    }

    private void swap(int[] nums, int a, int b) {
        int tmp = nums[a];
        nums[a] = nums[b];
        nums[b] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    void nextPermutation(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        int i = n - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) {
            --i;
        }
        if (i >= 0) {
            int j = n - 1;
            while (nums[j] <= nums[i]) {
                --j;
            }
            swap(nums[i], nums[j]);
        }
        reverse(nums.begin() + i + 1, nums.end());
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func nextPermutation(nums []int) {
	n := len(nums)
	i := n - 2
	for i >= 0 && nums[i] >= nums[i+1] {
		i--
	}
	if i >= 0 {
		j := n - 1
		for nums[j] <= nums[i] {
			j--
		}
		nums[i], nums[j] = nums[j], nums[i]
	}
	for left, right := i+1, n-1; left < right; left, right = left+1, right-1 {
		nums[left], nums[right] = nums[right], nums[left]
	}
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: When nums contains duplicate numbers, why are the >= and <= checks essential?**

They are mandatory. On [1, 5, 5, 2], swapping two equal 5s does not increase the permutation at all. Skipping with >= ensures a strict ascent at i, and skipping with <= guarantees a strictly larger successor at j.

**Q: Why is the suffix guaranteed to remain non-increasing after swapping nums[i] and nums[j]?**

Since j is the rightmost element > nums[i], everything to the right of j is <= nums[i], while everything in the suffix to the left of j is >= nums[j] > nums[i]. Placing nums[i] at index j preserves that exact ordering everywhere.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

# #33 Search in Rotated Sorted Array (搜索旋转排序数组)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/33-search-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/33-search-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/search-in-rotated-sorted-array/](https://leetcode.com/problems/search-in-rotated-sorted-array/)

Search in Rotated Sorted Array exploits the invariant that splitting at mid leaves at least one half completely sorted, letting us check whether target lies inside that sorted half and discard half the array every O(log n) step.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log n)` | `O(1)` |

## Original Summary

A strictly ascending array of unique integers has been rotated at an unknown pivot so that a suffix moved to the front. Without restoring the array, locate a target's index in logarithmic time or return -1.

Because the array was rotated, it is no longer globally sorted, which tempts beginners into either scanning linearly in O(n) time or running two separate passes to locate the pivot first. Looking at the array's shape reveals a cleaner single-pass binary search.

A rotated sorted array consists of two ascending slopes separated by a single drop. Whenever we split the active window [left, right] at mid, that single drop can lie in at most one half. Consequently, a rock-solid invariant holds on every iteration: at least one of [left, mid] or [mid, right] is guaranteed to be completely sorted.

Comparing nums[left] against nums[mid] immediately tells us which side is sorted. When nums[left] <= nums[mid], the left half [left, mid] contains no drop. Checking whether target belongs there is simply testing nums[left] <= target && target < nums[mid]: if true, narrow to right = mid - 1; otherwise discard the left half by setting left = mid + 1.

When nums[left] > nums[mid], the drop sits on the left, so the right half [mid, right] must be cleanly sorted. We test nums[mid] < target && target <= nums[right]: if true, move into the right half with left = mid + 1; otherwise search left with right = mid - 1. Make sure the sorted-half test uses <= (nums[left] <= nums[mid]) rather than strict <, because when only two elements remain, mid equals left and strict < would misclassify the sorted side.

## Fresh Dry-Run Example

Let us trace nums = [12, 16, 20, 2, 5, 8, 10] searching for target = 5. Starting with left = 0 and right = 6, round 1 computes mid = 3 where nums[3] = 2. Comparing nums[0] = 12 with nums[3] = 2 shows 12 > 2, so the right half [2, 5, 8, 10] is sorted. Since 2 < 5 <= 10, target must lie in that sorted right side, so we set left = mid + 1 = 4.

In round 2, the active range is [4, 6] ([5, 8, 10]) and mid = 5 gives nums[5] = 8. Now nums[4] = 5 <= nums[5] = 8, confirming that the left half [5, 8] is sorted. Because 5 <= 5 < 8 holds, we eliminate the right side by setting right = mid - 1 = 4.

In round 3, left = right = 4 yields mid = 4 and nums[4] = 5 === target, so the algorithm returns index 4 immediately.

**Complexity**: `O(log n)` / `O(1)` — Regardless of where the rotation pivot sits, every iteration performs O(1) comparisons and discards half the active range, running in O(log n) time and O(1) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1

    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid

        if nums[left] <= nums[mid]:
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                right = mid - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;

    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  return -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function search(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;

    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;

            if (nums[left] <= nums[mid]) {
                if (nums[left] <= target && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            } else {
                if (nums[mid] < target && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }
        return -1;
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
    int search(vector<int>& nums, int target) {
        int left = 0, right = static_cast<int>(nums.size()) - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;

            if (nums[left] <= nums[mid]) {
                if (nums[left] <= target && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            } else {
                if (nums[mid] < target && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }
        return -1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func search(nums []int, target int) int {
	left, right := 0, len(nums)-1

	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			return mid
		}
		if nums[left] <= nums[mid] {
			if nums[left] <= target && target < nums[mid] {
				right = mid - 1
			} else {
				left = mid + 1
			}
		} else {
			if nums[mid] < target && target <= nums[right] {
				left = mid + 1
			} else {
				right = mid - 1
			}
		}
	}
	return -1
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why does this break if the rotated array allows duplicate elements (LC 81)?**

Duplicates allow nums[left] == nums[mid] == nums[right] (for example [2, 2, 2, 3, 2]), making it impossible to tell which half contains the pivot. In that variant you must shrink both ends (left++, right--) whenever all three match, which degrades the worst case to O(n).

**Q: Why does changing <= to < fail on a two-element rotated array like [3, 1] with target = 1?**

On [3, 1], mid rounds down to 0 so left and mid both point to 3. With strict <, the condition falls into the right-sorted branch and tests 3 < 1 <= 1, which evaluates to false and moves right to -1, missing the valid answer at index 1.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

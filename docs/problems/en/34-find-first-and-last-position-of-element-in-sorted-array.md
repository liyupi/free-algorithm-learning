# #34 Find First and Last Position of Element in Sorted Array (在排序数组中查找元素的第一个和最后一个位置)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/34-find-first-and-last-position-of-element-in-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/34-find-first-and-last-position-of-element-in-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/)

Finding the first and last positions of a target runs two boundary binary searches—lower bound (>= target) for the start and upper bound (> target) minus one for the end—in O(log n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log n)` | `O(1)` |

## Original Summary

Given a non-decreasing integer array that may contain duplicates and a target value, find the starting and ending indices of the target; return [-1, -1] if the target does not appear.

A common first attempt uses standard binary search to hit any occurrence of target and then walks outward with two linear loops to discover both ends. That passes small tests yet fails the strict O(log n) requirement: if the whole array consists of copies of target, expanding linearly degrades to O(n).

To guarantee O(log n) even on arrays full of duplicates, we separate the job into two boundary binary searches. First, lowerBound locates the smallest index where nums[i] >= target. Before doing any more work, we verify whether target actually exists: if first === nums.length or nums[first] !== target, target is absent and we immediately return [-1, -1].

Once we know target is present, upperBound finds the smallest index where nums[i] > target. Because all equal elements sit contiguously in a sorted array, stepping one slot back from that first strictly larger element—upperBound(nums, target) - 1—lands squarely on the final occurrence of target.

Writing both helpers with a half-open interval [left, right) initialized to [0, nums.length) makes the logic nearly identical and immune to off-by-one bugs. Both loop while left < right: lowerBound advances left = mid + 1 whenever nums[mid] < target, whereas upperBound advances left = mid + 1 whenever nums[mid] <= target; in the opposite case both set right = mid. Using a dedicated upperBound also avoids computing target + 1, eliminating any chance of signed integer overflow.

## Fresh Dry-Run Example

Let us trace nums = [2, 4, 6, 6, 6, 9] with target = 6. First, lowerBound starts with [left, right) = [0, 6). At mid = 3, nums[3] = 6 >= 6, so right becomes 3. Next, mid = 1 gives nums[1] = 4 < 6, advancing left to 2. Finally, mid = 2 gives nums[2] = 6 >= 6, tightening right to 2. The pointers meet at 2, and since nums[2] === 6, our starting index is first = 2.

Next, upperBound begins with [0, 6) to locate the first value strictly above 6. At mid = 3, nums[3] = 6 <= 6, pushing left to 4. At mid = 5, nums[5] = 9 > 6, pulling right to 5. At mid = 4, nums[4] = 6 <= 6, moving left to 5. The search settles at 5, so our ending index is 5 - 1 = 4. Together they yield [2, 4], spanning all three copies of 6.

**Complexity**: `O(log n)` / `O(1)` — The algorithm runs two independent binary searches of O(log n) iterations each, yielding O(log n) total time. Only constant pointer variables are allocated, so space complexity is O(1).

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def search_range(nums: list[int], target: int) -> list[int]:
    def lower_bound(val: int) -> int:
        left, right = 0, len(nums)
        while left < right:
            mid = left + (right - left) // 2
            if nums[mid] < val:
                left = mid + 1
            else:
                right = mid
        return left

    def upper_bound(val: int) -> int:
        left, right = 0, len(nums)
        while left < right:
            mid = left + (right - left) // 2
            if nums[mid] <= val:
                left = mid + 1
            else:
                right = mid
        return left

    first = lower_bound(target)
    if first == len(nums) or nums[first] != target:
        return [-1, -1]
    return [first, upper_bound(target) - 1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function searchRange(nums, target) {
  function lowerBound(val) {
    let left = 0;
    let right = nums.length;
    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      if (nums[mid] < val) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  }

  function upperBound(val) {
    let left = 0;
    let right = nums.length;
    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      if (nums[mid] <= val) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  }

  const first = lowerBound(target);
  if (first === nums.length || nums[first] !== target) {
    return [-1, -1];
  }
  return [first, upperBound(target) - 1];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function searchRange(nums: number[], target: number): [number, number] {
  function lowerBound(val: number): number {
    let left = 0;
    let right = nums.length;
    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      if (nums[mid] < val) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  }

  function upperBound(val: number): number {
    let left = 0;
    let right = nums.length;
    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      if (nums[mid] <= val) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  }

  const first = lowerBound(target);
  if (first === nums.length || nums[first] !== target) {
    return [-1, -1];
  }
  return [first, upperBound(target) - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int[] searchRange(int[] nums, int target) {
        int first = lowerBound(nums, target);
        if (first == nums.length || nums[first] != target) {
            return new int[]{-1, -1};
        }
        return new int[]{first, upperBound(nums, target) - 1};
    }

    private int lowerBound(int[] nums, int target) {
        int left = 0, right = nums.length;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
    }

    private int upperBound(int[] nums, int target) {
        int left = 0, right = nums.length;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] <= target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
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
    vector<int> searchRange(vector<int>& nums, int target) {
        int first = lowerBound(nums, target);
        if (first == static_cast<int>(nums.size()) || nums[first] != target) {
            return {-1, -1};
        }
        return {first, upperBound(nums, target) - 1};
    }

private:
    int lowerBound(const vector<int>& nums, int target) {
        int left = 0, right = static_cast<int>(nums.size());
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
    }

    int upperBound(const vector<int>& nums, int target) {
        int left = 0, right = static_cast<int>(nums.size());
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] <= target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func searchRange(nums []int, target int) []int {
	lowerBound := func(val int) int {
		left, right := 0, len(nums)
		for left < right {
			mid := left + (right-left)/2
			if nums[mid] < val {
				left = mid + 1
			} else {
				right = mid
			}
		}
		return left
	}

	upperBound := func(val int) int {
		left, right := 0, len(nums)
		for left < right {
			mid := left + (right-left)/2
			if nums[mid] <= val {
				left = mid + 1
			} else {
				right = mid
			}
		}
		return left
	}

	first := lowerBound(target)
	if first == len(nums) || nums[first] != target {
		return []int{-1, -1}
	}
	return []int{first, upperBound(target) - 1}
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why write upperBound instead of simply calling lowerBound(target + 1) - 1?**

While lowerBound(target + 1) - 1 works for typical integer ranges, it overflows if target equals INT_MAX in fixed-width integer languages like Java or C++, and it does not generalize to floating-point numbers. Writing upperBound with <= avoids overflow cleanly and generalizes anywhere.

**Q: Does an empty input array need a special check at the top of the function?**

No extra guard is needed. On an empty array, left and right both start at 0, so the loop skips immediately and lowerBound returns 0. The check first === nums.length then triggers right away and returns [-1, -1].

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

# #153 Find Minimum in Rotated Sorted Array (寻找旋转排序数组中的最小值)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/153-find-minimum-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/153-find-minimum-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)

Find Minimum in Rotated Sorted Array compares nums[mid] against nums[right] inside a while (left < right) loop: if nums[mid] > nums[right] the minimum lies strictly right, otherwise at mid or left, converging in O(log n) time.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log n)` | `O(1)` |

## Original Summary

A strictly increasing array of unique elements has been rotated any number of times (possibly zero). Find the minimum element in the array in O(log n) time.

A linear scan finds the minimum in O(n) time but ignores the array's two-slope structure. To solve this in O(log n) time, the pivotal design question is which endpoint we should compare nums[mid] against.

Comparing nums[mid] with nums[left] quickly runs into ambiguity. In an already-sorted segment like [3, 5, 7], nums[mid] > nums[left] yet the minimum sits on the far left; in a rotated segment like [9, 13, 18, 3, 5], nums[mid] > nums[left] holds as well, yet the minimum sits on the right.

Switching the reference point to the right endpoint nums[right] eliminates that ambiguity completely. Because all elements are distinct, whenever nums[mid] > nums[right], mid must lie on the elevated left slope while the minimum lies strictly to its right—and mid itself cannot be the minimum because nums[right] is already smaller. We can safely advance left = mid + 1.

Conversely, when nums[mid] <= nums[right], the segment from mid through right is monotonically ascending, meaning the minimum is either mid itself or somewhere to its left. Here we must set right = mid (not mid - 1) so we never discard mid if it happens to be the inflection point. Looping while left < right guarantees termination without infinite loops because integer floor division keeps mid strictly less than right, and both pointers meet squarely at the minimum element.

## Fresh Dry-Run Example

Let us trace nums = [9, 13, 18, 3, 5, 7]. We begin with left = 0 and right = 5. In round 1, mid = 2 gives nums[2] = 18. Comparing against nums[5] = 7 shows 18 > 7, placing mid on the high slope, so we advance left = mid + 1 = 3.

In round 2, the interval [3, 5] ([3, 5, 7]) has mid = 4 with nums[4] = 5. Since 5 <= nums[5] = 7, the minimum is at index 4 or earlier, so we pull right back to 4.

In round 3, the interval [3, 4] ([3, 5]) has mid = 3 with nums[3] = 3. Comparing 3 <= nums[4] = 5 pulls right to 3. Now left === right === 3, exiting the loop and returning nums[3] = 3.

**Complexity**: `O(log n)` / `O(1)` — Each comparison cuts the candidate window roughly in half, converging in O(log n) steps whether the array was rotated or not, while using O(1) extra space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def find_min(nums: list[int]) -> int:
    left, right = 0, len(nums) - 1

    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] > nums[right]:
            left = mid + 1
        else:
            right = mid
    return nums[left]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findMin(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return nums[left];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findMin(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return nums[left];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int findMin(int[] nums) {
        int left = 0, right = nums.length - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] > nums[right]) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return nums[left];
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
    int findMin(vector<int>& nums) {
        int left = 0, right = static_cast<int>(nums.size()) - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] > nums[right]) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return nums[left];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func findMin(nums []int) int {
	left, right := 0, len(nums)-1

	for left < right {
		mid := left + (right-left)/2
		if nums[mid] > nums[right] {
			left = mid + 1
		} else {
			right = mid
		}
	}
	return nums[left]
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why must the loop condition be left < right instead of left <= right?**

Because the else branch assigns right = mid, allowing left == right would recalculate mid == right forever and cause an infinite loop. Using left < right guarantees at least two elements remain on every iteration and stops cleanly when both pointers converge on the minimum.

**Q: How does the logic change when duplicates are allowed (LC 154)?**

With duplicates, nums[mid] == nums[right] is ambiguous, so you split the comparison into three cases: left = mid + 1 when nums[mid] > nums[right], right = mid when nums[mid] < nums[right], and right-- when they are equal.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

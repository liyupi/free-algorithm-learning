# #4 Median of Two Sorted Arrays (寻找两个正序数组的中位数)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/4-median-of-two-sorted-arrays?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/4-median-of-two-sorted-arrays?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/median-of-two-sorted-arrays/](https://leetcode.com/problems/median-of-two-sorted-arrays/)

Median of Two Sorted Arrays binary searches the partition index of the shorter array so every element on the left side is at most every element on the right side, achieving O(log(min(m, n))) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | binary-search | `O(log(min(m, n)))` | `O(1)` |

## Original Summary

Given two individually sorted integer arrays of lengths m and n, compute the median of their combined values in O(log(m + n)) time without merging them.

Merging the two arrays with two pointers—or stepping halfway through them—finds the median cleanly, yet still costs O(m + n) time. Breaking through to logarithmic time requires stepping back from merging and focusing on what a median actually represents.

A median simply partitions all m + n numbers into a left group and a right group of equal size (with one extra element on the left when the total count is odd) such that every number on the left is less than or equal to every number on the right. Let half = Math.floor((m + n + 1) / 2) be the size of the left group. Once we pick a split index i in the first array A—putting A[0..i-1] on the left—the split index in B is automatically fixed at j = half - i.

To guarantee j always stays inside [0, n], we first swap references if needed so A is the shorter array (m <= n), and we binary search i only over [0, m]. Because A and B are individually sorted, checking whether the whole left group is at most the whole right group collapses to just two cross-array checks around the cut: aLeft <= bRight and bLeft <= aRight, where aLeft = A[i - 1], aRight = A[i], bLeft = B[j - 1], and bRight = B[j].

Using negative infinity and positive infinity sentinels whenever an index sits at 0 or at the end of an array keeps edge cases spotless. If aLeft > bRight, we pulled too many elements from A into the left half, so we move right = i - 1. If bLeft > aRight, we pulled too few from A, so we move left = i + 1. The moment both inequalities hold, the answer is immediate: max(aLeft, bLeft) when m + n is odd, or the average of max(aLeft, bLeft) and min(aRight, bRight) when m + n is even.

## Fresh Dry-Run Example

Let us trace A = [2, 7, 11] (m = 3) and B = [4, 6, 9, 15] (n = 4). The total count is 7, so the left group needs half = Math.floor((3 + 4 + 1) / 2) = 4 numbers. Because A is shorter, we binary search i across [0, 3].

In round 1, left = 0 and right = 3 yield i = 1 and j = 4 - 1 = 3. That splits A into [2] | [7, 11] and B into [4, 6, 9] | [15], giving aLeft = 2, aRight = 7, bLeft = 9, and bRight = 15. While 2 <= 15 holds, bLeft = 9 exceeds aRight = 7, meaning i is too small, so we advance left = i + 1 = 2.

In round 2, [2, 3] gives i = 2 and j = 4 - 2 = 2. Now A splits into [2, 7] | [11] and B splits into [4, 6] | [9, 15], yielding aLeft = 7, aRight = 11, bLeft = 6, and bRight = 9. Both cross checks pass (7 <= 9 and 6 <= 11). Since 7 is odd, the median is max(aLeft, bLeft) = max(7, 6) = 7, matching the center of [2, 4, 6, 7, 9, 11, 15].

**Complexity**: `O(log(min(m, n)))` / `O(1)` — Binary search operates strictly over [0, min(m, n)] on the shorter array, yielding O(log(min(m, n))) time—even tighter than O(log(m + n))—while using only O(1) auxiliary variables.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:
    if len(nums1) > len(nums2):
        nums1, nums2 = nums2, nums1
    m, n = len(nums1), len(nums2)
    half = (m + n + 1) // 2
    left, right = 0, m

    while left <= right:
        i = left + (right - left) // 2
        j = half - i
        a_left = float("-inf") if i == 0 else nums1[i - 1]
        a_right = float("inf") if i == m else nums1[i]
        b_left = float("-inf") if j == 0 else nums2[j - 1]
        b_right = float("inf") if j == n else nums2[j]

        if a_left <= b_right and b_left <= a_right:
            if (m + n) % 2 == 1:
                return float(max(a_left, b_left))
            return (max(a_left, b_left) + min(a_right, b_right)) / 2.0
        if a_left > b_right:
            right = i - 1
        else:
            left = i + 1
    return 0.0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findMedianSortedArrays(nums1, nums2) {
  if (nums1.length > nums2.length) {
    return findMedianSortedArrays(nums2, nums1);
  }
  const m = nums1.length;
  const n = nums2.length;
  const half = Math.floor((m + n + 1) / 2);
  let left = 0;
  let right = m;

  while (left <= right) {
    const i = left + Math.floor((right - left) / 2);
    const j = half - i;
    const aLeft = i === 0 ? -Infinity : nums1[i - 1];
    const aRight = i === m ? Infinity : nums1[i];
    const bLeft = j === 0 ? -Infinity : nums2[j - 1];
    const bRight = j === n ? Infinity : nums2[j];

    if (aLeft <= bRight && bLeft <= aRight) {
      if ((m + n) % 2 === 1) {
        return Math.max(aLeft, bLeft);
      }
      return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2;
    }
    if (aLeft > bRight) {
      right = i - 1;
    } else {
      left = i + 1;
    }
  }
  return 0;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
  if (nums1.length > nums2.length) {
    return findMedianSortedArrays(nums2, nums1);
  }
  const m = nums1.length;
  const n = nums2.length;
  const half = Math.floor((m + n + 1) / 2);
  let left = 0;
  let right = m;

  while (left <= right) {
    const i = left + Math.floor((right - left) / 2);
    const j = half - i;
    const aLeft = i === 0 ? -Infinity : nums1[i - 1];
    const aRight = i === m ? Infinity : nums1[i];
    const bLeft = j === 0 ? -Infinity : nums2[j - 1];
    const bRight = j === n ? Infinity : nums2[j];

    if (aLeft <= bRight && bLeft <= aRight) {
      if ((m + n) % 2 === 1) {
        return Math.max(aLeft, bLeft);
      }
      return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2;
    }
    if (aLeft > bRight) {
      right = i - 1;
    } else {
      left = i + 1;
    }
  }
  return 0;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        if (nums1.length > nums2.length) {
            return findMedianSortedArrays(nums2, nums1);
        }
        int m = nums1.length, n = nums2.length;
        int half = (m + n + 1) / 2;
        int left = 0, right = m;

        while (left <= right) {
            int i = left + (right - left) / 2;
            int j = half - i;
            int aLeft = (i == 0) ? Integer.MIN_VALUE : nums1[i - 1];
            int aRight = (i == m) ? Integer.MAX_VALUE : nums1[i];
            int bLeft = (j == 0) ? Integer.MIN_VALUE : nums2[j - 1];
            int bRight = (j == n) ? Integer.MAX_VALUE : nums2[j];

            if (aLeft <= bRight && bLeft <= aRight) {
                if ((m + n) % 2 == 1) {
                    return Math.max(aLeft, bLeft);
                }
                return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2.0;
            }
            if (aLeft > bRight) {
                right = i - 1;
            } else {
                left = i + 1;
            }
        }
        return 0.0;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <climits>
#include <vector>
using namespace std;

class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        if (nums1.size() > nums2.size()) {
            return findMedianSortedArrays(nums2, nums1);
        }
        int m = static_cast<int>(nums1.size());
        int n = static_cast<int>(nums2.size());
        int half = (m + n + 1) / 2;
        int left = 0, right = m;

        while (left <= right) {
            int i = left + (right - left) / 2;
            int j = half - i;
            int aLeft = (i == 0) ? INT_MIN : nums1[i - 1];
            int aRight = (i == m) ? INT_MAX : nums1[i];
            int bLeft = (j == 0) ? INT_MIN : nums2[j - 1];
            int bRight = (j == n) ? INT_MAX : nums2[j];

            if (aLeft <= bRight && bLeft <= aRight) {
                if ((m + n) % 2 == 1) {
                    return static_cast<double>(max(aLeft, bLeft));
                }
                return (max(aLeft, bLeft) + min(aRight, bRight)) / 2.0;
            }
            if (aLeft > bRight) {
                right = i - 1;
            } else {
                left = i + 1;
            }
        }
        return 0.0;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "math"

func findMedianSortedArrays(nums1 []int, nums2 []int) float64 {
	if len(nums1) > len(nums2) {
		return findMedianSortedArrays(nums2, nums1)
	}
	m, n := len(nums1), len(nums2)
	half := (m + n + 1) / 2
	left, right := 0, m

	for left <= right {
		i := left + (right-left)/2
		j := half - i

		aLeft, aRight := math.MinInt, math.MaxInt
		if i > 0 {
			aLeft = nums1[i-1]
		}
		if i < m {
			aRight = nums1[i]
		}

		bLeft, bRight := math.MinInt, math.MaxInt
		if j > 0 {
			bLeft = nums2[j-1]
		}
		if j < n {
			bRight = nums2[j]
		}

		if aLeft <= bRight && bLeft <= aRight {
			maxLeft := aLeft
			if bLeft > maxLeft {
				maxLeft = bLeft
			}
			if (m+n)%2 == 1 {
				return float64(maxLeft)
			}
			minRight := aRight
			if bRight < minRight {
				minRight = bRight
			}
			return float64(maxLeft+minRight) / 2.0
		}
		if aLeft > bRight {
			right = i - 1
		} else {
			left = i + 1
		}
	}
	return 0.0
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why must we swap so that nums1 is always the shorter array?**

Ensuring m <= n gives two key benefits: first, for every i in [0, m], j = floor((m + n + 1) / 2) - i is mathematically guaranteed to stay within [0, n] with zero out-of-bounds checks; second, it narrows the search space to the smaller array, improving complexity to O(log(min(m, n))).

**Q: Why define half as (m + n + 1) // 2 instead of (m + n) // 2?**

Adding 1 handles even and odd lengths uniformly: when m + n is even both halves have equal size, and when m + n is odd the left half gets the single extra middle element so the median is always simply max(aLeft, bLeft).

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

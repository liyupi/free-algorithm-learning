# #215 Kth Largest Element in an Array (数组中的第 K 个最大元素)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/kth-largest-element-in-an-array/](https://leetcode.com/problems/kth-largest-element-in-an-array/)

Kth Largest Element in an Array uses iterative randomized 3-way QuickSelect to discard the irrelevant side each pass while collapsing duplicates together, running in O(n) expected time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | heap | `O(n)` | `O(1)` |

## Original Summary

Given an unsorted integer array and an integer k, find the kth largest element in sorted descending order (counting duplicates separately) in expected linear time.

Sorting the entire array and reading index n - k works in O(n log n) time, yet it wastes work ordering elements we never care about. When we only need the single value belonging at ascending index target = n - k, we can locate it in expected O(n) time.

QuickSelect borrows QuickSort's partition step with one major twist: after partitioning around a randomly chosen pivot, we check which side contains target and discard the other side completely. Because the remaining search interval shrinks by roughly half each pass, the total work sums as the geometric series n + n/2 + n/4 + ... = 2n, yielding O(n) expected time.

There is one famous pitfall with classic two-way QuickSelect: inputs packed with thousands of identical numbers cause two-way partitioning to peel off just one element per pass, degrading to O(n²). Upgrading to a **randomized 3-way partition** (Dutch National Flag) neutralizes duplicate-heavy inputs completely.

Inside the active interval [left, right], we pick a random pivot and sweep three pointers—lt, i, and gt—to group values into three zones: strictly smaller than pivot in [left, lt - 1], equal to pivot in [lt, gt], and strictly larger than pivot in [gt + 1, right]. If target < lt we update right = lt - 1; if target > gt we update left = gt + 1; otherwise target falls squarely inside the equal band and we return pivot immediately. Writing the outer loop iteratively also eliminates recursion stack frames, keeping auxiliary space at O(1).

## Fresh Dry-Run Example

Let us trace nums = [8, 3, 9, 5, 2, 7] with k = 2. Here n = 6, so the 2nd largest value sits at ascending index target = 6 - 2 = 4. Start with left = 0 and right = 5.

In round 1, suppose the random pivot is 5 with lt = 0, i = 0, and gt = 5. Elements 8 and 7 are greater than 5 and swap to the right end, producing [2, 3, 9, 5, 7, 8] with gt = 3. Then 2 and 3 stay on the left (advancing lt = 2, i = 2), 9 swaps with 5 at gt = 3 to give [2, 3, 5, 9, 7, 8] (gt = 2), and 5 advances i to 3 to finish the pass. The equal band is [lt, gt] = [2, 2]. Since target = 4 > 2, we discard [0..2] and narrow to [3, 5] ([9, 7, 8]).

In round 2 on [3, 5], suppose the random pivot is 8 with lt = 3, i = 3, and gt = 5. Swapping 9 (> 8) with 8 at index 5 yields [8, 7, 9] (gt = 4), advancing past 8 moves i to 4, and swapping 7 (< 8) with index 3 yields [7, 8, 9] with lt = 4 and gt = 4. Target 4 now lands inside [4, 4], so the function immediately returns 8.

**Complexity**: `O(n)` / `O(1)` — With a uniformly random pivot, the active range halves in expectation each pass, converging to O(n) expected time (and 3-way partitioning makes duplicate-heavy inputs O(n) as well). The theoretical worst case is O(n²) with negligible probability. Iterative in-place partitioning uses O(1) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
import random


def find_kth_largest(nums: list[int], k: int) -> int:
    target = len(nums) - k
    left, right = 0, len(nums) - 1

    while left <= right:
        pivot = nums[random.randint(left, right)]
        lt, i, gt = left, left, right

        while i <= gt:
            if nums[i] < pivot:
                nums[lt], nums[i] = nums[i], nums[lt]
                lt += 1
                i += 1
            elif nums[i] > pivot:
                nums[i], nums[gt] = nums[gt], nums[i]
                gt -= 1
            else:
                i += 1

        if target < lt:
            right = lt - 1
        elif target > gt:
            left = gt + 1
        else:
            return pivot
    return nums[target]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findKthLargest(nums, k) {
  const target = nums.length - k;
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const pivotIndex = left + Math.floor(Math.random() * (right - left + 1));
    const pivot = nums[pivotIndex];
    let lt = left;
    let i = left;
    let gt = right;

    while (i <= gt) {
      if (nums[i] < pivot) {
        [nums[lt], nums[i]] = [nums[i], nums[lt]];
        lt++;
        i++;
      } else if (nums[i] > pivot) {
        [nums[i], nums[gt]] = [nums[gt], nums[i]];
        gt--;
      } else {
        i++;
      }
    }

    if (target < lt) {
      right = lt - 1;
    } else if (target > gt) {
      left = gt + 1;
    } else {
      return pivot;
    }
  }
  return nums[target];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findKthLargest(nums: number[], k: number): number {
  const target = nums.length - k;
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const pivotIndex = left + Math.floor(Math.random() * (right - left + 1));
    const pivot = nums[pivotIndex];
    let lt = left;
    let i = left;
    let gt = right;

    while (i <= gt) {
      if (nums[i] < pivot) {
        [nums[lt], nums[i]] = [nums[i], nums[lt]];
        lt++;
        i++;
      } else if (nums[i] > pivot) {
        [nums[i], nums[gt]] = [nums[gt], nums[i]];
        gt--;
      } else {
        i++;
      }
    }

    if (target < lt) {
      right = lt - 1;
    } else if (target > gt) {
      left = gt + 1;
    } else {
      return pivot;
    }
  }
  return nums[target];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int findKthLargest(int[] nums, int k) {
        Random rand = new Random();
        int target = nums.length - k;
        int left = 0, right = nums.length - 1;

        while (left <= right) {
            int pivot = nums[left + rand.nextInt(right - left + 1)];
            int lt = left, i = left, gt = right;

            while (i <= gt) {
                if (nums[i] < pivot) {
                    swap(nums, lt++, i++);
                } else if (nums[i] > pivot) {
                    swap(nums, i, gt--);
                } else {
                    i++;
                }
            }

            if (target < lt) {
                right = lt - 1;
            } else if (target > gt) {
                left = gt + 1;
            } else {
                return pivot;
            }
        }
        return nums[target];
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
#include <cstdlib>
#include <utility>
#include <vector>
using namespace std;

class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        int target = static_cast<int>(nums.size()) - k;
        int left = 0, right = static_cast<int>(nums.size()) - 1;

        while (left <= right) {
            int pivot = nums[left + rand() % (right - left + 1)];
            int lt = left, i = left, gt = right;

            while (i <= gt) {
                if (nums[i] < pivot) {
                    swap(nums[lt++], nums[i++]);
                } else if (nums[i] > pivot) {
                    swap(nums[i], nums[gt--]);
                } else {
                    ++i;
                }
            }

            if (target < lt) {
                right = lt - 1;
            } else if (target > gt) {
                left = gt + 1;
            } else {
                return pivot;
            }
        }
        return nums[target];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "math/rand"

func findKthLargest(nums []int, k int) int {
	target := len(nums) - k
	left, right := 0, len(nums)-1

	for left <= right {
		pivot := nums[left+rand.Intn(right-left+1)]
		lt, i, gt := left, left, right

		for i <= gt {
			if nums[i] < pivot {
				nums[lt], nums[i] = nums[i], nums[lt]
				lt++
				i++
			} else if nums[i] > pivot {
				nums[i], nums[gt] = nums[gt], nums[i]
				gt--
			} else {
				i++
			}
		}

		if target < lt {
			right = lt - 1
		} else if target > gt {
			left = gt + 1
		} else {
			return pivot
		}
	}
	return nums[target]
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: In an interview, should I reach for QuickSelect or a min-heap of size k?**

It depends on the setting: when all elements sit in an in-memory mutable array, randomized 3-way QuickSelect delivers O(n) expected time and O(1) space. When data arrives as an unbounded stream or the input cannot be mutated, a min-heap of size k shines with O(n log k) time and O(k) space.

**Q: In 3-way partitioning, why must we NOT increment i after swapping nums[i] with nums[gt]?**

Everything at lt has already been inspected by i, so swapping nums[lt] and nums[i] brings back a known equal element and i can safely advance. In contrast, the value coming back from gt has never been examined yet, so i must stay put to classify it on the next iteration.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

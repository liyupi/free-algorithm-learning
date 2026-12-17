# #35 Search Insert Position (搜索插入位置)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/search-insert-position/](https://leetcode.com/problems/search-insert-position/)

Search Insert Position is the classic lower-bound binary search: find the first index whose value is at least target, solving both exact matches and insertion points in O(log n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | binary-search | `O(log n)` | `O(1)` |

## Original Summary

Given a strictly ascending array of distinct integers and a target value, return the target's index if present, or the index where it would belong to keep the array sorted, in logarithmic time.

A plain linear scan finds the answer easily, yet it takes O(n) time and throws away the fact that the array is already sorted. With binary search, we halve the remaining candidates on every comparison and finish in O(log n) steps.

The mental shift that makes this problem effortless is unifying both outcomes—found versus not found—into a single question: what is the smallest index i where nums[i] >= target? If target exists in the array, the first element greater than or equal to it is target itself. If target is absent, the first element strictly larger than target occupies the exact slot where target belongs. And if every number is smaller than target, the insertion slot naturally lands at nums.length.

We can express this cleanly with a closed search interval [left, right] initialized to 0 and nums.length - 1, looping while left <= right. Inside the loop we compute mid = left + Math.floor((right - left) / 2) to prevent integer overflow in fixed-width languages.

Whenever nums[mid] < target, everything from left through mid is guaranteed to be strictly smaller than target, so we discard that entire half by setting left = mid + 1. Otherwise nums[mid] >= target, meaning mid could be our insertion point or lie to its right, so we set right = mid - 1. When the loop exits with left > right, left always points to the exact lower-bound index—including 0 when target is smaller than all elements and nums.length when target is larger than all elements.

## Fresh Dry-Run Example

Let us trace nums = [2, 5, 9, 14] with target = 7. Initially left = 0 and right = 3. On the first iteration, mid = 1 and nums[1] = 5. Since 5 < 7, indices 0 and 1 are definitely too small, so we advance left to mid + 1 = 2.

On the second iteration, the active window is [2, 3], giving mid = 2 and nums[2] = 9. Because 9 >= 7, index 2 is a valid candidate and nothing to its right can be smaller, so we shrink right to mid - 1 = 1.

Now left = 2 exceeds right = 1 and the loop terminates, returning left = 2. Inserting 7 at index 2 yields [2, 5, 7, 9, 14], preserving sorted order. Notice also that if target were 20, left would march past the last index and stop cleanly at 4, the exact tail insertion slot.

**Complexity**: `O(log n)` / `O(1)` — Each iteration cuts the search interval in half, taking at most ⌊log₂ n⌋ + 1 steps for O(log n) time. Only three scalar indices (left, right, mid) are kept in memory, giving O(1) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def search_insert(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return left
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function searchInsert(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return left;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function searchInsert(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return left;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int searchInsert(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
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
    int searchInsert(vector<int>& nums, int target) {
        int left = 0;
        int right = static_cast<int>(nums.size()) - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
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

func searchInsert(nums []int, target int) int {
	left, right := 0, len(nums)-1
	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return left
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why is returning left always right after the loop ends, even at boundaries?**

The loop preserves a clean invariant: every index strictly before left holds a value < target, and every index strictly after right holds a value >= target. When the loop exits with left == right + 1, left is the exact boundary between elements smaller than target and those at least target, naturally returning nums.length when target exceeds every entry.

**Q: Does this exact code still work if the sorted array contains duplicate values?**

Yes. Because the else branch shrinks right = mid - 1 even when nums[mid] == target, the search always pushes left to the leftmost occurrence of target, matching standard lower_bound semantics.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

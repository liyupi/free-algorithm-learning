# Binary Search (二分查找)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Search — Halve the sorted search range every step to locate targets or lower/upper bounds in O(log n). It runs in O(log n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(log n)` | `O(1)` | `O(log n)` |

![Binary Search Whiteboard Diagram](../../../../assets/whiteboard/binarySearch-en.jpg)

## Starting from a "Guess the Price" Game

Imagine playing a game where a host seals a price between `1` and `1000` inside an envelope and only replies "too high", "too low", or "exact match". Guessing linearly from `1` upward can waste up to `1000` tries.

Instead, you guess `500` first. One single reply wipes out half of all remaining numbers. Repeating that halving strategy finds any target among `1,000,000,000` sorted records in at most **30 checks**—shrinking $O(n)$ linear search into $O(\log n)$ **Binary Search**.

## Slow-Motion Trace on `[2, 5, 8, 11, 14, 19, 23]`

Search for `target = 14` starting with closed bounds `left = 0` and `right = 6`:

| Round | `left` | `right` | `mid` & `nums[mid]` | Decision |
| --- | --- | --- | --- | --- |
| 1 | `0` | `6` | `3` (`11`) | `11 < 14`, discard left half → `left = 4` |
| 2 | `4` | `6` | `5` (`19`) | `19 > 14`, discard right half → `right = 4` |
| 3 | `4` | `4` | `4` (`14`) | Exact match! Return index `4` |

Notice Round 3: when `left == right`, one unchecked element still sits inside `[4, 4]`, which is why closed-interval binary search loops while `left <= right`.

## End Infinite Loops Forever: Stick to One Loop Invariant

Off-by-one bugs almost always come from mixing two interval conventions. Master two clean idioms and keep their invariants separate.

### Idiom 1: Closed Interval `[left, right]` for Exact Matches

Initialize `left = 0` and `right = nums.length - 1`, loop while `left <= right`, and exclude `mid` completely on a miss (`left = mid + 1` or `right = mid - 1`). Because the interval strictly shrinks on every iteration, it can never infinite-loop.

### Idiom 2: Half-Open `[left, right)` for `lowerBound` (Duplicates & Boundaries)

When an array has duplicates like `[1, 2, 2, 2, 5]` and you need the first and last occurrence of `2` (LeetCode 34), returning on the first hit won't work. Use `lowerBound` to find the **first index where `nums[i] >= target`**: start with `left = 0`, `right = nums.length`, and loop while `left < right`. When `nums[mid] >= target`, keep `mid` as a candidate via `right = mid`; otherwise advance `left = mid + 1`.

Tracing `target = 2` on `[1, 2, 2, 2, 5]`: `[0, 5)` hits `mid = 2` (`2 >= 2`) → `[0, 2)`, hits `mid = 1` (`2 >= 2`) → `[0, 1)`, hits `mid = 0` (`1 < 2`) → `[1, 1)` and exits at index `1`. Need the last index of `2`? Simply evaluate `lowerBound(nums, 3) - 1 = 4 - 1 = 3` without memorizing a second template.

## Two Production Traps to Remember

Always compute `mid = left + ((right - left) >> 1)` instead of `(left + right) / 2` to prevent 32-bit signed integer overflow in Java, C++, and C. Also remember that binary search does not strictly require global sortedness—only a clean **monotonic partition** allowing you to safely discard half the range each step, which powers rotated sorted array search (LC 33) and peak finding (LC 162).

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def binary_search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

def lower_bound(nums: list[int], target: int) -> int:
    left, right = 0, len(nums)
    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] >= target:
            right = mid
        else:
            left = mid + 1
    return left
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

// 万能左边界：返回第一个 >= target 的下标
function lowerBound(nums, target) {
  let left = 0, right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] >= target) right = mid;
    else left = mid + 1;
  }
  return left;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function binarySearch(nums: number[], target: number): number {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

export function lowerBound(nums: number[], target: number): number {
  let left = 0, right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] >= target) right = mid;
    else left = mid + 1;
  }
  return left;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinarySearch {
    public static int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }

    public static int lowerBound(int[] nums, int target) {
        int left = 0, right = nums.length;
        while (left < right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] >= target) right = mid;
            else left = mid + 1;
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

int binarySearch(const std::vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func BinarySearch(nums []int, target int) int {
	left, right := 0, len(nums)-1
	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			return mid
		}
		if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return -1
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
int binarySearch(const int nums[], int n, int target) {
    int left = 0, right = n - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

</details>

## Curated LeetCode Practice

- [#704 Binary Search](https://leetcode.com/problems/binary-search/) (Easy)
- [#34 Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) (Medium)
- [#33 Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) (Medium)
- [#153 Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) (Medium)

## Frequently Asked Questions

**Q: Why does my binary search infinite-loop, and when should I use left <= right vs left < right?**

Match the loop condition to your interval invariant. Closed [left, right] uses left <= right with mid ± 1; half-open [left, right) uses left < right with right = mid and left = mid + 1. If you ever assign left = mid, you must round mid upward via left + ((right - left + 1) >> 1) to prevent infinite loops when hi == lo + 1.

**Q: Why compute mid as left + ((right - left) >> 1) instead of (left + right) / 2?**

In 32-bit signed integer languages (Java, C++, C), left + right overflows past 2,147,483,647 when indices exceed 1 billion, turning negative and crashing. Subtracting first avoids overflow. Always parenthesize the bit shift because + has higher precedence than >>.

**Q: How can one single lowerBound function find both the first and last index of a duplicated value?**

With lowerBound returning the first index >= target, the first position is start = lowerBound(nums, target) (verify nums[start] == target), and the last position is simply lowerBound(nums, target + 1) - 1. One template solves both boundaries cleanly.

**Q: Why does Binary Search still work on rotated arrays that aren't fully sorted?**

Binary search only needs a reliable way to discard half the search space. In a rotated sorted array like [4, 5, 6, 7, 0, 1, 2], at least one side of mid is guaranteed sorted, letting you check in O(1) whether target falls inside that sorted half.

**Q: Can Binary Search achieve O(log n) lookup time on a sorted singly linked list?**

No. Binary search requires O(1) random access to the midpoint. Finding the middle of a singly linked list takes linear traversal, making total time O(n). To get O(log n) search on linked structures, use a Skip List or balanced BST.

**Q: Where is Binary Search used inside real databases and systems?**

MySQL InnoDB binary-searches Page Directory slots inside B+ Tree pages, RocksDB binary-searches sorted SSTable index blocks, and git bisect runs binary search across commit history to pinpoint a regression among 1,000 commits in 10 steps.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

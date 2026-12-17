# Binary Search (二分查找)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Search — Halve the sorted search range every step to locate targets or lower/upper bounds in O(log n). It runs in O(log n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(log n)` | `O(1)` | `O(log n)` |

![Binary Search Whiteboard Diagram](../../../../assets/whiteboard/binarySearch-en.jpg)

## Binary Search in Plain English

When looking up a word in a thick dictionary, nobody reads page 1, 2, 3 in order. You flip straight to the middle: if you went too far, discard the right half; if not far enough, discard the left half.

Cutting the search space in half every step finds any element inside **1 billion sorted items in at most 30 checks**. That is the power of $O(\log n)$.

## Stop Getting Infinite Loops: Pick One Invariant

Off-by-one bugs happen when people mix two conventions. Stick cleanly to one loop invariant:

### Pattern 1: Closed Interval `[left, right]` (Exact Match)
- Start with `left = 0, right = n - 1`.
- Loop while `left <= right` (when `left == right`, one element remains to inspect).
- Shrink aggressively: `left = mid + 1` or `right = mid - 1`.

### Pattern 2: Lower Bound `[left, right)` (First Index `>= target`)
Need the first occurrence in `[1, 2, 2, 2, 5]` or the insertion index?
- Start with `left = 0, right = n`, loop while `left < right`.
- If `nums[mid] >= target`, keep `mid` as a candidate via `right = mid`; else `left = mid + 1`.
- When the loop ends, `left` is the exact first index where `nums[left] >= target`. Need the last index of `target`? Call `lowerBound(target + 1) - 1`.

## The Classic Overflow Trap

Always compute `mid = left + ((right - left) >> 1)` instead of `(left + right) / 2`. In Java, C++, and Go, `left + right` overflows a 32-bit signed integer when arrays exceed 1 billion elements.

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

**Q: What are the time and space complexities of Binary Search?**

Binary Search operates in O(log n) time and O(1) space. Worst-case time can reach O(log n).

**Q: What is the fastest way for beginners to master Binary Search?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Binary Search over alternatives?**

Halve the sorted search range every step to locate targets or lower/upper bounds in O(log n). Reach for it whenever you encounter 二分查找, Binary Search, binarySearch requirements.

**Q: What is the #1 interview pitfall with Binary Search?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Two Pointers (双指针技巧)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Two Pointers — Coordinate opposite or fast/slow pointers to solve 3Sum, deduplication, and cycle detection in O(1) space. It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n)` | `O(1)` | `O(n)` |

![Two Pointers Whiteboard Diagram](../../../../assets/whiteboard/twoPointers-en.jpg)

## Starting from a Sorted Souvenir Street

Imagine walking with a friend down a souvenir aisle where items are arranged from cheapest to most expensive: `[2, 7, 11, 15]`. You want two items whose prices sum to exactly `9`. A naive nested loop pairs every item with every other item in $O(n^2)$ time.

Two Pointers is not a new data structure—it is simply coordinating two indices to eliminate an inner loop or avoid allocating an extra copy of the array. In this sorted aisle, you start at the cheapest item (`2`) and your friend starts at the priciest (`15`). One single sum tells you exactly who should step inward.

## Pattern 1: Converging Pointers (Eliminating Whole Columns in One Step)

Let's trace `[2, 7, 11, 15]` for target `9`:

| Step | Left `L` (value) | Right `R` (value) | Sum | Decision |
| --- | --- | --- | --- | --- |
| 1 | `0` (`2`) | `3` (`15`) | `17 > 9` | Move `R` left to `2` (`15` eliminated) |
| 2 | `0` (`2`) | `2` (`11`) | `13 > 9` | Move `R` left to `1` (`11` eliminated) |
| 3 | `0` (`2`) | `1` (`7`) | `9 == 9` | Exact match `[0, 1]`! |

Why is discarding `15` at Step 1 mathematically safe? Because `2` is already the smallest remaining partner on the left—if `2 + 15` is already too large, pairing `15` with any larger value to the right of `2` would be even larger. Each step safely discards an entire row or column of pairs, cutting $O(n^2)$ down to $O(n)$ with $O(1)$ space. The exact same pruning logic solves 3Sum (LC 15) and Container With Most Water (LC 11).

## Pattern 2: Fast & Slow Pointers (In-Place Filtering & Linked-List Cycles)

Fast and slow pointers start on the same side and move in the same direction. For in-place deduplication on sorted `[1, 1, 2, 2, 3]` (LC 26), `fast` scouts ahead while `slow` tracks the write boundary of unique values:

| Step | `fast` value | Compare to `nums[slow]` | Action | Unique prefix `nums[0..slow]` |
| --- | --- | --- | --- | --- |
| 1 | `1` (`1`) | Equal to `1` | Skip duplicate | `[1]` (`slow = 0`) |
| 2 | `2` (`2`) | Differs from `1` | Increment `slow = 1`, write `2` | `[1, 2]` (`slow = 1`) |
| 3 | `3` (`2`) | Equal to `2` | Skip duplicate | `[1, 2]` (`slow = 1`) |
| 4 | `4` (`3`) | Differs from `2` | Increment `slow = 2`, write `3` | `[1, 2, 3]` (`slow = 2`) |

On linked lists, stepping `slow` by `1` and `fast` by `2` finds the midpoint in one pass and detects cycles in $O(1)$ memory via Floyd's Tortoise and Hare algorithm.

## Three Classic Edge Cases

First, converging Two Sum requires sorted input; for unsorted arrays asking for original indices (LC 1), use a Hash Map instead. Second, when skipping duplicates in 3Sum (LC 15), compare `nums[i] === nums[i - 1]` (never `nums[i + 1]`), or you will wrongly drop valid tuples like `[-1, -1, 2]`. Third, on linked lists always guard with `while (fast && fast.next)` before advancing `fast.next.next`.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def two_sum_sorted(nums: list[int], target: int) -> list[int]:
    l, r = 0, len(nums) - 1
    while l < r:
        s = nums[l] + nums[r]
        if s == target:
            return [l, r]
        if s < target:
            l += 1
        else:
            r -= 1
    return [-1, -1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. 有序数组两数之和（对撞指针）
function twoSumSorted(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    const sum = nums[l] + nums[r];
    if (sum === target) return [l, r];
    if (sum < target) l++;
    else r--;
  }
  return [-1, -1];
}

// 2. 原地去重（快慢指针）
function removeDuplicates(nums) {
  if (nums.length === 0) return 0;
  let slow = 0;
  for (let fast = 1; fast < nums.length; fast++) {
    if (nums[fast] !== nums[slow]) {
      nums[++slow] = nums[fast];
    }
  }
  return slow + 1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function twoSumSorted(nums: number[], target: number): [number, number] {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    const sum = nums[l] + nums[r];
    if (sum === target) return [l, r];
    if (sum < target) l++;
    else r--;
  }
  return [-1, -1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class TwoPointers {
    public static int[] twoSumSorted(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l < r) {
            int sum = nums[l] + nums[r];
            if (sum == target) return new int[]{l, r};
            if (sum < target) l++;
            else r--;
        }
        return new int[]{-1, -1};
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

std::vector<int> twoSumSorted(const std::vector<int>& nums, int target) {
    int l = 0, r = (int)nums.size() - 1;
    while (l < r) {
        int sum = nums[l] + nums[r];
        if (sum == target) return {l, r};
        if (sum < target) ++l;
        else --r;
    }
    return {-1, -1};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func TwoSumSorted(nums []int, target int) [2]int {
	l, r := 0, len(nums)-1
	for l < r {
		sum := nums[l] + nums[r]
		if sum == target {
			return [2]int{l, r}
		}
		if sum < target {
			l++
		} else {
			r--
		}
	}
	return [2]int{-1, -1}
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
int twoSumSorted(const int nums[], int n, int target, int *outL, int *outR) {
    int l = 0, r = n - 1;
    while (l < r) {
        int sum = nums[l] + nums[r];
        if (sum == target) { *outL = l; *outR = r; return 1; }
        if (sum < target) l++;
        else r--;
    }
    return 0;
}
```

</details>

## Curated LeetCode Practice

- [#15 3Sum](https://leetcode.com/problems/3sum/) (Medium)
- [#11 Container With Most Water](https://leetcode.com/problems/container-with-most-water/) (Medium)
- [#141 Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) (Easy)
- [#283 Move Zeroes](https://leetcode.com/problems/move-zeroes/) (Easy)

## Frequently Asked Questions

**Q: When should I use a Hash Map vs Two Pointers for Two Sum problems?**

Check if the input is already sorted and whether original indices are required. For unsorted inputs needing indices (LC 1), a Hash Map solves it in O(n) without disturbing indices. When the array is sorted or you need value tuples with deduplication (LC 167, LC 15), converging Two Pointers achieves O(1) extra space.

**Q: In Container With Most Water (LC 11), why does moving the shorter wall never miss the optimal answer?**

Area equals min(height[L], height[R]) × (R - L). If height[L] is shorter, moving R inward shrinks the width while the height stays capped by height[L], so area can only decrease. Thus discarding the shorter wall is the only move that can possibly discover a larger area.

**Q: In 3Sum (LC 15), why must we skip duplicates with nums[i] === nums[i - 1] instead of nums[i] === nums[i + 1]?**

A valid triplet itself can contain duplicate values, such as [-1, -1, 2]. Checking nums[i] === nums[i + 1] skips the first -1 before using it and loses that triplet. Checking nums[i] === nums[i - 1] skips only after all triplets starting with that value have already been explored.

**Q: In Floyd's cycle detection, could the fast pointer (2 steps) jump right over the slow pointer (1 step) without meeting?**

Never. Once both pointers enter the cycle, the gap between them shrinks by exactly 2 - 1 = 1 node every step (d, d-1, ..., 0), guaranteeing an exact collision within one cycle traversal without ever skipping over slow.

**Q: After fast and slow pointers meet inside a linked-list cycle, how do you find the exact cycle entry node (LC 142)?**

Let a be the distance from head to cycle entry, b from entry to meeting point, and c back to entry. Since fast travels twice as far, a = (k - 1)(b + c) + c. Resetting one pointer to head and moving both pointers 1 step at a time guarantees they meet at the exact cycle entry.

**Q: How are Two Pointers and Sliding Window related, and how do they differ?**

Sliding Window is a specialized same-direction Two Pointers technique focused on maintaining aggregate properties across the entire contiguous range [left, right]. Two Pointers is broader, also covering opposite-end converging pointers and read/write or tortoise/hare fast-slow pointers.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

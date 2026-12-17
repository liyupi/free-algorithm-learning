# Two Pointers (双指针技巧)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Two Pointers — Coordinate opposite or fast/slow pointers to solve 3Sum, deduplication, and cycle detection in O(1) space. It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n)` | `O(1)` | `O(n)` |

![Two Pointers Whiteboard Diagram](../../../../assets/whiteboard/twoPointers-en.jpg)

## Two Pointers in Plain English

Two Pointers is not a fancy data structure — it is simply coordinating two indices to eliminate an inner loop or avoid allocating an extra copy of the array.

Almost every interview Two Pointers problem falls into one of two patterns:

## Pattern 1: Opposite Ends (Converging Inward)

Ideal for **sorted arrays** and **palindromes**. Take Sorted Two Sum on `[2, 7, 11, 15]` with target `9`:

- Start `L = 0` (`2`) and `R = 3` (`15`).
- `2 + 15 = 17 > 9` — too big, so decrement `R`.
- `2 + 11 = 13 > 9` — still too big, decrement `R`.
- `2 + 7 = 9` — exact match!

Every step safely discards an entire row or column of pairs, dropping $O(n^2)$ to $O(n)$ with $O(1)$ extra memory.

## Pattern 2: Fast & Slow (Same Direction)

Ideal for **in-place array filtering** and **linked-list cycles**:

- **In-place deduplication**: `fast` scouts ahead and copies every new unique element to `nums[slow++]`.
- **Cycle detection (Floyd's Tortoise & Hare)**: `slow` moves 1 node, `fast` moves 2 nodes. If a cycle exists, `fast` is guaranteed to lap `slow`.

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

**Q: What are the time and space complexities of Two Pointers?**

Two Pointers operates in O(n) time and O(1) space.

**Q: What is the fastest way for beginners to master Two Pointers?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Two Pointers over alternatives?**

Coordinate opposite or fast/slow pointers to solve 3Sum, deduplication, and cycle detection in O(1) space. Reach for it whenever you encounter 双指针技巧, Two Pointers, twoPointers requirements.

**Q: What is the #1 interview pitfall with Two Pointers?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

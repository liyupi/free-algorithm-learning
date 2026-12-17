# #283 Move Zeroes (移动零)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/move-zeroes/](https://leetcode.com/problems/move-zeroes/)

Move Zeroes (LC 283) demonstrates in-place array partitioning using same-direction fast and slow pointers. Swapping each non-zero element discovered by `fast` into the `slow` boundary finishes in one O(n) pass with O(1) extra space while preserving relative order.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | two-pointers | `O(n)` | `O(1)` |

## Original Summary

Given an integer array, relocate all zeros to the end of the array in-place while preserving the original relative order of all non-zero elements.

With an extra array, this task would be trivial: copy non-zero values in order and fill the tail with zeros. Doing it in-place by shifting every subsequent element left whenever you hit a zero, however, degrades to O(n^2) when many zeros appear near the front.

A pair of same-direction fast and slow pointers solves the problem in a single pass. Think of `slow` as the write boundary where the next non-zero element belongs, so every slot before `slow` is already compacted with non-zero elements in their original order. Meanwhile, `fast` inspects every slot from left to right.

Whenever `fast` spots a non-zero number, we swap `nums[slow]` and `nums[fast]` (skipping the swap when `slow === fast`) and advance `slow` by one. Because any element sitting between `slow` and `fast` is guaranteed to be zero, swapping places the non-zero value right into its compacted spot while pushing the zero rightward—no non-zero element ever jumps over another.

Compared with the two-pass approach of overwriting non-zeros first and zero-filling the tail afterward, swapping writes fewer times on sparse arrays dominated by zeros, while still remaining completely in-place with O(1) extra memory.

## Fresh Dry-Run Example

Trace `[0, 4, 0, 7, 2]` starting with `slow = 0`. At `fast = 0`, `nums[0]` is `0`, so we move on. At `fast = 1`, `nums[1]` is `4`, so we swap indices `0` and `1` to get `[4, 0, 0, 7, 2]` and advance `slow` to `1`.

At `fast = 2`, `nums[2]` is `0`, so we skip it. At `fast = 3`, `nums[3]` is `7`, so we swap indices `1` and `3` to get `[4, 7, 0, 0, 2]` and advance `slow` to `2`.

Finally at `fast = 4`, `nums[4]` is `2`, so we swap indices `2` and `4` to produce `[4, 7, 2, 0, 0]` and advance `slow` to `3`. All non-zero values keep their `4, 7, 2` order with both zeros cleanly placed at the end.

**Complexity**: `O(n)` / `O(1)` — The `fast` pointer traverses the array exactly once doing O(1) work per step for O(n) total time. Only two index variables are used, giving O(1) extra space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def move_zeroes(nums: List[int]) -> None:
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != 0:
            if slow != fast:
                nums[slow], nums[fast] = nums[fast], nums[slow]
            slow += 1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function moveZeroes(nums) {
  let slow = 0;
  for (let fast = 0; fast < nums.length; fast++) {
    if (nums[fast] !== 0) {
      if (slow !== fast) {
        const temp = nums[slow];
        nums[slow] = nums[fast];
        nums[fast] = temp;
      }
      slow++;
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function moveZeroes(nums: number[]): void {
  let slow = 0;
  for (let fast = 0; fast < nums.length; fast++) {
    if (nums[fast] !== 0) {
      if (slow !== fast) {
        const temp = nums[slow];
        nums[slow] = nums[fast];
        nums[fast] = temp;
      }
      slow++;
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void moveZeroes(int[] nums) {
        int slow = 0;
        for (int fast = 0; fast < nums.length; fast++) {
            if (nums[fast] != 0) {
                if (slow != fast) {
                    int temp = nums[slow];
                    nums[slow] = nums[fast];
                    nums[fast] = temp;
                }
                slow++;
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>
using namespace std;

class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int slow = 0;
        for (int fast = 0; fast < static_cast<int>(nums.size()); fast++) {
            if (nums[fast] != 0) {
                if (slow != fast) {
                    swap(nums[slow], nums[fast]);
                }
                slow++;
            }
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func moveZeroes(nums []int) {
	slow := 0
	for fast := 0; fast < len(nums); fast++ {
		if nums[fast] != 0 {
			if slow != fast {
				nums[slow], nums[fast] = nums[fast], nums[slow]
			}
			slow++
		}
	}
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Between swapping and overwriting non-zeros followed by zero-filling, which performs fewer writes?**

Both run in O(n) time. When zeros dominate, swapping performs only two writes per non-zero element regardless of how many zeros exist. When non-zeros dominate, overwriting writes once per moved element plus the trailing zeros. Explaining this trade-off shows strong engineering judgment.

**Q: Why does swapping `nums[slow]` with `nums[fast]` never disturb the relative order of non-zero elements?**

The loop invariant guarantees that `[0, slow - 1]` holds all seen non-zeros in order, while `[slow, fast - 1]` contains only zeros. So `nums[slow]` is either `nums[fast]` itself or the leftmost zero, meaning each swap appends the non-zero right behind the previous one.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

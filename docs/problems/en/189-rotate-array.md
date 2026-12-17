# #189 Rotate Array (轮转数组)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/189-rotate-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/189-rotate-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/rotate-array/](https://leetcode.com/problems/rotate-array/)

Rotate Array (LC 189) demonstrates an elegant O(1)-space in-place transformation. After reducing `k %= n`, reversing the entire array, the first `k` elements, and the remaining `n - k` elements rotates the array in O(n) time and O(1) extra space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | array | `O(n)` | `O(1)` |

## Original Summary

Given an integer array and a non-negative shift count `k`, rotate every element to the right by `k` positions—wrapping elements from the back around to the front—in-place using O(1) extra space.

Shifting right by 1 step `k` times takes O(nk) time, while placing every element at `(i + k) % n` in a copy uses O(n) extra memory. To rotate cleanly in O(n) time and O(1) extra space, use the three-reversal trick.

First normalize `k = k % n`, because rotating by a full array length returns every element to where it began. Now view the array as two contiguous blocks `[A, B]`, where `B` holds the last `k` elements that need to wrap to the front. Our goal is to rearrange `[A, B]` into `[B, A]`.

Three in-place reversals accomplish that transformation effortlessly. Reversing the entire array turns `[A, B]` into `[rev(B), rev(A)]`—the two blocks are now in the right macro-order, just individually backwards. Reversing the first `k` elements restores `B`, and reversing the remaining `n - k` elements restores `A`, leaving `[B, A]`.

Two edge cases deserve an immediate check: always reduce `k` modulo `n` before indexing so `k > n` never causes out-of-bounds access, and exit early when `n <= 1` or `k === 0`.

## Fresh Dry-Run Example

Trace `[10, 20, 30, 40, 50]` with `k = 2` (`n = 5`, so `k % n = 2`).

First reverse the whole range `[0, 4]` to get `[50, 40, 30, 20, 10]`. Next reverse the prefix `[0, 1]` to restore `[40, 50, 30, 20, 10]`. Finally reverse the suffix `[2, 4]` to produce `[40, 50, 10, 20, 30]`, which is the exact 2-step right rotation.

**Complexity**: `O(n)` / `O(1)` — The full reversal touches all `n` elements once, and the two partial reversals together touch all `n` elements a second time, giving O(n) total time. Only constant index variables are used for O(1) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def rotate(nums: List[int], k: int) -> None:
    n = len(nums)
    if n <= 1:
        return
    steps = k % n
    if steps == 0:
        return

    def reverse_range(left: int, right: int) -> None:
        while left < right:
            nums[left], nums[right] = nums[right], nums[left]
            left += 1
            right -= 1

    reverse_range(0, n - 1)
    reverse_range(0, steps - 1)
    reverse_range(steps, n - 1)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function rotate(nums, k) {
  const n = nums.length;
  if (n <= 1) return;
  const steps = k % n;
  if (steps === 0) return;

  function reverseRange(left, right) {
    while (left < right) {
      const temp = nums[left];
      nums[left] = nums[right];
      nums[right] = temp;
      left++;
      right--;
    }
  }

  reverseRange(0, n - 1);
  reverseRange(0, steps - 1);
  reverseRange(steps, n - 1);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function rotate(nums: number[], k: number): void {
  const n = nums.length;
  if (n <= 1) return;
  const steps = k % n;
  if (steps === 0) return;

  const reverseRange = (left: number, right: number): void => {
    while (left < right) {
      const temp = nums[left];
      nums[left] = nums[right];
      nums[right] = temp;
      left++;
      right--;
    }
  };

  reverseRange(0, n - 1);
  reverseRange(0, steps - 1);
  reverseRange(steps, n - 1);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void rotate(int[] nums, int k) {
        int n = nums.length;
        if (n <= 1) return;
        int steps = k % n;
        if (steps == 0) return;
        reverseRange(nums, 0, n - 1);
        reverseRange(nums, 0, steps - 1);
        reverseRange(nums, steps, n - 1);
    }

    private void reverseRange(int[] nums, int left, int right) {
        while (left < right) {
            int temp = nums[left];
            nums[left] = nums[right];
            nums[right] = temp;
            left++;
            right--;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    void rotate(vector<int>& nums, int k) {
        int n = static_cast<int>(nums.size());
        if (n <= 1) return;
        int steps = k % n;
        if (steps == 0) return;
        reverse(nums.begin(), nums.end());
        reverse(nums.begin(), nums.begin() + steps);
        reverse(nums.begin() + steps, nums.end());
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func rotate(nums []int, k int) {
	n := len(nums)
	if n <= 1 {
		return
	}
	steps := k % n
	if steps == 0 {
		return
	}
	reverseRange(nums, 0, n-1)
	reverseRange(nums, 0, steps-1)
	reverseRange(nums, steps, n-1)
}

func reverseRange(nums []int, left, right int) {
	for left < right {
		nums[left], nums[right] = nums[right], nums[left]
		left++
		right--
	}
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How does the three-reversal trick change if we need to rotate left by `k` steps instead?**

Either convert a left shift of `k` into a right shift of `n - (k % n)` and reuse the exact same code, or reverse `[0, k-1]` and `[k, n-1]` first and reverse the whole array last.

**Q: Between three reversals and cyclic replacements, which one should I write in an interview?**

Prefer the three-reversal approach. Both run in O(n) time and O(1) space, but cyclic replacement requires careful cycle-completion accounting across `gcd(n, k)` disjoint cycles, whereas three reversals are tiny, intuitive, and virtually bug-proof under interview pressure.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

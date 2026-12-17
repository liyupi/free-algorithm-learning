# #152 Maximum Product Subarray (乘积最大子数组)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/152-maximum-product-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/152-maximum-product-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/maximum-product-subarray/](https://leetcode.com/problems/maximum-product-subarray/)

Maximum Product Subarray extends Kadane's algorithm by tracking both the running maximum and running minimum ending at each index. Swapping them on negative numbers handles sign flips cleanly in O(n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | dp | `O(n)` | `O(1)` |

## Original Summary

Given an integer array nums that may include positive numbers, negative numbers, and zeros, find a contiguous non-empty subarray with the largest product and return that product. For [3, -2, -4, 2], multiplying the entire array gives the maximum product 48.

If you already know Kadane's algorithm for Maximum Subarray Sum, you might try tracking only the largest product ending at the current index. Multiplication breaks that single-state assumption immediately because of negative signs: a deeply negative product is actually a hidden asset that flips into the largest positive product the moment another negative number arrives.

In `[3, -2, -4, 2]`, reaching `-2` produces a minimum ending product of `-6`. Discarding `-6` would make it impossible to discover `(-6) * (-4) = 24` at the next index. The key insight is therefore to maintain two states simultaneously at every index: the maximum product `curMax` and the minimum product `curMin` of any contiguous subarray ending right here.

Writing the transition becomes remarkably elegant once you spot what a negative value does. Whenever the current number $x$ is negative, multiplying by $x$ reverses big and small, so swapping `curMax` and `curMin` beforehand keeps both update equations uniform for every sign: `curMax = max(x, curMax * x)` and `curMin = min(x, curMin * x)`.

Zeros require no extra branching either: multiplying by 0 resets the chain cleanly while comparing against $x$ itself lets the next non-zero element start a fresh subarray whenever beneficial. Updating a running maximum `best` at every index completes the solution in a single pass.

## Fresh Dry-Run Example

Let us trace `[3, -2, -4, 2]` starting at index 0 with `curMax = 3`, `curMin = 3`, and `best = 3`.

At index 1 (`-2`), since `-2 < 0`, we swap `curMax` and `curMin` (both remain 3), then compute `curMax = max(-2, -6) = -2` and `curMin = min(-2, -6) = -6`; `best` stays `3`.

At index 2 (`-4`), `-4 < 0` swaps `curMax` to `-6` and `curMin` to `-2`. Updating yields `curMax = max(-4, (-6) * (-4)) = 24` and `curMin = min(-4, (-2) * (-4)) = -4`, lifting `best` to `24`. Finally at index 3 (`2`), no swap happens; `curMax = max(2, 48) = 48` and `curMin = min(2, -8) = -8`, raising `best` to `48`. The function returns `48`.

**Complexity**: `O(n)` / `O(1)` — A single linear scan performs O(1) arithmetic per element for O(n) time, while only three scalar variables are maintained for O(1) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def max_product(nums: list[int]) -> int:
    cur_max = nums[0]
    cur_min = nums[0]
    best = nums[0]
    for x in nums[1:]:
        if x < 0:
            cur_max, cur_min = cur_min, cur_max
        cur_max = max(x, cur_max * x)
        cur_min = min(x, cur_min * x)
        if cur_max > best:
            best = cur_max
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxProduct(nums) {
  let curMax = nums[0];
  let curMin = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    if (x < 0) {
      [curMax, curMin] = [curMin, curMax];
    }
    curMax = Math.max(x, curMax * x);
    curMin = Math.min(x, curMin * x);
    if (curMax > best) best = curMax;
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function maxProduct(nums: number[]): number {
  let curMax = nums[0];
  let curMin = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    if (x < 0) {
      [curMax, curMin] = [curMin, curMax];
    }
    curMax = Math.max(x, curMax * x);
    curMin = Math.min(x, curMin * x);
    if (curMax > best) best = curMax;
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int maxProduct(int[] nums) {
        int curMax = nums[0];
        int curMin = nums[0];
        int best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            int x = nums[i];
            if (x < 0) {
                int tmp = curMax;
                curMax = curMin;
                curMin = tmp;
            }
            curMax = Math.max(x, curMax * x);
            curMin = Math.min(x, curMin * x);
            best = Math.max(best, curMax);
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int curMax = nums[0];
        int curMin = nums[0];
        int best = nums[0];
        for (size_t i = 1; i < nums.size(); ++i) {
            int x = nums[i];
            if (x < 0) {
                swap(curMax, curMin);
            }
            curMax = max(x, curMax * x);
            curMin = min(x, curMin * x);
            best = max(best, curMax);
        }
        return best;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func maxProduct(nums []int) int {
	curMax, curMin, best := nums[0], nums[0], nums[0]
	for i := 1; i < len(nums); i++ {
		x := nums[i]
		if x < 0 {
			curMax, curMin = curMin, curMax
		}
		if curMax*x > x {
			curMax = curMax * x
		} else {
			curMax = x
		}
		if curMin*x < x {
			curMin = curMin * x
		} else {
			curMin = x
		}
		if curMax > best {
			best = curMax
		}
	}
	return best
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Does the swap trick still behave properly on inputs like [-2, 0, -1] with zeros?**

Yes, it handles zeros cleanly. At 0, both curMax and curMin become 0 and best becomes 0. At -1, swapping leaves both at 0, so curMax becomes max(-1, 0) = 0 (subarray [0, -1]) and curMin becomes -1 (subarray [-1]). If -3 follows next, swapping turns curMin = -1 into (-1) * (-3) = 3.

**Q: Can we write the transition without swapping curMax and curMin?**

Absolutely. Save prevMax = curMax first so updating curMax does not overwrite the value needed for curMin, then compute curMax = max(x, prevMax * x, curMin * x) and curMin = min(x, prevMax * x, curMin * x). Both versions are mathematically identical.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

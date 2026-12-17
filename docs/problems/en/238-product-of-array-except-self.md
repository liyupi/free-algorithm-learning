# #238 Product of Array Except Self (除自身以外数组的乘积)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/238-product-of-array-except-self?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/238-product-of-array-except-self?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/product-of-array-except-self/](https://leetcode.com/problems/product-of-array-except-self/)

Product of Array Except Self (LC 238) applies prefix-suffix decomposition without division. Filling the output array with left prefix products and multiplying in a running right suffix scalar achieves O(n) time and O(1) auxiliary space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | array | `O(n)` | `O(1)` |

## Original Summary

Given an integer array, build an output array where each slot `i` equals the product of all elements in the input except `nums[i]`. Division is strictly forbidden, and the solution must run in O(n) time.

Without the no-division rule, multiplying all numbers and dividing by `nums[i]`—with special handling for zeros—would be tempting. Without division, recomputing the remaining `n - 1` products per index degrades to O(n^2).

The clean linear-time idea splits every position's answer into two halves: the product of all elements strictly to the left of `i`, multiplied by the product of all elements strictly to the right of `i`. That mirrors prefix sums, just with multiplication instead of addition.

Better yet, we do not need separate `prefix` and `suffix` arrays. Since the output array does not count as extra space, we first fill `answer` from left to right so that `answer[i]` stores the prefix product before index `i` (starting with `answer[0] = 1`).

Then we sweep from right to left using a single scalar variable `suffix = 1`. At each index `i`, multiplying `answer[i]` by `suffix` combines the left and right products directly in place, and updating `suffix *= nums[i]` prepares the running suffix product for index `i - 1`. Zeros and negative numbers work automatically without any special cases.

## Fresh Dry-Run Example

Trace `[2, 3, 4, 5]`. In the left-to-right pass, `answer` collects prefix products: `answer[0] = 1`, `answer[1] = 2`, `answer[2] = 6`, `answer[3] = 24`, giving `[1, 2, 6, 24]`.

In the right-to-left pass starting with `suffix = 1`: at index `3`, `answer[3] = 24 * 1 = 24` and `suffix` becomes `5`; at index `2`, `answer[2] = 6 * 5 = 30` and `suffix` becomes `20`; at index `1`, `answer[1] = 2 * 20 = 40` and `suffix` becomes `60`; at index `0`, `answer[0] = 1 * 60 = 60`. The output is `[60, 40, 30, 24]`.

**Complexity**: `O(n)` / `O(1)` — One forward pass and one backward pass each visit every element once for O(n) time. Aside from the returned output array, only one running scalar `suffix` is allocated, giving O(1) extra space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def product_except_self(nums: List[int]) -> List[int]:
    n = len(nums)
    answer = [1] * n
    for i in range(1, n):
        answer[i] = answer[i - 1] * nums[i - 1]
    suffix = 1
    for i in range(n - 1, -1, -1):
        answer[i] *= suffix
        suffix *= nums[i]
    return answer
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function productExceptSelf(nums) {
  const n = nums.length;
  const answer = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    answer[i] = answer[i - 1] * nums[i - 1];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    answer[i] = answer[i] * suffix;
    suffix *= nums[i];
  }
  return answer;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function productExceptSelf(nums: number[]): number[] {
  const n = nums.length;
  const answer = new Array<number>(n).fill(1);
  for (let i = 1; i < n; i++) {
    answer[i] = answer[i - 1] * nums[i - 1];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    answer[i] = answer[i] * suffix;
    suffix *= nums[i];
  }
  return answer;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] answer = new int[n];
        answer[0] = 1;
        for (int i = 1; i < n; i++) {
            answer[i] = answer[i - 1] * nums[i - 1];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            answer[i] *= suffix;
            suffix *= nums[i];
        }
        return answer;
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
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        vector<int> answer(n, 1);
        for (int i = 1; i < n; i++) {
            answer[i] = answer[i - 1] * nums[i - 1];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            answer[i] *= suffix;
            suffix *= nums[i];
        }
        return answer;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func productExceptSelf(nums []int) []int {
	n := len(nums)
	answer := make([]int, n)
	answer[0] = 1
	for i := 1; i < n; i++ {
		answer[i] = answer[i-1] * nums[i-1]
	}
	suffix := 1
	for i := n - 1; i >= 0; i-- {
		answer[i] *= suffix
		suffix *= nums[i]
	}
	return answer
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Do we need special branches when the array contains one zero or multiple zeros?**

No special branches are needed. If only index `k` is zero, both its left prefix product and right suffix product exclude index `k`, producing the product of all non-zero elements, while every other position includes `nums[k]` on one side and becomes zero.

**Q: Can both passes be fused into a single loop computing prefix and suffix simultaneously?**

Yes—one loop can multiply `answer[i]` by a running `prefix` and `answer[n - 1 - i]` by a running `suffix`. Still, two separate linear passes have better cache prefetching and are much clearer to read and verify in an interview.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

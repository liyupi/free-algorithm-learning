# #53 Maximum Subarray (最大子数组和)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/maximum-subarray/](https://leetcode.com/problems/maximum-subarray/)

Maximum Subarray (LC 53) is the signature application of Kadane's algorithm. By deciding at each index whether to extend the running subarray or restart from the current element, it computes the largest non-empty subarray sum in O(n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | array | `O(n)` | `O(1)` |

![#53 Maximum Subarray Whiteboard](../../../assets/whiteboard/prob-max-subarray-en.jpg)

## Original Summary

Given an integer array containing positive and negative numbers, find a non-empty contiguous subarray whose elements produce the largest possible sum, and return that maximum sum.

Testing every start-end pair takes O(n^2) time even when accumulating sums incrementally. Kadane's algorithm shrinks that to a single linear pass by phrasing the problem as a simple one-dimensional dynamic program.

At each position `i`, ask one focused question: what is the largest sum of a contiguous subarray that must end right at `nums[i]`? You have only two options—either extend the best subarray ending at `i - 1` (giving `currentSum + nums[i]`), or discard the past and start fresh at `nums[i]`.

The choice is crystal clear: if `currentSum` from the previous step is negative, carrying it forward only drags down `nums[i]`, so starting fresh wins; if it is positive, extending wins. Therefore `currentSum = max(nums[i], currentSum + nums[i])`, and at every step we update the global maximum `best = max(best, currentSum)`.

Watch out for the all-negative edge case such as `[-8, -3, -5]`. Because the subarray must be non-empty, the answer is `-3`, not `0`. Initializing both `currentSum` and `best` to `nums[0]` and looping from index `1` handles negative arrays seamlessly.

## Fresh Dry-Run Example

Trace `[3, -5, 4, -1, 2, 1, -4, 2]`, initializing `currentSum = 3` and `best = 3`.

At `-5`, extending yields `-2` (better than `-5`), so `currentSum = -2` and `best` stays `3`. At `4`, starting fresh gives `4` while extending gives only `2`, so we drop the negative history: `currentSum = 4` and `best = 4`.

Continuing from there: `-1` gives `3`; `2` gives `5` (`best = 5`); `1` gives `6` (`best = 6`, matching `[4, -1, 2, 1]`); `-4` drops to `2`; and the final `2` rises to `4`. The global maximum returned is `6`.

**Complexity**: `O(n)` / `O(1)` — A single pass performs O(1) arithmetic per element for O(n) time. Because each DP state depends only on the previous index, rolling a single scalar variable replaces the DP table for O(1) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def max_sub_array(nums: List[int]) -> int:
    current_sum = nums[0]
    best = nums[0]
    for num in nums[1:]:
        current_sum = max(num, current_sum + num)
        if current_sum > best:
            best = current_sum
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxSubArray(nums) {
  let currentSum = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    if (currentSum > best) {
      best = currentSum;
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function maxSubArray(nums: number[]): number {
  let currentSum = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    if (currentSum > best) {
      best = currentSum;
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int maxSubArray(int[] nums) {
        int currentSum = nums[0];
        int best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            currentSum = Math.max(nums[i], currentSum + nums[i]);
            best = Math.max(best, currentSum);
        }
        return best;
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
    int maxSubArray(vector<int>& nums) {
        int currentSum = nums[0];
        int best = nums[0];
        for (int i = 1; i < static_cast<int>(nums.size()); i++) {
            currentSum = max(nums[i], currentSum + nums[i]);
            best = max(best, currentSum);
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

func maxSubArray(nums []int) int {
	currentSum := nums[0]
	best := nums[0]
	for i := 1; i < len(nums); i++ {
		if currentSum > 0 {
			currentSum += nums[i]
		} else {
			currentSum = nums[i]
		}
		if currentSum > best {
			best = currentSum
		}
	}
	return best
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How can we also return the start and end indices of the maximum subarray?**

Track a candidate start `tempStart` alongside `bestLeft` and `bestRight`. Whenever you restart at `i` (`currentSum < 0`), set `tempStart = i`; whenever `currentSum` beats `best`, record `bestLeft = tempStart` and `bestRight = i`.

**Q: Divide and conquer also solves this problem—when is it actually useful compared to Kadane?**

For a single static query, Kadane's O(n) time and O(1) space win easily. However, the four summary values combined in divide-and-conquer (total sum, max prefix, max suffix, max subarray) form the exact node structure needed by a Segment Tree for dynamic range queries and point updates.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

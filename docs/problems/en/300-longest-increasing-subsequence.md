# #300 Longest Increasing Subsequence (最长递增子序列)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/300-longest-increasing-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/300-longest-increasing-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/longest-increasing-subsequence/](https://leetcode.com/problems/longest-increasing-subsequence/)

Longest Increasing Subsequence runs optimally in O(n log n) time and O(n) space via patience sorting: maintain a sorted tails array storing the smallest ending value for each subsequence length, updating or extending it with binary search for every element.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | dp | `O(n log n)` | `O(n)` |

## Original Summary

Given an integer array nums, you may delete any number of elements without reordering the rest. Return the length of the longest strictly increasing subsequence. For [4, 2, 5, 3, 7, 1, 8], the subsequence [2, 3, 7, 8] has the maximum length of 4.

The standard dynamic programming approach defines $dp[i]$ as the length of the longest strictly increasing subsequence ending at index $i$, scanning every earlier $j < i$ with $nums[j] < nums[i]$ to update $dp[i] = \max(dp[i], dp[j] + 1)$. While clear and reliable, its $O(n^2)$ runtime struggles once arrays grow to tens of thousands of elements.

To break into $O(n \log n)$, ask which subsequence of a given length has the brightest future. Between two increasing subsequences of length 3—one ending in 7 and another ending in 3—the one ending in 3 is strictly better because every future number larger than 7 is also larger than 3, whereas values like 4, 5, or 6 can extend only the sequence ending in 3.

Capture that greedy insight with an array `tails`, where `tails[k]` stores the smallest possible ending value among all strictly increasing subsequences of length $k + 1$ discovered so far. Crucially, `tails` is always strictly sorted in ascending order: if a longer sequence ended with a smaller or equal value than a shorter one, truncating the longer sequence would contradict the minimality of the shorter tail.

Because `tails` stays sorted, each incoming value $x$ can use binary search to locate the first index `left` where `tails[left] >= x`. If `left` reaches the end of `tails`, $x$ extends the longest sequence found so far and gets appended; otherwise replacing `tails[left] = x` lowers the tail value for that length so later elements can attach more easily. After scanning all numbers, the length of `tails` equals the exact LIS length.

## Fresh Dry-Run Example

Let us trace `[4, 2, 5, 3, 7, 1, 8]` starting from `tails = []`.

Read `4`: append to get `[4]`. Read `2`: binary search finds index 0 (`4 >= 2`), replacing it to form `[2]`. Read `5`: larger than `2`, append to form `[2, 5]`.

Read `3`: binary search finds index 1 (`5 >= 3`), lowering that tail to `[2, 3]`. Read `7`: larger than `3`, append to get `[2, 3, 7]`. Read `1`: binary search finds index 0, replacing `2` to give `[1, 3, 7]`. Even though `[1, 3, 7]` is not an actual subsequence in order, its length stays 3 and it faithfully records the smallest tail for every length. Finally read `8`: append to get `[1, 3, 7, 8]`. The final length is `4`.

**Complexity**: `O(n log n)` / `O(n)` — Each of the n numbers performs one binary search over tails (at most n elements), taking O(n log n) total time. The tails array grows up to length n, taking O(n) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from bisect import bisect_left

def length_of_lis(nums: list[int]) -> int:
    tails: list[int] = []
    for num in nums:
        idx = bisect_left(tails, num)
        if idx == len(tails):
            tails.append(num)
        else:
            tails[idx] = num
    return len(tails)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lengthOfLIS(nums) {
  const tails = [];
  for (const num of nums) {
    let left = 0;
    let right = tails.length;
    while (left < right) {
      const mid = (left + right) >>> 1;
      if (tails[mid] < num) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    if (left === tails.length) {
      tails.push(num);
    } else {
      tails[left] = num;
    }
  }
  return tails.length;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function lengthOfLIS(nums: number[]): number {
  const tails: number[] = [];
  for (const num of nums) {
    let left = 0;
    let right = tails.length;
    while (left < right) {
      const mid = (left + right) >>> 1;
      if (tails[mid] < num) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    if (left === tails.length) {
      tails.push(num);
    } else {
      tails[left] = num;
    }
  }
  return tails.length;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int lengthOfLIS(int[] nums) {
        int[] tails = new int[nums.length];
        int size = 0;
        for (int num : nums) {
            int left = 0;
            int right = size;
            while (left < right) {
                int mid = left + (right - left) / 2;
                if (tails[mid] < num) {
                    left = mid + 1;
                } else {
                    right = mid;
                }
            }
            tails[left] = num;
            if (left == size) {
                size++;
            }
        }
        return size;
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
    int lengthOfLIS(vector<int>& nums) {
        vector<int> tails;
        tails.reserve(nums.size());
        for (int num : nums) {
            auto it = lower_bound(tails.begin(), tails.end(), num);
            if (it == tails.end()) {
                tails.push_back(num);
            } else {
                *it = num;
            }
        }
        return static_cast<int>(tails.size());
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func lengthOfLIS(nums []int) int {
	tails := make([]int, 0, len(nums))
	for _, num := range nums {
		left, right := 0, len(tails)
		for left < right {
			mid := left + (right-left)/2
			if tails[mid] < num {
				left = mid + 1
			} else {
				right = mid
			}
		}
		if left == len(tails) {
			tails = append(tails, num)
		} else {
			tails[left] = num
		}
	}
	return len(tails)
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Does the final tails array always represent an actual valid subsequence?**

Not necessarily. Overwriting an earlier slot with a smaller later number breaks original index order, though the length and minimum tails remain exact. To recover an actual subsequence, also store each slot's element index and a predecessor array to backtrack from the final tail.

**Q: What single change adapts the code to longest non-decreasing subsequence (allowing duplicates)?**

Switch the binary search from lower_bound (first element >= num) to upper_bound (first element > num) by changing the comparison from tails[mid] < num to tails[mid] <= num.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

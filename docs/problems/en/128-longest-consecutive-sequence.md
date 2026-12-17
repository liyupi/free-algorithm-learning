# #128 Longest Consecutive Sequence (最长连续序列)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/128-longest-consecutive-sequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/128-longest-consecutive-sequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/longest-consecutive-sequence/](https://leetcode.com/problems/longest-consecutive-sequence/)

Longest Consecutive Sequence (LC 128) achieves O(n) time without sorting by storing elements in a hash set and expanding upward only when `x - 1` is missing. Each number is checked at most twice, giving O(n) time and O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | hash | `O(n)` | `O(n)` |

## Original Summary

Given an unsorted array of integers, find the length of the longest sequence of consecutive integer values (each increasing by 1). The elements do not need to appear adjacent in the original array, and the algorithm must run in O(n) time.

Without a strict time limit, sorting the array and scanning for consecutive runs would solve the problem easily. However, comparison sorting takes O(n log n) time, which breaks the O(n) requirement.

To query consecutive neighbors in O(1) average time without sorting, we first insert every number into a hash set, which also removes duplicates automatically. Still, blindly counting upward (`x + 1`, `x + 2`, ...) from every number would re-walk the same chains repeatedly and degrade to O(n^2).

The key insight is to start counting only from the true beginning of a consecutive streak. A number `x` is the start of a streak if and only if `x - 1` is absent from the set. Whenever `x - 1` exists, `x` sits inside a chain that will already be counted from an earlier starter, so we skip it immediately. Because each number is visited at most once as a starter and at most once inside an inner `while` loop, the total work stays strictly O(n).

One subtle trap is iterating over the raw input array instead of the deduplicated hash set. If the input contains thousands of duplicate streak starters, iterating over the original array repeats the full streak scan for every duplicate copy. Iterating directly over the set avoids that trap and cleanly returns 0 for an empty input.

## Fresh Dry-Run Example

Take `[12, 5, 19, 6, 4, 7]`. First we build the set `{12, 5, 19, 6, 4, 7}` and inspect each unique value.

For `12`, `11` is absent, so we count upward, stop before `13`, and record length `1`. For `5`, `4` is in the set, so we skip it. For `19`, `18` is absent, giving length `1`. For `6`, `5` is in the set, so we skip it.

When we reach `4`, `3` is absent, so `4` launches a streak through `5`, `6`, and `7`, stopping at `8` for a length of `4`. Finally `7` is skipped because `6` is present. The algorithm returns `4`.

**Complexity**: `O(n)` / `O(n)` — Building the hash set takes O(n) time. Only the first element of each consecutive run enters the inner while loop, so every element in the set is traversed at most once by the inner loop, yielding O(n) total time and O(n) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def longest_consecutive(nums: List[int]) -> int:
    num_set = set(nums)
    longest = 0
    for num in num_set:
        if num - 1 not in num_set:
            current = num
            streak = 1
            while current + 1 in num_set:
                current += 1
                streak += 1
            longest = max(longest, streak)
    return longest
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function longestConsecutive(nums) {
  const numSet = new Set(nums);
  let longest = 0;
  for (const num of numSet) {
    if (!numSet.has(num - 1)) {
      let current = num;
      let streak = 1;
      while (numSet.has(current + 1)) {
        current++;
        streak++;
      }
      if (streak > longest) {
        longest = streak;
      }
    }
  }
  return longest;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function longestConsecutive(nums: number[]): number {
  const numSet = new Set<number>(nums);
  let longest = 0;
  for (const num of numSet) {
    if (!numSet.has(num - 1)) {
      let current = num;
      let streak = 1;
      while (numSet.has(current + 1)) {
        current++;
        streak++;
      }
      if (streak > longest) {
        longest = streak;
      }
    }
  }
  return longest;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> numSet = new HashSet<>();
        for (int num : nums) {
            numSet.add(num);
        }
        int longest = 0;
        for (int num : numSet) {
            if (!numSet.contains(num - 1)) {
                int current = num;
                int streak = 1;
                while (numSet.contains(current + 1)) {
                    current++;
                    streak++;
                }
                longest = Math.max(longest, streak);
            }
        }
        return longest;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <unordered_set>
#include <vector>
using namespace std;

class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> numSet(nums.begin(), nums.end());
        int longest = 0;
        for (int num : numSet) {
            if (!numSet.count(num - 1)) {
                int current = num;
                int streak = 1;
                while (numSet.count(current + 1)) {
                    current++;
                    streak++;
                }
                longest = max(longest, streak);
            }
        }
        return longest;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func longestConsecutive(nums []int) int {
	numSet := make(map[int]struct{}, len(nums))
	for _, num := range nums {
		numSet[num] = struct{}{}
	}
	longest := 0
	for num := range numSet {
		if _, hasPrev := numSet[num-1]; !hasPrev {
			current := num
			streak := 1
			for {
				if _, hasNext := numSet[current+1]; !hasNext {
					break
				}
				current++
				streak++
			}
			if streak > longest {
				longest = streak
			}
		}
	}
	return longest
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: There is a while loop inside a for loop—why is the total time complexity still O(n)?**

The guard `num - 1 not in numSet` blocks every non-starting number from entering the inner loop. Because disjoint consecutive streaks never share elements, each unique number is stepped over by the inner while loop at most once across the entire run, keeping total work O(n).

**Q: What goes wrong if I loop over the original array `nums` instead of the hash set?**

If the input contains many duplicate copies of a streak starter (for example, thousands of 1s followed by 2..10000), looping over `nums` re-walks the entire streak for every duplicate 1, causing O(n^2) time. Looping over the deduplicated set eliminates that risk.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

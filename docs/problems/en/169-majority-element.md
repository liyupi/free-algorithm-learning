# #169 Majority Element (多数元素)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/169-majority-element?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/169-majority-element?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/majority-element/](https://leetcode.com/problems/majority-element/)

Majority Element is solved optimally via Boyer-Moore Voting in O(n) time and O(1) space. Tracking a single candidate and net vote count cancels opposing pairs until the strictly-over-half majority element remains.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | tricks | `O(n)` | `O(1)` |

## Original Summary

Given an integer array nums of length n that is guaranteed to contain a majority element appearing strictly more than n / 2 times, find and return it in O(n) time and O(1) space. For [5, 2, 5, 5, 3, 5, 2], 5 appears 4 out of 7 times and is returned.

Counting with a hash map takes $O(n)$ space, and sorting to pick `nums[n / 2]` takes $O(n \log n)$ time. To achieve both $O(n)$ time and $O(1)$ space simultaneously, use the Boyer-Moore Voting Algorithm.

Picture the algorithm as a pairing cancellation game. Because the majority element occupies strictly more than half of the array, even if every single non-majority element pairs up against one copy of the majority element and both leave the room, at least one copy of the majority element will remain standing at the end. Whenever two non-majority elements cancel each other out instead, the majority element's margin only grows stronger.

In code, maintain just two scalars: the current `candidate` and its lead `votes`, both starting at `0`. As you iterate through `nums`, whenever `votes === 0`, adopt the current number as the new `candidate`. Then increment `votes` by 1 if `num === candidate`, or decrement `votes` by 1 otherwise. Since a majority element is guaranteed to exist, the survivor stored in `candidate` after one linear pass is always the exact answer.

## Fresh Dry-Run Example

Let us trace `[5, 2, 5, 5, 3, 5, 2]` starting from `candidate = 0, votes = 0`.

At `5`: `votes == 0` sets `candidate = 5`, then `votes = 1`. At `2`: differs from `5`, so `votes = 0`.

At `5`: `votes == 0` sets `candidate = 5`, `votes = 1`. At `5`: matches, so `votes = 2`. At `3`: differs, so `votes = 1`.

At `5`: matches, lifting `votes = 2`. At the final `2`: differs, leaving `votes = 1` with `candidate = 5`. The function returns `5`.

**Complexity**: `O(n)` / `O(1)` — A single pass inspects each element in O(1) time for O(n) total time, storing only candidate and votes for O(1) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def majority_element(nums: list[int]) -> int:
    candidate = 0
    votes = 0
    for num in nums:
        if votes == 0:
            candidate = num
        votes += 1 if num == candidate else -1
    return candidate
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function majorityElement(nums) {
  let candidate = 0;
  let votes = 0;
  for (const num of nums) {
    if (votes === 0) {
      candidate = num;
    }
    votes += num === candidate ? 1 : -1;
  }
  return candidate;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function majorityElement(nums: number[]): number {
  let candidate = 0;
  let votes = 0;
  for (const num of nums) {
    if (votes === 0) {
      candidate = num;
    }
    votes += num === candidate ? 1 : -1;
  }
  return candidate;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int majorityElement(int[] nums) {
        int candidate = 0;
        int votes = 0;
        for (int num : nums) {
            if (votes == 0) {
                candidate = num;
            }
            votes += (num == candidate) ? 1 : -1;
        }
        return candidate;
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
    int majorityElement(vector<int>& nums) {
        int candidate = 0;
        int votes = 0;
        for (int num : nums) {
            if (votes == 0) {
                candidate = num;
            }
            votes += (num == candidate) ? 1 : -1;
        }
        return candidate;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func majorityElement(nums []int) int {
	candidate, votes := 0, 0
	for _, num := range nums {
		if votes == 0 {
			candidate = num
		}
		if num == candidate {
			votes++
		} else {
			votes--
		}
	}
	return candidate
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: What if the array is not guaranteed to have a majority element?**

Add one linear verification pass counting how many times the final candidate actually appears, returning it only if its count exceeds n / 2. Time remains O(n) and space remains O(1).

**Q: Can Boyer-Moore voting generalize to finding all elements appearing more than n / 3 times?**

Yes. At most 2 elements can exceed n / 3 occurrences, so track two candidates and two vote counts, decrementing both when encountering a third distinct value, followed by a verification pass.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

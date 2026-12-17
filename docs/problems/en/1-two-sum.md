# #1 Two Sum (两数之和)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/two-sum/](https://leetcode.com/problems/two-sum/)

Two Sum (LC 1) is the classic hash-map trade-off between space and time. By storing seen value-to-index pairs in a single pass and checking for the complement in O(1) average time, it reduces time complexity from O(n^2) to O(n) using O(n) extra space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | hash | `O(n)` | `O(n)` |

![#1 Two Sum Whiteboard](../../../assets/whiteboard/prob-two-sum-en.jpg)

## Original Summary

Given an unsorted list of integers and a target sum, find two distinct positions whose values add up to that target and return their indices. Each valid input is guaranteed to have exactly one matching pair, and the same element cannot be used twice.

The first instinct for most learners is to run a nested loop that checks every possible pair of numbers. While easy to write, testing every combination grows quadratically as the input scales, turning a simple lookup into a sluggish scan on large arrays.

Look closely at what the inner loop actually asks: given the current value, does the needed complement (`target - current`) exist anywhere else in the array? Instead of re-scanning the array over and over, we can keep a hash map that remembers every number we have already visited along with its index.

With that lookup table in hand, a single left-to-right pass finishes the job. At each position, we compute the complement and check whether the hash map already holds it. If it does, we immediately return the stored index and the current index; otherwise, we record the current value and index in the map and move forward.

Checking the map before inserting the current element also handles tricky edge cases cleanly. For instance, if the target is 10 and the current value is 5, inserting first would falsely match that 5 with itself. By querying first and storing second, duplicate values only pair when two distinct indices truly hold them, and negative numbers require no special handling at all.

## Fresh Dry-Run Example

Let us trace the array `[4, 9, 13, 6]` with target `15`, starting with an empty hash map. At index `0`, the value is `4`, so we look for `15 - 4 = 11`. It is not in the map, so we store `4 -> 0`.

At index `1`, the value is `9` and the complement is `6`. The map still does not contain `6`, so we store `9 -> 1`. At index `2`, the value is `13` and the complement is `2`, which also misses, so we store `13 -> 2`.

Finally at index `3`, the value is `6` and the complement is `15 - 6 = 9`. The map immediately returns index `1` for `9`, so we return `[1, 3]`, and indeed `9 + 6 = 15`.

**Complexity**: `O(n)` / `O(n)` — Each element is visited at most once, and each hash map lookup or insertion takes O(1) average time, giving O(n) total time. In the worst case the map stores up to n - 1 elements, requiring O(n) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def two_sum(nums: List[int], target: int) -> List[int]:
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    const prevIndex = seen.get(need);
    if (prevIndex !== undefined) {
      return [prevIndex, i];
    }
    seen.set(nums[i], i);
  }
  return [];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) {
                return new int[] { seen.get(need), i };
            }
            seen.put(nums[i], i);
        }
        return new int[0];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < static_cast<int>(nums.size()); i++) {
            int need = target - nums[i];
            auto it = seen.find(need);
            if (it != seen.end()) {
                return {it->second, i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func twoSum(nums []int, target int) []int {
	seen := make(map[int]int, len(nums))
	for i, num := range nums {
		need := target - num
		if j, ok := seen[need]; ok {
			return []int{j, i}
		}
		seen[num] = i
	}
	return nil
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why not sort the array first and use two pointers instead?**

Sorting changes the original indices, which the problem asks us to return. Even if you pair values with original indices before sorting, it takes O(n log n) time, whereas a hash map solves it in O(n) time with cleaner code.

**Q: If duplicate numbers appear in the array, could overwriting the earlier index miss the answer?**

No. If the two duplicates themselves form the answer, querying before inserting catches the first index immediately when the second copy arrives. Otherwise, at most one copy participates in the unique answer, so keeping the latest index still pairs validly with its complement later.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

# #560 Subarray Sum Equals K (和为 K 的子数组)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/subarray-sum-equals-k/](https://leetcode.com/problems/subarray-sum-equals-k/)

Subarray Sum Equals K (LC 560) is the cornerstone prefix-sum-plus-hash-map pattern. Because negative values break sliding windows, rewriting subarray sums as `prefix[i] - prefix[j] = k` and counting past prefix sums in a hash map solves it in O(n) time and O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | substring | `O(n)` | `O(n)` |

## Original Summary

Given an integer array that may include positive numbers, zeros, and negative numbers along with a target integer `k`, count the total number of non-empty contiguous subarrays whose elements sum to `k`.

Learners fresh from sliding window exercises often reach for two pointers here, yet negative numbers and zeros immediately break monotonicity: expanding the window does not guarantee a larger sum, and shrinking does not guarantee a smaller sum. Meanwhile, checking all start-end pairs takes O(n^2) time.

The right tool for arbitrary-sign subarray sums is a prefix sum combined with a hash map. Let `prefix[i]` be the running sum from index `0` through `i`. Then the sum of any contiguous subarray `(j, i]` equals `prefix[i] - prefix[j]`. Setting that equal to `k` rearranges to `prefix[j] = prefix[i] - k`.

That single algebraic rewrite turns the problem into a counting version of Two Sum. As we sweep through the array updating `prefix`, a hash map tracks how many times each earlier prefix sum has appeared. At each element, we add `prefixCount[prefix - k]` to our answer—representing every valid subarray ending right here—and then increment `prefixCount[prefix]`.

Two subtle details keep the code bug-free. First, seed the map with `{0: 1}` before the loop so subarrays starting at index `0` whose running sum equals `k` find a matching empty prefix of sum `0`. Second, always query `prefix - k` before incrementing `prefixCount[prefix]`; doing it in the opposite order would wrongly match the current index against itself whenever `k === 0`.

## Fresh Dry-Run Example

Trace `[2, -1, 3, -2, 2]` with `k = 2`, initializing `map = {0: 1}`, `prefix = 0`, and `count = 0`.

At `2`, `prefix = 2`; `prefix - k = 0` occurs `1` time, so `count = 1` (`[2]`) and `map` adds `2:1`. At `-1`, `prefix = 1`; `-1` misses and `map` adds `1:1`. At `3`, `prefix = 4`; `4 - 2 = 2` occurs `1` time, so `count = 2` (`[-1, 3]`) and `map` adds `4:1`.

At `-2`, `prefix = 2`; `0` occurs `1` time, so `count = 3` (`[2, -1, 3, -2]`) and `map[2]` rises to `2`. Finally at `2`, `prefix = 4`; `2` now occurs `2` times, lifting `count` to `5` (counting both `[-1, 3, -2, 2]` and `[2]`). The answer is `5`.

**Complexity**: `O(n)` / `O(n)` — The array is scanned once with O(1) average hash map operations per element, taking O(n) time. In the worst case every prefix sum is distinct, so the map stores up to n + 1 entries for O(n) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict
from typing import List

def subarray_sum(nums: List[int], k: int) -> int:
    prefix_count = defaultdict(int)
    prefix_count[0] = 1
    prefix = 0
    count = 0
    for num in nums:
        prefix += num
        count += prefix_count[prefix - k]
        prefix_count[prefix] += 1
    return count
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function subarraySum(nums, k) {
  const prefixCount = new Map();
  prefixCount.set(0, 1);
  let prefix = 0;
  let count = 0;
  for (const num of nums) {
    prefix += num;
    const hit = prefixCount.get(prefix - k);
    if (hit !== undefined) {
      count += hit;
    }
    prefixCount.set(prefix, (prefixCount.get(prefix) || 0) + 1);
  }
  return count;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function subarraySum(nums: number[], k: number): number {
  const prefixCount = new Map<number, number>();
  prefixCount.set(0, 1);
  let prefix = 0;
  let count = 0;
  for (const num of nums) {
    prefix += num;
    const hit = prefixCount.get(prefix - k);
    if (hit !== undefined) {
      count += hit;
    }
    prefixCount.set(prefix, (prefixCount.get(prefix) ?? 0) + 1);
  }
  return count;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0, 1);
        int prefix = 0;
        int count = 0;
        for (int num : nums) {
            prefix += num;
            count += prefixCount.getOrDefault(prefix - k, 0);
            prefixCount.put(prefix, prefixCount.getOrDefault(prefix, 0) + 1);
        }
        return count;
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
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<int, int> prefixCount;
        prefixCount[0] = 1;
        int prefix = 0;
        int count = 0;
        for (int num : nums) {
            prefix += num;
            auto it = prefixCount.find(prefix - k);
            if (it != prefixCount.end()) {
                count += it->second;
            }
            prefixCount[prefix]++;
        }
        return count;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func subarraySum(nums []int, k int) int {
	prefixCount := map[int]int{0: 1}
	prefix := 0
	count := 0
	for _, num := range nums {
		prefix += num
		if hit, ok := prefixCount[prefix-k]; ok {
			count += hit
		}
		prefixCount[prefix]++
	}
	return count
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why must we initialize the map with `{0: 1}`, and what breaks if we omit it?**

Without `{0: 1}`, every valid subarray starting right at index `0` would be missed, because there is no earlier array index before `0` to provide the prefix sum `0`. Seeding `{0: 1}` represents that empty prefix before the array starts.

**Q: If all numbers were guaranteed to be strictly positive, would we still need a hash map?**

With strictly positive numbers, the window sum becomes monotonic, so a two-pointer sliding window achieves O(1) space. As soon as zeros or negative values can appear, prefix sum plus a hash map is the reliable linear-time approach.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

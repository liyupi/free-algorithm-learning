# #416 Partition Equal Subset Sum (分割等和子集)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/partition-equal-subset-sum/](https://leetcode.com/problems/partition-equal-subset-sum/)

Partition Equal Subset Sum reduces to 0/1 knapsack feasibility with capacity total / 2. Using a 1D boolean array updated backward from target down to num guarantees each number is used at most once, running in O(n * target) time and O(target) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | dp | `O(n * target)` | `O(target)` |

![#416 Partition Equal Subset Sum Whiteboard](../../../assets/whiteboard/knapsack-en.jpg)

## Original Summary

Given a non-empty array nums of positive integers, determine whether you can split all elements into two disjoint subsets having the exact same sum. For [2, 3, 5, 4], splitting into [3, 4] and [2, 5] gives sum 7 on both sides and returns true.

Start by summing all numbers in `nums` into `total`. If `total` is odd, splitting into two equal integer sums is mathematically impossible and we can immediately return `false`. When `total` is even, the problem transforms directly into a classic 0/1 knapsack feasibility question: can we select a subset of items whose weights add up to exact capacity `target = total / 2`? Once one subset hits half the total, the remaining elements automatically sum to the other half.

Checking every subset recursively takes $O(2^n)$ time. With 0/1 knapsack dynamic programming, define a 1D boolean table $dp[s]$ telling whether sum $s$ can be formed using the numbers processed so far. Start with $dp[0] = true$ (empty subset) and all other entries `false`.

When introducing each number `num`, any capacity $s \ge num$ becomes reachable if either $dp[s]$ was already true or $dp[s - num]$ was true before considering `num`.

The single most important detail in 1D 0/1 knapsack is loop direction: the inner loop over $s$ MUST run backward from `target` down to `num`. Scanning forward would allow `num` to update $dp[s - num]$ and then reuse that updated entry to set $dp[s]$ within the same iteration, illegally counting `num` multiple times. Scanning backward guarantees $dp[s - num]$ still reflects the previous item's state. As soon as $dp[target]$ turns true, we can return early.

## Fresh Dry-Run Example

Let us trace `nums = [2, 3, 5, 4]`. The total sum is `14`, so `target = 7`. Initially only `dp[0] = true`, meaning reachable sums are `{0}`.

After processing `2` backward from `7` down to `2`, `dp[2]` becomes true from `dp[0]`, expanding reachable sums to `{0, 2}`.

After processing `3` backward from `7` down to `3`, `dp[5]` turns true from `dp[2]` and `dp[3]` turns true from `dp[0]`, giving `{0, 2, 3, 5}`.

Next we process `5` backward starting right at `s = 7`: `dp[7 - 5] = dp[2]` is true! Immediately `dp[7]` flips to `true` (corresponding to `2 + 5 = 7`, leaving `3 + 4 = 7`), allowing an immediate early return of `true`.

**Complexity**: `O(n * target)` / `O(target)` — With n elements and target = total / 2, the outer loop covers n numbers and the inner loop checks up to target sums, giving O(n * target) time. The compressed 1D boolean array uses O(target) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2 != 0:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for num in nums:
        if num > target:
            return False
        for s in range(target, num - 1, -1):
            if dp[s - num]:
                dp[s] = True
        if dp[target]:
            return True
    return dp[target]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function canPartition(nums) {
  let total = 0;
  for (const num of nums) total += num;
  if (total % 2 !== 0) return false;
  const target = total / 2;
  const dp = new Array(target + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    if (num > target) return false;
    for (let s = target; s >= num; s--) {
      if (dp[s - num]) dp[s] = true;
    }
    if (dp[target]) return true;
  }
  return dp[target];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function canPartition(nums: number[]): boolean {
  let total = 0;
  for (const num of nums) total += num;
  if (total % 2 !== 0) return false;
  const target = total / 2;
  const dp: boolean[] = new Array(target + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    if (num > target) return false;
    for (let s = target; s >= num; s--) {
      if (dp[s - num]) dp[s] = true;
    }
    if (dp[target]) return true;
  }
  return dp[target];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public boolean canPartition(int[] nums) {
        int total = 0;
        for (int num : nums) {
            total += num;
        }
        if (total % 2 != 0) {
            return false;
        }
        int target = total / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int num : nums) {
            if (num > target) {
                return false;
            }
            for (int s = target; s >= num; s--) {
                if (dp[s - num]) {
                    dp[s] = true;
                }
            }
            if (dp[target]) {
                return true;
            }
        }
        return dp[target];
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
    bool canPartition(vector<int>& nums) {
        int total = 0;
        for (int num : nums) total += num;
        if (total % 2 != 0) return false;
        int target = total / 2;
        vector<bool> dp(target + 1, false);
        dp[0] = true;
        for (int num : nums) {
            if (num > target) return false;
            for (int s = target; s >= num; --s) {
                if (dp[s - num]) dp[s] = true;
            }
            if (dp[target]) return true;
        }
        return dp[target];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func canPartition(nums []int) bool {
	total := 0
	for _, num := range nums {
		total += num
	}
	if total%2 != 0 {
		return false
	}
	target := total / 2
	dp := make([]bool, target+1)
	dp[0] = true
	for _, num := range nums {
		if num > target {
			return false
		}
		for s := target; s >= num; s-- {
			if dp[s-num] {
				dp[s] = true
			}
		}
		if dp[target] {
			return true
		}
	}
	return dp[target]
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why can we return false immediately if any single number exceeds target?**

Since every number is positive, whichever subset receives a value greater than total / 2 will strictly exceed half the total, making equal partitioning impossible.

**Q: How does bitset optimization speed up this 0/1 knapsack in Python or C++?**

Pack the boolean array into a bitmask where bit s indicates whether sum s is reachable. Processing num reduces the entire inner loop to a single bit-parallel shift and OR: bits |= (bits << num), cutting constant factors dramatically.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

# #45 Jump Game II (跳跃游戏 II)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/45-jump-game-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/45-jump-game-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/jump-game-ii/](https://leetcode.com/problems/jump-game-ii/)

Jump Game II models jumps as implicit BFS levels: track the current jump's boundary currentEnd and the farthest index reachable for the next jump, incrementing jumps whenever i reaches currentEnd in O(n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | greedy | `O(n)` | `O(1)` |

## Original Summary

Given an array of non-negative integers representing maximum jump lengths from each index and guaranteed to be reachable from index 0, find the minimum number of jumps needed to reach the final index.

Whereas Jump Game only asks for reachability, Jump Game II demands the fewest jumps. Dynamic programming—computing dp[i] from all earlier indices that can reach i—takes O(n²) time and O(n) space.

A cleaner greedy insight views the array as implicit BFS levels, solving it in O(n) time and O(1) space. Think of each jump as defining a reachable band ending at currentEnd. While scanning every position inside the active band, we do not commit prematurely to a landing spot; instead we inspect all candidates and track farthest = Math.max(farthest, i + nums[i]), the furthest reach achievable with one additional jump.

The moment our index i reaches the boundary currentEnd, we have finished surveying every candidate in the current jump level. We increment jumps by 1 and advance the next level's boundary to currentEnd = farthest.

Watch the single most common off-by-one trap in this problem: the loop must stop at n - 2, strictly before the final index n - 1. If currentEnd lands right on n - 1, we have already arrived at the goal; iterating onto i = n - 1 would falsely trigger i === currentEnd one extra time and overcount by 1.

## Fresh Dry-Run Example

Let us trace nums = [2, 3, 1, 2, 4] (n = 5), looping i from 0 through n - 2 = 3. Start with jumps = 0, currentEnd = 0, and farthest = 0.

At i = 0 (value 2), farthest becomes max(0, 0 + 2) = 2. Since i === currentEnd (0), we take jump 1: jumps = 1 and currentEnd = 2 (covering indices 1 and 2).

At i = 1 (value 3), farthest expands to max(2, 1 + 3) = 4. We have not yet reached currentEnd = 2, so we keep scanning.

At i = 2 (value 1), 2 + 1 = 3 does not beat farthest = 4. Now i === currentEnd (2), completing level 1 and triggering jump 2: jumps = 2 and currentEnd = 4. At i = 3 (value 2), farthest becomes 5 while i !== currentEnd (4), so jumps remains 2. The loop ends after i = 3 and returns 2 (path 0 -> 1 -> 4).

**Complexity**: `O(n)` / `O(1)` — A single loop sweeps from 0 to n - 2 with O(1) work per element for O(n) time, using only three scalar integers for O(1) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def jump(nums: list[int]) -> int:
    jumps = 0
    current_end = 0
    farthest = 0

    for i in range(len(nums) - 1):
        if i + nums[i] > farthest:
            farthest = i + nums[i]
        if i == current_end:
            jumps += 1
            current_end = farthest
    return jumps
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function jump(nums) {
  let jumps = 0;
  let currentEnd = 0;
  let farthest = 0;

  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === currentEnd) {
      jumps++;
      currentEnd = farthest;
    }
  }
  return jumps;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function jump(nums: number[]): number {
  let jumps = 0;
  let currentEnd = 0;
  let farthest = 0;

  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === currentEnd) {
      jumps++;
      currentEnd = farthest;
    }
  }
  return jumps;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int jump(int[] nums) {
        int jumps = 0;
        int currentEnd = 0;
        int farthest = 0;

        for (int i = 0; i < nums.length - 1; i++) {
            farthest = Math.max(farthest, i + nums[i]);
            if (i == currentEnd) {
                jumps++;
                currentEnd = farthest;
            }
        }
        return jumps;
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
    int jump(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        int jumps = 0;
        int currentEnd = 0;
        int farthest = 0;

        for (int i = 0; i < n - 1; ++i) {
            farthest = max(farthest, i + nums[i]);
            if (i == currentEnd) {
                ++jumps;
                currentEnd = farthest;
            }
        }
        return jumps;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func jump(nums []int) int {
	jumps := 0
	currentEnd := 0
	farthest := 0

	for i := 0; i < len(nums)-1; i++ {
		if i+nums[i] > farthest {
			farthest = i + nums[i]
		}
		if i == currentEnd {
			jumps++
			currentEnd = farthest
		}
	}
	return jumps
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why does greedily maximizing the farthest reach per jump always minimize total jumps?**

By an exchange argument, no valid sequence of k jumps can ever reach past the maximum boundary R_k discovered greedily. Because a larger reachable prefix strictly contains every candidate starting point available to any shorter prefix, maximizing reach at every layer never sacrifices future options.

**Q: How would we adapt the code if the end index were NOT guaranteed to be reachable (returning -1)?**

Inside the if (i === currentEnd) block, simply check if farthest <= i before advancing: if the farthest reachable index cannot move strictly past i, we are stuck and return -1.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

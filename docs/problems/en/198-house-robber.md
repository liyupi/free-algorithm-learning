# #198 House Robber (打家劫舍)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/house-robber/](https://leetcode.com/problems/house-robber/)

House Robber is a classic take-or-skip 1D DP problem governed by dp[i] = max(dp[i - 1], dp[i - 2] + nums[i]). Tracking the last two states with two rolling variables runs in O(n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | dp | `O(n)` | `O(1)` |

## Original Summary

A row of stores along a street each holds a non-negative amount of cash given by nums. Because neighboring stores share an alarm, you cannot pick two adjacent positions. Compute the maximum total cash you can collect. For [4, 1, 2, 9, 3], picking indices 0 and 3 yields 13.

A common first instinct is to sum all even indices, sum all odd indices, and take the larger total. One tiny counterexample like `[4, 1, 2, 9, 3]` breaks that greedy shortcut right away: the best plan skips two consecutive middle stores so it can pair index 0 (`4`) with index 3 (`9`) for `13`.

Enumerating every valid subset takes exponential time, so we turn to dynamic programming to capture the binary choice at each position. Let $dp[i]$ represent the maximum total cash obtainable from stores $0$ through $i$.

Standing in front of store $i$, you face exactly two legal decisions. You can skip store $i$ and carry forward the best total from the previous prefix, which is $dp[i - 1]$. Alternatively, you can take store $i$'s cash $nums[i]$, which forces you to skip store $i - 1$ and build on top of $dp[i - 2]$, giving $dp[i - 2] + nums[i]$. Taking the better of those two choices produces the clean transition $dp[i] = \max(dp[i - 1], dp[i - 2] + nums[i])$.

Just like Climbing Stairs, every step depends only on the prior two states. Initializing two rolling scalars `prev2 = 0` and `prev1 = 0` and updating `curr = max(prev1, prev2 + money)` across the array shrinks auxiliary memory to $O(1)$ and gracefully handles empty or single-element arrays without special branches.

## Fresh Dry-Run Example

Let us trace `[4, 1, 2, 9, 3]` starting from `prev2 = 0` and `prev1 = 0`.

At index 0 (value 4), comparing `0` against `0 + 4` gives `4`, so `prev2 = 0, prev1 = 4`. At index 1 (value 1), skipping keeps `4` while taking gives `0 + 1 = 1`, so `prev2 = 4, prev1 = 4`. At index 2 (value 2), taking gives `4 + 2 = 6`, beating `4`, so `prev2 = 4, prev1 = 6`.

At index 3 (value 9), taking produces `prev2 + 9 = 4 + 9 = 13`, far ahead of `6`, automatically skipping both middle stores; the window shifts to `prev2 = 6, prev1 = 13`. Finally at index 4 (value 3), taking yields `6 + 3 = 9 < 13`, so we keep `13`. The function returns `13`.

**Complexity**: `O(n)` / `O(1)` — The algorithm scans the array once with O(1) work per element, giving O(n) time. Only two rolling state variables are stored, giving O(1) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def rob(nums: list[int]) -> int:
    prev2 = 0
    prev1 = 0
    for money in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + money)
    return prev1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function rob(nums) {
  let prev2 = 0;
  let prev1 = 0;
  for (const money of nums) {
    const curr = Math.max(prev1, prev2 + money);
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function rob(nums: number[]): number {
  let prev2 = 0;
  let prev1 = 0;
  for (const money of nums) {
    const curr = Math.max(prev1, prev2 + money);
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int rob(int[] nums) {
        int prev2 = 0;
        int prev1 = 0;
        for (int money : nums) {
            int curr = Math.max(prev1, prev2 + money);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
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
    int rob(vector<int>& nums) {
        int prev2 = 0;
        int prev1 = 0;
        for (int money : nums) {
            int curr = max(prev1, prev2 + money);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func rob(nums []int) int {
	prev2, prev1 := 0, 0
	for _, money := range nums {
		curr := prev1
		if prev2+money > curr {
			curr = prev2 + money
		}
		prev2 = prev1
		prev1 = curr
	}
	return prev1
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: What if the stores are arranged in a circle (House Robber II)?**

In a circle, index 0 and index n - 1 cannot both be picked. Split the problem into two linear runs—one on [0, n - 2] and one on [1, n - 1]—and return the maximum of both (handling n == 1 separately).

**Q: Does this recurrence still work if nums can contain negative values?**

Yes. Because prev2 and prev1 start at 0 and skipping the current store is always allowed, a negative value makes prev2 + money smaller than prev1 and gets skipped automatically.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

# #55 Jump Game (跳跃游戏)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/55-jump-game?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/55-jump-game?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/jump-game/](https://leetcode.com/problems/jump-game/)

Jump Game tracks the farthest reachable index maxReach greedily in one pass: whenever the current index stays within maxReach, expand it with i + nums[i], deciding reachability in O(n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | greedy | `O(n)` | `O(1)` |

## Original Summary

Given an array of non-negative integers where each element specifies your maximum jump length from that index, determine whether you can reach the final index starting from index 0.

Seeing that you may jump anywhere from 1 to nums[i] steps often nudges candidates toward backtracking paths or an O(n²) DP array marking reachable cells. Yet the problem never asks for a specific jump sequence—only whether the finish line is reachable.

Shift focus from individual paths to the **contiguous reachable frontier**. Because you can stop at any distance up to nums[i], if you can reach index maxReach, every index from 0 through maxReach is reachable as well. There are never hidden islands beyond an unreachable gap.

That turns the whole task into maintaining one scalar variable maxReach, initialized to 0. As index i walks left to right, first check if i > maxReach: if so, we have hit an uncrossable chasm and cannot even step onto index i, so return false immediately.

Otherwise index i is reachable, so we extend our frontier via maxReach = Math.max(maxReach, i + nums[i]). The instant maxReach reaches or passes the final index n - 1, victory is guaranteed and we can exit early with true.

## Fresh Dry-Run Example

First trace the reachable input [2, 1, 3, 0, 2] (last index 4) with maxReach = 0. At i = 0, maxReach becomes max(0, 0 + 2) = 2. At i = 1, maxReach stays max(2, 1 + 1) = 2. At i = 2, i <= 2 holds and 2 + 3 = 5 >= 4, so the function returns true immediately without inspecting the rest.

Now trace the unreachable input [2, 1, 0, 4] (last index 3). At i = 0, maxReach = 2. At i = 1, maxReach stays 2. At i = 2, nums[2] = 0 leaves maxReach stuck at 2. Moving to i = 3 violates i <= maxReach (3 > 2), so the function immediately returns false.

**Complexity**: `O(n)` / `O(1)` — The loop inspects each index at most once with O(1) work, running in O(n) time and O(1) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def can_jump(nums: list[int]) -> bool:
    max_reach = 0
    last = len(nums) - 1

    for i, step in enumerate(nums):
        if i > max_reach:
            return False
        if i + step > max_reach:
            max_reach = i + step
        if max_reach >= last:
            return True
    return True
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function canJump(nums) {
  let maxReach = 0;
  const last = nums.length - 1;

  for (let i = 0; i <= last; i++) {
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
    if (maxReach >= last) return true;
  }
  return true;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function canJump(nums: number[]): boolean {
  let maxReach = 0;
  const last = nums.length - 1;

  for (let i = 0; i <= last; i++) {
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
    if (maxReach >= last) return true;
  }
  return true;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public boolean canJump(int[] nums) {
        int maxReach = 0;
        int last = nums.length - 1;

        for (int i = 0; i <= last; i++) {
            if (i > maxReach) return false;
            maxReach = Math.max(maxReach, i + nums[i]);
            if (maxReach >= last) return true;
        }
        return true;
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
    bool canJump(vector<int>& nums) {
        int maxReach = 0;
        int last = static_cast<int>(nums.size()) - 1;

        for (int i = 0; i <= last; ++i) {
            if (i > maxReach) return false;
            maxReach = max(maxReach, i + nums[i]);
            if (maxReach >= last) return true;
        }
        return true;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func canJump(nums []int) bool {
	maxReach := 0
	last := len(nums) - 1

	for i, step := range nums {
		if i > maxReach {
			return false
		}
		if i+step > maxReach {
			maxReach = i + step
		}
		if maxReach >= last {
			return true
		}
	}
	return true
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why does the single-element array [0] return true instead of false?**

Because index 0 is already the final index (n - 1 = 0)—no jump is required. On i = 0, i <= maxReach holds and maxReach >= last triggers immediately, returning true.

**Q: How does backward greedy (tracking the leftmost good index) compare with the forward maxReach scan?**

Scanning backward sets goal = n - 1 and shifts goal = i whenever i + nums[i] >= goal, finishing with goal == 0. Both are O(n) time and O(1) space, though the forward maxReach view allows early exits and extends directly to Jump Game II.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

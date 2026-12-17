# #287 Find the Duplicate Number (寻找重复数)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/287-find-the-duplicate-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/287-find-the-duplicate-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/find-the-duplicate-number/](https://leetcode.com/problems/find-the-duplicate-number/)

Find the Duplicate Number models the array as an implicit linked list i -> nums[i] where the repeated value forms the cycle entrance. Floyd's two-phase Tortoise and Hare algorithm locates that entrance in O(n) time and O(1) space without mutating nums.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | tricks | `O(n)` | `O(1)` |

## Original Summary

Given a read-only array nums containing n + 1 integers where each integer lies in the range [1, n], exactly one number repeats (twice or more). Find that duplicate without modifying nums, using O(n) time and O(1) extra space. For [2, 4, 1, 3, 2], the duplicate is 2.

This problem intentionally closes off every usual shortcut: a hash set violates $O(1)$ space, sorting or sign-flipping violates read-only input, and the duplicate may appear three or more times, breaking sum or XOR differences. The breakthrough comes from noticing the link between array indices and values.

Because `nums` has $n + 1$ slots indexed $0 \dots n$ and every stored value lies in $1 \dots n$, every entry acts as a valid next index. Treat each index $u$ as a node with outgoing pointer `u -> nums[u]`, turning the array into an implicit linked list.

Two structural properties follow immediately. First, since no value equals `0`, index `0` has in-degree zero and sits safely outside any cycle as our starting point. Second, because the duplicate number $d$ appears at two or more indices, multiple nodes point into node $d$, making $d$ the exact entry point of a cycle!

With that equivalence established, Floyd's Tortoise and Hare cycle-detection algorithm solves the problem directly. In phase one, start both `slow` and `fast` at `0`, advancing `slow = nums[slow]` one step and `fast = nums[nums[fast]]` two steps per turn until they meet inside the cycle. In phase two, reset `slow = 0` while keeping `fast` at the meeting point, then move both pointers one step at a time. The node where they reunite is guaranteed to be the cycle entrance—the duplicate integer itself.

## Fresh Dry-Run Example

Let us trace `nums = [2, 4, 1, 3, 2]` (indices 0 through 4). Following `u -> nums[u]` from `0` forms the path `0 -> 2 -> 1 -> 4 -> 2`, clearly entering the cycle at node `2`.

Phase 1 starts at `slow = 0, fast = 0`. Step 1 moves `slow = nums[0] = 2` and `fast = nums[nums[0]] = nums[2] = 1`. Step 2 moves `slow = nums[2] = 1` and `fast = nums[nums[1]] = nums[4] = 2`. Step 3 moves `slow = nums[1] = 4` and `fast = nums[nums[2]] = nums[1] = 4`, so both pointers collide at `4`.

Phase 2 resets `slow = 0` while `fast = 4`, advancing both one hop at a time. On the very first step, `slow = nums[0] = 2` and `fast = nums[4] = 2` meet at node `2`, returning the duplicate `2`.

**Complexity**: `O(n)` / `O(1)` — Phase 1 meets within one cycle traversal and phase 2 walks only the non-cycle prefix length, giving O(n) total time. Only two integer pointers are stored, using O(1) extra space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def find_duplicate(nums: list[int]) -> int:
    slow = nums[0]
    fast = nums[nums[0]]
    while slow != fast:
        slow = nums[slow]
        fast = nums[nums[fast]]

    slow = 0
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findDuplicate(nums) {
  let slow = 0;
  let fast = 0;
  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
  } while (slow !== fast);

  slow = 0;
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findDuplicate(nums: number[]): number {
  let slow = 0;
  let fast = 0;
  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
  } while (slow !== fast);

  slow = 0;
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int findDuplicate(int[] nums) {
        int slow = 0;
        int fast = 0;
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);

        slow = 0;
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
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
    int findDuplicate(vector<int>& nums) {
        int slow = 0;
        int fast = 0;
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);

        slow = 0;
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func findDuplicate(nums []int) int {
	slow, fast := nums[0], nums[nums[0]]
	for slow != fast {
		slow = nums[slow]
		fast = nums[nums[fast]]
	}
	slow = 0
	for slow != fast {
		slow = nums[slow]
		fast = nums[fast]
	}
	return slow
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why are slow (from 0) and fast (from the meeting point) guaranteed to collide right at the cycle entrance?**

Let a be the distance from 0 to the cycle entrance, c the cycle length, and b the offset into the cycle where they meet. Since fast travels twice as far as slow, 2(a + b) - (a + b) = a + b = k * c, so a = (k - 1) * c + (c - b). Walking a steps from 0 lands at the entrance simultaneously with walking c - b steps (plus k - 1 full laps) from the meeting point.

**Q: Is there another read-only O(1)-space solution besides Floyd's cycle detection?**

Yes—binary search over the value range [1, n] using the Pigeonhole Principle. Count how many elements in nums are <= mid: if that count exceeds mid, the duplicate must lie in [1, mid], otherwise in [mid + 1, n]. It runs in O(n log n) time and O(1) space without modifying nums.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

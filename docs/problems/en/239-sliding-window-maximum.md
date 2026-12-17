# #239 Sliding Window Maximum (滑动窗口最大值)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/sliding-window-maximum/](https://leetcode.com/problems/sliding-window-maximum/)

Sliding Window Maximum (LC 239) is the quintessential monotonic deque problem. By keeping candidate indices in decreasing value order—evicting smaller values from the back and expired indices from the front—every element enters and leaves once for O(n) time and O(k) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | substring | `O(n)` | `O(k)` |

## Original Summary

Given an integer array and a window width `k`, slide a window of size `k` from the left end to the right end one position at a time, and return an array containing the maximum element inside the window at each stop.

Finding the maximum inside every window from scratch takes O(nk) time, and maintaining a max-heap still costs O(n log n) because stale elements linger until they reach the top.

To reach true O(n) time, notice which candidates are permanently useless. Suppose an earlier element `nums[a]` is smaller than or equal to a newer element `nums[b]` (`a < b`). Because `nums[a]` is both weaker and leaves the window sooner than `nums[b]`, `nums[a]` can never be the maximum of the current window or any future window. We can discard it immediately.

That observation gives us a monotonic decreasing deque storing element indices. For each incoming index `i`, we pop indices from the back of the deque while their values are `<= nums[i]`, then push `i` at the back. Next, if the front index is `<= i - k`, it has fallen outside the left edge of the window, so we pop it from the front. Once `i >= k - 1`, the front of the deque always holds the maximum for the current window.

Always store indices—never raw values—inside the deque so expiration checks (`front <= i - k`) stay exact even when duplicate values appear. And in JavaScript, avoid calling `Array.shift()` inside the loop, which costs O(n) per shift; advancing a `head` index pointer keeps every front eviction strictly O(1).

## Fresh Dry-Run Example

Trace `[4, 2, 6, 3, 5, 1]` with `k = 3`, showing `index(value)` inside the deque.

At `i = 0` (`4`), deque is `[0(4)]`. At `i = 1` (`2`), deque becomes `[0(4), 1(2)]`. At `i = 2` (`6`), `6` evicts `1(2)` and `0(4)` from the back, leaving `[2(6)]`; the first full window outputs `6`.

At `i = 3` (`3`), deque becomes `[2(6), 3(3)]`, outputting `6`. At `i = 4` (`5`), `5` evicts `3(3)` from the back, leaving `[2(6), 4(5)]`, outputting `6`. At `i = 5` (`1`), pushing `5(1)` gives `[2(6), 4(5), 5(1)]`, then front index `2 <= 5 - 3` expires and is popped from the front, leaving `[4(5), 5(1)]` and outputting `5`. The result is `[6, 6, 6, 5]`.

**Complexity**: `O(n)` / `O(k)` — Each index enters the deque once and is popped at most once from either end, giving O(n) total time. A true deque holds at most `k` active indices at any instant, so auxiliary space is O(k) (excluding the output array).

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque
from typing import List

def max_sliding_window(nums: List[int], k: int) -> List[int]:
    dq = deque()
    res: List[int] = []
    for i, val in enumerate(nums):
        while dq and nums[dq[-1]] <= val:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            res.append(nums[dq[0]])
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxSlidingWindow(nums, k) {
  const dq = [];
  let head = 0;
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) {
      dq.pop();
    }
    dq.push(i);
    if (dq[head] <= i - k) {
      head++;
    }
    if (i >= k - 1) {
      res.push(nums[dq[head]]);
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function maxSlidingWindow(nums: number[], k: number): number[] {
  const dq: number[] = [];
  let head = 0;
  const res: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) {
      dq.pop();
    }
    dq.push(i);
    if (dq[head] <= i - k) {
      head++;
    }
    if (i >= k - 1) {
      res.push(nums[dq[head]]);
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) {
                dq.pollLast();
            }
            dq.offerLast(i);
            if (dq.peekFirst() <= i - k) {
                dq.pollFirst();
            }
            if (i >= k - 1) {
                res[i - k + 1] = nums[dq.peekFirst()];
            }
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <deque>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> dq;
        vector<int> res;
        int n = static_cast<int>(nums.size());
        res.reserve(n - k + 1);
        for (int i = 0; i < n; i++) {
            while (!dq.empty() && nums[dq.back()] <= nums[i]) {
                dq.pop_back();
            }
            dq.push_back(i);
            if (dq.front() <= i - k) {
                dq.pop_front();
            }
            if (i >= k - 1) {
                res.push_back(nums[dq.front()]);
            }
        }
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func maxSlidingWindow(nums []int, k int) []int {
	dq := make([]int, 0, len(nums))
	res := make([]int, 0, len(nums)-k+1)
	for i, val := range nums {
		for len(dq) > 0 && nums[dq[len(dq)-1]] <= val {
			dq = dq[:len(dq)-1]
		}
		dq = append(dq, i)
		if dq[0] <= i-k {
			dq = dq[1:]
		}
		if i >= k-1 {
			res = append(res, nums[dq[0]])
		}
	}
	return res
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Does it matter whether the back-popping condition uses `<=` or `<`?**

Both produce the right maximums, but `<=` is cleaner and more efficient. Between two equal values, the newer index lives longer in future windows, so evicting the older equal copy keeps the deque minimal—even staying size 1 on constant arrays.

**Q: Why is a single `if` enough to evict an expired front index instead of a `while` loop?**

Because the window advances by exactly 1 position per step and deque indices stay strictly increasing, at most one front index can fall to `i - k` in any single iteration.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

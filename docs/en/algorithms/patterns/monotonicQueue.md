# Monotonic Queue (单调队列)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Monotonic Queue — Use a deque storing decreasing candidates to answer Sliding Window Maximum queries in O(n) total time. It runs in O(n) time and O(k) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n)` | `O(k)` | `O(n)` |

## A Real-World Traffic Scenario

Suppose Yupi is watching live traffic on a site where active users (in thousands) over 6 minutes are `[3, 1, 5, 2, 4, 2]`.

Each minute, the dashboard needs the peak count across the most recent 3 minutes. That means sliding a window of size `k = 3` across the array and reporting each window's maximum.

## Why Brute Force Stalls

Re-scanning all `k` entries after every step works when `k = 3`, yet tracking a 10,000-minute peak across 100,000 logs blows up to $O(nk)$ time. Most comparisons repeat work already done in the previous window.

## How a Monotonic Queue Helps

A monotonic queue applies one sharp rule.

**Whenever a newer number is larger than or equal to an older number, that older number can never win any future window, so discard it right away.**

Store **indices** in a double-ended queue (deque) whose corresponding values stay strictly decreasing from front to back. Stronger newcomers pop weaker elements from the back, expired indices leave from the front, and the front always holds the current window maximum.

## Step-by-Step Hand Trace

Trace `[3, 1, 5, 2, 4, 2]` with `k = 3`. Each entry displays `index(value)`.

| Index & Value | Front Expired? | Back Action | Deque State | Window Max |
| --- | --- | --- | --- | --- |
| `0` (`3`) | No | Push `0` | `[0(3)]` | Not full |
| `1` (`1`) | No | `3 > 1`, push `1` | `[0(3), 1(1)]` | Not full |
| `2` (`5`) | No | Pop `1`, `0`; push `2` | `[2(5)]` | `5` |
| `3` (`2`) | `2 >= 1` OK | `5 > 2`, push `3` | `[2(5), 3(2)]` | `5` |
| `4` (`4`) | `2 >= 2` OK | Pop `3`, push `4` | `[2(5), 4(4)]` | `5` |
| `5` (`2`) | `2 < 3` pop front | `4 > 2`, push `5` | `[4(4), 5(2)]` | `4` |

Every index enters and leaves the deque at most once, guaranteeing $O(n)$ total time and $O(k)$ space.

## When to Use It and Pitfalls

Use a monotonic queue for sliding-window extremes and monotonic-queue DP optimizations.

Always store indices (never raw values) so you can evict expired fronts via `deque[0] <= i - k`. Use a `while` loop (not `if`) when popping weaker elements from the back, and start emitting answers once `i >= k - 1`.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def max_sliding_window(nums: list[int], k: int) -> list[int]:
    dq, res = deque(), []
    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] <= x:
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
// LC 239: 滑动窗口最大值 — 单调递减双端队列 O(n)
function maxSlidingWindow(nums, k) {
  const dq = []; // 存下标，对应值从队头到队尾单调递减
  let head = 0;
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (dq[head] <= i - k) head++; // 队头滑出窗口
    if (i >= k - 1) res.push(nums[dq[head]]);
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Monotonic Queue
// LC 239: 滑动窗口最大值 — 单调递减双端队列 O(n)
function maxSlidingWindow(nums, k) {
  const dq = []; // 存下标，对应值从队头到队尾单调递减
  let head = 0;
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (dq[head] <= i - k) head++; // 队头滑出窗口
    if (i >= k - 1) res.push(nums[dq[head]]);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class MonotonicQueue {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> dq = new ArrayDeque<>();
        int[] res = new int[nums.length - k + 1];
        for (int i = 0; i < nums.length; i++) {
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (dq.peekFirst() <= i - k) dq.pollFirst();
            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MaxSlidingWindow(nums []int, k int) []int {
	dq := make([]int, 0, len(nums))
	res := make([]int, 0, len(nums)-k+1)
	for i, x := range nums {
		for len(dq) > 0 && nums[dq[len(dq)-1]] <= x { dq = dq[:len(dq)-1] }
		dq = append(dq, i)
		if dq[0] <= i-k { dq = dq[1:] }
		if i >= k-1 { res = append(res, nums[dq[0]]) }
	}
	return res
}
```

</details>

## Curated LeetCode Practice

- [#239 Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) (Hard)
- [#862 Shortest Subarray with Sum at Least K](https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Monotonic Queue?**

Monotonic Queue operates in O(n) time and O(k) space.

**Q: What is the fastest way for beginners to master Monotonic Queue?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Monotonic Queue over alternatives?**

Use a deque storing decreasing candidates to answer Sliding Window Maximum queries in O(n) total time. Inside Interview Patterns workflows, reach for Monotonic Queue whenever you see 单调队列, Monotonic Queue, monotonicQueue requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Monotonic Queue?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Monotonic Queue actually used in real-world software engineering?**

As a core building block of Interview Patterns, Monotonic Queue powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Monotonic Queue?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Interview Patterns, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

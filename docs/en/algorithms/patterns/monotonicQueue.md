# Monotonic Queue (单调队列)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Monotonic Queue uses a double-ended queue (deque) whose candidates remain strictly decreasing or increasing, answering every Sliding Window Maximum or Minimum query in O(n) total time. It removes weaker candidates from the rear and expires out-of-window indices from the front in amortized O(1) per step.

Production stream processors, quantitative Donchian price channels, sensor peak detectors, and monotonic-queue DP optimizations all rely on this exact structure.

The #1 intuition for beginners is straightforward: any older element that is also weaker than a newly arriving element can never become the window winner, so evict it immediately from the back.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n)` | `O(k)` | `O(n)` |

![Monotonic Queue Whiteboard Diagram](../../../../assets/whiteboard/monotonicQueue-en.jpg)

## Tracking Live Peak Traffic on a Sliding Dashboard

Imagine building a live telemetry dashboard that receives one concurrency metric per second—`[1, 3, -1, -3, 5, 3, 6, 7]`—and must display the maximum value across the trailing 3-second window every tick.

Unlike a rolling sum where you simply subtract the outgoing left element, a sliding maximum cannot be recovered by subtraction when the previous maximum leaves the window. Rescanning every window burns $O(nk)$ time, and a max-heap with lazy deletion still pays $O(n \log k)$. A **Monotonic Queue** built on a [Deque](https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) hits true linear $O(n)$ time and $O(k)$ space.

## Why Older Weaker Candidates Are Immediately Evicted

Suppose `3` and `-1` currently sit inside a window of width `3` when `5` arrives. Compare `5` against `3` and `-1`: `5` is both **larger** and **younger** (it will remain inside the window longer than both of them). Neither `3` nor `-1` can ever become the window maximum again, so keeping them wastes work—pop them immediately from the back of the deque.

![Dominance proof: an older and smaller rear candidate can never beat a newer larger element](../../../../assets/whiteboard/monotonicQueue-eviction-rule-en.jpg)

For every incoming index `i`, a monotonically decreasing queue follows three crisp steps:
1. **Evict weaker rear candidates**: while `nums[back] <= nums[i]`, pop from the back.
2. **Push current index**: append `i` to the back.
3. **Expire stale front index**: if `front <= i - k`, pop from the front. Once `i >= k - 1`, `nums[front]` is the exact maximum of `[i - k + 1, i]`.

Trace `nums = [1, 3, -1, -3, 5, 3, 6, 7]` with `k = 3`:

| Index `i` (val) | Rear evictions | Front expiry (`<= i - 3`) | Deque indices (values) | Window max |
| --- | --- | --- | --- | --- |
| `0` (`1`) | Empty | None | `[0]` (`1`) | Filling |
| `1` (`3`) | Evict `0` (`1 <= 3`) | None | `[1]` (`3`) | Filling |
| `2` (` -1`) | `3 > -1`, none | None | `[1, 2]` (`3, -1`) | `3` |
| `3` (`-3`) | `-1 > -3`, none | `1 > 0`, valid | `[1, 2, 3]` (`3, -1, -3`) | `3` |
| `4` (`5`) | Evict `3, 2, 1` | `4` valid | `[4]` (`5`) | `5` |
| `5` (`3`) | `5 > 3`, none | `4 > 2`, valid | `[4, 5]` (`5, 3`) | `5` |
| `6` (`6`) | Evict `5, 4` | `6` valid | `[6]` (`6`) | `6` |
| `7` (`7`) | Evict `6` | `7` valid | `[7]` (`7`) | `7` |

Every index enters the deque once and leaves at most once (either expired at the front or dominated at the back), locking total work to $2n = O(n)$ and deque size to at most $k$.

**Monotonic Queue delivers amortized $O(1)$ rolling extremum queries in $O(k)$ memory, reducing $O(nk)$ scans to strict linear $O(n)$.**

| Approach | Per-Window Query | Total Time | Space | Trade-Off |
| --- | --- | --- | --- | --- |
| Brute-force rescan | $O(k)$ | $O(nk)$ | $O(1)$ | Times out on large inputs |
| Max-Heap + lazy delete | Amortized $O(\log k)$ | $O(n \log k)$ | $O(n)$ | Simple idea, logarithmic overhead & stale heap nodes |
| Monotonic Queue (Deque) | Amortized $O(1)$ | $O(n)$ | $O(k)$ | Optimal linear time and bounded window space |

## Where Monotonic Queues Power Real-World Engineering

**Streaming Analytics Engines** (Apache Flink, Kafka Streams) maintain rolling 60-second CPU peaks and latency ceilings across high-frequency event streams with fixed $O(k)$ state.

**Quantitative Trading Indicators** such as Donchian Channels pair one decreasing deque and one increasing deque to track 20-day rolling highs and lows in microseconds per market tick.

**Embedded Audio & IoT Peak Detectors** extract rolling amplitude envelopes inside tiny KB-scale ring buffers without trees or heaps. And in **Dynamic Programming Optimization**, transitions of the form `dp[i] = max(dp[j]) + val[i]` over `i - k <= j < i` drop from $O(nk)$ down to $O(n)$ using a single monotonic queue.

## Monotonic Queue vs. Monotonic Stack vs. Priority Queue

A [Monotonic Stack](https://algo.codefather.cn/en/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) pops from one end to find nearest greater/smaller boundaries without expiry; a Monotonic Queue pops from both ends to maintain sliding-window extrema. Read [Monotonic Stack vs. Monotonic Queue](https://algo.codefather.cn/en/compare/monotonic-stack-vs-monotonic-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for a full breakdown. Against a [Priority Queue (Heap)](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), heaps handle arbitrary unordered dynamic sets and Top-K queries in $O(\log n)$, whereas a Monotonic Queue exploits FIFO window expiry to reach true $O(n)$.

## Hands-On: Sliding Window Maximum and Dual-Deque Bounded Subarray

Watch out for one language trap in JavaScript: never call `Array.shift()` to pop from the front, because shifting costs $O(k)$ and silently degrades your algorithm to $O(nk)$. Use a `head` cursor index (as below in JS/TS), `collections.deque` in Python, or `ArrayDeque` in Java for true $O(1)$ front pops.

### 1. Sliding Window Maximum (LC 239)

#### 💻 Monotonic Decreasing Queue: Sliding Window Maximum (LC 239)

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def max_sliding_window(nums: list[int], k: int) -> list[int]:
    if not nums or k <= 0:
        return []
    dq: deque[int] = deque()  # 存下标，保持对应值单调递减
    res: list[int] = []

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
  if (nums.length === 0 || k <= 0) return [];
  const deque = []; // 存下标，使用 head 游标避免 Array.shift() 的 O(k) 退化
  let head = 0;
  const res = [];

  for (let i = 0; i < nums.length; i++) {
    // 1. 队尾淘汰更弱的旧候选人
    while (deque.length > head && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop();
    }
    // 2. 当前下标入队尾
    deque.push(i);
    // 3. 队头滑出窗口左边界则逻辑出队
    if (deque[head] <= i - k) {
      head++;
    }
    // 4. 窗口成形后记录队头最大值
    if (i >= k - 1) {
      res.push(nums[deque[head]]);
    }
  }
  return res;
}

// 运行多组自测
const m1 = maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3);
const m2 = maxSlidingWindow([9, 7, 5, 3, 1], 2);
const m3 = maxSlidingWindow([42], 1);
console.log("滑窗最大值:", JSON.stringify(m1), "| 递减:", JSON.stringify(m2), "| 单元素:", JSON.stringify(m3));
const ok = JSON.stringify(m1) === "[3,3,5,5,6,7]" && JSON.stringify(m2) === "[9,7,5,3]" && JSON.stringify(m3) === "[42]";
console.log(ok ? "✅ 单调队列滑动窗口最大值自测通过" : "❌ 请检查队列淘汰与过期条件");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxSlidingWindow(nums: number[], k: number): number[] {
  if (nums.length === 0 || k <= 0) return [];
  const deque: number[] = [];
  let head = 0;
  const res: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    while (deque.length > head && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop();
    }
    deque.push(i);
    if (deque[head] <= i - k) head++;
    if (i >= k - 1) res.push(nums[deque[head]]);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class SlidingWindowMaximum {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        if (n == 0 || k <= 0) return new int[0];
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

std::vector<int> maxSlidingWindow(const std::vector<int>& nums, int k) {
    if (nums.empty() || k <= 0) return {};
    std::deque<int> dq;
    std::vector<int> res;
    res.reserve(nums.size() - k + 1);

    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();
        if (i >= k - 1) res.push_back(nums[dq.front()]);
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MaxSlidingWindow(nums []int, k int) []int {
	if len(nums) == 0 || k <= 0 {
		return nil
	}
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


### 2. Dual Monotonic Queues: Longest Subarray With Bounded Diff (LC 1438)

Track the window maximum with a decreasing deque `maxQ` and the window minimum with an increasing deque `minQ`. Whenever `max - min > limit`, advance `left` and pop whichever deque front matches `left`.

![Parallel decreasing and increasing deques tracking window max - min <= limit](../../../../assets/whiteboard/monotonicQueue-dual-deque-en.jpg)

#### 💻 Dual Monotonic Queues: Longest Bounded-Diff Subarray (LC 1438)

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def longest_subarray(nums: list[int], limit: int) -> int:
    max_q: deque[int] = deque()
    min_q: deque[int] = deque()
    left = 0
    best = 0

    for right, val in enumerate(nums):
        while max_q and nums[max_q[-1]] <= val:
            max_q.pop()
        while min_q and nums[min_q[-1]] >= val:
            min_q.pop()
        max_q.append(right)
        min_q.append(right)

        while nums[max_q[0]] - nums[min_q[0]] > limit:
            if max_q[0] == left:
                max_q.popleft()
            if min_q[0] == left:
                min_q.popleft()
            left += 1
        best = max(best, right - left + 1)
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function longestSubarray(nums, limit) {
  const maxQ = []; // 单调递减队列存下标，队头是窗口最大值
  const minQ = []; // 单调递增队列存下标，队头是窗口最小值
  let maxHead = 0;
  let minHead = 0;
  let left = 0;
  let best = 0;

  for (let right = 0; right < nums.length; right++) {
    while (maxQ.length > maxHead && nums[maxQ[maxQ.length - 1]] <= nums[right]) maxQ.pop();
    while (minQ.length > minHead && nums[minQ[minQ.length - 1]] >= nums[right]) minQ.pop();
    maxQ.push(right);
    minQ.push(right);

    // 极差超标时收缩左边界，顺手清理离开窗口的队头
    while (nums[maxQ[maxHead]] - nums[minQ[minHead]] > limit) {
      if (maxQ[maxHead] === left) maxHead++;
      if (minQ[minHead] === left) minHead++;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// 运行多组自测
const b1 = longestSubarray([8, 2, 4, 7], 4);               // [2, 4] 或 [4, 7] -> 2
const b2 = longestSubarray([10, 1, 2, 4, 7, 2], 5);        // [2, 4, 7, 2] -> 4
const b3 = longestSubarray([4, 2, 2, 2, 4, 4, 2, 2], 0);   // [2, 2, 2] -> 3
console.log("双单调队列结果:", { b1, b2, b3 });
console.log(b1 === 2 && b2 === 4 && b3 === 3 ? "✅ 双单调队列极差控制自测通过" : "❌ 请检查双队列缩窗逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function longestSubarray(nums: number[], limit: number): number {
  const maxQ: number[] = [];
  const minQ: number[] = [];
  let maxHead = 0;
  let minHead = 0;
  let left = 0;
  let best = 0;

  for (let right = 0; right < nums.length; right++) {
    while (maxQ.length > maxHead && nums[maxQ[maxQ.length - 1]] <= nums[right]) maxQ.pop();
    while (minQ.length > minHead && nums[minQ[minQ.length - 1]] >= nums[right]) minQ.pop();
    maxQ.push(right);
    minQ.push(right);

    while (nums[maxQ[maxHead]] - nums[minQ[minHead]] > limit) {
      if (maxQ[maxHead] === left) maxHead++;
      if (minQ[minHead] === left) minHead++;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class BoundedDiffSubarray {
    public static int longestSubarray(int[] nums, int limit) {
        Deque<Integer> maxQ = new ArrayDeque<>();
        Deque<Integer> minQ = new ArrayDeque<>();
        int left = 0, best = 0;

        for (int right = 0; right < nums.length; right++) {
            while (!maxQ.isEmpty() && nums[maxQ.peekLast()] <= nums[right]) maxQ.pollLast();
            while (!minQ.isEmpty() && nums[minQ.peekLast()] >= nums[right]) minQ.pollLast();
            maxQ.offerLast(right);
            minQ.offerLast(right);

            while (nums[maxQ.peekFirst()] - nums[minQ.peekFirst()] > limit) {
                if (maxQ.peekFirst() == left) maxQ.pollFirst();
                if (minQ.peekFirst() == left) minQ.pollFirst();
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <deque>
#include <vector>

int longestSubarray(const std::vector<int>& nums, int limit) {
    std::deque<int> maxQ, minQ;
    int left = 0, best = 0;

    for (int right = 0; right < static_cast<int>(nums.size()); ++right) {
        while (!maxQ.empty() && nums[maxQ.back()] <= nums[right]) maxQ.pop_back();
        while (!minQ.empty() && nums[minQ.back()] >= nums[right]) minQ.pop_back();
        maxQ.push_back(right);
        minQ.push_back(right);

        while (nums[maxQ.front()] - nums[minQ.front()] > limit) {
            if (maxQ.front() == left) maxQ.pop_front();
            if (minQ.front() == left) minQ.pop_front();
            ++left;
        }
        best = std::max(best, right - left + 1);
    }
    return best;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func LongestSubarray(nums []int, limit int) int {
	var maxQ, minQ []int
	left, best := 0, 0

	for right, val := range nums {
		for len(maxQ) > 0 && nums[maxQ[len(maxQ)-1]] <= val {
			maxQ = maxQ[:len(maxQ)-1]
		}
		for len(minQ) > 0 && nums[minQ[len(minQ)-1]] >= val {
			minQ = minQ[:len(minQ)-1]
		}
		maxQ = append(maxQ, right)
		minQ = append(minQ, right)

		for nums[maxQ[0]]-nums[minQ[0]] > limit {
			if maxQ[0] == left {
				maxQ = maxQ[1:]
			}
			if minQ[0] == left {
				minQ = minQ[1:]
			}
			left++
		}
		if cur := right - left + 1; cur > best {
			best = cur
		}
	}
	return best
}
```

</details>


## Advanced Variants and What to Learn Next

Two high-leverage extensions showcase the full range of this pattern: combining [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with an increasing monotonic deque to solve **Shortest Subarray with Sum at Least K with negative numbers** (LC 862), and accelerating bounded-window DP transitions like **Jump Game VI** (LC 1696) from $O(nk)$ to $O(n)$.

Review [Deque](https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Sliding Window](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), compare [Monotonic Stack vs. Monotonic Queue](https://algo.codefather.cn/en/compare/monotonic-stack-vs-monotonic-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and solve [Sliding Window Maximum](https://algo.codefather.cn/en/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) right away.

## Curated LeetCode Practice

- [#239 Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) (Hard)
- [#1438 Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/) (Medium)
- [#862 Shortest Subarray with Sum at Least K](https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/) (Hard)
- [#1696 Jump Game VI](https://leetcode.com/problems/jump-game-vi/) (Medium)

## Frequently Asked Questions

**Q: How is a Monotonic Queue related to a standard Deque?**

A Deque is the underlying data structure giving O(1) front/back operations; a Monotonic Queue is the algorithmic invariant layered on top that evicts dominated items at the back and expired items at the front.

**Q: How does a Monotonic Queue optimize DP transitions from O(nk) to O(n)?**

Whenever dp[i] depends on the max or min of the previous k states dp[i - k .. i - 1], those k states form a sliding window. Maintaining their extremum in a monotonic deque cuts each transition from O(k) to amortized O(1).

**Q: Can a Monotonic Queue find the Kth largest element or median of a sliding window?**

No—evicting dominated elements discards intermediate rank order. For Sliding Window Median (LC 480) or dynamic Kth order statistics, use two heaps with lazy deletion or a balanced BST.

**Q: How should I structure Monotonic Queues when a problem needs both window max and window min?**

Maintain two independent deques in parallel: one decreasing deque for the window maximum and one increasing deque for the window minimum. Both update in O(1) amortized time per element.

**Q: Why can a Monotonic Queue solve LC 862 (Shortest Subarray with Sum >= K) even when the array has negative numbers?**

Rewriting the condition on prefix sums as pre[j] - pre[i] >= K exposes dominance: any later index i2 with pre[i2] <= pre[i1] gives both a larger difference and a shorter subarray, letting an increasing monotonic deque discard i1 from the back and settle valid fronts greedily.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

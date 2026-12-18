# Kadane's Algorithm (Kadane 最大子数组和)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Kadane's Algorithm is a linear-time dynamic programming technique that finds the contiguous subarray with the largest sum inside an array containing both positive and negative numbers. Scanning left to right, it decides at every element whether to extend the running subarray or discard it and start fresh.

Each element requires only one addition and two comparisons, locking runtime at strict O(n) with O(1) auxiliary space while naturally supporting streaming inputs in a single pass.

Engineering systems apply Kadane's core recurrence to trading streak and drawdown analysis, latency spike detection, genomic high-score segment discovery, and 2D maximum-sum submatrix scans.

Remember one razor-sharp intuition first: whenever the running prefix sum drops below zero, it only drags future numbers down—drop it immediately and restart at the current element.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n)` | `O(1)` | `O(n)` |

![Kadane's Algorithm Whiteboard Diagram](../../../../assets/whiteboard/kadane-en.jpg)

## Understanding Kadane's Algorithm Through a Daily Profit Ledger

Suppose a weekend coffee stand records 9 consecutive days of net profit or loss: `[-2, 1, -3, 4, -1, 2, 1, -5, 4]`. You want to find the contiguous stretch of days with the highest cumulative earnings.

Checking every `(start, end)` pair takes $O(n^2)$ time. **Kadane's Algorithm** finds the answer in a single $O(n)$ left-to-right scan using one everyday accounting rule.

Standing at day `i` with value `x`, suppose `cur` is the best contiguous sum ending yesterday. You only face two choices: **extend** yesterday's streak (`cur + x`), or **reset** and start a brand-new streak today (`x`).

Whenever `cur < 0`, carrying the past streak forward strictly hurts today's sum—drop it immediately and restart at `x`. Whenever `cur > 0`, extending gives you a free boost.

**That single choice is the entire recurrence of Kadane's Algorithm:**

$$\text{cur}_i = \max(x_i, \; \text{cur}_{i-1} + x_i)$$

$$\text{best} = \max(\text{best}, \; \text{cur}_i)$$

Why must `cur` mean the best subarray **forced to end at index `i`** instead of the best subarray anywhere in `0..i`? Because subarrays must stay contiguous. Locking the right endpoint to `i` guarantees that `cur[i - 1]` sits immediately adjacent to `nums[i]`, making seamless extension possible, while `best` records the global winner across all ending positions.

## Step-by-Step Trace Across 9 Days

Let's walk through `[-2, 1, -3, 4, -1, 2, 1, -5, 4]` and watch when the algorithm extends vs. resets:

![Extending through -1 when prior sum is positive (+4 -> +3) contrasted with resetting when prior sum is negative (-2)](../../../../assets/whiteboard/kadane-reset-vs-extend-en.jpg)

| Index `i` | Value `x` | Extend `cur + x` | Reset `x` | Decision | New `cur` | Global `best` |
| --- | --- | --- | --- | --- | --- | --- |
| `0` | `-2` | — | `-2` | Initialize | `-2` | `-2` |
| `1` | `1` | `-1` | `1` | Negative prefix drags -> Reset | `1` | `1` |
| `2` | `-3` | `-2` | `-3` | Positive prefix helps -> Extend | `-2` | `1` |
| `3` | `4` | `2` | `4` | Negative prefix drags -> Reset | `4` | `4` |
| `4` | `-1` | `3` | `-1` | Keep positive cushion -> Extend | `3` | `4` |
| `5` | `2` | `5` | `2` | Extend | `5` | `5` |
| `6` | `1` | `6` | `1` | Extend -> New peak | `6` | `6` |
| `7` | `-5` | `1` | `-5` | Keep tiny positive surplus -> Extend | `1` | `6` |
| `8` | `4` | `5` | `4` | Extend | `5` | `6` |

Pay close attention to index `4` (`-1`): encountering a negative number does **not** trigger a reset! Because the running sum drops from `4` to `3` (still positive), preserving that cushion enables `[4, -1, 2, 1]` to peak at `6`. You only reset when the **accumulated sum** turns negative.

| Approach | Time | Extra Space | Notes |
| --- | --- | --- | --- |
| Brute-Force Pairs | $O(n^2)$ | $O(1)$ | Too slow for large arrays |
| Prefix Sum Minus Min Prefix | $O(n)$ | $O(1)$ | Mathematically equivalent; extends to length bounds |
| [Divide & Conquer](https://algo.codefather.cn/en/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(n \log n)$ | $O(\log n)$ | Generalizes directly to Segment Tree dynamic queries |
| Kadane Rolling DP | $O(n)$ | $O(1)$ | Smallest constant factor; single-pass streaming friendly |

## Real-World Engineering Scenarios Powered by Kadane

**Quantitative finance & drawdown analysis** scans daily return series in one linear pass to locate the strongest profit streak, and negates the series to flag the severest contiguous loss window.

**Observability & latency anomaly detection** subtracts a baseline SLA threshold from per-minute latency metrics so normal periods become negative and spikes become positive; running Kadane pinpoints the worst sustained incident window in $O(n)$.

**Genomics high-scoring segment search** assigns positive scores to target nucleotides (such as G/C-rich regions) and negative scores to others, scanning megabase DNA sequences in $O(1)$ RAM.

**2D maximum-sum submatrix in vision & heatmaps**—the original motivation behind Jay Kadane's 1984 discovery—fixes top and bottom row bounds, collapses columns into a 1D sum array, and runs 1D Kadane to cut $O(m^2 n^2)$ down to $O(m^2 n)$.

## Kadane vs. Sliding Window vs. Divide & Conquer

Once an array contains **negative numbers**, [Sliding Window](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) loses monotonicity—expanding might lower the sum and shrinking might raise it. Use Kadane for maximum contiguous sum, or [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) + HashMap when counting exact target sums (see [Prefix Sum vs. Difference Array](https://algo.codefather.cn/en/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)).

When should you pick the slower-looking [Divide & Conquer Maximum Subarray](https://algo.codefather.cn/en/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)? Whenever data is **mutable with repeated range queries**: the four-value merge tuple (`total`, `maxPrefix`, `maxSuffix`, `maxSub`) plugs straight into a [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for $O(\log n)$ point updates and arbitrary range queries.

## Build Basic Kadane, Then Upgrade to Bounds Recovery & Circular Arrays

### 1. Classic Kadane (Avoiding the All-Negative Bug)

Never initialize `best = 0`! On an all-negative input like `[-5, -2, -8]`, initializing to `0` wrongly returns `0` instead of `-2`. Always initialize both `cur` and `best` to `nums[0]`.

#### 💻 Classic Kadane's Algorithm (O(n) Time, O(1) Space)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def max_sub_array(nums: List[int]) -> int:
    if not nums:
        raise ValueError("nums cannot be empty")
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        if cur > best:
            best = cur
    return best


if __name__ == "__main__":
    assert max_sub_array([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == 6
    assert max_sub_array([-8, -3, -6, -2, -5]) == -2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 标准 Kadane 算法：单趟扫描求非空连续子数组最大和
function maxSubArray(nums) {
  if (nums.length === 0) throw new Error("数组不能为空");
  // 务必初始化为 nums[0]，切忌写成 0，否则全负数样例会出错
  let cur = nums[0];
  let best = nums[0];

  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    // 前面累计和 cur < 0 就拖后腿，果断从 x 重开；否则接续
    cur = Math.max(x, cur + x);
    if (cur > best) best = cur;
  }
  return best;
}

// 运行演示与自测校验
const ledger = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
const allNeg = [-8, -3, -6, -2, -5];
const single = [-7];
console.log("9 天盈亏最大连续和:", maxSubArray(ledger));
console.log("全负数数组最大连续和:", maxSubArray(allNeg));

const ok =
  maxSubArray(ledger) === 6 &&
  maxSubArray(allNeg) === -2 &&
  maxSubArray(single) === -7 &&
  maxSubArray([5, 4, -1, 7, 8]) === 23;
console.log(ok ? "✅ 基础版 Kadane 全部自测通过" : "❌ 自测失败，请检查初始化逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxSubArray(nums: number[]): number {
  if (nums.length === 0) throw new Error("Input array cannot be empty");
  let cur = nums[0];
  let best = nums[0];

  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    if (cur > best) best = cur;
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class KadaneBasic {
    public static int maxSubArray(int[] nums) {
        int cur = nums[0];
        int best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]);
            best = Math.max(best, cur);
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
#include <vector>

int maxSubArray(const std::vector<int>& nums) {
    int cur = nums[0];
    int best = nums[0];
    for (size_t i = 1; i < nums.size(); ++i) {
        cur = std::max(nums[i], cur + nums[i]);
        best = std::max(best, cur);
    }
    return best;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func maxSubArray(nums []int) int {
	cur, best := nums[0], nums[0]
	for i := 1; i < len(nums); i++ {
		if cur+nums[i] > nums[i] {
			cur = cur + nums[i]
		} else {
			cur = nums[i]
		}
		if cur > best {
			best = cur
		}
	}
	return best
}
```

</details>


### 2. Return Subarray Indices & Solve Circular Max Subarray (LC 918)

Tracking `tempStart` on every reset recovers the exact `[start, end]` bounds. For a **circular array**, the optimal segment either stays inside the array (standard `maxSum`) or wraps across the ends—meaning the excluded middle slice must be the **minimum contiguous subarray `minSum`**, giving `totalSum - minSum`. Guard one edge case: if all elements are negative (`maxSum < 0`), returning `totalSum - minSum` would select an empty subarray `0`, so return `maxSum` directly.

![Circular wrap-around maximum subarray equals total array sum minus the interior minimum contiguous subarray](../../../../assets/whiteboard/kadane-circular-complement-en.jpg)

#### 💻 Advanced Kadane: Subarray Bounds Recovery + Circular Array Max (LC 918)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Tuple


def max_sub_array_with_bounds(nums: List[int]) -> Tuple[int, int, int]:
    cur = best = nums[0]
    temp_start = start = end = 0
    for i in range(1, len(nums)):
        if nums[i] > cur + nums[i]:
            cur = nums[i]
            temp_start = i
        else:
            cur += nums[i]
        if cur > best:
            best = cur
            start, end = temp_start, i
    return best, start, end


def max_subarray_sum_circular(nums: List[int]) -> int:
    total = cur_max = max_sum = cur_min = min_sum = nums[0]
    for x in nums[1:]:
        total += x
        cur_max = max(x, cur_max + x)
        max_sum = max(max_sum, cur_max)
        cur_min = min(x, cur_min + x)
        min_sum = min(min_sum, cur_min)
    return max_sum if max_sum < 0 else max(max_sum, total - min_sum)


if __name__ == "__main__":
    assert max_sub_array_with_bounds([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == (6, 3, 6)
    assert max_subarray_sum_circular([5, -3, 5]) == 10
    assert max_subarray_sum_circular([-3, -2, -5]) == -2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 进阶 1：同步追踪最优连续子数组的起止下标 [start, end]
function maxSubArrayWithBounds(nums) {
  let cur = nums[0];
  let best = nums[0];
  let tempStart = 0;
  let start = 0;
  let end = 0;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > cur + nums[i]) {
      cur = nums[i];
      tempStart = i; // 触发重开，刷新候选起点
    } else {
      cur += nums[i];
    }
    if (cur > best) {
      best = cur;
      start = tempStart;
      end = i;
    }
  }
  return { maxSum: best, start, end, subarray: nums.slice(start, end + 1) };
}

// 进阶 2：环形数组最大子数组和（LC 918）
function maxSubarraySumCircular(nums) {
  let total = nums[0];
  let curMax = nums[0];
  let maxSum = nums[0];
  let curMin = nums[0];
  let minSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    total += x;
    curMax = Math.max(x, curMax + x);
    maxSum = Math.max(maxSum, curMax);
    curMin = Math.min(x, curMin + x);
    minSum = Math.min(minSum, curMin);
  }

  // 全负数时 total === minSum，必须直接返回 maxSum，避免选出空数组 0
  return maxSum < 0 ? maxSum : Math.max(maxSum, total - minSum);
}

// 运行演示与自测校验
const r = maxSubArrayWithBounds([-2, 1, -3, 4, -1, 2, 1, -5, 4]);
console.log("最优子数组:", r.subarray, "区间:", [r.start, r.end], "最大和:", r.maxSum);
console.log("环形 [5, -3, 5] 最大和:", maxSubarraySumCircular([5, -3, 5]));
console.log("全负环形 [-3, -2, -5] 最大和:", maxSubarraySumCircular([-3, -2, -5]));

const ok =
  r.maxSum === 6 &&
  r.start === 3 &&
  r.end === 6 &&
  maxSubarraySumCircular([5, -3, 5]) === 10 &&
  maxSubarraySumCircular([1, -2, 3, -2]) === 3 &&
  maxSubarraySumCircular([-3, -2, -5]) === -2;
console.log(ok ? "✅ 子数组区间追踪与环形 Kadane 自测全部通过" : "❌ 自测失败，请检查边界判断");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface SubarrayRangeResult {
  maxSum: number;
  start: number;
  end: number;
}

export function maxSubArrayWithBounds(nums: number[]): SubarrayRangeResult {
  let cur = nums[0];
  let best = nums[0];
  let tempStart = 0;
  let start = 0;
  let end = 0;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > cur + nums[i]) {
      cur = nums[i];
      tempStart = i;
    } else {
      cur += nums[i];
    }
    if (cur > best) {
      best = cur;
      start = tempStart;
      end = i;
    }
  }
  return { maxSum: best, start, end };
}

export function maxSubarraySumCircular(nums: number[]): number {
  let total = nums[0];
  let curMax = nums[0];
  let maxSum = nums[0];
  let curMin = nums[0];
  let minSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    total += x;
    curMax = Math.max(x, curMax + x);
    maxSum = Math.max(maxSum, curMax);
    curMin = Math.min(x, curMin + x);
    minSum = Math.min(minSum, curMin);
  }
  return maxSum < 0 ? maxSum : Math.max(maxSum, total - minSum);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class KadaneAdvanced {
    public static int[] maxSubArrayWithBounds(int[] nums) {
        int cur = nums[0], best = nums[0];
        int tempStart = 0, start = 0, end = 0;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] > cur + nums[i]) {
                cur = nums[i];
                tempStart = i;
            } else {
                cur += nums[i];
            }
            if (cur > best) {
                best = cur;
                start = tempStart;
                end = i;
            }
        }
        return new int[]{best, start, end};
    }

    public static int maxSubarraySumCircular(int[] nums) {
        int total = nums[0], curMax = nums[0], maxSum = nums[0];
        int curMin = nums[0], minSum = nums[0];
        for (int i = 1; i < nums.length; i++) {
            int x = nums[i];
            total += x;
            curMax = Math.max(x, curMax + x);
            maxSum = Math.max(maxSum, curMax);
            curMin = Math.min(x, curMin + x);
            minSum = Math.min(minSum, curMin);
        }
        return maxSum < 0 ? maxSum : Math.max(maxSum, total - minSum);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <tuple>
#include <vector>

std::tuple<int, int, int> maxSubArrayWithBounds(const std::vector<int>& nums) {
    int cur = nums[0], best = nums[0];
    int tempStart = 0, start = 0, end = 0;
    for (int i = 1; i < static_cast<int>(nums.size()); ++i) {
        if (nums[i] > cur + nums[i]) {
            cur = nums[i];
            tempStart = i;
        } else {
            cur += nums[i];
        }
        if (cur > best) {
            best = cur;
            start = tempStart;
            end = i;
        }
    }
    return {best, start, end};
}

int maxSubarraySumCircular(const std::vector<int>& nums) {
    int total = nums[0], curMax = nums[0], maxSum = nums[0];
    int curMin = nums[0], minSum = nums[0];
    for (size_t i = 1; i < nums.size(); ++i) {
        int x = nums[i];
        total += x;
        curMax = std::max(x, curMax + x);
        maxSum = std::max(maxSum, curMax);
        curMin = std::min(x, curMin + x);
        minSum = std::min(minSum, curMin);
    }
    return maxSum < 0 ? maxSum : std::max(maxSum, total - minSum);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func maxSubArrayWithBounds(nums []int) (best, start, end int) {
	cur := nums[0]
	best = nums[0]
	tempStart := 0
	for i := 1; i < len(nums); i++ {
		if nums[i] > cur+nums[i] {
			cur = nums[i]
			tempStart = i
		} else {
			cur += nums[i]
		}
		if cur > best {
			best = cur
			start = tempStart
			end = i
		}
	}
	return best, start, end
}

func maxSubarraySumCircular(nums []int) int {
	total := nums[0]
	curMax, maxSum := nums[0], nums[0]
	curMin, minSum := nums[0], nums[0]
	for i := 1; i < len(nums); i++ {
		x := nums[i]
		total += x
		if curMax+x > x {
			curMax += x
		} else {
			curMax = x
		}
		if curMax > maxSum {
			maxSum = curMax
		}
		if curMin+x < x {
			curMin += x
		} else {
			curMin = x
		}
		if curMin < minSum {
			minSum = curMin
		}
	}
	if maxSum < 0 {
		return maxSum
	}
	if total-minSum > maxSum {
		return total - minSum
	}
	return maxSum
}
```

</details>


## Variants and What to Learn Next

Three natural extensions appear constantly in interviews: **Maximum Product Subarray (LC 152)** tracks both `curMax` and `curMin` because multiplying two negative numbers flips the smallest product into the largest; **Max Subarray With One Deletion (LC 1186)** splits state into `noDel` and `oneDel`; and **Length-Bounded Max Subarray** combines Prefix Sums with a [Monotonic Queue](https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to maintain the minimum valid prefix in $O(n)$.

Continue along this sequence:
1. Solve [Maximum Subarray](https://algo.codefather.cn/en/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Maximum Product Subarray](https://algo.codefather.cn/en/problems/152-maximum-product-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Advance straight into [State-Machine DP](https://algo.codefather.cn/en/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to master multi-state rolling transitions.

## Curated LeetCode Practice

- [#53 Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) (Medium)
- [#918 Maximum Sum Circular Subarray](https://leetcode.com/problems/maximum-sum-circular-subarray/) (Medium)
- [#152 Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) (Medium)
- [#1749 Maximum Absolute Sum of Any Subarray](https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/) (Medium)

## Frequently Asked Questions

**Q: Is Kadane's Algorithm considered Dynamic Programming or Greedy?**

Both perspectives fit! Viewed as DP, it is an O(1)-space optimization of dp[i] = max(nums[i], dp[i-1] + nums[i]). Viewed greedily, discarding any negative prefix is provably optimal.

**Q: Why can't a regular Sliding Window solve Maximum Subarray Sum directly?**

Sliding Window relies on monotonic sum changes when expanding or shrinking. Negative numbers destroy that monotonicity, so you cannot know when to move the left pointer without Kadane or Prefix Sums.

**Q: How does Kadane change if an empty subarray (sum = 0) is allowed?**

Initialize cur = 0 and best = 0, iterate from index 0, and update cur = max(0, cur + x). Any negative running total resets cleanly to the empty subarray 0.

**Q: How does the Prefix Sum method solve Maximum Subarray in O(n), and how does it relate to Kadane?**

Every subarray sum equals pre[i] - pre[j]. Tracking the minimum earlier prefix minPre gives pre[i] - minPre, which is mathematically identical to Kadane's running cur and adapts easily to minimum-length constraints.

**Q: How do I break ties to prefer the shortest or longest subarray with the same maximum sum?**

Control the tie-break at cur == 0: reset when cur <= 0 (dropping zero-sum prefixes) to favor shorter subarrays, or reset only when cur < 0 to preserve zero-sum prefixes and favor longer subarrays.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

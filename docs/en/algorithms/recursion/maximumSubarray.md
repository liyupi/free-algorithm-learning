# Maximum Subarray (D&C) (最大子数组（分治法）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Divide-and-Conquer Maximum Subarray splits an array at its midpoint and takes the best of three candidates: a subarray strictly in the left half, strictly in the right half, or crossing the midpoint from left to right.

The textbook crossing-scan version runs in O(n log n) time and O(log n) stack space. Augmenting each recursive node with four associative fields (total sum, max prefix, max suffix, and max subarray) turns merging into O(1), speeds full-array solving to O(n), and powers both Segment Tree dynamic range queries and MapReduce parallelism.

Quantitative finance range backtests, distributed cluster log peak detection, and DNA GC-rich segment discovery build on this merge logic. Remember one core intuition: a crossing subarray is simply the best left suffix joined to the best right prefix, and its real superpower over Kadane is associativity for parallel and range-query workloads.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Recursion & Divide-Conquer | `O(n log n)` | `O(log n)` | `O(n log n)` |

![Maximum Subarray (D&C) Whiteboard Diagram](../../../../assets/whiteboard/maximumSubarray-en.jpg)

## Finding the Best Streak Across Nine Days of Net Growth

Imagine reviewing nine consecutive days of net subscriber growth recorded as `[-2, 1, -3, 4, -1, 2, 1, -5, 4]` and asking for the **non-empty contiguous streak** with the largest total gain.

Brute force checks every `(i, j)` pair in $O(n^2)$. If you already know [Kadane's Algorithm](https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), you might wonder why textbooks and senior coding interviews still teach the Divide-and-Conquer solution when Kadane runs in five lines of $O(n)$ time and $O(1)$ space.

Here is the real payoff: Kadane is strictly sequential and answers only a single whole-array static query. The moment a production system needs **parallel cluster aggregation** across hundreds of shards, or **online range queries `[L, R]` with point updates** in $O(\log n)$, linear Kadane cannot keep up—and Divide and Conquer shines.

## Splitting Every Solution Into Three Cases

Following the [Divide and Conquer](https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) blueprint, split `[left, right]` at `mid = left + ((right - left) >> 1)` into `[left, mid]` and `[mid + 1, right]`. Every valid contiguous subarray falls into exactly one of three cases:

1. **Strictly inside the left half** `[left, mid]` → solved recursively (`leftMax`).
2. **Strictly inside the right half** `[mid + 1, right]` → solved recursively (`rightMax`).
3. **Crossing the midpoint seam** between `mid` and `mid + 1` → must include both `arr[mid]` and `arr[mid + 1]`.

Because the two wings of a crossing subarray are completely independent, scanning backward from `mid` to `left` yields the maximum left suffix (`leftSuffixMax`), scanning forward from `mid + 1` to `right` yields the maximum right prefix (`rightPrefixMax`), and their sum gives the exact optimal crossing score `crossMax`. Taking `max(leftMax, rightMax, crossMax)`—with base case `left === right` returning `arr[left]`—completes the recursion.

## Step-by-Step Trace of a Crossing Winner

Split `[-2, 1, -3, 4, -1, 2, 1, -5, 4]` at the top-level midpoint `mid = 4`:

![Scanning backward from mid for best left suffix and forward from mid+1 for best right prefix](../../../../assets/whiteboard/maximumSubarray-crossing-scan-en.jpg)

| Candidate | Subarray / Scan Direction | Winning Slice | Score |
| --- | --- | --- | --- |
| Left half `leftMax` | Recurse on `[-2, 1, -3, 4, -1]` | `[4]` | `4` |
| Right half `rightMax` | Recurse on `[2, 1, -5, 4]` | `[4]` | `4` |
| Crossing left suffix | Scan left from `mid = 4`: `-1, 3, 0, 1, -1` | `[4, -1]` | `3` |
| Crossing right prefix | Scan right from `mid + 1 = 5`: `2, 3, -2, 2` | `[2, 1]` | `3` |
| Combined `crossMax` | Join left suffix + right prefix (`3 + 3`) | `[4, -1, 2, 1]` | `6` |

Neither half exceeds `4` on its own, yet bridging the midpoint seam produces `6`. Each level spawns two half-size subproblems and performs an $O(n)$ scan, giving $T(n) = 2T(n / 2) + O(n) \Rightarrow O(n \log n)$ time and $O(\log n)$ stack space.

## Upgrading to O(n) Four-Tuple Merges and Segment Trees

Why did the classic version spend $O(n)$ per level scanning outward from `mid`? Because each child returned only a single number! Instead, have every interval return a **four-field summary struct**:

![Associative O(1) merge of child 4-tuples (total, lMax, rMax, mMax) powering Segment Trees and parallel Reduce](../../../../assets/whiteboard/maximumSubarray-segment-info-en.jpg)

- `total`: sum of all elements in the interval
- `lMax`: maximum prefix sum anchored at the left edge
- `rMax`: maximum suffix sum anchored at the right edge
- `mMax`: maximum contiguous subarray sum anywhere inside the interval

Combining left summary `L` and right summary `R` now takes **zero loops**—just four strictly $O(1)$ associative equations:

$$\begin{aligned}
P.\text{total} &= L.\text{total} + R.\text{total} \\
P.\text{lMax} &= \max(L.\text{lMax},\; L.\text{total} + R.\text{lMax}) \\
P.\text{rMax} &= \max(R.\text{rMax},\; R.\text{total} + L.\text{rMax}) \\
P.\text{mMax} &= \max(L.\text{mMax},\; R.\text{mMax},\; L.\text{rMax} + R.\text{lMax})
\end{aligned}$$

**That single upgrade changes the recurrence to $T(n) = 2T(n / 2) + O(1) \Rightarrow O(n)$ total time!** Better yet, dropping those exact four lines into a [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) `pushUp` function unlocks $O(\log n)$ point updates and $O(\log n)$ arbitrary `[L, R]` range maximum-subarray queries.

| Approach | Whole-Array Time | Extra Space | Online `[L, R]` Queries & Updates | Parallel Cluster Reduce |
| --- | --- | --- | --- | --- |
| Brute Force | $O(n^2)$ | $O(1)$ | Impractical | Moderate |
| [Kadane's Algorithm](https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(n)$ | $O(1)$ | No (full rescan) | Poor (strictly sequential) |
| [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) Min-Prefix | $O(n)$ | $O(1)$ | No point updates | Requires parallel scan |
| Classic Crossing-Scan D&C | $O(n \log n)$ | $O(\log n)$ | Static whole array | Parallelizable |
| 4-Tuple D&C + [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(n)$ build | $O(n)$ tree / $O(\log n)$ stack | Native $O(\log n)$ | Ideal (4 numbers per shard) |

## Four Production Engineering Use Cases

In **quantitative finance and time-series dashboards**, analysts query the strongest rally or worst drawdown (negated maximum subarray) over arbitrary date windows `[t1, t2]` while streaming price adjustments update historical ticks—powered directly by the 4-tuple Segment Tree.

In **distributed MapReduce / Spark analytics**, scanning 10 billion per-minute deltas across 200 worker machines cannot run sequential Kadane efficiently. With 4-tuple reduction, every worker summarizes its shard into just 4 integers, and the coordinator merges 200 tuples in microseconds.

In **bioinformatics**, scoring G/C bases positively and A/T negatively turns DNA GC-rich island discovery on huge chromosomes into parallel maximum-subarray search.

In **signal processing and computer vision**, detecting peak-energy intervals in 1D radar traces or row-compressed 2D image strips leverages the exact same associative merge.

## Choosing Between Divide and Conquer, Kadane, and Prefix Sum

In an interview, start with 5-line [Kadane's Algorithm](https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) ($O(n)$ time, $O(1)$ space) for a static whole-array query (or [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) minus the minimum prior prefix). Then proactively mention the 4-tuple Divide-and-Conquer merge whenever follow-ups introduce distributed sharding or dynamic `[L, R]` range queries via a [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Classic Crossing-Scan D&C, Then Upgrade to 4-Tuple Merges

### 1. Classic O(n log n) Crossing-Scan Divide and Conquer

Watch one crucial bug guard: initialize `leftSuffixMax` and `rightPrefixMax` to `-Infinity` (or `INT_MIN`), **never `0`**, so all-negative inputs like `[-5, -2, -8]` correctly return `-2` instead of falsely returning `0`.

#### 💻 Classic O(n log n) Divide-and-Conquer Maximum Subarray With Indices

<details open>
<summary><b>Python</b></summary>

```python
def max_subarray_dc(nums: list[int]) -> tuple[int, int, int]:
    def max_crossing(left: int, mid: int, right: int) -> tuple[int, int, int]:
        left_best = float("-inf")
        acc = 0
        best_l = mid
        for i in range(mid, left - 1, -1):
            acc += nums[i]
            if acc > left_best:
                left_best = acc
                best_l = i

        right_best = float("-inf")
        acc = 0
        best_r = mid + 1
        for j in range(mid + 1, right + 1):
            acc += nums[j]
            if acc > right_best:
                right_best = acc
                best_r = j
        return int(left_best + right_best), best_l, best_r

    def solve(left: int, right: int) -> tuple[int, int, int]:
        if left == right:
            return nums[left], left, right
        mid = (left + right) // 2
        left_res = solve(left, mid)
        right_res = solve(mid + 1, right)
        cross_res = max_crossing(left, mid, right)
        return max(left_res, right_res, cross_res, key=lambda x: x[0])

    return solve(0, len(nums) - 1)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 经典分治版：拆成左半最优、右半最优、跨中点最优三者取大
function maxSubArrayDC(nums) {
  if (nums.length === 0) throw new Error("数组不能为空");

  function maxCrossing(left, mid, right) {
    // 必须初始化为 -Infinity，严防全负数数组被 0 误覆盖
    let leftBest = -Infinity;
    let acc = 0;
    let bestL = mid;
    for (let i = mid; i >= left; i--) {
      acc += nums[i];
      if (acc > leftBest) {
        leftBest = acc;
        bestL = i;
      }
    }

    let rightBest = -Infinity;
    acc = 0;
    let bestR = mid + 1;
    for (let j = mid + 1; j <= right; j++) {
      acc += nums[j];
      if (acc > rightBest) {
        rightBest = acc;
        bestR = j;
      }
    }
    return { sum: leftBest + rightBest, start: bestL, end: bestR };
  }

  function solve(left, right) {
    if (left === right) {
      return { sum: nums[left], start: left, end: right };
    }
    const mid = left + Math.floor((right - left) / 2);
    const leftRes = solve(left, mid);
    const rightRes = solve(mid + 1, right);
    const crossRes = maxCrossing(left, mid, right);

    let best = leftRes;
    if (rightRes.sum > best.sum) best = rightRes;
    if (crossRes.sum > best.sum) best = crossRes;
    return best;
  }

  return solve(0, nums.length - 1);
}

const r1 = maxSubArrayDC([-2, 1, -3, 4, -1, 2, 1, -5, 4]);
const r2 = maxSubArrayDC([-8, -3, -6, -2, -5]);
const r3 = maxSubArrayDC([7]);

console.log("经典样例:", JSON.stringify(r1));
console.log("全负数样例:", JSON.stringify(r2));
console.log("单元素样例:", JSON.stringify(r3));

const ok =
  r1.sum === 6 && r1.start === 3 && r1.end === 6 &&
  r2.sum === -2 && r2.start === 3 && r2.end === 3 &&
  r3.sum === 7;
console.log(ok ? "✅ 经典跨中点分治最大子数组自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface SubarrayResult {
  sum: number;
  start: number;
  end: number;
}

export function maxSubArrayDC(nums: number[]): SubarrayResult {
  const maxCrossing = (left: number, mid: number, right: number): SubarrayResult => {
    let leftBest = -Infinity;
    let acc = 0;
    let bestL = mid;
    for (let i = mid; i >= left; i--) {
      acc += nums[i];
      if (acc > leftBest) {
        leftBest = acc;
        bestL = i;
      }
    }
    let rightBest = -Infinity;
    acc = 0;
    let bestR = mid + 1;
    for (let j = mid + 1; j <= right; j++) {
      acc += nums[j];
      if (acc > rightBest) {
        rightBest = acc;
        bestR = j;
      }
    }
    return { sum: leftBest + rightBest, start: bestL, end: bestR };
  };

  const solve = (left: number, right: number): SubarrayResult => {
    if (left === right) return { sum: nums[left], start: left, end: right };
    const mid = left + Math.floor((right - left) / 2);
    const a = solve(left, mid);
    const b = solve(mid + 1, right);
    const c = maxCrossing(left, mid, right);
    let best = a;
    if (b.sum > best.sum) best = b;
    if (c.sum > best.sum) best = c;
    return best;
  };

  return solve(0, nums.length - 1);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MaxSubarrayDC {
    public static int maxSubArray(int[] nums) {
        return solve(nums, 0, nums.length - 1);
    }

    private static int solve(int[] nums, int left, int right) {
        if (left == right) return nums[left];
        int mid = left + (right - left) / 2;
        int leftMax = solve(nums, left, mid);
        int rightMax = solve(nums, mid + 1, right);
        int crossMax = maxCrossing(nums, left, mid, right);
        return Math.max(Math.max(leftMax, rightMax), crossMax);
    }

    private static int maxCrossing(int[] nums, int left, int mid, int right) {
        int leftBest = Integer.MIN_VALUE, acc = 0;
        for (int i = mid; i >= left; i--) {
            acc += nums[i];
            leftBest = Math.max(leftBest, acc);
        }
        int rightBest = Integer.MIN_VALUE;
        acc = 0;
        for (int j = mid + 1; j <= right; j++) {
            acc += nums[j];
            rightBest = Math.max(rightBest, acc);
        }
        return leftBest + rightBest;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <limits>
#include <vector>

int maxCrossing(const std::vector<int>& nums, int left, int mid, int right) {
    int leftBest = std::numeric_limits<int>::min(), acc = 0;
    for (int i = mid; i >= left; --i) {
        acc += nums[i];
        leftBest = std::max(leftBest, acc);
    }
    int rightBest = std::numeric_limits<int>::min();
    acc = 0;
    for (int j = mid + 1; j <= right; ++j) {
        acc += nums[j];
        rightBest = std::max(rightBest, acc);
    }
    return leftBest + rightBest;
}

int solveMaxSubarray(const std::vector<int>& nums, int left, int right) {
    if (left == right) return nums[left];
    int mid = left + (right - left) / 2;
    int l = solveMaxSubarray(nums, left, mid);
    int r = solveMaxSubarray(nums, mid + 1, right);
    int c = maxCrossing(nums, left, mid, right);
    return std::max({l, r, c});
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package divideconquer

import "math"

func MaxSubArrayDC(nums []int) int {
	var solve func(int, int) int
	solve = func(left, right int) int {
		if left == right {
			return nums[left]
		}
		mid := left + (right-left)/2
		lMax := solve(left, mid)
		rMax := solve(mid+1, right)

		leftBest, acc := math.MinInt, 0
		for i := mid; i >= left; i-- {
			acc += nums[i]
			if acc > leftBest {
				leftBest = acc
			}
		}
		rightBest := math.MinInt
		acc = 0
		for j := mid + 1; j <= right; j++ {
			acc += nums[j]
			if acc > rightBest {
				rightBest = acc
			}
		}
		best := lMax
		if rMax > best {
			best = rMax
		}
		if leftBest+rightBest > best {
			best = leftBest + rightBest
		}
		return best
	}
	return solve(0, len(nums)-1)
}
```

</details>


### 2. O(n) Associative Four-Tuple Divide and Conquer

Now eliminate the inner loop completely with `mergeInfo(L, R)`. The live test also simulates splitting the input across 3 independent shards and combining only their 4-field summaries to reproduce the exact cross-shard optimum.

#### 💻 O(n) Associative 4-Tuple Divide and Conquer (Segment Tree Ready)

<details open>
<summary><b>Python</b></summary>

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class SegmentInfo:
    total: int
    l_max: int
    r_max: int
    m_max: int

def merge_info(left: SegmentInfo, right: SegmentInfo) -> SegmentInfo:
    return SegmentInfo(
        total=left.total + right.total,
        l_max=max(left.l_max, left.total + right.l_max),
        r_max=max(right.r_max, right.total + left.r_max),
        m_max=max(left.m_max, right.m_max, left.r_max + right.l_max),
    )

def max_subarray_optimal_dc(nums: list[int]) -> int:
    def build(lo: int, hi: int) -> SegmentInfo:
        if lo == hi:
            v = nums[lo]
            return SegmentInfo(v, v, v, v)
        mid = (lo + hi) // 2
        return merge_info(build(lo, mid), build(mid + 1, hi))

    return build(0, len(nums) - 1).m_max
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// O(1) 结合律合并函数：既支持 O(n) 分治求解，又可直接接入线段树与分布式 Reduce
function mergeInfo(L, R) {
  return {
    total: L.total + R.total,
    lMax: Math.max(L.lMax, L.total + R.lMax),
    rMax: Math.max(R.rMax, R.total + L.rMax),
    mMax: Math.max(L.mMax, R.mMax, L.rMax + R.lMax),
  };
}

function buildInfo(nums, left, right) {
  if (left === right) {
    const v = nums[left];
    return { total: v, lMax: v, rMax: v, mMax: v };
  }
  const mid = left + Math.floor((right - left) / 2);
  const L = buildInfo(nums, left, mid);
  const R = buildInfo(nums, mid + 1, right);
  return mergeInfo(L, R);
}

function maxSubArrayOptimalDC(nums) {
  return buildInfo(nums, 0, nums.length - 1).mMax;
}

const data = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
const fullAns = maxSubArrayOptimalDC(data);

// 模拟分布式 3 台机器分片各自独立归约，协调节点只靠 4 个整数合并
const shard1 = buildInfo(data, 0, 2); // [-2, 1, -3]
const shard2 = buildInfo(data, 3, 5); // [4, -1, 2]
const shard3 = buildInfo(data, 6, 8); // [1, -5, 4]
const distributed = mergeInfo(mergeInfo(shard1, shard2), shard3);
const allNeg = maxSubArrayOptimalDC([-9, -4, -12, -2]);

console.log("整数组 O(n) 分治结果:", fullAns);
console.log("3 节点分片归约摘要:", JSON.stringify(distributed));
console.log("全负数数组结果:", allNeg);

const ok =
  fullAns === 6 &&
  distributed.mMax === 6 &&
  distributed.total === 1 &&
  allNeg === -2;
console.log(ok ? "✅ 四元组结合律分治与分片归约校验全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface SegmentInfo {
  total: number;
  lMax: number;
  rMax: number;
  mMax: number;
}

export function mergeInfo(L: SegmentInfo, R: SegmentInfo): SegmentInfo {
  return {
    total: L.total + R.total,
    lMax: Math.max(L.lMax, L.total + R.lMax),
    rMax: Math.max(R.rMax, R.total + L.rMax),
    mMax: Math.max(L.mMax, R.mMax, L.rMax + R.lMax),
  };
}

export function maxSubArrayOptimalDC(nums: number[]): number {
  const build = (left: number, right: number): SegmentInfo => {
    if (left === right) {
      const v = nums[left];
      return { total: v, lMax: v, rMax: v, mMax: v };
    }
    const mid = left + Math.floor((right - left) / 2);
    return mergeInfo(build(left, mid), build(mid + 1, right));
  };
  return build(0, nums.length - 1).mMax;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MaxSubarraySegmentInfo {
    static class Info {
        int total, lMax, rMax, mMax;
        Info(int total, int lMax, int rMax, int mMax) {
            this.total = total;
            this.lMax = lMax;
            this.rMax = rMax;
            this.mMax = mMax;
        }
    }

    static Info merge(Info L, Info R) {
        int total = L.total + R.total;
        int lMax = Math.max(L.lMax, L.total + R.lMax);
        int rMax = Math.max(R.rMax, R.total + L.rMax);
        int mMax = Math.max(Math.max(L.mMax, R.mMax), L.rMax + R.lMax);
        return new Info(total, lMax, rMax, mMax);
    }

    static Info build(int[] nums, int left, int right) {
        if (left == right) {
            int v = nums[left];
            return new Info(v, v, v, v);
        }
        int mid = left + (right - left) / 2;
        return merge(build(nums, left, mid), build(nums, mid + 1, right));
    }

    public static int maxSubArray(int[] nums) {
        return build(nums, 0, nums.length - 1).mMax;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

struct SegmentInfo {
    int total, lMax, rMax, mMax;
};

SegmentInfo mergeInfo(const SegmentInfo& L, const SegmentInfo& R) {
    return {
        L.total + R.total,
        std::max(L.lMax, L.total + R.lMax),
        std::max(R.rMax, R.total + L.rMax),
        std::max({L.mMax, R.mMax, L.rMax + R.lMax}),
    };
}

SegmentInfo buildInfo(const std::vector<int>& nums, int left, int right) {
    if (left == right) {
        int v = nums[left];
        return {v, v, v, v};
    }
    int mid = left + (right - left) / 2;
    return mergeInfo(buildInfo(nums, left, mid), buildInfo(nums, mid + 1, right));
}

int maxSubArrayOptimalDC(const std::vector<int>& nums) {
    return buildInfo(nums, 0, static_cast<int>(nums.size()) - 1).mMax;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package divideconquer

type SegmentInfo struct {
	Total, LMax, RMax, MMax int
}

func mergeInfo(L, R SegmentInfo) SegmentInfo {
	return SegmentInfo{
		Total: L.Total + R.Total,
		LMax:  max(L.LMax, L.Total+R.LMax),
		RMax:  max(R.RMax, R.Total+L.RMax),
		MMax:  max(L.MMax, max(R.MMax, L.RMax+R.LMax)),
	}
}

func MaxSubArrayOptimalDC(nums []int) int {
	var build func(int, int) SegmentInfo
	build = func(left, right int) SegmentInfo {
		if left == right {
			v := nums[left]
			return SegmentInfo{v, v, v, v}
		}
		mid := left + (right-left)/2
		return mergeInfo(build(left, mid), build(mid+1, right))
	}
	return build(0, len(nums)-1).MMax
}
```

</details>


## Classic Variants of Maximum Subarray

Key follow-ups include **Maximum Sum Circular Subarray (LC 918)** (total sum minus minimum subarray, guarding all-negative inputs), **Maximum Product Subarray (LC 152)** (tracking both max and min because two negatives multiply positive), **length-bounded max subarray** (prefix sum + monotonic deque), and **2D Maximum Submatrix Sum** (compressing column sums between every top/bottom row pair).

## What to Learn Next

1. Contrast this approach directly with [Kadane's Algorithm](https://algo.codefather.cn/en/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and wire the 4-tuple merge into a [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Advance to 2D geometric splitting in [Closest Pair of Points](https://algo.codefather.cn/en/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice coding variations on [Maximum Subarray](https://algo.codefather.cn/en/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Maximum Product Subarray](https://algo.codefather.cn/en/problems/152-maximum-product-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#53 Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) (Medium)
- [#918 Maximum Sum Circular Subarray](https://leetcode.com/problems/maximum-sum-circular-subarray/) (Medium)
- [#152 Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) (Medium)
- [#1749 Maximum Absolute Sum of Any Subarray](https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/) (Medium)

## Frequently Asked Questions

**Q: Why do interviewers ask for Divide and Conquer on Maximum Subarray when Kadane is already O(n)?**

LeetCode 53 explicitly prompts Divide and Conquer as its follow-up because the associative 4-tuple merge generalizes straight to Segment Trees (O(log n) updates and arbitrary [L, R] queries) and parallel MapReduce aggregation.

**Q: Does Divide-and-Conquer Maximum Subarray work correctly when every element is negative?**

Yes, as long as base cases return arr[left] directly and crossing suffix/prefix trackers start at -Infinity (never 0), ensuring the least-negative single element is returned.

**Q: How does the 4-tuple Divide-and-Conquer version drop time complexity from O(n log n) to O(n)?**

Replacing the O(n) crossing scan per node with four O(1) operations transforms T(n) = 2T(n/2) + O(n) into T(n) = 2T(n/2) + O(1), which evaluates to O(n) by the Master Theorem.

**Q: What is the difference between a Subarray and a Subsequence?**

A subarray must be contiguous with no gaps, whereas a subsequence can skip elements while preserving order. Max subsequence sum trivially sums all positive values; contiguity is what makes Maximum Subarray interesting.

**Q: How does the 4-tuple combine with a Segment Tree for point updates and [L, R] range queries?**

Store (total, lMax, rMax, mMax) in every Segment Tree node. Point updates recompute ancestors bottom-up via mergeInfo, and range queries combine the O(log n) covering nodes left-to-right via the same mergeInfo in O(log n) total time.

**Q: Can Divide and Conquer also return the exact start and end indices of the maximum subarray?**

Yes—simply record bestLeft while updating leftSuffixMax and bestRight while updating rightPrefixMax, returning { sum, start, end } from each recursive call and picking the highest-sum tuple.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

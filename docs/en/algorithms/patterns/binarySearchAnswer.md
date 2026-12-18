# Binary Search on Answer (二分答案模板)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Search on Answer reframes a hard optimization problem into a simple yes-or-no feasibility check: pick a candidate answer mid inside the monotonic value range [lo, hi] and test check(mid). It does not require the input array to be sorted—whenever feasibility forms a clean False..False/True..True split, runtime drops from O(n * U) down to O(n log U).

It drives cloud capacity auto-scaling, distributed shard balancing, video bitrate optimization, and every interview classic phrased as "minimize the maximum" or "maximize the minimum."

Remember one core shift first: stop computing the optimum directly—guess a candidate, verify it greedily in O(n), and halve a billion-sized answer range in 30 iterations.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n log U)` | `O(1)` | `O(n log U)` |

![Binary Search on Answer Whiteboard Diagram](../../../../assets/whiteboard/binarySearchAnswer-en.jpg)

## Choosing the Right Coffee Machine for a Festival Rush

Imagine a specialty café with 4 group orders of sizes `[3, 6, 7, 11]` that must all finish within `8` hours, and the espresso machine works on only one batch per hour (leftover minutes in an hour do not roll over to the next batch). Faster machines cost more—what is the **minimum hourly rate** needed to finish on time? This is the exact structure of LeetCode 875 (Koko Eating Bananas).

Testing speeds `1, 2, 3, ...` linearly takes $O(n \cdot U)$ and times out when batch sizes hit $10^9$. **Binary Search on Answer** flips the problem from computing an optimum directly into answering a trivial yes-or-no question: *if the machine makes `mid` cups per hour, can we finish in 8 hours?*

## Monotonic Feasibility and the 4-Step Template

Checking a candidate rate `mid` takes a single $O(n)$ pass: sum `ceil(p / mid)` across all batches and test whether `hours <= 8`. Across the answer domain `[1, 11]`, feasibility forms a crisp monotonic split: `❌ ❌ ❌ ✅ ✅ ✅ ✅ ✅ ✅ ✅ ✅`. Our goal is simply the leftmost `✅`.

![Minimize-the-max left-bound floor midpoint vs. maximize-the-min right-bound ceiling midpoint](../../../../assets/whiteboard/binarySearchAnswer-min-vs-max-en.jpg)

Trace `piles = [3, 6, 7, 11]`, `h = 8` over `[lo, hi] = [1, 11]`:

| Round | Range `[lo, hi]` | Midpoint `mid` | Total hours `sum(ceil(p / mid))` | `<= 8`? | Next range |
| --- | --- | --- | --- | --- | --- |
| 1 | `[1, 11]` | `6` | `1 + 1 + 2 + 2 = 6` | `✅` | Try slower: `hi = 6` |
| 2 | `[1, 6]` | `3` | `1 + 2 + 3 + 4 = 10` | `❌` | Too slow: `lo = 4` |
| 3 | `[4, 6]` | `5` | `1 + 2 + 2 + 3 = 8` | `✅` | Try slower: `hi = 5` |
| 4 | `[4, 5]` | `4` | `1 + 2 + 2 + 3 = 8` | `✅` | `hi = 4` → `lo === hi === 4` |

Even when $U = 10^9$, $\log_2(10^9) \approx 30$ iterations collapse an intractable search into $O(n \log U)$.

**Every Binary Search on Answer solution has four steps: bracket `[lo, hi]`, write a monotonic `check(mid)`, pick left-bound vs right-bound rounding, and avoid overflow or infinite loops.**

| Optimization Type | Feasibility Pattern | Midpoint Formula | When `check(mid)` is True | When False | Classics |
| --- | --- | --- | --- | --- | --- |
| Minimize the maximum / min speed | `❌ ❌ ✅ ✅ ✅` (left bound) | Floor `lo + Math.floor((hi - lo) / 2)` | `hi = mid` | `lo = mid + 1` | LC 875, LC 1011, LC 410 |
| Maximize the minimum / max gap | `✅ ✅ ✅ ❌ ❌` (right bound) | Ceiling `lo + Math.floor((hi - lo + 1) / 2)` | `lo = mid` | `hi = mid - 1` | LC 1552, Ribbon Cutting |

Watch that ceiling midpoint on row 2: whenever your update branch writes `lo = mid`, rounding down stalls forever on adjacent pairs like `[4, 5]`. Adding `+ 1` before dividing by 2 prevents infinite loops completely.

## Where Binary Search on Answer Powers Real-World Engineering

**Cloud Auto-Scaling Capacity Planners** binary-search the minimum worker pod count that satisfies a batch SLA deadline using a greedy job-assignment simulator as `check(mid)`.

**Distributed Data Shard Balancing** (Spark, MapReduce) partitions ordered key blocks across `k` workers so the heaviest shard's workload is minimized—literally LC 410 Split Array Largest Sum in production. **Video Transcoding Rate Control** binary-searches quantization parameters `QP` to maximize visual quality under a strict file-size ceiling, and scheduling tools use it to compute minimum daily study or delivery budgets.

## Binary Search on Answer vs. Classic Binary Search

Classic [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) searches **sorted array indices** in $O(\log n)$. Binary Search on Answer searches a **virtual answer value domain `[lo, hi]`** in $O(n \log U)$ and never requires the input array itself to be sorted. Always pick safe bounds—for Split Array Largest Sum, `lo = max(nums)` (each single item must fit) and `hi = sum(nums)` (one single shard).

## Hands-On: Minimum Speed and Split Array Largest Sum

### 1. Left-Bound Template: Minimum Coffee/Eating Speed (LC 875)

Notice the exact integer ceiling `Math.floor((pile + speed - 1) / speed)`, avoiding floating-point inaccuracy across languages.

#### 💻 Left-Bound Binary Search on Answer: Min Rate (LC 875)

<details open>
<summary><b>Python</b></summary>

```python
def min_eating_speed(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)

    def can_finish(speed: int) -> bool:
        hours = 0
        for p in piles:
            hours += (p + speed - 1) // speed
            if hours > h:
                return False
        return True

    while lo < hi:
        mid = lo + (hi - lo) // 2
        if can_finish(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function minEatingSpeed(piles, h) {
  let lo = 1;
  let hi = 0;
  for (const p of piles) {
    if (p > hi) hi = p;
  }

  // 判定：每小时出 speed 杯，能否在 h 小时内做完所有订单
  const canFinish = (speed) => {
    let hours = 0;
    for (const p of piles) {
      hours += Math.floor((p + speed - 1) / speed);
      if (hours > h) return false;
    }
    return true;
  };

  // 值域分布 ❌ ❌ ❌ ✅ ✅ ✅，向下取整找第一个 ✅
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (canFinish(mid)) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
}

// 运行多组自测
const r1 = minEatingSpeed([3, 6, 7, 11], 8);          // 4
const r2 = minEatingSpeed([30, 11, 23, 4, 20], 5);    // 30
const r3 = minEatingSpeed([30, 11, 23, 4, 20], 6);    // 23
console.log("最小速度结果:", { r1, r2, r3 });
console.log(r1 === 4 && r2 === 30 && r3 === 23 ? "✅ 二分答案最小速度模板自测通过" : "❌ 请检查判定函数与边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function minEatingSpeed(piles: number[], h: number): number {
  let lo = 1;
  let hi = Math.max(...piles);

  const canFinish = (speed: number): boolean => {
    let hours = 0;
    for (const p of piles) {
      hours += Math.floor((p + speed - 1) / speed);
      if (hours > h) return false;
    }
    return true;
  };

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (canFinish(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MinEatingSpeed {
    public static int minEatingSpeed(int[] piles, int h) {
        int lo = 1, hi = 0;
        for (int p : piles) hi = Math.max(hi, p);

        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (canFinish(piles, h, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    private static boolean canFinish(int[] piles, int h, int speed) {
        long hours = 0;
        for (int p : piles) {
            hours += (p + speed - 1L) / speed;
            if (hours > h) return false;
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

int minEatingSpeed(const std::vector<int>& piles, int h) {
    int lo = 1;
    int hi = *std::max_element(piles.begin(), piles.end());

    auto canFinish = [&](int speed) {
        long long hours = 0;
        for (int p : piles) {
            hours += (static_cast<long long>(p) + speed - 1) / speed;
            if (hours > h) return false;
        }
        return true;
    };

    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (canFinish(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MinEatingSpeed(piles []int, h int) int {
	lo, hi := 1, 0
	for _, p := range piles {
		if p > hi {
			hi = p
		}
	}

	canFinish := func(speed int) bool {
		var hours int64 = 0
		for _, p := range piles {
			hours += int64((p + speed - 1) / speed)
			if hours > int64(h) {
				return false
			}
		}
		return true
	}

	for lo < hi {
		mid := lo + (hi-lo)/2
		if canFinish(mid) {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return lo
}
```

</details>


### 2. Minimize the Maximum: Split Array Largest Sum (LC 410)

Pack elements greedily into contiguous subarrays without exceeding `limit`. If the needed piece count is `<= k`, `limit` is feasible and we tighten `hi = mid`; otherwise we raise `lo = mid + 1`.

![Greedy check(18) packing (7, 2, 5, 10, 8) into two subarrays within limit 18](../../../../assets/whiteboard/binarySearchAnswer-split-greedy-en.jpg)

#### 💻 Minimize the Maximum: Split Array Largest Sum (LC 410)

<details open>
<summary><b>Python</b></summary>

```python
def split_array(nums: list[int], k: int) -> int:
    lo, hi = max(nums), sum(nums)

    def can_split(limit: int) -> bool:
        pieces = 1
        cur_sum = 0
        for x in nums:
            if cur_sum + x > limit:
                pieces += 1
                cur_sum = x
                if pieces > k:
                    return False
            else:
                cur_sum += x
        return True

    while lo < hi:
        mid = lo + (hi - lo) // 2
        if can_split(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function splitArray(nums, k) {
  // 下界至少装得下单个最大值，上界是所有元素合为 1 段的总和
  let lo = 0;
  let hi = 0;
  for (const x of nums) {
    if (x > lo) lo = x;
    hi += x;
  }

  // 判定：每段和不超过 limit，最少需要切成几段，能否 <= k
  const canSplit = (limit) => {
    let pieces = 1;
    let curSum = 0;
    for (const x of nums) {
      if (curSum + x > limit) {
        pieces++;
        curSum = x;
        if (pieces > k) return false;
      } else {
        curSum += x;
      }
    }
    return true;
  };

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (canSplit(mid)) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
}

// 运行多组自测
const s1 = splitArray([7, 2, 5, 10, 8], 2); // [7,2,5] 与 [10,8] -> 18
const s2 = splitArray([1, 2, 3, 4, 5], 2);  // [1,2,3] 与 [4,5] -> 9
const s3 = splitArray([1, 4, 4], 3);        // [1], [4], [4] -> 4
console.log("分割数组最小化最大和:", { s1, s2, s3 });
console.log(s1 === 18 && s2 === 9 && s3 === 4 ? "✅ 分割数组最大值二分答案自测通过" : "❌ 请检查贪心切段逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function splitArray(nums: number[], k: number): number {
  let lo = 0;
  let hi = 0;
  for (const x of nums) {
    if (x > lo) lo = x;
    hi += x;
  }

  const canSplit = (limit: number): boolean => {
    let pieces = 1;
    let curSum = 0;
    for (const x of nums) {
      if (curSum + x > limit) {
        pieces++;
        curSum = x;
        if (pieces > k) return false;
      } else {
        curSum += x;
      }
    }
    return true;
  };

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (canSplit(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SplitArrayLargestSum {
    public static int splitArray(int[] nums, int k) {
        long lo = 0, hi = 0;
        for (int x : nums) {
            lo = Math.max(lo, x);
            hi += x;
        }

        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            if (canSplit(nums, k, mid)) hi = mid;
            else lo = mid + 1;
        }
        return (int) lo;
    }

    private static boolean canSplit(int[] nums, int k, long limit) {
        int pieces = 1;
        long curSum = 0;
        for (int x : nums) {
            if (curSum + x > limit) {
                pieces++;
                curSum = x;
                if (pieces > k) return false;
            } else {
                curSum += x;
            }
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

int splitArray(const std::vector<int>& nums, int k) {
    long long lo = 0, hi = 0;
    for (int x : nums) {
        lo = std::max<long long>(lo, x);
        hi += x;
    }

    auto canSplit = [&](long long limit) {
        int pieces = 1;
        long long curSum = 0;
        for (int x : nums) {
            if (curSum + x > limit) {
                ++pieces;
                curSum = x;
                if (pieces > k) return false;
            } else {
                curSum += x;
            }
        }
        return true;
    };

    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (canSplit(mid)) hi = mid;
        else lo = mid + 1;
    }
    return static_cast<int>(lo);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func SplitArray(nums []int, k int) int {
	var lo, hi int64 = 0, 0
	for _, x := range nums {
		if int64(x) > lo {
			lo = int64(x)
		}
		hi += int64(x)
	}

	canSplit := func(limit int64) bool {
		pieces := 1
		var curSum int64 = 0
		for _, x := range nums {
			if curSum+int64(x) > limit {
				pieces++
				curSum = int64(x)
				if pieces > k {
					return false
				}
			} else {
				curSum += int64(x)
			}
		}
		return true
	}

	for lo < hi {
		mid := lo + (hi-lo)/2
		if canSplit(mid) {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return int(lo)
}
```

</details>


## Variants and What to Learn Next

Three variations unlock the rest of the pattern: **maximize-the-minimum** right-bound searches (using ceiling midpoints), **floating-point binary search** (running 100 fixed iterations to bypass epsilon deadlocks), and **graph-connectivity checks** (pairing binary search with BFS or Union-Find as in LC 1631).

Pair this with [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Activity Selection](https://algo.codefather.cn/en/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then practice [Search Insert Position](https://algo.codefather.cn/en/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Find First and Last Position](https://algo.codefather.cn/en/problems/34-find-first-and-last-position-of-element-in-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Find the Duplicate Number](https://algo.codefather.cn/en/problems/287-find-the-duplicate-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#875 Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) (Medium)
- [#1011 Capacity To Ship Packages Within D Days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) (Medium)
- [#410 Split Array Largest Sum](https://leetcode.com/problems/split-array-largest-sum/) (Hard)
- [#1482 Minimum Number of Days to Make m Bouquets](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/) (Medium)
- [#287 Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/) (Medium)

## Frequently Asked Questions

**Q: What problem phrasing immediately signals Binary Search on Answer?**

Look for phrases like 'minimize the maximum', 'maximize the minimum', 'minimum speed/capacity to finish within D days', or 'maximum distance between K items'—almost all reduce to Binary Search on Answer.

**Q: How should I design check(mid) so Binary Search on Answer stays fast?**

Since the outer binary search runs only ~30 iterations, keeping check(mid) at O(n) (usually a single greedy left-to-right pass, or occasionally a BFS/Union-Find check) keeps total runtime blazingly fast.

**Q: Why is integer ceiling (a + b - 1) / b preferred over floating-point Math.ceil(a / b)?**

Converting large 64-bit integers to double for Math.ceil can lose precision past 2^53 and produce off-by-one errors. Pure integer arithmetic (a + b - 1) / b (or 1 + (a - 1) / b to avoid addition overflow) is exact and faster.

**Q: How does Find the Duplicate Number (LC 287) use Binary Search on Answer on an unsorted array?**

Binary-search value domain [1, n] and count how many array elements are <= mid. By the pigeonhole principle, the count exceeds mid if and only if the duplicate lies in [1, mid], yielding an O(n log n) time, O(1) space solution.

**Q: How do I prevent infinite loops when the answer space is floating-point?**

Run a fixed 80–100 iterations rather than while (hi - lo > eps). Halving 100 times shrinks any reasonable interval below 64-bit floating-point precision and makes infinite loops impossible.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Quickselect (Top-K) (快速选择（Top-K）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Quickselect finds the Kth largest or Kth smallest element in an unsorted array without sorting the entire input. It reuses Quick Sort's partition step to split elements around a pivot, then descends exclusively into the single side containing the target rank while discarding the rest.

By pruning roughly half the array each round, Quickselect cuts average runtime from O(n log n) down to linear O(n) with O(1) extra space in iterative form. It mutates the array in place, is unstable, and risks an O(n²) worst case unless protected by random pivot selection or 3-way partitioning.

Production systems rely on Quickselect for P95/P99 API latency percentiles, database LIMIT K partial sorting, recommendation Top-K truncation, and C++ std::nth_element.

Remember one core rule first: partition once, then recurse into only one side. That single shortcut explains both its O(n) speed and how it complements a size-K Min-Heap for streaming data.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n)` | `O(1)` | `O(n²)` |

![Quickselect (Top-K) Whiteboard Diagram](../../../../assets/whiteboard/quickSelect-en.jpg)

## Finding Top 10 Contest Winners Without Sorting Everyone

Suppose Yupi runs a coding contest with `1,000` submissions and needs the Top `10` finalists right away. Sorting all `1,000` entries from rank `1` down to rank `1,000` wastes most of the work ordering contestants who will never win a prize.

**Quickselect** eliminates all of that wasted effort. Pick one submission as a score threshold (the **Pivot**) and partition all entries into two groups: lower scores on the left, higher scores on the right. If `100` entries land on the high side, every single Top `10` winner must live inside those `100` entries—you can throw away all `900` entries on the left without ever touching them again.

Created by Tony Hoare alongside [Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), Quickselect uses the exact same partition routine but only follows the **one** side that contains the target rank.

## Why Recursing Into One Side Achieves $O(n)$ Linear Time

Why does dropping one recursive branch turn an $O(n \log n)$ sort into a linear $O(n)$ selection algorithm?

![Quick Sort recursing both sides in O(n log n) vs. Quickselect pruning one side to O(n)](../../../../assets/whiteboard/quickSelect-one-side-prune-en.jpg)

In Quick Sort, every level of recursion processes both halves, so all $\log_2 n$ levels each scan $n$ items for $O(n \log n)$ total work. In Quickselect, an average pivot splits the active range roughly in half and discards the irrelevant side immediately. Pass 1 scans $n$ items, Pass 2 scans $\frac{n}{2}$, Pass 3 scans $\frac{n}{4}$, and so on:

$$n + \frac{n}{2} + \frac{n}{4} + \frac{n}{8} + \dots < 2n$$

**Even across 100 million elements, the geometric sum of all passes stays strictly under $2n$—true linear $O(n)$ average time.**

Better still, because Quickselect only ever advances into a single subarray, tail recursion collapses into a plain `while (left <= right)` loop with strict $O(1)$ extra space.

## Step-by-Step Trace Finding the 2nd Largest Element

Let's trace finding the **2nd largest** value (`k = 2`) in `[38, 72, 19, 95, 64, 51]` (`n = 6`).

First, convert rank into a 0-based ascending target index: the `k`-th largest element sits at `target = n - k = 6 - 2 = 4`.

| Pass | Active Range | Pivot | Array After Partition | Pivot Index `p` | Decision vs. `target = 4` |
| --- | --- | --- | --- | --- | --- |
| Pass 1 | `[0, 5]` | `51` | `[38, 19, 51, 95, 64, 72]` | `p = 2` | `2 < 4`: discard `[0, 2]`, narrow to `[3, 5]` |
| Pass 2 | `[3, 5]` | `72` | `[38, 19, 51, 64, 72, 95]` | `p = 4` | `4 === 4`: exact hit, return `72` |

Notice `[38, 19]` on the left remains unsorted—Quickselect never wasted a single comparison on it, yet index `4` (`72`) and everything to its right (`95`) are guaranteed to be the Top 2 elements.

| Metric | Performance | Reason |
| --- | --- | --- |
| Best Time | $O(n)$ | First pivot lands directly on `target` |
| Average Time | $O(n)$ | Geometric reduction sums to $< 2n$ work |
| Worst Time | $O(n^2)$ | Repeated min/max pivots without randomization or 3-way split |
| Auxiliary Space | $O(1)$ | Iterative loop with in-place partitioning |
| Stability | Unstable | Partition swaps reorder equal keys |

## Production Engineering Scenarios Powered by Quickselect

In real-world backend and data infrastructure, Quickselect runs quietly inside performance-critical pipelines.

**APM P95 / P99 latency percentile dashboards** collect millions of request latencies per minute and need the exact value at rank `0.99 * n`. Instead of sorting the entire batch in $O(n \log n)$, engines call Quickselect (via C++ `std::nth_element` or NumPy `np.partition`) to extract P50, P95, and P99 in linear $O(n)$ time.

**Database `ORDER BY ... LIMIT K` partial sorting** avoids ordering hundreds of thousands of rows when an API only returns the first 20 items: isolate the Top K boundary in $O(n)$, then sort just those K rows in $O(K \log K)$.

**Recommendation retrieval truncation** narrows thousands of coarse candidates down to the top few hundred items fed into expensive deep-ranking models without allocating heap structures.

**Robust statistics & anomaly detection** compute medians and interquartile ranges (P25, P50, P75) in linear time to filter outliers from telemetry and risk metrics.

## Quickselect vs. Min-Heap Top-K vs. Full Sorting

When asked for Top-K in interviews, weigh three tools cleanly:

Choose **Quickselect** when all data fits in an in-memory array and in-place mutation is acceptable—it delivers the fastest single-machine throughput ($O(n)$ average time, $O(1)$ space, high CPU cache locality).

Choose a **size-K Min-Heap** ([Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)) when handling **infinite streams**, huge disk files that cannot fit in RAM, immutable inputs, or strict worst-case latency SLAs—it guarantees $O(n \log K)$ time and $O(K)$ memory.

Choose **Full Sorting** only when you need repeated queries across arbitrary ranks or a completely ordered output. See [Quick Sort vs. Heap Sort](https://algo.codefather.cn/en/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for deeper hardware trade-offs.

## Build Iterative Quickselect, Then Upgrade to 3-Way Top-K

![Dutch National Flag 3-way partition groups all duplicates into (lt..gt) for an instant single-pass hit](../../../../assets/whiteboard/quickSelect-3way-partition-en.jpg)

### 1. Start With Randomized Iterative Quickselect

Two safeguards turn textbook Quickselect into clean interview code: pick a **random pivot** inside `[left, right]` to defeat sorted inputs, and use a `while (left <= right)` loop instead of recursion for strict $O(1)$ space.

#### 💻 Randomized Iterative Quickselect (O(1) Space)

<details open>
<summary><b>Python</b></summary>

```python
import random
from typing import List


def find_kth_largest(nums: List[int], k: int) -> int:
    if k < 1 or k > len(nums):
        raise ValueError("k 超出合法范围")
    arr = nums[:]
    target = len(arr) - k
    left, right = 0, len(arr) - 1

    while left <= right:
        rand_idx = random.randint(left, right)
        arr[rand_idx], arr[right] = arr[right], arr[rand_idx]
        pivot = arr[right]

        store = left
        for j in range(left, right):
            if arr[j] <= pivot:
                arr[store], arr[j] = arr[j], arr[store]
                store += 1
        arr[store], arr[right] = arr[right], arr[store]

        if store == target:
            return arr[store]
        if store < target:
            left = store + 1
        else:
            right = store - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 随机化迭代版快速选择：寻找第 k 大元素（平均 O(n)，额外空间 O(1)）
function findKthLargest(nums, k) {
  if (k < 1 || k > nums.length) throw new RangeError("k 超出合法范围");
  const arr = nums.slice(); // 复制一份防止污染调用方原数组
  const target = arr.length - k; // 升序排列时第 k 大对应的下标
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    // 1. 在 [left, right] 内随机选基准，避开有序数组退化
    const randIdx = left + Math.floor(Math.random() * (right - left + 1));
    [arr[randIdx], arr[right]] = [arr[right], arr[randIdx]];
    const pivot = arr[right];

    // 2. Lomuto 原地分区：<= pivot 放左侧，> pivot 放右侧
    let store = left;
    for (let j = left; j < right; j++) {
      if (arr[j] <= pivot) {
        [arr[store], arr[j]] = [arr[j], arr[store]];
        store++;
      }
    }
    [arr[store], arr[right]] = [arr[right], arr[store]];

    // 3. 只深入包含 target 的那一侧
    if (store === target) return arr[store];
    if (store < target) {
      left = store + 1;
    } else {
      right = store - 1;
    }
  }
  return -1;
}

// 运行演示与自测断言
const demo = [38, 72, 19, 95, 64, 51];
console.log("示例数组:", demo, "第 2 大:", findKthLargest(demo, 2));

const sortedAsc = [1, 2, 3, 4, 5, 6, 7, 8];
const withNeg = [-10, 4, 0, -3, 9, 2];
const ok =
  findKthLargest(demo, 1) === 95 &&
  findKthLargest(demo, 2) === 72 &&
  findKthLargest(demo, 6) === 19 &&
  findKthLargest(sortedAsc, 3) === 6 &&
  findKthLargest(withNeg, 4) === 0;
console.log(ok ? "✅ 随机化迭代版快速选择全部自测通过" : "❌ 自测失败，请检查分区边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findKthLargest(nums: number[], k: number): number {
  if (k < 1 || k > nums.length) throw new RangeError("k out of range");
  const arr = [...nums];
  const target = arr.length - k;
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const randIdx = left + Math.floor(Math.random() * (right - left + 1));
    [arr[randIdx], arr[right]] = [arr[right], arr[randIdx]];
    const pivot = arr[right];

    let store = left;
    for (let j = left; j < right; j++) {
      if (arr[j] <= pivot) {
        [arr[store], arr[j]] = [arr[j], arr[store]];
        store++;
      }
    }
    [arr[store], arr[right]] = [arr[right], arr[store]];

    if (store === target) return arr[store];
    if (store < target) left = store + 1;
    else right = store - 1;
  }
  throw new Error("Unreachable");
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Random;

public class QuickSelectBasic {
    private static final Random RAND = new Random();

    public static int findKthLargest(int[] nums, int k) {
        if (k < 1 || k > nums.length) throw new IllegalArgumentException("k out of range");
        int[] arr = nums.clone();
        int target = arr.length - k;
        int left = 0, right = arr.length - 1;

        while (left <= right) {
            int randIdx = left + RAND.nextInt(right - left + 1);
            swap(arr, randIdx, right);
            int pivot = arr[right];

            int store = left;
            for (int j = left; j < right; j++) {
                if (arr[j] <= pivot) {
                    swap(arr, store, j);
                    store++;
                }
            }
            swap(arr, store, right);

            if (store == target) return arr[store];
            if (store < target) left = store + 1;
            else right = store - 1;
        }
        return -1;
    }

    private static void swap(int[] a, int i, int j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <random>
#include <stdexcept>
#include <utility>
#include <vector>

int findKthLargest(std::vector<int> nums, int k) {
    if (k < 1 || k > static_cast<int>(nums.size())) {
        throw std::out_of_range("k out of range");
    }
    std::mt19937 rng(42);
    int target = static_cast<int>(nums.size()) - k;
    int left = 0, right = static_cast<int>(nums.size()) - 1;

    while (left <= right) {
        std::uniform_int_distribution<int> dist(left, right);
        std::swap(nums[dist(rng)], nums[right]);
        int pivot = nums[right];

        int store = left;
        for (int j = left; j < right; ++j) {
            if (nums[j] <= pivot) {
                std::swap(nums[store++], nums[j]);
            }
        }
        std::swap(nums[store], nums[right]);

        if (store == target) return nums[store];
        if (store < target) left = store + 1;
        else right = store - 1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"fmt"
	"math/rand"
)

func findKthLargest(nums []int, k int) int {
	arr := append([]int(nil), nums...)
	target := len(arr) - k
	left, right := 0, len(arr)-1

	for left <= right {
		randIdx := left + rand.Intn(right-left+1)
		arr[randIdx], arr[right] = arr[right], arr[randIdx]
		pivot := arr[right]

		store := left
		for j := left; j < right; j++ {
			if arr[j] <= pivot {
				arr[store], arr[j] = arr[j], arr[store]
				store++
			}
		}
		arr[store], arr[right] = arr[right], arr[store]

		if store == target {
			return arr[store]
		}
		if store < target {
			left = store + 1
		} else {
			right = store - 1
		}
	}
	return -1
}

func main() {
	fmt.Println(findKthLargest([]int{38, 72, 19, 95, 64, 51}, 2))
}
```

</details>


### 2. Upgrade to 3-Way Partition Quickselect & Top-K

Standard 2-way Lomuto partitioning still degrades to $O(n^2)$ when inputs contain tens of thousands of identical values (a classic LeetCode 215 trap). Switching to **Dutch National Flag 3-way partitioning** splits each range into `< pivot`, `== pivot`, and `> pivot`. If `target` lands anywhere inside the equal band `[lt, gt]`, you return immediately—finishing all-duplicate arrays in a single $O(n)$ pass while also extracting the Top K slice cleanly.

#### 💻 3-Way Partition Quickselect & Top-K Extraction

<details open>
<summary><b>Python</b></summary>

```python
import random
from typing import List


def top_k_largest_3way(nums: List[int], k: int) -> List[int]:
    if k <= 0:
        return []
    if k >= len(nums):
        return sorted(nums, reverse=True)
    arr = nums[:]
    target = len(arr) - k
    left, right = 0, len(arr) - 1

    while left <= right:
        pivot = arr[random.randint(left, right)]
        lt, i, gt = left, left, right
        while i <= gt:
            if arr[i] < pivot:
                arr[lt], arr[i] = arr[i], arr[lt]
                lt += 1
                i += 1
            elif arr[i] > pivot:
                arr[i], arr[gt] = arr[gt], arr[i]
                gt -= 1
            else:
                i += 1

        if target < lt:
            right = lt - 1
        elif target > gt:
            left = gt + 1
        else:
            break
    return sorted(arr[target:], reverse=True)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 工业级三路分区（荷兰国旗）：抗海量重复元素退化，并支持一次取出 Top-K 列表
function topKLargest3Way(nums, k) {
  if (k <= 0) return [];
  if (k >= nums.length) return nums.slice().sort((a, b) => b - a);
  const arr = nums.slice();
  const target = arr.length - k;
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const pivot = arr[left + Math.floor(Math.random() * (right - left + 1))];
    // 不变量：[left..lt-1] < pivot，[lt..i-1] == pivot，[gt+1..right] > pivot
    let lt = left;
    let i = left;
    let gt = right;

    while (i <= gt) {
      if (arr[i] < pivot) {
        [arr[lt], arr[i]] = [arr[i], arr[lt]];
        lt++;
        i++;
      } else if (arr[i] > pivot) {
        [arr[i], arr[gt]] = [arr[gt], arr[i]];
        gt--;
      } else {
        i++;
      }
    }

    if (target < lt) {
      right = lt - 1;
    } else if (target > gt) {
      left = gt + 1;
    } else {
      break; // target 落入相等段 [lt..gt]，arr[target..end] 即全部 Top-K
    }
  }
  // 仅对切出的 k 个元素降序排整齐：总耗时 O(n + k log k)
  return arr.slice(target).sort((a, b) => b - a);
}

// 压力测试：50000 个高度重复元素 + 若干极值
const heavyDup = new Array(50000).fill(7);
heavyDup[123] = 99;
heavyDup[4567] = 42;
heavyDup[39999] = 100;
const t0 = Date.now();
const top3 = topKLargest3Way(heavyDup, 3);
const costMs = Date.now() - t0;

console.log("5 万高度重复数组 Top-3:", top3, "耗时(ms):", costMs);
const normalTop3 = topKLargest3Way([12, 88, 5, 88, 31, 94, 47], 3);
console.log("常规数组 Top-3:", normalTop3);

const ok =
  JSON.stringify(top3) === JSON.stringify([100, 99, 42]) &&
  JSON.stringify(normalTop3) === JSON.stringify([94, 88, 88]);
console.log(ok ? "✅ 三路分区快速选择与 Top-K 全部自测通过" : "❌ 自测未通过");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function topKLargest3Way(nums: number[], k: number): number[] {
  if (k <= 0) return [];
  if (k >= nums.length) return [...nums].sort((a, b) => b - a);
  const arr = [...nums];
  const target = arr.length - k;
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const pivot = arr[left + Math.floor(Math.random() * (right - left + 1))];
    let lt = left;
    let i = left;
    let gt = right;

    while (i <= gt) {
      if (arr[i] < pivot) {
        [arr[lt], arr[i]] = [arr[i], arr[lt]];
        lt++;
        i++;
      } else if (arr[i] > pivot) {
        [arr[i], arr[gt]] = [arr[gt], arr[i]];
        gt--;
      } else {
        i++;
      }
    }

    if (target < lt) right = lt - 1;
    else if (target > gt) left = gt + 1;
    else break;
  }
  return arr.slice(target).sort((a, b) => b - a);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;
import java.util.Random;

public class QuickSelectThreeWay {
    private static final Random RAND = new Random();

    public static int[] topKLargest3Way(int[] nums, int k) {
        if (k <= 0) return new int[0];
        int[] arr = nums.clone();
        int n = arr.length;
        int target = Math.max(0, n - k);
        int left = 0, right = n - 1;

        while (left <= right) {
            int pivot = arr[left + RAND.nextInt(right - left + 1)];
            int lt = left, i = left, gt = right;
            while (i <= gt) {
                if (arr[i] < pivot) {
                    swap(arr, lt++, i++);
                } else if (arr[i] > pivot) {
                    swap(arr, i, gt--);
                } else {
                    i++;
                }
            }
            if (target < lt) right = lt - 1;
            else if (target > gt) left = gt + 1;
            else break;
        }

        int[] res = Arrays.copyOfRange(arr, target, n);
        Arrays.sort(res);
        for (int l = 0, r = res.length - 1; l < r; l++, r--) swap(res, l, r);
        return res;
    }

    private static void swap(int[] a, int i, int j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <random>
#include <utility>
#include <vector>

std::vector<int> topKLargest3Way(std::vector<int> arr, int k) {
    if (k <= 0) return {};
    int n = static_cast<int>(arr.size());
    int target = std::max(0, n - k);
    std::mt19937 rng(42);
    int left = 0, right = n - 1;

    while (left <= right) {
        std::uniform_int_distribution<int> dist(left, right);
        int pivot = arr[dist(rng)];
        int lt = left, i = left, gt = right;
        while (i <= gt) {
            if (arr[i] < pivot) std::swap(arr[lt++], arr[i++]);
            else if (arr[i] > pivot) std::swap(arr[i], arr[gt--]);
            else ++i;
        }
        if (target < lt) right = lt - 1;
        else if (target > gt) left = gt + 1;
        else break;
    }

    std::vector<int> res(arr.begin() + target, arr.end());
    std::sort(res.begin(), res.end(), std::greater<int>());
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"fmt"
	"math/rand"
	"sort"
)

func topKLargest3Way(nums []int, k int) []int {
	if k <= 0 {
		return nil
	}
	arr := append([]int(nil), nums...)
	n := len(arr)
	target := n - k
	if target < 0 {
		target = 0
	}
	left, right := 0, n-1

	for left <= right {
		pivot := arr[left+rand.Intn(right-left+1)]
		lt, i, gt := left, left, right
		for i <= gt {
			if arr[i] < pivot {
				arr[lt], arr[i] = arr[i], arr[lt]
				lt++
				i++
			} else if arr[i] > pivot {
				arr[i], arr[gt] = arr[gt], arr[i]
				gt--
			} else {
				i++
			}
		}
		if target < lt {
			right = lt - 1
		} else if target > gt {
			left = gt + 1
		} else {
			break
		}
	}

	res := append([]int(nil), arr[target:]...)
	sort.Slice(res, func(i, j int) bool { return res[i] > res[j] })
	return res
}

func main() {
	fmt.Println(topKLargest3Way([]int{12, 88, 5, 88, 31, 94, 47}, 3))
}
```

</details>


## Variants and What to Learn Next

Production libraries take Quickselect even further: **Introselect** (used by GNU C++ `std::nth_element`) monitors partition progress and falls back to [Heap Sort](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or Median-of-Medians if progress stalls, guaranteeing $O(n)$ or $O(n \log n)$ worst-case safety. The theoretical **BFPRT (Median-of-Medians)** algorithm groups elements by 5 to guarantee strict $O(n)$ worst-case time, though its constant factor is larger in practice.

Continue your mastery along this sequence:
1. Contrast [Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with [Heap Sort](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to own both offline and streaming Top-K.
2. Practice [Kth Largest Element in an Array](https://algo.codefather.cn/en/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Sort Colors](https://algo.codefather.cn/en/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (3-way partition), and [Top K Frequent Elements](https://algo.codefather.cn/en/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (Medium)
- [#973 K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) (Medium)
- [#347 Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) (Medium)
- [#324 Wiggle Sort II](https://leetcode.com/problems/wiggle-sort-ii/) (Medium)

## Frequently Asked Questions

**Q: Is Quickselect really O(n), and how do you handle its worst case?**

With random pivots, expected time is strictly O(n) (roughly 2n–3.4n operations). Production libraries combine 3-way partitioning with Introselect fallback to Heap Sort or Median-of-Medians to cap worst-case behavior.

**Q: For LeetCode 215 in an interview, should I code Quickselect or a Min-Heap?**

State both trade-offs clearly: O(n) average / O(1) space Quickselect for static arrays vs. O(n log K) / O(K) space Min-Heap for streams. If implementing Quickselect, include random pivot + 3-way partitioning so duplicate-heavy test cases pass smoothly.

**Q: Why is C++ std::nth_element much faster than calling std::sort and indexing?**

std::sort performs O(n log n) work to order every element, whereas std::nth_element runs Introselect to place only the requested rank in O(n), skipping all unnecessary sub-partitions.

**Q: Does Quickselect guarantee that the Top-K elements themselves are sorted?**

No. Quickselect only guarantees every element past index n - k is >= the Kth largest value, leaving those K elements unordered among themselves. Sort just that K-element slice afterward in O(K log K) if ranked display is needed.

**Q: If BFPRT (Median-of-Medians) guarantees O(n) worst-case time, why do standard libraries prefer randomized Quickselect or Introselect?**

BFPRT spends substantial constant overhead grouping by 5, sorting tiny chunks, and recursing to pick a deterministic pivot. Randomized Quickselect with Introselect fallback runs several times faster in real workloads while still protecting against worst-case inputs.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

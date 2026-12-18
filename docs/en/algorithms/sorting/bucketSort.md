# Bucket Sort (桶排序)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bucket Sort distributes elements into a sequence of ordered range buckets, sorts each bucket individually, and concatenates the buckets in order to produce the final sorted array.

It lifts Counting Sort's small-integer constraint to handle continuous floating-point numbers and wide ranges smoothly. When data is uniformly distributed across buckets, average time approaches linear O(n + k), and stability is preserved whenever a stable inner sort (such as Insertion Sort) is used. Its vulnerability is skew: if nearly all elements pile into one bucket, an Insertion Sort fallback degrades to O(n²) (capped at O(n log n) if an O(n log n) inner sort is used).

Bucket Sort powers distributed MapReduce/Spark TeraSort range partitioning, uniform latency/float analytics, spatial grid hashing, and linear-time frequency bucketing for Top-K Frequent Elements.

Remember two core rules first: buckets are already globally ordered relative to each other, and performance hinges on keeping every bucket evenly balanced and shallow.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n + k)` | `O(n + k)` | `O(n²)` |

![Bucket Sort Whiteboard Diagram](../../../../assets/whiteboard/bucketSort-en.jpg)

## Sorting 100 Decimal Ratings With Ranged Buckets

Suppose Yupi receives `100` contest scores uniformly scattered as two-decimal floats between `0.00` and `1.00` (like `0.78`, `0.17`, `0.39`). [Counting Sort](https://algo.codefather.cn/en/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) cannot directly index continuous decimals—yet we do not have to fall back to $O(n \log n)$ comparisons.

Line up `5` ranged bins spanning `0.2` each: `[0.0, 0.2)`, `[0.2, 0.4)`, `[0.4, 0.6)`, `[0.6, 0.8)`, and `[0.8, 1.0)`. Compute `Math.floor(score * 5)` in one step to drop every rating straight into its bucket. Every value in bucket `0` is guaranteed smaller than every value in bucket `1`—**global order across buckets is established immediately**. Sort each tiny bucket with [Insertion Sort](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), concatenate buckets `0` through `4`, and the entire leaderboard is sorted.

That distribute-sort-concatenate pipeline is **Bucket Sort**.

## Why Uniformly Distributed Data Runs in Near-Linear $O(n)$

Distributing $n$ uniformly spread items across $k$ equal-width buckets puts roughly $m = \frac{n}{k}$ items into each bucket. Sorting each bucket gives:

![Balanced uniform buckets running in O(n) vs. skewed data piling into Bucket 0 degrading to O(n²)](../../../../assets/whiteboard/bucketSort-uniform-vs-skew-en.jpg)

$$T(n, k) = O(n) + k \cdot O\!\left(\frac{n}{k} \log \frac{n}{k}\right) = O\!\left(n + n \log \frac{n}{k}\right)$$

When $k = \Theta(n)$ (for example $k = n$ or $k = n / 4$), $\frac{n}{k}$ becomes a small constant, collapsing average time straight down to linear $O(n + k) \approx O(n)$.

**The catch is data skew.** If 99% of inputs cluster inside one narrow band, almost every item lands in a single bucket—degrading to $O(n^2)$ with Insertion Sort inside buckets, or falling back to $O(n \log n)$ if you guard large buckets with Merge Sort or Quick Sort.

## Step-by-Step Trace From Bucketing to Concatenation

Trace `[0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12]` with `k = 5` buckets (`idx = Math.floor(x * 5)`):

| Bucket | Range | Raw Contents After Scatter | After Inner Insertion Sort |
| --- | --- | --- | --- |
| Bucket `0` | `[0.0, 0.2)` | `[0.17, 0.12]` | `[0.12, 0.17]` |
| Bucket `1` | `[0.2, 0.4)` | `[0.39, 0.26, 0.21]` | `[0.21, 0.26, 0.39]` |
| Bucket `2` | `[0.4, 0.6)` | `[]` | `[]` |
| Bucket `3` | `[0.6, 0.8)` | `[0.78, 0.72]` | `[0.72, 0.78]` |
| Bucket `4` | `[0.8, 1.0)` | `[0.94]` | `[0.94]` |

Concatenating buckets `0..4` outputs `[0.12, 0.17, 0.21, 0.26, 0.39, 0.72, 0.78, 0.94]`. Because items append in original arrival order and Insertion Sort is stable, the full pipeline remains **stable**.

| Metric | Performance | Reason |
| --- | --- | --- |
| Best / Avg Time | $O(n + k)$ | Uniform scatter keeps expected items per bucket $O(1)$ |
| Worst Time | $O(n^2)$ or $O(n \log n)$ | Extreme skew into 1 bucket (bounded by choice of inner sort) |
| Auxiliary Space | $O(n + k)$ | Stores $k$ bucket arrays plus $n$ elements |
| Stability | Stable (with stable inner sort) | Arrival-order scatter + stable Insertion/Merge sort per bucket |

## Four Real-World Production Scenarios for Bucket Sort

**Distributed TeraSort (Hadoop MapReduce & Spark)** samples petabyte datasets to compute balanced range boundaries (buckets), shuffles each range to its own cluster node, sorts locally in parallel, and concatenates partitions.

**Uniform floating-point & telemetry histograms** group bounded latencies, simulation outputs, or probability scores into fixed bands for linear sorting and live percentile reporting.

**Spatial grid hashing in games & GIS** divides 2D/3D maps into uniform coordinate buckets so proximity sorting and collision detection inspect only neighboring cells instead of $O(n^2)$ pairs.

**Frequency bucketing for Top-K Frequent Elements (LC 347)** indexes buckets directly by occurrence count `1..n` to extract Top-K hot keys in strict $O(n)$ worst-case time without a heap.

## Bucket Sort vs. Counting Sort vs. Radix Sort

- **[Counting Sort](https://algo.codefather.cn/en/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**: one exact slot per discrete integer, zero inner sorting, best for small integer spans.
- **Bucket Sort**: ranged buckets + inner sort, handles continuous floats and distributed range partitioning, shines when inputs are uniformly spread.
- **[Radix Sort](https://algo.codefather.cn/en/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**: multi-pass digit-by-digit stable bucketing, immune to skew on fixed-width 32/64-bit integers and strings.

## Build Floating-Point Bucket Sort, Then Frequency Bucket Top-K

![Frequency Bucket Sort maps counts to indices 1..n and sweeps downward for strict O(n) Top-K](../../../../assets/whiteboard/bucketSort-freq-topk-en.jpg)

### 1. General Continuous-Range Floating-Point Bucket Sort

Guard two classic edge cases upfront: return immediately when `maxVal === minVal` (avoiding `0 / 0 = NaN`), and clamp `maxVal`'s index with `Math.min(bucketCount - 1, ...)` so it never overflows the last bucket.

#### 💻 General Floating-Point Bucket Sort (With Stable Insertion Sort)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def _insertion_sort(bucket: List[float]) -> None:
    for i in range(1, len(bucket)):
        cur = bucket[i]
        j = i - 1
        while j >= 0 and bucket[j] > cur:
            bucket[j + 1] = bucket[j]
            j -= 1
        bucket[j + 1] = cur


def bucket_sort(nums: List[float], bucket_count: int = 0) -> List[float]:
    if len(nums) <= 1:
        return nums[:]
    min_val, max_val = min(nums), max(nums)
    if max_val == min_val:
        return nums[:]

    k = max(1, bucket_count or len(nums) // 2)
    buckets: List[List[float]] = [[] for _ in range(k)]
    span = max_val - min_val

    for x in nums:
        idx = min(k - 1, int(((x - min_val) / span) * k))
        buckets[idx].append(x)

    res: List[float] = []
    for b in buckets:
        _insertion_sort(b)
        res.extend(b)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 通用浮点桶排序：支持任意 [min, max] 实数与负数，桶内用稳定插入排序
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const cur = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > cur) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = cur;
  }
}

function bucketSort(nums, bucketCount = Math.max(1, Math.floor(nums.length / 2))) {
  if (nums.length <= 1) return nums.slice();

  let minVal = nums[0];
  let maxVal = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < minVal) minVal = nums[i];
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  // 关键防坑：全等数组跨度为 0，避免除以零产生 NaN
  if (maxVal === minVal) return nums.slice();

  const k = Math.max(1, bucketCount);
  const buckets = Array.from({ length: k }, () => []);
  const range = maxVal - minVal;

  // 1. 线性归一化入桶，并夹紧最大值防止越界到 k
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const idx = Math.min(k - 1, Math.floor(((x - minVal) / range) * k));
    buckets[idx].push(x);
  }

  // 2. 桶内稳定插入排序并按桶序拼接
  const res = [];
  for (let b = 0; b < k; b++) {
    insertionSort(buckets[b]);
    for (let j = 0; j < buckets[b].length; j++) {
      res.push(buckets[b][j]);
    }
  }
  return res;
}

// 运行演示与自测断言
const demo = [0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12];
console.log("小数评分排序:", bucketSort(demo, 5));

const withNeg = [-3.5, 2.1, 0, -0.4, 10.8, -3.5, 4.2];
const allEqual = [4.2, 4.2, 4.2, 4.2];
const ok =
  JSON.stringify(bucketSort(demo, 5)) === JSON.stringify([0.12, 0.17, 0.21, 0.26, 0.39, 0.72, 0.78, 0.94]) &&
  JSON.stringify(bucketSort(withNeg, 4)) === JSON.stringify([-3.5, -3.5, -0.4, 0, 2.1, 4.2, 10.8]) &&
  JSON.stringify(bucketSort(allEqual, 3)) === JSON.stringify([4.2, 4.2, 4.2, 4.2]) &&
  JSON.stringify(bucketSort([])) === JSON.stringify([]);
console.log(ok ? "✅ 通用浮点区间桶排序全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function insertionSort(arr: number[]): void {
  for (let i = 1; i < arr.length; i++) {
    const cur = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > cur) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = cur;
  }
}

function bucketSort(nums: number[], bucketCount = Math.max(1, Math.floor(nums.length / 2))): number[] {
  if (nums.length <= 1) return [...nums];
  let minVal = nums[0];
  let maxVal = nums[0];
  for (const x of nums) {
    if (x < minVal) minVal = x;
    if (x > maxVal) maxVal = x;
  }
  if (maxVal === minVal) return [...nums];

  const k = Math.max(1, bucketCount);
  const buckets: number[][] = Array.from({ length: k }, () => []);
  const range = maxVal - minVal;

  for (const x of nums) {
    const idx = Math.min(k - 1, Math.floor(((x - minVal) / range) * k));
    buckets[idx].push(x);
  }

  const res: number[] = [];
  for (const b of buckets) {
    insertionSort(b);
    res.push(...b);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class BucketSortFloat {
    public static double[] bucketSort(double[] nums, int bucketCount) {
        if (nums.length <= 1) return nums.clone();
        double minVal = nums[0], maxVal = nums[0];
        for (double x : nums) {
            if (x < minVal) minVal = x;
            if (x > maxVal) maxVal = x;
        }
        if (maxVal == minVal) return nums.clone();

        int k = Math.max(1, bucketCount);
        List<List<Double>> buckets = new ArrayList<>(k);
        for (int i = 0; i < k; i++) buckets.add(new ArrayList<>());

        double range = maxVal - minVal;
        for (double x : nums) {
            int idx = Math.min(k - 1, (int) (((x - minVal) / range) * k));
            buckets.get(idx).add(x);
        }

        double[] res = new double[nums.length];
        int write = 0;
        for (List<Double> b : buckets) {
            insertionSort(b);
            for (double v : b) res[write++] = v;
        }
        return res;
    }

    private static void insertionSort(List<Double> list) {
        for (int i = 1; i < list.size(); i++) {
            double cur = list.get(i);
            int j = i - 1;
            while (j >= 0 && list.get(j) > cur) {
                list.set(j + 1, list.get(j));
                j--;
            }
            list.set(j + 1, cur);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

static void insertionSort(std::vector<double>& b) {
    for (size_t i = 1; i < b.size(); ++i) {
        double cur = b[i];
        int j = static_cast<int>(i) - 1;
        while (j >= 0 && b[j] > cur) {
            b[j + 1] = b[j];
            --j;
        }
        b[j + 1] = cur;
    }
}

std::vector<double> bucketSort(const std::vector<double>& nums, int bucketCount = 0) {
    if (nums.size() <= 1) return nums;
    auto [minIt, maxIt] = std::minmax_element(nums.begin(), nums.end());
    double minVal = *minIt, maxVal = *maxIt;
    if (maxVal == minVal) return nums;

    int k = std::max(1, bucketCount > 0 ? bucketCount : static_cast<int>(nums.size() / 2));
    std::vector<std::vector<double>> buckets(k);
    double range = maxVal - minVal;

    for (double x : nums) {
        int idx = std::min(k - 1, static_cast<int>(((x - minVal) / range) * k));
        buckets[idx].push_back(x);
    }

    std::vector<double> res;
    res.reserve(nums.size());
    for (auto& b : buckets) {
        insertionSort(b);
        res.insert(res.end(), b.begin(), b.end());
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func insertionSortFloat(b []float64) {
	for i := 1; i < len(b); i++ {
		cur := b[i]
		j := i - 1
		for j >= 0 && b[j] > cur {
			b[j+1] = b[j]
			j--
		}
		b[j+1] = cur
	}
}

func bucketSort(nums []float64, bucketCount int) []float64 {
	if len(nums) <= 1 {
		return append([]float64(nil), nums...)
	}
	minVal, maxVal := nums[0], nums[0]
	for _, x := range nums[1:] {
		if x < minVal {
			minVal = x
		}
		if x > maxVal {
			maxVal = x
		}
	}
	if maxVal == minVal {
		return append([]float64(nil), nums...)
	}

	k := bucketCount
	if k <= 0 {
		k = len(nums) / 2
		if k < 1 {
			k = 1
		}
	}
	buckets := make([][]float64, k)
	span := maxVal - minVal
	for _, x := range nums {
		idx := int(((x - minVal) / span) * float64(k))
		if idx >= k {
			idx = k - 1
		}
		buckets[idx] = append(buckets[idx], x)
	}

	res := make([]float64, 0, len(nums))
	for _, b := range buckets {
		insertionSortFloat(b)
		res = append(res, b...)
	}
	return res
}

func main() {
	fmt.Println(bucketSort([]float64{0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12}, 5))
}
```

</details>


### 2. Frequency Bucket Sort for O(n) Top-K Frequent Elements

Because no element in an `n`-element array can appear more than `n` times, frequency itself lives in `[1..n]`. Count frequencies with a [Hash Map](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), drop items into `buckets[freq]`, and scan downward from `n` to collect Top K in strict $O(n)$ time.

#### 💻 Frequency Bucket Sort: Strict O(n) Top-K Frequent Elements (LC 347)

<details open>
<summary><b>Python</b></summary>

```python
from collections import Counter
from typing import List, TypeVar

T = TypeVar("T")


def top_k_frequent_bucket(nums: List[T], k: int) -> List[T]:
    if k <= 0 or not nums:
        return []
    freq_map = Counter(nums)
    buckets: List[List[T]] = [[] for _ in range(len(nums) + 1)]
    for val, freq in freq_map.items():
        buckets[freq].append(val)

    res: List[T] = []
    for f in range(len(nums), 0, -1):
        for val in buckets[f]:
            res.append(val)
            if len(res) == k:
                return res
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 频次桶排序：以出现次数 [1..n] 为桶下标，严格 O(n) 最坏时间求解前 K 高频元素
function topKFrequentBucket(nums, k) {
  if (k <= 0 || nums.length === 0) return [];

  // 1. O(n) 统计每个元素的出现频次
  const freqMap = new Map();
  for (const x of nums) {
    freqMap.set(x, (freqMap.get(x) || 0) + 1);
  }

  // 2. 构造 n + 1 个频次桶，buckets[f] 存放恰好出现 f 次的元素
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [val, freq] of freqMap.entries()) {
    buckets[freq].push(val);
  }

  // 3. 从最高频桶倒序收集，满 k 个立即结束
  const res = [];
  for (let f = buckets.length - 1; f >= 1 && res.length < k; f--) {
    for (const val of buckets[f]) {
      res.push(val);
      if (res.length === k) break;
    }
  }
  return res;
}

// 运行演示与自测断言
const logs = ["login", "pay", "login", "search", "login", "pay", "home"];
const top2 = topKFrequentBucket(logs, 2);
console.log("高频接口 Top-2:", top2);

const numTop2 = topKFrequentBucket([1, 1, 1, 2, 2, 3, 4, 4, 4, 4], 2);
console.log("高频数字 Top-2:", numTop2);

const ok =
  JSON.stringify(top2) === JSON.stringify(["login", "pay"]) &&
  JSON.stringify(numTop2) === JSON.stringify([4, 1]) &&
  JSON.stringify(topKFrequentBucket([9], 1)) === JSON.stringify([9]);
console.log(ok ? "✅ 频次桶排序 Top-K 全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function topKFrequentBucket<T>(nums: T[], k: number): T[] {
  if (k <= 0 || nums.length === 0) return [];
  const freqMap = new Map<T, number>();
  for (const x of nums) freqMap.set(x, (freqMap.get(x) ?? 0) + 1);

  const buckets: T[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [val, freq] of freqMap.entries()) {
    buckets[freq].push(val);
  }

  const res: T[] = [];
  for (let f = buckets.length - 1; f >= 1 && res.length < k; f--) {
    for (const val of buckets[f]) {
      res.push(val);
      if (res.length === k) break;
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class TopKFrequentBucket {
    public static int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freqMap = new HashMap<>();
        for (int x : nums) freqMap.merge(x, 1, Integer::sum);

        @SuppressWarnings("unchecked")
        List<Integer>[] buckets = new List[nums.length + 1];
        for (Map.Entry<Integer, Integer> e : freqMap.entrySet()) {
            int f = e.getValue();
            if (buckets[f] == null) buckets[f] = new ArrayList<>();
            buckets[f].add(e.getKey());
        }

        int[] res = new int[k];
        int idx = 0;
        for (int f = nums.length; f >= 1 && idx < k; f--) {
            if (buckets[f] == null) continue;
            for (int val : buckets[f]) {
                res[idx++] = val;
                if (idx == k) break;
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
#include <unordered_map>
#include <vector>

std::vector<int> topKFrequentBucket(const std::vector<int>& nums, int k) {
    std::unordered_map<int, int> freqMap;
    for (int x : nums) ++freqMap[x];

    std::vector<std::vector<int>> buckets(nums.size() + 1);
    for (const auto& [val, freq] : freqMap) {
        buckets[freq].push_back(val);
    }

    std::vector<int> res;
    res.reserve(k);
    for (int f = static_cast<int>(nums.size()); f >= 1 && static_cast<int>(res.size()) < k; --f) {
        for (int val : buckets[f]) {
            res.push_back(val);
            if (static_cast<int>(res.size()) == k) break;
        }
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func topKFrequentBucket(nums []int, k int) []int {
	freqMap := make(map[int]int, len(nums))
	for _, x := range nums {
		freqMap[x]++
	}

	buckets := make([][]int, len(nums)+1)
	for val, freq := range freqMap {
		buckets[freq] = append(buckets[freq], val)
	}

	res := make([]int, 0, k)
	for f := len(nums); f >= 1 && len(res) < k; f-- {
		for _, val := range buckets[f] {
			res = append(res, val)
			if len(res) == k {
				return res
			}
		}
	}
	return res
}

func main() {
	fmt.Println(topKFrequentBucket([]int{1, 1, 1, 2, 2, 3, 4, 4, 4, 4}, 2))
}
```

</details>


## Tuning Bucket Counts and What to Learn Next

Choosing `bucketCount` between `n / 4` and `n` keeps average bucket sizes small enough for Insertion Sort to excel in L1 cache, while sampling quantiles beforehand creates equal-weight buckets for skewed real-world data.

Continue your sorting journey with:
1. [Radix Sort](https://algo.codefather.cn/en/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to conquer skewed 32-bit and 64-bit integers in linear time.
2. [Insertion Sort](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see why it is the go-to inner sort for shallow buckets.
3. Practice [Top K Frequent Elements](https://algo.codefather.cn/en/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) right away using frequency buckets.

## Curated LeetCode Practice

- [#347 Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) (Medium)
- [#451 Sort Characters By Frequency](https://leetcode.com/problems/sort-characters-by-frequency/) (Medium)
- [#164 Maximum Gap](https://leetcode.com/problems/maximum-gap/) (Hard)
- [#220 Contains Duplicate III](https://leetcode.com/problems/contains-duplicate-iii/) (Hard)

## Frequently Asked Questions

**Q: Which inner sorting algorithm works best inside each bucket of Bucket Sort?**

Insertion Sort is the ideal default for shallow uniform buckets because of its tiny constant factor, cache speed, and stability. To defend against skewed inputs, fall back to Merge Sort whenever a single bucket exceeds ~32 elements, keeping both stability and an O(n log n) worst-case cap.

**Q: Bucket Sort and Counting Sort look very similar—what is the fundamental difference?**

Counting Sort is the special case where every bucket has width 1 for discrete integers—storing only tallies with zero inner sorting. Bucket Sort groups continuous value ranges (including floats) into buckets that must each be sorted internally before concatenation.

**Q: How does Bucket Sort solve LeetCode 164 (Maximum Gap) in O(n) without even sorting inside the buckets?**

By the Pigeonhole Principle, the maximum gap between adjacent sorted numbers is at least ceil((max - min) / (n - 1)). Setting bucket width <= that minimum possible gap guarantees the answer can never occur inside one bucket—only between one non-empty bucket's max and the next non-empty bucket's min, so buckets only track min and max.

**Q: Can Bucket Sort handle negative numbers and arbitrary floating-point ranges?**

Yes—inputs do not need to lie in [0, 1). Scan minVal and maxVal first, then linearly normalize each value via floor(((x - minVal) / (maxVal - minVal)) * (bucketCount - 1)) to map arbitrary negative or positive floats cleanly.

**Q: How do distributed frameworks like Spark prevent bucket skew during range-partitioned sorting?**

Instead of equal-width ranges, Spark runs reservoir sampling over the input, sorts the sample, and picks equal-frequency quantile split points as bucket boundaries—ensuring every worker node receives roughly the same number of records even under heavy skew.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

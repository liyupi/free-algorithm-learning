# Counting Sort (计数排序)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Counting Sort is a non-comparison sorting algorithm that never compares elements pairwise. Instead, it treats integer keys directly as indices into a frequency array, computes cumulative prefix sums, and places records backward into the output array in a single linear sweep.

When the integer value range k is modest, Counting Sort achieves strict O(n + k) best, average, and worst-case time—breaking the Ω(n log n) lower bound of comparison sorts—while remaining completely stable. Its trade-off is domain specificity: it works only on discrete integers (or integer-mapped keys) and wastes huge memory when k far exceeds n.

Production systems use Counting Sort for exam scores, user age demographics, 0–255 image pixel histograms, and as the mandatory stable per-digit subroutine powering Radix Sort and Suffix Array construction.

Remember three crisp steps first: count frequencies by value offset, accumulate prefix sums to find each bucket's right edge, and fill backward to guarantee stability.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n + k)` | `O(n + k)` | `O(n + k)` |

![Counting Sort Whiteboard Diagram](../../../../assets/whiteboard/countingSort-en.jpg)

## Grading 5,000 Exam Papers Without Comparing Two Scores

Imagine Yupi grading `5,000` mock algorithm exams where every score is an integer from `0` to `100`. Running Quick Sort or Merge Sort performs tens of thousands of pairwise comparisons—even though only `101` distinct scores can possibly exist.

Instead, line up `101` labeled bins numbered `0` through `100`. Pass through the `5,000` papers once, tallying a mark in bin `score`. Then walk from bin `0` up to bin `100`, writing each score out as many times as its tally says. Every paper finishes sorted without ever comparing two students against each other.

That direct value-to-index tally is **Counting Sort**, the foundation of all linear-time non-comparison sorting.

## How Counting Sort Breaks the $\Omega(n \log n)$ Barrier

How does Counting Sort achieve $O(n + k)$ when textbook theory proves sorting requires $\Omega(n \log n)$?

That lower bound applies **only to comparison-based sorts** that learn at most 1 bit of information per `a < b` comparison to distinguish among $n!$ permutations ($\log_2(n!) = \Omega(n \log n)$). Counting Sort exploits extra structural knowledge—keys are discrete integers inside a bounded range $k = \max - \min + 1$—and uses $O(1)$ [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) indexing to route each key directly to its bucket.

$$T(n, k) = O(n + k), \quad S(n, k) = O(n + k)$$

**Whenever the value span $k$ is $O(n)$, Counting Sort runs in true linear $O(n)$ time across best, average, and worst inputs.**

## Step-by-Step Trace of Prefix Sums and Backward Stable Placement

For plain integers, writing frequencies straight back works. For records carrying payloads (like student names), or when Counting Sort powers [Radix Sort](https://algo.codefather.cn/en/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), **stability is non-negotiable**. We achieve stability in two steps: compute [Prefix Sums](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then fill the output array **backward**.

![Backward scan into prefix-sum right boundaries preserves original order of tied scores](../../../../assets/whiteboard/countingSort-prefix-backward-en.jpg)

Trace `[(92, Yupi), (90, Star), (92, Wang), (89, Li), (90, Chen)]` with `min = 89`, `max = 92`, `k = 4`:
1. Frequencies by offset `score - 89`: `count = [1, 2, 0, 2]`.
2. Cumulative prefix sums: `prefix = [1, 3, 3, 5]` (`prefix[1] = 3` means scores `<= 90` end at slot `2`).
3. Scan input **from `i = 4` down to `0`**, decrementing `prefix[offset]` before placing each record:

| Backward Index | Record | Offset (`score - 89`) | Decremented Slot | Output `out` State |
| --- | --- | --- | --- | --- |
| `i = 4` | `(90, Chen)` | `1` | `3 -> 2` | `[_, _, (90, Chen), _, _]` |
| `i = 3` | `(89, Li)` | `0` | `1 -> 0` | `[(89, Li), _, (90, Chen), _, _]` |
| `i = 2` | `(92, Wang)` | `3` | `5 -> 4` | `[(89, Li), _, (90, Chen), _, (92, Wang)]` |
| `i = 1` | `(90, Star)` | `1` | `2 -> 1` | `[(89, Li), (90, Star), (90, Chen), _, (92, Wang)]` |
| `i = 0` | `(92, Yupi)` | `3` | `4 -> 3` | `[(89, Li), (90, Star), (90, Chen), (92, Yupi), (92, Wang)]` |

Both tied pairs—`(90, Star)` before `(90, Chen)`, and `(92, Yupi)` before `(92, Wang)`—keep their exact original order. Scanning forward instead would invert every tie and break Radix Sort.

| Metric | Performance | Reason |
| --- | --- | --- |
| Best / Avg / Worst Time | $O(n + k)$ | Fixed linear passes over input ($n$) and count table ($k$) |
| Auxiliary Space | $O(n + k)$ | Count array of length $k$ plus output buffer of length $n$ |
| Stability | Stable | Prefix sums + backward placement preserve equal-key order |

## Four Real-World Engineering Applications

**Exam scores, age demographics & rating tiers** often sort millions of records across a tiny integer range (0–100, 0–150, 1–5 stars) in milliseconds.

**Image 0–255 pixel histograms (OpenCV)** sort or equalize 8-million-pixel 4K frames with a fixed 256-slot count array in strict linear time.

**Stable inner engine for Radix Sort & Suffix Arrays** sorts one byte (`0..255`) per pass without disturbing lower-order digits.

**Packet QoS priority queues & small enum grouping** classify network packets or order statuses across bounded integer codes while preserving FIFO arrival order.

## Counting Sort vs. Bucket Sort vs. Radix Sort

- **Counting Sort** assigns one exact slot per discrete integer (no inner sorting needed); ideal when integer span $k$ is small.
- **[Bucket Sort](https://algo.codefather.cn/en/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)** groups continuous ranges (like floats) into $k$ ranged buckets and sorts inside each bucket.
- **[Radix Sort](https://algo.codefather.cn/en/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)** breaks huge integer ranges (32-bit/64-bit keys) into fixed-width digits or bytes, running stable Counting Sort per digit.

## Build Offset Counting Sort, Then Upgrade to Stable Object Sorting

![Subtracting minVal maps negative integers safely into compact 0-based count indices](../../../../assets/whiteboard/countingSort-offset-mapping-en.jpg)

### 1. Basic Range-Offset Counting Sort (Handles Negatives)

Always subtract `minVal` so negative numbers and shifted ranges like `[100001, 100005]` never overflow or waste memory.

#### 💻 Range-Offset Counting Sort (Handles Negatives)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def counting_sort_basic(nums: List[int]) -> List[int]:
    if len(nums) <= 1:
        return nums[:]
    min_val, max_val = min(nums), max(nums)
    count = [0] * (max_val - min_val + 1)

    for x in nums:
        count[x - min_val] += 1

    res: List[int] = []
    for offset, freq in enumerate(count):
        if freq:
            res.extend([offset + min_val] * freq)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 范围偏移计数排序：O(n + k)，优雅支持负数与高起点紧凑整数区间
function countingSortBasic(nums) {
  if (nums.length <= 1) return nums.slice();

  // 用循环求极值，避免大数组调用 Math.min(...nums) 触发爆栈
  let minVal = nums[0];
  let maxVal = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < minVal) minVal = nums[i];
    if (nums[i] > maxVal) maxVal = nums[i];
  }

  const range = maxVal - minVal + 1;
  const count = new Int32Array(range);

  // 1. 偏移计数：val -> val - minVal
  for (let i = 0; i < nums.length; i++) {
    count[nums[i] - minVal]++;
  }

  // 2. 按下标顺序还原结果数组
  const res = new Array(nums.length);
  let write = 0;
  for (let offset = 0; offset < range; offset++) {
    let freq = count[offset];
    const value = offset + minVal;
    while (freq > 0) {
      res[write++] = value;
      freq--;
    }
  }
  return res;
}

// 运行演示与自测断言
const scores = [92, 85, 100, 85, 76, 92, 60];
console.log("考试分数排序:", countingSortBasic(scores));

const negativeAndShifted = [-8, -2, 0, 5, -8, 3];
const highBase = [100005, 100001, 100003, 100001];
const ok =
  JSON.stringify(countingSortBasic(scores)) === JSON.stringify([60, 76, 85, 85, 92, 92, 100]) &&
  JSON.stringify(countingSortBasic(negativeAndShifted)) === JSON.stringify([-8, -8, -2, 0, 3, 5]) &&
  JSON.stringify(countingSortBasic(highBase)) === JSON.stringify([100001, 100001, 100003, 100005]) &&
  JSON.stringify(countingSortBasic([])) === JSON.stringify([]);
console.log(ok ? "✅ 范围偏移计数排序全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function countingSortBasic(nums: number[]): number[] {
  if (nums.length <= 1) return [...nums];
  let minVal = nums[0];
  let maxVal = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < minVal) minVal = nums[i];
    if (nums[i] > maxVal) maxVal = nums[i];
  }

  const range = maxVal - minVal + 1;
  const count = new Int32Array(range);
  for (const x of nums) count[x - minVal]++;

  const res: number[] = new Array(nums.length);
  let write = 0;
  for (let offset = 0; offset < range; offset++) {
    for (let c = count[offset]; c > 0; c--) {
      res[write++] = offset + minVal;
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class CountingSortBasic {
    public static int[] countingSort(int[] nums) {
        if (nums.length <= 1) return nums.clone();
        int minVal = nums[0], maxVal = nums[0];
        for (int x : nums) {
            if (x < minVal) minVal = x;
            if (x > maxVal) maxVal = x;
        }

        int[] count = new int[maxVal - minVal + 1];
        for (int x : nums) count[x - minVal]++;

        int[] res = new int[nums.length];
        int write = 0;
        for (int offset = 0; offset < count.length; offset++) {
            int val = offset + minVal;
            for (int c = count[offset]; c > 0; c--) {
                res[write++] = val;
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
#include <algorithm>
#include <vector>

std::vector<int> countingSortBasic(const std::vector<int>& nums) {
    if (nums.size() <= 1) return nums;
    auto [minIt, maxIt] = std::minmax_element(nums.begin(), nums.end());
    int minVal = *minIt, maxVal = *maxIt;
    std::vector<int> count(maxVal - minVal + 1, 0);

    for (int x : nums) count[x - minVal]++;

    std::vector<int> res;
    res.reserve(nums.size());
    for (size_t offset = 0; offset < count.size(); ++offset) {
        res.insert(res.end(), count[offset], static_cast<int>(offset) + minVal);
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

func countingSortBasic(nums []int) []int {
	if len(nums) <= 1 {
		return append([]int(nil), nums...)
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

	count := make([]int, maxVal-minVal+1)
	for _, x := range nums {
		count[x-minVal]++
	}

	res := make([]int, 0, len(nums))
	for offset, freq := range count {
		val := offset + minVal
		for c := 0; c < freq; c++ {
			res = append(res, val)
		}
	}
	return res
}

func main() {
	fmt.Println(countingSortBasic([]int{-8, -2, 0, 5, -8, 3}))
}
```

</details>


### 2. Stable Prefix-Sum Backward-Placement Counting Sort

This full production version sorts keyed objects stably and verifies that tied keys maintain their original order.

#### 💻 Stable Counting Sort for Keyed Records (Prefix Sum + Backward Fill)

<details open>
<summary><b>Python</b></summary>

```python
from typing import Callable, List, TypeVar

T = TypeVar("T")


def stable_counting_sort(records: List[T], key_fn: Callable[[T], int]) -> List[T]:
    if len(records) <= 1:
        return records[:]
    keys = [key_fn(item) for item in records]
    min_key, max_key = min(keys), max(keys)
    prefix = [0] * (max_key - min_key + 1)

    for k in keys:
        prefix[k - min_key] += 1
    for i in range(1, len(prefix)):
        prefix[i] += prefix[i - 1]

    out: List[T] = [records[0]] * len(records)
    # 倒序扫描确保同键元素稳定
    for i in range(len(records) - 1, -1, -1):
        offset = keys[i] - min_key
        prefix[offset] -= 1
        out[prefix[offset]] = records[i]
    return out
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 稳定版计数排序：按整数键对对象数组排序，严格保留相等键的原始先后顺序
function stableCountingSortByKey(records, getKey) {
  if (records.length <= 1) return records.slice();

  let minKey = getKey(records[0]);
  let maxKey = minKey;
  for (let i = 1; i < records.length; i++) {
    const k = getKey(records[i]);
    if (k < minKey) minKey = k;
    if (k > maxKey) maxKey = k;
  }

  const range = maxKey - minKey + 1;
  const prefix = new Int32Array(range);

  // 1. 统计每个键的出现频次
  for (let i = 0; i < records.length; i++) {
    prefix[getKey(records[i]) - minKey]++;
  }

  // 2. 原地累加前缀和：prefix[offset] 表示 <= 该键的元素总数（右边界 + 1）
  for (let i = 1; i < range; i++) {
    prefix[i] += prefix[i - 1];
  }

  // 3. 倒序扫描原数组回填，保证同键记录维持原有先后次序
  const out = new Array(records.length);
  for (let i = records.length - 1; i >= 0; i--) {
    const item = records[i];
    const offset = getKey(item) - minKey;
    const pos = --prefix[offset];
    out[pos] = item;
  }
  return out;
}

// 运行演示与稳定性校验
const students = [
  { score: 92, name: "小鱼" },
  { score: 90, name: "阿星" },
  { score: 92, name: "老王" },
  { score: 89, name: "小李" },
  { score: 90, name: "小陈" },
];
const sorted = stableCountingSortByKey(students, (s) => s.score);
console.log("稳定排序结果:", sorted.map((s) => s.score + ":" + s.name).join(" -> "));

const namesOrder = sorted.map((s) => s.name);
const ok = JSON.stringify(namesOrder) === JSON.stringify(["小李", "阿星", "小陈", "小鱼", "老王"]);
console.log(ok ? "✅ 前缀和倒序回填稳定计数排序自测通过" : "❌ 稳定性校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function stableCountingSortByKey<T>(records: T[], getKey: (item: T) => number): T[] {
  if (records.length <= 1) return [...records];

  let minKey = getKey(records[0]);
  let maxKey = minKey;
  for (let i = 1; i < records.length; i++) {
    const k = getKey(records[i]);
    if (k < minKey) minKey = k;
    if (k > maxKey) maxKey = k;
  }

  const range = maxKey - minKey + 1;
  const prefix = new Int32Array(range);
  for (const item of records) prefix[getKey(item) - minKey]++;
  for (let i = 1; i < range; i++) prefix[i] += prefix[i - 1];

  const out: T[] = new Array(records.length);
  for (let i = records.length - 1; i >= 0; i--) {
    const item = records[i];
    out[--prefix[getKey(item) - minKey]] = item;
  }
  return out;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.function.ToIntFunction;

public class StableCountingSort {
    public static <T> T[] sortByKey(T[] records, ToIntFunction<T> keyFn) {
        if (records.length <= 1) return records.clone();
        int minKey = keyFn.applyAsInt(records[0]);
        int maxKey = minKey;
        for (T item : records) {
            int k = keyFn.applyAsInt(item);
            if (k < minKey) minKey = k;
            if (k > maxKey) maxKey = k;
        }

        int range = maxKey - minKey + 1;
        int[] prefix = new int[range];
        for (T item : records) prefix[keyFn.applyAsInt(item) - minKey]++;
        for (int i = 1; i < range; i++) prefix[i] += prefix[i - 1];

        T[] out = records.clone();
        for (int i = records.length - 1; i >= 0; i--) {
            int offset = keyFn.applyAsInt(records[i]) - minKey;
            out[--prefix[offset]] = records[i];
        }
        return out;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <functional>
#include <vector>

template <typename T, typename KeyFn>
std::vector<T> stableCountingSort(const std::vector<T>& records, KeyFn keyFn) {
    if (records.size() <= 1) return records;
    int minKey = keyFn(records[0]), maxKey = minKey;
    for (const auto& item : records) {
        int k = keyFn(item);
        minKey = std::min(minKey, k);
        maxKey = std::max(maxKey, k);
    }

    int range = maxKey - minKey + 1;
    std::vector<int> prefix(range, 0);
    for (const auto& item : records) prefix[keyFn(item) - minKey]++;
    for (int i = 1; i < range; ++i) prefix[i] += prefix[i - 1];

    std::vector<T> out(records.size());
    for (int i = static_cast<int>(records.size()) - 1; i >= 0; --i) {
        int offset = keyFn(records[i]) - minKey;
        out[--prefix[offset]] = records[i];
    }
    return out;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

type Student struct {
	Score int
	Name  string
}

func stableCountingSort(records []Student) []Student {
	if len(records) <= 1 {
		return append([]Student(nil), records...)
	}
	minKey, maxKey := records[0].Score, records[0].Score
	for _, r := range records[1:] {
		if r.Score < minKey {
			minKey = r.Score
		}
		if r.Score > maxKey {
			maxKey = r.Score
		}
	}

	prefix := make([]int, maxKey-minKey+1)
	for _, r := range records {
		prefix[r.Score-minKey]++
	}
	for i := 1; i < len(prefix); i++ {
		prefix[i] += prefix[i-1]
	}

	out := make([]Student, len(records))
	for i := len(records) - 1; i >= 0; i-- {
		offset := records[i].Score - minKey
		prefix[offset]--
		out[prefix[offset]] = records[i]
	}
	return out
}

func main() {
	data := []Student{{92, "小鱼"}, {90, "阿星"}, {92, "老王"}, {89, "小李"}, {90, "小陈"}}
	fmt.Println(stableCountingSort(data))
}
```

</details>


## Limitations and What to Learn Next

Never apply Counting Sort when sparse values span billions ($k \gg n$)—memory explodes immediately—or directly on floating-point numbers.

Continue straight into:
1. [Bucket Sort](https://algo.codefather.cn/en/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to handle continuous floating-point distributions.
2. [Radix Sort](https://algo.codefather.cn/en/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see your stable Counting Sort sort 32-bit and 64-bit integers in linear time.
3. Practice [Sort Colors](https://algo.codefather.cn/en/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Top K Frequent Elements](https://algo.codefather.cn/en/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#75 Sort Colors](https://leetcode.com/problems/sort-colors/) (Medium)
- [#1122 Relative Sort Array](https://leetcode.com/problems/relative-sort-array/) (Easy)
- [#274 H-Index](https://leetcode.com/problems/h-index/) (Medium)
- [#1051 Height Checker](https://leetcode.com/problems/height-checker/) (Easy)

## Frequently Asked Questions

**Q: Why can Counting Sort run in O(n + k) if sorting has an Ω(n log n) lower bound?**

The Ω(n log n) bound applies strictly to comparison-based algorithms extracting 1 bit per comparison. Counting Sort leverages integer-range structure via direct O(1) array indexing, sidestepping the comparison decision tree.

**Q: Can Counting Sort handle negative integers or floating-point numbers?**

Negative integers work cleanly by offsetting via val - minVal. Fixed-decimal values (like cents) can be scaled to integers, whereas arbitrary-precision floats cannot be indexed directly and require Bucket Sort or a comparison sort.

**Q: If I am sorting plain primitive integers without attached objects, do I still need prefix sums and backward placement?**

For plain primitives, equal values are indistinguishable so simply reconstructing directly from counts is simpler and uses less memory. For keyed objects or Radix Sort passes, prefix sums + backward placement are essential for stability.

**Q: In production code, how large does range k have to be before you abandon Counting Sort?**

As a rule of thumb, Counting Sort wins easily when k is comparable to n (e.g., k <= 10n) and fits comfortably in cache/RAM. Once k approaches or exceeds n log n (or allocates tens of millions of sparse zeros), switch to Radix Sort or Quick Sort.

**Q: How does Counting Sort relate to HashMap counting and BitSet sorting?**

Counting Sort is an ordered direct-addressed frequency table with zero hashing overhead. When all keys are guaranteed unique (frequency 0 or 1), compressing each 32-bit count slot to a single bit yields BitSet sorting with 32× less memory.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

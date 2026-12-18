# Radix Sort (基数排序)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Radix Sort breaks fixed-width integers, phone numbers, or strings into digits (or bytes) and runs a stable Counting Sort pass per digit from least significant to most significant (LSD).

It solves Counting Sort's range explosion without falling back to pairwise comparisons: runtime is strictly O(d(n + k)) where d is the digit count and k is the radix base, and stability comes built in. Using base 256 (one byte per pass), any array of 32-bit integers sorts in exactly 4 linear passes—frequently outperforming Quick Sort on large numeric arrays at the cost of O(n + k) auxiliary space.

Radix Sort powers GPU sorting libraries (NVIDIA CUB/Thrust), log-engine IPv4/timestamp sorting, billing pipelines, and columnar database integer columns.

Remember two iron rules first: split huge ranges into tiny fixed-width digits, and keep every single pass strictly stable so lower-digit ordering carries forward intact.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(d(n + k))` | `O(n + k)` | `O(d(n + k))` |

![Radix Sort Whiteboard Diagram](../../../../assets/whiteboard/radixSort-en.jpg)

## Sorting 10,000 Four-Digit Raffle Tickets With Just 10 Trays

Imagine Yupi needs to sort `10,000` four-digit raffle stubs numbered `0000` through `9999`. Plain [Counting Sort](https://algo.codefather.cn/en/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) would demand `10,000` bins—and for 10-digit order IDs it would blow out RAM completely.

Instead, place just `10` trays labeled `0` through `9` on the desk. Pass 1 sorts all tickets by their **ones digit** only, collecting trays `0` to `9` in order. Pass 2 re-distributes the deck by the **tens digit**, Pass 3 by the **hundreds digit**, and Pass 4 by the **thousands digit**. After just 4 linear sweeps across 10 trays, all 10,000 tickets stand in perfect ascending order!

That digit-by-digit non-comparison pipeline is **Radix Sort**.

## Why Sorting Least-to-Most Significant Digits Always Works

Why doesn't sorting by a higher digit destroy the lower-digit order you just built? The secret is **stability**.

![When tens digits tie in bucket 0, stability carries forward Pass 1's ones-digit order (05 < 08)](../../../../assets/whiteboard/radixSort-stability-carry-en.jpg)

After Pass 1 (ones digit), all numbers are ordered by their last digit. During Pass 2 (tens digit), numbers with *different* tens digits land in the right relative buckets immediately. Numbers with the *same* tens digit (such as `305` and `108`) enter the same bucket `0`; because Pass 2 is **stable**, `305` stays ahead of `108` just as Pass 1 arranged them (`05 < 08`).

**By induction, after pass $r$, every number is guaranteed sorted across its lowest $r$ digits—provided every pass uses a strictly stable sort.**

With $n$ keys, $d$ digits, and radix base $k$:

$$T(n) = O\big(d \cdot (n + k)\big), \quad S(n) = O(n + k)$$

Using base `256` (8 bits per pass), any array of 32-bit integers finishes in exactly `d = 4` linear passes regardless of whether $n$ is 100 thousand or 100 million.

## Step-by-Step Trace of 3-Digit LSD Radix Sort

Trace `[329, 152, 421, 258, 108, 305]` through 3 base-10 LSD passes:

| Pass | Active Digit | Stable `0..9` Buckets | Array After Collection | Sorted Suffix |
| --- | --- | --- | --- | --- |
| Start | None | Initial input | `[329, 152, 421, 258, 108, 305]` | None |
| Pass 1 | Ones (`exp = 1`) | `1:[421]`, `2:[152]`, `5:[305]`, `8:[258, 108]`, `9:[329]` | `[421, 152, 305, 258, 108, 329]` | Last 1 digit: `1,2,5,8,8,9` |
| Pass 2 | Tens (`exp = 10`) | `0:[305, 108]`, `2:[421, 329]`, `5:[152, 258]` | `[305, 108, 421, 329, 152, 258]` | Last 2 digits: `05,08,21,29,52,58` |
| Pass 3 | Hundreds (`exp = 100`) | `1:[108, 152]`, `2:[258]`, `3:[305, 329]`, `4:[421]` | `[108, 152, 258, 305, 329, 421]` | All 3 digits sorted |

| Metric | Performance | Reason |
| --- | --- | --- |
| Best / Avg / Worst Time | $O(d(n + k))$ | Fixed $d$ stable Counting Sort passes, immune to skew |
| Auxiliary Space | $O(n + k)$ | Output ping-pong buffer ($n$) plus count table ($k$) |
| Stability | Stable | Every per-digit Counting Sort pass preserves equal-key order |

## Four High-Performance Engineering Strongholds

**GPU parallel sorting (NVIDIA CUB / Thrust `DeviceRadixSort`)** hates Quick Sort's branch-heavy comparisons (warp divergence). Bitwise Radix Sort executes branch-free parallel histograms and prefix sums across thousands of GPU cores, sorting billions of 32/64-bit integers and mapped IEEE-754 floats per second.

**IPv4/IPv6 addresses, timestamps, and fixed-width phone/order IDs** naturally decompose into 4, 8, or 16 fixed bytes, allowing log engines and billing pipelines to sort millions of entries stably faster than comparison sorts.

**Columnar databases & inverted indexes (ClickHouse, DuckDB)** run base-256 Radix Sort over tightly packed integer columns to maximize memory bandwidth.

**Genomics k-mer indexing & Suffix Arrays** encode fixed-length DNA words into 64-bit integers or sort suffix pairs linearly via stable radix passes.

## Radix Sort vs. Counting, Bucket, and Quick Sort

- **[Counting Sort](https://algo.codefather.cn/en/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**: single pass, best for small discrete integer ranges ($k \approx n$).
- **[Bucket Sort](https://algo.codefather.cn/en/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**: continuous floats or distributed range partitioning on uniform distributions.
- **Radix Sort**: large arrays of fixed-width integers, timestamps, IPs, or fixed strings—immune to skew and often faster than Quick Sort at scale.
- **[Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) / [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**: general-purpose objects, arbitrary custom comparators, small inputs, or tight in-place memory budgets.

## Build Base-10 LSD Radix Sort, Then Upgrade to Signed Base-256 Bitwise

![Splitting 32-bit signed ints into 4 bytes (base 256) with XOR 0x80000000 sign-bit flip for negatives](../../../../assets/whiteboard/radixSort-base256-signflip-en.jpg)

### 1. Classic Base-10 LSD Radix Sort

Start with clear decimal passes reusing a ping-pong buffer via stable prefix-sum Counting Sort.

#### 💻 Classic Base-10 LSD Radix Sort (Ping-Pong Buffered)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def radix_sort_decimal(nums: List[int]) -> List[int]:
    if len(nums) <= 1:
        return nums[:]
    src = nums[:]
    max_val = max(src)
    if min(src) < 0:
        raise ValueError("基础十进制版仅支持非负整数")

    buf = [0] * len(src)
    exp = 1
    while max_val // exp > 0:
        count = [0] * 10
        for x in src:
            count[(x // exp) % 10] += 1
        for d in range(1, 10):
            count[d] += count[d - 1]
        for i in range(len(src) - 1, -1, -1):
            digit = (src[i] // exp) % 10
            count[digit] -= 1
            buf[count[digit]] = src[i]
        src, buf = buf, src
        exp *= 10
    return src
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 经典十进制 LSD 基数排序：从个位到最高位逐轮稳定计数排序（非负整数）
function radixSortDecimal(nums) {
  if (nums.length <= 1) return nums.slice();
  let src = nums.slice();
  let buf = new Array(src.length);

  let maxVal = src[0];
  for (let i = 1; i < src.length; i++) {
    if (src[i] < 0) throw new RangeError("基础十进制版仅支持非负整数，有负数请用下方 256 进制有符号版");
    if (src[i] > maxVal) maxVal = src[i];
  }

  const count = new Int32Array(10);
  // exp 依次取 1, 10, 100...，直到超过最大值
  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    count.fill(0);

    // 1. 统计当前数位 0..9 的频次
    for (let i = 0; i < src.length; i++) {
      const digit = Math.floor(src[i] / exp) % 10;
      count[digit]++;
    }

    // 2. 前缀和确定每个数字桶的右边界
    for (let d = 1; d < 10; d++) {
      count[d] += count[d - 1];
    }

    // 3. 倒序回填到缓冲区，严格保证本轮稳定性
    for (let i = src.length - 1; i >= 0; i--) {
      const digit = Math.floor(src[i] / exp) % 10;
      buf[--count[digit]] = src[i];
    }

    // 4. 双缓冲乒乓交换，零额外数组分配
    [src, buf] = [buf, src];
  }
  return src;
}

// 运行演示与自测断言
const tickets = [329, 152, 421, 258, 108, 305];
console.log("抽奖券排序前:", tickets);
console.log("LSD 排序后:", radixSortDecimal(tickets));

const mixedDigits = [0, 9999, 7, 42, 42, 100, 8, 2026];
const ok =
  JSON.stringify(radixSortDecimal(tickets)) === JSON.stringify([108, 152, 258, 305, 329, 421]) &&
  JSON.stringify(radixSortDecimal(mixedDigits)) === JSON.stringify([0, 7, 8, 42, 42, 100, 2026, 9999]) &&
  JSON.stringify(radixSortDecimal([0, 0, 0])) === JSON.stringify([0, 0, 0]);
console.log(ok ? "✅ 十进制 LSD 基数排序全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function radixSortDecimal(nums: number[]): number[] {
  if (nums.length <= 1) return [...nums];
  let src = [...nums];
  let buf = new Array<number>(src.length);

  let maxVal = src[0];
  for (const x of src) {
    if (x < 0) throw new RangeError("Base-10 version requires non-negative integers");
    if (x > maxVal) maxVal = x;
  }

  const count = new Int32Array(10);
  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    count.fill(0);
    for (const x of src) count[Math.floor(x / exp) % 10]++;
    for (let d = 1; d < 10; d++) count[d] += count[d - 1];
    for (let i = src.length - 1; i >= 0; i--) {
      const digit = Math.floor(src[i] / exp) % 10;
      buf[--count[digit]] = src[i];
    }
    [src, buf] = [buf, src];
  }
  return src;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class RadixSortDecimal {
    public static int[] radixSort(int[] nums) {
        if (nums.length <= 1) return nums.clone();
        int[] src = nums.clone();
        int[] buf = new int[src.length];
        int maxVal = src[0];
        for (int x : src) {
            if (x < 0) throw new IllegalArgumentException("Non-negative integers only");
            if (x > maxVal) maxVal = x;
        }

        int[] count = new int[10];
        for (long exp = 1; maxVal / exp > 0; exp *= 10) {
            Arrays.fill(count, 0);
            for (int x : src) count[(int) ((x / exp) % 10)]++;
            for (int d = 1; d < 10; d++) count[d] += count[d - 1];
            for (int i = src.length - 1; i >= 0; i--) {
                int digit = (int) ((src[i] / exp) % 10);
                buf[--count[digit]] = src[i];
            }
            int[] tmp = src;
            src = buf;
            buf = tmp;
        }
        return src;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <stdexcept>
#include <vector>

std::vector<int> radixSortDecimal(std::vector<int> src) {
    if (src.size() <= 1) return src;
    auto [minIt, maxIt] = std::minmax_element(src.begin(), src.end());
    if (*minIt < 0) throw std::invalid_argument("Non-negative integers only");
    int maxVal = *maxIt;

    std::vector<int> buf(src.size());
    std::array<int, 10> count{};
    for (long long exp = 1; maxVal / exp > 0; exp *= 10) {
        count.fill(0);
        for (int x : src) ++count[(x / exp) % 10];
        for (int d = 1; d < 10; ++d) count[d] += count[d - 1];
        for (int i = static_cast<int>(src.size()) - 1; i >= 0; --i) {
            int digit = static_cast<int>((src[i] / exp) % 10);
            buf[--count[digit]] = src[i];
        }
        src.swap(buf);
    }
    return src;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func radixSortDecimal(nums []int) []int {
	if len(nums) <= 1 {
		return append([]int(nil), nums...)
	}
	src := append([]int(nil), nums...)
	buf := make([]int, len(src))
	maxVal := src[0]
	for _, x := range src {
		if x > maxVal {
			maxVal = x
		}
	}

	var count [10]int
	for exp := 1; maxVal/exp > 0; exp *= 10 {
		count = [10]int{}
		for _, x := range src {
			count[(x/exp)%10]++
		}
		for d := 1; d < 10; d++ {
			count[d] += count[d-1]
		}
		for i := len(src) - 1; i >= 0; i-- {
			digit := (src[i] / exp) % 10
			count[digit]--
			buf[count[digit]] = src[i]
		}
		src, buf = buf, src
	}
	return src
}

func main() {
	fmt.Println(radixSortDecimal([]int{329, 152, 421, 258, 108, 305}))
}
```

</details>


### 2. Production Base-256 Bitwise Signed 32-Bit Radix Sort

Production engines upgrade two things using [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning):
1. Switch from base `10` to **base `256`** (8 bits per pass): slow `/` and `%` vanish in favor of single-cycle `(key >>> shift) & 0xFF`, and every 32-bit integer sorts in exactly **4 passes**.
2. **Flip the sign bit (`x ^ 0x80000000`)**: two's-complement negatives (`-2147483648..-1`) map cleanly to unsigned `0..2147483647`, followed immediately by `0..2147483647` mapped to `2147483648..4294967295`—handling the entire signed 32-bit range seamlessly!

#### 💻 Production Base-256 Bitwise Signed 32-Bit Radix Sort

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def radix_sort_int32(nums: List[int]) -> List[int]:
    n = len(nums)
    if n <= 1:
        return nums[:]
    src = nums[:]
    buf = [0] * n

    for shift in (0, 8, 16, 24):
        count = [0] * 256
        for x in src:
            key = (x & 0xFFFFFFFF) ^ 0x80000000
            count[(key >> shift) & 0xFF] += 1
        for b in range(1, 256):
            count[b] += count[b - 1]
        for i in range(n - 1, -1, -1):
            key = (src[i] & 0xFFFFFFFF) ^ 0x80000000
            byte = (key >> shift) & 0xFF
            count[byte] -= 1
            buf[count[byte]] = src[i]
        src, buf = buf, src
    return src
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 工业级 256 进制位运算 LSD 基数排序：固定 4 轮，支持全部 32 位有符号整数（含负数与极值）
function radixSortInt32(nums) {
  const n = nums.length;
  if (n <= 1) return nums.slice();

  let src = new Int32Array(nums);
  let buf = new Int32Array(n);
  const count = new Int32Array(256);

  // 32 位整数刚好 4 个字节：shift 依次取 0, 8, 16, 24
  for (let shift = 0; shift < 32; shift += 8) {
    count.fill(0);

    // 关键技巧：与 0x80000000 异或翻转符号位，让所有负数自然排在非负数之前
    for (let i = 0; i < n; i++) {
      const byte = ((src[i] ^ 0x80000000) >>> shift) & 0xff;
      count[byte]++;
    }

    for (let b = 1; b < 256; b++) {
      count[b] += count[b - 1];
    }

    for (let i = n - 1; i >= 0; i--) {
      const byte = ((src[i] ^ 0x80000000) >>> shift) & 0xff;
      buf[--count[byte]] = src[i];
    }

    [src, buf] = [buf, src];
  }
  // 4 轮为偶数轮，最终结果恰好落回 src
  return Array.from(src);
}

// 运行演示与极限值自测断言
const extreme = [42, -2147483648, 0, -1, 2147483647, -100, 100, -1, 999999];
const sorted = radixSortInt32(extreme);
console.log("极限 32 位正负整数排序:", sorted);

const expected = extreme.slice().sort((a, b) => a - b);
const bigTest = Array.from({ length: 2000 }, (_, i) => ((i * 7919) % 200001) - 100000);
const bigOk = JSON.stringify(radixSortInt32(bigTest)) === JSON.stringify(bigTest.slice().sort((a, b) => a - b));
const ok = JSON.stringify(sorted) === JSON.stringify(expected) && bigOk;
console.log(ok ? "✅ 256 进制位运算有符号基数排序全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function radixSortInt32(nums: number[]): number[] {
  const n = nums.length;
  if (n <= 1) return [...nums];

  let src = new Int32Array(nums);
  let buf = new Int32Array(n);
  const count = new Int32Array(256);

  for (let shift = 0; shift < 32; shift += 8) {
    count.fill(0);
    for (let i = 0; i < n; i++) {
      count[((src[i] ^ 0x80000000) >>> shift) & 0xff]++;
    }
    for (let b = 1; b < 256; b++) count[b] += count[b - 1];
    for (let i = n - 1; i >= 0; i--) {
      const byte = ((src[i] ^ 0x80000000) >>> shift) & 0xff;
      buf[--count[byte]] = src[i];
    }
    [src, buf] = [buf, src];
  }
  return Array.from(src);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class RadixSortInt32 {
    public static int[] radixSortInt32(int[] nums) {
        int n = nums.length;
        if (n <= 1) return nums.clone();
        int[] src = nums.clone();
        int[] buf = new int[n];
        int[] count = new int[256];

        for (int shift = 0; shift < 32; shift += 8) {
            Arrays.fill(count, 0);
            for (int x : src) {
                int byteVal = ((x ^ Integer.MIN_VALUE) >>> shift) & 0xFF;
                count[byteVal]++;
            }
            for (int b = 1; b < 256; b++) count[b] += count[b - 1];
            for (int i = n - 1; i >= 0; i--) {
                int byteVal = ((src[i] ^ Integer.MIN_VALUE) >>> shift) & 0xFF;
                buf[--count[byteVal]] = src[i];
            }
            int[] tmp = src;
            src = buf;
            buf = tmp;
        }
        return src;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <array>
#include <cstdint>
#include <vector>

std::vector<int32_t> radixSortInt32(std::vector<int32_t> src) {
    const size_t n = src.size();
    if (n <= 1) return src;
    std::vector<int32_t> buf(n);
    std::array<int, 256> count{};

    for (int shift = 0; shift < 32; shift += 8) {
        count.fill(0);
        for (int32_t x : src) {
            uint32_t key = static_cast<uint32_t>(x) ^ 0x80000000u;
            ++count[(key >> shift) & 0xFFu];
        }
        for (int b = 1; b < 256; ++b) count[b] += count[b - 1];
        for (int i = static_cast<int>(n) - 1; i >= 0; --i) {
            uint32_t key = static_cast<uint32_t>(src[i]) ^ 0x80000000u;
            buf[--count[(key >> shift) & 0xFFu]] = src[i];
        }
        src.swap(buf);
    }
    return src;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func radixSortInt32(nums []int32) []int32 {
	n := len(nums)
	if n <= 1 {
		return append([]int32(nil), nums...)
	}
	src := append([]int32(nil), nums...)
	buf := make([]int32, n)

	for shift := uint(0); shift < 32; shift += 8 {
		var count [256]int
		for _, x := range src {
			key := uint32(x) ^ 0x80000000
			count[(key>>shift)&0xFF]++
		}
		for b := 1; b < 256; b++ {
			count[b] += count[b-1]
		}
		for i := n - 1; i >= 0; i-- {
			key := uint32(src[i]) ^ 0x80000000
			byteVal := (key >> shift) & 0xFF
			count[byteVal]--
			buf[count[byteVal]] = src[i]
		}
		src, buf = buf, src
	}
	return src
}

func main() {
	fmt.Println(radixSortInt32([]int32{42, -2147483648, 0, -1, 2147483647, -100, 100}))
}
```

</details>


## LSD vs. MSD Variants and What to Learn Next

While **LSD (Least Significant Digit)** Radix Sort is iterative and ideal for fixed-width integers, **MSD (Most Significant Digit)** Radix Sort recurses from the leftmost character, handling **variable-length strings** with early exit on single-item buckets—closely resembling a [Trie](https://algo.codefather.cn/en/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) traversal. Even IEEE-754 floats can be radix-sorted linearly by applying a reversible bit flip (flip the sign bit for positives, flip all bits for negatives).

Now that you have completed the entire Sorting & Selection series:
1. Review [Quick Sort vs. Merge Sort](https://algo.codefather.cn/en/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Quick Sort vs. Heap Sort](https://algo.codefather.cn/en/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to lock in your end-to-end decision matrix.
2. Advance straight into [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see what sorted arrays unlock in $O(\log n)$.
3. Practice [Merge Intervals](https://algo.codefather.cn/en/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [First Missing Positive](https://algo.codefather.cn/en/problems/41-first-missing-positive?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#164 Maximum Gap](https://leetcode.com/problems/maximum-gap/) (Hard)
- [#912 Sort an Array](https://leetcode.com/problems/sort-an-array/) (Medium)
- [#2343 Query Kth Smallest Trimmed Number](https://leetcode.com/problems/query-kth-smallest-trimmed-number/) (Medium)
- [#179 Largest Number](https://leetcode.com/problems/largest-number/) (Medium)

## Frequently Asked Questions

**Q: If Radix Sort runs in linear time, why don't Java, C++, or Go use it as their default sort()?**

General-purpose standard sorters must handle arbitrary objects and custom comparator functions, whereas Radix Sort requires decomposable fixed-width keys. It also requires O(n) auxiliary space and carries higher constant overhead on small arrays—so it shines as a specialized engine for large numeric datasets and GPUs.

**Q: Why do production Radix Sort implementations almost always use base 256 (8 bits) instead of base 10?**

Base 256 replaces slow division/modulo with single-cycle bit shifts and masks ((x >>> shift) & 0xFF), reduces 32-bit integers from 10 passes down to just 4 passes (cutting memory traffic by 60%), and keeps the 256-slot count table at only 1 KB inside L1 cache.

**Q: Can Radix Sort handle IEEE-754 floating-point numbers (including negative floats)?**

Yes! By applying an O(1) reversible bit transform—flipping just the sign bit for positive floats, and flipping all bits for negative floats—IEEE-754 bit patterns become strictly monotonic unsigned integers that sort linearly via base-256 Radix Sort before inverting the transform.

**Q: What is the difference between LSD and MSD Radix Sort, and when should you choose each?**

LSD runs a simple iterative loop from rightmost to leftmost digit, making it ideal for fixed-width integers, timestamps, and IPs. MSD recurses from the leftmost character, excelling on variable-length strings with early pruning on tiny buckets, at the cost of recursive bucket bookkeeping.

**Q: How does Radix Sort avoid allocating a new output buffer on every pass?**

Use ping-pong double buffering: allocate a single length-n scratch buffer once, write from src to buf on odd passes, and swap references to write back from buf to src on even passes. Because 4 passes (32-bit base-256) is even, the final result naturally lands back in src with zero final copy.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

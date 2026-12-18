# Linear Search (线性查找)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Linear Search (Sequential Search) checks elements one by one from start to finish until it matches the target or reaches the end. It places zero ordering requirements on the data, works on arrays, linked lists, and streams alike, and uses strict O(1) extra space.

Its weakness is O(n) average and worst-case time on large repeated queries, yet its strengths—zero setup overhead and unbeatable sequential CPU cache locality—make it surprisingly fast on tiny datasets and one-off lookups.

Production code uses linear scans everywhere from small config tables and linked-list lookups to SIMD-vectorized columnar database filters. The key intuition for beginners is never dismissing O(n) blindly: weigh data size and query frequency before paying sorting or hashing overhead.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(n)` | `O(1)` | `O(n)` |

![Linear Search Whiteboard Diagram](../../../../assets/whiteboard/linearSearch-en.jpg)

## Finding a Badge Inside a Messy Backpack

Imagine rushing into the office on Monday morning and realizing your access badge is buried somewhere inside a cluttered backpack alongside a power bank, cables, earbuds, and an umbrella. Because nothing is sorted, you cannot jump to the middle or calculate a direct address. Your only reliable option is checking items one by one until you spot the badge—or hit the bottom of the bag and confirm it is missing.

That straightforward scan is **Linear Search** (also called Sequential Search). While it is the simplest search algorithm in computer science, never write it off as mere textbook warmup: modern CPU hardware gives linear scans surprising real-world speed.

## Complexity Analysis and Hardware Reality

On $n$ elements, Linear Search finishes in $O(1)$ if the target sits at index `0`, averages $(n + 1) / 2$ checks for random hits, and inspects all $n$ slots on a miss—giving $O(n)$ average and worst-case time with $O(1)$ extra memory.

![Sequential linear scan riding CPU 64-byte cache-line prefetching vs unpredictable binary jumps](../../../../assets/whiteboard/linearSearch-cache-vs-binary-en.jpg)

Here is the hardware twist that surprises many engineers: **for tiny arrays (roughly 16–32 elements), Linear Search often beats [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) in wall-clock latency even when the array is sorted.**

Two CPU mechanics explain why. First, walking contiguous memory sequentially triggers hardware L1 cache-line prefetching and ultra-predictable loop branches—compilers can even auto-vectorize the loop with SIMD instructions (AVX2 / NEON) to compare 8–16 integers per cycle. Binary Search, by contrast, jumps unpredictably and suffers branch misprediction penalties that outweigh its fewer comparisons on small arrays.

| Metric | Result | Why |
| --- | --- | --- |
| Best Time | $O(1)$ | Target sits at index `0` |
| Average Time | $O(n)$ | Uniform hits inspect $(n + 1) / 2$ slots on average |
| Worst Time | $O(n)$ | Target is at the tail or absent ($n$ checks) |
| Extra Space | $O(1)$ | Pure in-place scan using one index variable |
| Prerequisites | None | Works on unsorted arrays, linked lists, and streams |

## Step-by-Step Trace of Hit and Miss

Let's trace searching `15` (hit) and `99` (miss) on the unsorted array `[18, 7, 42, 15, 29]`.

| Step | Index `i` | `arr[i]` | Search `15` | Search `99` |
| --- | --- | --- | --- | --- |
| 1 | `0` | `18` | `18 != 15`, continue | `18 != 99`, continue |
| 2 | `1` | `7` | `7 != 15`, continue | `7 != 99`, continue |
| 3 | `2` | `42` | `42 != 15`, continue | `42 != 99`, continue |
| 4 | `3` | `15` | `15 == 15`, return `3` | `15 != 99`, continue |
| 5 | `4` | `29` | Done | `29 != 99`, return `-1` |

Notice that a standard loop executes **two** conditional checks every iteration: the bounds check `i < n` and the value check `arr[i] === target`.

## How Sentinel Search Cuts Loop Checks in Half

A classic optimization popularized by Donald Knuth eliminates the bounds check inside the inner loop altogether.

![Installing target at the tail slot as a sentinel eliminates the inner-loop bounds check](../../../../assets/whiteboard/linearSearch-sentinel-trick-en.jpg)

Before scanning, save the final element `last = arr[n - 1]` and temporarily place `target` at `arr[n - 1]` as a **sentinel**. Because a guaranteed match now waits at the end, the scan simplifies to a tight `while (arr[i] !== target) i++` with zero bounds checks. Once the loop exits, immediately restore `arr[n - 1] = last`, and return `i` if `i < n - 1 || last === target` (otherwise `-1`).

Keep one production caveat in mind: because sentinel search temporarily mutates the array tail, never use it on immutable or concurrently shared read-only buffers.

## Four Real-World Engineering Use Cases

Linear Search remains the right engineering tool in four concrete scenarios.

First, **tiny config lists and UI tags** (e.g., checking whether a filter matches 10 active options or 8 allowlist prefixes): constructing a hash set or sorting costs far more than scanning 10 items directly.

Second, **one-off lookups on unsorted streams or [Singly Linked Lists](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**: paying $O(n \log n)$ to sort just to run one lookup is strictly slower than a single $O(n)$ pass, and linked lists cannot index midpoints anyway.

Third, **SIMD-vectorized columnar database filters**: analytical engines like ClickHouse and DuckDB run sequential scans over tightly packed [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) columns using wide SIMD instructions, chewing through tens of gigabytes per second.

Fourth, **small-container fast paths**: high-performance runtimes (like LLVM's `SmallVector` and browser DOM attribute tables) linearly scan compact inline arrays while size stays small, promoting to hash tables only after crossing a threshold.

## Linear vs. Binary vs. Hash Search

Choose Linear Search when the collection is tiny or unsorted and queried only once—also check [Array vs. Linked List](https://algo.codefather.cn/en/compare/array-vs-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how contiguous memory boosts scan throughput. Switch to [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when large sorted data needs $O(\log n)$ lookups or range queries. Choose [Hash Search](https://algo.codefather.cn/en/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when large unsorted data faces repeated exact-key lookups and memory permits an $O(n)$ index.

## Build Standard Scan, Then Upgrade to Sentinel Search

Let's implement both standard single/multi-match linear search and the sentinel-optimized variant across 6 languages.

### 1. Start With Standard and All-Matches Linear Search

Below you will find both `linearSearch` (stopping on the first hit) and `linearSearchAll` (collecting every matching index). Click **Run** on the JavaScript tab to execute the self-checked tests immediately.

#### 💻 Standard Linear Search & Find-All Matches

<details open>
<summary><b>Python</b></summary>

```python
def linear_search(arr: list[int], target: int) -> int:
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1

def linear_search_all(arr: list[int], target: int) -> list[int]:
    return [i for i, val in enumerate(arr) if val == target]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 查找目标首次出现的下标，不存在返回 -1
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

// 收集目标在无序数组中出现的全部下标
function linearSearchAll(arr, target) {
  const indices = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) indices.push(i);
  }
  return indices;
}

// 运行演示与自测
const data = [18, 7, 42, 15, 29, 15];
const firstIdx = linearSearch(data, 15);
const missIdx = linearSearch(data, 99);
const allIdx = linearSearchAll(data, 15);
console.log("首次命中 15 下标:", firstIdx, "| 缺失 99:", missIdx, "| 全部 15 下标:", allIdx);
const ok =
  firstIdx === 3 &&
  missIdx === -1 &&
  JSON.stringify(allIdx) === "[3,5]" &&
  linearSearch([], 1) === -1;
console.log(ok ? "✅ 标准线性查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function linearSearch<T>(arr: readonly T[], target: T): number {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

export function linearSearchAll<T>(arr: readonly T[], target: T): number[] {
  const indices: number[] = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) indices.push(i);
  }
  return indices;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class LinearSearchBasic {
    public static int search(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }

    public static List<Integer> searchAll(int[] arr, int target) {
        List<Integer> res = new ArrayList<>();
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) res.add(i);
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int linearSearch(const std::vector<int>& arr, int target) {
    for (int i = 0; i < static_cast<int>(arr.size()); ++i) {
        if (arr[i] == target) return i;
    }
    return -1;
}

std::vector<int> linearSearchAll(const std::vector<int>& arr, int target) {
    std::vector<int> indices;
    for (int i = 0; i < static_cast<int>(arr.size()); ++i) {
        if (arr[i] == target) indices.push_back(i);
    }
    return indices;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func LinearSearch(arr []int, target int) int {
	for i, v := range arr {
		if v == target {
			return i
		}
	}
	return -1
}

func LinearSearchAll(arr []int, target int) []int {
	var indices []int
	for i, v := range arr {
		if v == target {
			indices = append(indices, i)
		}
	}
	return indices
}
```

</details>


### 2. Upgrade to Sentinel Linear Search

Guard empty arrays upfront and always restore `arr[n - 1] = last` immediately after the loop exits so callers never see mutated data.

#### 💻 Sentinel Linear Search (Zero Inner Bounds Check)

<details open>
<summary><b>Python</b></summary>

```python
def sentinel_linear_search(arr: list[int], target: int) -> int:
    n = len(arr)
    if n == 0:
        return -1

    last = arr[n - 1]
    arr[n - 1] = target

    i = 0
    while arr[i] != target:
        i += 1

    arr[n - 1] = last
    return i if (i < n - 1 or last == target) else -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 哨兵法：暂存尾元素并安插 target 当哨兵，内层循环免去 i < n 判断
function sentinelLinearSearch(arr, target) {
  const n = arr.length;
  if (n === 0) return -1;

  const last = arr[n - 1];
  arr[n - 1] = target;

  let i = 0;
  while (arr[i] !== target) {
    i++;
  }

  // 立刻还原末尾元素，绝不污染原数组
  arr[n - 1] = last;

  if (i < n - 1 || last === target) return i;
  return -1;
}

// 运行演示与自测
const nums = [18, 7, 42, 15, 29];
const snapshot = JSON.stringify(nums);
const hitMid = sentinelLinearSearch(nums, 15);
const hitTail = sentinelLinearSearch(nums, 29);
const miss = sentinelLinearSearch(nums, 99);
const single = sentinelLinearSearch([42], 42);
const empty = sentinelLinearSearch([], 1);
console.log("命中中间 15:", hitMid, "| 命中末尾 29:", hitTail, "| 缺失 99:", miss);
console.log("原数组是否完整还原:", JSON.stringify(nums) === snapshot);
const ok =
  hitMid === 3 &&
  hitTail === 4 &&
  miss === -1 &&
  single === 0 &&
  empty === -1 &&
  JSON.stringify(nums) === snapshot;
console.log(ok ? "✅ 哨兵线性查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function sentinelLinearSearch<T>(arr: T[], target: T): number {
  const n = arr.length;
  if (n === 0) return -1;

  const last = arr[n - 1];
  arr[n - 1] = target;

  let i = 0;
  while (arr[i] !== target) {
    i++;
  }

  arr[n - 1] = last;
  return i < n - 1 || last === target ? i : -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SentinelLinearSearch {
    public static int search(int[] arr, int target) {
        int n = arr.length;
        if (n == 0) return -1;

        int last = arr[n - 1];
        arr[n - 1] = target;

        int i = 0;
        while (arr[i] != target) {
            i++;
        }

        arr[n - 1] = last;
        return (i < n - 1 || last == target) ? i : -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int sentinelLinearSearch(std::vector<int>& arr, int target) {
    int n = static_cast<int>(arr.size());
    if (n == 0) return -1;

    int last = arr[n - 1];
    arr[n - 1] = target;

    int i = 0;
    while (arr[i] != target) {
        ++i;
    }

    arr[n - 1] = last;
    return (i < n - 1 || last == target) ? i : -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func SentinelLinearSearch(arr []int, target int) int {
	n := len(arr)
	if n == 0 {
		return -1
	}

	last := arr[n-1]
	arr[n-1] = target

	i := 0
	for arr[i] != target {
		i++
	}

	arr[n-1] = last
	if i < n-1 || last == target {
		return i
	}
	return -1
}
```

</details>


## Practical Variants of Linear Search

Three practical twists extend basic sequential scanning.

![Move-to-Front self-organizing scan promoting a hot matched element to the front](../../../../assets/whiteboard/linearSearch-move-to-front-en.jpg)

**Self-Organizing Lists (Move-to-Front / Transpose)** promote each matched item toward the front so skewed 80/20 hot keys resolve near $O(1)$—the same recency idea behind [LRU Cache](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

**Bidirectional Scanning** advances two pointers inward from `0` and `n - 1` simultaneously, cutting steps in half for targets near the tail.

Finally, upgrading nested $O(n^2)$ linear scans into single-pass $O(n)$ algorithms leads straight into [Two Pointers](https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Sliding Window](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## What to Learn Next

1. Jump straight to [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how sorting slashes $O(n)$ down to $O(\log n)$.
2. Explore [Hash Search](https://algo.codefather.cn/en/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to trade $O(n)$ space for $O(1)$ unsorted lookups.
3. Cement your scan intuition on two classics: [Move Zeroes](https://algo.codefather.cn/en/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Two Sum](https://algo.codefather.cn/en/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#1 Two Sum](https://leetcode.com/problems/two-sum/) (Easy)
- [#283 Move Zeroes](https://leetcode.com/problems/move-zeroes/) (Easy)
- [#136 Single Number](https://leetcode.com/problems/single-number/) (Easy)
- [#169 Majority Element](https://leetcode.com/problems/majority-element/) (Easy)

## Frequently Asked Questions

**Q: Are Linear Search and Sequential Search the same algorithm?**

Yes—both names refer to the exact same algorithm that inspects elements sequentially from start to end.

**Q: When is Linear Search actually the right choice in interviews and production?**

Linear Search is ideal for tiny collections (~30 items or fewer), single one-off queries on unsorted data, and non-random-access structures like linked lists or streams. For repeated lookups on large datasets, upgrade to hashing or sorting + binary search.

**Q: Why is Sentinel Linear Search unsafe on shared multithreaded arrays?**

Sentinel search temporarily overwrites arr[n - 1] during a read operation. Concurrent reader threads could observe the temporary sentinel value or race on restoring the original tail.

**Q: Do JS indexOf/includes and Python's `in` operator on lists use Linear Search?**

On arrays/lists, yes—they run O(n) linear scans. On Set, Map, and Python dict/set, membership checks run amortized O(1) hash lookups instead.

**Q: How can you speed up Linear Search on skewed hot-key workloads without building a hash table?**

Use a self-organizing heuristic such as Move-to-Front (promote matched elements to the head) or Transpose (swap one step forward). When a small hot set attracts most queries, average scan depth drops dramatically with zero extra memory.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Binary Search (二分查找)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Search locates a target or boundary inside a sorted (or cleanly partitioned) range by inspecting the midpoint and discarding half of the remaining candidates on every step. Using only O(1) extra space, it shrinks O(n) linear scanning down to O(log n), finding any key among 1 billion sorted items in at most 30 checks.

Its strength is blazing-fast logarithmic lookup with zero extra memory; its requirement is both monotonicity (or a clean binary partition) and O(1) random access—which is why plain linked lists cannot get O(log n) binary search directly.

In production systems, MySQL InnoDB page directories, RocksDB SSTable index blocks, git bisect regression hunting, and weighted load balancers all rely on binary search. The #1 intuition for beginners is sticking strictly to one interval invariant so your loops never freeze or slip off by one.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(log n)` | `O(1)` | `O(log n)` |

![Binary Search Whiteboard Diagram](../../../../assets/whiteboard/binarySearch-en.jpg)

## Halving Intuition from a Price-Guessing Game

Picture a tech-expo game where a host seals a keyboard's price between `1` and `1000` dollars inside an envelope and only answers "too high", "too low", or "exact match". Guessing upward from `1` wastes up to `1000` attempts.

Start at the midpoint `500` instead. One reply of "too high" eliminates `501` numbers in a single shot, letting your second guess jump straight to `250`.

That relentless halving rule is **Binary Search**. Even across `1,000,000,000` sorted entries, because $2^{30} = 1{,}073{,}741{,}824 > 10^9$, you lock down any target—or prove it does not exist—in at most **30 comparisons**.

## Why Order and Random Access Matter

Binary Search cuts $O(n)$ down to $O(\log n)$ with only $O(1)$ extra space, yet it demands two strict prerequisites.

First, the search space must be **sorted or cleanly partitioned** so inspecting `nums[mid]` reliably rules out one entire side. Second, the container must provide **$O(1)$ random access** to any midpoint index. A contiguous [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) delivers that instantly, whereas a [Singly Linked List](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) forces linear pointer hops to reach each midpoint, collapsing total time back to $O(n)$. To get logarithmic lookup over linked nodes, you add multi-level express lanes—which is exactly how a [Skip List](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) works.

| Metric | Result | Why |
| --- | --- | --- |
| Best Time | $O(1)$ | First midpoint hits the target immediately |
| Average Time | $O(\log n)$ | Candidate interval halves every iteration |
| Worst Time | $O(\log n)$ | At most $\lfloor \log_2 n \rfloor + 1$ checks until empty |
| Extra Space | $O(1)$ | Iterative version uses only `left`, `right`, `mid` |
| Requirements | Order + Random Access | Needs monotonic pruning and $O(1)$ indexing |

## Step-by-Step Trace of Exact Search

Let's search for `14` inside the sorted array `[2, 5, 8, 11, 14, 19, 23]` (indices `0..6`) using closed bounds `left = 0` and `right = 6`.

![Three halving rounds narrowing (left, right) to hit 14 inside a sorted array](../../../../assets/whiteboard/binarySearch-halving-trace-en.jpg)

| Round | `left` | `right` | `mid` & `nums[mid]` | Comparison & Update |
| --- | --- | --- | --- | --- |
| 1 | `0` | `6` | `mid = 3` (`11`) | `11 < 14`, discard left half → `left = mid + 1 = 4` |
| 2 | `4` | `6` | `mid = 5` (`19`) | `19 > 14`, discard right half → `right = mid - 1 = 4` |
| 3 | `4` | `4` | `mid = 4` (`14`) | `14 == 14`, exact match → return index `4` |

Watch Round 3 closely: when `left == right == 4`, the closed interval `[4, 4]` still holds one unchecked candidate. Dropping the `=` sign to write `while (left < right)` exits early and misses `14`.

## Two Loop Invariants That End Infinite Loops

Almost every binary search infinite loop comes from mixing two interval conventions inside the same function. Pick one loop invariant and stick to it ruthlessly.

![Half-open lowerBound (>= 5) and upperBound (> 5) framing duplicates cleanly](../../../../assets/whiteboard/binarySearch-lower-upper-bound-en.jpg)

### Closed Interval `[left, right]` for Exact Lookup

Initialize `left = 0` and `right = nums.length - 1`, loop while `left <= right`, and exclude `mid` completely on every miss (`left = mid + 1` or `right = mid - 1`). Because the candidate range strictly shrinks every iteration, termination is guaranteed.

### Half-Open `[left, right)` for Universal Boundaries

Real interviews almost always include duplicate values such as `[1, 3, 5, 5, 5, 9, 14]` where you must find the first and last occurrence of `5` (LeetCode 34). Returning on the first hit fails because other `5`s may sit to the left or right.

Master one universal primitive: **`lowerBound`**, returning the **first index where `nums[i] >= target`**. Use a half-open range `[left, right)` with `left = 0`, `right = nums.length`, and `while (left < right)`. When `nums[mid] >= target`, `mid` might still be the earliest qualifying slot, so keep it via `right = mid`; otherwise discard `mid` via `left = mid + 1`. Because floor division ensures `mid < right`, the range strictly shrinks until `left === right`, landing precisely on the answer.

Need the last occurrence of `5`? Call **`upperBound(nums, 5) - 1`** (first index strictly `> 5`, minus 1), which also gives the total frequency via `upperBound - lowerBound`.

Also lock in overflow-safe midpoint math: always write `left + ((right - left) >> 1)` (or `>>> 1` in Java) instead of `(left + right) / 2` so 32-bit signed integers never overflow past $2^{31} - 1$.

## Four Production Engineering Use Cases

Binary search powers core infrastructure well beyond coding interviews.

Inside MySQL InnoDB [B+ Tree](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 16 KB pages, sorted records are grouped under a compact Page Directory slot array; InnoDB binary-searches those slots first before scanning just 4–8 rows inside the matching slot.

LSM-Tree engines like RocksDB and LevelDB binary-search sorted SSTable index blocks to jump straight to the right compressed data block on disk without scanning cold ranges.

Version control puts binary search straight into engineers' daily workflow through `git bisect`: finding which single commit among 1,024 changes introduced a regression takes at most 10 automated test runs.

High-throughput gateways also pair [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) weight arrays with `lowerBound` to route weighted random traffic across backend servers in $O(\log k)$ time.

## Choosing Between Binary, Hash, and Linear Search

If your data is unsorted and queried only once, plain [Linear Search](https://algo.codefather.cn/en/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) ($O(n)$) beats paying $O(n \log n)$ to sort first. If unsorted data faces thousands of exact-key lookups and memory allows, build a hash table for $O(1)$ [Hash Search](https://algo.codefather.cn/en/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

Choose Binary Search when the data is already sorted (or built once and read heavily) and you need zero extra index memory plus range queries, insertion positions, or nearest-neighbor boundaries. When sorted data also undergoes frequent inserts and deletes, move up to a balanced tree—see [Hash Table vs. Binary Search Tree](https://algo.codefather.cn/en/compare/hash-table-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for the full trade-off.

## Build Exact Search, Then Upgrade to Boundary Templates

Let's code both invariants cleanly so you can run and edit them across 6 languages.

### 1. Start With Closed-Interval Exact Search

Notice how `left <= right`, overflow-safe `mid`, and `mid ± 1` updates stay completely consistent across every edge case (empty array, single item, first/last hits, and misses).

#### 💻 Exact Binary Search (Closed Interval, Overflow-Safe)

<details open>
<summary><b>Python</b></summary>

```python
def binary_search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    // 先减后加防溢出，位运算加括号防优先级出错
    const mid = left + ((right - left) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

// 运行演示与自测
const nums = [2, 5, 8, 11, 14, 19, 23];
const r1 = binarySearch(nums, 14);
const r2 = binarySearch(nums, 2);
const r3 = binarySearch(nums, 23);
const r4 = binarySearch(nums, 12);
const r5 = binarySearch([], 5);
console.log("查找 14 下标:", r1, "| 首元素 2:", r2, "| 尾元素 23:", r3, "| 缺失 12:", r4);
const ok = r1 === 4 && r2 === 0 && r3 === 6 && r4 === -1 && r5 === -1;
console.log(ok ? "✅ 标准精确二分查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function binarySearch(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinarySearchExact {
    public static int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int binarySearch(const std::vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func BinarySearch(nums []int, target int) int {
	left, right := 0, len(nums)-1
	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			return mid
		}
		if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return -1
}
```

</details>


### 2. Upgrade to Universal Lower and Upper Bound

Switching to half-open `[left, right)` gives us both `lowerBound` (`>= target`) and `upperBound` (`> target`), solving first index, last index, duplicate count, and sorted insertion point in one unified pattern.

#### 💻 Universal Boundary Templates (lowerBound & upperBound)

<details open>
<summary><b>Python</b></summary>

```python
def lower_bound(nums: list[int], target: int) -> int:
    left, right = 0, len(nums)
    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] >= target:
            right = mid
        else:
            left = mid + 1
    return left

def upper_bound(nums: list[int], target: int) -> int:
    left, right = 0, len(nums)
    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] > target:
            right = mid
        else:
            left = mid + 1
    return left

def search_range(nums: list[int], target: int) -> tuple[int, int]:
    first = lower_bound(nums, target)
    if first == len(nums) or nums[first] != target:
        return (-1, -1)
    return (first, upper_bound(nums, target) - 1)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 返回第一个 >= target 的下标（左闭右开 [left, right)）
function lowerBound(nums, target) {
  let left = 0;
  let right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] >= target) right = mid;
    else left = mid + 1;
  }
  return left;
}

// 返回第一个 > target 的下标
function upperBound(nums, target) {
  let left = 0;
  let right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] > target) right = mid;
    else left = mid + 1;
  }
  return left;
}

// 一次求出重复元素的 [首次下标, 末尾下标] 与出现次数
function searchRange(nums, target) {
  const first = lowerBound(nums, target);
  if (first === nums.length || nums[first] !== target) {
    return { range: [-1, -1], count: 0 };
  }
  const end = upperBound(nums, target);
  return { range: [first, end - 1], count: end - first };
}

// 运行演示与自测
const nums = [1, 3, 5, 5, 5, 9, 14];
const hit = searchRange(nums, 5);
const miss = searchRange(nums, 6);
const insertPos = lowerBound(nums, 6);
const allSame = searchRange([7, 7, 7, 7], 7);
console.log("数字 5 的区间与次数:", hit, "| 插入 6 的位置:", insertPos);
console.log("缺失值 6:", miss, "| 全相等数组 [7,7,7,7]:", allSame);
const ok =
  hit.range[0] === 2 &&
  hit.range[1] === 4 &&
  hit.count === 3 &&
  miss.count === 0 &&
  insertPos === 5 &&
  allSame.range[0] === 0 &&
  allSame.range[1] === 3;
console.log(ok ? "✅ 万能左右边界模板自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function lowerBound(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] >= target) right = mid;
    else left = mid + 1;
  }
  return left;
}

export function upperBound(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] > target) right = mid;
    else left = mid + 1;
  }
  return left;
}

export function searchRange(nums: number[], target: number): [number, number] {
  const first = lowerBound(nums, target);
  if (first === nums.length || nums[first] !== target) return [-1, -1];
  return [first, upperBound(nums, target) - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinarySearchBounds {
    public static int lowerBound(int[] nums, int target) {
        int left = 0, right = nums.length;
        while (left < right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] >= target) right = mid;
            else left = mid + 1;
        }
        return left;
    }

    public static int upperBound(int[] nums, int target) {
        int left = 0, right = nums.length;
        while (left < right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] > target) right = mid;
            else left = mid + 1;
        }
        return left;
    }

    public static int[] searchRange(int[] nums, int target) {
        int first = lowerBound(nums, target);
        if (first == nums.length || nums[first] != target) return new int[]{-1, -1};
        return new int[]{first, upperBound(nums, target) - 1};
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

int lowerBound(const std::vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size());
    while (left < right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] >= target) right = mid;
        else left = mid + 1;
    }
    return left;
}

int upperBound(const std::vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size());
    while (left < right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] > target) right = mid;
        else left = mid + 1;
    }
    return left;
}

std::pair<int, int> searchRange(const std::vector<int>& nums, int target) {
    int first = lowerBound(nums, target);
    if (first == static_cast<int>(nums.size()) || nums[first] != target) return {-1, -1};
    return {first, upperBound(nums, target) - 1};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func LowerBound(nums []int, target int) int {
	left, right := 0, len(nums)
	for left < right {
		mid := left + (right-left)/2
		if nums[mid] >= target {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}

func UpperBound(nums []int, target int) int {
	left, right := 0, len(nums)
	for left < right {
		mid := left + (right-left)/2
		if nums[mid] > target {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}

func SearchRange(nums []int, target int) (int, int) {
	first := LowerBound(nums, target)
	if first == len(nums) || nums[first] != target {
		return -1, -1
	}
	return first, UpperBound(nums, target) - 1
}
```

</details>


## Variants and Higher-Order Patterns

Once standard sorted arrays feel effortless, three generalizations unlock the toughest interview and systems problems.

![Splitting a rotated sorted array at mid always leaves at least one strictly sorted half](../../../../assets/whiteboard/binarySearch-bipartite-rotated-en.jpg)

**Partitioned (Non-Globally Sorted) Binary Search** relies only on a crisp condition that discards half the range—solving rotated sorted arrays (LC 33, LC 153) and peak finding (LC 162) in $O(\log n)$ even though the array is not globally sorted.

**[Binary Search on Answer](https://algo.codefather.cn/en/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)** applies `lowerBound` directly over a monotonic answer range using a greedy `check(mid)` predicate to crush "minimize the maximum" optimization tasks.

Finally, specialized cousins adapt the probe rule itself: [Interpolation Search](https://algo.codefather.cn/en/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) estimates proportional positions in $O(\log \log n)$ on uniform data, [Jump Search](https://algo.codefather.cn/en/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) avoids backward jumps on forward-only media, and pairing `lowerBound` with patience tails accelerates [Longest Increasing Subsequence](https://algo.codefather.cn/en/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) from $O(n^2)$ to $O(n \log n)$.

## What to Learn Next

Keep the momentum going along this progression:

1. Master [Binary Search on Answer](https://algo.codefather.cn/en/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to unlock min-max optimization problems.
2. Contrast [Interpolation Search](https://algo.codefather.cn/en/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Hash Search](https://algo.codefather.cn/en/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see when value estimation or direct hashing beats halving.
3. Drill three progressive Hot 100 classics: [Search Insert Position](https://algo.codefather.cn/en/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Find First and Last Position](https://algo.codefather.cn/en/problems/34-find-first-and-last-position-of-element-in-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Search in Rotated Sorted Array](https://algo.codefather.cn/en/problems/33-search-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#704 Binary Search](https://leetcode.com/problems/binary-search/) (Easy)
- [#35 Search Insert Position](https://leetcode.com/problems/search-insert-position/) (Easy)
- [#34 Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) (Medium)
- [#33 Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) (Medium)
- [#153 Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) (Medium)

## Frequently Asked Questions

**Q: When should binary search use while (left <= right) vs while (left < right)?**

Match the loop guard to your interval invariant. Closed [left, right] still has one element when left == right, so use left <= right with mid ± 1. Half-open [left, right) is empty when left == right, so use left < right with right = mid and left = mid + 1.

**Q: Why avoid (left + right) / 2 when computing the midpoint?**

In 32-bit signed integer languages, left + right can overflow past 2,147,483,647 into a negative number, crashing or looping forever. Computing left + ((right - left) >> 1) stays safely bounded—just parenthesize the shift because + binds tighter than >>.

**Q: How do I find both the first and last index of a duplicated value cleanly?**

Run lowerBound(nums, target) for the first index (verify it equals target), then run upperBound(nums, target) - 1 (or lowerBound(nums, target + 1) - 1 for integers) for the last index. Frequency is simply upperBound - lowerBound.

**Q: Why does Binary Search still work on a rotated sorted array?**

Binary search only requires a reliable rule to eliminate half the range. Splitting a rotated sorted array at any mid guarantees at least one half is strictly sorted, allowing an O(1) range test to decide which half to keep.

**Q: Should I write Binary Search iteratively or recursively?**

Prefer the iterative version in both production code and interviews. It uses strict O(1) space with zero call-stack overhead, whereas recursion uses O(log n) stack frames.

**Q: Is Binary Search always faster than Linear Search on very small sorted arrays?**

Not necessarily. Below roughly 16–32 items, sequential Linear Search enjoys predictable loops and CPU prefetching, whereas Binary Search's unpredictable branches can cost more wall-clock cycles.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

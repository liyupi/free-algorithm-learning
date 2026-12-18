# Merge Intervals (合并区间)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Merge Intervals collapses an unsorted collection of overlapping ranges into a sorted, disjoint list of merged intervals. By sorting all intervals ascending by start coordinate and sweeping once from left to right, every incoming range either extends the tail interval via max(curEnd, nextEnd) or opens a brand-new disjoint segment in O(n log n) total time.

This exact sweep powers database index range coalescing, video player buffer bars, alert-window deduplication, and calendar busy-time consolidation.

Remember one core rule first: sort by left endpoint, compare only against the latest merged interval, and always take max() on the right endpoint so nested sub-intervals never truncate an outer span.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n log n)` | `O(n)` | `O(n log n)` |

![Merge Intervals Whiteboard Diagram](../../../../assets/whiteboard/mergeIntervals-en.jpg)

## Untangling a Messy Schedule Into Clean Busy Blocks

Suppose your team drops a pile of unordered busy time slots into chat before scheduling a review: `[8, 10]`, `[1, 3]`, `[2, 6]`, `[1, 4]`, and `[15, 18]`. Comparing pairs blindly and re-merging after every collision turns ugly fast, blowing up to $O(n^2)$.

Instead, pin every time strip onto a timeline sorted by **start time**, then sweep one finger left to right. Whenever the next strip touches or overlaps your current strip, tape them together into one wider block. Whenever a clean gap appears, the previous block is finished forever and you start a fresh block.

That **sort-by-start + single linear sweep** pattern is **Merge Intervals**—one of the highest-frequency warm-up questions in coding interviews and a genuine workhorse in real software.

## Why Sorting by Start Time Never Misses a Merge

Beginners often mix up the sort key between Merge Intervals and [Activity Selection](https://algo.codefather.cn/en/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Lock in the invariant and you will never confuse them again.

![Why nested intervals like (1, 10) and (2, 4) require Math.max instead of blind overwrite](../../../../assets/whiteboard/mergeIntervals-nested-max-en.jpg)

Once intervals are sorted ascending by start time, every incoming interval `[nextStart, nextEnd]` is guaranteed to satisfy `nextStart >= curStart` relative to the latest merged block `[curStart, curEnd]`. Only two clean cases exist.

If `nextStart <= curEnd`, the two intervals overlap or touch and must coalesce. Keep `curStart` untouched, and update the right edge using **`curEnd = Math.max(curEnd, nextEnd)`**—never assign `nextEnd` directly! Consider `[1, 10]` followed by the nested interval `[2, 4]`: overwriting `curEnd` with `4` would silently chop off `[4, 10]`.

If `nextStart > curEnd`, a gap separates the two intervals. Because every later interval starts at `>= nextStart > curEnd`, nothing further right can ever reach back and touch `[curStart, curEnd]`. Lock that block in and start a new one.

**Ascending start coordinates guarantee that once a gap opens, no future interval can ever bridge backward—so a single linear pass is 100% exact.**

## Step-by-Step Dry Run on Five Intervals

Sort `[[8, 10], [1, 3], [2, 6], [1, 4], [15, 18]]` by start time to obtain `[[1, 3], [1, 4], [2, 6], [8, 10], [15, 18]]`:

| Step | Incoming Interval | Tail Merged Block | `nextStart <= curEnd`? | Action | Result List |
| --- | --- | --- | --- | --- | --- |
| 1 | `[1, 3]` | Empty | First interval | Append | `[[1, 3]]` |
| 2 | `[1, 4]` | `[1, 3]` | `1 <= 3` overlap | Extend end `max(3, 4) = 4` | `[[1, 4]]` |
| 3 | `[2, 6]` | `[1, 4]` | `2 <= 4` overlap | Extend end `max(4, 6) = 6` | `[[1, 6]]` |
| 4 | `[8, 10]` | `[1, 6]` | `8 > 6` gap | Append new block | `[[1, 6], [8, 10]]` |
| 5 | `[15, 18]` | `[8, 10]` | `15 > 10` gap | Append new block | `[[1, 6], [8, 10], [15, 18]]` |

| Interval Task | Core Algorithm | Time | Space |
| --- | --- | --- | --- |
| Brute-force pair merging | Repeated passes or graph components | $O(n^2)$ | $O(n)$ / $O(n^2)$ |
| Unsorted Merge Intervals (LC 56) | Sort by start + single linear sweep | $O(n \log n)$ | $O(n)$ (sort stack $O(\log n)$) |
| Insert Into Sorted Intervals (LC 57) | 3-phase linear scan (no re-sort) | $O(n)$ | $O(n)$ |
| Two-List Intersection (LC 986) | Two pointers taking `[max(s), min(e)]` | $O(m + n)$ | $O(1)$ excl. output |

## Where Merge Intervals Powers Real-World Engineering

**Video player buffer bars and resumable HTTP downloads** coalesce scattered byte-range or timestamp chunks (`[0, 12s]`, `[10, 25s]`, `[60, 80s]`) into continuous buffered spans so players never re-fetch already downloaded segments.

**Database query optimizers** merge overlapping SQL `BETWEEN` or index-range predicates (`[10, 50] OR [30, 90]` → `[10, 90]`) before execution so storage engines perform one sequential range scan instead of redundant lookups.

**Observability alert deduplication and SLA reporting** collapse overlapping incident windows from multiple hosts into true outage durations so uptime calculations do not double-count concurrent failures.

**Calendar free/busy engines** merge every attendee's busy blocks in one pass, immediately exposing the gaps between merged blocks as shared open meeting slots.

## Distinguishing Merge Intervals, Activity Selection, and Difference Arrays

Keep the sort keys crystal clear: **Merge Intervals sorts by start time** to build the union without discarding anything, whereas [Activity Selection](https://algo.codefather.cn/en/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) **sorts by end time** to keep the maximum disjoint subset.

When you need the *count* of overlapping intervals at every coordinate—or thousands of batch range increments—switch from interval merging to a [Difference Array](https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or sweep-line counter; check our [Prefix Sum vs. Difference Array Guide](https://algo.codefather.cn/en/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for details.

## Hands-On From Core Merge to Linear Insert and Intersection

Let's implement the core unsorted merger first, then level up to an $O(n)$ sorted-list inserter and $O(m + n)$ two-pointer interval intersection helper.

### 1. Core Merge Intervals (LC 56)

Clone before sorting to avoid mutating caller inputs, and guard every merge with `Math.max(curEnd, nextEnd)` so nested intervals never shrink the active span.

#### 💻 Standard Merge Intervals (LC 56 · O(n log n))

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def merge_intervals(intervals: List[List[int]]) -> List[List[int]]:
    if not intervals:
        return []
    sorted_iv = sorted((list(iv) for iv in intervals), key=lambda x: (x[0], x[1]))
    merged = [sorted_iv[0]]
    for start, end in sorted_iv[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged

if __name__ == "__main__":
    assert merge_intervals([[8, 10], [1, 3], [2, 6], [1, 4], [15, 18]]) == [[1, 6], [8, 10], [15, 18]]
    assert merge_intervals([[1, 10], [2, 4], [3, 7]]) == [[1, 10]]
    assert merge_intervals([[1, 4], [4, 5]]) == [[1, 5]]
    print("✅ Python 合并区间自测通过")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 标准合并区间：按左端点升序排序 + 单趟线性扫描
function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  // 拷贝后按左端点升序排序，保护调用方原数组
  const sorted = intervals
    .map(([s, e]) => [s, e])
    .sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));

  const merged = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];
    const tail = merged[merged.length - 1];
    if (nextStart <= tail[1]) {
      // 关键：必须用 Math.max 防止 [1, 10] 被 [2, 4] 截短
      tail[1] = Math.max(tail[1], nextEnd);
    } else {
      merged.push([nextStart, nextEnd]);
    }
  }
  return merged;
}

// 自测验证
const r1 = mergeIntervals([[8, 10], [1, 3], [2, 6], [1, 4], [15, 18]]);
console.assert(JSON.stringify(r1) === JSON.stringify([[1, 6], [8, 10], [15, 18]]), "常规乱序合并失败");

// 嵌套子区间防截断校验
const r2 = mergeIntervals([[1, 10], [2, 4], [3, 7]]);
console.assert(JSON.stringify(r2) === JSON.stringify([[1, 10]]), "嵌套区间右端点不能被截短");

// 端点相接与空数组校验
console.assert(JSON.stringify(mergeIntervals([[1, 4], [4, 5]])) === JSON.stringify([[1, 5]]), "端点相接应合并");
console.assert(JSON.stringify(mergeIntervals([])) === JSON.stringify([]), "空输入应返回空数组");

console.log("✅ 标准合并区间自测全部通过！合并结果:", JSON.stringify(r1));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type Range = [number, number];

export function mergeIntervals(intervals: Range[]): Range[] {
  if (intervals.length === 0) return [];
  const sorted: Range[] = intervals
    .map(([s, e]): Range => [s, e])
    .sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));

  const merged: Range[] = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];
    const tail = merged[merged.length - 1];
    if (nextStart <= tail[1]) {
      tail[1] = Math.max(tail[1], nextEnd);
    } else {
      merged.push([nextStart, nextEnd]);
    }
  }
  return merged;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class MergeIntervals {
    public static int[][] merge(int[][] intervals) {
        if (intervals == null || intervals.length == 0) return new int[0][0];
        int[][] sorted = new int[intervals.length][2];
        for (int i = 0; i < intervals.length; i++) {
            sorted[i] = new int[]{intervals[i][0], intervals[i][1]};
        }
        Arrays.sort(sorted, (a, b) -> a[0] != b[0]
                ? Integer.compare(a[0], b[0])
                : Integer.compare(a[1], b[1]));

        List<int[]> merged = new ArrayList<>();
        merged.add(sorted[0]);
        for (int i = 1; i < sorted.length; i++) {
            int[] tail = merged.get(merged.size() - 1);
            if (sorted[i][0] <= tail[1]) {
                tail[1] = Math.max(tail[1], sorted[i][1]);
            } else {
                merged.add(sorted[i]);
            }
        }
        return merged.toArray(new int[0][]);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>
using namespace std;

vector<vector<int>> mergeIntervals(vector<vector<int>> intervals) {
    if (intervals.empty()) return {};
    sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) {
        return a[0] != b[0] ? a[0] < b[0] : a[1] < b[1];
    });

    vector<vector<int>> merged;
    merged.push_back(intervals[0]);
    for (size_t i = 1; i < intervals.size(); ++i) {
        if (intervals[i][0] <= merged.back()[1]) {
            merged.back()[1] = max(merged.back()[1], intervals[i][1]);
        } else {
            merged.push_back(intervals[i]);
        }
    }
    return merged;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

import "sort"

func MergeIntervals(intervals [][]int) [][]int {
	if len(intervals) == 0 {
		return nil
	}
	sorted := make([][]int, len(intervals))
	for i, iv := range intervals {
		sorted[i] = []int{iv[0], iv[1]}
	}
	sort.Slice(sorted, func(i, j int) bool {
		if sorted[i][0] != sorted[j][0] {
			return sorted[i][0] < sorted[j][0]
		}
		return sorted[i][1] < sorted[j][1]
	})

	merged := [][]int{sorted[0]}
	for i := 1; i < len(sorted); i++ {
		tail := merged[len(merged)-1]
		if sorted[i][0] <= tail[1] {
			if sorted[i][1] > tail[1] {
				tail[1] = sorted[i][1]
			}
		} else {
			merged = append(merged, sorted[i])
		}
	}
	return merged
}
```

</details>


### 2. Linear Insert Interval (LC 57) and Two-Pointer Intersection (LC 986)

When existing intervals are already sorted and disjoint, re-sorting wastes $O(n \log n)$ time. A clean three-phase $O(n)$ pass copies strictly left intervals, absorbs all overlapping intervals into `newInterval`, and appends strictly right intervals. Pairing that with [Two Pointers](https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) computes the intersection of two calendars in $O(m + n)$ by checking `lo = max(a[0], b[0]) <= hi = min(a[1], b[1])` and advancing whichever interval finishes first.

![Three-phase O(n) linear insert merging (4, 8) into sorted disjoint intervals without re-sorting](../../../../assets/whiteboard/mergeIntervals-three-phase-insert-en.jpg)

#### 💻 Production Toolkit — O(n) Insert Interval & O(m+n) Intersection

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def insert_interval(intervals: List[List[int]], new_iv: List[int]) -> List[List[int]]:
    res: List[List[int]] = []
    ns, ne = new_iv
    i, n = 0, len(intervals)

    while i < n and intervals[i][1] < ns:
        res.append(list(intervals[i]))
        i += 1
    while i < n and intervals[i][0] <= ne:
        ns = min(ns, intervals[i][0])
        ne = max(ne, intervals[i][1])
        i += 1
    res.append([ns, ne])
    while i < n:
        res.append(list(intervals[i]))
        i += 1
    return res

def intersect_intervals(a: List[List[int]], b: List[List[int]]) -> List[List[int]]:
    res: List[List[int]] = []
    i = j = 0
    while i < len(a) and j < len(b):
        lo = max(a[i][0], b[j][0])
        hi = min(a[i][1], b[j][1])
        if lo <= hi:
            res.append([lo, hi])
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return res

if __name__ == "__main__":
    assert insert_interval([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]) == [[1, 2], [3, 10], [12, 16]]
    assert intersect_intervals([[0, 2], [5, 10]], [[1, 5], [8, 12]]) == [[1, 2], [5, 5], [8, 10]]
    print("✅ Python 插入区间与区间交集自测通过")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. LC 57 插入区间：已有序无重叠区间中 O(n) 插入并合并，无需重新排序
function insertInterval(intervals, newInterval) {
  const res = [];
  let [ns, ne] = newInterval;
  let i = 0;
  const n = intervals.length;

  // 第一阶段：完全在新区间左侧、无交集，直接放入
  while (i < n && intervals[i][1] < ns) {
    res.push([intervals[i][0], intervals[i][1]]);
    i++;
  }
  // 第二阶段：所有与新区间重叠的段落，统一吸纳扩张 [ns, ne]
  while (i < n && intervals[i][0] <= ne) {
    ns = Math.min(ns, intervals[i][0]);
    ne = Math.max(ne, intervals[i][1]);
    i++;
  }
  res.push([ns, ne]);
  // 第三阶段：完全在新区间右侧的剩余区间，原样补上
  while (i < n) {
    res.push([intervals[i][0], intervals[i][1]]);
    i++;
  }
  return res;
}

// 2. LC 986 区间列表的交集：双指针 O(m + n) 找出两组日程的共同重叠时段
function intersectIntervals(firstList, secondList) {
  const res = [];
  let i = 0;
  let j = 0;
  while (i < firstList.length && j < secondList.length) {
    const lo = Math.max(firstList[i][0], secondList[j][0]);
    const hi = Math.min(firstList[i][1], secondList[j][1]);
    if (lo <= hi) {
      res.push([lo, hi]);
    }
    // 谁先结束，谁的指针往前挪一格
    if (firstList[i][1] < secondList[j][1]) {
      i++;
    } else {
      j++;
    }
  }
  return res;
}

// 自测验证
const ins1 = insertInterval([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]);
console.assert(JSON.stringify(ins1) === JSON.stringify([[1, 2], [3, 10], [12, 16]]), "插入跨越多个区间合并失败");
const ins2 = insertInterval([[3, 5]], [0, 1]);
console.assert(JSON.stringify(ins2) === JSON.stringify([[0, 1], [3, 5]]), "头部无重叠插入失败");

const inter = intersectIntervals(
  [[0, 2], [5, 10], [13, 23], [24, 25]],
  [[1, 5], [8, 12], [15, 24], [25, 26]]
);
console.assert(
  JSON.stringify(inter) === JSON.stringify([[1, 2], [5, 5], [8, 10], [15, 23], [24, 24], [25, 25]]),
  "双指针区间交集校验失败"
);

console.log("✅ 插入区间与双指针交集自测通过！交集:", JSON.stringify(inter));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type Range = [number, number];

export function insertInterval(intervals: Range[], newInterval: Range): Range[] {
  const res: Range[] = [];
  let [ns, ne] = newInterval;
  let i = 0;
  const n = intervals.length;

  while (i < n && intervals[i][1] < ns) {
    res.push([intervals[i][0], intervals[i][1]]);
    i++;
  }
  while (i < n && intervals[i][0] <= ne) {
    ns = Math.min(ns, intervals[i][0]);
    ne = Math.max(ne, intervals[i][1]);
    i++;
  }
  res.push([ns, ne]);
  while (i < n) {
    res.push([intervals[i][0], intervals[i][1]]);
    i++;
  }
  return res;
}

export function intersectIntervals(a: Range[], b: Range[]): Range[] {
  const res: Range[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    const lo = Math.max(a[i][0], b[j][0]);
    const hi = Math.min(a[i][1], b[j][1]);
    if (lo <= hi) res.push([lo, hi]);
    if (a[i][1] < b[j][1]) i++;
    else j++;
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class IntervalToolkit {
    public static int[][] insertInterval(int[][] intervals, int[] newIv) {
        List<int[]> res = new ArrayList<>();
        int ns = newIv[0], ne = newIv[1];
        int i = 0, n = intervals.length;

        while (i < n && intervals[i][1] < ns) res.add(intervals[i++]);
        while (i < n && intervals[i][0] <= ne) {
            ns = Math.min(ns, intervals[i][0]);
            ne = Math.max(ne, intervals[i][1]);
            i++;
        }
        res.add(new int[]{ns, ne});
        while (i < n) res.add(intervals[i++]);
        return res.toArray(new int[0][]);
    }

    public static int[][] intersectIntervals(int[][] a, int[][] b) {
        List<int[]> res = new ArrayList<>();
        int i = 0, j = 0;
        while (i < a.length && j < b.length) {
            int lo = Math.max(a[i][0], b[j][0]);
            int hi = Math.min(a[i][1], b[j][1]);
            if (lo <= hi) res.add(new int[]{lo, hi});
            if (a[i][1] < b[j][1]) i++;
            else j++;
        }
        return res.toArray(new int[0][]);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>
using namespace std;

vector<vector<int>> insertInterval(const vector<vector<int>>& intervals, vector<int> newIv) {
    vector<vector<int>> res;
    size_t i = 0, n = intervals.size();
    while (i < n && intervals[i][1] < newIv[0]) res.push_back(intervals[i++]);
    while (i < n && intervals[i][0] <= newIv[1]) {
        newIv[0] = min(newIv[0], intervals[i][0]);
        newIv[1] = max(newIv[1], intervals[i][1]);
        ++i;
    }
    res.push_back(newIv);
    while (i < n) res.push_back(intervals[i++]);
    return res;
}

vector<vector<int>> intersectIntervals(const vector<vector<int>>& a, const vector<vector<int>>& b) {
    vector<vector<int>> res;
    size_t i = 0, j = 0;
    while (i < a.size() && j < b.size()) {
        int lo = max(a[i][0], b[j][0]);
        int hi = min(a[i][1], b[j][1]);
        if (lo <= hi) res.push_back({lo, hi});
        if (a[i][1] < b[j][1]) ++i;
        else ++j;
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

func InsertInterval(intervals [][]int, newIv []int) [][]int {
	res := make([][]int, 0, len(intervals)+1)
	ns, ne := newIv[0], newIv[1]
	i, n := 0, len(intervals)

	for i < n && intervals[i][1] < ns {
		res = append(res, []int{intervals[i][0], intervals[i][1]})
		i++
	}
	for i < n && intervals[i][0] <= ne {
		if intervals[i][0] < ns {
			ns = intervals[i][0]
		}
		if intervals[i][1] > ne {
			ne = intervals[i][1]
		}
		i++
	}
	res = append(res, []int{ns, ne})
	for i < n {
		res = append(res, []int{intervals[i][0], intervals[i][1]})
		i++
	}
	return res
}

func IntersectIntervals(a, b [][]int) [][]int {
	var res [][]int
	i, j := 0, 0
	for i < len(a) && j < len(b) {
		lo := a[i][0]
		if b[j][0] > lo {
			lo = b[j][0]
		}
		hi := a[i][1]
		if b[j][1] < hi {
			hi = b[j][1]
		}
		if lo <= hi {
			res = append(res, []int{lo, hi})
		}
		if a[i][1] < b[j][1] {
			i++
		} else {
			j++
		}
	}
	return res
}
```

</details>


## Classic Variations and What to Learn Next

Three closely related problems extend this template immediately: **Remove Covered Intervals (LC 1288)** uses a subtle tie-breaker—sort start ascending and **end descending** so wider spans come first; **Partition Labels (LC 763)** turns each character's `[firstIndex, lastIndex]` into an interval and merges overlapping ranges; and dynamic online range tracking (LC 715 Range Module) upgrades to a balanced BST (`TreeMap`) or dynamic [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

Next, contrast this with [Activity Selection](https://algo.codefather.cn/en/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), move forward to [Jump Game](https://algo.codefather.cn/en/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and reinforce your muscle memory on [Merge Intervals (LC 56)](https://algo.codefather.cn/en/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Partition Labels (LC 763)](https://algo.codefather.cn/en/problems/763-partition-labels?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#56 Merge Intervals](https://leetcode.com/problems/merge-intervals/) (Medium)
- [#57 Insert Interval](https://leetcode.com/problems/insert-interval/) (Medium)
- [#986 Interval List Intersections](https://leetcode.com/problems/interval-list-intersections/) (Medium)
- [#1288 Remove Covered Intervals](https://leetcode.com/problems/remove-covered-intervals/) (Medium)
- [#763 Partition Labels](https://leetcode.com/problems/partition-labels/) (Medium)

## Frequently Asked Questions

**Q: In Merge Intervals, do touching intervals like [1, 4] and [4, 5] count as overlapping?**

Under standard closed-interval semantics (like LC 56), yes—[1, 4] and [4, 5] share point 4 and merge into [1, 5] via nextStart <= curEnd.

**Q: Why does Merge Intervals sort by start time while Activity Selection sorts by end time?**

Merge Intervals computes the union without discarding ranges—ascending starts ensure gaps are permanent. Activity Selection picks the largest disjoint subset, requiring earliest finish times to maximize remaining space.

**Q: Can Merge Intervals run in O(1) extra space beyond sorting?**

Yes—if mutating the input is allowed, track a write index in-place and slice intervals[0..writeIdx], reducing auxiliary space to O(1) aside from O(log n) sort stack.

**Q: What if intervals arrive continuously in a live stream—should you re-run O(n log n) merging each time?**

No. For online streaming intervals, store disjoint ranges in an ordered balanced BST (Java TreeMap / C++ std::map) keyed by start time so each dynamic insert-and-merge takes amortized O(log n).

**Q: Why do nested intervals like [1, 10] containing [2, 4] commonly cause bugs?**

Sorting by start time places no constraint on end times. Assuming next[1] is larger and overwriting cur[1] directly silently shrinks [1, 10] down to [1, 4]; always use Math.max(cur[1], next[1]).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

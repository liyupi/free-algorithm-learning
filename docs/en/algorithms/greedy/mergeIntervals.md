# Merge Intervals (合并区间)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Merge Intervals — Sort by start time and sweep once to merge overlapping intervals — an interview warm-up staple. It runs in O(n log n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n log n)` | `O(n)` | `O(n log n)` |

## Start with Messy Meeting Bookings

Imagine exporting a list of conference room bookings in random order: `[1, 3]`, `[8, 10]`, `[2, 6]`, and `[15, 18]`. Several teams accidentally booked overlapping slots, and you want a clean summary showing every continuous busy block. Combining overlapping spans into disjoint ranges is **Merge Intervals**.

## Why Unsorted Pairwise Checking Gets Ugly

If you compare intervals without sorting first, merging two ranges can stretch an endpoint so that it now collides with an earlier interval you already skipped. Repeatedly restarting comparisons turns both the code messy and the runtime `O(n²)`.

## Sort by Start Time, Then Sweep Once

One preprocessing step simplifies everything: **sort all intervals by their start time ascending**. Once sorted, any intervals that overlap are guaranteed to appear next to each other.

Initialize `merged` with a copy of the first interval, then sweep once through the remaining intervals. For each incoming interval `cur`, compare it solely against the last interval `last` inside `merged`:

- If `cur[0] <= last[1]`, they overlap (or touch). Stretch the current block by setting `last[1] = Math.max(last[1], cur[1])`.
- If `cur[0] > last[1]`, there is a clean gap. Append a copy of `cur` as a brand-new block in `merged`.

## Hand Trace on Four Bookings

Start with `[[1, 3], [8, 10], [2, 6], [15, 18]]`.

Sort by start time to obtain `[[1, 3], [2, 6], [8, 10], [15, 18]]`.

1. Seed `merged = [[1, 3]]`.
2. Next is `[2, 6]`: since `2 <= 3`, merge into `[1, max(3, 6)] = [1, 6]`.
3. Next is `[8, 10]`: since `8 > 6`, append -> `[[1, 6], [8, 10]]`.
4. Next is `[15, 18]`: since `15 > 10`, append -> `[[1, 6], [8, 10], [15, 18]]`.

Sorting takes `O(n log n)` and the linear pass takes `O(n)`, giving `O(n log n)` total time.

## When to Reach for It

Merge Intervals is a staple interview warm-up (LeetCode 56 and 57) and shows up constantly in calendar availability engines, alert window aggregation, and coalescing adjacent free memory or disk blocks.

## Common Coding Pitfalls

The classic bug is writing `last[1] = cur[1]` without `Math.max`. When a long interval completely swallows a shorter one, such as `[1, 10]` followed by `[2, 5]`, blind assignment shrinks `10` down to `5`. Also guard against an empty input array before reading index `0`, and copy interval pairs if you want to avoid mutating the caller's input.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    if not intervals:
        return []
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0][:]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function mergeIntervals(intervals) {
  if (intervals.length <= 1) return intervals;
  const sorted = intervals.map(([s, e]) => [s, e]).sort((a, b) => a[0] - b[0]);
  const res = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const last = res[res.length - 1];
    if (sorted[i][0] <= last[1]) {
      last[1] = Math.max(last[1], sorted[i][1]);
    } else {
      res.push(sorted[i]);
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function mergeIntervals(intervals: [number, number][]): [number, number][] {
  if (intervals.length <= 1) return intervals;
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const res: [number, number][] = [[sorted[0][0], sorted[0][1]]];
  for (let i = 1; i < sorted.length; i++) {
    const last = res[res.length - 1];
    if (sorted[i][0] <= last[1]) last[1] = Math.max(last[1], sorted[i][1]);
    else res.push([sorted[i][0], sorted[i][1]]);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class MergeIntervals {
    public static int[][] merge(int[][] intervals) {
        if (intervals.length <= 1) return intervals;
        Arrays.sort(intervals, Comparator.comparingInt(a -> a[0]));
        List<int[]> res = new ArrayList<>();
        res.add(intervals[0]);
        for (int i = 1; i < intervals.length; i++) {
            int[] last = res.get(res.size() - 1);
            if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
            else res.add(intervals[i]);
        }
        return res.toArray(new int[0][]);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>

std::vector<std::vector<int>> mergeIntervals(std::vector<std::vector<int>> intervals) {
    if (intervals.size() <= 1) return intervals;
    std::sort(intervals.begin(), intervals.end());
    std::vector<std::vector<int>> res = {intervals[0]};
    for (size_t i = 1; i < intervals.size(); ++i) {
        if (intervals[i][0] <= res.back()[1]) {
            res.back()[1] = std::max(res.back()[1], intervals[i][1]);
        } else {
            res.push_back(intervals[i]);
        }
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

import "sort"

func MergeIntervals(intervals [][]int) [][]int {
	if len(intervals) <= 1 {
		return intervals
	}
	sort.Slice(intervals, func(i, j int) bool { return intervals[i][0] < intervals[j][0] })
	res := [][]int{{intervals[0][0], intervals[0][1]}}
	for _, iv := range intervals[1:] {
		last := res[len(res)-1]
		if iv[0] <= last[1] {
			if iv[1] > last[1] {
				last[1] = iv[1]
			}
		} else {
			res = append(res, []int{iv[0], iv[1]})
		}
	}
	return res
}
```

</details>

## Curated LeetCode Practice

- [#56 Merge Intervals](https://leetcode.com/problems/merge-intervals/) (Medium)
- [#57 Insert Interval](https://leetcode.com/problems/insert-interval/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Merge Intervals?**

Merge Intervals operates in O(n log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Merge Intervals?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Merge Intervals over alternatives?**

Sort by start time and sweep once to merge overlapping intervals — an interview warm-up staple. Inside Greedy Algorithms workflows, reach for Merge Intervals whenever you see 合并区间, Merge Intervals, mergeIntervals requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Merge Intervals?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Merge Intervals actually used in real-world software engineering?**

As a core building block of Greedy Algorithms, Merge Intervals powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Merge Intervals?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Greedy Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

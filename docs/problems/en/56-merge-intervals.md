# #56 Merge Intervals (合并区间)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/merge-intervals/](https://leetcode.com/problems/merge-intervals/)

Merge Intervals (LC 56) is the foundation for all interval scheduling problems. Sorting by start coordinate and sweeping once—extending the active right boundary via `max(prevEnd, curEnd)` whenever `curStart <= prevEnd`—runs in O(n log n) time.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | array | `O(n log n)` | `O(log n)` |

## Original Summary

Given a collection of unsorted closed intervals `[start, end]`, merge every pair of overlapping or touching intervals into consolidated spans and return the resulting list of non-overlapping intervals.

When intervals arrive in arbitrary order, merging them directly becomes tangled because combining two intervals can trigger chains of new overlaps across the list, leading to O(n^2) passes.

Sorting all intervals by their start coordinate transforms the problem immediately. Once ordered by start time, every group of overlapping intervals appears contiguously. As we iterate from left to right, each new interval can only overlap with the very last interval already placed in our `merged` list.

Let `[prevStart, prevEnd]` be the last interval in `merged` and `[curStart, curEnd]` be the current interval. If `curStart <= prevEnd`, they overlap or touch, so we extend `prevEnd` to `max(prevEnd, curEnd)`. Otherwise, `curStart > prevEnd` leaves a gap—and since all subsequent intervals start even later, the previous interval is permanently closed, so we append a copy of `[curStart, curEnd]` as a new entry.

Always take `max(prevEnd, curEnd)` rather than blindly assigning `curEnd`. A shorter interval nested entirely inside a wider one—such as `[2, 5]` following `[1, 8]`—would otherwise shrink the merged right boundary by mistake.

## Fresh Dry-Run Example

Take `[[6, 8], [1, 4], [3, 5], [9, 10], [8, 9]]`. Sorting by start yields `[[1, 4], [3, 5], [6, 8], [8, 9], [9, 10]]`.

Seed `merged` with `[1, 4]`. Next, `[3, 5]` satisfies `3 <= 4`, updating the tail to `[1, 5]`. Next, `[6, 8]` has `6 > 5`, so we append it: `[[1, 5], [6, 8]]`.

Then `[8, 9]` touches `8 <= 8`, extending the tail to `[6, 9]`. Finally `[9, 10]` touches `9 <= 9`, extending the tail to `[6, 10]`. The final output is `[[1, 5], [6, 10]]`.

**Complexity**: `O(n log n)` / `O(log n)` — Sorting `n` intervals takes O(n log n) time and the linear sweep takes O(n), so total time is O(n log n). Excluding the returned list, auxiliary space is O(log n) to O(n) for sorting.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def merge(intervals: List[List[int]]) -> List[List[int]]:
    if not intervals:
        return []
    sorted_intervals = sorted(intervals, key=lambda x: x[0])
    merged: List[List[int]] = [sorted_intervals[0][:]]
    for start, end in sorted_intervals[1:]:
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
function merge(intervals) {
  if (intervals.length <= 1) return intervals.map((item) => item.slice());
  const sorted = intervals
    .map((item) => [item[0], item[1]])
    .sort((a, b) => a[0] - b[0]);
  const merged = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const last = merged[merged.length - 1];
    const [start, end] = sorted[i];
    if (start <= last[1]) {
      if (end > last[1]) last[1] = end;
    } else {
      merged.push([start, end]);
    }
  }
  return merged;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function merge(intervals: number[][]): number[][] {
  if (intervals.length <= 1) return intervals.map((item) => item.slice());
  const sorted = intervals
    .map((item) => [item[0], item[1]])
    .sort((a, b) => a[0] - b[0]);
  const merged: number[][] = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const last = merged[merged.length - 1];
    const [start, end] = sorted[i];
    if (start <= last[1]) {
      if (end > last[1]) last[1] = end;
    } else {
      merged.push([start, end]);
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

class Solution {
    public int[][] merge(int[][] intervals) {
        if (intervals.length <= 1) return intervals;
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> merged = new ArrayList<>();
        merged.add(new int[] { intervals[0][0], intervals[0][1] });
        for (int i = 1; i < intervals.length; i++) {
            int[] last = merged.get(merged.size() - 1);
            if (intervals[i][0] <= last[1]) {
                last[1] = Math.max(last[1], intervals[i][1]);
            } else {
                merged.add(new int[] { intervals[i][0], intervals[i][1] });
            }
        }
        return merged.toArray(new int[merged.size()][]);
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

class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        if (intervals.empty()) return {};
        sort(intervals.begin(), intervals.end(),
             [](const vector<int>& a, const vector<int>& b) {
                 return a[0] < b[0];
             });
        vector<vector<int>> merged;
        merged.push_back(intervals[0]);
        for (size_t i = 1; i < intervals.size(); i++) {
            if (intervals[i][0] <= merged.back()[1]) {
                merged.back()[1] = max(merged.back()[1], intervals[i][1]);
            } else {
                merged.push_back(intervals[i]);
            }
        }
        return merged;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "sort"

func merge(intervals [][]int) [][]int {
	if len(intervals) <= 1 {
		return intervals
	}
	sort.Slice(intervals, func(i, j int) bool {
		return intervals[i][0] < intervals[j][0]
	})
	merged := [][]int{{intervals[0][0], intervals[0][1]}}
	for i := 1; i < len(intervals); i++ {
		last := merged[len(merged)-1]
		if intervals[i][0] <= last[1] {
			if intervals[i][1] > last[1] {
				last[1] = intervals[i][1]
			}
		} else {
			merged = append(merged, []int{intervals[i][0], intervals[i][1]})
		}
	}
	return merged
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: When two intervals share the same start coordinate, do we need a secondary sort by end coordinate?**

No. Two intervals with identical start points are guaranteed to overlap, and taking `max(prevEnd, curEnd)` produces the exact same merged right boundary regardless of their relative order.

**Q: Why prefer `Integer.compare(a[0], b[0])` over `a[0] - b[0]` in Java comparators?**

Subtracting a large positive and a large negative 32-bit integer can overflow and invert the comparator sign. `Integer.compare` avoids integer overflow safely in all cases.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

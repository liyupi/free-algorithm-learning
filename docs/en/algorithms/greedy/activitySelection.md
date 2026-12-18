# Activity Selection (活动选择与区间调度)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Activity Selection (Interval Scheduling) is the canonical greedy algorithm for choosing the maximum number of mutually non-overlapping intervals from a conflicting set. By sorting intervals by earliest finish time and greedily accepting each compatible next interval, it finishes in O(n log n) time with an O(n) linear sweep.

This exact pattern drives conference room booking, ad-slot scheduling, single-worker cron dispatch, and Earliest Deadline First (EDF) real-time OS scheduling.

For beginners learning greedy algorithms, anchor on one clear rule: finishing earliest leaves the largest possible remaining timeline for future activities. Once that exchange intuition clicks, you can immediately see why unweighted scheduling is greedy while weighted profit scheduling requires Dynamic Programming.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n log n)` | `O(1)` | `O(n log n)` |

![Activity Selection Whiteboard Diagram](../../../../assets/whiteboard/activitySelection-en.jpg)

## Packing the Maximum Talks Into One Conference Room

Imagine hosting a developer conference with only one main auditorium and a crowded schedule of overlapping talks: `[1, 4]`, `[3, 5]`, `[0, 6]`, `[5, 7]`, `[6, 10]`, and `[8, 11]`. Only one speaker can take the stage at a time—what is the maximum number of full talks you can fit into the day?

Before jumping to the right rule, test the intuitive ideas that usually trip beginners up.

**Earliest start time** fails immediately: a marathon talk `[0, 10]` grabs the room first and blocks three short talks `[1, 2]`, `[3, 4]`, and `[5, 6]`, trading 3 talks for 1.

**Shortest duration** fails just as badly: given `[1, 5]`, `[4, 6]`, and `[5, 9]`, the shortest talk `[4, 6]` straddles the boundary between the other two. Picking it leaves you with 1 talk instead of 2.

Even picking the talk with the **fewest conflicts** breaks on carefully staggered schedules. The one rule that never fails is remarkably clean: **sort all activities by earliest finish time, and greedily take every activity whose start time does not overlap the last selected end time.**

## Why Earliest Finish Time Is Provably Optimal

Interviewers love asking *why* sorting by end time guarantees the global maximum. You do not need heavy formalism—an **Exchange Argument** makes the proof visual and airtight.

![Exchange argument swapping B1 for earlier-finishing A1 without causing conflicts](../../../../assets/whiteboard/activitySelection-exchange-proof-en.jpg)

Order all activities by ascending finish time as $A_1, A_2, \dots, A_n$, so $A_1$ finishes first overall. Suppose some optimal schedule $O$ selects $k$ non-overlapping activities $B_1, B_2, \dots, B_k$ in chronological order.

If $B_1 = A_1$, our greedy first choice already matches $O$. Otherwise, because $A_1$ has the earliest finish time of all activities, $\text{end}(A_1) \le \text{end}(B_1)$. Swapping $B_1$ out for $A_1$ produces $A_1, B_2, \dots, B_k$, which remains 100% conflict-free since $A_1$ ends no later than $B_1$—it can only leave equal or more room for $B_2$ through $B_k$. Repeating this exchange step by step transforms any optimal solution into the greedy solution without ever losing a single activity.

**Every greedy pick leaves the widest possible remaining timeline for future activities, ensuring no better schedule can beat its count.**

## Step-by-Step Dry Run on Six Talks

Sorting the six talks by end time gives `[1, 4]`, `[3, 5]`, `[0, 6]`, `[5, 7]`, `[6, 10]`, `[8, 11]`. Track a single variable `lastEnd` for the finish time of the most recently accepted talk (touching endpoints like `4` and `4` are compatible: `start >= lastEnd`).

| Step | Candidate Talk | Current `lastEnd` | `start >= lastEnd`? | Action | Selected Talks |
| --- | --- | --- | --- | --- | --- |
| 1 | `[1, 4]` | $-\infty$ | Yes (first) | Select, set `lastEnd = 4` | `[[1, 4]]` |
| 2 | `[3, 5]` | `4` | `3 < 4` overlap | Skip | `[[1, 4]]` |
| 3 | `[0, 6]` | `4` | `0 < 4` overlap | Skip | `[[1, 4]]` |
| 4 | `[5, 7]` | `4` | `5 >= 4` valid | Select, set `lastEnd = 7` | `[[1, 4], [5, 7]]` |
| 5 | `[6, 10]` | `7` | `6 < 7` overlap | Skip | `[[1, 4], [5, 7]]` |
| 6 | `[8, 11]` | `7` | `8 >= 7` valid | Select, set `lastEnd = 11` | `[[1, 4], [5, 7], [8, 11]]` |

Sorting dominates at $O(n \log n)$ time, followed by a single $O(n)$ scan and $O(1)$ extra tracking state.

| Variant | Core Approach | Time | Space | When to Use |
| --- | --- | --- | --- | --- |
| Brute-force subsets | Backtracking compatibility checks | $O(2^n \cdot n)$ | $O(n)$ | Tiny validation only |
| Unweighted Activity Selection | Sort by end time + linear sweep | $O(n \log n)$ | $O(1)$ / $O(\log n)$ | Equal-value intervals, maximize count |
| Unweighted DP | Sort + scan predecessors | $O(n^2)$ | $O(n)$ | Correct but needlessly slow |
| Weighted Interval Scheduling | Sort by end time + Binary Search + DP | $O(n \log n)$ | $O(n)$ | Varying profits—greedy fails here |

## Where Interval Scheduling Powers Real-World Engineering

This clean interval model appears across real systems engineering far beyond coding contests.

**Room booking and livestream slot scheduling** maximize room or broadcast channel utilization when competing sessions overlap on a shared calendar.

**Single-worker job runners and CI/CD pipelines** with exclusive resource windows can dispatch the earliest-finishing equal-priority jobs to maximize completed throughput per machine.

**Ad-slot rotation and campaign banners** fill a single display slot with the maximum number of non-overlapping unweighted campaigns, upgrading seamlessly to weighted DP whenever ad bids carry different payouts.

**Real-time OS scheduling (Earliest Deadline First, EDF)** prioritizes whichever ready task has the nearest deadline—provably optimal on a single processor for meeting the maximum feasible deadlines.

## Where Greedy Breaks and DP Takes Over

Knowing when greedy *fails* is just as critical as knowing when it works. Attach a profit weight to each interval: `[1, 3]` pays profit 10, `[2, 5]` pays profit 100, and `[4, 6]` pays profit 10.

![Three-interval weighted scheduling counterexample where earliest-finish greedy loses to DP](../../../../assets/whiteboard/activitySelection-weighted-counterexample-en.jpg)

Earliest-finish greedy blindly grabs `[1, 3]` (profit 10), discards `[2, 5]` (profit 100), and takes `[4, 6]` (profit 10) for a meager total of 20, completely missing the optimal profit of 100. Once intervals carry unequal weights, finishing early no longer guarantees beating a longer high-value alternative, breaking the greedy-choice property. You must switch to [Dynamic Programming](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—see our [DP vs. Greedy Comparison](https://algo.codefather.cn/en/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for the 3-item counterexample test.

Also keep [Merge Intervals](https://algo.codefather.cn/en/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) distinct in your head: **sort by end time** to maximize disjoint activities, and **sort by start time** to merge overlapping intervals.

## Hands-On From Clean Greedy to Weighted Interval DP

Build both versions side by side below: first the pure earliest-finish greedy selector (plus LC 435 minimum removals), then the weighted DP + Binary Search upgrade that handles unequal profits cleanly.

### 1. Core Earliest-Finish Activity Selection

Sort ascending by `end`, track `lastEnd`, and collect every compatible activity in one linear sweep. Click **Run** in JavaScript to verify both selection output and LC 435 minimum overlap removals.

#### 💻 Earliest-Finish Activity Selection & LC 435 (O(n log n))

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Tuple

def select_max_activities(intervals: List[Tuple[int, int]]) -> List[Tuple[int, int]]:
    if not intervals:
        return []
    # 按结束时间升序排序
    sorted_iv = sorted(intervals, key=lambda x: (x[1], x[0]))
    selected = [sorted_iv[0]]
    last_end = sorted_iv[0][1]

    for start, end in sorted_iv[1:]:
        if start >= last_end:
            selected.append((start, end))
            last_end = end
    return selected

def erase_overlap_intervals(intervals: List[Tuple[int, int]]) -> int:
    return len(intervals) - len(select_max_activities(intervals))

if __name__ == "__main__":
    talks = [(1, 4), (3, 5), (0, 6), (5, 7), (6, 10), (8, 11)]
    picked = select_max_activities(talks)
    assert picked == [(1, 4), (5, 7), (8, 11)]
    assert len(select_max_activities([(1, 5), (4, 6), (5, 9)])) == 2
    assert erase_overlap_intervals([(1, 2), (2, 3), (3, 4), (1, 3)]) == 1
    print("✅ Python 活动选择自测通过:", picked)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 活动选择：按结束时间升序排序，返回最多互不重叠的活动清单
function selectMaxActivities(intervals) {
  if (!intervals.length) return [];
  // 复制一份按结束时间升序排序，避免修改原数组
  const sorted = intervals
    .map(([s, e]) => [s, e])
    .sort((a, b) => (a[1] !== b[1] ? (a[1] < b[1] ? -1 : 1) : a[0] - b[0]));

  const selected = [sorted[0]];
  let lastEnd = sorted[0][1];

  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i];
    // 边界相接（start === lastEnd）不算冲突，直接接上
    if (start >= lastEnd) {
      selected.push([start, end]);
      lastEnd = end;
    }
  }
  return selected;
}

// LC 435 无重叠区间：最少需要移除的区间数 = 总数 - 最多可保留数
function eraseOverlapIntervals(intervals) {
  return intervals.length - selectMaxActivities(intervals).length;
}

// 自测验证
const talks = [[1, 4], [3, 5], [0, 6], [5, 7], [6, 10], [8, 11]];
const picked = selectMaxActivities(talks);
console.assert(picked.length === 3, "应选出 3 场不冲突分享");
console.assert(JSON.stringify(picked) === JSON.stringify([[1, 4], [5, 7], [8, 11]]), "选出清单不匹配");

// 反例校验：按最短时长选 [4, 6] 只得 1 场，按结束时间稳拿 2 场
const trap = [[1, 5], [4, 6], [5, 9]];
console.assert(selectMaxActivities(trap).length === 2, "应避开中间短区间陷阱");
console.assert(eraseOverlapIntervals([[1, 2], [2, 3], [3, 4], [1, 3]]) === 1, "LC 435 样例应移除 1 个");
console.assert(eraseOverlapIntervals([]) === 0, "空输入应返回 0");

console.log("✅ 活动选择与无重叠区间自测全部通过！选中方案:", JSON.stringify(picked));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type Interval = [number, number];

export function selectMaxActivities(intervals: Interval[]): Interval[] {
  if (intervals.length === 0) return [];
  const sorted: Interval[] = intervals
    .map(([s, e]): Interval => [s, e])
    .sort((a, b) => (a[1] !== b[1] ? (a[1] < b[1] ? -1 : 1) : a[0] - b[0]));

  const selected: Interval[] = [sorted[0]];
  let lastEnd = sorted[0][1];

  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i];
    if (start >= lastEnd) {
      selected.push([start, end]);
      lastEnd = end;
    }
  }
  return selected;
}

export function eraseOverlapIntervals(intervals: Interval[]): number {
  return intervals.length - selectMaxActivities(intervals).length;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class ActivitySelection {
    public static List<int[]> selectMaxActivities(int[][] intervals) {
        List<int[]> selected = new ArrayList<>();
        if (intervals == null || intervals.length == 0) return selected;

        int[][] sorted = Arrays.copyOf(intervals, intervals.length);
        // 用 Integer.compare 避免大数相减溢出
        Arrays.sort(sorted, (a, b) -> a[1] != b[1]
                ? Integer.compare(a[1], b[1])
                : Integer.compare(a[0], b[0]));

        selected.add(sorted[0]);
        int lastEnd = sorted[0][1];
        for (int i = 1; i < sorted.length; i++) {
            if (sorted[i][0] >= lastEnd) {
                selected.add(sorted[i]);
                lastEnd = sorted[i][1];
            }
        }
        return selected;
    }

    public static int eraseOverlapIntervals(int[][] intervals) {
        return intervals.length - selectMaxActivities(intervals).size();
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

vector<pair<int, int>> selectMaxActivities(vector<pair<int, int>> intervals) {
    vector<pair<int, int>> selected;
    if (intervals.empty()) return selected;

    sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) {
        return a.second != b.second ? a.second < b.second : a.first < b.first;
    });

    selected.push_back(intervals[0]);
    int lastEnd = intervals[0].second;
    for (size_t i = 1; i < intervals.size(); ++i) {
        if (intervals[i].first >= lastEnd) {
            selected.push_back(intervals[i]);
            lastEnd = intervals[i].second;
        }
    }
    return selected;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

import "sort"

type Interval struct {
	Start int
	End   int
}

func SelectMaxActivities(intervals []Interval) []Interval {
	if len(intervals) == 0 {
		return nil
	}
	sorted := make([]Interval, len(intervals))
	copy(sorted, intervals)
	sort.Slice(sorted, func(i, j int) bool {
		if sorted[i].End != sorted[j].End {
			return sorted[i].End < sorted[j].End
		}
		return sorted[i].Start < sorted[j].Start
	})

	selected := []Interval{sorted[0]}
	lastEnd := sorted[0].End
	for i := 1; i < len(sorted); i++ {
		if sorted[i].Start >= lastEnd {
			selected = append(selected, sorted[i])
			lastEnd = sorted[i].End
		}
	}
	return selected
}
```

</details>


### 2. Weighted Interval Scheduling With DP and Binary Search

When intervals become `[start, end, profit]`, keep the same end-time sort, then compute `dp[i] = max(dp[i - 1], profit[i] + dp[prev])` where [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) locates the latest non-overlapping predecessor `prev` in $O(\log n)$.

#### 💻 Weighted Interval Scheduling (Sort + Binary Search + DP)

<details open>
<summary><b>Python</b></summary>

```python
from bisect import bisect_right
from typing import List, Tuple

def max_weighted_profit(jobs: List[Tuple[int, int, int]]) -> int:
    if not jobs:
        return 0
    # 按结束时间升序排序
    sorted_jobs = sorted(jobs, key=lambda x: x[1])
    ends = [e for _, e, _ in sorted_jobs]
    n = len(sorted_jobs)
    dp = [0] * (n + 1)

    for i in range(1, n + 1):
        start, _, profit = sorted_jobs[i - 1]
        # bisect_right 返回第一个 > start 的位置，正好等于 1-indexed 的最近兼容前驱
        prev = bisect_right(ends, start, 0, i - 1)
        dp[i] = max(dp[i - 1], dp[prev] + profit)
    return dp[n]

if __name__ == "__main__":
    assert max_weighted_profit([(1, 3, 10), (2, 5, 100), (4, 6, 10)]) == 100
    assert max_weighted_profit([(1, 3, 50), (2, 4, 10), (3, 5, 40), (3, 6, 70)]) == 120
    print("✅ Python 加权区间调度 DP 自测通过")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 加权区间调度（LC 1235 思路）：每个活动为 [start, end, profit]，求最大总收益
function maxWeightedProfit(jobs) {
  const n = jobs.length;
  if (n === 0) return 0;

  // 1. 按结束时间升序排序
  const sorted = jobs
    .map(([s, e, p]) => [s, e, p])
    .sort((a, b) => (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));

  // dp[i] 表示只考虑前 i 场活动（1-indexed）时的最大收益
  const dp = new Array(n + 1).fill(0);

  // 二分查找结束时间 <= targetStart 的最大索引 + 1（返回 1-indexed 位置，无则返回 0）
  function findLastCompatible(limit, targetStart) {
    let lo = 0;
    let hi = limit - 1;
    let ans = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid][1] <= targetStart) {
        ans = mid + 1;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return ans;
  }

  for (let i = 1; i <= n; i++) {
    const [start, , profit] = sorted[i - 1];
    const prev = findLastCompatible(i - 1, start);
    // 状态转移：不选第 i 场 vs 选第 i 场并接上最近兼容前驱
    dp[i] = Math.max(dp[i - 1], dp[prev] + profit);
  }
  return dp[n];
}

// 对比演示：盲用无权最早结束贪心在加权样例上会得到错误答案
function naiveGreedyProfit(jobs) {
  const sorted = jobs.slice().sort((a, b) => a[1] - b[1]);
  let lastEnd = -Infinity;
  let total = 0;
  for (const [s, e, p] of sorted) {
    if (s >= lastEnd) {
      total += p;
      lastEnd = e;
    }
  }
  return total;
}

// 自测验证：经典 3 活动反例
const counterExample = [[1, 3, 10], [2, 5, 100], [4, 6, 10]];
const greedyRes = naiveGreedyProfit(counterExample);
const dpRes = maxWeightedProfit(counterExample);
console.assert(greedyRes === 20, "盲用贪心应只得 20");
console.assert(dpRes === 100, "加权 DP 应稳拿 100");

// LC 1235 官方案例校验
const lcJobs = [[1, 3, 50], [2, 4, 10], [3, 5, 40], [3, 6, 70]];
console.assert(maxWeightedProfit(lcJobs) === 120, "LC 1235 应返回 120");
console.log("✅ 加权区间调度 DP 自测通过！反例对比 -> 贪心:", greedyRes, "vs DP:", dpRes);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type WeightedJob = [number, number, number]; // [start, end, profit]

export function maxWeightedProfit(jobs: WeightedJob[]): number {
  const n = jobs.length;
  if (n === 0) return 0;

  const sorted: WeightedJob[] = jobs
    .map(([s, e, p]): WeightedJob => [s, e, p])
    .sort((a, b) => (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));

  const dp = new Array<number>(n + 1).fill(0);

  const findLastCompatible = (limit: number, targetStart: number): number => {
    let lo = 0;
    let hi = limit - 1;
    let ans = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid][1] <= targetStart) {
        ans = mid + 1;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return ans;
  };

  for (let i = 1; i <= n; i++) {
    const [start, , profit] = sorted[i - 1];
    const prev = findLastCompatible(i - 1, start);
    dp[i] = Math.max(dp[i - 1], dp[prev] + profit);
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class WeightedIntervalScheduling {
    public static int maxWeightedProfit(int[][] jobs) {
        int n = jobs.length;
        if (n == 0) return 0;

        int[][] sorted = Arrays.copyOf(jobs, n);
        Arrays.sort(sorted, Comparator.comparingInt(a -> a[1]));
        int[] dp = new int[n + 1];

        for (int i = 1; i <= n; i++) {
            int start = sorted[i - 1][0];
            int profit = sorted[i - 1][2];
            int prev = findLastCompatible(sorted, i - 1, start);
            dp[i] = Math.max(dp[i - 1], dp[prev] + profit);
        }
        return dp[n];
    }

    private static int findLastCompatible(int[][] sorted, int limit, int targetStart) {
        int lo = 0, hi = limit - 1, ans = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (sorted[mid][1] <= targetStart) {
                ans = mid + 1;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <vector>
using namespace std;

int maxWeightedProfit(vector<array<int, 3>> jobs) {
    int n = static_cast<int>(jobs.size());
    if (n == 0) return 0;

    sort(jobs.begin(), jobs.end(), [](const auto& a, const auto& b) {
        return a[1] < b[1];
    });

    vector<int> ends(n);
    for (int i = 0; i < n; ++i) ends[i] = jobs[i][1];

    vector<int> dp(n + 1, 0);
    for (int i = 1; i <= n; ++i) {
        int start = jobs[i - 1][0];
        int profit = jobs[i - 1][2];
        int prev = static_cast<int>(
            upper_bound(ends.begin(), ends.begin() + i - 1, start) - ends.begin()
        );
        dp[i] = max(dp[i - 1], dp[prev] + profit);
    }
    return dp[n];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

import "sort"

type WeightedJob struct {
	Start  int
	End    int
	Profit int
}

func MaxWeightedProfit(jobs []WeightedJob) int {
	n := len(jobs)
	if n == 0 {
		return 0
	}
	sorted := make([]WeightedJob, n)
	copy(sorted, jobs)
	sort.Slice(sorted, func(i, j int) bool {
		return sorted[i].End < sorted[j].End
	})

	dp := make([]int, n+1)
	for i := 1; i <= n; i++ {
		start := sorted[i-1].Start
		profit := sorted[i-1].Profit
		prev := sort.Search(i-1, func(idx int) bool {
			return sorted[idx].End > start
		})
		take := dp[prev] + profit
		if take > dp[i-1] {
			dp[i] = take
		} else {
			dp[i] = dp[i-1]
		}
	}
	return dp[n]
}
```

</details>


Run the second lab to watch the `10 / 100 / 10` counterexample play out live: greedy scores 20 while DP finds the true 100 optimum.

## Classic Variations and What to Learn Next

Three famous interview problems reuse this exact skeleton with minor twists: **Non-overlapping Intervals (LC 435)** equals `n - maxSelected`; **Minimum Number of Arrows to Burst Balloons (LC 452)** treats touching endpoints `[1, 4]` and `[4, 6]` as burst by the *same* arrow (so require strict `start > arrowPos` to shoot another); and **Meeting Rooms II (LC 253)** asks how many parallel rooms are needed, solved via a [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [Difference Array](https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) sweep.

Continue your greedy path with [Merge Intervals](https://algo.codefather.cn/en/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), sharpen your decision test in [DP vs. Greedy](https://algo.codefather.cn/en/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and practice on [Merge Intervals (LC 56)](https://algo.codefather.cn/en/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Partition Labels (LC 763)](https://algo.codefather.cn/en/problems/763-partition-labels?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#435 Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) (Medium)
- [#452 Minimum Number of Arrows to Burst Balloons](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/) (Medium)
- [#646 Maximum Length of Pair Chain](https://leetcode.com/problems/maximum-length-of-pair-chain/) (Medium)
- [#1235 Maximum Profit in Job Scheduling](https://leetcode.com/problems/maximum-profit-in-job-scheduling/) (Hard)

## Frequently Asked Questions

**Q: Why must Activity Selection sort by end time instead of start time?**

Sorting by start time can select an early but overly long interval like [0, 100] that blocks dozens of shorter ones. Sorting by earliest finish time provably leaves the largest remaining timeline via an exchange argument.

**Q: When two activities share the same end time, does their relative start-time order matter?**

For positive-length unweighted intervals, picking either activity sets lastEnd to the exact same value and prevents picking the other, so tie-breaking order does not affect the maximum count.

**Q: How is LeetCode 435 (Non-overlapping Intervals) related to Activity Selection?**

They are direct complements: removing the fewest intervals to eliminate overlaps is identical to finding the maximum number of non-overlapping intervals to keep, then returning n - maxKeep.

**Q: When does interval scheduling stop being greedy and require Dynamic Programming?**

As soon as intervals carry unequal profits or you want maximum total duration instead of maximum count, greedy fails and you must switch to end-time sorting plus Binary Search and 1D DP in O(n log n).

**Q: How do you compute the minimum number of meeting rooms when all meetings must run?**

That is Meeting Rooms II (LC 253). Sort by start time and track each room's finish time in a Min-Heap (reusing the earliest-free room when start >= heapTop), or sweep +1/-1 endpoint events to find peak concurrency.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

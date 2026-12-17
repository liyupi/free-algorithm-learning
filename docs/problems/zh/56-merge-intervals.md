# #56 合并区间 (Merge Intervals)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/merge-intervals/](https://leetcode.cn/problems/merge-intervals/)

合并区间（LC 56）是区间排序加线性合并的核心模板。按左端点升序排好后，单次遍历对比当前起点与末尾终点并取较大右边界更新，耗时 O(n log n)，排序空间 O(log n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | array | `O(n log n)` | `O(log n)` |

## 题目核心要求

给你一组顺序杂乱的闭区间列表，每个区间由起点和终点两个整数表示。要求把所有有交集或者端点刚好接上的区间合并成更大的连续区间，最后返回一组两两互不重叠的区间。

## 乱序区间为什么难合并

想象鱼皮在看「鱼厂」会议室一天的预约清单，大家提交的时间段乱七八糟。刚合并完第 1 条和第 5 条，结果变长之后又把原本没挨着的第 2 条也给连上了。

在乱序状态下两两检查再反复合并，不仅极容易漏掉这种连锁反应，时间复杂度也会直接跌到 $O(n^2)$。

## 万能第一招，按起点排序

只要把所有区间按「左端点从小到大」排好队，整个世界瞬间就清静了。

排完序之后会冒出一个特别舒服的性质，**任何能够合到一起的区间，在排好队的列表里必定紧紧连成连续的一段**，绝对不会隔着一个不重叠的区间遥相呼应。

这样咱们只需要维护一个结果列表 `merged`，从左到右把排好序的区间扫 1 遍。每拿到一个当前区间 `[curStart, curEnd]`，压根不用回头翻旧账，只需拿它和 `merged` 里的最后一个区间 `[prevStart, prevEnd]` 碰一下面就够了。

如果 `curStart <= prevEnd`，说明当前区间的起点落在了上一个区间的地盘里（端点刚好相接也算重叠），咱们直接把它们合并。如果 `curStart > prevEnd`，说明中间空出了一段没人预约的缝隙，而后面所有区间的起点只会更大，上一个区间再也不可能跟后面连上了，放心把当前区间作为新一段放进 `merged` 就行。

## 合并右端点别直接覆盖

代码逻辑清爽得很，可偏偏有一个粗心坑绊倒过无数人。

合并两个重叠区间时，千万不要随手把 `prevEnd` 直接改成 `curEnd`，一定要写成 `Math.max(prevEnd, curEnd)`！

为啥？万一碰上大区间完全包着小区间的情况，比如上一个区间是 `[1, 8]`，紧跟着来了一个 `[2, 5]`，你要是直接拿 `5` 覆盖掉 `8`，好端端的 `[1, 8]` 反而被硬生生截短成了 `[1, 5]`。拿 `max` 守住更远的右边界，不管部分重叠、端点相接还是完全嵌套，全都能一网打尽。

## 手算推演示例

咱们拿会议预约列表 `[[6, 8], [1, 4], [3, 5], [9, 10], [8, 9]]` 来演练一遍。第 1 步先按左端点升序排好队，得到 `[[1, 4], [3, 5], [6, 8], [8, 9], [9, 10]]`。

先把第 1 个区间 `[1, 4]` 放进结果列表 `merged`。接着看 `[3, 5]`，它的起点 `3 <= 4`，和末尾区间重叠，把末尾右端点更新为 `max(4, 5) = 5`，此时 `merged` 变成 `[[1, 5]]`。

继续看 `[6, 8]`，起点 `6 > 5`，中间有空隙不重叠，直接追加进列表，`merged` 变成 `[[1, 5], [6, 8]]`。

再看 `[8, 9]`，起点 `8 <= 8`，首尾紧挨也算连成一片，末尾右端点扩展成 `9`，变成 `[6, 9]`。最后看 `[9, 10]`，起点 `9 <= 9`，继续合并成 `[6, 10]`。全表扫完，返回清爽的两段 `[[1, 5], [6, 10]]`。

**复杂度分析**: `O(n log n)` / `O(log n)` — 先把 n 个区间按起点排序耗时 O(n log n)，后面线性合并只扫 1 遍耗时 O(n)，总时间复杂度由排序主导为 O(n log n)。不算存放最终答案的返回列表，额外空间主要来自排序算法本身的 O(log n) 到 O(n) 栈或临时空间。

## 六大语言参考实现（已编译验证）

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

## 面试追问与常见疑惑 (FAQ)

**Q: 排序时遇到两个区间起点一模一样，还需要专门按终点再排一次序吗？**

完全不用折腾二级排序。只要两个区间起点相同，它们铁定满足 `curStart <= prevEnd` 的重叠条件，不管谁排在前头，合并时都会靠 `Math.max(prevEnd, curEnd)` 留下更远的那个终点，算出来的结果分毫不差。

**Q: 在 Java 里写自定义排序器时，为什么建议写 `Integer.compare(a[0], b[0])`，尽量别写 `a[0] - b[0]`？**

万一题目测试数据里同时出现特别大的正数和接近 `Integer.MIN_VALUE` 的极小负数，直接做减法 `a[0] - b[0]` 会触发 32 位整数溢出，导致正负号反转把排序彻底搅乱。养成顺手写 `Integer.compare` 的好习惯，能把这种隐蔽溢出 bug 扼杀在摇篮里。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

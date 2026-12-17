# #56 合并区间 (Merge Intervals)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/merge-intervals/](https://leetcode.cn/problems/merge-intervals/)

合并区间（LC 56）是区间排序加线性合并的核心模板题。将区间按起点升序排列后，单次遍历比较当前起点与结果末尾终点并取较大右端点更新，即可在 O(n log n) 时间与 O(log n) 排序栈空间内完成全部重叠合并。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | array | `O(n log n)` | `O(log n)` |

## 题目核心要求

给定一组无序的闭区间列表，每个区间由起点和终点两个整数组成。我们需要把所有存在交集或端点相接的重叠区间合并成一个更大的连续区间，最终返回一组两两互不重叠的区间集合。

如果输入的区间顺序是杂乱无章的，两个在列表里隔得很远的区间也可能发生重叠，甚至合并完以后还会把原本不挨着的第三段区间连成一片。要是在无序状态下两两检查并反复合并，不仅代码容易漏掉连锁合并，时间复杂度也会退化到 O(n²)。

理顺所有区间问题的第一招几乎永远是「按左端点从小到大排序」。把所有区间按起点排好队之后，一个极其美妙的性质就出现了：任何能够合并在一起的区间，在排序后的列表里必然紧紧连成连续的一段，绝不会隔着一个不重叠的区间遥相呼应。换句话说，我们只需要维护一个结果列表 `merged`，在从左到右单次遍历每个区间时，只需拿当前区间去和 `merged` 里的最后一个区间比较就足够了。

具体比较规则非常干净：设 `merged` 最后一个区间为 `[prevStart, prevEnd]`，当前区间为 `[curStart, curEnd]`。如果 `curStart <= prevEnd`，说明当前区间的起点落在了上一个区间的覆盖范围之内（包括端点刚好相接的情况），两者一定重叠，我们直接合并它们；如果 `curStart > prevEnd`，说明两者中间存在空隙，由于后面所有区间的起点只会更大，上一个区间再也不可能和后面的区间重叠了，于是我们安心把当前区间作为新一段追加进 `merged`。

合并重叠区间时有一个非常经典的粗心错误需要提防：千万不要顺手把 `prevEnd` 直接改写成 `curEnd`，而必须写成 `Math.max(prevEnd, curEnd)`！因为完全有可能出现嵌套包含的情况，比如上一个区间是 `[1, 8]`，当前区间是 `[2, 5]`，如果直接覆盖右端点，区间反而会被错误地截短成 `[1, 5]`。用 `max` 保留更远的右边界，就能轻松覆盖一切部分重叠、端点相接和完全嵌套的情况。

## 手算推演示例

我们拿区间列表 `[[6, 8], [1, 4], [3, 5], [9, 10], [8, 9]]` 来演练。先按左端点排序，得到 `[[1, 4], [3, 5], [6, 8], [8, 9], [9, 10]]`。

我们先把第一个区间 `[1, 4]` 放进结果列表 `merged`。接着看 `[3, 5]`，它的起点 `3 <= 4`，与末尾区间重叠，于是把末尾右端点更新为 `max(4, 5) = 5`，此时 `merged` 为 `[[1, 5]]`。

接着看 `[6, 8]`，起点 `6 > 5`，没有重叠，我们把它作为新区间追加进去，`merged` 变为 `[[1, 5], [6, 8]]`。然后看 `[8, 9]`，起点 `8 <= 8`，端点相接也算重叠，合并后末尾扩展为 `[6, 9]`。最后看 `[9, 10]`，起点 `9 <= 9`，再次合并得到 `[6, 10]`。遍历完毕，返回 `[[1, 5], [6, 10]]`。

**复杂度分析**: `O(n log n)` / `O(log n)` — 对 n 个区间按左端点排序需要 O(n log n) 时间，随后的线性合并过程只需遍历一次耗时 O(n)，因此总时间复杂度由排序主导为 O(n log n)。如果不算保存最终结果的输出数组，额外空间主要来自排序使用的 O(log n) 到 O(n) 空间。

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

**Q: 排序时如果两个区间的起点相同，还需要按终点做二级排序吗？**

不需要。只要两个区间起点相同，它们就必然满足重叠条件 `curStart <= prevEnd`，无论谁排在前面，合并时都会通过 `Math.max(prevEnd, curEnd)` 取到较大的那个终点，最终结果完全一致。

**Q: 在 Java 中为什么推荐用 `Integer.compare(a[0], b[0])` 而不是 `a[0] - b[0]`？**

当区间端点允许出现极大正数和极小负数（比如 `Integer.MIN_VALUE` 和正数）时，`a[0] - b[0]` 会发生 32 位整型溢出，导致比较符号反转并破坏排序结果。养成使用 `Integer.compare` 的习惯能彻底杜绝比较器溢出 bug。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

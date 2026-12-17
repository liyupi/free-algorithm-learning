# 合并区间 (Merge Intervals)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

合并区间（Merge Intervals），按左端点排序后一次线性扫描合并重叠区间，大厂一面热身最高频题之一。它的典型时间复杂度为 O(n log n)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n log n)` | `O(n)` | `O(n log n)` |

## 整理会议室预约

鱼皮负责整理公司会议室的占用记录，系统导出了一堆乱序的预约时间段，比如 `[1, 3]`、`[8, 10]`、`[2, 6]`、`[15, 18]`。

因为不同小组各自提交了申请，很多时间段其实是重叠的。为了让大家一眼看明白会议室究竟在哪些连续时段里有人用，鱼皮需要把所有互相挨着或重叠的时间段合并成干干净净的大区间。

这就是大厂一面热身最高频的经典题「合并区间」。

## 为什么不能两两硬比

如果你不先整理顺序，直接拿起第 1 个区间跟后面每一个区间去比对，刚合并出来一个新区间，结果发现新拉长的右端点又撞上了前面刚跳过的老区间，还得回头重新比一遍。

这么来回折腾，代码又臭又长不说，最坏时间复杂度直接掉到 `O(n²)`，数据一多马上卡顿。

## 先排好队再一路合并

解决合并区间的钥匙特别朴素，**先按每个区间的左端点（开始时间）从小到大排好序**。

排完序以后，世界瞬间清静了，所有能连成一片的重叠区间，在数组里必然是紧挨着站在一起的！

接下来只需要准备一个结果数组 `merged`，把排在第一位的区间放进去，然后从头到尾线性遍历剩下的每一个区间。每拿到一个新区间 `cur`，只跟 `merged` 里的最后一个区间 `last` 做一次比较。

如果 `cur[0] <= last[1]`，说明新区间的开头落在了上一个区间里面（或者刚好贴在边上），两段肯定重叠了！我们直接把 `last[1]` 更新成 `Math.max(last[1], cur[1])`，相当于把旧区间往右拉长。

如果 `cur[0] > last[1]`，说明中间彻底断开了，两者井水不犯河水。把 `cur` 原封不动推进 `merged`，让它成为最新的一块独立区间即可。

## 合并四段预约

拿刚才导出的预约记录 `[[1, 3], [8, 10], [2, 6], [15, 18]]` 亲自合并一遍。

先把所有区间按左端点从小到大排好序，变成 `[[1, 3], [2, 6], [8, 10], [15, 18]]`。

1. 把第 1 个区间 `[1, 3]` 放进结果，此时 `merged = [[1, 3]]`。
2. 遍历到 `[2, 6]`，对比 `2 <= 3`，重叠了！把末尾右端点更新为 `max(3, 6) = 6`，`merged` 变成 `[[1, 6]]`。
3. 遍历到 `[8, 10]`，对比 `8 > 6`，没有重叠，直接追加进去，`merged = [[1, 6], [8, 10]]`。
4. 遍历到 `[15, 18]`，对比 `15 > 10`，没有重叠，直接追加进去，最终输出 `[[1, 6], [8, 10], [15, 18]]`。

排序需要 `O(n log n)`，后面合并只遍历一遍 `O(n)`，整体时间复杂度稳稳落在 `O(n log n)`。

## 实际里用在哪

面试里遇到 LC 56（合并区间）、LC 57（插入区间）、计算会议室总占用时长、或者汇总员工的空闲时间段，全都是这套「按左端点排序 + 单次遍历」的标配模板。

实际开发里，监控系统把零散的告警窗口聚合成完整故障时段、数据库和文件系统把相邻的空闲磁盘块合并成连续大块，背后用的也是完全相同的逻辑。

## 写代码容易踩的坑

头号翻车点是合并时忘了取 `Math.max`！很多新手看到 `cur[0] <= last[1]` 就顺手写成 `last[1] = cur[1]`。可万一遇到大区间把小区间整个吞进去的情况，比如 `[1, 10]` 后面跟着 `[2, 5]`，直接覆盖就会把右端点从 `10` 硬生生砍短成 `5`，彻底算错！

第二个坑是直接修改了调用方传进来的原始区间数组。如果先把 `[intervals[0][0], intervals[0][1]]` 拷贝一份放进 `merged`，就能保证不意外污染原始输入数据。

第三个坑是漏判空输入。传入空数组 `[]` 时，如果代码一上来就无脑读取 `intervals[0]`，程序会直接报错崩溃，养成习惯在函数第一行先把空数组拦截返回。

## 多语言参考实现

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

## 配套 LeetCode 真题

- [#56 合并区间](https://leetcode.cn/problems/merge-intervals/) (Medium)
- [#57 插入区间](https://leetcode.cn/problems/insert-interval/) (Medium)

## 常见问题 (FAQ)

**Q: 合并区间 的时间和空间复杂度分别是多少？**

合并区间 的核心时间复杂度为 O(n log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 合并区间？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 合并区间？**

按左端点排序后一次线性扫描合并重叠区间，大厂一面热身最高频题之一。在贪心算法相关的刷题或工程研发中，当你遇到与 合并区间、Merge Intervals、mergeIntervals 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，合并区间 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 合并区间 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 合并区间 在真实后端或前端软件工程中有哪些应用？**

作为贪心算法中的基础构建模块，合并区间 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 合并区间 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「贪心算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 合并区间 (Merge Intervals)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

合并区间是把一组无序且可能互相重叠的时间或数值区间，整理成互不重叠且按序排列的连续区间的经典贪心算法。它的做法清晰利落，先把所有区间按「左端点」从小到大排好队，再从左往右单趟扫描，只要新区间起点没超过当前结果末尾的终点，就把两段粘在一起并把右端点取较大值，整体时间复杂度为 O(n log n)。

数据库索引范围扫描合并、播放器已缓存进度条拼接、监控告警静默窗口聚合以及团队日历忙闲整理，背后都在天天跑这套扫描合并逻辑。

零基础同学第一时间要牢记「按左端点排好序，只盯结果集末尾那一段」这条主线，并且千万别忘了更新右端点时要用 max 兜底，避免大区间吞掉小区间时把原本更远的右边界给截短了。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n log n)` | `O(n)` | `O(n log n)` |

![合并区间 Whiteboard Diagram](../../../../assets/whiteboard/mergeIntervals-zh.jpg)

## 把一团乱麻的忙时日程理顺

周五下午鱼皮想约团队核心成员开个产品评审会，大家把各自开会或录课的忙碌时间段甩进了群里，东一条西一条乱糟糟的，比如 `[8, 10]`、`[1, 3]`、`[2, 6]`、`[1, 4]` 和 `[15, 18]`。

光盯着这堆零散数字，你很难一眼看出全组到底哪几段时间真正被占满了、哪几段有空档。要是拿暴力办法两两区间对比合并，合并完可能又和别的区间撞上，还得反复重新比对，最坏跑成 $O(n^2)$ 乱成一锅粥。

换个极其顺手的思路。只要把所有忙碌纸条按「开始时刻」从早到晚排成一排贴在墙上，再拿一根手指从左往右划过去，凡是和当前纸条首尾搭界的，顺手用胶带粘成一条更长的纸条；一旦碰上明显隔出空白的新纸条，说明前面那一大段彻底定型，直接新起一段继续粘。

这套「**按左端点排序加单趟贪心合并**」的套路，就是大厂一面热身最高频的经典算法，也就是**合并区间（Merge Intervals）**。

## 为什么按左端点排好就绝不漏并

很多同学写完合并区间后都会和 [活动选择](https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 搞混，老忘掉到底该按左端点排还是按右端点排。咱们把底层不变量讲透，你就一辈子忘不掉。

![嵌套区间合并时直接覆写右界与取 Math.max 对比](../../../../assets/whiteboard/mergeIntervals-nested-max-zh.jpg)

当所有区间按左端点升序排好队之后，对于结果数组末尾正在维护的当前段 `[curStart, curEnd]`，接下来考察的区间 `[nextStart, nextEnd]` 必然满足 `nextStart >= curStart`。

于是只剩下两种清清楚楚的局面。

第一种局面是 `nextStart <= curEnd`，说明新区间和当前段有重叠或者刚好首尾相接，必须把它们合成一段。此时新左端点稳稳保持 `curStart`，但新右端点千万不能直接赋值成 `nextEnd`，一定要写成 **`curEnd = Math.max(curEnd, nextEnd)`**！

为什么必须套一层 `max`？看一个极易踩坑的嵌套反例，比如当前段是 `[1, 10]`，紧接着来了个被它完全包在肚子里的 `[2, 4]`。如果你粗心写成 `curEnd = nextEnd`，右边界瞬间从 `10` 缩水成 `4`，把 `[4, 10]` 这一大截直接削没了。

第二种局面是 `nextStart > curEnd`，说明新区间起点已经在当前段右边留出了空档。因为后面排着的所有区间左端点只会大于等于 `nextStart`，也就绝对不可能再跑回左侧去和 `curEnd` 发生重叠。所以当前段已经彻底封板，放心把新区间推进结果数组当作新的末尾段即可。

**左端点有序保证了「一旦断开，后面绝无可能回头补连」，这就是单趟线性扫完就能交卷的根本原因。**

## 一步步手算五条区间的合并轨迹

我们把开头那 5 条乱序日程 `[[8, 10], [1, 3], [2, 6], [1, 4], [15, 18]]` 按左端点升序排好，得到 `[[1, 3], [1, 4], [2, 6], [8, 10], [15, 18]]`，亲自追踪每一步的状态变化。

| 步骤 | 当前考察区间 | 结果末尾段 | 判断 `nextStart <= curEnd` | 执行动作 | 结果集状态 |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `[1, 3]` | 空 | 首条直接入列 | 放入结果集 | `[[1, 3]]` |
| 第 2 步 | `[1, 4]` | `[1, 3]` | `1 <= 3` 重叠 | 更新右端 `max(3, 4) = 4` | `[[1, 4]]` |
| 第 3 步 | `[2, 6]` | `[1, 4]` | `2 <= 4` 重叠 | 更新右端 `max(4, 6) = 6` | `[[1, 6]]` |
| 第 4 步 | `[8, 10]` | `[1, 6]` | `8 > 6` 断开 | 新增独立区间 `[8, 10]` | `[[1, 6], [8, 10]]` |
| 第 5 步 | `[15, 18]` | `[8, 10]` | `15 > 10` 断开 | 新增独立区间 `[15, 18]` | `[[1, 6], [8, 10], [15, 18]]` |

合并完只剩下 3 段干干净净的忙时区间 `[1, 6]`、`[8, 10]`、`[15, 18]`，反过来你顺眼就能看出 `[6, 8]` 和 `[10, 15]` 都是全员可用的会议空档。

把区间处理家族里几项常见操作的复杂度汇总在一张表里，日常开发选型能一眼看清。

| 操作场景 | 核心实现思路 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| 暴力两两合并 | 反复扫描重合并或建图找连通块 | $O(n^2)$ | $O(n)$ 或 $O(n^2)$ |
| 乱序合并区间（LC 56） | 按左端点排序加单趟线性合并 | $O(n \log n)$ | $O(n)$（排序栈 $O(\log n)$） |
| 往有序区间插入新段（LC 57） | 三段式线性扫描（左无交、中间并、右无交） | $O(n)$ | $O(n)$ |
| 求两组有序区间交集（LC 986） | 双指针同步推进，每次取 `[max(s), min(e)]` | $O(m + n)$ | $O(1)$（不含输出） |

## 真实工程里合并区间都在干什么

合并区间是那种面试常考、工作里也真能直接写进核心代码的实用算法。

第一个常见场景是**视频播放器缓存条与断点续传分片合并**。你在 [编程导航](https://www.codefather.cn) 看高清教学视频时，拖拽进度条会触发浏览器发出一堆不连续的 HTTP Range 分片请求，拿到 `[0, 12s]`、`[10, 25s]`、`[60, 80s]` 等已缓存片段。播放器底层正是靠合并区间实时算出灰色已缓冲区间，决定下一次该从哪一秒续传，绝不重复浪费带宽。

第二个高频场景是**数据库查询优化器的索引范围合并**。当业务代码拼接出类似 `WHERE id BETWEEN 10 AND 50 OR id BETWEEN 30 AND 90` 的复杂条件时，MySQL 和 PostgreSQL 优化器会在生成执行计划前把重叠条件合并成单一连续范围 `[10, 90]`，把两次随机回表扫描压成一次顺序区间扫描。

第三个落地场景是**可观测性告警聚合与 SLA 可用率统计**。大型微服务的同一底层故障往往会同时引发几台机器上报时间交错的异常窗口，运维平台统计月度总故障时长前，必须先把重叠告警段合并成一个真实故障区间，否则重复叠加会把可用率算得惨不忍睹。

第四个典型场景是**协作日历忙闲计算与机房维护窗口排重**。多人约会功能把全员的已预约日程丢进合并区间跑一趟，合并出全局忙时块之后，相邻两段忙时之间的缝隙就是所有人共同的空闲会议档期。

## 合并区间、活动选择和差分数组怎么分清

刷题和工程里碰见「区间」两个字，大家最容易在三把工具之间拿不定主意。

第一组要分清的是**合并区间 vs 活动选择**。合并区间要把所有重叠段融合成并集，不丢掉任何一段覆盖范围，所以**按左端点排序**；而 [活动选择](https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 是要在冲突中舍弃一部分、保住最多互不冲突的场次，所以必须**按右端点排序**。

第二组要分清的是**合并区间 vs 差分数组**。如果你只关心「整体覆盖了哪些连续区间」，用合并区间最直接；可如果题目问的是「每个时间点同时重叠了几个区间」或者「给几十万条航班区间批量加减乘客数」，就需要切换成 [差分数组](https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或扫描线事件计数，想深入了解前缀与差分的配合可以顺手看看 [前缀和 vs 差分数组深度对比](https://algo.codefather.cn/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手写出合并区间与插入交集进阶版

下面通过两份循序渐进的代码工坊把区间操作彻底练透。第一份写出标准合并区间核心代码，第二份升级成不重新排序的 $O(n)$ 插入区间加上 $O(m + n)$ 双指针区间交集工具。

### 1、先写标准合并区间（LC 56）

实现时注意先对原数组做浅拷贝再排序，避免静默篡改调用方数据；比较右边界时稳稳套上 `Math.max`，顺手把空数组、单区间、完全嵌套和端点相接四类边界全都盖住。

#### 💻 标准合并区间（LC 56 · O(n log n)）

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


### 2、再升级成线性插入与双指针交集（LC 57 与 LC 986）

在真实日历系统里，已有日程本来就是有序且互不重叠的，如果每次新加一条预约都要全量重新排一遍 $O(n \log n)$ 实在太亏。

![有序区间三段式线性扫描 O(n) 插入并合并新区间 (4, 8)](../../../../assets/whiteboard/mergeIntervals-three-phase-insert-zh.jpg)

我们可以采用优雅的**三段式线性扫描**做到严格 $O(n)$，先把完全落在左侧不重叠的区间直接收进来，再把所有和 `newInterval` 有交集的区间滚雪球般融成一个大区间，收尾把右侧剩余无交集的区间原样接在后面。与此同时，求两个人日程的共同冲突时段（区间交集），只要用 [双指针技巧](https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 每次计算 `lo = max(a[0], b[0])` 与 `hi = min(a[1], b[1])`，如果 `lo <= hi` 就记录交集，然后谁结束得早谁的指针往前挪一格即可。

#### 💻 工程进阶 O(n) 插入区间与 O(m+n) 区间交集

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


点开运行就能看到插入区间和日程冲突检测两项生产级能力一次性通过所有边界校验。

## 常见衍生变种与下一步学习路线

把合并、插入、交集这三板斧练熟之后，面试场上的其他区间变种就全是熟面孔了。

第一种变种是**删除被覆盖区间（LC 1288）**。这里藏着一个非常巧妙的二级排序技巧，左端点按升序排，**左端点相同时按右端点降序排**。这样一来，面对 `[1, 4]` 和 `[1, 6]` 时，更宽大的 `[1, 6]` 会稳稳排在前面，扫到后面 `[1, 4]` 发现它的右端点没有超过历史最大 `maxRight`，一眼就能断定它被完全覆盖了。

第二种变种是**划分字母区间（LC 763）**。题目看起来是字符串题，要求把字符串切成尽可能多的片段且同一字母只出现在一个片段里。其实只要先扫一遍记录每个字母的最远出现下标，每个字母就变成了一段区间 `[firstPos, lastPos]`，把所有重叠区间合并成独立块，题目瞬间秒解。

第三种变种是**动态在线区间维护（LC 715 Range Module）**。当业务既要高频动态插入、删除区间，又要实时查询某一段是否被完全覆盖时，单次线性扫描就会吃力，工程上通常会升级成按左端点维护的平衡二叉搜索树（如 Java `TreeMap` / C++ `std::map`）或者动态开点 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

建议你顺着下面这条路线继续巩固。

第一步趁热回看 [活动选择与区间调度](https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把左右端点两种排序心法牢牢焊死在脑子里。第二步继续攻克下一节经典贪心 [跳跃游戏](https://algo.codefather.cn/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会把「多段覆盖」演化成「动态推进最远可达边界」的线性扫描快感。第三步直接动手刷站内这两道高频真题，先用 [合并区间](https://algo.codefather.cn/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 检验手写速度，再用 [划分字母区间](https://algo.codefather.cn/problems/763-partition-labels?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把区间思维迁移到字符串问题上。

## 配套 LeetCode 真题

- [#56 合并区间](https://leetcode.cn/problems/merge-intervals/) (Medium)
- [#57 插入区间](https://leetcode.cn/problems/insert-interval/) (Medium)
- [#986 区间列表的交集](https://leetcode.cn/problems/interval-list-intersections/) (Medium)
- [#1288 删除被覆盖区间](https://leetcode.cn/problems/remove-covered-intervals/) (Medium)
- [#763 划分字母区间](https://leetcode.cn/problems/partition-labels/) (Medium)

## 常见问题 (FAQ)

**Q: 合并区间时，[1, 4] 和 [4, 5] 端点刚好相等算重叠吗？**

在 LeetCode 56 等标准闭区间定义里算重叠，[1, 4] 和 [4, 5] 应该合并成 [1, 5]，所以判断条件写成 nextStart <= curEnd。如果业务明确约定是左闭右开且需要保留相邻分段（如区分两个紧挨着的独立班次），再根据需求把等号改成严格小于即可。

**Q: 合并区间为什么按左端点排序，跟活动选择按右端点排序有什么区别？**

因为目标完全不同。合并区间要把所有区间取并集、一个都不能扔，按左端点排好序后只要发现间隙就能断言前面彻底封板，绝不会漏并；活动选择则要从冲突里挑出数量最多的子集，必须按右端点排序优先释放时间轴。

**Q: 合并区间能不能在排序后做到 O(1) 额外空间（不新开结果数组）？**

如果允许原地修改输入数组，可以维护一个写指针 writeIdx 指向当前合并好的末尾位置，每次把合并结果原地写回 intervals[writeIdx]，扫描完截取前 writeIdx + 1 项即可，额外辅助空间压缩到 O(1)（不算排序递归栈 O(log n)）。

**Q: 如果新区间源源不断地实时到达，还能每次都跑 O(n log n) 合并吗？**

实时高频插入场景下反复全量排序太慢。工程上通常会改用有序平衡树（如 Java TreeMap 或 C++ std::map，按左端点做键、右端点做值），利用 floorEntry 和 ceilingEntry 定位相邻区间，每次动态插入合并只需均摊 O(log n)。

**Q: 区间包含（比如 [1, 10] 包住 [2, 4]）为什么特别容易写出 Bug？**

因为很多新手下意识觉得排在后面的区间右端点一定更大，于是写成 cur[1] = next[1]。但排序只保证了左端点递增，完全不约束右端点大小，因此合并右边界时必须始终取 Math.max(cur[1], next[1])。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 活动选择与区间调度 (Activity Selection)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

活动选择与区间调度是贪心算法里最具代表性的入门模型，目标是在一组可能互相重叠的时间区间里，挑出数量最多的两两不冲突活动。它的核心策略很干脆，先把所有区间按「结束时间」从小到大排序，再从左到右依次收下能接在当前空档后面的活动，整体时间复杂度为 O(n log n)，排序后单趟扫描仅需 O(n)。

云原生单机任务排程、共享会议室预约、广告贴片档期排班以及操作系统的最早截止时间优先调度（EDF），底层全都活跃着这套贪心模型。

刚开始学贪心算法的同学，第一时间要记牢「尽早结束就能把未来留得最宽裕」这句核心直觉。只要想通为什么按结束时间排能稳赢按开始时间或按时长排序，你就跨过了贪心证明的第一道坎，也立刻能分清无权区间调度什么时候该贪心、加上收益权重后又为什么必须切换动态规划。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n log n)` | `O(1)` | `O(n log n)` |

![活动选择与区间调度 Whiteboard Diagram](../../../../assets/whiteboard/activitySelection-zh.jpg)

## 只有一间会议室怎么多排几场分享

周末鱼皮去参加一场开发者大会，手头只有一间主会场，大屏幕上却列着好几场时间互相打架的精彩分享，比如 `[1, 4]`、`[3, 5]`、`[0, 6]`、`[5, 7]`、`[6, 10]` 和 `[8, 11]`。同一时刻台子上只能站一位讲师，请问这一天下来，最多能完整安排几场不撞车的分享？

刚碰到这类问题，很多同学的直觉会冒出好几种排序挑法，咱们挨个拿真实反例试一试，看看哪些办法会当场翻车。

第一种常见念头是**按开始时间最早来挑**，谁来得早谁先上台。听着挺公平，可一旦碰上一个从早上 0 点一路讲到晚上 10 点的超长分享 `[0, 10]`，它上台就把一整天全霸占了，后面排着的 `[1, 2]`、`[3, 4]`、`[5, 6]` 三场精华短分享全泡汤，选了 1 场直接错失 3 场。

第二种常见念头是**按持续时间最短来挑**，挑短平快的总不吃亏吧？照样会掉坑。假如手头有三场分享，分别是 `[1, 5]`（4 小时）、`[4, 6]`（2 小时）和 `[5, 9]`（4 小时）。最短的 `[4, 6]` 偏偏像一颗钉子横跨在两场中间，你只要选了它，前后两场都撞车，只能孤零零拿 1 场；放弃它反而能把 `[1, 5]` 和 `[5, 9]` 两场全收进囊中。

第三种甚至有人想**数每场活动的冲突次数，优先选冲突最少的**，可惜在更复杂的交错区间里同样能构造出反例翻车。

兜了一圈之后，真正稳赢的规则反倒极其朴素，就是**把所有活动按「结束时间」从早到晚排好队，每次都挑结束最早且不与上一场冲突的活动**。

## 为什么最早结束一定最优

很多同学背过「按右端点排序」的结论，但面试官只要顺嘴追问一句「你怎么证明这样挑不会漏掉全局最优解」，脑子里立刻一片空白。其实不用搬出晦涩的数学公式，用贪心证明最常用的**交换论证（Exchange Argument）**画个画面就能秒懂。

![交换论证用结束更早的 A1 无损替换最优解中的 B1](../../../../assets/whiteboard/activitySelection-exchange-proof-zh.jpg)

假设把活动按结束时间从小到大排成 $A_1, A_2, \dots, A_n$，其中 $A_1$ 是全场结束得最早的那一场。现在假定存在某个神奇的全局最优方案 $O$，能挑出全场最多的 $k$ 场活动，把它们按时间顺序列出来叫 $B_1, B_2, \dots, B_k$。

如果 $O$ 的第一场本来就选了 $A_1$，那咱们和最优解已经打平。如果 $O$ 的第一场选成了另一场 $B_1$，因为 $A_1$ 是全场结束最早的，肯定满足 $\text{end}(A_1) \le \text{end}(B_1)$。

这时候咱们大胆把最优方案里的 $B_1$ 踢出来，换成 $A_1$，组成新方案 $A_1, B_2, \dots, B_k$。新方案会不会和 $B_2$ 撞车？绝对不会！因为原来 $B_1$ 结束时 $B_2$ 还没开始，现在换上结束更早的 $A_1$，中间留给 $B_2$ 以及后续所有活动的空档只会更宽松，绝不会变窄。

替换完之后，新方案依然合法，而且总数量还是 $k$ 场。接着对剩下的兼容活动反复套用同一套替换动作，就能一步步把任何最优方案无损替换成咱们按「最早结束时间」挑出来的方案。

**每一步都在不损害未来选择空间的前提下腾出最大剩余时间轴，这就是最早结束时间贪心稳拿全局最优的底层底气。**

## 一步步手算会议室排班

我们拿开头那 6 场分享走一遍完整推演。先把区间按结束时间升序整理好，得到 `[1, 4]`、`[3, 5]`、`[0, 6]`、`[5, 7]`、`[6, 10]`、`[8, 11]`。我们只维护一个变量 `lastEnd` 记录上一场入选活动的结束时刻，规定「头尾刚好相接」（例如 `[1, 4]` 接 `[4, 7]`，满足 `start >= lastEnd`）不算冲突。

| 步骤 | 当前考察活动 | 当前 `lastEnd` | 判断 `start >= lastEnd` | 执行动作 | 已选清单 |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `[1, 4]` | $-\infty$ | 满足（首场必选） | 入选，更新 `lastEnd = 4` | `[[1, 4]]` |
| 第 2 步 | `[3, 5]` | `4` | `3 < 4` 冲突 | 跳过淘汰 | `[[1, 4]]` |
| 第 3 步 | `[0, 6]` | `4` | `0 < 4` 冲突 | 跳过淘汰 | `[[1, 4]]` |
| 第 4 步 | `[5, 7]` | `4` | `5 >= 4` 兼容 | 入选，更新 `lastEnd = 7` | `[[1, 4], [5, 7]]` |
| 第 5 步 | `[6, 10]` | `7` | `6 < 7` 冲突 | 跳过淘汰 | `[[1, 4], [5, 7]]` |
| 第 6 步 | `[8, 11]` | `7` | `8 >= 7` 兼容 | 入选，更新 `lastEnd = 11` | `[[1, 4], [5, 7], [8, 11]]` |

整趟扫描下来只过了一遍数组，顺顺当当挑出了 3 场互不冲突的分享。如果把排序耗时算进来，整个算法的总时间复杂度是 $O(n \log n)$，排序后单趟遍历只要 $O(n)$，空间复杂度除了排序栈之外只有 $O(1)$。

我们可以把不同区间调度场景下的解法和复杂度放在一起对比，心里立马有数。

| 问题形态 | 核心解法 | 时间复杂度 | 空间复杂度 | 适用边界 |
| --- | --- | --- | --- | --- |
| 暴力枚举所有子集 | 回溯检查合法性 | $O(2^n \cdot n)$ | $O(n)$ | 仅能应付极小规模验证 |
| 无权活动选择 | 按结束时间排序加贪心扫描 | $O(n \log n)$ | $O(1)$ 或 $O(\log n)$ | 所有活动权重相等，追求数量最多 |
| 无权区间 DP | 排序后逐个往前找兼容状态 | $O(n^2)$ | $O(n)$ | 正确但比贪心慢一个量级 |
| 加权区间调度 | 按结束时间排序加二分与 DP | $O(n \log n)$ | $O(n)$ | 活动收益不同，贪心失效必须上 DP |

## 企业级工程里区间调度都在干什么

别以为活动选择只是刷题网站里的抽象线段游戏，真实后端系统和操作系统调度器里到处都在用它管资源。

第一个高频场景是**企业协作与内容平台的单槽位排班**。比如像 [编程导航](https://www.codefather.cn) 安排直播间排期，或者公司 OA 系统审批同一间大报告厅的借用申请，当十几场技术分享撞档时，系统按结束时间贪心筛选，就能在有限档期里帮运营人员最大化场地利用率。

第二个落地场景是**云原生定时作业与单机执行器排程**。在 CI/CD 流水线或单卡 GPU 训练队列里，如果一批独占式作业各有预设的起止窗口且优先级相同，调度器优先挑出最快完工释放显卡的作业，就能在单位时间内完成最多任务，避免一个冗长任务把整台机器锁死大半天。

第三个常见场景是**广告贴片位与活动弹窗档期编排**。同一黄金广告位或首页横幅在同一时刻只能曝光一条无权重的公益或运营活动素材，通过最早结束优先策略可以排入最多轮换素材；而一旦不同广告主报价差异巨大，系统就会顺势升级成后面代码工坊里的「加权区间调度 DP」来最大化总营收。

第四个底层场景是**实时操作系统的 EDF（Earliest Deadline First）调度与无线信道时隙分配**。工业嵌入式设备在处理一批硬实时控制任务时，优先把 CPU 交给截止期限最早的任务，在数学上被证明是单核处理器上能满足最多截止期限的最优动态调度策略。

## 加上权重后贪心为什么突然失效

学贪心算法最值钱的一课，不仅在于知道它什么时候灵，更在于一眼看出它什么时候会**彻底翻车**。

![加权区间调度 3 区间反例展示最早结束贪心失手与动态规划胜出](../../../../assets/whiteboard/activitySelection-weighted-counterexample-zh.jpg)

假设现在每场活动不再只是算「1 场」，而是贴上了不同的出场费，这就是经典的**加权区间调度（Weighted Interval Scheduling）**。来看一组只有 3 条区间的极简反例，活动 A 是 `[1, 3]` 赚 10 元，活动 B 是 `[2, 5]` 赚 100 元，活动 C 是 `[4, 6]` 赚 10 元。

如果你还死守「按结束时间最早」的贪心老套路，程序会先毫不犹豫收下最早结束的活动 A（赚 10 元），接着因为冲突踢掉巨额收益的活动 B，收官时再选活动 C（赚 10 元），忙活一天总共只赚了 20 元。反观只选中间那场活动 B，一口气就能稳拿 100 元！

问题出在哪儿？因为不同活动的价值不再等价，早早结束腾出来的空档，未必能补回你放弃那场高价活动亏掉的利润。这时候「贪心选择性质」被打破，必须老老实实请出 [动态规划](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 权衡「选当前活动」和「不选当前活动」两条分支。想系统掌握怎么用 3 元素反例快速区分贪心和 DP，推荐顺手读一遍 [动态规划 vs 贪心深度对比](https://algo.codefather.cn/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

另外还有一个新手常混的概念是 [合并区间](https://algo.codefather.cn/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。记住一句口诀绝不搞错，**求最多不重叠活动要「按右端点排」，把重叠段粘成整条要「按左端点排」**。

## 动手写出标准贪心与加权 DP 对比

为了让你把无权贪心和加权 DP 的分水岭摸得一清二楚，下面我们用两段递进的代码工坊亲手实现一遍。第一段写最干净的活动选择与 LC 435 无重叠区间核心代码，第二段直接升级成带收益权重的区间调度 DP，并用刚才那组 100 元反例当场跑出对比结果。

### 1、先写按结束时间排序的标准活动选择

写排序比较器时有个细节别马虎，先按结束时间 `a[1] - b[1]` 升序排，如果两场活动恰好同一时刻结束，按开始时间升序或降序都不影响最大数量。下面代码同时给出「返回选中的具体活动清单」和「计算最少移除几个区间才能消除全部重叠（LC 435）」两个常用接口，点击 JavaScript 标签页的「运行代码」即可看到校验结果。

#### 💻 标准活动选择与无重叠区间（O(n log n)）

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


### 2、再写加权区间调度看清贪心与 DP 的边界

当每个区间变成 `[start, end, profit]` 时，咱们依然先按结束时间升序排好队，但决策变成了经典的 DP 转移。面对第 `i` 场活动，要么放弃它沿用前 `i - 1` 场的最优收益 `dp[i - 1]`，要么收下它，再配合 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 在左侧迅速定位结束时间 `<= start` 的最近一场兼容活动 `prev`，拼出 `dp[prev] + profit`，两者取较大值。

#### 💻 加权区间调度（按结束时间排序 + 二分 + DP）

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


你可以直接点击「运行代码」，亲眼看到面对 `[1, 3, 10]`、`[2, 5, 100]`、`[4, 6, 10]` 这组经典反例时，普通无权贪心只拿到 20，而加权 DP 精准锁定了 100。

## 常见高频变种与下一步学习路线

把标准活动选择吃透之后，大厂面试里换个马甲考你的三道经典变种基本都能一眼看穿。

第一种变种是**无重叠区间（LC 435）**，问最少删掉几个区间能让剩下的互不重叠。其实反过来想就是「总区间数减去最多能保留的不重叠活动数」，和上面第一份代码一字不差。

第二种变种是**用最少数量的箭引爆气球（LC 452）**，每个气球是一段水平区间，一根箭射穿所有覆盖该坐标的气球。它和活动选择唯一的差别藏在端点边界上，活动选择里 `[1, 4]` 和 `[4, 6]` 擦肩而过不算冲突，可以两场都参加；而射气球里一支箭在坐标 `4` 能同时戳爆 `[1, 4]` 和 `[4, 6]`，所以只有严格满足 `nextStart > arrowPos` 时才需要补射新箭。

第三种变种是**会议室 II（LC 253）**，不再问「一间房最多开几场」，而是问「全部会议都要开，最少需要准备几间会议室」。这题等价于求时间轴上同时重叠的最大区间数，既可以用按开始时间排序配合 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（小根堆维护最早腾空的房间），也可以直接用 [差分数组](https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 扫描线统计峰值。

趁着区间直觉正热，建议沿着这条路线继续闯关。

第一步马上学习 [合并区间](https://algo.codefather.cn/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把「按右端点排序」和「按左端点排序」两套区间武器彻底区分清楚。第二步对照阅读 [动态规划 vs 贪心深度对比](https://algo.codefather.cn/compare/dp-vs-greedy?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，建立用小反例检验贪心正确性的肌肉记忆。第三步动手刷两道站内精选真题巩固手感，先做 [合并区间](https://algo.codefather.cn/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟区间扫描，再做 [划分字母区间](https://algo.codefather.cn/problems/763-partition-labels?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会把字符首尾位置抽象成区间来贪心的妙处。

## 配套 LeetCode 真题

- [#435 无重叠区间](https://leetcode.cn/problems/non-overlapping-intervals/) (Medium)
- [#452 用最少数量的箭引爆气球](https://leetcode.cn/problems/minimum-number-of-arrows-to-burst-balloons/) (Medium)
- [#646 最长数对链](https://leetcode.cn/problems/maximum-length-of-pair-chain/) (Medium)
- [#1235 规划兼职工作](https://leetcode.cn/problems/maximum-profit-in-job-scheduling/) (Hard)

## 常见问题 (FAQ)

**Q: 活动选择问题为什么必须按结束时间排序，按开始时间排序行不行？**

按开始时间排序容易先挑中一个开始极早但拖延极长的区间（比如 [0, 100]），直接把后面大量短区间全部挡死。按结束时间升序排序并优先选最早结束的活动，能够通过交换论证严格保证为后续留出最宽裕的可用时间轴，绝不会错失全局最大数量。

**Q: 如果两个活动的结束时间一模一样，排序时开始时间谁在前有影响吗？**

在只求「最多能选几场不重叠活动」的标准无权问题里，两个同结束时间的活动不管先考察哪一个，都会把 lastEnd 更新成相同的右端点，并且最多只能入选其中一个（除非另一个是零长度区间 [t, t]），因此不会影响最终最大数量。

**Q: 无重叠区间（LC 435）和活动选择有什么关系？**

两者本质上是同一道题的正反两面。要求「最少移除多少个区间才能让剩余区间互不重叠」，等价于先用活动选择贪心算出「最多能保留多少个互不重叠的区间 maxKeep」，再用总区间数减去 maxKeep 就是答案。

**Q: 什么时候区间调度不能用贪心，必须改用动态规划？**

只要每个区间附带了不相等的价值、利润或持续总时长目标（比如求最大收益之和或最大覆盖总时长），早结束就不一定更划算，贪心选择性质随即失效，必须切换成「按结束时间排序 + 二分查找最近兼容前驱 + 一维 DP」的 O(n log n) 解法。

**Q: 如果允许同时开多间会议室，最少需要几间会议室怎么算？**

这就是经典的会议室 II（LC 253）。解法不再是丢弃冲突会议，而是按开始时间排序后维护一个存放「各房间当前结束时间」的小根堆，如果新会议开始时间大于等于堆顶就复用该房间，否则新开一间；也可以把开始和结束拆成 +1/-1 事件按时间扫描求最大并发数。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

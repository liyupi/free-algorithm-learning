# 桶排序 (Bucket Sort)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

桶排序是把输入数据按数值区间均匀分配到若干个有序的「桶」里，对每个桶内部单独排序，再按桶的顺序依次拼接成最终结果的分治式非比较排序算法。

它的突出特点是能够突破计数排序「只能排小范围离散整数」的限制，直接优雅处理均匀分布的浮点数、日志耗时或任意连续区间数据，理想均匀分布下平均时间复杂度接近 O(n + k)，且当桶内选用插入排序或归并排序时整体保持稳定；但它的表现强依赖数据分布均匀度，如果数据严重倾斜全挤进同一个桶，且桶内用的是简单排序，最坏就会退化到 O(n²)（若桶内改用 O(n log n) 排序则可兜底为 O(n log n)）。

分布式大数据集群的 TeraSort 范围分区、均匀浮点日志分档聚合、游戏引擎空间网格划分，以及面试高频题「前 K 个高频元素」的频次桶线性解法，全都离不开桶排序思想。

刚开始学桶排序时，抓住「桶与桶之间天然有序、每只桶尽量装得薄而匀」这两条核心直觉，你就能瞬间看懂它什么时候跑得比快排还快、什么时候又会翻车。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n + k)` | `O(n + k)` | `O(n²)` |

![桶排序 Whiteboard Diagram](../../../../assets/whiteboard/bucketSort-zh.jpg)

## 从整理百分制小数打分认清桶排序

鱼皮在编程导航办完一场线上作品互评活动，后台收到了 `100` 份精准到两位小数的综合评分，全部均匀分布在 `0.00` 到 `1.00` 之间（例如 `0.78`、`0.17`、`0.39`）。

看到这里，刚学完 [计数排序](https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的同学可能会犯难，这些数字全是连续小数，没法直接把 `0.78` 当成数组下标去计数。难道只能退回 $O(n \log n)$ 的通用比较排序吗？

鱼皮想了个特别省心的分档办法。既然分数都在 `[0, 1)` 里均匀撒开，干脆在桌上按 `0.2` 的宽度摆出 `5` 个标好范围的收纳桶，依次代表 `[0.0, 0.2)`、`[0.2, 0.4)`、`[0.4, 0.6)`、`[0.6, 0.8)` 和 `[0.8, 1.0)`。

接着扫一遍成绩单，每拿到一个分数就用乘法 `Math.floor(score * 5)` 一步算出它该进几号桶。分完之后，`0` 号桶里的任何数字一定严格小于 `1` 号桶里的任何数字，**桶与桶之间的全局大小秩序已经天然建立好了**！每只桶里面只装着短短几个小数，拿 [插入排序](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 眨眼间就能理顺，接着把 `0` 号桶到 `4` 号桶按顺序首尾一接，整张排行榜就彻底排齐了。

这套「按范围映射分桶 → 桶内各自排序 → 顺序合并输出」的经典套路，就是桶排序（Bucket Sort）。

## 数据均匀时为什么能跑出接近 $O(n)$

为什么把数据先拆进桶里再分别排序，总耗时就能从 $O(n \log n)$ 掉回线性级别？算一笔复杂度账立刻一目了然。

![均匀分布每桶仅装常数元素 O(n) vs 偏斜数据全挤进单桶退化为 O(n²)](../../../../assets/whiteboard/bucketSort-uniform-vs-skew-zh.jpg)

假设我们把 $n$ 个均匀分布的元素放进 $k$ 个范围等宽的桶里，平均每个桶分到的元素个数是 $m = \frac{n}{k}$。

如果每个桶内部调用 $O(m \log m)$ 的排序算法（或者当 $m$ 很小接近常数时调用缓存友好的插入排序），单个桶耗时约为 $O(m \log m)$，$k$ 个桶加起来就是：

$$T(n, k) = O(n) + k \cdot O\!\left(\frac{n}{k} \log \frac{n}{k}\right) = O\!\left(n + n \log \frac{n}{k}\right)$$

盯着 $\log \frac{n}{k}$ 这一项！只要我们把桶的数量 $k$ 选得和元素个数 $n$ 处于同一量级（例如 $k = n$ 或 $k = \frac{n}{4}$），那么每个桶里平均只装 `1` 到 `4` 个元素，$\log \frac{n}{k}$ 就缩成了一个极小的常数！整条公式瞬间坍缩成线性时间：

$$T_{\text{avg}}(n) = O(n + k) \approx O(n)$$

**桶排序的魔力全建立在「均匀分布」四个字上。**

一旦遇到严重扎堆的偏斜数据（比如 `99%` 的数值都挤在 `0.01` 到 `0.02` 之间，只有一个离群值 `0.99`），几乎所有元素都会涌进 `0` 号桶，其余桶空空如也。如果桶内用的是插入排序，最坏耗时就会一路退化到 $O(n^2)$；就算桶内换成 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 兜底，最坏也只能退回 $O(n \log n)$，丧失线性优势。

## 一步步手算分桶、桶内排序与拼接

我们拿 `8` 个分布在 `[0, 1)` 的评测小数 `[0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12]` 亲自跑一遍 `k = 5` 个桶的完整流程，桶号映射公式为 `idx = Math.floor(x * 5)`。

| 桶编号 | 覆盖值域范围 | 入桶后的原始顺序 | 桶内插入排序结果 |
| --- | --- | --- | --- |
| `0` 号桶 | `[0.0, 0.2)` | `[0.17, 0.12]` | `[0.12, 0.17]` |
| `1` 号桶 | `[0.2, 0.4)` | `[0.39, 0.26, 0.21]` | `[0.21, 0.26, 0.39]` |
| `2` 号桶 | `[0.4, 0.6)` | `[]` | `[]` |
| `3` 号桶 | `[0.6, 0.8)` | `[0.78, 0.72]` | `[0.72, 0.78]` |
| `4` 号桶 | `[0.8, 1.0)` | `[0.94]` | `[0.94]` |

从 `0` 号桶顺次拼接到 `4` 号桶，直接吐出完整升序数组 `[0.12, 0.17, 0.21, 0.26, 0.39, 0.72, 0.78, 0.94]`。

留意一下稳定性细节。元素按原数组顺序依次尾插进各个桶，如果桶内部选用的是稳定排序（比如插入排序或归并排序），那么两个完全相等的数值落进同一只桶后，它们的原始先后次序绝不会被颠倒，因此桶排序在搭配稳定桶内排序时属于**稳定排序**。

我们把桶排序的核心表现整理成速查表。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(n + k)$ | 元素完美均匀落入 $k$ 只桶，每桶仅含常数个元素 |
| 平均时间复杂度 | $O(n + k)$ | 满足近似均匀分布且 $k = \Theta(n)$ 时，各桶期望总比较为 $O(n)$ |
| 最坏时间复杂度 | $O(n^2)$ 或 $O(n \log n)$ | 严重偏斜全挤进 1 只桶时，取决于桶内选用插入排序还是归并/快排 |
| 额外空间复杂度 | $O(n + k)$ | 需开辟 $k$ 个桶容器并暂存全部 $n$ 个元素 |
| 排序稳定性 | 稳定（依赖桶内算法） | 按原顺序入桶且桶内采用稳定排序（如插入排序）时严格稳定 |

## 真实大厂工程里桶排序的四大主战场

很多同学觉得桶排序只是教材里的过渡概念，其实一旦跳出单机小数组，迈进分布式集群、数据流与监控系统，桶排序思想到处都在挑大梁。

第一个硬核战场是**大数据分布式排序（Hadoop MapReduce / Spark TeraSort）**。面对 100TB 跨几百台机器的海量日志怎么排序？集群先对全局数据做一次轻量抽样，算出把数据切分成 500 份等重区间的边界点（这就是 500 个范围桶），接着在 Shuffle 阶段把每条记录按区间直接发给对应的计算节点（Reducer）。每台机器各自在本地排好自己这一桶数据后按节点编号拼接，全集群就能以超高并行吞吐一口气排完百 TB 级大文件。

第二个高频场景是**监控日志延迟分布与均匀浮点数据聚合**。像 Prometheus 的 Histogram 指标、API 网关接口耗时分档分析，以及物理仿真里在 `[0, 1)` 均匀生成的随机数和概率分数，数据区间边界清晰且分布平缓，用桶排序一次映射既能完成近似线性排序，又能顺手产出直方图分档报表。

第三个经典战场是**游戏引擎与地理信息系统（GIS）的空间哈希网格分桶**。地图上有 10 万个游戏角色或外卖骑手坐标，想快速找出附近的邻居并按距离整理，工程上会把二维地图切成均匀网格桶，按坐标一步算出所属格子编号，只对本桶和相邻桶内的少量对象做精细排序与碰撞检测，直接把 $O(n^2)$ 暴力检测压到线性。

第四个大厂面试与业务高频场景是**电商价格分档排序与频次桶 Top-K 筛选**。比如给商品按价格区间分档展示，或者在统计文章热词、接口热键的「前 K 个高频元素」时，先用哈希表统计每个词出现次数，再直接拿「出现次数 `0..n`」当桶下标建频次桶，从高频桶倒序扫到低频桶，连堆和快排都省了，严格 $O(n)$ 一步收工！

## 桶排序、计数排序和基数排序如何选型

把非比较排序三兄弟摆在同一张桌子上对比，选型逻辑其实特别清爽。

遇到**离散整数且值域跨度 $k$ 不大**（比如 0 到 100 的成绩、0 到 255 的像素），直接上 [计数排序](https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，一个值占一格，完全不需要桶内二次排序，代码最简、常数最小。

遇到**连续浮点数、小数或者虽然范围很宽但分布大致均匀的数值**（或者分布式多机范围分区），选**桶排序**，按区间把大集合切薄成小桶，再在每个小桶里用插入排序快速理顺。

遇到**跨度极大甚至不均匀的定长整数、手机号、日期或固定字节串**（比如分布严重偏斜的 32 位 / 64 位整数），千万别硬套普通等宽桶排序，因为数据扎堆会让某只桶爆掉，此时应该直接请出下一节的 [基数排序](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，按每一位数字或每个字节轮番稳定分桶，无论数据怎么偏斜都稳如泰山。

## 动手实现浮点范围分桶版与高频 Top-K 频次桶版

下面我们亲手实现桶排序最具代表性的两份代码。第一份是能处理任意区间 `[minVal, maxVal]` 浮点数的通用桶排序，顺便堵住「所有数全相等导致除以零」的经典漏洞；第二份是 LeetCode 347 面试必考的 $O(n)$ 频次桶排序。

![以出现频次为桶下标并从高频桶倒序收集，严格 O(n) 拿下前 K 高频元素](../../../../assets/whiteboard/bucketSort-freq-topk-zh.jpg)

### 1、先写通用浮点区间桶排序

写通用浮点桶排序时要留心两个防坑公式。第一，如果发现 `maxVal === minVal`（比如数组全是 `[3.5, 3.5, 3.5]`），区间跨度为 `0`，必须直接返回拷贝结果，绝不能拿 `0` 当分母算出 `NaN` 下标。第二，映射最大值 `maxVal` 时，`(maxVal - minVal) / range * bucketCount` 刚好等于 `bucketCount` 会越界 1 格，可以用 `Math.min(bucketCount - 1, Math.floor(...))` 稳稳锁进合法桶号。每个桶内部我们使用稳定的插入排序，保证整体稳定性与极佳的小数组缓存性能。

下面代码支持六种语言自由切换，点击 JavaScript 标签页的「运行代码」即可跑完包含小数、负数、全相等数组和单元素的完整自测。

#### 💻 通用连续区间浮点桶排序（含插入排序桶内稳排）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def _insertion_sort(bucket: List[float]) -> None:
    for i in range(1, len(bucket)):
        cur = bucket[i]
        j = i - 1
        while j >= 0 and bucket[j] > cur:
            bucket[j + 1] = bucket[j]
            j -= 1
        bucket[j + 1] = cur


def bucket_sort(nums: List[float], bucket_count: int = 0) -> List[float]:
    if len(nums) <= 1:
        return nums[:]
    min_val, max_val = min(nums), max(nums)
    if max_val == min_val:
        return nums[:]

    k = max(1, bucket_count or len(nums) // 2)
    buckets: List[List[float]] = [[] for _ in range(k)]
    span = max_val - min_val

    for x in nums:
        idx = min(k - 1, int(((x - min_val) / span) * k))
        buckets[idx].append(x)

    res: List[float] = []
    for b in buckets:
        _insertion_sort(b)
        res.extend(b)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 通用浮点桶排序：支持任意 [min, max] 实数与负数，桶内用稳定插入排序
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const cur = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > cur) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = cur;
  }
}

function bucketSort(nums, bucketCount = Math.max(1, Math.floor(nums.length / 2))) {
  if (nums.length <= 1) return nums.slice();

  let minVal = nums[0];
  let maxVal = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < minVal) minVal = nums[i];
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  // 关键防坑：全等数组跨度为 0，避免除以零产生 NaN
  if (maxVal === minVal) return nums.slice();

  const k = Math.max(1, bucketCount);
  const buckets = Array.from({ length: k }, () => []);
  const range = maxVal - minVal;

  // 1. 线性归一化入桶，并夹紧最大值防止越界到 k
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const idx = Math.min(k - 1, Math.floor(((x - minVal) / range) * k));
    buckets[idx].push(x);
  }

  // 2. 桶内稳定插入排序并按桶序拼接
  const res = [];
  for (let b = 0; b < k; b++) {
    insertionSort(buckets[b]);
    for (let j = 0; j < buckets[b].length; j++) {
      res.push(buckets[b][j]);
    }
  }
  return res;
}

// 运行演示与自测断言
const demo = [0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12];
console.log("小数评分排序:", bucketSort(demo, 5));

const withNeg = [-3.5, 2.1, 0, -0.4, 10.8, -3.5, 4.2];
const allEqual = [4.2, 4.2, 4.2, 4.2];
const ok =
  JSON.stringify(bucketSort(demo, 5)) === JSON.stringify([0.12, 0.17, 0.21, 0.26, 0.39, 0.72, 0.78, 0.94]) &&
  JSON.stringify(bucketSort(withNeg, 4)) === JSON.stringify([-3.5, -3.5, -0.4, 0, 2.1, 4.2, 10.8]) &&
  JSON.stringify(bucketSort(allEqual, 3)) === JSON.stringify([4.2, 4.2, 4.2, 4.2]) &&
  JSON.stringify(bucketSort([])) === JSON.stringify([]);
console.log(ok ? "✅ 通用浮点区间桶排序全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function insertionSort(arr: number[]): void {
  for (let i = 1; i < arr.length; i++) {
    const cur = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > cur) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = cur;
  }
}

function bucketSort(nums: number[], bucketCount = Math.max(1, Math.floor(nums.length / 2))): number[] {
  if (nums.length <= 1) return [...nums];
  let minVal = nums[0];
  let maxVal = nums[0];
  for (const x of nums) {
    if (x < minVal) minVal = x;
    if (x > maxVal) maxVal = x;
  }
  if (maxVal === minVal) return [...nums];

  const k = Math.max(1, bucketCount);
  const buckets: number[][] = Array.from({ length: k }, () => []);
  const range = maxVal - minVal;

  for (const x of nums) {
    const idx = Math.min(k - 1, Math.floor(((x - minVal) / range) * k));
    buckets[idx].push(x);
  }

  const res: number[] = [];
  for (const b of buckets) {
    insertionSort(b);
    res.push(...b);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class BucketSortFloat {
    public static double[] bucketSort(double[] nums, int bucketCount) {
        if (nums.length <= 1) return nums.clone();
        double minVal = nums[0], maxVal = nums[0];
        for (double x : nums) {
            if (x < minVal) minVal = x;
            if (x > maxVal) maxVal = x;
        }
        if (maxVal == minVal) return nums.clone();

        int k = Math.max(1, bucketCount);
        List<List<Double>> buckets = new ArrayList<>(k);
        for (int i = 0; i < k; i++) buckets.add(new ArrayList<>());

        double range = maxVal - minVal;
        for (double x : nums) {
            int idx = Math.min(k - 1, (int) (((x - minVal) / range) * k));
            buckets.get(idx).add(x);
        }

        double[] res = new double[nums.length];
        int write = 0;
        for (List<Double> b : buckets) {
            insertionSort(b);
            for (double v : b) res[write++] = v;
        }
        return res;
    }

    private static void insertionSort(List<Double> list) {
        for (int i = 1; i < list.size(); i++) {
            double cur = list.get(i);
            int j = i - 1;
            while (j >= 0 && list.get(j) > cur) {
                list.set(j + 1, list.get(j));
                j--;
            }
            list.set(j + 1, cur);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

static void insertionSort(std::vector<double>& b) {
    for (size_t i = 1; i < b.size(); ++i) {
        double cur = b[i];
        int j = static_cast<int>(i) - 1;
        while (j >= 0 && b[j] > cur) {
            b[j + 1] = b[j];
            --j;
        }
        b[j + 1] = cur;
    }
}

std::vector<double> bucketSort(const std::vector<double>& nums, int bucketCount = 0) {
    if (nums.size() <= 1) return nums;
    auto [minIt, maxIt] = std::minmax_element(nums.begin(), nums.end());
    double minVal = *minIt, maxVal = *maxIt;
    if (maxVal == minVal) return nums;

    int k = std::max(1, bucketCount > 0 ? bucketCount : static_cast<int>(nums.size() / 2));
    std::vector<std::vector<double>> buckets(k);
    double range = maxVal - minVal;

    for (double x : nums) {
        int idx = std::min(k - 1, static_cast<int>(((x - minVal) / range) * k));
        buckets[idx].push_back(x);
    }

    std::vector<double> res;
    res.reserve(nums.size());
    for (auto& b : buckets) {
        insertionSort(b);
        res.insert(res.end(), b.begin(), b.end());
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func insertionSortFloat(b []float64) {
	for i := 1; i < len(b); i++ {
		cur := b[i]
		j := i - 1
		for j >= 0 && b[j] > cur {
			b[j+1] = b[j]
			j--
		}
		b[j+1] = cur
	}
}

func bucketSort(nums []float64, bucketCount int) []float64 {
	if len(nums) <= 1 {
		return append([]float64(nil), nums...)
	}
	minVal, maxVal := nums[0], nums[0]
	for _, x := range nums[1:] {
		if x < minVal {
			minVal = x
		}
		if x > maxVal {
			maxVal = x
		}
	}
	if maxVal == minVal {
		return append([]float64(nil), nums...)
	}

	k := bucketCount
	if k <= 0 {
		k = len(nums) / 2
		if k < 1 {
			k = 1
		}
	}
	buckets := make([][]float64, k)
	span := maxVal - minVal
	for _, x := range nums {
		idx := int(((x - minVal) / span) * float64(k))
		if idx >= k {
			idx = k - 1
		}
		buckets[idx] = append(buckets[idx], x)
	}

	res := make([]float64, 0, len(nums))
	for _, b := range buckets {
		insertionSortFloat(b)
		res = append(res, b...)
	}
	return res
}

func main() {
	fmt.Println(bucketSort([]float64{0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12}, 5))
}
```

</details>


吃透连续浮点分桶之后，我们再把桶排序在算法面试里含金量最高的变形写法拿下。

### 2、再写面试高频的频次桶排 Top-K

给定一个包含 $n$ 个元素的数组，要求找出出现频率最高的 $K$ 个元素，且要求时间复杂度严格优于 $O(n \log n)$。常规思路会用 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 写出 $O(n \log K)$ 解法，但用桶排序思路能直接做到**最坏也是严格 $O(n)$**！

窍门就在于转换视角，任何一个元素在长度为 $n$ 的数组里最多只可能出现 $n$ 次，所以「出现频次」的值域天然被锁死在 `1..n` 之间！我们先用 [哈希表](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 统计出每个数字的出现次数，再建 `n + 1` 个频次桶，把出现 `freq` 次的数字放进 `buckets[freq]`。收尾时只需要从下标 `n` 倒着扫到 `1`，凑够 $K$ 个元素立刻停止返回！

#### 💻 频次桶排序提取前 K 个高频元素（严格 O(n)）

<details open>
<summary><b>Python</b></summary>

```python
from collections import Counter
from typing import List, TypeVar

T = TypeVar("T")


def top_k_frequent_bucket(nums: List[T], k: int) -> List[T]:
    if k <= 0 or not nums:
        return []
    freq_map = Counter(nums)
    buckets: List[List[T]] = [[] for _ in range(len(nums) + 1)]
    for val, freq in freq_map.items():
        buckets[freq].append(val)

    res: List[T] = []
    for f in range(len(nums), 0, -1):
        for val in buckets[f]:
            res.append(val)
            if len(res) == k:
                return res
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 频次桶排序：以出现次数 [1..n] 为桶下标，严格 O(n) 最坏时间求解前 K 高频元素
function topKFrequentBucket(nums, k) {
  if (k <= 0 || nums.length === 0) return [];

  // 1. O(n) 统计每个元素的出现频次
  const freqMap = new Map();
  for (const x of nums) {
    freqMap.set(x, (freqMap.get(x) || 0) + 1);
  }

  // 2. 构造 n + 1 个频次桶，buckets[f] 存放恰好出现 f 次的元素
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [val, freq] of freqMap.entries()) {
    buckets[freq].push(val);
  }

  // 3. 从最高频桶倒序收集，满 k 个立即结束
  const res = [];
  for (let f = buckets.length - 1; f >= 1 && res.length < k; f--) {
    for (const val of buckets[f]) {
      res.push(val);
      if (res.length === k) break;
    }
  }
  return res;
}

// 运行演示与自测断言
const logs = ["login", "pay", "login", "search", "login", "pay", "home"];
const top2 = topKFrequentBucket(logs, 2);
console.log("高频接口 Top-2:", top2);

const numTop2 = topKFrequentBucket([1, 1, 1, 2, 2, 3, 4, 4, 4, 4], 2);
console.log("高频数字 Top-2:", numTop2);

const ok =
  JSON.stringify(top2) === JSON.stringify(["login", "pay"]) &&
  JSON.stringify(numTop2) === JSON.stringify([4, 1]) &&
  JSON.stringify(topKFrequentBucket([9], 1)) === JSON.stringify([9]);
console.log(ok ? "✅ 频次桶排序 Top-K 全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function topKFrequentBucket<T>(nums: T[], k: number): T[] {
  if (k <= 0 || nums.length === 0) return [];
  const freqMap = new Map<T, number>();
  for (const x of nums) freqMap.set(x, (freqMap.get(x) ?? 0) + 1);

  const buckets: T[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [val, freq] of freqMap.entries()) {
    buckets[freq].push(val);
  }

  const res: T[] = [];
  for (let f = buckets.length - 1; f >= 1 && res.length < k; f--) {
    for (const val of buckets[f]) {
      res.push(val);
      if (res.length === k) break;
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class TopKFrequentBucket {
    public static int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freqMap = new HashMap<>();
        for (int x : nums) freqMap.merge(x, 1, Integer::sum);

        @SuppressWarnings("unchecked")
        List<Integer>[] buckets = new List[nums.length + 1];
        for (Map.Entry<Integer, Integer> e : freqMap.entrySet()) {
            int f = e.getValue();
            if (buckets[f] == null) buckets[f] = new ArrayList<>();
            buckets[f].add(e.getKey());
        }

        int[] res = new int[k];
        int idx = 0;
        for (int f = nums.length; f >= 1 && idx < k; f--) {
            if (buckets[f] == null) continue;
            for (int val : buckets[f]) {
                res[idx++] = val;
                if (idx == k) break;
            }
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
#include <vector>

std::vector<int> topKFrequentBucket(const std::vector<int>& nums, int k) {
    std::unordered_map<int, int> freqMap;
    for (int x : nums) ++freqMap[x];

    std::vector<std::vector<int>> buckets(nums.size() + 1);
    for (const auto& [val, freq] : freqMap) {
        buckets[freq].push_back(val);
    }

    std::vector<int> res;
    res.reserve(k);
    for (int f = static_cast<int>(nums.size()); f >= 1 && static_cast<int>(res.size()) < k; --f) {
        for (int val : buckets[f]) {
            res.push_back(val);
            if (static_cast<int>(res.size()) == k) break;
        }
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func topKFrequentBucket(nums []int, k int) []int {
	freqMap := make(map[int]int, len(nums))
	for _, x := range nums {
		freqMap[x]++
	}

	buckets := make([][]int, len(nums)+1)
	for val, freq := range freqMap {
		buckets[freq] = append(buckets[freq], val)
	}

	res := make([]int, 0, k)
	for f := len(nums); f >= 1 && len(res) < k; f-- {
		for _, val := range buckets[f] {
			res = append(res, val)
			if len(res) == k {
				return res
			}
		}
	}
	return res
}

func main() {
	fmt.Println(topKFrequentBucket([]int{1, 1, 1, 2, 2, 3, 4, 4, 4, 4}, 2))
}
```

</details>


运行上面的频次桶代码，体会一下不用建堆、不用比较排序就能严格 $O(n)$ 拿下 Top-K 高频元素的爽感。

## 桶数量选型技巧与下一步学习路线

在真实工程里落地桶排序，有两个提速窍门特别好用。第一是**合理定桶数**，如果数据大致均匀，把桶数量定在 `Math.max(1, Math.floor(n / 4))` 到 `n` 之间通常性价比最高，既不会开过多空桶浪费内存与扫描开销，又能把每桶平均长度控制在插入排序最舒服的个位数区间。第二是**对未知分布先抽样分桶**，类似 Spark TeraSort 的做法，先随机采样几百个元素估算分位数来划定「不等宽但等重」的桶边界，就能完美克服偏斜数据扎堆退化的顽疾。

学完桶排序后，推荐沿着下面这条顺滑路径继续通关。

第一步趁热打铁攻克非比较排序的收官王者 [基数排序](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看如何通过多轮按位分桶彻底摆脱对数据均匀分布的依赖。

第二步对照回顾 [插入排序](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [计数排序](https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，理解为什么插入排序是桶排序内部最经典的小桶搭档。

第三步直接动手刷站内高含金量真题，先用 [前 K 个高频元素](https://algo.codefather.cn/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固频次桶排序，再去思考著名的鸽巢原理桶排神题 LeetCode 164 最大间距（Maximum Gap），彻底把「分桶剪枝」的思维刻进脑海。

## 配套 LeetCode 真题

- [#347 前 K 个高频元素](https://leetcode.cn/problems/top-k-frequent-elements/) (Medium)
- [#451 根据字符出现频率排序](https://leetcode.cn/problems/sort-characters-by-frequency/) (Medium)
- [#164 最大间距](https://leetcode.cn/problems/maximum-gap/) (Hard)
- [#220 存在重复元素 III](https://leetcode.cn/problems/contains-duplicate-iii/) (Hard)

## 常见问题 (FAQ)

**Q: 桶排序（Bucket Sort）里面的每个桶应该选用什么排序算法最好？**

数据分布均匀时，每个桶里平均只有几个到十几个元素，工程上最推荐选用插入排序。插入排序在小数组上几乎没有额外常数开销、CPU 缓存极佳且天然稳定，能保证整个桶排序稳定。如果担心极端偏斜数据把单个桶撑到上万元素，可以设置阈值，桶内元素少于 32 个用插入排序，超过 32 个自动切换成归并排序，兼顾稳定性和最坏 O(n log n) 兜底。

**Q: 桶排序和计数排序看起来很像，到底有什么本质区别？**

计数排序可以看作「每个桶宽度恰好等于 1」的极限特例。计数排序只支持离散整数，一个精确值占一格，格子里只记数字次数、不用桶内排序；桶排序每个桶覆盖一段连续数值范围，能直接排浮点数或大跨度区间，但桶内装的是不同大小的元素，必须对每个非空桶单独排一次序后再拼接。

**Q: 为什么 LeetCode 164「最大间距」可以用桶排序在 O(n) 时间内解出来，而且连桶内都不用排序？**

靠的是鸽巢原理（抽屉原理）。把 n 个数放进区间跨度为 max - min 的数组里，排序后相邻两数的最大间距一定至少是 gap = ceil((max - min) / (n - 1))。如果我们把每个桶的宽度设得严格小于 gap，那么最大间距绝不可能出现在同一个桶内部，一定出现在「前一个非空桶的最大值」和「后一个非空桶的最小值」之间！因此每只桶只需记录 min 和 max 两个值即可，彻底省掉桶内排序。

**Q: 桶排序在单机内存里能排负数和任意范围的小数吗？**

完全可以。不需要强求输入落在 [0, 1) 里，只要先线性扫描一遍找出数组的最小值 minVal 和最大值 maxVal，用线性归一化公式 idx = floor(((x - minVal) / (maxVal - minVal)) * (bucketCount - 1)) 就能把包含负数、小数或任意实数区间的数据精准映射到 0..bucketCount - 1 号桶里。

**Q: 分布式大数据系统（如 Spark）里的范围分桶排序是怎么防止某台机器发生数据倾斜的？**

分布式引擎不会傻傻按数值等宽切分桶边界，而是先对原始数据进行水塘抽样（Reservoir Sampling），把抽出来的样本排好序后按等分位点（例如 500 个分区就取每 0.2% 分位数）作为桶边界。这样即使原始数据呈严重的幂律偏斜分布，每个计算节点分到的数据量依然大致相等，完美避开单节点爆内存的倾斜灾难。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

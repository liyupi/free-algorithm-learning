# 计数排序 (Counting Sort)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

计数排序是不依赖元素两两比大小的非比较排序算法。它通过开一个覆盖整数值域的计数数组，把每个数值直接映射成数组下标统计出现频次，再累加前缀和并倒序回填输出，一口气完成排序。

它的核心亮点是速度惊人，只要整数的值域跨度 k 不算太大，最好、平均与最坏时间复杂度都稳在 O(n + k) 线性级别，彻底突破了比较排序 Ω(n log n) 的理论下界，而且倒序回填版严格稳定；它的短板也很直白，只适合离散整数（或可映射为紧凑整数的键），一旦遇到值域跨度极大的数据（比如排 3 个数字 [1, 5, 1000000000]），辅助数组会瞬间撑爆内存。

日常开发里的高考与测验成绩排名、用户年龄段统计、图像 0 到 255 灰度直方图，以及基数排序每一轮的按位稳定子过程，底层全靠计数排序扛大梁。

新手学计数排序时，只要死死记住「用数值当下标计数、用前缀和算位置、倒序回填保稳定」这三句话，就能把整个非比较排序家族的基石立稳。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n + k)` | `O(n + k)` | `O(n + k)` |

![计数排序 Whiteboard Diagram](../../../../assets/whiteboard/countingSort-zh.jpg)

## 从统计五千张试卷成绩认清计数排序

鱼皮在 [面试鸭](https://www.mianshiya.com) 举办了一场算法模考，共有 `5000` 位同学交卷，每张卷子的得分都是 `0` 到 `100` 之间的整数。

如果拿快速排序或者归并排序来排成绩单，程序得把卷子两两拿起来比个几万回。可鱼皮扫了一眼分数范围立刻笑了，全场的分数顶多只有 `101` 种可能，干嘛还要费劲两两比较呢？

鱼皮在桌上直接摆开 `101` 个贴着 `0` 号到 `100` 号标签的盒子。接着把 `5000` 张卷子从头到尾只过一遍手，看到 `88` 分就往 `88` 号盒子里记一笔，看到 `95` 分就往 `95` 号盒子里记一笔。等全批卷子翻完，再从 `0` 号盒顺着走到 `100` 号盒，哪个盒子里记了几个数字就按数量吐出来，整份 `5000` 人的成绩单瞬间排得明明白白。

这套**完全不比较任意两个元素的大小，直接拿数值当下标统计出现次数**的排序方式，就是非比较排序家族的第一块基石，计数排序（Counting Sort）。

## 为什么它能打破 $O(n \log n)$ 魔咒

学完 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 之后，很多人会记住一条铁律，排序算法再怎么优化都快不过 $O(n \log n)$。那计数排序凭什么跑到线性 $O(n + k)$ 呢？

那条著名的 $\Omega(n \log n)$ 理论下界，其实带有一个隐藏前提，那就是**只能靠「两两元素比较（`a < b`）」获取信息**。

长度为 $n$ 的数组一共有 $n!$ 种可能的排列顺序。每一次两两比较顶多只能回答「是」或「否」这 `1` 比特的信息，把候选排列砍成两半。想从 $n!$ 种可能里锁定唯一正确的有序排列，决策树最少需要 $\log_2(n!) = \Omega(n \log n)$ 层。

计数排序压根不玩两两比较的游戏！它直接利用了「数据是已知紧凑范围内的整数」这项额外先验知识，借助 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 下标的 $O(1)$ 随机寻址能力，一步就把元素送进了精确对应的统计格子里，每步携带的信息量远超 `1` 比特。

假设数组长度为 $n$，最小值到最大值的值域跨度为 $k = \text{max} - \text{min} + 1$。统计频次扫一遍原数组花 $O(n)$，计算前缀和扫一遍计数数组花 $O(k)$，回填结果再扫一遍原数组花 $O(n)$，加起来就是纯粹的线性时间。

$$T(n, k) = O(n + k), \quad S(n, k) = O(n + k)$$

**只要值域跨度 $k$ 和数据规模 $n$ 处于同一量级（例如 $k = O(n)$），计数排序就是真正的 $O(n)$ 线性极速排序。**

## 手算前缀和定位与倒序回填保稳定

如果数组里只存光秃秃的数字，统计完 `count` 后直接按次数循环写回数组就结束了。但在真实业务里，分数后面往往还跟着「同学姓名」或「订单对象」，我们希望**同分的同学保持原本交卷的先后顺序**（稳定排序），同时这也是后面 [基数排序](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 能够成立的生死前提！

![前缀和确定同值右边界并从原数组倒序回填，严格保持同分学生先后次序](../../../../assets/whiteboard/countingSort-prefix-backward-zh.jpg)

怎么让计数排序稳稳保住原始顺序呢？答案是**先算 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再从后往前倒序回填**。

我们拿 `5` 位同学的模拟考成绩来完整手算一遍：`[(92, 小鱼), (90, 阿星), (92, 老王), (89, 小李), (90, 小陈)]`。这里最小值 `min = 89`、最大值 `max = 92`，偏移后的值域跨度 `k = 92 - 89 + 1 = 4`，用 `val - 89` 就能把 `89, 90, 91, 92` 严丝合缝地映射到下标 `0, 1, 2, 3`。

第一步统计频次，得到 `count = [1, 2, 0, 2]`（89 分 1 人，90 分 2 人，91 分 0 人，92 分 2 人）。

第二步原地累加前缀和 `count[i] += count[i - 1]`，得到 `prefix = [1, 3, 3, 5]`。盯着这四个数字看一眼，它的含义太美妙了：`prefix[1] = 3` 精准告诉我们，小于等于 `90` 分的人一共有 `3` 位，所以 `90` 分这组人在结果数组里最靠右的落脚点就是下标 `3 - 1 = 2`！

第三步是整篇最精华的细节，我们**从原数组末尾下标 `i = 4` 倒着扫回 `i = 0`**，每取出一条记录就把对应前缀和先减一，再写入结果数组 `out`。

| 倒序扫描下标 | 取出记录 | 偏移下标 `score - 89` | 减一后的写入槽位 | 写入后的 `out`（空槽用 `_` 表示） |
| --- | --- | --- | --- | --- |
| `i = 4` | `(90, 小陈)` | `1` | `prefix[1]` 由 `3 -> 2` | `[_, _, (90, 小陈), _, _]` |
| `i = 3` | `(89, 小李)` | `0` | `prefix[0]` 由 `1 -> 0` | `[(89, 小李), _, (90, 小陈), _, _]` |
| `i = 2` | `(92, 老王)` | `3` | `prefix[3]` 由 `5 -> 4` | `[(89, 小李), _, (90, 小陈), _, (92, 老王)]` |
| `i = 1` | `(90, 阿星)` | `1` | `prefix[1]` 由 `2 -> 1` | `[(89, 小李), (90, 阿星), (90, 小陈), _, (92, 老王)]` |
| `i = 0` | `(92, 小鱼)` | `3` | `prefix[3]` 由 `4 -> 3` | `[(89, 小李), (90, 阿星), (90, 小陈), (92, 小鱼), (92, 老王)]` |

看一眼结果里的两组同分同学：`(90, 阿星)` 稳稳排在 `(90, 小陈)` 前面，`(92, 小鱼)` 也稳稳排在 `(92, 老王)` 前面，和原数组里的先后次序分毫不差！试想一下，如果刚才这一步偷懒写成从 `i = 0` 正序扫描，先来的 `(92, 小鱼)` 反而会被塞进更靠右的 `4` 号槽，后来的 `(92, 老王)` 跑到 `3` 号槽，相对顺序立刻完全颠倒，稳定性就全毁了。

我们把计数排序的核心性能指标汇总成下表方便速查。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(n + k)$ | 必须完整统计频次、算前缀和并回填输出 |
| 平均时间复杂度 | $O(n + k)$ | 与数据原始是否有序完全无关，线性扫描固定趟数 |
| 最坏时间复杂度 | $O(n + k)$ | 不受逆序或重复元素影响，但 $k$ 过大时会严重拖慢 |
| 额外空间复杂度 | $O(n + k)$ | 需要长度为 $k$ 的计数数组与长度为 $n$ 的输出数组 |
| 排序稳定性 | 稳定 | 前缀和定位配合倒序扫描原数组严格保持同值先后次序 |

## 真实工程里计数排序最常落地的四个场景

虽然计数排序对数据值域有挑剔的要求，但一旦撞上对口的业务场景，它的运行速度可以把任何比较排序远远甩在身后。

第一个典型场景是**考试成绩、年龄分布与评分等级排榜**。不管是全国高考百万考生的 0 到 750 分排名、人口普查按 0 到 150 岁统计，还是像编程导航社区对 1 到 5 星评价或题目难度分档排序，记录数 $n$ 往往高达数百万甚至上千万，而整数值域 $k$ 只有几百个，用计数排序几毫秒就能完成全量排序和分位数统计。

第二个高频场景是**图像处理中的 0 到 255 灰度直方图与中值滤波**。一张 4K 高清照片包含超过 800 万个像素点，每个颜色通道的亮度值严格落在 `0` 到 `255` 的 8 位无符号整数里。OpenCV 等计算机视觉库做直方图均衡化、像素亮度排序或快速中值滤波时，只需开一个固定长度 `256` 的计数数组就能在 $O(n)$ 内全部算完，空间几乎等于常数。

第三个核心底层场景是**充当基数排序与后缀数组（Suffix Array）的稳定子引擎**。像字符串检索与生物信息学 DNA 序列比对里构建后缀数组（倍增法 SA-IS），以及 GPU 上极速排 64 位整数的 [基数排序](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，每一轮只按 `0..255` 一个字节执行稳定重排，底层调用的正是前缀和倒序回填版计数排序。

第四个实用场景是**网络路由器优先级分类与高频枚举分组**。网络协议栈的 QoS 队列优先级、HTTP 状态码聚合分析、商品订单有限枚举状态（待支付、已发货、已完成等）归类重排，键的种类天然锁死在几十个离散整数内，直接上计数排序既快又保持原始到达顺序。

## 计数排序、桶排序和基数排序怎么分清

非比较排序三兄弟常常让初学者傻傻分不清，其实只要盯住「怎么划分格子」这一个维度就能一秒拆穿它们的区别。

**计数排序**最精细，每一个离散整数值都独占一个专属格子，只记录出现次数，格子内部不需要二次排序，最适合整数且值域跨度 $k$ 紧凑的场景。

**[桶排序](https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**放宽了限制，它不再让每个精确数值占一格，而是把连续区间切分成若干个范围桶（比如 `0.0~0.1`、`0.1~0.2`），能直接排小数和浮点分布，但落进同一个桶里的元素仍然需要借助插入排序等算法做桶内二次排序。

**[基数排序](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**则专门用来解救计数排序害怕「值域过大」的死穴。碰到范围上亿的 8 位整数或 11 位手机号，计数排序开不出上亿个格子，基数排序就把数字拆成个位、十位、百位……每一轮只针对 `0..9`（或按字节 `0..255`）调用一次稳定计数排序，把原本撑爆内存的 $k$ 化整为零！

## 动手实现支持负数的偏移版与对象稳定版

很多教材写计数排序时直接默认数组里全是大于等于 `0` 的小整数，一旦测试用例塞进一个负数（比如 `[-5, -2, 0, 3]`），立刻下标越界报错。下面我们一开始就用标准工程写法解决偏移问题，再升级成带前缀和倒序回填的对象稳定版。

![通过减去最小值 minVal 的范围偏移把负数与高起点整数安全映射到 0 开始下标](../../../../assets/whiteboard/countingSort-offset-mapping-zh.jpg)

### 1、先写支持负数的范围偏移基础版

只需先扫一遍数组求出 `minVal` 和 `maxVal`，把计数数组长度设为 `maxVal - minVal + 1`，每次存取下标都统一减去 `minVal` 做偏移，就能优雅兼容负数以及像 `[100001, 100005, 100002]` 这样整体偏大但跨度很小的整数区间，绝不白白浪费前面十万个空槽。

下面这份代码支持六种语言自由切换，点击 JavaScript 标签页的「运行代码」即可立即查看包含负数、大偏移区间和空数组的自测结果。

#### 💻 支持负数的范围偏移计数排序（纯整数版）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def counting_sort_basic(nums: List[int]) -> List[int]:
    if len(nums) <= 1:
        return nums[:]
    min_val, max_val = min(nums), max(nums)
    count = [0] * (max_val - min_val + 1)

    for x in nums:
        count[x - min_val] += 1

    res: List[int] = []
    for offset, freq in enumerate(count):
        if freq:
            res.extend([offset + min_val] * freq)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 范围偏移计数排序：O(n + k)，优雅支持负数与高起点紧凑整数区间
function countingSortBasic(nums) {
  if (nums.length <= 1) return nums.slice();

  // 用循环求极值，避免大数组调用 Math.min(...nums) 触发爆栈
  let minVal = nums[0];
  let maxVal = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < minVal) minVal = nums[i];
    if (nums[i] > maxVal) maxVal = nums[i];
  }

  const range = maxVal - minVal + 1;
  const count = new Int32Array(range);

  // 1. 偏移计数：val -> val - minVal
  for (let i = 0; i < nums.length; i++) {
    count[nums[i] - minVal]++;
  }

  // 2. 按下标顺序还原结果数组
  const res = new Array(nums.length);
  let write = 0;
  for (let offset = 0; offset < range; offset++) {
    let freq = count[offset];
    const value = offset + minVal;
    while (freq > 0) {
      res[write++] = value;
      freq--;
    }
  }
  return res;
}

// 运行演示与自测断言
const scores = [92, 85, 100, 85, 76, 92, 60];
console.log("考试分数排序:", countingSortBasic(scores));

const negativeAndShifted = [-8, -2, 0, 5, -8, 3];
const highBase = [100005, 100001, 100003, 100001];
const ok =
  JSON.stringify(countingSortBasic(scores)) === JSON.stringify([60, 76, 85, 85, 92, 92, 100]) &&
  JSON.stringify(countingSortBasic(negativeAndShifted)) === JSON.stringify([-8, -8, -2, 0, 3, 5]) &&
  JSON.stringify(countingSortBasic(highBase)) === JSON.stringify([100001, 100001, 100003, 100005]) &&
  JSON.stringify(countingSortBasic([])) === JSON.stringify([]);
console.log(ok ? "✅ 范围偏移计数排序全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function countingSortBasic(nums: number[]): number[] {
  if (nums.length <= 1) return [...nums];
  let minVal = nums[0];
  let maxVal = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < minVal) minVal = nums[i];
    if (nums[i] > maxVal) maxVal = nums[i];
  }

  const range = maxVal - minVal + 1;
  const count = new Int32Array(range);
  for (const x of nums) count[x - minVal]++;

  const res: number[] = new Array(nums.length);
  let write = 0;
  for (let offset = 0; offset < range; offset++) {
    for (let c = count[offset]; c > 0; c--) {
      res[write++] = offset + minVal;
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class CountingSortBasic {
    public static int[] countingSort(int[] nums) {
        if (nums.length <= 1) return nums.clone();
        int minVal = nums[0], maxVal = nums[0];
        for (int x : nums) {
            if (x < minVal) minVal = x;
            if (x > maxVal) maxVal = x;
        }

        int[] count = new int[maxVal - minVal + 1];
        for (int x : nums) count[x - minVal]++;

        int[] res = new int[nums.length];
        int write = 0;
        for (int offset = 0; offset < count.length; offset++) {
            int val = offset + minVal;
            for (int c = count[offset]; c > 0; c--) {
                res[write++] = val;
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
#include <algorithm>
#include <vector>

std::vector<int> countingSortBasic(const std::vector<int>& nums) {
    if (nums.size() <= 1) return nums;
    auto [minIt, maxIt] = std::minmax_element(nums.begin(), nums.end());
    int minVal = *minIt, maxVal = *maxIt;
    std::vector<int> count(maxVal - minVal + 1, 0);

    for (int x : nums) count[x - minVal]++;

    std::vector<int> res;
    res.reserve(nums.size());
    for (size_t offset = 0; offset < count.size(); ++offset) {
        res.insert(res.end(), count[offset], static_cast<int>(offset) + minVal);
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

func countingSortBasic(nums []int) []int {
	if len(nums) <= 1 {
		return append([]int(nil), nums...)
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

	count := make([]int, maxVal-minVal+1)
	for _, x := range nums {
		count[x-minVal]++
	}

	res := make([]int, 0, len(nums))
	for offset, freq := range count {
		val := offset + minVal
		for c := 0; c < freq; c++ {
			res = append(res, val)
		}
	}
	return res
}

func main() {
	fmt.Println(countingSortBasic([]int{-8, -2, 0, 5, -8, 3}))
}
```

</details>


基础偏移版排纯数字已经干净利落，但面对带业务字段的对象数组（比如按分数排序同时保留学生姓名与原始先后顺序），就必须请出前缀和加倒序回填的完全体版本。

### 2、再升级成前缀和倒序回填的稳定对象版

我们在代码里专门传入了同分记录（比如两名 `90` 分、两名 `92` 分的同学），并在自测断言里严格校验同分同学的姓名顺序是否与原数组完全一致，让你一眼验证倒序回填的稳定性威力。

#### 💻 稳定对象版计数排序（前缀和 + 倒序回填）

<details open>
<summary><b>Python</b></summary>

```python
from typing import Callable, List, TypeVar

T = TypeVar("T")


def stable_counting_sort(records: List[T], key_fn: Callable[[T], int]) -> List[T]:
    if len(records) <= 1:
        return records[:]
    keys = [key_fn(item) for item in records]
    min_key, max_key = min(keys), max(keys)
    prefix = [0] * (max_key - min_key + 1)

    for k in keys:
        prefix[k - min_key] += 1
    for i in range(1, len(prefix)):
        prefix[i] += prefix[i - 1]

    out: List[T] = [records[0]] * len(records)
    # 倒序扫描确保同键元素稳定
    for i in range(len(records) - 1, -1, -1):
        offset = keys[i] - min_key
        prefix[offset] -= 1
        out[prefix[offset]] = records[i]
    return out
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 稳定版计数排序：按整数键对对象数组排序，严格保留相等键的原始先后顺序
function stableCountingSortByKey(records, getKey) {
  if (records.length <= 1) return records.slice();

  let minKey = getKey(records[0]);
  let maxKey = minKey;
  for (let i = 1; i < records.length; i++) {
    const k = getKey(records[i]);
    if (k < minKey) minKey = k;
    if (k > maxKey) maxKey = k;
  }

  const range = maxKey - minKey + 1;
  const prefix = new Int32Array(range);

  // 1. 统计每个键的出现频次
  for (let i = 0; i < records.length; i++) {
    prefix[getKey(records[i]) - minKey]++;
  }

  // 2. 原地累加前缀和：prefix[offset] 表示 <= 该键的元素总数（右边界 + 1）
  for (let i = 1; i < range; i++) {
    prefix[i] += prefix[i - 1];
  }

  // 3. 倒序扫描原数组回填，保证同键记录维持原有先后次序
  const out = new Array(records.length);
  for (let i = records.length - 1; i >= 0; i--) {
    const item = records[i];
    const offset = getKey(item) - minKey;
    const pos = --prefix[offset];
    out[pos] = item;
  }
  return out;
}

// 运行演示与稳定性校验
const students = [
  { score: 92, name: "小鱼" },
  { score: 90, name: "阿星" },
  { score: 92, name: "老王" },
  { score: 89, name: "小李" },
  { score: 90, name: "小陈" },
];
const sorted = stableCountingSortByKey(students, (s) => s.score);
console.log("稳定排序结果:", sorted.map((s) => s.score + ":" + s.name).join(" -> "));

const namesOrder = sorted.map((s) => s.name);
const ok = JSON.stringify(namesOrder) === JSON.stringify(["小李", "阿星", "小陈", "小鱼", "老王"]);
console.log(ok ? "✅ 前缀和倒序回填稳定计数排序自测通过" : "❌ 稳定性校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function stableCountingSortByKey<T>(records: T[], getKey: (item: T) => number): T[] {
  if (records.length <= 1) return [...records];

  let minKey = getKey(records[0]);
  let maxKey = minKey;
  for (let i = 1; i < records.length; i++) {
    const k = getKey(records[i]);
    if (k < minKey) minKey = k;
    if (k > maxKey) maxKey = k;
  }

  const range = maxKey - minKey + 1;
  const prefix = new Int32Array(range);
  for (const item of records) prefix[getKey(item) - minKey]++;
  for (let i = 1; i < range; i++) prefix[i] += prefix[i - 1];

  const out: T[] = new Array(records.length);
  for (let i = records.length - 1; i >= 0; i--) {
    const item = records[i];
    out[--prefix[getKey(item) - minKey]] = item;
  }
  return out;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.function.ToIntFunction;

public class StableCountingSort {
    public static <T> T[] sortByKey(T[] records, ToIntFunction<T> keyFn) {
        if (records.length <= 1) return records.clone();
        int minKey = keyFn.applyAsInt(records[0]);
        int maxKey = minKey;
        for (T item : records) {
            int k = keyFn.applyAsInt(item);
            if (k < minKey) minKey = k;
            if (k > maxKey) maxKey = k;
        }

        int range = maxKey - minKey + 1;
        int[] prefix = new int[range];
        for (T item : records) prefix[keyFn.applyAsInt(item) - minKey]++;
        for (int i = 1; i < range; i++) prefix[i] += prefix[i - 1];

        T[] out = records.clone();
        for (int i = records.length - 1; i >= 0; i--) {
            int offset = keyFn.applyAsInt(records[i]) - minKey;
            out[--prefix[offset]] = records[i];
        }
        return out;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <functional>
#include <vector>

template <typename T, typename KeyFn>
std::vector<T> stableCountingSort(const std::vector<T>& records, KeyFn keyFn) {
    if (records.size() <= 1) return records;
    int minKey = keyFn(records[0]), maxKey = minKey;
    for (const auto& item : records) {
        int k = keyFn(item);
        minKey = std::min(minKey, k);
        maxKey = std::max(maxKey, k);
    }

    int range = maxKey - minKey + 1;
    std::vector<int> prefix(range, 0);
    for (const auto& item : records) prefix[keyFn(item) - minKey]++;
    for (int i = 1; i < range; ++i) prefix[i] += prefix[i - 1];

    std::vector<T> out(records.size());
    for (int i = static_cast<int>(records.size()) - 1; i >= 0; --i) {
        int offset = keyFn(records[i]) - minKey;
        out[--prefix[offset]] = records[i];
    }
    return out;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

type Student struct {
	Score int
	Name  string
}

func stableCountingSort(records []Student) []Student {
	if len(records) <= 1 {
		return append([]Student(nil), records...)
	}
	minKey, maxKey := records[0].Score, records[0].Score
	for _, r := range records[1:] {
		if r.Score < minKey {
			minKey = r.Score
		}
		if r.Score > maxKey {
			maxKey = r.Score
		}
	}

	prefix := make([]int, maxKey-minKey+1)
	for _, r := range records {
		prefix[r.Score-minKey]++
	}
	for i := 1; i < len(prefix); i++ {
		prefix[i] += prefix[i-1]
	}

	out := make([]Student, len(records))
	for i := len(records) - 1; i >= 0; i-- {
		offset := records[i].Score - minKey
		prefix[offset]--
		out[prefix[offset]] = records[i]
	}
	return out
}

func main() {
	data := []Student{{92, "小鱼"}, {90, "阿星"}, {92, "老王"}, {89, "小李"}, {90, "小陈"}}
	fmt.Println(stableCountingSort(data))
}
```

</details>


点运行看看控制台打印的对象序列，同分记录的原始次序被原封不动地保留了下来，这也是下一节学习桶排序和基数排序最牢靠的代码模板。

## 适用边界与下一步学习路线

写工程代码之前务必记住计数排序的两条红线。第一，当值域跨度 $k$ 远远大于元素个数 $n$（比如只排 100 个分布在 `0` 到 `10^9` 之间的稀疏整数）时，千万别用计数排序，否则内存和时间都会被 $k$ 彻底拖垮，此时应切换 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [基数排序](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。第二，浮点数、高精度小数或者任意长字符串无法直接拿原值当数组下标，必须改用 [桶排序](https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或比较排序。

学完计数排序后，推荐沿着下面三条路顺滑推进。

第一步马上学习 [桶排序](https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看它如何把计数思想扩展到连续小数与均匀分布数据。

第二步顺势攻克 [基数排序](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲眼见证你刚写好的稳定计数排序如何充当内核，一口气排完上亿值域的 32 位和 64 位整数。

第三步去刷两道高频真题巩固手感，先用 [颜色分类](https://algo.codefather.cn/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 对比 0/1/2 三色计数排序与三指针原地分区，再用 [前 K 个高频元素](https://algo.codefather.cn/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会「频次当下标」的线性排序思维。

## 配套 LeetCode 真题

- [#75 颜色分类](https://leetcode.cn/problems/sort-colors/) (Medium)
- [#1122 数组的相对排序](https://leetcode.cn/problems/relative-sort-array/) (Easy)
- [#274 H 指数](https://leetcode.cn/problems/h-index/) (Medium)
- [#1051 高度检查器](https://leetcode.cn/problems/height-checker/) (Easy)

## 常见问题 (FAQ)

**Q: 为什么教科书说排序下界是 Ω(n log n)，计数排序却能跑到 O(n + k)？**

Ω(n log n) 仅仅约束「基于两两比较」的通用排序算法，因为每次比较最多提供 1 比特信息。计数排序利用了输入必须是有限范围整数的额外前提，直接通过数组下标定位，不再做元素两两比较，因此跳出了比较决策树模型的下界限制。

**Q: 计数排序能排小数（浮点数）或者负数吗？**

负数完全没问题，只需先找出最小值 minVal，把所有数值统一偏移 val - minVal 映射到非负下标即可。如果是固定小数位数（比如精确到分的金额 12.34 元），可以先乘以 100 转成整数再用计数排序；但如果是一般任意精度浮点数，无法直接当数组下标，需要改用桶排序或通用比较排序。

**Q: 如果只排纯整数数组不带附加对象，还需要写前缀和和倒序回填吗？**

排纯整数时，相同的数字彼此完全无法区分，稳定性没有意义，统计完 count 频次数组后直接两层循环按次数依次写回原数组最简洁省内存。但只要涉及对象数组按属性排序，或者作为基数排序的按位子过程，就必须使用前缀和配合倒序回填保证稳定。

**Q: 在真实项目里，值域跨度 k 大到什么程度就不应该再用计数排序了？**

工程经验上，当 k <= 10 * n 且计数数组占用内存可控（例如几十万到百万级以内）时，计数排序的线性速度和缓存连续性往往远胜快速排序。一旦 k 明显大于 n log n 或者动辄上千万导致大块连续内存申请与清零耗时剧增，就应该果断切换成基数排序或快速排序。

**Q: 计数排序、哈希表频次统计和位图（BitSet）排序有什么联系？**

计数排序可以看成用连续数组实现的极速版「值到频次映射」，省去了哈希计算和冲突处理，天然自带按键有序。如果所有待排整数保证互不重复（每个数最多出现 0 次或 1 次），把计数数组的每个 32 位整数格子压缩成 1 个比特位，就进化成了极致省内存的位图（BitSet）排序，内存用量瞬间缩小 32 倍。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

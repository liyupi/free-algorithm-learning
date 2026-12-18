# 最大子数组（分治法） (Maximum Subarray (D&C))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最大子数组（分治法）把连续数组从中间一分为二，将全局最优连续子数组拆成「全在左半边」「全在右半边」与「横跨中点」三种情形分别求解并取最大值。

基础跨中点扫描版运行在 O(n log n) 时间和 O(log n) 栈空间；一旦为每个子区间补上「区间总和、最大前缀和、最大后缀和、最大子段和」四个汇总字段，合并就能一步降到 O(1)，不仅让建树求解提速到 O(n)，更直接打通了线段树在线动态区间查询与分布式并行归约。

金融量化任意时间窗收益回测、大数据集群并行峰值统计和基因序列高富集片段定位都在使用这套合并模型。初学者最需要记住的核心直觉就是「跨中点子数组等于左半最大后缀拼接右半最大前缀」，以及分治版相对于单向 Kadane 的真正价值在于任意区间的可合并性与并行扩展力。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(n log n)` | `O(log n)` | `O(n log n)` |

![最大子数组（分治法） Whiteboard Diagram](../../../../assets/whiteboard/maximumSubarray-zh.jpg)

## 从九天净增数据看懂跨中点难题

鱼皮拉出了编程导航连续 9 天的净增会员波动账单，有的日子活动爆发净增不少，有的日子自然到期出现负数，记成数组 `[-2, 1, -3, 4, -1, 2, 1, -5, 4]`。

现在想挑出**连续不断的一段日子**（至少包含 1 天），让这段时间累计净增总和最大。

如果拿最老实的双重循环枚举所有起止区间，时间复杂度是 $O(n^2)$。学过 [Kadane 最大子数组和](https://algo.codefather.cn/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的同学可能会立刻举手提问，既然 Kadane 写 5 行循环就能在 $O(n)$ 时间、$O(1)$ 空间内轻松拿下，为什么 LeetCode 53 进阶追问和《算法导论》还要郑重其事地专门讲一遍分治法呢？

先卖个超级实用的关子。单向扫一遍的 Kadane 只能回答「整段静态数组」这一个问题；可一旦你的业务升级成「支持几百台机器同时算」或者「支持随时修改某一天数据，并在 $O(\log n)$ 内查任意第 `L` 天到第 `R` 天的最大连续涨幅」，单向 Kadane 会立刻抓瞎，唯有分治的合并思想能稳稳接住全场！

## 分治拆解的三分天下骨架

按 [分治算法思想](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的老规矩，我们把当前闭区间 `[left, right]` 从正中下标 `mid = left + ((right - left) >> 1)` 一刀劈成左半段 `[left, mid]` 和右半段 `[mid + 1, right]`。

想一想，不管全局最优的连续子数组藏在哪个角落，它的位置都逃不出以下三种可能。

1. **完全躲在左半段 `[left, mid]` 内部**，直接通过递归拿到 `leftMax`。
2. **完全躲在右半段 `[mid + 1, right]` 内部**，直接通过递归拿到 `rightMax`。
3. **正好横跨在中点 `mid` 与 `mid + 1` 这道分界线上**，也就是说它必须紧紧攥住 `arr[mid]` 并向左边延伸一段，同时紧紧攥住 `arr[mid + 1]` 并向右边延伸一段！

注意第三种情况里那个极其省心的拆分性质。既然跨中点子数组必须同时包含 `arr[mid]` 和 `arr[mid + 1]`，那它左边能贡献的最大分数和右边能贡献的最大分数是**彻底互不干扰**的！我们只需从 `mid` 倒着往 `left` 扫一遍找出「以 `mid` 结尾的最大后缀和」`leftSuffixMax`，再从 `mid + 1` 顺着往 `right` 扫一遍找出「以 `mid + 1` 开头的最大前缀和」`rightPrefixMax`，把两者加在一起就是跨中点冠军 `crossMax`。

汇总取三者最大值 `max(leftMax, rightMax, crossMax)`，当区间缩到只剩 1 个元素 `left === right` 时直接返回 `arr[left]`，一整套分治骨架瞬间成型！

## 手算一次跨中点反超全过程

我们把开头那组经典数据 `[-2, 1, -3, 4, -1, 2, 1, -5, 4]`（下标 `0..8`）放上白板，在顶层 `mid = 4` 处劈开，亲眼看一遍跨中点子数组是怎么绝杀左右两半的。

![从中点 mid 向左扫描最大后缀与从 mid+1 向右扫描最大前缀拼接跨界最优](../../../../assets/whiteboard/maximumSubarray-crossing-scan-zh.jpg)

| 候选分支 | 对应区间与扫描过程 | 最优子数组 | 分支得分 |
| --- | --- | --- | --- |
| 左半最优 `leftMax` | 递归求解 `[-2, 1, -3, 4, -1]` | `[4]` | `4` |
| 右半最优 `rightMax` | 递归求解 `[2, 1, -5, 4]` | `[4]` | `4` |
| 跨中点左翼 `leftSuffixMax` | 从 `mid = 4` 向左累加：`-1` → `3` → `0` → `1` → `-1` | `[4, -1]` | `3` |
| 跨中点右翼 `rightPrefixMax` | 从 `mid + 1 = 5` 向右累加：`2` → `3` → `-2` → `2` | `[2, 1]` | `3` |
| 跨中点合体 `crossMax` | 左右两翼拼接 `3 + 3` | `[4, -1, 2, 1]` | `6` |

你看，左半边单打独斗最高只有 `4`，右半边单打独斗最高也只有 `4`，可一旦沿着中点缝线左右拼接，`[4, -1]` 加上 `[2, 1]` 瞬间轰出全场最高分 `6`！

顺手算一下这套基础分治的复杂度。每层拆成 2 个半长子问题，跨中点向左向右加起来正好扫完当前区间的 $n$ 个元素，递推式为 $T(n) = 2T(n / 2) + O(n)$。套用主定理，属于每层打平的经典情况，总时间复杂度为 $O(n \log n)$，递归栈空间为 $O(\log n)$。

## 用四元组把分治提速到线性并接上线段树

走到这里，真正让面试官眼前一亮的压轴戏才刚刚开场。

![左右子区间四元组摘要经 O(1) 结合律合并直通线段树与并行归约](../../../../assets/whiteboard/maximumSubarray-segment-info-zh.jpg)

刚才基础版之所以慢在 $O(n \log n)$，纯粹是因为左右子问题太「抠门」了，只肯往回交一个 `bestSum`，逼着父节点每一层都得重新从中间往两边花 $O(n)$ 跑一趟循环！

如果让每个子区间在向上汇报时，顺手打包递回一个包含 **4 个数字的状态结构体**（通常叫 `Status` 或 `SegmentInfo`），奇迹立刻发生。

- `total` 表示整个区间所有元素的总和。
- `lMax` 表示必须紧贴区间最左端点的最大前缀和。
- `rMax` 表示必须紧贴区间最右端点的最大后缀和。
- `mMax` 表示整个区间内部的最大连续子数组和。

现在手头拿到左孩子 `L` 和右孩子 `R` 各自的四元组，想合成父区间 `P`，**连一行循环都不用写**，只需要 4 条严格 $O(1)$ 的结合律公式！

$$\begin{aligned}
P.\text{total} &= L.\text{total} + R.\text{total} \\
P.\text{lMax} &= \max(L.\text{lMax},\; L.\text{total} + R.\text{lMax}) \\
P.\text{rMax} &= \max(R.\text{rMax},\; R.\text{total} + L.\text{rMax}) \\
P.\text{mMax} &= \max(L.\text{mMax},\; R.\text{mMax},\; L.\text{rMax} + R.\text{lMax})
\end{aligned}$$

细品一下这四行公式的严密程度。父区间的最大前缀 `P.lMax` 要么直接止步于左半段内部（`L.lMax`），要么一口气吃掉整个左半段再接上右半段的最大前缀（`L.total + R.lMax`）；父区间的跨中点最大和，正好就是 `L.rMax + R.lMax`！

**把跨中点扫描换成四元组 $O(1)$ 合并后，递推式瞬间变成 $T(n) = 2T(n / 2) + O(1)$，按主定理总时间直接降到严格 $O(n)$！**

更重要的是，这四行合并函数天然满足**结合律**，直接把它塞进 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的 `pushUp` 节点上传函数里，我们就能在 $O(\log n)$ 时间内任意单点修改数组里的某个值，并在 $O(\log n)$ 时间内瞬间查询任意区间 `[L, R]` 里的最大连续子数组和！

| 解法对比 | 全数组时间 | 额外空间 | 支持任意 `[L, R]` 动态区间查改 | 支持多机并行归约 |
| --- | --- | --- | --- | --- |
| 暴力双重循环 | $O(n^2)$ | $O(1)$ | 不适用 | 一般 |
| [Kadane 算法](https://algo.codefather.cn/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(n)$ | $O(1)$ | 不支持（每次需重扫） | 难并行（强串行依赖） |
| [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 减最小前缀 | $O(n)$ | $O(1)$ | 不支持单点更新 | 需先并行前缀扫描 |
| 经典跨中点分治 | $O(n \log n)$ | $O(\log n)$ | 仅支持静态整体 | 支持分治并行 |
| 四元组分治 + [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 建树 $O(n)$ | 树 $O(n)$ / 递归 $O(\log n)$ | 原生 $O(\log n)$ 查改 | 完美支持（仅传 4 个数） |

## 真实工程里的四个最大子数组战场

把这套四元组分治合并思维带出刷题网站，你会发现它在四个企业级场景里简直是降维打击。

第一个战场是**金融量化交易与监控大盘的任意区间回测**。研究员在回测某只股票十年的逐日收益率时，需要反复拉取任意起止日期 `[startDate, endDate]` 内的「最大连续盈利波段」和「最大连续回撤（把数值全取负号即转化为最大子数组）」，而且遇到复权修正时要实时刷新局部数据。把四元组分治放进线段树，上百万次区间查询全都是微秒级响应。

第二个战场是**分布式集群并行计算百亿条流量日志峰值**。假设要把 100 亿条按分钟记录的业务净增日志交给 200 台计算节点统计全局最大连续涨幅。Kadane 算法必须从第 1 条严格串行算到第 100 亿条，根本吃不满多机算力；采用四元组分治归约后，每台机器各自算完本地分片，只需通过网络传回区区 4 个整数 `(total, lMax, rMax, mMax)`，协调节点几微秒就能无损拼出全局精确答案。

第三个战场是**生物信息学 DNA 序列高富集片段搜索**。分析长达数亿碱基对的染色体序列时，科学家把目标碱基（如 C、G）赋正权重、其他碱基赋负权重，通过并行分治快速定位得分最高的连续高 GC 含量基因片段。

第四个战场是**计算机视觉与信号能量窗探测**。在雷达回波一维信号或灰度二维图像里寻找能量最集中的连续子区段或最大子矩阵时，降维压缩后的行向量同样可以直接套用四元组分治做高速并行归约。

## 分治法、Kadane 和前缀和怎么选

面试里碰到最大子数组和（LeetCode 53）时，最加分的回答策略是**先交出最简答案，再主动亮出分治格局**。

如果题目只要求针对一个不变的静态数组算一次全局最大和，直接默写 5 行 [Kadane 最大子数组和](https://algo.codefather.cn/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 即可，时间 $O(n)$、空间 $O(1)$、代码零冗余；你也可以用 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 顺着记录「当前位置之前的最小前缀和」，用 `curPrefix - minPrefix` 同样在 $O(n)$ 内解出。

一旦面试官顺势追问「如果这道题的数组有十亿长分布在 100 台机器上怎么办」或者「如果会有十万次动态单点修改加上任意区间最大子数组查询怎么办」，立刻把四元组分治和 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的 `pushUp` 合并公式拍在白板上，直接稳稳拿下进阶加分。

## 动手实现经典分治版与四元组线段树合并版

下面两份可运行实验台完整展示从经典 $O(n \log n)$ 跨中点扫描到 $O(n)$ 四元组结合律合并的进化过程，并专门加入了「全负数数组」和「单元素数组」等高频踩坑测试样例。

### 1、先写经典跨中点扫描分治版

写跨中点扫描时有一个新手极易栽跟头的细节。初始化 `leftSuffixMax` 和 `rightPrefixMax` 时，**绝对不能初始化成 `0`**，必须初始化成负无穷（`-Infinity` / `INT_MIN`）！否则遇上全负数数组 `[-5, -2, -8]` 时，`0` 会把真正的合法最大值 `-2` 吞掉，返回错误的 `0`。下面这份代码还顺手记下了最优起止下标 `[start, end]`，方便直观核对。

#### 💻 经典分治版最大子数组和（O(n log n) 含起止下标）

<details open>
<summary><b>Python</b></summary>

```python
def max_subarray_dc(nums: list[int]) -> tuple[int, int, int]:
    def max_crossing(left: int, mid: int, right: int) -> tuple[int, int, int]:
        left_best = float("-inf")
        acc = 0
        best_l = mid
        for i in range(mid, left - 1, -1):
            acc += nums[i]
            if acc > left_best:
                left_best = acc
                best_l = i

        right_best = float("-inf")
        acc = 0
        best_r = mid + 1
        for j in range(mid + 1, right + 1):
            acc += nums[j]
            if acc > right_best:
                right_best = acc
                best_r = j
        return int(left_best + right_best), best_l, best_r

    def solve(left: int, right: int) -> tuple[int, int, int]:
        if left == right:
            return nums[left], left, right
        mid = (left + right) // 2
        left_res = solve(left, mid)
        right_res = solve(mid + 1, right)
        cross_res = max_crossing(left, mid, right)
        return max(left_res, right_res, cross_res, key=lambda x: x[0])

    return solve(0, len(nums) - 1)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 经典分治版：拆成左半最优、右半最优、跨中点最优三者取大
function maxSubArrayDC(nums) {
  if (nums.length === 0) throw new Error("数组不能为空");

  function maxCrossing(left, mid, right) {
    // 必须初始化为 -Infinity，严防全负数数组被 0 误覆盖
    let leftBest = -Infinity;
    let acc = 0;
    let bestL = mid;
    for (let i = mid; i >= left; i--) {
      acc += nums[i];
      if (acc > leftBest) {
        leftBest = acc;
        bestL = i;
      }
    }

    let rightBest = -Infinity;
    acc = 0;
    let bestR = mid + 1;
    for (let j = mid + 1; j <= right; j++) {
      acc += nums[j];
      if (acc > rightBest) {
        rightBest = acc;
        bestR = j;
      }
    }
    return { sum: leftBest + rightBest, start: bestL, end: bestR };
  }

  function solve(left, right) {
    if (left === right) {
      return { sum: nums[left], start: left, end: right };
    }
    const mid = left + Math.floor((right - left) / 2);
    const leftRes = solve(left, mid);
    const rightRes = solve(mid + 1, right);
    const crossRes = maxCrossing(left, mid, right);

    let best = leftRes;
    if (rightRes.sum > best.sum) best = rightRes;
    if (crossRes.sum > best.sum) best = crossRes;
    return best;
  }

  return solve(0, nums.length - 1);
}

const r1 = maxSubArrayDC([-2, 1, -3, 4, -1, 2, 1, -5, 4]);
const r2 = maxSubArrayDC([-8, -3, -6, -2, -5]);
const r3 = maxSubArrayDC([7]);

console.log("经典样例:", JSON.stringify(r1));
console.log("全负数样例:", JSON.stringify(r2));
console.log("单元素样例:", JSON.stringify(r3));

const ok =
  r1.sum === 6 && r1.start === 3 && r1.end === 6 &&
  r2.sum === -2 && r2.start === 3 && r2.end === 3 &&
  r3.sum === 7;
console.log(ok ? "✅ 经典跨中点分治最大子数组自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface SubarrayResult {
  sum: number;
  start: number;
  end: number;
}

export function maxSubArrayDC(nums: number[]): SubarrayResult {
  const maxCrossing = (left: number, mid: number, right: number): SubarrayResult => {
    let leftBest = -Infinity;
    let acc = 0;
    let bestL = mid;
    for (let i = mid; i >= left; i--) {
      acc += nums[i];
      if (acc > leftBest) {
        leftBest = acc;
        bestL = i;
      }
    }
    let rightBest = -Infinity;
    acc = 0;
    let bestR = mid + 1;
    for (let j = mid + 1; j <= right; j++) {
      acc += nums[j];
      if (acc > rightBest) {
        rightBest = acc;
        bestR = j;
      }
    }
    return { sum: leftBest + rightBest, start: bestL, end: bestR };
  };

  const solve = (left: number, right: number): SubarrayResult => {
    if (left === right) return { sum: nums[left], start: left, end: right };
    const mid = left + Math.floor((right - left) / 2);
    const a = solve(left, mid);
    const b = solve(mid + 1, right);
    const c = maxCrossing(left, mid, right);
    let best = a;
    if (b.sum > best.sum) best = b;
    if (c.sum > best.sum) best = c;
    return best;
  };

  return solve(0, nums.length - 1);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MaxSubarrayDC {
    public static int maxSubArray(int[] nums) {
        return solve(nums, 0, nums.length - 1);
    }

    private static int solve(int[] nums, int left, int right) {
        if (left == right) return nums[left];
        int mid = left + (right - left) / 2;
        int leftMax = solve(nums, left, mid);
        int rightMax = solve(nums, mid + 1, right);
        int crossMax = maxCrossing(nums, left, mid, right);
        return Math.max(Math.max(leftMax, rightMax), crossMax);
    }

    private static int maxCrossing(int[] nums, int left, int mid, int right) {
        int leftBest = Integer.MIN_VALUE, acc = 0;
        for (int i = mid; i >= left; i--) {
            acc += nums[i];
            leftBest = Math.max(leftBest, acc);
        }
        int rightBest = Integer.MIN_VALUE;
        acc = 0;
        for (int j = mid + 1; j <= right; j++) {
            acc += nums[j];
            rightBest = Math.max(rightBest, acc);
        }
        return leftBest + rightBest;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <limits>
#include <vector>

int maxCrossing(const std::vector<int>& nums, int left, int mid, int right) {
    int leftBest = std::numeric_limits<int>::min(), acc = 0;
    for (int i = mid; i >= left; --i) {
        acc += nums[i];
        leftBest = std::max(leftBest, acc);
    }
    int rightBest = std::numeric_limits<int>::min();
    acc = 0;
    for (int j = mid + 1; j <= right; ++j) {
        acc += nums[j];
        rightBest = std::max(rightBest, acc);
    }
    return leftBest + rightBest;
}

int solveMaxSubarray(const std::vector<int>& nums, int left, int right) {
    if (left == right) return nums[left];
    int mid = left + (right - left) / 2;
    int l = solveMaxSubarray(nums, left, mid);
    int r = solveMaxSubarray(nums, mid + 1, right);
    int c = maxCrossing(nums, left, mid, right);
    return std::max({l, r, c});
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package divideconquer

import "math"

func MaxSubArrayDC(nums []int) int {
	var solve func(int, int) int
	solve = func(left, right int) int {
		if left == right {
			return nums[left]
		}
		mid := left + (right-left)/2
		lMax := solve(left, mid)
		rMax := solve(mid+1, right)

		leftBest, acc := math.MinInt, 0
		for i := mid; i >= left; i-- {
			acc += nums[i]
			if acc > leftBest {
				leftBest = acc
			}
		}
		rightBest := math.MinInt
		acc = 0
		for j := mid + 1; j <= right; j++ {
			acc += nums[j]
			if acc > rightBest {
				rightBest = acc
			}
		}
		best := lMax
		if rMax > best {
			best = rMax
		}
		if leftBest+rightBest > best {
			best = leftBest + rightBest
		}
		return best
	}
	return solve(0, len(nums)-1)
}
```

</details>


### 2、再升级成四元组结合律合并版

接着看只需要 4 个状态字段的升级版。合并函数 `mergeInfo(L, R)` 只有短短 6 行，它既是严格 $O(n)$ 建树求解的核心，也是把算法直接推广到线段树区间查询和 MapReduce 集群并行的万能胶水。我们在自测里还特地模拟了「把数组任意切成 3 台机器分片各自算完再归约」的场景，验证结果和整表计算分毫不差。

#### 💻 四元组结合律分治版（O(n) 与线段树 / 分布式分片归约同源）

<details open>
<summary><b>Python</b></summary>

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class SegmentInfo:
    total: int
    l_max: int
    r_max: int
    m_max: int

def merge_info(left: SegmentInfo, right: SegmentInfo) -> SegmentInfo:
    return SegmentInfo(
        total=left.total + right.total,
        l_max=max(left.l_max, left.total + right.l_max),
        r_max=max(right.r_max, right.total + left.r_max),
        m_max=max(left.m_max, right.m_max, left.r_max + right.l_max),
    )

def max_subarray_optimal_dc(nums: list[int]) -> int:
    def build(lo: int, hi: int) -> SegmentInfo:
        if lo == hi:
            v = nums[lo]
            return SegmentInfo(v, v, v, v)
        mid = (lo + hi) // 2
        return merge_info(build(lo, mid), build(mid + 1, hi))

    return build(0, len(nums) - 1).m_max
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// O(1) 结合律合并函数：既支持 O(n) 分治求解，又可直接接入线段树与分布式 Reduce
function mergeInfo(L, R) {
  return {
    total: L.total + R.total,
    lMax: Math.max(L.lMax, L.total + R.lMax),
    rMax: Math.max(R.rMax, R.total + L.rMax),
    mMax: Math.max(L.mMax, R.mMax, L.rMax + R.lMax),
  };
}

function buildInfo(nums, left, right) {
  if (left === right) {
    const v = nums[left];
    return { total: v, lMax: v, rMax: v, mMax: v };
  }
  const mid = left + Math.floor((right - left) / 2);
  const L = buildInfo(nums, left, mid);
  const R = buildInfo(nums, mid + 1, right);
  return mergeInfo(L, R);
}

function maxSubArrayOptimalDC(nums) {
  return buildInfo(nums, 0, nums.length - 1).mMax;
}

const data = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
const fullAns = maxSubArrayOptimalDC(data);

// 模拟分布式 3 台机器分片各自独立归约，协调节点只靠 4 个整数合并
const shard1 = buildInfo(data, 0, 2); // [-2, 1, -3]
const shard2 = buildInfo(data, 3, 5); // [4, -1, 2]
const shard3 = buildInfo(data, 6, 8); // [1, -5, 4]
const distributed = mergeInfo(mergeInfo(shard1, shard2), shard3);
const allNeg = maxSubArrayOptimalDC([-9, -4, -12, -2]);

console.log("整数组 O(n) 分治结果:", fullAns);
console.log("3 节点分片归约摘要:", JSON.stringify(distributed));
console.log("全负数数组结果:", allNeg);

const ok =
  fullAns === 6 &&
  distributed.mMax === 6 &&
  distributed.total === 1 &&
  allNeg === -2;
console.log(ok ? "✅ 四元组结合律分治与分片归约校验全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface SegmentInfo {
  total: number;
  lMax: number;
  rMax: number;
  mMax: number;
}

export function mergeInfo(L: SegmentInfo, R: SegmentInfo): SegmentInfo {
  return {
    total: L.total + R.total,
    lMax: Math.max(L.lMax, L.total + R.lMax),
    rMax: Math.max(R.rMax, R.total + L.rMax),
    mMax: Math.max(L.mMax, R.mMax, L.rMax + R.lMax),
  };
}

export function maxSubArrayOptimalDC(nums: number[]): number {
  const build = (left: number, right: number): SegmentInfo => {
    if (left === right) {
      const v = nums[left];
      return { total: v, lMax: v, rMax: v, mMax: v };
    }
    const mid = left + Math.floor((right - left) / 2);
    return mergeInfo(build(left, mid), build(mid + 1, right));
  };
  return build(0, nums.length - 1).mMax;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MaxSubarraySegmentInfo {
    static class Info {
        int total, lMax, rMax, mMax;
        Info(int total, int lMax, int rMax, int mMax) {
            this.total = total;
            this.lMax = lMax;
            this.rMax = rMax;
            this.mMax = mMax;
        }
    }

    static Info merge(Info L, Info R) {
        int total = L.total + R.total;
        int lMax = Math.max(L.lMax, L.total + R.lMax);
        int rMax = Math.max(R.rMax, R.total + L.rMax);
        int mMax = Math.max(Math.max(L.mMax, R.mMax), L.rMax + R.lMax);
        return new Info(total, lMax, rMax, mMax);
    }

    static Info build(int[] nums, int left, int right) {
        if (left == right) {
            int v = nums[left];
            return new Info(v, v, v, v);
        }
        int mid = left + (right - left) / 2;
        return merge(build(nums, left, mid), build(nums, mid + 1, right));
    }

    public static int maxSubArray(int[] nums) {
        return build(nums, 0, nums.length - 1).mMax;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

struct SegmentInfo {
    int total, lMax, rMax, mMax;
};

SegmentInfo mergeInfo(const SegmentInfo& L, const SegmentInfo& R) {
    return {
        L.total + R.total,
        std::max(L.lMax, L.total + R.lMax),
        std::max(R.rMax, R.total + L.rMax),
        std::max({L.mMax, R.mMax, L.rMax + R.lMax}),
    };
}

SegmentInfo buildInfo(const std::vector<int>& nums, int left, int right) {
    if (left == right) {
        int v = nums[left];
        return {v, v, v, v};
    }
    int mid = left + (right - left) / 2;
    return mergeInfo(buildInfo(nums, left, mid), buildInfo(nums, mid + 1, right));
}

int maxSubArrayOptimalDC(const std::vector<int>& nums) {
    return buildInfo(nums, 0, static_cast<int>(nums.size()) - 1).mMax;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package divideconquer

type SegmentInfo struct {
	Total, LMax, RMax, MMax int
}

func mergeInfo(L, R SegmentInfo) SegmentInfo {
	return SegmentInfo{
		Total: L.Total + R.Total,
		LMax:  max(L.LMax, L.Total+R.LMax),
		RMax:  max(R.RMax, R.Total+L.RMax),
		MMax:  max(L.MMax, max(R.MMax, L.RMax+R.LMax)),
	}
}

func MaxSubArrayOptimalDC(nums []int) int {
	var build func(int, int) SegmentInfo
	build = func(left, right int) SegmentInfo {
		if left == right {
			v := nums[left]
			return SegmentInfo{v, v, v, v}
		}
		mid := left + (right-left)/2
		return mergeInfo(build(left, mid), build(mid+1, right))
	}
	return build(0, len(nums)-1).MMax
}
```

</details>


点击运行体验一下，你会直观看到三台虚拟机器分别算出各自四元组后，只靠两次 `mergeInfo` 合并就直接还原出了跨分片的最优连续子数组和 `6`！

## 最大子数组家族的常见变种

吃透基础与四元组分治后，刷题和工程里还有四款高价值变种值得联动记忆。

第一种是**环形数组的最大子数组和（LC 918）**。数组首尾相连后，跨过末尾再绕回开头的最大和，等价于「整个数组总和减去中间连续最小子数组和」，不过遇到全负数数组时必须特判直接返回普通最大子数组和，防止抠掉整个数组留下空集。

第二种是**乘积最大子数组（LC 152）**。把加法换成乘法后，负负得正会让原本的最小负数瞬间翻身变成全局最大正数，因此需要同时维护当前最大值和当前最小值。

第三种是**限定长度范围 `[L, R]` 的最大子数组和**。给子数组长度加上上下限后，把问题转化为前缀和之差再配合单调队列即可在 $O(n)$ 内搞定。

第四种是**二维最大子矩阵和**。枚举上下边界行号，把中间每一列压扁成一个一维累加数组，再对这根一维数组跑最大子数组求解即可，复杂度 $O(R^2 \cdot C)$。

## 学完分治最大子数组后推荐继续学什么

趁着四元组结合律合并的直觉正清晰，按下面这条路径继续打通最划算。

第一步立刻对照阅读 [Kadane 最大子数组和](https://algo.codefather.cn/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把「单次静态 $O(n)$」和「在线动态区间 $O(\log n)$」两条主线真正融会贯通。

第二步挑战本模块压轴的几何分治经典 [平面最近点对](https://algo.codefather.cn/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看「跨中点扫描」从一维数轴跃升到二维平面窄带后如何靠鸽巢原理把内层循环锁死在常数 7 次。

第三步去站内刷两道直接关联的面试必考真题，先用 [最大子数组和](https://algo.codefather.cn/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 亲手练熟 Kadane 与分治双解法，再刷 [乘积最大子数组](https://algo.codefather.cn/problems/152-maximum-product-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固正负翻转边界。

## 配套 LeetCode 真题

- [#53 最大子数组和](https://leetcode.cn/problems/maximum-subarray/) (Medium)
- [#918 环形子数组的最大和](https://leetcode.cn/problems/maximum-sum-circular-subarray/) (Medium)
- [#152 乘积最大子数组](https://leetcode.cn/problems/maximum-product-subarray/) (Medium)
- [#1749 任意子数组和的绝对值的最大值](https://leetcode.cn/problems/maximum-absolute-sum-of-any-subarray/) (Medium)

## 常见问题 (FAQ)

**Q: 最大子数组和已经有 O(n) 的 Kadane 算法了，为什么面试还要考分治法？**

因为 LeetCode 53 原题的官方进阶追问就是「尝试使用更精妙的分治法求解」。更重要的是，分治四元组模型是线段树动态维护区间最大子段和（支持单点修改和任意区间 [L, R] 查询）以及分布式并行归约（MapReduce）的直接基石，能快速区分候选人是只会背模板还是懂工程扩展。

**Q: 分治法求最大子数组和，遇到数组元素全部都是负数时会不会算错？**

只要实现正确就完全不会算错。核心防坑点在于两点，第一，单元素终止条件直接返回 arr[left]（哪怕它是负数）；第二，扫描跨中点最大后缀和与最大前缀和时初始值必须设为负无穷（-Infinity 或 INT_MIN），绝不能设为 0，这样全负数数组就能准确挑出绝对值最小的那个单个元素。

**Q: 四元组分治版的时间复杂度为什么能从 O(n log n) 降到 O(n)？**

经典分治版每层合并都要花 O(n) 从中点往两边重新扫描，递推式 T(n) = 2T(n/2) + O(n) 得到 O(n log n)。而四元组版本让左右子区间顺带返回 total、lMax、rMax、mMax，父节点只做 4 次 O(1) 加法与取大运算就能合成结果，递推式变为 T(n) = 2T(n/2) + O(1)，由主定理即得严格 O(n)。

**Q: 子数组（Subarray）和子序列（Subsequence）有什么区别，审题搞混会怎样？**

子数组要求元素在原数组中必须连续相邻、中间不能跳过任何位置；子序列则允许跳过中间元素，只保持原有先后顺序。如果求最大子序列和，只需把数组里所有正数直接相加即可；只有要求连续的子数组，才需要考虑跨越负数去连接更大正数的权衡。

**Q: 如何用分治四元组配合线段树解决「单点修改 + 查询任意区间 [L, R] 最大子数组和」？**

在线段树的每个树节点里保存该区间对应的 (total, lMax, rMax, mMax) 四个字段。建树和单点更新沿着叶子回溯时反复调用 mergeInfo(leftChild, rightChild) 刷新父节点；查询任意区间 [L, R] 时把覆盖该区间的 O(log n) 个完整树节点按从左到右顺序依次用 mergeInfo 拼起来，最终结果的 mMax 就是精确答案，单次查改均严格 O(log n)。

**Q: 分治法能否顺便返回最大子数组对应的起止下标 [start, end]？**

完全可以。在经典跨中点扫描版里，只需在向左刷新 leftSuffixMax 时记下 bestLeft，向右刷新 rightPrefixMax 时记下 bestRight，每个递归调用统一返回 { sum, start, end } 对象，随后比较左、右、跨中点三者的 sum 返回胜出对象即可。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# Kadane 最大子数组和 (Kadane's Algorithm)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/kadane?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Kadane 算法是专门用来在含正负数的数组里寻找「最大连续子数组和」的线性动态规划算法。它用一个极其简练的决策规则，在从左到右单次扫描中实时决定是把当前元素接在前面的连续段后面，还是干脆抛弃旧段从当前位置重新开篇。

因为每个位置只做一次加法和两次比较，它的时间复杂度严格锁定在 $O(n)$，滚动变量写法的额外空间只有 $O(1)$，而且天然适配流式数据输入，不需要提前把整个数组排序或建树。

在量化金融的最大连续盈利与回撤监控、服务器性能异常窗口捕获、基因片段富集区定位，以及二维图像最大亮度子矩阵检索里，都能看到 Kadane 算法的身影。

刚接触连续子数组 DP 的同学，第一时间只要记住「前缀和变负就拖后腿，果断清空重开」这一条铁律，就能瞬间吃透转移方程，也能看清为什么必须限定状态「以当前位置结尾」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(1)` | `O(n)` |

![Kadane 最大子数组和 Whiteboard Diagram](../../../../assets/whiteboard/kadane-zh.jpg)

## 从副业小店的每日盈亏账本认清 Kadane

鱼皮和朋友合开了一家周末咖啡小摊，顺手记下了连续 9 天的每日净盈亏（单位百元），账单分别是 `[-2, 1, -3, 4, -1, 2, 1, -5, 4]`。复盘时鱼皮想知道，哪连续几天加起来赚得最多？

如果用最朴素的暴力办法，枚举所有可能的「开始日 `i`」和「结束日 `j`」逐段求和，时间复杂度会飙到 $O(n^2)$。哪怕数据量只有十万天，电脑也要硬算几十亿次。

Kadane 算法只用一趟从左到右的扫描就能把答案算出来，背后的道理和咱们平时记账一模一样。

假设你今天走到第 `i` 天，手里握着昨天算出的「以昨天结尾的最好连续收益 `cur`」。现在把今天的盈亏 `x` 摆在桌上，摆在你面前的只有两个选择。

第一种选择是**接续旧账本**，把今天的 `x` 加到旧收益后面，拿到 `cur + x`。第二种选择是**另起炉灶重开**，干脆把前面那堆账本扔掉，从今天单独重新开始算，拿到 `x`。

什么时候该扔掉旧账本？答案特别直白。只要旧账本 `cur` 已经亏成负数（`cur < 0`），留着它只会给今天拖后腿，还不如轻装上阵重开一本！反过来，只要 `cur > 0`，它就是免费送给今天的启动资金，当然要稳稳接上。

**把这句大白话翻译成数学公式，就是整套 Kadane 算法的全部灵魂。**

$$\text{cur}_i = \max(x_i, \; \text{cur}_{i-1} + x_i)$$

$$\text{best} = \max(\text{best}, \; \text{cur}_i)$$

这里藏着一个初学 DP 时极其容易忽略的建模技巧。为什么 `cur` 必须定义成「**强制以当前位置 `i` 结尾**的最大连续子数组和」，不直接定义成「前 `i` 个元素的全局最大和」？

因为题目要求子数组必须**连续不断**。如果状态里不把右端点钉死在 `i` 上，前 `i - 1` 项里的全局最大段可能早就停在很靠前的位置了，你根本没法判断今天的 `x` 能不能和它无缝拼接。加上「以 `i` 结尾」这把锁之后，相邻状态天然首尾相接，再顺手用全局变量 `best` 收集所有位置里的最高分，整道题瞬间严丝合缝。

## 手算一遍 9 天账本的接续与重开

我们把刚刚那串 9 天盈亏 `[-2, 1, -3, 4, -1, 2, 1, -5, 4]` 完整走一遍，留意每一次「重开」是如何把亏损包袱甩掉的。

![面对负数 -1 时因历史家底仍为正数 4 故继续接续，与负家底 -2 触发重开的对比](../../../../assets/whiteboard/kadane-reset-vs-extend-zh.jpg)

| 下标 `i` | 当日 `x` | 接续旧账 `cur + x` | 重开新账 `x` | 决策动作 | 更新后 `cur` | 全局最佳 `best` |
| --- | --- | --- | --- | --- | --- | --- |
| `0` | `-2` | 无前驱 | `-2` | 初始化落座 | `-2` | `-2` |
| `1` | `1` | `-2 + 1 = -1` | `1` | 旧账拖后腿，果断重开 | `1` | `1` |
| `2` | `-3` | `1 + (-3) = -2` | `-3` | 旧账为正，继续接续 | `-2` | `1` |
| `3` | `4` | `-2 + 4 = 2` | `4` | 旧账拖后腿，果断重开 | `4` | `4` |
| `4` | `-1` | `4 + (-1) = 3` | `-1` | 旧账为正，忍痛接续 | `3` | `4` |
| `5` | `2` | `3 + 2 = 5` | `2` | 旧账为正，继续接续 | `5` | `5` |
| `6` | `1` | `5 + 1 = 6` | `1` | 旧账为正，再创新高 | `6` | `6` |
| `7` | `-5` | `6 + (-5) = 1` | `-5` | 旧账仍正，留存余粮 | `1` | `6` |
| `8` | `4` | `1 + 4 = 5` | `4` | 旧账为正，继续接续 | `5` | `6` |

仔细看下标 `4`（数值 `-1`）这一步！很多同学会误以为碰到负数就应该重开，其实完全不对。下标 `4` 之前手里攥着 `4` 块钱家底，哪怕今天亏了 `1` 块，加完还剩 `3` 块正收益，正是留着这 `3` 块家底，才帮后面下标 `5` 和 `6` 冲出了全场最高 `6`（子数组 `[4, -1, 2, 1]`）。**触发重开的信号是「累加后的历史家底变成负数」，可千万别看成「当前单个元素是负数」。**

顺手把最大子数组和的四种主流解法摆在一起做个复杂度盘点。

| 解法思路 | 时间复杂度 | 额外空间复杂度 | 优势与局限 |
| --- | --- | --- | --- |
| 双层枚举子数组 | $O(n^2)$ | $O(1)$ | 最直观，大数组必然超时 |
| 前缀和减历史最小前缀 | $O(n)$ | $O(1)$ | 数学等价，容易扩展到带长度上下限约束 |
| [分治合并左右与跨中点](https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(n \log n)$ | $O(\log n)$ | 可直接升级成线段树支持高频单点修改查询 |
| Kadane 滚动动态规划 | $O(n)$ | $O(1)$ | 代码最简洁、常数最小，天然适合单趟流式处理 |

## 企业级工程里 Kadane 算法都在干什么

别看 Kadane 的核心只有短短两三行，这套「丢弃负前缀、捕获最强连续增益」的思想在真实工业界用得非常多。

第一个高频场景是**量化金融与资金曲线复盘**。策略回测平台每天都要扫描成千上万条收益率曲线，快速找出某只股票或策略历史上「收益最猛的一段连续窗口」以及「最大连续回撤区间」。只要把每日涨跌幅丢进 Kadane 就能一趟扫出最强盈利波段；把每个数字取反再跑一遍 Kadane，或者维护历史最高点，就能顺手盯住风险最大的连续亏损区间。

第二个常见场景是**线上服务异常飙升窗口定位**。在监控百万级 QPS 的接口耗时或错误率曲线时，运维团队通常会把每个时间片的指标减去正常基线值（超出基线记正数，低于基线记负数）。拿处理后的差值序列跑一趟 Kadane，就能在 $O(n)$ 时间内自动框出「累计超标最严重的那一段连续故障窗口」，帮助开发和运维第一时间锁定根因时段。

第三个经典场景是**生物信息学里的基因富集区发现**。研究人员在长达数百万碱基的 DNA 序列里寻找富含 G 和 C 碱基的功能片段时，会给 G/C 赋正分、A/T 赋负分，随后在流式扫描中用 Kadane 思路线性定位得分最高的连续基因片段，内存开销微乎其微。

第四个高阶工程场景是**二维图像与热力图的最大响应子矩阵**。当年计算机科学家 Jay Kadane 提出这个算法，最初就是为了加速布朗大学图像模式识别里的二维最大似然估计！工程上只要枚举矩形的上下两行边界，把每一列在这两行之间的像素值竖向累加压成一维数组，再直接套用一维 Kadane，就能瞬间把二维最大子矩阵的暴力 $O(m^2 n^2)$ 复杂度大幅削减到 $O(m^2 n)$。

## Kadane、滑动窗口和分治线段树怎么选

面对连续子数组问题，面试里常把 Kadane、[滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 混在一起考，其实三者的适用边界分得清清楚楚。

只要数组里**夹杂着负数**，普通滑动窗口的单调性立刻就会崩掉。比如窗口往右吃进一个负数后和反而变小了，你根本说不清该扩窗还是缩窗。这时候求最大子数组和必须请出 Kadane；如果题目问「和恰好等于 `K` 的子数组个数」，则改用前缀和配合哈希表（可以顺手复习 [前缀和 vs 差分数组](https://algo.codefather.cn/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)）。

那什么时候该放弃 $O(n)$ 的 Kadane，反而去用看起来更慢的 $O(n \log n)$ [最大子数组（分治法）](https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)？答案在于**数据是不是静态的**。如果数组只算一次，Kadane 毫无疑问最香；可如果面试官追问：「接下来会有十万次单点修改某一天盈亏，每次修改后都要立刻查任意区间 `[L, R]` 里的最大子数组和」，单趟扫一遍的 Kadane 每次都要重算 $O(n)$ 必然超时，而分治法维护的「区间和、最大前缀、最大后缀、区间最大和」四元组，正好无缝塞进 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里，实现单次 $O(\log n)$ 极速响应！

## 动手实现基础版与区间下标加环形进阶版

写 Kadane 算法最怕两件事，一是全负数数组初始化出错，二是面试官加码要求「把最优子数组的起止下标也返回」或者「把数组首尾弯成一个环」。下面我们用两份递进代码把这些坑一次性填平。

### 1、先写基础版并避开全负数初始化陷阱

新手写 Kadane 第一大丢分点，就是顺手写下 `let best = 0`。如果输入数组全是负数，比如 `[-5, -2, -8]`，正确答案明明是单个元素 `-2`（非空子数组至少包含 1 个元素），结果初始化成 `0` 后程序直接错误返回 `0`！正确习惯是**把 `cur` 和 `best` 全部初始化为 `nums[0]`**，循环从下标 `1` 开始。

#### 💻 基础版 Kadane 最大子数组和（O(n) 时间 / O(1) 空间）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def max_sub_array(nums: List[int]) -> int:
    if not nums:
        raise ValueError("nums cannot be empty")
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        if cur > best:
            best = cur
    return best


if __name__ == "__main__":
    assert max_sub_array([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == 6
    assert max_sub_array([-8, -3, -6, -2, -5]) == -2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 标准 Kadane 算法：单趟扫描求非空连续子数组最大和
function maxSubArray(nums) {
  if (nums.length === 0) throw new Error("数组不能为空");
  // 务必初始化为 nums[0]，切忌写成 0，否则全负数样例会出错
  let cur = nums[0];
  let best = nums[0];

  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    // 前面累计和 cur < 0 就拖后腿，果断从 x 重开；否则接续
    cur = Math.max(x, cur + x);
    if (cur > best) best = cur;
  }
  return best;
}

// 运行演示与自测校验
const ledger = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
const allNeg = [-8, -3, -6, -2, -5];
const single = [-7];
console.log("9 天盈亏最大连续和:", maxSubArray(ledger));
console.log("全负数数组最大连续和:", maxSubArray(allNeg));

const ok =
  maxSubArray(ledger) === 6 &&
  maxSubArray(allNeg) === -2 &&
  maxSubArray(single) === -7 &&
  maxSubArray([5, 4, -1, 7, 8]) === 23;
console.log(ok ? "✅ 基础版 Kadane 全部自测通过" : "❌ 自测失败，请检查初始化逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxSubArray(nums: number[]): number {
  if (nums.length === 0) throw new Error("Input array cannot be empty");
  let cur = nums[0];
  let best = nums[0];

  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    if (cur > best) best = cur;
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class KadaneBasic {
    public static int maxSubArray(int[] nums) {
        int cur = nums[0];
        int best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

int maxSubArray(const std::vector<int>& nums) {
    int cur = nums[0];
    int best = nums[0];
    for (size_t i = 1; i < nums.size(); ++i) {
        cur = std::max(nums[i], cur + nums[i]);
        best = std::max(best, cur);
    }
    return best;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func maxSubArray(nums []int) int {
	cur, best := nums[0], nums[0]
	for i := 1; i < len(nums); i++ {
		if cur+nums[i] > nums[i] {
			cur = cur + nums[i]
		} else {
			cur = nums[i]
		}
		if cur > best {
			best = cur
		}
	}
	return best
}
```

</details>


跑通基础版后，接下来直接面对大厂面试里最常出现的三连追问。

### 2、再升级成返回起止下标与环形数组最大和

第一个追问是**定位起止下标 `[start, end]`**。只需要多维护一个临时起点 `tempStart`，每次触发「另起炉灶重开」（`nums[i] > cur + nums[i]`）时把 `tempStart = i`；每次刷新全局最高分 `best` 时，同步锁死 `bestStart = tempStart` 和 `bestEnd = i` 就行。

![环形数组跨首尾最大子数组和等价于总和减去中间最小连续子数组和](../../../../assets/whiteboard/kadane-circular-complement-zh.jpg)

第二个追问是**环形数组最大子数组和（LeetCode 918）**。数组首尾相连后，最优子数组只可能有两种长相，要么老老实实躺在数组中间没跨过头尾（普通 Kadane 算出的 `maxSum`），要么横跨了数组头尾两端。一旦横跨头尾，意味着数组中间被抠掉的那一段恰恰是**最小连续子数组和 `minSum`**，于是跨边界最大和就等于 `totalSum - minSum`！唯一要提防的边界是**全负数数组**，此时 `totalSum === minSum` 会把整条数组全抠空导致算出空子数组 `0`，所以只要判断 `maxSum < 0` 直接返回 `maxSum` 即可。

#### 💻 进阶版返回最优子数组下标与环形数组最大和（LC 918）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Tuple


def max_sub_array_with_bounds(nums: List[int]) -> Tuple[int, int, int]:
    cur = best = nums[0]
    temp_start = start = end = 0
    for i in range(1, len(nums)):
        if nums[i] > cur + nums[i]:
            cur = nums[i]
            temp_start = i
        else:
            cur += nums[i]
        if cur > best:
            best = cur
            start, end = temp_start, i
    return best, start, end


def max_subarray_sum_circular(nums: List[int]) -> int:
    total = cur_max = max_sum = cur_min = min_sum = nums[0]
    for x in nums[1:]:
        total += x
        cur_max = max(x, cur_max + x)
        max_sum = max(max_sum, cur_max)
        cur_min = min(x, cur_min + x)
        min_sum = min(min_sum, cur_min)
    return max_sum if max_sum < 0 else max(max_sum, total - min_sum)


if __name__ == "__main__":
    assert max_sub_array_with_bounds([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == (6, 3, 6)
    assert max_subarray_sum_circular([5, -3, 5]) == 10
    assert max_subarray_sum_circular([-3, -2, -5]) == -2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 进阶 1：同步追踪最优连续子数组的起止下标 [start, end]
function maxSubArrayWithBounds(nums) {
  let cur = nums[0];
  let best = nums[0];
  let tempStart = 0;
  let start = 0;
  let end = 0;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > cur + nums[i]) {
      cur = nums[i];
      tempStart = i; // 触发重开，刷新候选起点
    } else {
      cur += nums[i];
    }
    if (cur > best) {
      best = cur;
      start = tempStart;
      end = i;
    }
  }
  return { maxSum: best, start, end, subarray: nums.slice(start, end + 1) };
}

// 进阶 2：环形数组最大子数组和（LC 918）
function maxSubarraySumCircular(nums) {
  let total = nums[0];
  let curMax = nums[0];
  let maxSum = nums[0];
  let curMin = nums[0];
  let minSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    total += x;
    curMax = Math.max(x, curMax + x);
    maxSum = Math.max(maxSum, curMax);
    curMin = Math.min(x, curMin + x);
    minSum = Math.min(minSum, curMin);
  }

  // 全负数时 total === minSum，必须直接返回 maxSum，避免选出空数组 0
  return maxSum < 0 ? maxSum : Math.max(maxSum, total - minSum);
}

// 运行演示与自测校验
const r = maxSubArrayWithBounds([-2, 1, -3, 4, -1, 2, 1, -5, 4]);
console.log("最优子数组:", r.subarray, "区间:", [r.start, r.end], "最大和:", r.maxSum);
console.log("环形 [5, -3, 5] 最大和:", maxSubarraySumCircular([5, -3, 5]));
console.log("全负环形 [-3, -2, -5] 最大和:", maxSubarraySumCircular([-3, -2, -5]));

const ok =
  r.maxSum === 6 &&
  r.start === 3 &&
  r.end === 6 &&
  maxSubarraySumCircular([5, -3, 5]) === 10 &&
  maxSubarraySumCircular([1, -2, 3, -2]) === 3 &&
  maxSubarraySumCircular([-3, -2, -5]) === -2;
console.log(ok ? "✅ 子数组区间追踪与环形 Kadane 自测全部通过" : "❌ 自测失败，请检查边界判断");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface SubarrayRangeResult {
  maxSum: number;
  start: number;
  end: number;
}

export function maxSubArrayWithBounds(nums: number[]): SubarrayRangeResult {
  let cur = nums[0];
  let best = nums[0];
  let tempStart = 0;
  let start = 0;
  let end = 0;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > cur + nums[i]) {
      cur = nums[i];
      tempStart = i;
    } else {
      cur += nums[i];
    }
    if (cur > best) {
      best = cur;
      start = tempStart;
      end = i;
    }
  }
  return { maxSum: best, start, end };
}

export function maxSubarraySumCircular(nums: number[]): number {
  let total = nums[0];
  let curMax = nums[0];
  let maxSum = nums[0];
  let curMin = nums[0];
  let minSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    total += x;
    curMax = Math.max(x, curMax + x);
    maxSum = Math.max(maxSum, curMax);
    curMin = Math.min(x, curMin + x);
    minSum = Math.min(minSum, curMin);
  }
  return maxSum < 0 ? maxSum : Math.max(maxSum, total - minSum);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class KadaneAdvanced {
    public static int[] maxSubArrayWithBounds(int[] nums) {
        int cur = nums[0], best = nums[0];
        int tempStart = 0, start = 0, end = 0;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] > cur + nums[i]) {
                cur = nums[i];
                tempStart = i;
            } else {
                cur += nums[i];
            }
            if (cur > best) {
                best = cur;
                start = tempStart;
                end = i;
            }
        }
        return new int[]{best, start, end};
    }

    public static int maxSubarraySumCircular(int[] nums) {
        int total = nums[0], curMax = nums[0], maxSum = nums[0];
        int curMin = nums[0], minSum = nums[0];
        for (int i = 1; i < nums.length; i++) {
            int x = nums[i];
            total += x;
            curMax = Math.max(x, curMax + x);
            maxSum = Math.max(maxSum, curMax);
            curMin = Math.min(x, curMin + x);
            minSum = Math.min(minSum, curMin);
        }
        return maxSum < 0 ? maxSum : Math.max(maxSum, total - minSum);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <tuple>
#include <vector>

std::tuple<int, int, int> maxSubArrayWithBounds(const std::vector<int>& nums) {
    int cur = nums[0], best = nums[0];
    int tempStart = 0, start = 0, end = 0;
    for (int i = 1; i < static_cast<int>(nums.size()); ++i) {
        if (nums[i] > cur + nums[i]) {
            cur = nums[i];
            tempStart = i;
        } else {
            cur += nums[i];
        }
        if (cur > best) {
            best = cur;
            start = tempStart;
            end = i;
        }
    }
    return {best, start, end};
}

int maxSubarraySumCircular(const std::vector<int>& nums) {
    int total = nums[0], curMax = nums[0], maxSum = nums[0];
    int curMin = nums[0], minSum = nums[0];
    for (size_t i = 1; i < nums.size(); ++i) {
        int x = nums[i];
        total += x;
        curMax = std::max(x, curMax + x);
        maxSum = std::max(maxSum, curMax);
        curMin = std::min(x, curMin + x);
        minSum = std::min(minSum, curMin);
    }
    return maxSum < 0 ? maxSum : std::max(maxSum, total - minSum);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func maxSubArrayWithBounds(nums []int) (best, start, end int) {
	cur := nums[0]
	best = nums[0]
	tempStart := 0
	for i := 1; i < len(nums); i++ {
		if nums[i] > cur+nums[i] {
			cur = nums[i]
			tempStart = i
		} else {
			cur += nums[i]
		}
		if cur > best {
			best = cur
			start = tempStart
			end = i
		}
	}
	return best, start, end
}

func maxSubarraySumCircular(nums []int) int {
	total := nums[0]
	curMax, maxSum := nums[0], nums[0]
	curMin, minSum := nums[0], nums[0]
	for i := 1; i < len(nums); i++ {
		x := nums[i]
		total += x
		if curMax+x > x {
			curMax += x
		} else {
			curMax = x
		}
		if curMax > maxSum {
			maxSum = curMax
		}
		if curMin+x < x {
			curMin += x
		} else {
			curMin = x
		}
		if curMin < minSum {
			minSum = curMin
		}
	}
	if maxSum < 0 {
		return maxSum
	}
	if total-minSum > maxSum {
		return total - minSum
	}
	return maxSum
}
```

</details>


亲手点一下「运行代码」，看看普通样例、单元素样例、全负数样例和跨首尾环形样例全部一次飘绿的爽感。

## 常见衍生变种与下一步学习路线

顺着 Kadane 往下延伸，面试高频变种还有三个值得牢记。

第一种是**乘积最大子数组（LeetCode 152）**。乘法和加法最大的区别在于「负负得正」，昨天亏得最惨的最小负数积，今天乘上一个负数瞬间就能翻身变成全场最大值！所以滚动状态不能只留一个 `curMax`，必须**同时维护 `curMax` 和 `curMin` 两个变量**，每步在 `x`、`curMax * x` 和 `curMin * x` 三者里同时刷新最大和最小。

第二种是**删除一次得到子数组最大和（LeetCode 1186）**。允许最多删掉连续段里的 1 个元素，只需把单状态扩成两个状态「还没删过元素的最大和 `noDel`」与「已经删过 1 次元素的最大和 `oneDel`」，其实就已经悄悄跨进了下一节要学的状态机 DP 大门。

第三种是**长度受限的最大子数组和**（例如子数组长度必须在 `[L, R]` 之间）。此时把问题转成前缀和 `pre[i] - pre[j]`，再用 [单调队列](https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 维护窗口 `[i - R, i - L]` 内的最小 `pre[j]`，照样 $O(n)$ 拿下。

学完 Kadane 算法后，推荐按下面这条节奏顺势推进。

第一步马上刷两道站内超高频真题，先用 [最大子数组和](https://algo.codefather.cn/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 检验你的边界写法，再刷 [乘积最大子数组](https://algo.codefather.cn/problems/152-maximum-product-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会「单状态升级双状态」的思维跨越。

第二步进入下一篇重头戏 [股票 / 状态机 DP](https://algo.codefather.cn/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把今天刚摸到门槛的多状态滚动思维彻底拉满；对区间动态修改感兴趣的同学，也可以顺带看一眼 [最大子数组（分治法）](https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 配套 LeetCode 真题

- [#53 最大子数组和](https://leetcode.cn/problems/maximum-subarray/) (Medium)
- [#918 环形子数组的最大和](https://leetcode.cn/problems/maximum-sum-circular-subarray/) (Medium)
- [#152 乘积最大子数组](https://leetcode.cn/problems/maximum-product-subarray/) (Medium)
- [#1749 任意子数组和的绝对值的最大值](https://leetcode.cn/problems/maximum-absolute-sum-of-any-subarray/) (Medium)

## 常见问题 (FAQ)

**Q: Kadane 算法到底算动态规划还是贪心算法？**

两者视角完全相通！从动态规划视角看，它是状态 dp[i] = max(nums[i], dp[i - 1] + nums[i]) 经过 O(1) 滚动变量压缩后的标准线性 DP；从贪心视角看，每次遇到累计和小于 0 就果断舍弃旧前缀也是具备交换论证保证的局部最优选择。

**Q: 为什么求「最大子数组和」不能直接用双指针滑动窗口？**

滑动窗口依赖「右移扩张必然让指标单调变大、左移收缩必然让指标单调变小」的前提。一旦数组混入负数，窗口扩进去负数和变小、缩掉负数和反而变大，完全没有单调性指导何时收缩左边界，所以必须换用 Kadane 算法或前缀和思路。

**Q: 如果题目允许返回「空子数组」（也就是说全负数时允许赚 0 元直接不入场），代码怎么改？**

特别简单，只要把初始值改成 cur = 0、best = 0，循环从下标 0 开始，并且把转移改成 cur = max(0, cur + x) 即可。这样每当累计收益跌破 0 就直接归零保持空仓，全负数输入自然返回 0。

**Q: 前缀和怎么也能 O(n) 解决最大子数组和，它和 Kadane 是什么关系？**

任意子数组 [j + 1 .. i] 的和等于 pre[i] - pre[j]。固定右端点 i 时，想让差值最大，只需减去此前见过的最小前缀和 minPre！可以严格证明 pre[i] - minPre 恰好等于 Kadane 里的 cur，两者数学本质完全等价，而且前缀和版本在限制子数组最小长度 k 时改写起来非常顺手。

**Q: 如果面试官要求不仅返回最大和，还要求在最大和相同时优先返回长度最短（或最长）的子数组，怎么处理？**

全靠重开条件里的严格大于或大于等于号控制！当 cur === 0 时，如果想要最短子数组就在 cur <= 0 时触发重开（丢掉和为 0 的冗余前缀），并在刷新 best 时加上「和相等但长度更短」的判断；如果想要最长子数组则只在 cur < 0 时重开，保留和为 0 的前缀拉长区间。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

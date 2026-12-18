# 插值查找 (Interpolation Search)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

插值查找（Interpolation Search）是对二分查找探测位置的升级版本，它不再死板地每次从正中间劈开，而是像翻英汉词典一样，根据目标值在当前区间极值里所占的比例动态估算下标。在数值均匀分布的有序数组里，它的平均时间复杂度可以达到惊人的 O(log log n)，空间复杂度依然为 O(1)。

它的鲜明优势是在大规模均匀有序数据上探测步数极少（10 亿条均匀数据平均约 5 步即可锁定），主要短板是对数据分布极其敏感，一旦遇上指数增长或严重偏斜的数组就会退化成 O(n)，而且每次探测涉及乘除运算，常数开销大于二分查找的右移。

时序监控按均匀时间戳定位、连续自增 ID 静态检索以及谷歌「学习索引（Learned Index）」都脱胎于插值思想。写代码时最先要牢记防越界、防除零、防乘法溢出以及偏斜退化兜底这四条安全红线。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(log log n)` | `O(1)` | `O(n)` |

![插值查找 Whiteboard Diagram](../../../../assets/whiteboard/interpolationSearch-zh.jpg)

## 翻英汉词典里的比例估算直觉

鱼皮桌上摆着一本厚厚的英汉大词典，想查单词 `apple` 和单词 `zebra`。

如果你严格照搬 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的规矩，不管查什么词都先从正中间翻到字母 `M`，查 `apple` 时明明知道它就印在最前面几页，还要一折再折翻好几次，心里肯定觉得有点死板。

正常人的本能完全顺着数值比例走。查 `apple` 直接翻到全书靠前 5% 的位置，查 `zebra` 直接翻到靠近封底 95% 的位置，往往一两下就精准翻到了目标页！

把这种「根据目标值在区间最小值和最大值之间所占的比例，提前估算下标」的翻书直觉搬进代码里，就是**插值查找（Interpolation Search）**。

## 插值公式怎么从比例推出来

把二分查找和插值查找的探测公式摆在一起，两者的血缘关系一眼就能看穿。

![用两点连线的相似三角形几何比例直观推出插值下标公式](../../../../assets/whiteboard/interpolationSearch-formula-ratio-zh.jpg)

二分查找每次都假定目标在正中央，固定把比例系数写死成 $\frac{1}{2}$：

$$\text{mid} = \text{low} + \left\lfloor \frac{1}{2} \times (\text{high} - \text{low}) \right\rfloor$$

插值查找把那个写死的 $\frac{1}{2}$，替换成目标值 `target` 在数值范围 `[arr[low], arr[high]]` 里真实占据的比例：

$$\text{pos} = \text{low} + \left\lfloor \frac{\text{target} - \text{arr}[\text{low}]}{\text{arr}[\text{high}] - \text{arr}[\text{low}]} \times (\text{high} - \text{low}) \right\rfloor$$

这条公式背后的数学假设非常简单，假设数组里的数值沿着下标近似呈一条笔直的斜线增长。如果数据恰好真的是等差数列（比如 `[10, 20, 30, ..., 100]`），这条直线预测就会做到 **100% 精准，1 步直达命中**！

就算数据带有随机抖动，只要整体服从均匀分布，统计学家已经证明每次插值探测能把误差窗口从长度 $n$ 直接压缩到大约 $\sqrt{n}$ 的量级！也就是说第 $k$ 轮后候选长度约等于 $n^{1 / 2^k}$，解出步数就是令人惊叹的 **$O(\log \log n)$**。

算一笔震撼人心的账。面对 10 亿（$10^9$）条均匀分布的有序数据，二分查找要砍 30 刀，而 $\log_2(\log_2(10^9)) \approx \log_2(30) \approx 5$，插值查找平均只要 **5 次左右探测**就能把答案抓出来！

可凡事有甜头就有代价。**一旦数据分布严重偏斜（比如指数增长 `[1, 2, 4, 8, ..., 10^9]` 或者末尾突然冒出一个超大离群值），这条线性估算直线就会彻底失灵！** 分母 `arr[high] - arr[low]` 被大离群值拉得奇大无比，算出来的比例几乎等于 `0`，`pos` 每轮只能可怜巴巴地往前蹭 1 格，算法瞬间从 $O(\log \log n)$ 暴跌成 $O(n)$ 线性扫描。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(1)$ | 首次比例估算恰好直击目标下标 |
| 平均时间复杂度（均匀分布） | $O(\log \log n)$ | 每轮将误差区间从 $n$ 缩减至约 $\sqrt{n}$ |
| 最坏时间复杂度（偏斜分布） | $O(n)$ | 离群极大值拉偏斜率，每轮只缩减 1 格 |
| 额外空间复杂度 | $O(1)$ | 纯迭代指针运算，零辅助内存 |
| 单步计算开销 | 较高（含乘除法） | 慢于二分查找的 1 周期位移 `>> 1` |

## 手算均匀数据与偏斜数据的冰火两重天

我们用两组长度为 10 的数组现场手算，亲眼感受插值查找在顺风局和逆风局的巨大反差。

![均匀分布 2 步直达对比偏斜离群数组逐格爬行退化为 O(n)](../../../../assets/whiteboard/interpolationSearch-uniform-vs-skewed-zh.jpg)

第一组是近似均匀分布的升序数组 `[10, 14, 19, 31, 47, 52, 68, 79, 86, 100]`，查找目标 `47`。

| 轮次 | `low`（值） | `high`（值） | 插值公式计算 `pos` | `arr[pos]` 与更新 |
| --- | --- | --- | --- | --- |
| 第 1 轮 | `0`（`10`） | `9`（`100`） | `0 + floor((47 - 10) * 9 / 90) = 3` | `arr[3] = 31 < 47`，令 `low = 4` |
| 第 2 轮 | `4`（`47`） | `9`（`100`） | `4 + floor((47 - 47) * 5 / 53) = 4` | `arr[4] = 47 == 47`，精准命中返回 `4` |

仅仅 2 步就稳稳锁住答案。可现在把数组末尾那个 `100` 换成离群巨无霸 `100000`，数组变成 `[1, 2, 3, 4, 5, 6, 7, 8, 9, 100000]`，再去查找目标 `7` 看看发生什么。

第 1 轮计算 `0 + floor((7 - 1) * 9 / 99999) = 0`，只排除了下标 `0`；第 2 轮算出 `1`，只排除了下标 `1`；一路爬到第 7 轮才挪到下标 `6`！原本引以为傲的「翻词典直觉」，遇上贫富差距悬殊的数据直接变成了慢吞吞的逐格爬行。

## 写插值查找绝对不能漏掉的四个保护条件

面试或者工程里手写插值查找，90% 的报错都栽在少写了下面四道安全护栏。

第一道护栏是**循环前的双端值域检查**。循环条件绝不能只写 `while (low <= high)`，必须加上 `target >= arr[low] && target <= arr[high]`。因为一旦 `target` 比 `arr[low]` 还小或比 `arr[high]` 还大，比例系数就会变成负数或大于 1，算出的 `pos` 会直接飞出数组边界触发越界崩溃。

第二道护栏是**分母除零保护**。只要区间里存在大量重复元素，或者缩到 `arr[low] === arr[high]`，分母 `arr[high] - arr[low]` 立刻归零，直接除法会算出 `NaN`（JS）或抛出除零异常（Java / C++ / Go / Python）。进公式前必须先写一句 `if (arr[low] === arr[high]) return arr[low] === target ? low : -1`。

第三道护栏是**乘法整数溢出保护**。在 Java、C++、Go 等静态语言里，公式分子 `(target - arr[low]) * (high - low)` 是两个大整数相乘，哪怕单个元素没超 32 位上限，一乘起来立刻溢出变成负数！写强类型语言时务必转成 64 位 `long` / `int64` 或高精度浮点，再把结果截断在 `[low, high]` 内。

第四道护栏是**偏斜数据防退化兜底**。工程里不会把系统的最坏响应时间赌在「数据一定均匀」上。只要发现某次插值探测结束后，新区间长度居然**超过原区间的一半**（说明估算走偏了），就顺手补上一记标准二分中点探测强制砍半！这样均匀数据依然跑出 $O(\log \log n)$，偏斜数据则被牢牢兜底在 $O(\log n)$，绝不退化成 $O(n)$。

## 真实工程里插值查找的四个用武之地

虽然普通内存数组一般首选二分查找，但在「数据量大、分布规律、每次读取探测都很贵」的四个工程领域，插值查找极具实战价值。

第一个场景是**时序数据库与监控日志按时间戳检索**。像 Prometheus、InfluxDB 或车联网传感器日志，设备每隔 1 秒准时上报一条带时间戳的记录，整张磁盘块里的索引时间戳高度接近等差数列。用插值查找定位某一秒的监控打点，往往 1 到 2 次页读取就能直达目标，大幅降低磁盘 I/O。

第二个场景是**静态连续编号大表的磁盘或冷存储查询**。比如电信运营商的号段归属表、邮政编码表、按自增主键打包归档的历史只读订单分片，键值分布非常均匀，单次磁盘寻道耗时远大于 CPU 做一次乘除法的时间，插值查找省下的几次磁盘读取极其值钱。

第三个场景是**科学计算与硬件传感器的数值查找表（LUT）**。在工业控制、音频 DSP 和图形渲染里，程序常把采样好的均匀校准曲线存成只读数组，查找某个输入电压或色温对应的区段时，按插值比例一次就能落到相邻采样点附近。

第四个场景是近年数据库界大火的**机器学习索引（Learned Index / RMI）**。仔细想想，插值查找本质上就是拿一条过首尾两点的线性回归直线 $y = ax + b$ 预测 Key 所在的数组位置；谷歌论文提出的 Learned Index 正是把这条简单直线升级成了分段线性模型（如 PGM-Index）或小型神经网络，用几百字节的模型参数替代上百 MB 的 B+ 树中间层索引！

## 插值查找、二分查找、跳跃查找怎么选

面对有序数组，这三位查找兄弟到底什么时候派谁上场？

| 对比维度 | [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 插值查找 | [跳跃查找](https://algo.codefather.cn/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) |
| --- | --- | --- | --- |
| 均匀分布有序大表 | $O(\log n)$ | **$O(\log \log n)$ 极快** | $O(\sqrt{n})$ |
| 偏斜/指数分布有序表 | **稳定 $O(\log n)$** | 退化为 $O(n)$（需混用二分兜底） | 稳定 $O(\sqrt{n})$ |
| 单次探测 CPU 算术开销 | 极低（1 次位右移） | 较高（需整数乘除或浮点运算） | 极低（纯加法） |
| 工程默认推荐度 | **通用默认首选** | 大规模均匀且 I/O 昂贵时启用 | 单向前跳介质与分块索引 |

记住一条特别实用的工程法则。**当数组在内存中且只有几千几万条数据时，不要迷信 $O(\log \log n)$**，因为 CPU 执行一次除法指令的周期比移位慢上十几倍，再加上数据难免有波动，普通二分查找往往实测更稳更快；只有当数据规模极大、分布均匀，或者每次探测都要触发昂贵的磁盘/网络读取时，插值查找的威力才会彻底释放。如果数据无序且只做精确等值查询，那还是交给 $O(1)$ 的 [哈希查找](https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 最省事。

## 动手实现防溢出版与混合防退化版

接下来分两步写出真正能进生产代码的插值查找。第一步把范围判断、除零保护、64 位防溢出全都配齐；第二步亲手打造「混合插值二分查找」，用均匀数组和极端偏斜数组同场压测，亲眼看清它如何做到两头通吃。

![混合插值查找在区间收缩不足一半时自动补跑二分中点守住 O(log n)](../../../../assets/whiteboard/interpolationSearch-hybrid-fallback-zh.jpg)

### 1、先写带防除零与防溢出的标准插值查找

留意下面六种语言在分子乘法里的细节。Java 用 `long`、C++ 用 `long long`、Go 用 `int64`，把 `(target - arr[low]) * (high - low)` 的溢出风险从根上掐死。点开 JavaScript 标签页运行即可一次性检验均匀数组、全相等重复数组、空数组与越界目标。

#### 💻 安全防溢出防除零插值查找

<details open>
<summary><b>Python</b></summary>

```python
def interpolation_search(arr: list[int], target: int) -> int:
    low, high = 0, len(arr) - 1

    while low <= high and arr[low] <= target <= arr[high]:
        if arr[low] == arr[high]:
            return low if arr[low] == target else -1

        pos = low + ((target - arr[low]) * (high - low)) // (arr[high] - arr[low])
        if arr[pos] == target:
            return pos
        if arr[pos] < target:
            low = pos + 1
        else:
            high = pos - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function interpolationSearch(arr, target) {
  let low = 0;
  let high = arr.length - 1;

  // 护栏 1：必须检查 target 落在 [arr[low], arr[high]] 内防越界
  while (low <= high && target >= arr[low] && target <= arr[high]) {
    // 护栏 2：拦截分母为 0（单元素或全相等区间）
    if (arr[low] === arr[high]) {
      return arr[low] === target ? low : -1;
    }

    // 按数值比例估算探测下标，并用 clamp 保证严格落在 [low, high]
    const ratio = (target - arr[low]) / (arr[high] - arr[low]);
    const pos = Math.min(high, Math.max(low, low + Math.floor(ratio * (high - low))));

    if (arr[pos] === target) return pos;
    if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;
  }
  return -1;
}

// 运行演示与自测
const uniform = [10, 14, 19, 31, 47, 52, 68, 79, 86, 100];
const allEqual = [5, 5, 5, 5, 5];
const r1 = interpolationSearch(uniform, 47);
const r2 = interpolationSearch(uniform, 100);
const r3 = interpolationSearch(uniform, 50);
const r4 = interpolationSearch(allEqual, 5);
const r5 = interpolationSearch(allEqual, 8);
const r6 = interpolationSearch([], 1);
console.log("查 47:", r1, "| 查尾 100:", r2, "| 缺失 50:", r3, "| 全相等命中:", r4, "| 全相等缺失:", r5);
const ok = r1 === 4 && r2 === 9 && r3 === -1 && r4 === 0 && r5 === -1 && r6 === -1;
console.log(ok ? "✅ 安全版插值查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function interpolationSearch(arr: readonly number[], target: number): number {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    if (arr[low] === arr[high]) {
      return arr[low] === target ? low : -1;
    }
    const ratio = (target - arr[low]) / (arr[high] - arr[low]);
    const pos = Math.min(high, Math.max(low, low + Math.floor(ratio * (high - low))));
    if (arr[pos] === target) return pos;
    if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class InterpolationSearchSafe {
    public static int search(int[] arr, int target) {
        int low = 0, high = arr.length - 1;

        while (low <= high && target >= arr[low] && target <= arr[high]) {
            if (arr[low] == arr[high]) {
                return arr[low] == target ? low : -1;
            }
            // 使用 long 防止乘法溢出 32 位整数上限
            long num = (long) (target - arr[low]) * (high - low);
            long den = (long) arr[high] - arr[low];
            int pos = low + (int) (num / den);

            if (arr[pos] == target) return pos;
            if (arr[pos] < target) low = pos + 1;
            else high = pos - 1;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int interpolationSearch(const std::vector<int>& arr, int target) {
    int low = 0, high = static_cast<int>(arr.size()) - 1;

    while (low <= high && target >= arr[low] && target <= arr[high]) {
        if (arr[low] == arr[high]) {
            return arr[low] == target ? low : -1;
        }
        // 使用 long long 防止分子相乘溢出
        long long num = static_cast<long long>(target - arr[low]) * (high - low);
        long long den = static_cast<long long>(arr[high]) - arr[low];
        int pos = low + static_cast<int>(num / den);

        if (arr[pos] == target) return pos;
        if (arr[pos] < target) low = pos + 1;
        else high = pos - 1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func InterpolationSearch(arr []int, target int) int {
	low, high := 0, len(arr)-1

	for low <= high && target >= arr[low] && target <= arr[high] {
		if arr[low] == arr[high] {
			if arr[low] == target {
				return low
			}
			return -1
		}
		// 统一转 int64 杜绝 32 位乘法溢出
		num := int64(target-arr[low]) * int64(high-low)
		den := int64(arr[high] - arr[low])
		pos := low + int(num/den)

		if arr[pos] == target {
			return pos
		}
		if arr[pos] < target {
			low = pos + 1
		} else {
			high = pos - 1
		}
	}
	return -1
}
```

</details>


标准版能稳稳防住除零和溢出，可一旦碰上 `[1, 2, 3, ..., 999, 1000000000]` 这种末尾藏着巨无霸离群值的偏斜数组，探测次数还是会暴涨。

### 2、再升级成防偏斜退化的混合插值查找

我们在每轮插值探测缩完区间后顺手检查一眼，如果新区间长度依然大于原区间长度的一半，说明数据偏斜导致插值失灵了，立刻补跑一次二分中点探测强制把区间劈半！

这样一来，均匀数组上几乎一次都不会触发二分兜底，稳享 $O(\log \log n)$；极端偏斜数组上每两步区间至少减半，最坏时间严格锁死在 $O(\log n)$！点击「运行代码」看看 1,000 个元素的均匀数组与极端偏斜数组各自的真实探测次数。

#### 💻 防偏斜混合插值查找（退化自动补二分）

<details open>
<summary><b>Python</b></summary>

```python
def hybrid_interpolation_search(arr: list[int], target: int) -> int:
    low, high = 0, len(arr) - 1

    while low <= high and arr[low] <= target <= arr[high]:
        if arr[low] == arr[high]:
            return low if arr[low] == target else -1

        prev_span = high - low + 1
        pos = low + ((target - arr[low]) * (high - low)) // (arr[high] - arr[low])
        if arr[pos] == target:
            return pos
        if arr[pos] < target:
            low = pos + 1
        else:
            high = pos - 1

        if low <= high and (high - low + 1) > (prev_span // 2):
            mid = low + (high - low) // 2
            if arr[mid] == target:
                return mid
            if arr[mid] < target:
                low = mid + 1
            else:
                high = mid - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 混合插值查找：均匀数据 O(log log n)，偏斜数据靠二分兜底严格 O(log n)
function hybridInterpolationSearch(arr, target) {
  let low = 0;
  let high = arr.length - 1;
  let probes = 0;

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    if (arr[low] === arr[high]) {
      probes++;
      return { index: arr[low] === target ? low : -1, probes };
    }

    const prevSpan = high - low + 1;
    const ratio = (target - arr[low]) / (arr[high] - arr[low]);
    const pos = Math.min(high, Math.max(low, low + Math.floor(ratio * (high - low))));
    probes++;

    if (arr[pos] === target) return { index: pos, probes };
    if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;

    // 如果本次插值探测未能把区间砍掉一半，立刻补 1 次二分中点强制缩半
    if (low <= high && high - low + 1 > (prevSpan >> 1)) {
      const mid = low + ((high - low) >> 1);
      probes++;
      if (arr[mid] === target) return { index: mid, probes };
      if (arr[mid] < target) low = mid + 1;
      else high = mid - 1;
    }
  }
  return { index: -1, probes };
}

// 构造 1,000 元素的均匀数组 vs 极端离群偏斜数组同场对比
const uniform = Array.from({ length: 1000 }, (_, i) => i * 10);
const skewed = Array.from({ length: 999 }, (_, i) => i + 1);
skewed.push(1000000000); // 末尾巨型离群值，纯插值查 700 会爬 700 次！

const rUniform = hybridInterpolationSearch(uniform, 7320);
const rSkewed = hybridInterpolationSearch(skewed, 700);
const rMiss = hybridInterpolationSearch(skewed, 500000);
console.log("均匀数组查 7320:", rUniform);
console.log("极端偏斜查 700:", rSkewed, "(纯插值需 ~700 步，混合版锁死 O(log n))");
console.log("缺失值 500000:", rMiss);
const ok =
  rUniform.index === 732 &&
  rUniform.probes <= 2 &&
  rSkewed.index === 699 &&
  rSkewed.probes <= 24 &&
  rMiss.index === -1;
console.log(ok ? "✅ 防偏斜混合插值查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function hybridInterpolationSearch(arr: readonly number[], target: number): number {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    if (arr[low] === arr[high]) {
      return arr[low] === target ? low : -1;
    }
    const prevSpan = high - low + 1;
    const ratio = (target - arr[low]) / (arr[high] - arr[low]);
    const pos = Math.min(high, Math.max(low, low + Math.floor(ratio * (high - low))));

    if (arr[pos] === target) return pos;
    if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;

    if (low <= high && high - low + 1 > (prevSpan >> 1)) {
      const mid = low + ((high - low) >> 1);
      if (arr[mid] === target) return mid;
      if (arr[mid] < target) low = mid + 1;
      else high = mid - 1;
    }
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class HybridInterpolationSearch {
    public static int search(int[] arr, int target) {
        int low = 0, high = arr.length - 1;

        while (low <= high && target >= arr[low] && target <= arr[high]) {
            if (arr[low] == arr[high]) {
                return arr[low] == target ? low : -1;
            }
            int prevSpan = high - low + 1;
            long num = (long) (target - arr[low]) * (high - low);
            long den = (long) arr[high] - arr[low];
            int pos = low + (int) (num / den);

            if (arr[pos] == target) return pos;
            if (arr[pos] < target) low = pos + 1;
            else high = pos - 1;

            if (low <= high && (high - low + 1) > (prevSpan >>> 1)) {
                int mid = low + ((high - low) >>> 1);
                if (arr[mid] == target) return mid;
                if (arr[mid] < target) low = mid + 1;
                else high = mid - 1;
            }
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int hybridInterpolationSearch(const std::vector<int>& arr, int target) {
    int low = 0, high = static_cast<int>(arr.size()) - 1;

    while (low <= high && target >= arr[low] && target <= arr[high]) {
        if (arr[low] == arr[high]) {
            return arr[low] == target ? low : -1;
        }
        int prevSpan = high - low + 1;
        long long num = static_cast<long long>(target - arr[low]) * (high - low);
        long long den = static_cast<long long>(arr[high]) - arr[low];
        int pos = low + static_cast<int>(num / den);

        if (arr[pos] == target) return pos;
        if (arr[pos] < target) low = pos + 1;
        else high = pos - 1;

        if (low <= high && (high - low + 1) > (prevSpan >> 1)) {
            int mid = low + ((high - low) >> 1);
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func HybridInterpolationSearch(arr []int, target int) int {
	low, high := 0, len(arr)-1

	for low <= high && target >= arr[low] && target <= arr[high] {
		if arr[low] == arr[high] {
			if arr[low] == target {
				return low
			}
			return -1
		}
		prevSpan := high - low + 1
		num := int64(target-arr[low]) * int64(high-low)
		den := int64(arr[high] - arr[low])
		pos := low + int(num/den)

		if arr[pos] == target {
			return pos
		}
		if arr[pos] < target {
			low = pos + 1
		} else {
			high = pos - 1
		}

		if low <= high && (high-low+1) > (prevSpan>>1) {
			mid := low + (high-low)/2
			if arr[mid] == target {
				return mid
			}
			if arr[mid] < target {
				low = mid + 1
			} else {
				high = mid - 1
			}
		}
	}
	return -1
}
```

</details>


## 插值查找的现代演化方向

顺着插值查找的思路继续往学术与工业前沿看，有两条演化路线格外亮眼。

第一条是**二次插值查找（Quadratic Interpolation Search / TIP）**。在数据分布存在一定弯曲或轻微聚集时，用三点拟合二次曲线替代两点直线估点，再搭配 $\sqrt{n}$ 步长探测快速夹逼目标，能在更宽泛的数据分布下守住 $O(\log \log n)$ 表现。

第二条是前面提到的**分段线性学习索引（PGM-Index）**。真实业务里的用户 ID 或时间戳往往不是全局一条直线，但拆成若干小段后每一段都很接近直线。PGM-Index 在预处理阶段用带误差上界 $\varepsilon$ 的分段线性模型拟合整张有序表，查询时先用模型 $O(1)$ 估出位置，再在左右 $\pm \varepsilon$ 的极小误差窗口里跑几步二分查找，既省内存又快过传统 [B+ 树](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 学完插值查找后推荐继续学什么

看清了比例估点与偏斜退化防线之后，正好顺势收拢整个有序与无序查找的全局视野。

第一步回顾对比 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把「固定折半的稳健」和「比例插值的锋利」融会贯通。

第二步马上进入查找家族里吞吐量最炸裂的 [哈希查找](https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看不需要数据有序就能直接 $O(1)$ 命中的空间换时间思路。

第三步趁热去站内动手练两道有序搜索实战题，先用 [搜索插入位置](https://algo.codefather.cn/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 打磨边界收口，再用 [搜索二维矩阵](https://algo.codefather.cn/problems/74-search-a-2d-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固在有序大表上定位目标的综合手感。

## 配套 LeetCode 真题

- [#704 二分查找](https://leetcode.cn/problems/binary-search/) (Easy)
- [#35 搜索插入位置](https://leetcode.cn/problems/search-insert-position/) (Easy)
- [#74 搜索二维矩阵](https://leetcode.cn/problems/search-a-2d-matrix/) (Medium)

## 常见问题 (FAQ)

**Q: 插值查找的平均时间复杂度为什么是 O(log log n)？直观上有多快？**

在均匀分布假设下，每次按数值比例估点后，估点位置与真实位置的偏差标准差大约是 √n 量级，相当于每探测一次就把候选长度从 n 开一次平方变成 √n。开平方的次数恰好是 log₂(log₂ n)。面对 10 亿条均匀数据，二分查找最多需要 30 步，而插值查找平均只需约 5 步。

**Q: 为什么工程代码里的插值查找通常要配合二分查找做混合兜底？**

因为真实世界的数据分布很难永远保持理想均匀，一旦出现局部密集聚类或极端离群值，纯插值查找会退化到 O(n) 引发接口超时。引入「若插值未把区间缩减一半以上就立刻补一次二分中点」的策略后，既保留了均匀场景下的 O(log log n) 极速，又把最坏情况牢牢锁死在 O(log n)。

**Q: 字符串字典或英文单词数组能直接做插值查找吗？**

原生不能直接对字符串做减法和除法，但可以把字符串前几个字符按 26 进制或字节序编码成一个定长无符号整数前缀（类似基数映射）再做比例估算。不过英语单词首字母分布并不均匀（S、C、P 开头的词极多，X、Z 极少），因此字符串数组一般还是用二分查找或 Trie 树更稳妥。

**Q: 插值查找能像 lowerBound 一样直接支持查找重复元素的最左边界吗？**

基础插值查找一旦命中 arr[pos] === target 就会直接返回，因此遇上重复值可能落在中间某个位置。如果你需要精确的最左边界，可以在命中后沿左侧用指数回跳加二分定位最左端点，或者直接调用二分查找的 lowerBound 模板。

**Q: 在 Java 和 C++ 里实现插值查找，最容易忽视的溢出坑是什么？**

公式里的分子 (target - arr[low]) * (high - low) 是两个 int 差值相乘，即使 target 和 arr[low] 都在常规范围内，一旦数组有百万元素、值域跨度上万，乘积瞬间就会突破 32 位上限 21 亿溢出成负数。务必先把其中一个乘数强转为 long（Java）或 long long（C++），或统一用 64 位整数计算。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

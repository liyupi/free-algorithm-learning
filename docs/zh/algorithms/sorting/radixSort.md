# 基数排序 (Radix Sort)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

基数排序是把定长整数、手机号或等长字符串拆成一位位数字（或一个个字节），从最低位到最高位逐轮执行稳定计数排序的高性能非比较排序算法。

它的最大威力在于彻底化解了计数排序害怕「值域跨度太大」的难题，同时无需任何元素两两比较，时间复杂度稳定在 O(d(n + k))（d 为位数，k 为每位的进制基数），且天然属于稳定排序。当排 32 位或 64 位整数时，只要按 8 比特（256 进制）分字节切开，不管数组有 10 万条还是 1 亿条，固定只需 4 轮或 8 轮线性扫描即可完工，速度常常碾压快速排序；它的短板是需要 O(n + k) 辅助缓冲区，且要求待排键具备可按位拆解的固定结构。

现代 GPU 显卡并行排序库（NVIDIA CUB / Thrust）、海量日志 IP 与时间戳排序、电信账单与订单号归档，以及列式数据仓库的整数列压缩排序，核心都在跑基数排序。

初学基数排序时，只要牢记「按位拆大化小、每轮必须保持稳定」这两条铁律，就能瞬间明白为什么从个位往高位排不仅不会乱套，反而越排越整齐。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(d(n + k))` | `O(n + k)` | `O(d(n + k))` |

![基数排序 Whiteboard Diagram](../../../../assets/whiteboard/radixSort-zh.jpg)

## 从整理上万张四位抽奖券认清基数排序

鱼皮在编程导航周年庆活动上印了 `10000` 张四位数字编号的抽奖券（编号从 `0000` 到 `9999`），开奖前需要把收回的副券按编号从小到大排整齐。

如果直接用 [计数排序](https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，得在桌子上摆出 `10000` 个盒子，太占地盘；要是换到 10 位数的订单号或 11 位手机号，计数排序压根开不出百亿个格子，直接内存爆炸。

鱼皮顺手抓过桌角仅有的 `10` 个小托盘，依次标上 `0` 到 `9`，换了一套巧妙的「逐位分拣」玩法。

第一轮，鱼皮**只看编号的个位**，把所有抽奖券丢进 `0` 到 `9` 号托盘，再按 `0` 号到 `9` 号的顺序原封不动收成一叠。第二轮，**只看十位**，按刚才收好的顺序重新放进 `0` 到 `9` 号托盘再按序收拢。第三轮看百位，第四轮看千位。

神奇的一幕出现了，总共只用了 `10` 个小托盘、只过了 `4` 遍手，一万张抽奖券竟然从 `0000` 到 `9999` 严丝合缝地全排齐了！

这套把巨大值域按数位拆碎、借助极小基数逐位稳定排序的利器，就是基数排序（Radix Sort）。

## 为什么从个位往高位排一定能排对

很多同学第一次听说「先排个位、再排十位、再排百位」，脑子里都会冒出一个大大的问号，排高一位的时候把刚才排好的顺序全打散了，凭什么收尾时整组数反而是完全有序的？

![十位相同同落入 0 号桶时，稳定排序完整继承上一轮个位排好的 05 < 08 次序](../../../../assets/whiteboard/radixSort-stability-carry-zh.jpg)

解开这个谜团的核心密码只有两个字，那就是**稳定**。

我们来用数学归纳法的直觉验证一下。跑完第 1 轮（按个位分拣）之后，整个数组按照「后 1 位数字」已经严格升序。

紧接着进入第 2 轮（按十位分拣）。对于任意两个数字，无非就两种关系。如果它们的十位不相等（比如 `21` 和 `58`），第 2 轮会直接按十位把 `21` 放进 `2` 号桶、把 `58` 放进 `5` 号桶，大小顺序铁定正确。如果它们的十位恰好相等（比如 `305` 和 `108`，十位都是 `0`），它们会先后落进同一个 `0` 号桶；因为我们在第 1 轮已经把 `305` 排在了 `108` 前面，并且第 2 轮使用的是**稳定排序**，所以它们从 `0` 号桶出来后依然保持 `305` 在 `108` 前面，也就是 `05 < 08`！

**只要每一轮按位排序严格保持稳定，跑完第 $r$ 轮之后，所有元素按最低的 $r$ 位数字就已经绝对有序。**

一路推到最高位第 $d$ 轮结束，整个数字的每一位都严格对齐，自然就彻底排好了！这也从反面提醒我们，如果某一轮偷懒换成了不稳定的快速排序或正序写入的计数排序，低位辛辛苦苦排好的次序会被当场冲毁，整趟基数排序直接算错。

把时间复杂度算出来更是赏心悦目。假设数组有 $n$ 个数，每位进制基数是 $k$（十进制 $k = 10$，按字节 256 进制 $k = 256$），最大数共有 $d$ 位。每一轮调用一次稳定计数排序花 $O(n + k)$，一共跑 $d$ 轮：

$$T(n) = O\big(d \cdot (n + k)\big), \quad S(n) = O(n + k)$$

对于 32 位定长整数，如果采用 256 进制（每次取 8 个比特位），无论 $n$ 是一百万还是一亿，位数 $d$ 恒等于 `4`、基数 $k$ 恒等于 `256`，时间复杂度稳稳就是货真价实的线性 $O(n)$！

## 一步步手算三位数逐位分拣全过程

我们拿 `6` 个三位数 `[329, 152, 421, 258, 108, 305]` 手算一遍十进制 LSD（从低位到高位）基数排序，亲眼盯紧同位数字是怎么借着稳定性一路保序的。

| 轮次 | 本轮关注数位 | 按 `0..9` 稳定入桶情况 | 本轮收拢后的数组 | 已经完全有序的后缀位数 |
| --- | --- | --- | --- | --- |
| 初始状态 | 无 | 原始输入顺序 | `[329, 152, 421, 258, 108, 305]` | 无 |
| 第 1 轮 | 个位（`exp = 1`） | `1:[421]`、`2:[152]`、`5:[305]`、`8:[258, 108]`、`9:[329]` | `[421, 152, 305, 258, 108, 329]` | 后 1 位：`1, 2, 5, 8, 8, 9` |
| 第 2 轮 | 十位（`exp = 10`） | `0:[305, 108]`、`2:[421, 329]`、`5:[152, 258]` | `[305, 108, 421, 329, 152, 258]` | 后 2 位：`05, 08, 21, 29, 52, 58` |
| 第 3 轮 | 百位（`exp = 100`） | `1:[108, 152]`、`2:[258]`、`3:[305, 329]`、`4:[421]` | `[108, 152, 258, 305, 329, 421]` | 全部 3 位有序，排序完成 |

留意第 2 轮的 `0` 号桶和 `2` 号桶。`305` 之所以稳稳排在 `108` 前面、`421` 排在 `329` 前面，全靠第 1 轮把个位 `5 < 8` 和 `1 < 9` 排好后，第 2 轮稳定搬运没有打乱它们。到了第 3 轮，`108` 和 `152` 同进 `1` 号桶，靠着第 2 轮排好的 `08 < 52` 顺理成章定格在最终位置。

我们把基数排序的各项指标汇总成速查表。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(d(n + k))$ | 固定按 $d$ 位逐轮执行稳定计数排序 |
| 平均时间复杂度 | $O(d(n + k))$ | 与数据分布是否偏斜、是否有序完全无关 |
| 最坏时间复杂度 | $O(d(n + k))$ | 绝不会像快排或桶排序那样因为数据扎堆退化到 $O(n^2)$ |
| 额外空间复杂度 | $O(n + k)$ | 需要长度为 $n$ 的双缓冲输出数组与长度为 $k$ 的频次数组 |
| 排序稳定性 | 稳定 | 每轮采用稳定计数排序，相等键全过程维持原始先后顺序 |

## GPU 与海量日志引擎里的四大实战场景

只要数据键是定长数字或定长字节串，一旦规模迈过几十万大关，基数排序就是工业界当之无愧的速度之王。

第一个王牌战场是 **GPU 并行大规模 32 位 / 64 位整数排序（NVIDIA CUB / Thrust）**。显卡上有成千上万个流处理器，特别讨厌快速排序那种充满 `if-else` 条件分支跳转的比较代码（会引发严重的线程束分化 Warp Divergence）。NVIDIA 官方高性能计算库 CUB 的 `DeviceRadixSort` 采用按位（例如每次 8 比特）并行前缀和扫描加直方图重排，零分支比较、极高显存带宽利用率，单卡每秒能一口气排完数十亿个 64 位整数或 IEEE-754 浮点数（通过位翻转映射）。

第二个高频场景是**日志引擎、网络流量分析中的 IPv4/IPv6 地址与时间戳排序**。一个 IPv4 地址本质上就是 4 个 `0..255` 的无符号字节（32 位整数），一条毫秒时间戳是 64 位整数，银行和电信系统里的 11 位手机号、18 位订单编号长度全固定。用 256 进制基数排序处理百万级账单或网络包，4 轮到 8 轮顺畅扫完，比通用比较排序快出数倍，还能顺便保持同一时间戳内的请求先后顺序。

第三个专业战场是**列式分析型数据库与搜索引擎倒排索引构建**。像 ClickHouse、DuckDB 在执行大表数值列压缩、哈希连接预处理，或者搜索引擎把海量 `(docId, termId)` 词条对按定长整数键重排时，由于数据全是以连续数值数组（列存）紧挨着放的，跑 256 进制基数排序能把内存带宽和硬件预取压榨到极限。

第四个经典场景是**生物信息学基因组 k-mer 索引与字符串后缀数组构建**。把 DNA 序列里固定长度的碱基片段（A/C/G/T 各占 2 比特）打包成 64 位整数后，面对动辄上亿条基因片段，基数排序不仅以线性时间高速建索引，还能直接通过多轮按位排序实现后缀数组（Suffix Array）中的双关键字稳定重排。

## 基数排序、计数排序、桶排序与快排怎么选

走到排序专题的收官一站，把四种顶级排序的选型地图一次画透。

如果数据是**小范围离散整数**（$k$ 和 $n$ 差不多大，比如 0 到 750 分成绩），直接用 [计数排序](https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，1 轮扫完最省事。

如果数据是**均匀分布的连续小数**，或者需要跨分布式集群做**范围分区并行排序**，选 [桶排序](https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

如果数据是**大规模（通常上万到上亿条）定长整数、时间戳、IP 地址、手机号或等长字符串**，而且能接受额外的 $O(n)$ 缓冲数组，**256 进制位运算基数排序**几乎打遍天下无敌手，连最坏情况都不怕数据倾斜！

如果数据量偏小（几千条以内）、类型五花八门需要自定义复杂比较器（比如结构体多条件动态比较），或者内存受限必须原地排序，那么还是回归 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（或其工业混合版 Introsort）以及 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 更通用省心。

## 动手实现十进制基础版与工程级 256 进制带符号版

下面我们分两步亲手实现基数排序。第一步用最容易肉眼追踪的十进制（基数 10）写出经典教学版；第二步直接跨入工业级工程写法，用**256 进制加位运算和符号位翻转**一口气搞定包含负数的全量 32 位有符号整数！

![32 位有符号整数拆成 4 个 8 比特字节并异或 0x80000000 翻转符号位兼容负数](../../../../assets/whiteboard/radixSort-base256-signflip-zh.jpg)

### 1、先写经典十进制 LSD 基数排序

十进制版每次把当前位权 `exp` 从 `1` 开始乘以 `10`（`1, 10, 100, ...`），用 `Math.floor(x / exp) % 10` 取出该位数字，再套用我们在 [计数排序](https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 学过的「前缀和 + 倒序回填」稳稳重排，同时把输入数组与输出缓冲区交替复用，避免每轮都重新 `new Array` 触发垃圾回收。

下面代码支持六种语言切换，点击 JavaScript 标签页的「运行代码」立刻查看三位数手算示例与多组边界用例的断言输出。

#### 💻 经典十进制 LSD 基数排序（非负整数双缓冲版）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def radix_sort_decimal(nums: List[int]) -> List[int]:
    if len(nums) <= 1:
        return nums[:]
    src = nums[:]
    max_val = max(src)
    if min(src) < 0:
        raise ValueError("基础十进制版仅支持非负整数")

    buf = [0] * len(src)
    exp = 1
    while max_val // exp > 0:
        count = [0] * 10
        for x in src:
            count[(x // exp) % 10] += 1
        for d in range(1, 10):
            count[d] += count[d - 1]
        for i in range(len(src) - 1, -1, -1):
            digit = (src[i] // exp) % 10
            count[digit] -= 1
            buf[count[digit]] = src[i]
        src, buf = buf, src
        exp *= 10
    return src
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 经典十进制 LSD 基数排序：从个位到最高位逐轮稳定计数排序（非负整数）
function radixSortDecimal(nums) {
  if (nums.length <= 1) return nums.slice();
  let src = nums.slice();
  let buf = new Array(src.length);

  let maxVal = src[0];
  for (let i = 1; i < src.length; i++) {
    if (src[i] < 0) throw new RangeError("基础十进制版仅支持非负整数，有负数请用下方 256 进制有符号版");
    if (src[i] > maxVal) maxVal = src[i];
  }

  const count = new Int32Array(10);
  // exp 依次取 1, 10, 100...，直到超过最大值
  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    count.fill(0);

    // 1. 统计当前数位 0..9 的频次
    for (let i = 0; i < src.length; i++) {
      const digit = Math.floor(src[i] / exp) % 10;
      count[digit]++;
    }

    // 2. 前缀和确定每个数字桶的右边界
    for (let d = 1; d < 10; d++) {
      count[d] += count[d - 1];
    }

    // 3. 倒序回填到缓冲区，严格保证本轮稳定性
    for (let i = src.length - 1; i >= 0; i--) {
      const digit = Math.floor(src[i] / exp) % 10;
      buf[--count[digit]] = src[i];
    }

    // 4. 双缓冲乒乓交换，零额外数组分配
    [src, buf] = [buf, src];
  }
  return src;
}

// 运行演示与自测断言
const tickets = [329, 152, 421, 258, 108, 305];
console.log("抽奖券排序前:", tickets);
console.log("LSD 排序后:", radixSortDecimal(tickets));

const mixedDigits = [0, 9999, 7, 42, 42, 100, 8, 2026];
const ok =
  JSON.stringify(radixSortDecimal(tickets)) === JSON.stringify([108, 152, 258, 305, 329, 421]) &&
  JSON.stringify(radixSortDecimal(mixedDigits)) === JSON.stringify([0, 7, 8, 42, 42, 100, 2026, 9999]) &&
  JSON.stringify(radixSortDecimal([0, 0, 0])) === JSON.stringify([0, 0, 0]);
console.log(ok ? "✅ 十进制 LSD 基数排序全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function radixSortDecimal(nums: number[]): number[] {
  if (nums.length <= 1) return [...nums];
  let src = [...nums];
  let buf = new Array<number>(src.length);

  let maxVal = src[0];
  for (const x of src) {
    if (x < 0) throw new RangeError("Base-10 version requires non-negative integers");
    if (x > maxVal) maxVal = x;
  }

  const count = new Int32Array(10);
  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    count.fill(0);
    for (const x of src) count[Math.floor(x / exp) % 10]++;
    for (let d = 1; d < 10; d++) count[d] += count[d - 1];
    for (let i = src.length - 1; i >= 0; i--) {
      const digit = Math.floor(src[i] / exp) % 10;
      buf[--count[digit]] = src[i];
    }
    [src, buf] = [buf, src];
  }
  return src;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class RadixSortDecimal {
    public static int[] radixSort(int[] nums) {
        if (nums.length <= 1) return nums.clone();
        int[] src = nums.clone();
        int[] buf = new int[src.length];
        int maxVal = src[0];
        for (int x : src) {
            if (x < 0) throw new IllegalArgumentException("Non-negative integers only");
            if (x > maxVal) maxVal = x;
        }

        int[] count = new int[10];
        for (long exp = 1; maxVal / exp > 0; exp *= 10) {
            Arrays.fill(count, 0);
            for (int x : src) count[(int) ((x / exp) % 10)]++;
            for (int d = 1; d < 10; d++) count[d] += count[d - 1];
            for (int i = src.length - 1; i >= 0; i--) {
                int digit = (int) ((src[i] / exp) % 10);
                buf[--count[digit]] = src[i];
            }
            int[] tmp = src;
            src = buf;
            buf = tmp;
        }
        return src;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <stdexcept>
#include <vector>

std::vector<int> radixSortDecimal(std::vector<int> src) {
    if (src.size() <= 1) return src;
    auto [minIt, maxIt] = std::minmax_element(src.begin(), src.end());
    if (*minIt < 0) throw std::invalid_argument("Non-negative integers only");
    int maxVal = *maxIt;

    std::vector<int> buf(src.size());
    std::array<int, 10> count{};
    for (long long exp = 1; maxVal / exp > 0; exp *= 10) {
        count.fill(0);
        for (int x : src) ++count[(x / exp) % 10];
        for (int d = 1; d < 10; ++d) count[d] += count[d - 1];
        for (int i = static_cast<int>(src.size()) - 1; i >= 0; --i) {
            int digit = static_cast<int>((src[i] / exp) % 10);
            buf[--count[digit]] = src[i];
        }
        src.swap(buf);
    }
    return src;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func radixSortDecimal(nums []int) []int {
	if len(nums) <= 1 {
		return append([]int(nil), nums...)
	}
	src := append([]int(nil), nums...)
	buf := make([]int, len(src))
	maxVal := src[0]
	for _, x := range src {
		if x > maxVal {
			maxVal = x
		}
	}

	var count [10]int
	for exp := 1; maxVal/exp > 0; exp *= 10 {
		count = [10]int{}
		for _, x := range src {
			count[(x/exp)%10]++
		}
		for d := 1; d < 10; d++ {
			count[d] += count[d-1]
		}
		for i := len(src) - 1; i >= 0; i-- {
			digit := (src[i] / exp) % 10
			count[digit]--
			buf[count[digit]] = src[i]
		}
		src, buf = buf, src
	}
	return src
}

func main() {
	fmt.Println(radixSortDecimal([]int{329, 152, 421, 258, 108, 305}))
}
```

</details>


跑通十进制版后，仔细想想它在真实生产环境里的两个痛点。第一，十进制取位要反复做慢速的整数除法 `/` 和取模 `%`，排 32 位十进制最大数 `2147483647` 要跑整整 `10` 轮；第二，一旦数组里混进了负数（比如 `-42`），取模直接算出负下标崩溃。

### 2、再升级成工业 256 进制位运算有符号版

工业级基数排序的优化思路堪称优雅到极致，只需要借用两招 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第一招是**把进制从 `10` 换成 `256`（每次处理 8 个比特位，刚好 1 个字节）**。这样一来，慢速除法和取模彻底消失，全部换成 CPU 单周期完成的位移和按位与 `(key >>> shift) & 0xFF`，而且任意 32 位整数总共只需要固定跑 `4` 轮（`shift = 0, 8, 16, 24`），比十进制少跑一倍多的轮次！

第二招是**翻转最高符号位（`x ^ 0x80000000`）无痛兼容负数**。在计算机 32 位二进制补码里，最小负数 `-2147483648` 是 `0x80000000`、`-1` 是 `0xFFFFFFFF`、`0` 是 `0x00000000`、最大正数 `2147483647` 是 `0x7FFFFFFF`。只要给每个数统一异或一次 `0x80000000`（把最高位 `0` 变 `1`、`1` 变 `0`），所有负数就会严丝合缝地映射到无符号整数前半段 `0..2147483647`，所有非负数紧跟着映射到后半段 `2147483648..4294967295`，大小次序一丝不差！甚至连排序后都不用手动还原，因为我们直接按原值搬运，只在算字节下标时异或一下即可。

#### 💻 工业 256 进制位运算基数排序（支持全量 32 位正负整数）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def radix_sort_int32(nums: List[int]) -> List[int]:
    n = len(nums)
    if n <= 1:
        return nums[:]
    src = nums[:]
    buf = [0] * n

    for shift in (0, 8, 16, 24):
        count = [0] * 256
        for x in src:
            key = (x & 0xFFFFFFFF) ^ 0x80000000
            count[(key >> shift) & 0xFF] += 1
        for b in range(1, 256):
            count[b] += count[b - 1]
        for i in range(n - 1, -1, -1):
            key = (src[i] & 0xFFFFFFFF) ^ 0x80000000
            byte = (key >> shift) & 0xFF
            count[byte] -= 1
            buf[count[byte]] = src[i]
        src, buf = buf, src
    return src
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 工业级 256 进制位运算 LSD 基数排序：固定 4 轮，支持全部 32 位有符号整数（含负数与极值）
function radixSortInt32(nums) {
  const n = nums.length;
  if (n <= 1) return nums.slice();

  let src = new Int32Array(nums);
  let buf = new Int32Array(n);
  const count = new Int32Array(256);

  // 32 位整数刚好 4 个字节：shift 依次取 0, 8, 16, 24
  for (let shift = 0; shift < 32; shift += 8) {
    count.fill(0);

    // 关键技巧：与 0x80000000 异或翻转符号位，让所有负数自然排在非负数之前
    for (let i = 0; i < n; i++) {
      const byte = ((src[i] ^ 0x80000000) >>> shift) & 0xff;
      count[byte]++;
    }

    for (let b = 1; b < 256; b++) {
      count[b] += count[b - 1];
    }

    for (let i = n - 1; i >= 0; i--) {
      const byte = ((src[i] ^ 0x80000000) >>> shift) & 0xff;
      buf[--count[byte]] = src[i];
    }

    [src, buf] = [buf, src];
  }
  // 4 轮为偶数轮，最终结果恰好落回 src
  return Array.from(src);
}

// 运行演示与极限值自测断言
const extreme = [42, -2147483648, 0, -1, 2147483647, -100, 100, -1, 999999];
const sorted = radixSortInt32(extreme);
console.log("极限 32 位正负整数排序:", sorted);

const expected = extreme.slice().sort((a, b) => a - b);
const bigTest = Array.from({ length: 2000 }, (_, i) => ((i * 7919) % 200001) - 100000);
const bigOk = JSON.stringify(radixSortInt32(bigTest)) === JSON.stringify(bigTest.slice().sort((a, b) => a - b));
const ok = JSON.stringify(sorted) === JSON.stringify(expected) && bigOk;
console.log(ok ? "✅ 256 进制位运算有符号基数排序全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function radixSortInt32(nums: number[]): number[] {
  const n = nums.length;
  if (n <= 1) return [...nums];

  let src = new Int32Array(nums);
  let buf = new Int32Array(n);
  const count = new Int32Array(256);

  for (let shift = 0; shift < 32; shift += 8) {
    count.fill(0);
    for (let i = 0; i < n; i++) {
      count[((src[i] ^ 0x80000000) >>> shift) & 0xff]++;
    }
    for (let b = 1; b < 256; b++) count[b] += count[b - 1];
    for (let i = n - 1; i >= 0; i--) {
      const byte = ((src[i] ^ 0x80000000) >>> shift) & 0xff;
      buf[--count[byte]] = src[i];
    }
    [src, buf] = [buf, src];
  }
  return Array.from(src);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class RadixSortInt32 {
    public static int[] radixSortInt32(int[] nums) {
        int n = nums.length;
        if (n <= 1) return nums.clone();
        int[] src = nums.clone();
        int[] buf = new int[n];
        int[] count = new int[256];

        for (int shift = 0; shift < 32; shift += 8) {
            Arrays.fill(count, 0);
            for (int x : src) {
                int byteVal = ((x ^ Integer.MIN_VALUE) >>> shift) & 0xFF;
                count[byteVal]++;
            }
            for (int b = 1; b < 256; b++) count[b] += count[b - 1];
            for (int i = n - 1; i >= 0; i--) {
                int byteVal = ((src[i] ^ Integer.MIN_VALUE) >>> shift) & 0xFF;
                buf[--count[byteVal]] = src[i];
            }
            int[] tmp = src;
            src = buf;
            buf = tmp;
        }
        return src;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <array>
#include <cstdint>
#include <vector>

std::vector<int32_t> radixSortInt32(std::vector<int32_t> src) {
    const size_t n = src.size();
    if (n <= 1) return src;
    std::vector<int32_t> buf(n);
    std::array<int, 256> count{};

    for (int shift = 0; shift < 32; shift += 8) {
        count.fill(0);
        for (int32_t x : src) {
            uint32_t key = static_cast<uint32_t>(x) ^ 0x80000000u;
            ++count[(key >> shift) & 0xFFu];
        }
        for (int b = 1; b < 256; ++b) count[b] += count[b - 1];
        for (int i = static_cast<int>(n) - 1; i >= 0; --i) {
            uint32_t key = static_cast<uint32_t>(src[i]) ^ 0x80000000u;
            buf[--count[(key >> shift) & 0xFFu]] = src[i];
        }
        src.swap(buf);
    }
    return src;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func radixSortInt32(nums []int32) []int32 {
	n := len(nums)
	if n <= 1 {
		return append([]int32(nil), nums...)
	}
	src := append([]int32(nil), nums...)
	buf := make([]int32, n)

	for shift := uint(0); shift < 32; shift += 8 {
		var count [256]int
		for _, x := range src {
			key := uint32(x) ^ 0x80000000
			count[(key>>shift)&0xFF]++
		}
		for b := 1; b < 256; b++ {
			count[b] += count[b-1]
		}
		for i := n - 1; i >= 0; i-- {
			key := uint32(src[i]) ^ 0x80000000
			byteVal := (key >> shift) & 0xFF
			count[byteVal]--
			buf[count[byteVal]] = src[i]
		}
		src, buf = buf, src
	}
	return src
}

func main() {
	fmt.Println(radixSortInt32([]int32{42, -2147483648, 0, -1, 2147483647, -100, 100}))
}
```

</details>


点运行看看自测结果，哪怕混入了 `-2147483648`、`-1`、`0`、`2147483647` 等各种极限 32 位整数，固定 4 轮纯位运算扫描瞬间全部排齐，这就是大厂高性能基础设施里的真实代码水准。

## LSD 与 MSD 变种及下一步学习路线

除了我们重点实现的 **LSD（最低位优先，Least Significant Digit）基数排序**，你还会遇到它的双胞胎兄弟 **MSD（最高位优先，Most Significant Digit）基数排序**。

LSD 从低位往高位排，写法是干净的纯迭代循环、无需递归，适合等长整数或等长编码；而 MSD 从最高位（最左字符）往低位递归分桶，能直接处理**不等长字符串字典序排序**，如果某个桶里只剩 1 个字符串还能提前剪枝退出，思维上和 [字典树（Trie）](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 深度遍历几乎一脉相承，也是美国标准库与高性能字符串排序器（如 American Flag Sort）的核心引擎。甚至对于 IEEE-754 浮点数，只要按符号位规则做一次可逆的比特位映射（正数翻符号位、负数全位取反），同样能丢进 256 进制基数排序里以线性速度飙完！

到这里，整个算法导航「排序与选择」十一大算法专题就全部通关了！推荐你趁热打铁做三件收官动作把知识焊进长期记忆。

第一步打开 [快速排序 vs 归并排序](https://algo.codefather.cn/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [快速排序 vs 堆排序](https://algo.codefather.cn/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把比较排序与非比较排序的全部复杂度、稳定性、空间和硬件缓存特性串成一张完整的选型决策图。

第二步马上转战下一大高频专题 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会数据排好序之后如何以 $O(\log n)$ 解锁极速检索与二分答案威力。

第三步去刷两道硬核真题检验功底，先挑战经典线性时间难题 LeetCode 164 最大间距（同时用基数排序和鸽巢桶排各写一版对比），再做 [合并区间](https://algo.codefather.cn/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [缺失的第一个正数](https://algo.codefather.cn/problems/41-first-missing-positive?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把排序预处理与原地下标映射技巧练到炉火纯青。

## 配套 LeetCode 真题

- [#164 最大间距](https://leetcode.cn/problems/maximum-gap/) (Hard)
- [#912 排序数组](https://leetcode.cn/problems/sort-an-array/) (Medium)
- [#2343 裁剪数字后查询第 K 小的数字](https://leetcode.cn/problems/query-kth-smallest-trimmed-number/) (Medium)
- [#179 最大数](https://leetcode.cn/problems/largest-number/) (Medium)

## 常见问题 (FAQ)

**Q: 基数排序既然是 O(n) 线性时间，为什么主流编程语言（Java / C++ / Go）的内置 sort() 没把默认排序全换成基数排序？**

主要有两个工程约束。第一，通用 sort() 必须支持开发者传入任意对象和自定义比较函数（例如按复合条件或动态计算字段排序），而基数排序要求键能拆成固定字节序，不够通用。第二，基数排序必须额外开辟 O(n) 缓冲区且在小数组上清零计数表的常数开销高于快排与插入排序。因此在需要极致性能的大规模数值排序或 GPU 计算里，通常会显式调用专用基数排序库。

**Q: 为什么工业级基数排序几乎全用 256 进制（每次 8 比特），很少用教科书里的 10 进制？**

第一，256 是 2 的 8 次幂，提取当前字节只需要极快的位移加按位与 (x >>> shift) & 0xFF，彻底摆脱昂贵的十进制整数除法和取模指令。第二，排 32 位整数时，十进制最多需要跑 10 轮，而 256 进制严格只需 4 轮，内存读写流量直接砍掉 60%，同时 256 个 32 位计数器总计才占 1KB，完美常驻 CPU L1 高速缓存。

**Q: 基数排序能不能排 IEEE-754 浮点数（含正负小数）？**

完全可以！IEEE-754 浮点数的比特布局非常巧妙，正数按无符号整数看本身就是单调递增的，只要把符号位翻成 1；负数在符号位为 1 时越大的负数绝对值越大，需要把全部 32 位（或 64 位）按位取反。经过这个 O(1) 可逆比特变换后，浮点数就能直接送进 256 进制基数排序线性排完，排完后再逆变换回原样，很多图形学与 GPU 排序器都在用这招。

**Q: LSD（最低位优先）和 MSD（最高位优先）基数排序有什么区别，分别适合什么场景？**

LSD 从最右边的最低位一路向高位做纯迭代循环，每轮处理全部 n 个元素，代码简洁无递归，天然适合定长整数、时间戳、IP 和等长编码。MSD 从最左边的最高位出发递归分桶，能轻松处理长度参差不齐的字符串字典序排序，并在桶大小缩到 1 或很小时提前结束或切换插入排序，但递归管理多个子桶的编码复杂度略高。

**Q: 基数排序处理百万级数据时，如何避免每一轮都反复申请新的输出数组？**

采用「双缓冲乒乓交换（Ping-Pong Buffering）」技巧。排序开始前只一次性申请一块长度为 n 的临时数组 buf，第 1 轮从 src 写到 buf，第 2 轮交换指针直接从 buf 写回 src，第 3 轮再从 src 写到 buf。偶数轮（例如 32 位 256 进制刚好 4 轮）结束后，最终排好的结果甚至恰好自动落回原数组 src 里，连收尾拷贝都省掉了！

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

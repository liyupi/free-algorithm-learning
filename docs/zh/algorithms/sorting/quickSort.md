# 快速排序 (Quick Sort)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

快速排序是工程界应用最广的分治原地排序算法。它每轮从数组里挑出一个元素当「标杆（Pivot）」，把比标杆小的拨到左边、比标杆大的拨到右边，标杆落座正中间后再对左右两堆递归执行同样的分堆操作。

它的最大魅力在于全程原地交换、无需开辟 O(n) 辅助数组，且分区循环顺着连续内存高速扫描，CPU 缓存命中率极高，平均 O(n log n) 实战速度通常比归并排序和堆排序更快；短板在于是不稳定排序，若基准挑选不当或遇到大量重复值，朴素写法会退化到 O(n²)，必须搭配随机基准与三路分区护航。

C++ 的 std::sort（Introsort）、Go 语言的 slices.Sort（pdqsort）、Java 基本类型数组的双轴快排，以及线性求第 K 大的快速选择全都脱胎于此。牢记「选标杆、原地左右站队」这条画面直觉，你就能一举打通排序面试最高频的核心题型。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n log n)` | `O(log n)` | `O(n²)` |

![快速排序 Whiteboard Diagram](../../../../assets/whiteboard/quickSort-zh.jpg)

## 快递分拣台上的标杆分堆法

鱼皮周末去朋友的快递驿站帮忙分拣包裹，传送带上乱序堆着一排箱子，单号依次是 `[5, 2, 8, 1, 9, 3]`，需要按从小到大排整齐。

要是拿最朴素的冒泡排序或选择排序，每一轮都得把剩下的包裹从头看到尾，才仅仅把最轻或最重的一件放到位。遇上几万件包裹，比较次数直接飙到 $O(n^2)$，手都要挑酸了。

快速排序（Quick Sort）换了一套特别省劲的分堆办法。鱼皮随手挑一件包裹当「标杆件」（英文叫 **Pivot**），在台子上画条分界线，把单号小于等于标杆件的拨到左手边，大于标杆件的拨到右手边，再把标杆件插进两堆正中间。

这一轮刚一结束，标杆件就已经永久落座在它最终该待的位置上，后面再也不用动它。

接着把左边小包裹和右边大包裹分别交给两位同事，让他们照着同一套规矩继续分堆，整排包裹很快就会井井有条。

## 为什么实战里快排常比归并和堆排更快

刚学完 $O(n \log n)$ 家族的新手常常犯嘀咕，[归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 最坏也是 $O(n \log n)$ 还能保稳定，[堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 最坏也是 $O(n \log n)$ 还严格 $O(1)$ 空间，凭什么 C++ 的 `std::sort` 和 Go 语言的 `slices.Sort` 底层主力依然是快速排序？

![快速排序连续内存顺序扫描命中 CPU 缓存对比堆排序跳跃访存未命中](../../../../assets/whiteboard/quickSort-cache-locality-zh.jpg)

答案藏在现代计算机的硬件脾气里。

第一点是**原地零辅助数组**。快速排序所有的交换都在原数组内部完成，不需要像归并排序那样额外申请一块同样大小的 $O(n)$ 临时缓冲区，也不用把数据在两个数组之间来回倒腾，多出来的内存只有平均 $O(\log n)$ 的递归调用栈。

第二点是**极致的 CPU 缓存局部性**。堆排序调整父子节点时下标按 `i -> 2i + 1 -> 4i + 3` 成倍跳跃，在几百万元素的大数组上频频触发 CPU 缓存未命中（Cache Miss）；而快速排序的分区循环顺着连续内存一格格顺序扫描，完美搭上 CPU 缓存行预取的顺风车。

**靠着极小的常数因子与超高的缓存命中率，快速排序在真实内存数组上常常比堆排序快两到三倍。**

## 一步步手算一轮分区全过程

为了看清「分区（Partition）」是怎么在原数组里腾挪元素的，我们拿 `[5, 2, 8, 1, 9, 3]` 现场走一遍经典的 Lomuto 单边扫描分区。

![Lomuto 单边扫描分区中边界指针 i 与扫描指针 j 协同让标杆 3 归位](../../../../assets/whiteboard/quickSort-lomuto-partition-zh.jpg)

我们选末尾元素 `3` 当标杆 `pivot`，再准备两根下标指针。边界指针 `i` 从 `0` 出发，标记「已经确认小于等于 `3` 的区域」下一个落脚点；遍历指针 `j` 负责从下标 `0` 一路检查到下标 `4`。

| 步骤 | 遍历指针 `j` 与当前值 | 判断 `arr[j] <= 3` | 执行动作 | 当前数组状态 | 更新后的 `i` |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `j = 0`（`5`） | 不满足 | 跳过不动 | `[5, 2, 8, 1, 9, 3]` | `0` |
| 第 2 步 | `j = 1`（`2`） | 满足 | 交换 `arr[0]` 与 `arr[1]` | `[2, 5, 8, 1, 9, 3]` | `1` |
| 第 3 步 | `j = 2`（`8`） | 不满足 | 跳过不动 | `[2, 5, 8, 1, 9, 3]` | `1` |
| 第 4 步 | `j = 3`（`1`） | 满足 | 交换 `arr[1]` 与 `arr[3]` | `[2, 1, 8, 5, 9, 3]` | `2` |
| 第 5 步 | `j = 4`（`9`） | 不满足 | 跳过不动 | `[2, 1, 8, 5, 9, 3]` | `2` |
| 收尾归位 | 循环结束 | 标杆归位 | 交换 `arr[2]` 与 `arr[5]` | `[2, 1, 3, 5, 9, 8]` | 标杆锁定 `2` |

看一眼收尾后的 `[2, 1, 3, 5, 9, 8]`，标杆 `3` 已经稳稳站在下标 `2` 上，左边的 `[2, 1]` 全比它小，右边的 `[5, 9, 8]` 全比它大。接下来只要对左半段 `[0, 1]` 和右半段 `[3, 5]` 递归跑同一套代码即可。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好 / 平均时间复杂度 | $O(n \log n)$ | 标杆大致均分区间时，树高约 $\log_2 n$，每层扫描 $O(n)$ |
| 最坏时间复杂度 | $O(n^2)$ | 固定选端且遇有序输入或全重复输入，递归树退化成链表 |
| 额外空间复杂度 | 平均 $O(\log n)$（最坏 $O(n)$） | 原地分区，仅消耗递归调用栈（先递归短侧可锁死 $O(\log n)$） |
| 排序稳定性 | 不稳定 | 分区跨距离交换会颠倒相等元素的原始次序 |

## 朴素快排的三大致命软肋与工业级解药

理解了分区骨架之后，能不能把快排写到生产级别，全看你能不能化解下面三个经典软肋。

![三路快速排序（荷兰国旗分区）把数组划为小于、等于、大于三段跳过重复区](../../../../assets/whiteboard/quickSort-3way-dutch-flag-zh.jpg)

第一个软肋是**遇到已经排好序的数组**。要是代码死板地每次都拿首元素或尾元素当标杆，遇到 `[1, 2, 3, 4, 5]` 时，每轮分区只能剥掉可怜的 `1` 个元素，剩下 `n - 1` 个全堆在同一侧。递归树歪成一条长为 $n$ 的长链，耗时瞬间退化成 $O(n^2)$，十万级数据直接爆栈！破解办法极其优雅，每次分区前在 `[left, right]` 里**随机抽一个下标**（或者取首、中、尾三数中位数）换到标杆位，这套随机化快排就能让恶意输入几乎无从下手。

第二个软肋是**遇到海量重复键值**。面对 `[2, 2, 2, 2, 2]` 或者只有几种取值的数组（比如按会员等级排序的百万用户表），普通两路 Lomuto 分区即便随机选标杆，所有相等的 `2` 还是会被一股脑塞进同一侧，照样退化回 $O(n^2)$！解药就是**三路快速排序（荷兰国旗分区）**，用 `lt` 和 `gt` 两道隔板把数组一口气拆成「严格小于标杆」「等于标杆」「严格大于标杆」三段。中间等于标杆的那一整大片已经永久归位，后续直接跳过不再递归，面对全重复数组甚至能跑出惊人的 $O(n)$！

第三个软肋是**不稳定排序**。分区交换经常跨越很远距离把元素对调，相同键值的原有先后顺序会被打乱。如果业务需要多字段保序，老老实实交给 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 TimSort 就省心多了。

## 工业界四大顶级标准库的快排改造

真实语言标准库可不是直接把教科书快排粘上去就上线了，四大主流生态都在快排基础上做足了工程防护。

![C++ std::sort 内省排序 Introsort 的快排、堆排与插排三段协作流](../../../../assets/whiteboard/quickSort-introsort-hybrid-zh.jpg)

第一个代表是 **C++ `std::sort` 的内省排序（Introsort）**。它默认用快速排序全速冲刺，同时悄悄记录当前递归深度；一旦深度超过 $2 \log_2 n$（说明撞上了罕见的坏分割），立刻无缝切换成 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 封死 $O(n^2)$ 退化风险；当子数组切小到 16 个元素以内，再自动切换成 [插入排序](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 收尾，集三家之所长。

第二个代表是 **Go `slices.Sort` 与 Rust `sort_unstable` 的模式消除快排（pdqsort）**。它融合了三路分区思路与局部有序模式探测，遇到已排序、逆序、器官管道或大量重复等对抗数据时自动识别并打破退化，既保留了快排的缓存极速，又把最坏时间牢牢锁在 $O(n \log n)$。

第三个代表是 **Java `Arrays.sort` 基本类型数组的双轴快排（Dual-Pivot QuickSort）**。对 `int[]`、`long[]` 这类基本类型根本不需要稳定排序，Java 一次挑选两个标杆把数组切成三段，有效减少了内存扫描次数和缓存未命中率，在实测基准里比经典单轴快排更进一步。

第四个代表是**高并发监控与榜单里的 Top-K 快速选择**。比如鱼皮在「编程导航」监控后台计算 50 万次接口请求的 P99 响应时间，或者求榜单第 K 名，根本没必要把 50 万个数全部排整齐。借用快排分区后，只需判断目标下标落在标杆左侧还是右侧，**丢掉另一半只递归一侧**，就能把平均耗时从 $O(n \log n)$ 一举砍到线性 $O(n)$，这就是大厂面试常客 [快速选择（Top-K）](https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 快排、归并与堆排怎么一锤定音选型

如果你在面试里被问到「$O(n \log n)$ 三巨头怎么选」，按下面三条铁律回答几乎满分。

追求内存数组极致平均速度且不要求稳定，选快速排序（工程里用内省排序或 pdqsort 防退化）；要求相等元素顺序稳定、排序对象是单链表或者数据超过内存需要外部排序，选 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；要求绝对 $O(1)$ 额外空间且零递归栈、或者做动态数据流 Top-K，选 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

想看完整的逐维对照表和面试高频追问，推荐一并查阅站内的 [快速排序 vs 归并排序深度对比](https://algo.codefather.cn/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [快速排序 vs 堆排序深度对比](https://algo.codefather.cn/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现随机化基础版与工业级三路快排

面试手撕快排时，写出不带随机化的死板版本很容易被面试官拿有序数组当场卡住。下面我们分两步敲出两套过硬模板，先写带随机基准的标准快速排序，再升级成通吃大量重复值和小区间插入收尾的**三路快速排序**。

### 1、随机基准快速排序（规避有序输入 $O(n^2)$ 陷阱）

注意分区前这两行黄金防坑代码，先在 `[left, right]` 范围内随机抽一个 `randIdx`，把它和末尾 `right` 交换后再走 Lomuto 分区。下面代码支持切换六种主流语言，点运行还能直接测试随机数组、已排序数组和完全倒序数组。

#### 💻 随机基准快速排序（规避有序输入退化）

<details open>
<summary><b>Python</b></summary>

```python
import random

def quick_sort_randomized(arr: list[int], left: int = 0, right: int | None = None) -> list[int]:
    if right is None:
        right = len(arr) - 1
    if left >= right:
        return arr

    rand_idx = random.randint(left, right)
    arr[rand_idx], arr[right] = arr[right], arr[rand_idx]

    pivot = arr[right]
    i = left
    for j in range(left, right):
        if arr[j] <= pivot:
            arr[i], arr[j] = arr[j], arr[i]
            i += 1
    arr[i], arr[right] = arr[right], arr[i]

    quick_sort_randomized(arr, left, i - 1)
    quick_sort_randomized(arr, i + 1, right)
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function quickSortRandomized(arr, left = 0, right = arr.length - 1) {
  if (left >= right) return arr;

  // 在 [left, right] 内随机选一个基准并交换到末尾，避免有序数组退化成 O(n^2)
  const randIdx = left + Math.floor(Math.random() * (right - left + 1));
  const tmpPivot = arr[randIdx];
  arr[randIdx] = arr[right];
  arr[right] = tmpPivot;

  const pivotIndex = partition(arr, left, right);
  quickSortRandomized(arr, left, pivotIndex - 1);
  quickSortRandomized(arr, pivotIndex + 1, right);
  return arr;
}

function partition(arr, left, right) {
  const pivot = arr[right];
  let i = left;
  for (let j = left; j < right; j++) {
    if (arr[j] <= pivot) {
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
      i++;
    }
  }
  const tmp = arr[i];
  arr[i] = arr[right];
  arr[right] = tmp;
  return i;
}

const randomArr = [5, 2, 8, 1, 9, 3, 7, 4, 6];
const sortedArr = [1, 2, 3, 4, 5, 6, 7, 8];
const reversedArr = [8, 7, 6, 5, 4, 3, 2, 1];

const r1 = quickSortRandomized(randomArr.slice());
const r2 = quickSortRandomized(sortedArr.slice());
const r3 = quickSortRandomized(reversedArr.slice());

console.log("随机数组:", JSON.stringify(r1));
console.log("倒序数组:", JSON.stringify(r3));

const ok =
  JSON.stringify(r1) === "[1,2,3,4,5,6,7,8,9]" &&
  JSON.stringify(r2) === "[1,2,3,4,5,6,7,8]" &&
  JSON.stringify(r3) === "[1,2,3,4,5,6,7,8]" &&
  JSON.stringify(quickSortRandomized([])) === "[]";
console.log(ok ? "✅ 随机基准快速排序全部自测通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function quickSortRandomized(arr: number[], left = 0, right = arr.length - 1): number[] {
  if (left >= right) return arr;
  const randIdx = left + Math.floor(Math.random() * (right - left + 1));
  [arr[randIdx], arr[right]] = [arr[right], arr[randIdx]];

  const pivot = arr[right];
  let i = left;
  for (let j = left; j < right; j++) {
    if (arr[j] <= pivot) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }
  [arr[i], arr[right]] = [arr[right], arr[i]];

  quickSortRandomized(arr, left, i - 1);
  quickSortRandomized(arr, i + 1, right);
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.concurrent.ThreadLocalRandom;

public class QuickSortRandomized {
    public static void sort(int[] arr, int left, int right) {
        if (left >= right) return;
        int randIdx = ThreadLocalRandom.current().nextInt(left, right + 1);
        swap(arr, randIdx, right);

        int pivot = arr[right], i = left;
        for (int j = left; j < right; j++) {
            if (arr[j] <= pivot) swap(arr, i++, j);
        }
        swap(arr, i, right);

        sort(arr, left, i - 1);
        sort(arr, i + 1, right);
    }

    private static void swap(int[] arr, int a, int b) {
        int tmp = arr[a]; arr[a] = arr[b]; arr[b] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cstdlib>
#include <utility>
#include <vector>

void quickSortRandomized(std::vector<int>& arr, int left, int right) {
    if (left >= right) return;
    int randIdx = left + std::rand() % (right - left + 1);
    std::swap(arr[randIdx], arr[right]);

    int pivot = arr[right], i = left;
    for (int j = left; j < right; ++j) {
        if (arr[j] <= pivot) std::swap(arr[i++], arr[j]);
    }
    std::swap(arr[i], arr[right]);

    quickSortRandomized(arr, left, i - 1);
    quickSortRandomized(arr, i + 1, right);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

import "math/rand"

func QuickSortRandomized(arr []int, left, right int) {
	if left >= right {
		return
	}
	randIdx := left + rand.Intn(right-left+1)
	arr[randIdx], arr[right] = arr[right], arr[randIdx]

	pivot := arr[right]
	i := left
	for j := left; j < right; j++ {
		if arr[j] <= pivot {
			arr[i], arr[j] = arr[j], arr[i]
			i++
		}
	}
	arr[i], arr[right] = arr[right], arr[i]

	QuickSortRandomized(arr, left, i-1)
	QuickSortRandomized(arr, i+1, right)
}
```

</details>


### 2、工业级三路快速排序（荷兰国旗分区 + 小数组插排收尾）

遇到 LeetCode 912（排序数组）里塞满几万个相同数字的刁钻测试用例时，普通两路快排往往直接超时。下面这套三路快排维护三个动态区间，`[left .. lt - 1]` 严格小于标杆，`[lt .. i - 1]` 严格等于标杆，`[gt + 1 .. right]` 严格大于标杆；同时在区间长度小于 `16` 时直接切换插入排序收尾，并在递归时优先处理较短区间思路防爆栈！

#### 💻 工业级三路快速排序（荷兰国旗分区 + 小数组插排收尾）

<details open>
<summary><b>Python</b></summary>

```python
import random

def _insertion_slice(arr: list[int], left: int, right: int) -> None:
    for i in range(left + 1, right + 1):
        key = arr[i]
        j = i - 1
        while j >= left and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key

def quick_sort_3way(arr: list[int], left: int = 0, right: int | None = None) -> list[int]:
    if right is None:
        right = len(arr) - 1
    while left < right:
        if right - left < 16:
            _insertion_slice(arr, left, right)
            return arr
        rand_idx = random.randint(left, right)
        arr[rand_idx], arr[left] = arr[left], arr[rand_idx]
        pivot = arr[left]

        lt, i, gt = left, left + 1, right
        while i <= gt:
            if arr[i] < pivot:
                arr[lt], arr[i] = arr[i], arr[lt]
                lt += 1
                i += 1
            elif arr[i] > pivot:
                arr[i], arr[gt] = arr[gt], arr[i]
                gt -= 1
            else:
                i += 1

        if lt - left < right - gt:
            quick_sort_3way(arr, left, lt - 1)
            left = gt + 1
        else:
            quick_sort_3way(arr, gt + 1, right)
            right = lt - 1
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function insertionSortSlice(arr, left, right) {
  for (let i = left + 1; i <= right; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= left && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}

function quickSort3Way(arr, left = 0, right = arr.length - 1) {
  // 尾递归循环优化：始终优先递归较短区间，栈深度严格不超过 O(log n)
  while (left < right) {
    // 小区间切换成插入排序收尾，压低递归与分支常数
    if (right - left < 16) {
      insertionSortSlice(arr, left, right);
      return arr;
    }

    const randIdx = left + Math.floor(Math.random() * (right - left + 1));
    const tmpP = arr[randIdx];
    arr[randIdx] = arr[left];
    arr[left] = tmpP;
    const pivot = arr[left];

    // 不变量：[left..lt-1] < pivot，[lt..i-1] == pivot，[gt+1..right] > pivot
    let lt = left;
    let i = left + 1;
    let gt = right;

    while (i <= gt) {
      if (arr[i] < pivot) {
        const tmp = arr[lt];
        arr[lt] = arr[i];
        arr[i] = tmp;
        lt++;
        i++;
      } else if (arr[i] > pivot) {
        const tmp = arr[i];
        arr[i] = arr[gt];
        arr[gt] = tmp;
        // 注意：换过来的 arr[gt] 尚未检查，i 保持不动
        gt--;
      } else {
        i++;
      }
    }

    // 等于标杆的 [lt..gt] 整段已永久归位，跳过不递归
    if (lt - left < right - gt) {
      quickSort3Way(arr, left, lt - 1);
      left = gt + 1;
    } else {
      quickSort3Way(arr, gt + 1, right);
      right = lt - 1;
    }
  }
  return arr;
}

// 压测 10,000 个仅有 5 种取值的超高重复数组
const heavyDupes = [];
for (let k = 0; k < 10000; k++) {
  heavyDupes.push((k * 7) % 5);
}
quickSort3Way(heavyDupes);

let isSorted = true;
for (let k = 1; k < heavyDupes.length; k++) {
  if (heavyDupes[k - 1] > heavyDupes[k]) {
    isSorted = false;
    break;
  }
}

const small = quickSort3Way([3, 1, 2, 3, 2, 1, 3]);
console.log("小样例三路快排:", JSON.stringify(small));
console.log("10,000 高重复数组首尾:", heavyDupes[0], "...", heavyDupes[9999]);
console.log(isSorted && JSON.stringify(small) === "[1,1,2,2,3,3,3]" ? "✅ 工业级三路快排自测与高重复压测通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function insertionSlice(arr: number[], left: number, right: number): void {
  for (let i = left + 1; i <= right; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= left && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}

export function quickSort3Way(arr: number[], left = 0, right = arr.length - 1): number[] {
  while (left < right) {
    if (right - left < 16) {
      insertionSlice(arr, left, right);
      return arr;
    }
    const randIdx = left + Math.floor(Math.random() * (right - left + 1));
    [arr[randIdx], arr[left]] = [arr[left], arr[randIdx]];
    const pivot = arr[left];

    let lt = left, i = left + 1, gt = right;
    while (i <= gt) {
      if (arr[i] < pivot) {
        [arr[lt], arr[i]] = [arr[i], arr[lt]];
        lt++;
        i++;
      } else if (arr[i] > pivot) {
        [arr[i], arr[gt]] = [arr[gt], arr[i]];
        gt--;
      } else {
        i++;
      }
    }

    if (lt - left < right - gt) {
      quickSort3Way(arr, left, lt - 1);
      left = gt + 1;
    } else {
      quickSort3Way(arr, gt + 1, right);
      right = lt - 1;
    }
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.concurrent.ThreadLocalRandom;

public class QuickSort3Way {
    public static void sort(int[] arr, int left, int right) {
        while (left < right) {
            if (right - left < 16) {
                insertionSlice(arr, left, right);
                return;
            }
            int randIdx = ThreadLocalRandom.current().nextInt(left, right + 1);
            swap(arr, randIdx, left);
            int pivot = arr[left];

            int lt = left, i = left + 1, gt = right;
            while (i <= gt) {
                if (arr[i] < pivot) swap(arr, lt++, i++);
                else if (arr[i] > pivot) swap(arr, i, gt--);
                else i++;
            }

            if (lt - left < right - gt) {
                sort(arr, left, lt - 1);
                left = gt + 1;
            } else {
                sort(arr, gt + 1, right);
                right = lt - 1;
            }
        }
    }

    private static void insertionSlice(int[] arr, int left, int right) {
        for (int i = left + 1; i <= right; i++) {
            int key = arr[i], j = i - 1;
            while (j >= left && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }

    private static void swap(int[] arr, int a, int b) {
        int tmp = arr[a]; arr[a] = arr[b]; arr[b] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cstdlib>
#include <utility>
#include <vector>

static void insertionSlice(std::vector<int>& arr, int left, int right) {
    for (int i = left + 1; i <= right; ++i) {
        int key = arr[i], j = i - 1;
        while (j >= left && arr[j] > key) {
            arr[j + 1] = arr[j];
            --j;
        }
        arr[j + 1] = key;
    }
}

void quickSort3Way(std::vector<int>& arr, int left, int right) {
    while (left < right) {
        if (right - left < 16) {
            insertionSlice(arr, left, right);
            return;
        }
        int randIdx = left + std::rand() % (right - left + 1);
        std::swap(arr[randIdx], arr[left]);
        int pivot = arr[left];

        int lt = left, i = left + 1, gt = right;
        while (i <= gt) {
            if (arr[i] < pivot) std::swap(arr[lt++], arr[i++]);
            else if (arr[i] > pivot) std::swap(arr[i], arr[gt--]);
            else ++i;
        }

        if (lt - left < right - gt) {
            quickSort3Way(arr, left, lt - 1);
            left = gt + 1;
        } else {
            quickSort3Way(arr, gt + 1, right);
            right = lt - 1;
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

import "math/rand"

func insertionSlice(arr []int, left, right int) {
	for i := left + 1; i <= right; i++ {
		key := arr[i]
		j := i - 1
		for j >= left && arr[j] > key {
			arr[j+1] = arr[j]
			j--
		}
		arr[j+1] = key
	}
}

func QuickSort3Way(arr []int, left, right int) {
	for left < right {
		if right-left < 16 {
			insertionSlice(arr, left, right)
			return
		}
		randIdx := left + rand.Intn(right-left+1)
		arr[randIdx], arr[left] = arr[left], arr[randIdx]
		pivot := arr[left]

		lt, i, gt := left, left+1, right
		for i <= gt {
			if arr[i] < pivot {
				arr[lt], arr[i] = arr[i], arr[lt]
				lt++
				i++
			} else if arr[i] > pivot {
				arr[i], arr[gt] = arr[gt], arr[i]
				gt--
			} else {
				i++
			}
		}

		if lt-left < right-gt {
			QuickSort3Way(arr, left, lt-1)
			left = gt + 1
		} else {
			QuickSort3Way(arr, gt+1, right)
			right = lt - 1
		}
	}
}
```

</details>


点开 JavaScript 标签页运行一下，看它面对 10,000 个高重复数组瞬间毫秒级通过自测，你就彻底明白为什么大厂面试官一见三路快排就眼前一亮。

## 快排家族的高频变种

除了上面亲手写完的**随机化两路快排**和**三路快排**，还有三个经典变种值得认识。

第一种是**Hoare 双向指针分区**。左右两根指针从数组两端往中间夹逼，左边找到大于等于标杆的停下、右边找到小于等于标杆的停下再互换。它在随机数组上的平均交换次数只有 Lomuto 单边扫描的三分之一，遇到全相等数组也能均匀切半不会退化（写的时候要特别留意循环边界和递归分割点 `j` 与 `j + 1`）。

第二种是**双轴快速排序（Dual-Pivot QuickSort）**，即 Java 基本类型数组的御用排序算法。

第三种是只往目标一侧递归的 [快速选择（Top-K）](https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，平均 $O(n)$ 秒杀第 K 大、中位数与前 K 个高频问题。

## 学完快速排序后推荐继续学什么

把快排的随机基准和三路分区收入囊中之后，你的经典排序六大核心就正式通关了，趁着手感最顺推荐沿下面三步收官进阶。

第一步顺手拿下快排的直系近亲 [快速选择（Top-K）](https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及兜底搭档 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，彻底补全比较排序全家桶。

第二步去站内精读 [快速排序 vs 归并排序深度对比](https://algo.codefather.cn/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [快速排序 vs 堆排序深度对比](https://algo.codefather.cn/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把大厂面试常问的选型与底层缓存题准备到滴水不漏。

第三步直接动手连刷三道快排思想的王牌真题，用 [颜色分类](https://algo.codefather.cn/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 亲手默写三路荷兰国旗分区，用 [数组中的第 K 个最大元素](https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 验收快速选择，再用 [合并区间](https://algo.codefather.cn/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把排序变成解题的起手式。

## 配套 LeetCode 真题

- [#912 排序数组](https://leetcode.cn/problems/sort-an-array/) (Medium)
- [#75 颜色分类（三路快排）](https://leetcode.cn/problems/sort-colors/) (Medium)
- [#215 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)
- [#973 最接近原点的 K 个点](https://leetcode.cn/problems/k-closest-points-to-origin/) (Medium)

## 常见问题 (FAQ)

**Q: 快速排序的最坏时间复杂度为什么是 O(n²)，怎么防止触发？**

如果每轮选出来的标杆恰好都是当前区间的最小值或最大值（比如固定选末尾元素去排一个已经有序的数组），分区后一侧是空的、另一侧还剩 n - 1 个元素，递归深度退化成 n，总比较次数变成 n(n - 1)/2 即 O(n²)。工程上通过随机选标杆、三数取中、三路分区（防海量重复）以及 Introsort 递归深度兜底切换堆排序来彻底杜绝。

**Q: 快速排序明明是原地排序，空间复杂度为什么是 O(log n) 却不记作 O(1)？**

虽然快速排序的分区交换完全在原数组内进行、没开辅助数组，但递归调用本身会在系统调用栈上压入栈帧保存左右边界。平均情况下递归树高为 O(log n)，最坏退化时可能高达 O(n)。如果采用尾递归消除（每次先递归较短的那一侧，较长一侧用循环迭代），就能把最坏情况下的栈空间也严格压死在 O(log n) 以内。

**Q: Lomuto 单边分区和 Hoare 双向指针分区有什么区别？**

Lomuto 分区单向扫描，代码直观好记且结束后标杆直接落在返回下标处，面试最容易一次写对，但交换次数偏多且遇到全重复数组会退化；Hoare 分区让左右指针相向夹逼，平均交换次数比 Lomuto 少约 3 倍，对全重复数组也能均匀对半切分，不过返回下标只是分割边界而非标杆最终位置，递归边界容易写错。

**Q: 为什么说快速排序在真实硬件上常常比堆排序快两到三倍？**

两者的渐近复杂度同为 O(n log n)，胜负手在于 CPU 缓存局部性与比较次数常数。快排在分区时沿连续内存地址顺序读写，现代 CPU 的缓存行预取几乎次次命中；堆排序每次下沉都要在下标 i 和 2i + 1 之间大跨度跳跃访问，大数组上会产生大量 Cache Miss，而且堆排序的每步元素移动和比较常数也略高于快排。

**Q: 三路快速排序（荷兰国旗问题）和普通快排相比强在哪里？**

三路快排维护 lt、i、gt 三根指针，一趟扫描把数组划成严格小于、等于、严格大于标杆三段。所有等于标杆的元素在当轮全部归位，不再参与后续递归。面对业务里非常常见的枚举值、评分、状态码等低基数高重复数据，它能避免切分失衡并把耗时一路压低到接近 O(n)。

**Q: 快速排序能直接用来给单向链表排序吗？**

理论上可以把链表拆成小于、等于、大于基准三条子链表再拼接实现链表快排，但单链表不支持随机下标访问（难以高效三数取中或随机选基准），而且在最坏情况下依然有退化成 O(n²) 的风险。所以在面试与工程里，给单向链表排序几乎统一首选归并排序。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

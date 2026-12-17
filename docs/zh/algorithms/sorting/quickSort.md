# 快速排序 (Quick Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

快速排序（Quick Sort），选一个基准元素让数组左右站队，再分治递归，平均 O(n log n) 原地排序，工程界应用最广。它的典型时间复杂度为 O(n log n)，空间复杂度为 O(log n)，属于不稳定算法，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n log n)` | `O(log n)` | `O(n²)` |

![快速排序 Whiteboard Diagram](../../../../assets/whiteboard/quickSort-zh.jpg)

## 快递分拣台上的分堆法

鱼皮周末去朋友的快递驿站帮忙分拣包裹，传送带上乱序堆着一排箱子，单号依次是 `[5, 2, 8, 1, 9, 3]`，需要按从小到大排整齐。

要是用最朴素的冒泡排序或选择排序，每一轮都得把剩下的包裹从头到尾看一遍，才仅仅把最轻或最重的一件放到位。遇上几万件包裹，比较次数直接飙到 $O(n^2)$，手都要挑酸了。

快速排序（Quick Sort）换了一种特别省劲的分堆办法。鱼皮随手挑一件包裹当「标杆件」（英文叫 **Pivot**），在台子上画条分界线，把单号小于等于标杆件的拨到左手边，大于标杆件的拨到右手边，最后把标杆件插在两堆正中间。

这一轮刚一结束，标杆件就已经永久落座在它最终该待的位置上，后面再也不用动它。

接着把左边小包裹和右边大包裹分别交给两位同事，让他们照着同一套规矩继续分堆，整排包裹很快就会井井有条。

## 为什么工程库都爱快排

不少人会犯嘀咕，既然归并排序不管遇到什么数据都能稳稳保住 $O(n \log n)$，为什么 C++ 的 `std::sort` 和 Go 语言的 `slices.Sort` 底层核心还是偏爱快速排序？

原因藏在计算机硬件的脾气里。

一方面，快排的所有交换都在原数组内部直接完成，不用像归并排序那样额外开一块同样大小的辅助数组。它多占的内存只有递归调用栈，平均也就 $O(\log n)$。

另一方面，分区循环始终顺着连续内存从左往右扫描，特别贴合现代 CPU 的多级缓存预取机制，缓存命中率很高。靠着这两点，快排在实际运行时的常数非常小，往往比同为原地排序的堆排序快上两三倍。

## 一步步手算一轮分区

为了看清「分区（Partition）」是怎么在原数组里腾挪元素的，我们拿 `[5, 2, 8, 1, 9, 3]` 现场走一遍。

我们选末尾的 `3` 当标杆件 `pivot`，再准备两个下标。边界指针 `i` 从 `0` 出发，标记「已经确认小于等于 `3` 的区域」下一个落脚点；遍历指针 `j` 负责从下标 `0` 一路检查到下标 `4`。

| 步骤 | 遍历指针 `j` 与当前值 | 判断 `arr[j] <= 3` | 执行动作 | 当前数组状态 | 更新后的 `i` |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `j = 0`（`5`） | 不满足 | 跳过不动 | `[5, 2, 8, 1, 9, 3]` | `0` |
| 第 2 步 | `j = 1`（`2`） | 满足 | 交换 `arr[0]` 与 `arr[1]` | `[2, 5, 8, 1, 9, 3]` | `1` |
| 第 3 步 | `j = 2`（`8`） | 不满足 | 跳过不动 | `[2, 5, 8, 1, 9, 3]` | `1` |
| 第 4 步 | `j = 3`（`1`） | 满足 | 交换 `arr[1]` 与 `arr[3]` | `[2, 1, 8, 5, 9, 3]` | `2` |
| 第 5 步 | `j = 4`（`9`） | 不满足 | 跳过不动 | `[2, 1, 8, 5, 9, 3]` | `2` |
| 收尾归位 | 循环结束 | 标杆归位 | 交换 `arr[2]` 与 `arr[5]` | `[2, 1, 3, 5, 9, 8]` | 标杆落在 `2` |

看一眼收尾后的 `[2, 1, 3, 5, 9, 8]`，标杆 `3` 已经稳稳站在了下标 `2` 上，左边的 `[2, 1]` 全比它小，右边的 `[5, 9, 8]` 全比它大。接下来只要对左半段 `[0, 1]` 和右半段 `[3, 5]` 递归跑同一套代码就行。

只要每一轮挑出的标杆差不多落在区间中间，数组规模每一层都会近似减半。递归树深大约是 $\log_2 n$，每层加起来正好扫描 $n$ 个元素，平均时间复杂度就是 $O(n \log n)$。

## 最容易踩的三个坑

理解了分区骨架后，写代码和面试时有三个坑一定要避开。

第一个坑是碰到**已经排好序的数组**。要是代码死板地每次都挑首元素或尾元素当标杆，遇到 `[1, 2, 3, 4, 5]` 时，每轮分区只能剥掉可怜的 `1` 个元素，剩下 `n - 1` 个全堆在同一边。

这样一来，递归树会歪成一条长为 $n$ 的长链，时间复杂度瞬间退化成 $O(n^2)$，严重时甚至直接爆栈。破解办法只要两行代码，每次分区前先在 `[left, right]` 里随机抽一个下标，和末尾元素交换后再当标杆。这套**随机化快速排序**能让最坏情况几乎不可能被恶意输入触发。

第二个坑是遇上**大量重复元素**。面对 `[2, 2, 2, 2, 2]` 这种数组，普通的两路分区照样会把所有相等元素塞到同一边，导致划分失衡。

工程里遇到这种情况会切成**三路快速排序**（也叫荷兰国旗分区），一口气把数组分成「严格小于标杆」「等于标杆」「严格大于标杆」三段。中间相等的那一整块已经全部归位，后续直接跳过不再递归，面对全重复数组甚至能跑出 $O(n)$。

第三个坑是**排序稳定性**。分区时经常跨着很远的距离直接交换两个元素，原本排在后面的相同数值可能被换到前面去，所以快排是不稳定排序。

如果你的业务要求相等记录保持原本的先后顺序（比如订单按金额排序时，同金额订单维持下单先后），直接改用归并排序或 TimSort 就省心多了。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
import random

def quick_sort(arr: list[int], left: int = 0, right: int | None = None) -> list[int]:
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

    quick_sort(arr, left, i - 1)
    quick_sort(arr, i + 1, right)
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function quickSort(arr, left = 0, right = arr.length - 1) {
  if (left >= right) return arr;
  // 随机选基准并交换到末尾，避免有序数组退化为 O(n^2)
  const randIdx = left + Math.floor(Math.random() * (right - left + 1));
  [arr[randIdx], arr[right]] = [arr[right], arr[randIdx]];

  const pivotIndex = partition(arr, left, right);
  quickSort(arr, left, pivotIndex - 1);
  quickSort(arr, pivotIndex + 1, right);
  return arr;
}

function partition(arr, left, right) {
  const pivot = arr[right];
  let i = left;
  for (let j = left; j < right; j++) {
    if (arr[j] <= pivot) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }
  [arr[i], arr[right]] = [arr[right], arr[i]];
  return i;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function quickSort(arr: number[], left = 0, right = arr.length - 1): number[] {
  if (left >= right) return arr;
  const randIdx = left + Math.floor(Math.random() * (right - left + 1));
  [arr[randIdx], arr[right]] = [arr[right], arr[randIdx]];

  const p = partition(arr, left, right);
  quickSort(arr, left, p - 1);
  quickSort(arr, p + 1, right);
  return arr;
}

function partition(arr: number[], left: number, right: number): number {
  const pivot = arr[right];
  let i = left;
  for (let j = left; j < right; j++) {
    if (arr[j] <= pivot) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }
  [arr[i], arr[right]] = [arr[right], arr[i]];
  return i;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.concurrent.ThreadLocalRandom;

public class QuickSort {
    public static void sort(int[] arr, int left, int right) {
        if (left >= right) return;
        int randIdx = ThreadLocalRandom.current().nextInt(left, right + 1);
        swap(arr, randIdx, right);

        int p = partition(arr, left, right);
        sort(arr, left, p - 1);
        sort(arr, p + 1, right);
    }

    private static int partition(int[] arr, int left, int right) {
        int pivot = arr[right], i = left;
        for (int j = left; j < right; j++) {
            if (arr[j] <= pivot) swap(arr, i++, j);
        }
        swap(arr, i, right);
        return i;
    }

    private static void swap(int[] a, int i, int j) {
        int tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <cstdlib>
#include <utility>

int partition(std::vector<int>& arr, int left, int right) {
    int randIdx = left + std::rand() % (right - left + 1);
    std::swap(arr[randIdx], arr[right]);
    int pivot = arr[right], i = left;
    for (int j = left; j < right; ++j) {
        if (arr[j] <= pivot) std::swap(arr[i++], arr[j]);
    }
    std::swap(arr[i], arr[right]);
    return i;
}

void quickSort(std::vector<int>& arr, int left, int right) {
    if (left >= right) return;
    int p = partition(arr, left, right);
    quickSort(arr, left, p - 1);
    quickSort(arr, p + 1, right);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

import "math/rand"

func QuickSort(arr []int, left, right int) {
	if left >= right {
		return
	}
	r := left + rand.Intn(right-left+1)
	arr[r], arr[right] = arr[right], arr[r]

	pivot, i := arr[right], left
	for j := left; j < right; j++ {
		if arr[j] <= pivot {
			arr[i], arr[j] = arr[j], arr[i]
			i++
		}
	}
	arr[i], arr[right] = arr[right], arr[i]

	QuickSort(arr, left, i-1)
	QuickSort(arr, i+1, right)
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdlib.h>

static void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }

static int partition(int arr[], int left, int right) {
    int r = left + rand() % (right - left + 1);
    swap(&arr[r], &arr[right]);
    int pivot = arr[right], i = left;
    for (int j = left; j < right; j++) {
        if (arr[j] <= pivot) swap(&arr[i++], &arr[j]);
    }
    swap(&arr[i], &arr[right]);
    return i;
}

void quickSort(int arr[], int left, int right) {
    if (left >= right) return;
    int p = partition(arr, left, right);
    quickSort(arr, left, p - 1);
    quickSort(arr, p + 1, right);
}
```

</details>

## 配套 LeetCode 真题

- [#912 排序数组](https://leetcode.cn/problems/sort-an-array/) (Medium)
- [#215 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)
- [#75 颜色分类（三路快排）](https://leetcode.cn/problems/sort-colors/) (Medium)
- [#973 最接近原点的 K 个点](https://leetcode.cn/problems/k-closest-points-to-origin/) (Medium)

## 常见问题 (FAQ)

**Q: 快速排序和归并排序的核心区别是什么？面试时应该怎么选？**

快速排序先分区再递归，属于原地排序，只需要 O(log n) 的递归栈空间，平均运行速度非常快，但它是无稳定性的，且极端情况下最坏会退化到 O(n²)；归并排序先拆分再合并，属于稳定排序，无论什么输入都严格保证 O(n log n)，但排序数组时需要 O(n) 的额外辅助空间。内存紧张且不要求稳定性时优先选快速排序，排序链表或需要保留相等元素顺序时优先选归并排序。

**Q: 快速排序是稳定的吗？为什么会破坏相等元素的顺序？**

快速排序不是稳定排序。在分区阶段，算法经常把靠后的较小元素与靠前的较大元素进行远距离交换，如果中间跨越了与它们数值相等的其他元素，原本排在后面的相同值就会被调换到前面，从而打乱原始先后顺序。

**Q: 为什么工程实践里快速排序通常比堆排序更快？**

虽然堆排序的最坏时间复杂度是 O(n log n)，但堆排序在向下调整时需要在下标 i 与 2i+1 之间大幅跳跃访问内存，频繁触发 CPU 缓存未命中；而快速排序在分区时始终沿着连续数组顺序遍历，能充分利用 CPU 缓存行预取机制，因此实际吞吐量往往高出两到三倍。

**Q: 如何利用快速排序的分区思想在 O(n) 平均时间内找出数组第 K 大元素？**

这就是经典的快速选择算法（Quickselect）。完成一轮分区后，基准元素已经站到了自己的最终排序位置 p 上，我们只需比较 p 与目标下标 n - k：如果相等就直接返回，否则只递归包含目标下标的那一半，彻底丢弃另一半。总工作量近似等比数列 n + n/2 + n/4 + ... = 2n，平均时间复杂度降为 O(n)。

**Q: C++ 的 std::sort 和 Go 的 pdqsort 是怎么彻底消灭快速排序 O(n²) 最坏情况的？**

它们采用混合排序架构。以 C++ 的 Introsort（内省排序）为例，默认使用三数取中挑选基准的快速排序，同时实时监控递归深度；一旦递归深度超过 2 log n，说明遭遇了退化输入，算法会立刻自动切换到堆排序兜底，保证最坏复杂度永远不超过 O(n log n)；当子数组规模缩小到 16 以内时，则切换为常数更小的插入排序收尾。

**Q: 快速排序不是原地排序吗，为什么空间复杂度不是 O(1) 而是 O(log n)？**

原地排序只说明分区过程不需要额外申请与输入等长的数组，但快速排序本身是递归执行的，每一层递归都会在函数调用栈上保存左右边界等上下文帧。平衡分区时调用栈最大深度为 O(log n)；如果遭遇极端倾斜分区甚至可能达到 O(n)。工程上可以通过「先递归较短的那一侧、较长的一侧改用尾循环」把最坏栈空间严格压死在 O(log n)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

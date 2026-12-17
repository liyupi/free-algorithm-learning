# 快速排序 (Quick Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

快速排序（Quick Sort）是选一个基准元素让数组左右站队，再分治递归，平均 O(n log n) 原地排序，工程界应用最广。时间复杂度为 O(n log n)，空间复杂度为 O(log n)，属于不稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n log n)` | `O(log n)` | `O(n²)` |

![快速排序 Whiteboard Diagram](../../../../assets/whiteboard/quickSort-zh.jpg)

## 从快递分拣台说起

想象你在一家忙碌的快递分拣中心上班，传送带上乱序堆着一排包裹，单号分别是 `[5, 2, 8, 1, 9, 3]`，你需要把它们按单号从小到大排成一排。如果采用最朴素的办法（比如选择排序或冒泡排序），你每一轮都要把剩下的所有包裹从头到尾看一遍，才仅仅把最轻或最重的一件放到正确位置，面对几万件包裹时比较次数会飙升到 $O(n^2)$。

快速排序（Quick Sort）换了一个极其聪明的分拣策略。你随手挑出一件包裹作为「标杆件」（英文叫做 **Pivot**），然后在分拣台上画一条分界线：把所有单号小于等于标杆件的包裹统统拨到左手边，把所有单号大于标杆件的包裹统统拨到右手边，最后把标杆件插在左右两堆的正中间。这一轮动作刚一结束，标杆件就已经永久落座在它最终应该待的位置上，再也不需要移动。接着，你把左手边那堆小包裹和右手边那堆大包裹分别交给两位同事，让他们用一模一样的办法继续分拣，整排包裹很快就会井然有序。

## 为什么真实工程里的排序库都偏爱快速排序？

你可能会产生一个疑问：既然归并排序不管遇到什么输入都能稳稳保证 $O(n \log n)$，为什么 C++ 标准库的 `std::sort` 和 Go 语言标准库的 `slices.Sort` 底层核心依然以快速排序为主？答案藏在计算机硬件的真实脾气里。

一方面，快速排序的所有交换动作都在原数组内部直接完成，不需要像归并排序那样额外开辟一块同样大小的辅助数组，它消耗的额外内存仅仅来自递归调用栈，平均只有 $O(\log n)$。另一方面，分区过程中的指针始终沿着连续内存顺序向前遍历，非常契合现代 CPU 的多级缓存预取机制，缓存命中率极高。正因为这两点优势，快速排序在实际运行时的常数极小，往往比同为原地排序的堆排序快上两到三倍。

## 慢动作手算一轮分区过程

为了彻底看懂「分区（Partition）」是怎么在原数组里腾挪元素的，我们拿 `[5, 2, 8, 1, 9, 3]` 现场演练一遍。我们选中末尾元素 `3` 当作标杆件 `pivot`，并准备两个分工明确的下标：边界指针 `i` 初始指向 `0`，用来标记「已经确认小于等于 `3` 的区域」下一个落脚点；遍历指针 `j` 负责从下标 `0` 一路检查到下标 `4`。

| 步骤 | 遍历指针 `j` 与当前值 | 判断 `arr[j] <= 3` | 执行动作 | 当前数组状态 | 更新后的 `i` |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `j = 0`（`5`） | 不满足 | 跳过不动 | `[5, 2, 8, 1, 9, 3]` | `0` |
| 第 2 步 | `j = 1`（`2`） | 满足 | 交换 `arr[0]` 与 `arr[1]` | `[2, 5, 8, 1, 9, 3]` | `1` |
| 第 3 步 | `j = 2`（`8`） | 不满足 | 跳过不动 | `[2, 5, 8, 1, 9, 3]` | `1` |
| 第 4 步 | `j = 3`（`1`） | 满足 | 交换 `arr[1]` 与 `arr[3]` | `[2, 1, 8, 5, 9, 3]` | `2` |
| 第 5 步 | `j = 4`（`9`） | 不满足 | 跳过不动 | `[2, 1, 8, 5, 9, 3]` | `2` |
| 收尾归位 | 循环结束 | 标杆归位 | 交换 `arr[2]` 与 `arr[5]` | `[2, 1, 3, 5, 9, 8]` | 标杆落在 `2` |

仔细看看收尾后的数组 `[2, 1, 3, 5, 9, 8]`：标杆 `3` 已经稳稳站在了下标 `2` 上，它左边的 `[2, 1]` 全部比它小，右边的 `[5, 9, 8]` 全部比它大。之后我们只需要分别对左半段 `[0, 1]` 和右半段 `[3, 5]` 递归调用同样的方法即可。

只要每一轮挑出来的标杆差不多处于当前区间的中游位置，数组规模每一层都会近似减半，递归树深度大约是 $\log_2 n$，每层所有分区加起来总共遍历 $n$ 个元素，因此平均时间复杂度就是 $O(n \log n)$。

## 初学者与面试最容易踩的三个坑

理解了分区骨架后，你在写代码和应付面试时一定要防住三个经典陷阱。

第一个陷阱是面对**已经排好序的数组**。如果你的代码死板地每次都选第一个或者最后一个元素当作标杆，那么遇到 `[1, 2, 3, 4, 5]` 时，每一轮分区结束后，标杆只能孤零零地剥离掉 `1` 个元素，剩下 `n - 1` 个元素全部堆在同一侧。这样递归树就会歪成一条长度为 $n$ 的细长链条，时间复杂度瞬间退化成 $O(n^2)$，极端情况下甚至会把递归栈撑爆。解决这个问题的办法只需要两行代码：每次分区前，先在 `[left, right]` 范围内随机抽一个下标，把它和末尾元素交换后再当作标杆。这种**随机化快速排序**让最坏情况几乎不可能被恶意输入触发。

第二个陷阱是遇到**大量重复元素**。假设数组里几乎全是一样的数字，比如 `[2, 2, 2, 2, 2]`，普通的单向两路分区依然会把所有等于标杆的元素全归到同一边，导致区间划分严重失衡。遇到这种场景，工程上会切换为**三路快速排序**（又称荷兰国旗分区），把数组一口气分成「严格小于标杆」「等于标杆」「严格大于标杆」三段，中间等于标杆的那一整块已经全部归位，后续直接跳过不再递归，面对全重复数组甚至能跑出 $O(n)$ 的惊人速度。

第三个陷阱是**稳定性问题**。因为分区时经常会跨过很远的距离直接交换两个元素，原本排在后面的相同数值可能会被换到前面去，所以快速排序属于不稳定排序。如果你的业务场景要求数值相等的记录必须维持原始先后顺序（比如按金额排序订单时，金额相同的订单要保持下单时间顺序），就应该改用归并排序或 TimSort。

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

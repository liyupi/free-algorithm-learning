# 快速排序 (Quick Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

快速排序（Quick Sort）是选一个基准元素让数组左右站队，再分治递归，平均 O(n log n) 原地排序，工程界应用最广。时间复杂度为 O(n log n)，空间复杂度为 O(log n)，属于不稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n log n)` | `O(log n)` | `O(n²)` |

![快速排序 Whiteboard Diagram](../../../../assets/whiteboard/quickSort-zh.jpg)

## 一句话听懂快速排序

想象体育老师要给全班按身高排队。老师随手挑出一名同学当「标杆」，喊一声：「比他矮的站左边，比他高的站右边！」

一轮站队结束，这名标杆同学就已经站到了最终位置，再也不用动了。接下来老师对左边那堆和右边那堆重复同样的动作，全班很快就排得整整齐齐。

这就是快速排序（Quick Sort）的全部精髓：**选基准（Pivot）→ 分区站队（Partition）→ 递归分治**。

## 为什么大家都在用快排？

明明归并排序最坏也是 $O(n \log n)$，为什么 C++ 的 `std::sort`、Go 的排序库底层都偏爱快排？原因很实在：

1. **原地排序，省内存**：不需要像归并那样额外开一个同样大的数组，只用 $O(\log n)$ 的递归栈空间。
2. **CPU 缓存极其友好**：分区时指针在连续内存里顺序扫描，缓存命中率极高，实际跑起来通常比堆排序快 2 到 3 倍。

## 跟着手算一遍分区过程

假设待排序数组是 `[5, 2, 8, 1, 9, 3]`，我们选最后一个元素 `3` 当基准：

- 准备一个分界指针 `i = 0`，代表「小于基准的区域」的下一个落脚点。
- 用扫描指针 `j` 从头扫到尾：
  - `5 > 3`，跳过；
  - `2 < 3`，把 `2` 换到 `i = 0` 位置，数组变 `[2, 5, 8, 1, 9, 3]`，`i` 前进到 `1`；
  - `8 > 3`，跳过；
  - `1 < 3`，把 `1` 换到 `i = 1` 位置，数组变 `[2, 1, 8, 5, 9, 3]`，`i` 前进到 `2`；
  - `9 > 3`，跳过。
- 循环结束，把基准 `3` 换到 `i = 2` 位置：`[2, 1, 3, 5, 9, 8]`。

看！`3` 左边的 `[2, 1]` 全比它小，右边的 `[5, 9, 8]` 全比它大。`3` 彻底归位！

## 面试必考的两个坑

### 1. 数组已经有序怎么办？
如果你每次都死板地选第一个或最后一个元素当基准，遇到已经排好序的 `[1, 2, 3, 4, 5]`，每次分区只能削掉 1 个元素，时间复杂度直接退化成 $O(n^2)$。

**解法很简单**：分区前随机挑一个下标和末尾交换，这就是「随机化快排」，几乎彻底消灭最坏情况。

### 2. 大量重复元素怎么优化？
遇到 `[2, 2, 2, 2, 2]` 这种全相等的数组，普通两路分区也会退化。工程上用「三路快排（荷兰国旗分区）」，把数组分成「小于基准 / 等于基准 / 大于基准」三段，等于基准的直接不再递归，速度飞起。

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

**Q: 快速排序和归并排序的核心区别是什么？**

快排先分区再递归，原地省内存（O(log n) 栈空间）但不稳定、最坏 O(n²)；归并先拆分再合并，稳定且永远 O(n log n)，但需要 O(n) 额外数组空间。

**Q: 快速排序是稳定的吗？为什么？**

不稳定。分区过程中跨距离交换元素可能会把原本排在后面的相同值换到前面，破坏相对顺序。

**Q: 为什么实际工程里快排经常比堆排序更快？**

快排按顺序扫描连续数组，极度契合 CPU 缓存行预取机制；而堆排序频繁在父子节点 2i+1 之间跳跃访问，缓存未命中率更高。

**Q: 如何用快排思想在 O(n) 时间内找出第 K 大元素？**

这就是快速选择（Quickselect）：每次分区后只递归包含目标下标的那一半，总工作量是 n + n/2 + n/4 + ... = 2n，即平均 O(n)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

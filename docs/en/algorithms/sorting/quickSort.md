# Quick Sort (快速排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Quick Sort — Pick a pivot, partition smaller items left and larger items right, then recurse in-place in O(n log n) avg. It runs in O(n log n) time and O(log n) space and is unstable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n log n)` | `O(log n)` | `O(n²)` |

![Quick Sort Whiteboard Diagram](../../../../assets/whiteboard/quickSort-en.jpg)

## Starting from a Parcel Sorting Table

Imagine working at a busy parcel hub where a row of packages sits in random order: `[5, 2, 8, 1, 9, 3]`. A naive sorting strategy like Selection Sort or Bubble Sort scans all remaining parcels over and over just to place one single item per pass, burning $O(n^2)$ comparisons on large batches.

Quick Sort takes a much sharper approach. You pick one parcel as a divider—called the **Pivot**—and split the table into two zones: everything less than or equal to the pivot slides to the left side, everything greater slides to the right side, and the pivot drops right between them. After that single pass, the pivot sits in its permanent final spot and never moves again. Hand the left pile and right pile to two teammates to repeat the exact same rule, and the whole line falls cleanly into order.

## Why Production Libraries Love Quick Sort

Even though Merge Sort guarantees $O(n \log n)$ in every case, core library sorters such as C++ `std::sort` and Go's `slices.Sort` are built around Quick Sort. Two hardware-friendly reasons explain why.

First, Quick Sort rearranges elements directly inside the original array, avoiding Merge Sort's $O(n)$ auxiliary buffer and consuming only $O(\log n)$ average recursion stack space. Second, its partition loop scans contiguous memory sequentially from left to right, scoring very high CPU L1/L2 cache hit rates. In practice, that low constant factor makes Quick Sort two to three times faster than in-place Heap Sort.

## Slow-Motion Trace of One Partition Pass

Let's walk through `[5, 2, 8, 1, 9, 3]` using the last element `3` as our pivot. Maintain a boundary index `i = 0` marking the next slot for values `<= 3`, and move scanner `j` from `0` to `4`:

| Step | Scanner `j` & value | `arr[j] <= 3`? | Action | Array state | Updated `i` |
| --- | --- | --- | --- | --- | --- |
| 1 | `j = 0` (`5`) | No | Skip | `[5, 2, 8, 1, 9, 3]` | `0` |
| 2 | `j = 1` (`2`) | Yes | Swap `arr[0]` and `arr[1]` | `[2, 5, 8, 1, 9, 3]` | `1` |
| 3 | `j = 2` (`8`) | No | Skip | `[2, 5, 8, 1, 9, 3]` | `1` |
| 4 | `j = 3` (`1`) | Yes | Swap `arr[1]` and `arr[3]` | `[2, 1, 8, 5, 9, 3]` | `2` |
| 5 | `j = 4` (`9`) | No | Skip | `[2, 1, 8, 5, 9, 3]` | `2` |
| Finish | Loop ends | Place pivot | Swap `arr[2]` and `arr[5]` | `[2, 1, 3, 5, 9, 8]` | Pivot locked at `2` |

Look at `[2, 1, 3, 5, 9, 8]`: every value left of index `2` (`[2, 1]`) is smaller than `3`, and every value right (`[5, 9, 8]`) is larger. Now recurse independently on `[0, 1]` and `[3, 5]`. Whenever pivots split near the middle, the recursion tree stays $\log_2 n$ levels deep with $O(n)$ work per level, giving $O(n \log n)$ average time.

## Three Classic Traps to Avoid

The first trap is **already-sorted input**. Always picking the first or last index as pivot causes `[1, 2, 3, 4, 5]` to peel off only one element per pass, collapsing performance to $O(n^2)$ time and $O(n)$ stack depth. Swapping a random index from `[left, right]` into the pivot slot before partitioning (**Randomized Quick Sort**) practically eliminates this degradation.

The second trap is **heavy duplicate keys** such as `[2, 2, 2, 2, 2]`. Standard two-way Lomuto partitioning still creates lopsided splits here. Production implementations switch to **3-way partitioning (Dutch National Flag)** to separate `< pivot`, `== pivot`, and `> pivot`, skipping the equal block entirely and running in $O(n)$ on all-equal inputs.

The third trap is **stability**. Long-distance swaps during partitioning can flip the relative order of equal keys. Whenever tie-breaking order matters, choose Merge Sort or TimSort instead.

## Multi-Language Implementations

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

## Curated LeetCode Practice

- [#912 Sort an Array](https://leetcode.com/problems/sort-an-array/) (Medium)
- [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (Medium)
- [#75 Sort Colors](https://leetcode.com/problems/sort-colors/) (Medium)
- [#973 K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) (Medium)

## Frequently Asked Questions

**Q: What is the main difference between Quick Sort and Merge Sort, and how should I choose?**

Quick Sort partitions in-place using O(log n) average stack space and runs fast in practice, but is unstable and has an O(n²) worst case. Merge Sort guarantees O(n log n) and preserves stability, at the cost of O(n) extra array memory. Pick Quick Sort for in-memory arrays where stability isn't needed, and Merge Sort for linked lists or multi-key stable sorting.

**Q: Is Quick Sort stable? Why does it break relative order?**

No. During partitioning, long-distance swaps can move an element past another element with the exact same key, reversing their original relative order.

**Q: Why is Quick Sort usually faster than Heap Sort in practice?**

Quick Sort scans contiguous memory sequentially with very high CPU cache hit rates, whereas Heap Sort jumps between indices i and 2i + 1 during sift-down, causing far more cache misses and higher constant overhead.

**Q: How does Quick Sort's partition step find the Kth largest element in O(n) average time?**

That is Quickselect. After partitioning locks the pivot at index p, compare p with target index n - k and recurse only into the side containing the target. Expected work forms a geometric series n + n/2 + n/4 + ... = 2n, yielding O(n) average time.

**Q: How do C++ std::sort and Go's pdqsort eliminate Quick Sort's O(n²) worst case?**

Production libraries use hybrid algorithms. C++ Introsort runs Quick Sort while tracking recursion depth; if depth exceeds 2 log n it automatically falls back to Heap Sort to guarantee O(n log n) worst-case time, and finishes small partitions (size <= 16) with Insertion Sort.

**Q: If Quick Sort is in-place, why is its space complexity O(log n) rather than O(1)?**

Partitioning uses O(1) extra array memory, but recursive calls allocate stack frames. Balanced splits create O(log n) stack depth (up to O(n) if unbalanced). Recursing on the smaller partition first and looping on the larger one caps even worst-case stack space at O(log n).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

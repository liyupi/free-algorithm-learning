# Quick Sort (快速排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Quick Sort — Pick a pivot, partition smaller items left and larger items right, then recurse in-place in O(n log n) avg. It runs in O(n log n) time and O(log n) space and is unstable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n log n)` | `O(log n)` | `O(n²)` |

![Quick Sort Whiteboard Diagram](../../../../assets/whiteboard/quickSort-en.jpg)

## Quick Sort in Plain English

Imagine a coach lining up students by height. The coach picks one student as the "pivot" and calls out: "Everyone shorter goes left, everyone taller goes right!"

After that single pass, the pivot stands in its exact final spot and never moves again. Repeat the same rule on the left group and the right group, and the whole line falls into order.

That is the entire soul of Quick Sort: **Pick a Pivot → Partition into two sides → Recurse**.

## Why Engineers Love Quick Sort

Even though Merge Sort guarantees $O(n \log n)$ in the worst case, real-world libraries like C++ `std::sort` and Go's `pdqsort` are built around Quick Sort:

1. **In-place memory footprint**: Unlike Merge Sort's $O(n)$ helper array, Quick Sort rearranges elements directly inside the array using only $O(\log n)$ call stack space.
2. **CPU cache locality**: Sequential pointer scans hit L1/L2 CPU cache lines almost every step, making it 2–3× faster in practice than Heap Sort.

## Trace One Partition Pass by Hand

Start with `[5, 2, 8, 1, 9, 3]` and choose the last element `3` as our pivot:

- Keep a boundary index `i = 0` marking where the next smaller value belongs.
- Scan `j` from left to right:
  - `5 > 3`: skip.
  - `2 < 3`: swap into `i = 0` → `[2, 5, 8, 1, 9, 3]`, increment `i = 1`.
  - `8 > 3`: skip.
  - `1 < 3`: swap into `i = 1` → `[2, 1, 8, 5, 9, 3]`, increment `i = 2`.
  - `9 > 3`: skip.
- Finally swap pivot `3` with `arr[i]`: `[2, 1, 3, 5, 9, 8]`.

Notice `[2, 1]` are all smaller and `[5, 9, 8]` are all larger. Pivot `3` is locked in forever.

## Two Classic Interview Traps

### 1. Already-Sorted Input
Always picking the first or last element as pivot makes `[1, 2, 3, 4, 5]` shrink by only 1 item per pass, degrading to $O(n^2)$.

**Fix**: Swap a random index into the pivot slot before partitioning. Randomized pivot selection makes worst-case behavior practically impossible.

### 2. Many Duplicate Keys
On arrays like `[2, 2, 2, 2, 2]`, basic 2-way Lomuto partitioning still degrades to $O(n^2)$. Use **3-way Partitioning (Dutch National Flag)** to group `< pivot`, `== pivot`, and `> pivot` so duplicates are skipped in one pass.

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

**Q: What is the main difference between Quick Sort and Merge Sort?**

Quick Sort partitions first in-place (O(log n) stack) and is unstable with an O(n²) worst case. Merge Sort splits first and merges stably in guaranteed O(n log n), costing O(n) extra array memory.

**Q: Is Quick Sort stable? Why or why not?**

No. Long-distance swaps during partitioning can move an equal element past another equal element, breaking original relative order.

**Q: Why is Quick Sort usually faster than Heap Sort in practice?**

Quick Sort scans contiguous memory sequentially with high CPU cache hit rates, whereas Heap Sort jumps between indices i and 2i+1, causing far more cache misses.

**Q: How does Quick Sort help find the Kth largest element in O(n) time?**

Quickselect runs the same partition step but recurses only into the side containing index n - k, reducing total work to n + n/2 + n/4 + ... = O(n).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

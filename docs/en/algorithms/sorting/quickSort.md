# Quick Sort (快速排序)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Quick Sort is the workhorse in-place divide-and-conquer sorting algorithm: pick a pivot, partition smaller values to the left and larger values to the right, lock the pivot in its final slot, and recurse on both sides.

Its unmatched in-memory speed comes from O(log n) stack space, zero auxiliary array allocations, and sequential CPU cache-friendly scans—though naive fixed pivots or heavy duplicates risk O(n²) degradation unless guarded by randomization and 3-way partitioning.

Production sorters like C++ std::sort (Introsort), Go slices.Sort (pdqsort), Java's Dual-Pivot QuickSort, and linear-time Quickselect all build directly on Quick Sort's partitioning engine.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n log n)` | `O(log n)` | `O(n²)` |

![Quick Sort Whiteboard Diagram](../../../../assets/whiteboard/quickSort-en.jpg)

## Sorting Parcels on a Hub Table

Imagine Yupi helping at a busy parcel hub where packages sit out of order: `[5, 2, 8, 1, 9, 3]`. Elementary sorters like Bubble or Selection Sort scan all remaining boxes over and over just to place one item per pass, collapsing to $O(n^2)$ on large batches.

**Quick Sort** takes a far sharper route. Pick one parcel as a **Pivot**, draw a dividing line across the table, push every parcel smaller than or equal to the pivot to the left, push larger parcels to the right, and drop the pivot right in the middle. That pivot is now locked in its permanent final position forever. Hand the left pile and right pile to two teammates following the exact same rule, and the whole belt snaps into order.

## Why Quick Sort Outruns Merge Sort and Heap Sort in RAM

Even though [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Heap Sort](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) guarantee $O(n \log n)$ worst-case time, C++ `std::sort` and Go `slices.Sort` still center on Quick Sort for two hardware reasons.

![Quick Sort sequential cache-line hits vs. Heap Sort distant index jumps causing cache misses](../../../../assets/whiteboard/quickSort-cache-locality-en.jpg)

First, Quick Sort rearranges elements **in-place** without allocating an $O(n)$ auxiliary array, using only $O(\log n)$ average stack space. Second, its partition loops scan contiguous memory linearly, scoring far higher CPU L1/L2 cache hit rates than Heap Sort's power-of-two index jumps (`i -> 2i + 1`). In practice, that tight constant factor makes Quick Sort 2–3× faster than Heap Sort on large in-memory arrays.

## Slow-Motion Lomuto Partition Trace

Trace `[5, 2, 8, 1, 9, 3]` with trailing pivot `3`. Pointer `i = 0` marks the next slot for values `<= 3`, while scanner `j` walks `0..4`:

![Lomuto single-pass partition with boundary i and scanner j locking pivot 3 at index 2](../../../../assets/whiteboard/quickSort-lomuto-partition-en.jpg)

| Step | Scanner `j` & Value | `arr[j] <= 3`? | Action | Array State | Updated `i` |
| --- | --- | --- | --- | --- | --- |
| 1 | `j = 0` (`5`) | No | Skip | `[5, 2, 8, 1, 9, 3]` | `0` |
| 2 | `j = 1` (`2`) | Yes | Swap `0` and `1` | `[2, 5, 8, 1, 9, 3]` | `1` |
| 3 | `j = 2` (`8`) | No | Skip | `[2, 5, 8, 1, 9, 3]` | `1` |
| 4 | `j = 3` (`1`) | Yes | Swap `1` and `3` | `[2, 1, 8, 5, 9, 3]` | `2` |
| 5 | `j = 4` (`9`) | No | Skip | `[2, 1, 8, 5, 9, 3]` | `2` |
| Finish | Loop ends | Lock pivot | Swap `2` and `5` | `[2, 1, 3, 5, 9, 8]` | Pivot locked at `2` |

Now recurse independently on `[0, 1]` and `[3, 5]`.

| Metric | Result | Why |
| --- | --- | --- |
| Best / Avg Time | $O(n \log n)$ | Balanced splits yield $\log_2 n$ levels of $O(n)$ partitioning |
| Worst Time | $O(n^2)$ | Fixed pivot on sorted/duplicate input creates a skewed chain |
| Extra Space | $O(\log n)$ avg ($O(n)$ worst) | In-place swaps; recursing smaller side first caps stack at $O(\log n)$ |
| Stability | Unstable | Long-range partition swaps flip equal keys |

## Three Classic Traps and Production Fixes

**Already-Sorted Input**: Picking the first or last element deterministically peels off only 1 element per pass on `[1, 2, 3, 4, 5]`, collapsing to $O(n^2)$ time and $O(n)$ stack depth. Swapping a random index from `[left, right]` into the pivot slot (**Randomized Quick Sort**) neutralizes adversarial orderings.

![3-Way Quick Sort (Dutch National Flag) separating < pivot, == pivot (skipped), and > pivot](../../../../assets/whiteboard/quickSort-3way-dutch-flag-en.jpg)

**Heavy Duplicate Keys**: Even with random pivots, two-way Lomuto partitioning degrades to $O(n^2)$ on all-equal arrays like `[2, 2, 2, 2, 2]`. **3-Way Quick Sort (Dutch National Flag)** splits into `< pivot`, `== pivot`, and `> pivot`, skipping the equal region completely to hit **$O(n)$** on all-duplicate inputs.

**Instability**: Long-range swaps can reorder equal records—switch to [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or TimSort whenever tie order must be preserved.

## Four Production Engineering Adaptations

**C++ `std::sort` (Introsort)**: Runs Quick Sort for peak speed, switches to [Heap Sort](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) if recursion depth exceeds $2 \log_2 n$ to guarantee $O(n \log n)$ worst-case time, and finishes partitions smaller than 16 with [Insertion Sort](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

![C++ std::sort Introsort decision flow combining Quick Sort, Heap Sort fallback, and Insertion Sort](../../../../assets/whiteboard/quickSort-introsort-hybrid-en.jpg)

**Go `slices.Sort` & Rust `sort_unstable` (pdqsort)**: Pattern-Defeating Quicksort detects sorted runs and heavy duplicates automatically to maintain $O(n \log n)$ worst-case safety alongside cache speed.

**Java `Arrays.sort` (Dual-Pivot QuickSort)**: Uses two pivots for primitive arrays (`int[]`, `long[]`), splitting into three regions per pass to reduce cache misses further.

**P99 Latency & Top-K Queries ([Quickselect](https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning))**: After partitioning, recurse only into the half containing index `k`, finding the Kth largest item or P99 latency in $O(n)$ average time without sorting the entire array.

## Choosing Between Quick, Merge, and Heap Sort

Compare all three in depth with our [Quick Sort vs. Merge Sort Guide](https://algo.codefather.cn/en/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Quick Sort vs. Heap Sort Guide](https://algo.codefather.cn/en/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Randomized Quick Sort, Then Upgrade to 3-Way Quick Sort

### 1. Randomized Quick Sort

Randomizing the pivot with two lines before Lomuto partitioning eliminates the sorted-input $O(n^2)$ cliff. Run the JavaScript tab below to test random, sorted, and reversed arrays.

#### 💻 Randomized Quick Sort (Sorted-Input Safe)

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


### 2. Production-Grade 3-Way Quick Sort (Dutch National Flag + Insertion Cutoff)

Partition into `[left..lt-1] < pivot`, `[lt..gt] == pivot`, and `[gt+1..right] > pivot`, and hand tiny subarrays (< 16 items) to Insertion Sort. Run the JavaScript tab below to watch it blaze through 10,000 heavily duplicated elements effortlessly.

#### 💻 3-Way Quick Sort (Dutch National Flag + Insertion Cutoff)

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


## Variants & What to Learn Next

Also explore **Hoare's two-pointer partition** (~3× fewer swaps than Lomuto), **Dual-Pivot QuickSort**, and linear-time [Quickselect](https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

1. Master Quick Sort's direct sibling [Quickselect (Top-K)](https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and fallback partner [Heap Sort](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Review [Quick Sort vs. Merge Sort](https://algo.codefather.cn/en/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Quick Sort vs. Heap Sort](https://algo.codefather.cn/en/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice directly on [Sort Colors](https://algo.codefather.cn/en/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Kth Largest Element in an Array](https://algo.codefather.cn/en/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Merge Intervals](https://algo.codefather.cn/en/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#912 Sort an Array](https://leetcode.com/problems/sort-an-array/) (Medium)
- [#75 Sort Colors](https://leetcode.com/problems/sort-colors/) (Medium)
- [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (Medium)
- [#973 K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) (Medium)

## Frequently Asked Questions

**Q: Why is Quick Sort's worst-case time O(n²), and how do you prevent it?**

If pivots repeatedly land on the min or max (such as fixed-end pivots on sorted data), partitions split 0 vs n - 1, creating O(n) depth and O(n²) work. Prevent it with randomized or median-of-three pivots, 3-way partitioning for duplicates, and Introsort's Heap Sort fallback.

**Q: Why is Quick Sort's space complexity O(log n) instead of O(1)?**

Even though swaps happen in-place without an auxiliary array, recursion consumes call-stack frames proportional to tree depth—O(log n) average and O(n) worst-case (or guaranteed O(log n) worst-case if you always recurse on the smaller partition first and loop on the larger).

**Q: What is the difference between Lomuto and Hoare partitioning?**

Lomuto scans one way and places the pivot at the returned index—simpler to write cleanly in interviews, though it swaps more and degrades on duplicates. Hoare converges from both ends with ~3× fewer swaps and balanced splits on duplicates, but requires careful recursive boundary handling.

**Q: Why is Quick Sort typically 2–3× faster than Heap Sort in practice?**

Both are O(n log n), but Quick Sort scans contiguous memory linearly and rides CPU L1/L2 cache prefetching, whereas Heap Sort jumps across distant indices (i to 2i + 1), suffering heavy cache misses on large arrays.

**Q: How does 3-way Quick Sort (Dutch National Flag) improve over standard 2-way Quick Sort?**

3-way Quick Sort separates < pivot, == pivot, and > pivot in a single pass, excluding the entire equal block from future recursion—eliminating worst-case imbalance and running near O(n) on low-cardinality or heavily duplicated keys.

**Q: Can Quick Sort be used to sort a singly linked list?**

You can partition a linked list into three sublists, but lack of O(1) random access makes good pivot selection awkward and O(n²) worst-case risk remains—Merge Sort is the standard choice for singly linked lists.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

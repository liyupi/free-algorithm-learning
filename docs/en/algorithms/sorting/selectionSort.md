# Selection Sort (选择排序)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Selection Sort scans the unsorted suffix each pass to locate the minimum element, then performs at most one swap to lock it at the front. It runs in-place with O(1) memory and caps total swaps at n - 1, minimizing write operations.

Its trade-offs are strict O(n²) comparisons across all inputs—even already sorted ones—and instability caused by long-distance swaps that jump over equal keys.

Beyond tiny write-constrained batches, Selection Sort provides the exact conceptual bridge to Heap Sort, which replaces its O(n) linear minimum scan with an O(log n) binary heap.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n²)` | `O(1)` | `O(n²)` |

![Selection Sort Whiteboard Diagram](../../../../assets/whiteboard/selectionSort-en.jpg)

## Moving Heavy Files as Few Times as Possible

Imagine Yupi has 5 huge video recordings on disk with sizes `[6, 2, 5, 1, 4]` GB that need to be arranged from smallest to largest across 5 fixed slots.

Swapping adjacent files over and over like [Bubble Sort](https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) would thrash the drive. Instead, scan all 5 sizes first, remember that the smallest file (`1` GB) sits at index `3`, and perform **just one swap** to move it straight to slot `0`.

That "look often, move rarely" discipline is **Selection Sort**. It cleanly separates finding the minimum from moving data.

## The Trade-Off Between Writes and Comparisons

Every outer iteration divides the array into a permanently sorted left prefix `[0 .. i - 1]` and an unsorted right suffix `[i .. n - 1]`. The inner loop only updates an index variable `minIdx`, and performs at most a single swap at the end of the pass.

Across an array of length $n$, Selection Sort executes **at most $n - 1$ swaps total** in $O(1)$ auxiliary memory. The catch is that every pass must inspect every remaining item to be sure nothing smaller hides ahead—so even an already-sorted array still pays the full $n(n - 1)/2$ comparisons ($O(n^2)$ in best, average, and worst cases).

## Step-by-Step Trace and Stability Counterexample

Let's trace `[6, 2, 5, 1, 4]` pass by pass.

![Three-element counterexample (5a, 5b, 1) showing how a long-range swap breaks stability](../../../../assets/whiteboard/selectionSort-unstable-en.jpg)

| Pass | Unsorted Range | Minimum Found | Swap Action | Array After Pass |
| --- | --- | --- | --- | --- |
| Pass 1 | `[0..4]` | `1` at index `3` | Swap `0` and `3` | `[1, 2, 5, 6, 4]` |
| Pass 2 | `[1..4]` | `2` at index `1` | Already in place (0 swaps) | `[1, 2, 5, 6, 4]` |
| Pass 3 | `[2..4]` | `4` at index `4` | Swap `2` and `4` | `[1, 2, 4, 6, 5]` |
| Pass 4 | `[3..4]` | `5` at index `4` | Swap `3` and `4` | `[1, 2, 4, 5, 6]` |

Only 3 swaps sort all 5 numbers! Also notice Pass 2: zero swaps happened even though `[5, 6, 4]` was still unsorted. **Never add Bubble Sort's early-exit flag to Selection Sort—it will abort early and return an unsorted array.**

Now check **stability** with a 3-element counterexample: `[5a, 5b, 1]`. Pass 1 picks `1` at index `2` and swaps it across the array with `5a` at index `0`, producing `[1, 5b, 5a]`. **That long-distance swap flips equal keys, making standard Selection Sort unstable.**

| Metric | Result | Why |
| --- | --- | --- |
| Best / Avg / Worst Time | $O(n^2)$ | Always scans full unsorted suffix |
| Total Swaps | At most $n - 1$ | At most one swap per pass |
| Extra Space | $O(1)$ | Pure in-place index swaps |
| Stability | Unstable | Long-range swaps jump over equal elements |

## Where Selection Sort Matters in Real Engineering

Although $O(n^2)$ comparisons rule it out for big datasets, Selection Sort's ideas shine in four settings.

On write-constrained storage such as EEPROM or flash memory where writes are slow and wear out hardware, capping total swaps at $n - 1$ makes Selection Sort far gentler than Bubble or Insertion Sort on tiny tables.

For tiny offline Top-K queries (e.g., picking the 3 slowest tests out of 20), stopping the outer loop after `k` passes locks the top `k` items in $O(nk)$ time and $O(1)$ space—before scaling up to a [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [Quickselect](https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

Most importantly, Selection Sort is the direct ancestor of [Heap Sort](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Both lock one extreme element per pass; Heap Sort simply upgrades the $O(n)$ linear scan into an $O(\log n)$ heap extraction, jumping straight to $O(n \log n)$.

Finally, in ultra-tiny bare-metal firmware with zero recursion budget and deterministic timing needs, Selection Sort's fixed comparison count and tiny code footprint are easy to reason about.

## Comparing the $O(n^2)$ Trio

Pick [Insertion Sort](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for small or nearly sorted inputs because it is stable, $O(n)$ adaptive, and fast in cache. Pick Selection Sort only when datasets are tiny and physical element swaps are disproportionately expensive. Keep [Bubble Sort](https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) primarily for teaching and parallel hardware variations.

## Build Basic Selection Sort, Then Upgrade to Bidirectional Min-Max

![Fixing maxIdx in Bidirectional Selection Sort when the maximum starts at index left](../../../../assets/whiteboard/selectionSort-dual-trap-en.jpg)

### 1. Basic Selection Sort

Reset `minIdx = i` at the start of every outer pass and guard `if (minIdx !== i)` before swapping. Run the JavaScript tab below to verify both the minimal swap count and the `[5a, 5b, 1]` instability demonstration.

#### 💻 Basic Selection Sort (Swap Count & Stability Demo)

<details open>
<summary><b>Python</b></summary>

```python
def selection_sort_basic(arr: list[int]) -> list[int]:
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        if min_idx != i:
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function selectionSortBasic(arr) {
  const n = arr.length;
  let swaps = 0;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      const tmp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = tmp;
      swaps++;
    }
  }
  return { result: arr, swaps };
}

// 演示 [5a, 5b, 1] 远距离交换如何破坏稳定性
function selectionSortTagged(items) {
  const n = items.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (items[j].val < items[minIdx].val) minIdx = j;
    }
    if (minIdx !== i) {
      const tmp = items[i];
      items[i] = items[minIdx];
      items[minIdx] = tmp;
    }
  }
  return items;
}

const sample = [6, 2, 5, 1, 4];
const out = selectionSortBasic(sample.slice());
const unstableDemo = selectionSortTagged([
  { val: 5, tag: "a" },
  { val: 5, tag: "b" },
  { val: 1, tag: "x" },
]);

console.log("排序结果:", JSON.stringify(out.result), "总交换次数:", out.swaps);
console.log("不稳定性演示:", unstableDemo.map((x) => x.val + x.tag).join(", "));

const ok =
  JSON.stringify(out.result) === "[1,2,4,5,6]" &&
  out.swaps === 3 &&
  JSON.stringify(selectionSortBasic([]).result) === "[]" &&
  unstableDemo[1].tag === "b" &&
  unstableDemo[2].tag === "a";
console.log(ok ? "✅ 基础选择排序与不稳定性反例验证通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function selectionSortBasic(arr: number[]): number[] {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SelectionSortBasic {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            if (minIdx != i) {
                int tmp = arr[i];
                arr[i] = arr[minIdx];
                arr[minIdx] = tmp;
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

void selectionSortBasic(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = 0; i < n - 1; ++i) {
        int minIdx = i;
        for (int j = i + 1; j < n; ++j) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            std::swap(arr[i], arr[minIdx]);
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func SelectionSortBasic(arr []int) {
	n := len(arr)
	for i := 0; i < n-1; i++ {
		minIdx := i
		for j := i + 1; j < n; j++ {
			if arr[j] < arr[minIdx] {
				minIdx = j
			}
		}
		if minIdx != i {
			arr[i], arr[minIdx] = arr[minIdx], arr[i]
		}
	}
}
```

</details>


### 2. Bidirectional Min-Max Selection Sort

Since each pass scans the entire remaining range `[left .. right]`, we can track both `minIdx` and `maxIdx` at once—locking the smallest value at `left` and the largest at `right` to halve the number of passes.

Watch one subtle edge case: if the maximum value starts at `left` (as in `[5, 2, 3, 4, 1]`), swapping the minimum into `left` relocates that maximum to `minIdx`. Adding `if (maxIdx === left) maxIdx = minIdx` fixes the pointer before placing the maximum at `right`.

#### 💻 Bidirectional Min-Max Selection Sort

<details open>
<summary><b>Python</b></summary>

```python
def selection_sort_dual(arr: list[int]) -> list[int]:
    left, right = 0, len(arr) - 1
    while left < right:
        min_idx = max_idx = left
        for j in range(left + 1, right + 1):
            if arr[j] < arr[min_idx]:
                min_idx = j
            if arr[j] > arr[max_idx]:
                max_idx = j
        if min_idx != left:
            arr[left], arr[min_idx] = arr[min_idx], arr[left]
        # 若最大值原本在 left，它已被换到 min_idx
        if max_idx == left:
            max_idx = min_idx
        if max_idx != right:
            arr[right], arr[max_idx] = arr[max_idx], arr[right]
        left += 1
        right -= 1
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function selectionSortDual(arr) {
  let left = 0;
  let right = arr.length - 1;
  let passes = 0;

  while (left < right) {
    passes++;
    let minIdx = left;
    let maxIdx = left;
    for (let j = left + 1; j <= right; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
      if (arr[j] > arr[maxIdx]) maxIdx = j;
    }

    // 先把最小值放到左边界
    if (minIdx !== left) {
      const tmp = arr[left];
      arr[left] = arr[minIdx];
      arr[minIdx] = tmp;
    }

    // 关键防坑：若最大值原本在 left，它已被换去了 minIdx
    if (maxIdx === left) {
      maxIdx = minIdx;
    }

    // 再把最大值放到右边界
    if (maxIdx !== right) {
      const tmp = arr[right];
      arr[right] = arr[maxIdx];
      arr[maxIdx] = tmp;
    }

    left++;
    right--;
  }
  return { result: arr, passes };
}

// 专门测试最大值在 left 位置的陷阱用例 [5, 2, 3, 4, 1]
const tricky = [5, 2, 3, 4, 1];
const dupes = [4, 2, 4, 1, 2, 1];
const r1 = selectionSortDual(tricky.slice());
const r2 = selectionSortDual(dupes.slice());

console.log("陷阱用例结果:", JSON.stringify(r1.result), "扫描轮数:", r1.passes);
console.log("重复值用例结果:", JSON.stringify(r2.result));

const ok =
  JSON.stringify(r1.result) === "[1,2,3,4,5]" &&
  r1.passes === 2 &&
  JSON.stringify(r2.result) === "[1,1,2,2,4,4]";
console.log(ok ? "✅ 双向选择排序全部边界验证通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function selectionSortDual(arr: number[]): number[] {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    let minIdx = left;
    let maxIdx = left;
    for (let j = left + 1; j <= right; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
      if (arr[j] > arr[maxIdx]) maxIdx = j;
    }
    if (minIdx !== left) {
      [arr[left], arr[minIdx]] = [arr[minIdx], arr[left]];
    }
    if (maxIdx === left) maxIdx = minIdx;
    if (maxIdx !== right) {
      [arr[right], arr[maxIdx]] = [arr[maxIdx], arr[right]];
    }
    left++;
    right--;
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SelectionSortDual {
    public static void sort(int[] arr) {
        int left = 0, right = arr.length - 1;
        while (left < right) {
            int minIdx = left, maxIdx = left;
            for (int j = left + 1; j <= right; j++) {
                if (arr[j] < arr[minIdx]) minIdx = j;
                if (arr[j] > arr[maxIdx]) maxIdx = j;
            }
            if (minIdx != left) {
                int tmp = arr[left]; arr[left] = arr[minIdx]; arr[minIdx] = tmp;
            }
            if (maxIdx == left) maxIdx = minIdx;
            if (maxIdx != right) {
                int tmp = arr[right]; arr[right] = arr[maxIdx]; arr[maxIdx] = tmp;
            }
            left++;
            right--;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

void selectionSortDual(std::vector<int>& arr) {
    int left = 0, right = static_cast<int>(arr.size()) - 1;
    while (left < right) {
        int minIdx = left, maxIdx = left;
        for (int j = left + 1; j <= right; ++j) {
            if (arr[j] < arr[minIdx]) minIdx = j;
            if (arr[j] > arr[maxIdx]) maxIdx = j;
        }
        if (minIdx != left) std::swap(arr[left], arr[minIdx]);
        if (maxIdx == left) maxIdx = minIdx;
        if (maxIdx != right) std::swap(arr[right], arr[maxIdx]);
        ++left;
        --right;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func SelectionSortDual(arr []int) {
	left, right := 0, len(arr)-1
	for left < right {
		minIdx, maxIdx := left, left
		for j := left + 1; j <= right; j++ {
			if arr[j] < arr[minIdx] {
				minIdx = j
			}
			if arr[j] > arr[maxIdx] {
				maxIdx = j
			}
		}
		if minIdx != left {
			arr[left], arr[minIdx] = arr[minIdx], arr[left]
		}
		if maxIdx == left {
			maxIdx = minIdx
		}
		if maxIdx != right {
			arr[right], arr[maxIdx] = arr[maxIdx], arr[right]
		}
		left++
		right--
	}
}
```

</details>


## Evolution & Variants

Replacing the swap with a right-shift creates a **Stable Selection Sort**, at the cost of raising writes back to $O(n^2)$. **Tournament Sort** organizes comparisons in a knockout bracket, and [Heap Sort](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) packs that tree right back into the array for $O(n \log n)$ time and $O(1)$ space.

![Evolution from Selection Sort's O(n) linear min-scan to Heap Sort's O(log n) binary heap](../../../../assets/whiteboard/selectionSort-to-heapsort-en.jpg)

## What to Learn Next

1. Master [Insertion Sort](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—the only $O(n^2)$ sort embedded inside production standard libraries.
2. See how a [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) upgrades Selection Sort into [Heap Sort](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice selection and partitioning on [Kth Largest Element in an Array](https://algo.codefather.cn/en/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Sort Colors](https://algo.codefather.cn/en/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#912 Sort an Array](https://leetcode.com/problems/sort-an-array/) (Medium)
- [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (Medium)
- [#75 Sort Colors](https://leetcode.com/problems/sort-colors/) (Medium)
- [#414 Third Maximum Number](https://leetcode.com/problems/third-maximum-number/) (Easy)

## Frequently Asked Questions

**Q: Why does Selection Sort perform far fewer swaps than Bubble Sort or Insertion Sort?**

Selection Sort tracks only minIdx during the inner scan and swaps at most once per pass (≤ n - 1 swaps total), whereas Bubble and Insertion Sort can perform O(n²) element moves.

**Q: Can Selection Sort be made stable, and what is the cost?**

Yes—shifting elements right by one slot instead of swapping preserves stability, but doing so increases total writes from O(n) to O(n²), erasing Selection Sort's main benefit.

**Q: Why can't you add Bubble Sort's early-exit flag to Selection Sort?**

Zero swaps in Selection Sort only proves arr[i] is already the smallest element of the suffix; the rest of the suffix (such as [5, 6, 4]) can still be completely unsorted.

**Q: How are Selection Sort and Heap Sort related?**

Both select and lock one extreme value per pass. Heap Sort simply replaces Selection Sort's O(n) linear scan with an O(log n) in-place binary heap, improving total time to O(n log n).

**Q: Does Bidirectional (Min-Max) Selection Sort reduce time complexity below O(n²)?**

No. Halving the number of passes improves the constant factor slightly, yet total comparisons remain proportional to n², so asymptotic complexity is still O(n²).

**Q: When would you ever prefer Selection Sort over Insertion Sort in practice?**

Only on very small datasets where writing or swapping elements is dramatically more expensive than comparing keys (such as wear-limited flash storage or heavyweight records). Otherwise Insertion Sort wins.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

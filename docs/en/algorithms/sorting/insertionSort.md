# Insertion Sort (插入排序)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Insertion Sort builds a sorted prefix on the left one item at a time—just like arranging playing cards in your hand—sliding larger elements right to open the exact slot for each new card.

Despite O(n²) average and worst-case time, it runs in O(1) space, stays completely stable, finishes nearly sorted arrays in O(n), and uses single-assignment shifts instead of expensive 3-step swaps.

Far from a toy algorithm, Insertion Sort powers the small-run engine inside Python and Java's TimSort as well as C++ std::sort and Go's slices.Sort whenever subarrays shrink below ~16–32 items.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n²)` | `O(1)` | `O(n²)` |

![Insertion Sort Whiteboard Diagram](../../../../assets/whiteboard/insertionSort-en.jpg)

## Organizing Playing Cards in Your Hand

Picture Yupi playing cards with friends. Every time he draws a new card from the deck with his right hand, the cards already in his left hand are neatly sorted. Instead of shuffling his whole hand, he scans from right to left, slides any larger cards one slot right, and drops the new card in as soon as he hits a smaller or equal card.

**Insertion Sort** translates that exact human motion straight into code. Index `0` starts as a 1-card sorted hand; each step picks `key = arr[i]` and inserts it into the growing sorted prefix `[0 .. i - 1]`.

## Why This $O(n^2)$ Sort Lives Inside Modern Standard Libraries

Bubble, Selection, and Insertion Sort all share $O(n^2)$ average time and $O(1)$ space—yet Insertion Sort is the only one running inside mainstream production libraries. Three concrete advantages explain why.

First is **inversion-proportional adaptiveness**. If an array contains $I$ inversions, each inner right-shift eliminates exactly one inversion, making exact runtime $\Theta(n + I)$:

$$\text{Actual Runtime} = \Theta(n + I)$$

When input is nearly sorted ($I = O(n)$), Insertion Sort finishes in strict **$O(n)$** linear time.

Second is **single-assignment shifting**. Instead of 3 assignments per swap like [Bubble Sort](https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), Insertion Sort saves `key` once and shifts larger elements with a single write `arr[j + 1] = arr[j]`, cutting memory writes by roughly two-thirds.

Third is **tiny code size and L1 cache locality**. On tiny subarrays (under ~16–32 items), the recursion stack and partition overhead of [Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) outweigh their asymptotic advantage, so Insertion Sort literally outruns them in wall-clock speed.

## Step-by-Step Trace and Stability

Trace `[5, 2, 4, 6, 1]` treating `[5]` as the initial sorted prefix.

![Saving key, shifting right in one write per slot, and stopping on ties to keep stability](../../../../assets/whiteboard/insertionSort-card-shift-en.jpg)

| Step | Drawn `key` | Shifts in Sorted Prefix | Array State |
| --- | --- | --- | --- |
| 1 | `2` (index `1`) | Shift `5` right, place `2` at `0` | `[2, 5, 4, 6, 1]` |
| 2 | `4` (index `2`) | Shift `5` right, stop at `2`, place at `1` | `[2, 4, 5, 6, 1]` |
| 3 | `6` (index `3`) | `5 <= 6`, stop after 1 comparison | `[2, 4, 5, 6, 1]` |
| 4 | `1` (index `4`) | Shift `6, 5, 4, 2` right, place at `0` | `[1, 2, 4, 5, 6]` |

Because shifting stops whenever `arr[j] <= key`, equal values never overtake each other, keeping Insertion Sort strictly **stable**.

| Metric | Result | Why |
| --- | --- | --- |
| Best Time | $O(n)$ | Sorted input makes 1 comparison and 0 shifts per item |
| Average Time | $O(n^2)$ | Random array averages $n(n-1)/4$ inversions |
| Worst Time | $O(n^2)$ | Reversed input shifts $n(n-1)/2$ times |
| Extra Space | $O(1)$ | Pure in-place shifts with one temp `key` |
| Stability | Stable | Strict `arr[j] > key` keeps equal keys ordered |

## Four Production Engineering Use Cases

**TimSort in Python, Java, and V8** detects natural runs in input data and uses Binary Insertion Sort to extend or sort short runs (typically length 32–64) before merging them.

![TimSort and Introsort switching to Insertion Sort on cache-friendly small subarrays](../../../../assets/whiteboard/insertionSort-timsort-cutoff-en.jpg)

**Introsort in C++ `std::sort` and pdqsort in Go `slices.Sort`** halt Quick Sort recursion once partitions drop below ~16–24 items and let Insertion Sort clean up the tiny blocks, trimming total runtime by 15%–25%.

**Online Streaming Insertion** lets systems keep a small live leaderboard or sliding window sorted as records arrive one by one without waiting for the entire dataset.

**Nearly-Sorted Maintenance & Linked Lists** benefit from $\Theta(n + I)$ speed when only a few scores shift slightly between frames, and linked-list insertion avoids array shifting altogether.

## Bridging the Elementary Trio to Shell Sort

Insertion Sort easily beats [Bubble Sort](https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Selection Sort](https://algo.codefather.cn/en/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) in real memory workloads. Its lone weakness—crawling one slot at a time on reversed data—directly inspired [Shell Sort](https://algo.codefather.cn/en/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), which takes big strides first before finishing with a fast `gap = 1` insertion pass.

## Build Basic Insertion Sort, Then Upgrade to Binary Insertion Sort

![Binary Insertion Sort locating the upper-bound slot in O(log i) comparisons before shifting](../../../../assets/whiteboard/insertionSort-binary-search-en.jpg)

### 1. Classic Direct Insertion Sort

Save `key = arr[i]` before shifting, check `j >= 0` before reading `arr[j]`, and use strict `arr[j] > key` for stability. Run the JavaScript tab below to check sorted best-case comparisons and stability verification.

#### 💻 Basic Direct Insertion Sort (Stable In-Place)

<details open>
<summary><b>Python</b></summary>

```python
def insertion_sort_basic(arr: list[int]) -> list[int]:
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        # 严格 > 避免跨过相等元素，保持稳定
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function insertionSortBasic(arr) {
  let comparisons = 0;
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    // 先判 j >= 0 再比较，严格使用 > 保持稳定性
    while (j >= 0) {
      comparisons++;
      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
      } else {
        break;
      }
    }
    arr[j + 1] = key;
  }
  return { result: arr, comparisons };
}

function insertionSortByKey(items) {
  for (let i = 1; i < items.length; i++) {
    const key = items[i];
    let j = i - 1;
    while (j >= 0 && items[j].val > key.val) {
      items[j + 1] = items[j];
      j--;
    }
    items[j + 1] = key;
  }
  return items;
}

const r1 = insertionSortBasic([5, 2, 4, 6, 1]);
const r2 = insertionSortBasic([1, 2, 3, 4, 5, 6]);
const stable = insertionSortByKey([
  { val: 3, tag: "a" },
  { val: 1, tag: "x" },
  { val: 3, tag: "b" },
]);

console.log("乱序结果:", JSON.stringify(r1.result), "比较次数:", r1.comparisons);
console.log("已有序比较次数:", r2.comparisons, "(严格 O(n))");
console.log("稳定性验证:", stable.map((x) => x.val + x.tag).join(", "));

const ok =
  JSON.stringify(r1.result) === "[1,2,4,5,6]" &&
  r2.comparisons === 5 &&
  stable[1].tag === "a" &&
  stable[2].tag === "b";
console.log(ok ? "✅ 基础插入排序与稳定性自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function insertionSortBasic(arr: number[]): number[] {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class InsertionSortBasic {
    public static void sort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void insertionSortBasic(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = 1; i < n; ++i) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            --j;
        }
        arr[j + 1] = key;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func InsertionSortBasic(arr []int) {
	for i := 1; i < len(arr); i++ {
		key := arr[i]
		j := i - 1
		for j >= 0 && arr[j] > key {
			arr[j+1] = arr[j]
			j--
		}
		arr[j+1] = key
	}
}
```

</details>


### 2. Binary Insertion Sort (TimSort's Building Block)

Because the left prefix `[0 .. i - 1]` is already sorted, we can find `key`'s insertion index via [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) in $O(\log i)$ comparisons! To preserve stability, search for the **upper bound** (first slot strictly greater than `key`, advancing `lo = mid + 1` when `arr[mid] <= key`).

Note a classic interview question: does Binary Insertion Sort reduce total time complexity to $O(n \log n)$? **No**—shifting array slots still costs $O(n^2)$ in the worst case. Yet cutting comparisons from $O(n^2)$ down to $O(n \log n)$ yields huge wins when comparing heavyweight objects or long strings!

#### 💻 Binary Insertion Sort (TimSort Building Block)

<details open>
<summary><b>Python</b></summary>

```python
def binary_insertion_sort(arr: list[int]) -> list[int]:
    for i in range(1, len(arr)):
        key = arr[i]
        lo, hi = 0, i
        # 查找上界（第一个严格大于 key 的下标）以维持稳定性
        while lo < hi:
            mid = (lo + hi) // 2
            if arr[mid] <= key:
                lo = mid + 1
            else:
                hi = mid
        for j in range(i, lo, -1):
            arr[j] = arr[j - 1]
        arr[lo] = key
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function binaryInsertionSort(arr) {
  let comparisons = 0;
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    // 在有序前缀 [0, i) 里找第一个严格大于 key 的位置（上界，保稳定）
    let lo = 0;
    let hi = i;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      comparisons++;
      if (arr[mid] <= key) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    // 将 [lo, i - 1] 整体向右平移 1 格腾出 lo 位置
    for (let j = i; j > lo; j--) {
      arr[j] = arr[j - 1];
    }
    arr[lo] = key;
  }
  return { result: arr, comparisons };
}

const reversed = [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
const dupes = [4, 2, 4, 1, 3, 2];
const rRev = binaryInsertionSort(reversed.slice());
const rDup = binaryInsertionSort(dupes.slice());

// 16 个倒序元素直接插排需 120 次比较，二分插排大幅减少比较次数
console.log("16 元素完全倒序二分插排比较次数:", rRev.comparisons, "(基础版需 120 次)");
console.log("重复元素排序结果:", JSON.stringify(rDup.result));

const ok =
  rRev.result[0] === 1 &&
  rRev.result[15] === 16 &&
  rRev.comparisons < 60 &&
  JSON.stringify(rDup.result) === "[1,2,2,3,4,4]";
console.log(ok ? "✅ 二分插入排序自测与比较提速验证通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function binaryInsertionSort(arr: number[]): number[] {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let lo = 0;
    let hi = i;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (arr[mid] <= key) lo = mid + 1;
      else hi = mid;
    }
    for (let j = i; j > lo; j--) {
      arr[j] = arr[j - 1];
    }
    arr[lo] = key;
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinaryInsertionSort {
    public static void sort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int lo = 0, hi = i;
            while (lo < hi) {
                int mid = lo + ((hi - lo) >>> 1);
                if (arr[mid] <= key) lo = mid + 1;
                else hi = mid;
            }
            for (int j = i; j > lo; j--) {
                arr[j] = arr[j - 1];
            }
            arr[lo] = key;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void binaryInsertionSort(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = 1; i < n; ++i) {
        int key = arr[i];
        int lo = 0, hi = i;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] <= key) lo = mid + 1;
            else hi = mid;
        }
        for (int j = i; j > lo; --j) {
            arr[j] = arr[j - 1];
        }
        arr[lo] = key;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func BinaryInsertionSort(arr []int) {
	for i := 1; i < len(arr); i++ {
		key := arr[i]
		lo, hi := 0, i
		for lo < hi {
			mid := lo + (hi-lo)/2
			if arr[mid] <= key {
				lo = mid + 1
			} else {
				hi = mid
			}
		}
		for j := i; j > lo; j-- {
			arr[j] = arr[j-1]
		}
		arr[lo] = key
	}
}
```

</details>


## Notable Variants

Beyond **Binary Insertion Sort**, **Sentinel Insertion Sort** moves the global minimum to index `0` once to remove the inner `j >= 0` bounds check, **Linked-List Insertion Sort** (LC 147) rewires pointers without shifting, and [Shell Sort](https://algo.codefather.cn/en/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) generalizes step `1` into shrinking gaps.

## What to Learn Next

1. Advance straight to [Shell Sort](https://algo.codefather.cn/en/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how shrinking gaps break the $O(n^2)$ barrier.
2. Pair your knowledge with [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to understand every piece of TimSort.
3. Solve [Search Insert Position](https://algo.codefather.cn/en/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Sort List](https://algo.codefather.cn/en/problems/148-sort-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#147 Insertion Sort List](https://leetcode.com/problems/insertion-sort-list/) (Medium)
- [#912 Sort an Array](https://leetcode.com/problems/sort-an-array/) (Medium)
- [#35 Search Insert Position](https://leetcode.com/problems/search-insert-position/) (Easy)
- [#88 Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) (Easy)

## Frequently Asked Questions

**Q: Why can Insertion Sort beat Quick Sort on nearly sorted arrays?**

Insertion Sort takes exact Θ(n + I) time where I is the inversion count. When I is tiny, it completes in near-O(n) time, whereas Quick Sort still incurs full O(n log n) partitioning overhead.

**Q: How does TimSort in Python and Java actually use Insertion Sort?**

TimSort finds natural sorted runs and enforces a minimum run length (minrun, typically 32–64). Short runs are extended and sorted via Binary Insertion Sort before being merged together.

**Q: How do you keep Binary Insertion Sort stable?**

Search for the upper bound—the first index strictly greater than key—by moving lo = mid + 1 whenever arr[mid] <= key. Equal keys always land to the right of existing equals.

**Q: How does Insertion Sort behave differently on arrays versus linked lists?**

On arrays, binary search lowers comparisons to O(n log n) but shifting still takes O(n²). On linked lists, searching is O(n) linear, yet inserting only rewires pointers in O(1) without shifting.

**Q: What does it mean that Insertion Sort is an online algorithm?**

An online algorithm processes input items one by one as they arrive without seeing the whole dataset upfront. Insertion Sort maintains a sorted list continuously after every arriving item.

**Q: How can you fix Insertion Sort's slowness on completely reversed arrays?**

Introduce a shrinking step size gap so distant elements leap across the array in interleaved insertion passes before a final gap = 1 cleanup—that exact upgrade is Shell Sort.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

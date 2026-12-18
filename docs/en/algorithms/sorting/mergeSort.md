# Merge Sort (归并排序)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Merge Sort is the canonical divide-and-conquer sorting algorithm: it splits input strictly in half down to single elements, then zips sorted halves back together in linear time using two pointers.

Its defining superpower is rock-solid predictability—O(n log n) in best, average, and worst cases plus guaranteed stability—at the cost of an O(n) auxiliary buffer for arrays.

In production systems, Merge Sort powers TimSort in Python, Java, and V8, drives external disk sorting in MySQL and Apache Spark, and dominates linked-list sorting and inversion counting.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n log n)` | `O(n)` | `O(n log n)` |

![Merge Sort Whiteboard Diagram](../../../../assets/whiteboard/mergeSort-en.jpg)

## Starting from Two Sorted Stacks of Exam Papers

Imagine Yupi and a teammate have each finished grading exams for two classrooms, and both stacks are already sorted by student ID. To combine them into one master list, nobody shuffles the stacks back together—you place them side by side, glance at the two top sheets, and repeatedly pull whichever ID is smaller (taking the left stack on a tie) until both piles are empty.

**Merge Sort** pushes that effortless two-pointer zip all the way down. Given one messy stack, split it straight down the middle over and over until every tiny pile holds just `1` sheet (automatically sorted). Then merge adjacent sorted piles back up level by level until the entire array sits cleanly in order.

## Why Runtime Never Drops Below $O(n \log n)$

Merging two sorted slices of total length $m$ scans straight forward with two pointers in $O(m)$ time. Crucially, Merge Sort splits blindly at the midpoint `mid = left + ((right - left) >> 1)` without caring about element values.

**Whether input is reversed, already sorted, or all duplicates, the recursion tree stays perfectly balanced at height $\lceil \log_2 n \rceil$.** With $O(n)$ total merge work per level across $\log_2 n$ levels ($T(n) = 2T(n/2) + O(n)$), best, average, and worst-case time are all strictly locked at **$O(n \log n)$**.

## Step-by-Step Merge Trace and Stability

Splitting `[6, 2, 8, 3]` yields `[2, 6]` and `[3, 8]`. Watch the top merge using pointer `i` on `[2, 6]` and pointer `j` on `[3, 8]`:

![Two-pointer zipper merge of (2, 6) and (3, 8) into a shared buffer using <= for stability](../../../../assets/whiteboard/mergeSort-two-pointer-merge-en.jpg)

| Merge Step | Left `left[i]` | Right `right[j]` | Decision & Move | Buffer `temp` |
| --- | --- | --- | --- | --- |
| 1 | `2` (`i = 0`) | `3` (`j = 0`) | `2 <= 3`, take `2`, `i -> 1` | `[2]` |
| 2 | `6` (`i = 1`) | `3` (`j = 0`) | `6 > 3`, take `3`, `j -> 1` | `[2, 3]` |
| 3 | `6` (`i = 1`) | `8` (`j = 1`) | `6 <= 8`, take `6`, left done | `[2, 3, 6]` |
| Tail | Left empty | Remaining `[8]` | Copy remaining right items | `[2, 3, 6, 8]` |

Notice the condition **`arr[i] <= arr[j]`**—never omit the `=`. Taking the left element first on ties guarantees equal keys retain their original order, making Merge Sort strictly **stable**.

| Metric | Result | Why |
| --- | --- | --- |
| Best / Avg / Worst Time | Guaranteed $O(n \log n)$ | Fixed midpoint splits keep tree depth $\log_2 n$ |
| Extra Space | $O(n)$ array / $O(1)$ iterative linked list | Array merge uses a buffer; linked lists rewire pointers |
| Stability | Stable | `arr[i] <= arr[j]` always preserves left-first tie order |
| Disk I/O Locality | Excellent | Sequential streaming reads and writes |

## Four Production Engineering Strongholds

**External Disk Sorting (MySQL `filesort`, Apache Spark, MapReduce)**: When sorting a 100 GB dataset on a machine with 4 GB of RAM, engines sort memory-sized chunks into sorted runs on disk, then stream them through a min-heap K-way merge sequentially.

![External K-way Merge Sort sorting a 100GB disk file inside 4GB RAM using sorted runs and a min-heap](../../../../assets/whiteboard/mergeSort-external-kway-en.jpg)

**Stable Standard-Library Object Sorting (TimSort)**: Multi-key sorting (e.g., sorting questions by popularity while keeping ties ordered by publish date) demands stability. Python `list.sort()`, Java `Arrays.sort(Object[])`, and V8 `Array.prototype.sort()` all run TimSort—hybrid Merge Sort plus [Insertion Sort](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

**Linked List Sorting (LC 148)**: Because [Singly Linked Lists](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) lack $O(1)$ random access, Merge Sort wins cleanly by splitting with fast/slow pointers and relinking via [Merge Two Sorted Lists](https://algo.codefather.cn/en/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) in $O(n \log n)$ time without an $O(n)$ buffer.

**Inversion Counting & Ranking Similarity**: Whenever `arr[i] > arr[j]` during a merge, every element from `i` to `mid` in the sorted left half also exceeds `arr[j]`—adding `mid - i + 1` counts all inversions in $O(n \log n)$ instead of $O(n^2)$.

## Merge Sort vs. Quick Sort

Choose [Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for in-memory primitive arrays when cache speed and low memory trump stability. Choose Merge Sort whenever you need guaranteed stability, zero $O(n^2)$ worst-case spikes, linked-list sorting, or external disk sorting. Read our full [Quick Sort vs. Merge Sort Guide](https://algo.codefather.cn/en/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for detailed trade-offs.

## Build Top-Down Recursive Merge Sort, Then Upgrade to Bottom-Up Iterative

Avoid textbook implementations that call `arr.slice()` inside every recursive frame—allocating **one shared `temp` buffer** upfront eliminates heap churn.

![Bottom-up iterative Merge Sort doubling run widths 1, 2, 4 with Math.min tail clamping](../../../../assets/whiteboard/mergeSort-bottom-up-en.jpg)

### 1. Top-Down Recursive Merge Sort (Single Shared Buffer + Early Skip)

Before merging `[left..mid]` and `[mid+1..right]`, check `if (arr[mid] <= arr[mid + 1]) return` to skip already-ordered seams in $O(1)$! Run the JavaScript tab below to verify both early-skip behavior and stability.

#### 💻 Top-Down Merge Sort (Shared Buffer & Early Skip)

<details open>
<summary><b>Python</b></summary>

```python
def merge_sort_top_down(arr: list[int]) -> list[int]:
    n = len(arr)
    if n <= 1:
        return arr
    temp = [0] * n

    def merge(left: int, mid: int, right: int) -> None:
        i, j, k = left, mid + 1, left
        while i <= mid and j <= right:
            if arr[i] <= arr[j]:
                temp[k] = arr[i]
                i += 1
            else:
                temp[k] = arr[j]
                j += 1
            k += 1
        while i <= mid:
            temp[k] = arr[i]
            i += 1
            k += 1
        while j <= right:
            temp[k] = arr[j]
            j += 1
            k += 1
        arr[left : right + 1] = temp[left : right + 1]

    def sort(left: int, right: int) -> None:
        if left >= right:
            return
        mid = left + (right - left) // 2
        sort(left, mid)
        sort(mid + 1, right)
        if arr[mid] <= arr[mid + 1]:
            return
        merge(left, mid, right)

    sort(0, n - 1)
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function mergeSortTopDown(arr) {
  const n = arr.length;
  if (n <= 1) return arr;
  // 提前一次性申请唯一辅助数组，避免递归中反复 slice 分配内存
  const temp = new Array(n);

  function sort(left, right) {
    if (left >= right) return;
    const mid = left + ((right - left) >> 1);
    sort(left, mid);
    sort(mid + 1, right);
    // 若左段最大值已小于等于右段最小值，说明已整体有序，直接跳过合并
    if (arr[mid] <= arr[mid + 1]) return;
    merge(left, mid, right);
  }

  function merge(left, mid, right) {
    let i = left;
    let j = mid + 1;
    let k = left;
    while (i <= mid && j <= right) {
      // 严格使用 <= 优先取左半段，守住稳定排序特性
      if (arr[i] <= arr[j]) {
        temp[k++] = arr[i++];
      } else {
        temp[k++] = arr[j++];
      }
    }
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];
    for (let idx = left; idx <= right; idx++) {
      arr[idx] = temp[idx];
    }
  }

  sort(0, n - 1);
  return arr;
}

// 稳定性校验
function mergeSortObjects(items) {
  if (items.length <= 1) return items;
  const temp = new Array(items.length);
  function sort(left, right) {
    if (left >= right) return;
    const mid = left + ((right - left) >> 1);
    sort(left, mid);
    sort(mid + 1, right);
    let i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
      if (items[i].val <= items[j].val) temp[k++] = items[i++];
      else temp[k++] = items[j++];
    }
    while (i <= mid) temp[k++] = items[i++];
    while (j <= right) temp[k++] = items[j++];
    for (let idx = left; idx <= right; idx++) items[idx] = temp[idx];
  }
  sort(0, items.length - 1);
  return items;
}

const sample = [38, 27, 43, 3, 9, 82, 10];
const sorted = mergeSortTopDown(sample.slice());
const tagged = mergeSortObjects([
  { val: 3, tag: "a" },
  { val: 1, tag: "x" },
  { val: 3, tag: "b" },
  { val: 2, tag: "y" },
]);

console.log("归并排序结果:", JSON.stringify(sorted));
console.log("稳定性验证:", tagged.map((x) => x.val + x.tag).join(", "));

const ok =
  JSON.stringify(sorted) === "[3,9,10,27,38,43,82]" &&
  JSON.stringify(mergeSortTopDown([])) === "[]" &&
  JSON.stringify(mergeSortTopDown([5])) === "[5]" &&
  tagged[2].tag === "a" &&
  tagged[3].tag === "b";
console.log(ok ? "✅ 自顶向下归并排序与稳定性自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function mergeSortTopDown(arr: number[]): number[] {
  const n = arr.length;
  if (n <= 1) return arr;
  const temp = new Array<number>(n);

  function merge(left: number, mid: number, right: number): void {
    let i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
      if (arr[i] <= arr[j]) temp[k++] = arr[i++];
      else temp[k++] = arr[j++];
    }
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];
    for (let idx = left; idx <= right; idx++) arr[idx] = temp[idx];
  }

  function sort(left: number, right: number): void {
    if (left >= right) return;
    const mid = left + ((right - left) >> 1);
    sort(left, mid);
    sort(mid + 1, right);
    if (arr[mid] <= arr[mid + 1]) return;
    merge(left, mid, right);
  }

  sort(0, n - 1);
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MergeSortTopDown {
    public static void sort(int[] arr) {
        if (arr.length <= 1) return;
        int[] temp = new int[arr.length];
        sortRange(arr, temp, 0, arr.length - 1);
    }

    private static void sortRange(int[] arr, int[] temp, int left, int right) {
        if (left >= right) return;
        int mid = left + ((right - left) >>> 1);
        sortRange(arr, temp, left, mid);
        sortRange(arr, temp, mid + 1, right);
        if (arr[mid] <= arr[mid + 1]) return;

        int i = left, j = mid + 1, k = left;
        while (i <= mid && j <= right) {
            temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
        }
        while (i <= mid) temp[k++] = arr[i++];
        while (j <= right) temp[k++] = arr[j++];
        System.arraycopy(temp, left, arr, left, right - left + 1);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

static void mergeRange(std::vector<int>& arr, std::vector<int>& temp, int left, int mid, int right) {
    int i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
        temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
    }
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];
    for (int idx = left; idx <= right; ++idx) arr[idx] = temp[idx];
}

static void sortRange(std::vector<int>& arr, std::vector<int>& temp, int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    sortRange(arr, temp, left, mid);
    sortRange(arr, temp, mid + 1, right);
    if (arr[mid] <= arr[mid + 1]) return;
    mergeRange(arr, temp, left, mid, right);
}

void mergeSortTopDown(std::vector<int>& arr) {
    if (arr.size() <= 1) return;
    std::vector<int> temp(arr.size());
    sortRange(arr, temp, 0, static_cast<int>(arr.size()) - 1);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func MergeSortTopDown(arr []int) {
	if len(arr) <= 1 {
		return
	}
	temp := make([]int, len(arr))
	var sortRange func(left, right int)
	sortRange = func(left, right int) {
		if left >= right {
			return
		}
		mid := left + (right-left)/2
		sortRange(left, mid)
		sortRange(mid+1, right)
		if arr[mid] <= arr[mid+1] {
			return
		}
		i, j, k := left, mid+1, left
		for i <= mid && j <= right {
			if arr[i] <= arr[j] {
				temp[k] = arr[i]
				i++
			} else {
				temp[k] = arr[j]
				j++
			}
			k++
		}
		for i <= mid {
			temp[k] = arr[i]
			i++
			k++
		}
		for j <= right {
			temp[k] = arr[j]
			j++
			k++
		}
		copy(arr[left:right+1], temp[left:right+1])
	}
	sortRange(0, len(arr)-1)
}
```

</details>


### 2. Bottom-Up Iterative Merge Sort (Zero Recursion Stack)

Skip recursion altogether by merging subarrays of width `1, 2, 4, 8...` from left to right, clamping `mid` and `right` with `Math.min` so odd-length trailing chunks never go out of bounds. This iterative rhythm forms the backbone of TimSort and external merge passes.

#### 💻 Bottom-Up Iterative Merge Sort (Zero Recursion Stack)

<details open>
<summary><b>Python</b></summary>

```python
def merge_sort_bottom_up(arr: list[int]) -> list[int]:
    n = len(arr)
    if n <= 1:
        return arr
    temp = [0] * n
    width = 1
    while width < n:
        for left in range(0, n - width, 2 * width):
            mid = left + width - 1
            right = min(left + 2 * width - 1, n - 1)
            if arr[mid] <= arr[mid + 1]:
                continue
            i, j, k = left, mid + 1, left
            while i <= mid and j <= right:
                if arr[i] <= arr[j]:
                    temp[k] = arr[i]
                    i += 1
                else:
                    temp[k] = arr[j]
                    j += 1
                k += 1
            while i <= mid:
                temp[k] = arr[i]
                i += 1
                k += 1
            while j <= right:
                temp[k] = arr[j]
                j += 1
                k += 1
            arr[left : right + 1] = temp[left : right + 1]
        width *= 2
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function mergeSortBottomUp(arr) {
  const n = arr.length;
  if (n <= 1) return arr;
  const temp = new Array(n);

  // 子段宽度按 1, 2, 4, 8... 倍增，逐层两两合并
  for (let width = 1; width < n; width *= 2) {
    for (let left = 0; left < n - width; left += 2 * width) {
      const mid = left + width - 1;
      const right = Math.min(left + 2 * width - 1, n - 1);
      if (arr[mid] <= arr[mid + 1]) continue;

      let i = left;
      let j = mid + 1;
      let k = left;
      while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) temp[k++] = arr[i++];
        else temp[k++] = arr[j++];
      }
      while (i <= mid) temp[k++] = arr[i++];
      while (j <= right) temp[k++] = arr[j++];
      for (let idx = left; idx <= right; idx++) arr[idx] = temp[idx];
    }
  }
  return arr;
}

// 专门测试非 2 次幂长度（7 个与 9 个元素）及全重复数组
const odd7 = [9, 4, 7, 1, 8, 2, 5];
const dup9 = [5, 2, 5, 1, 5, 2, 1, 3, 5];
const r1 = mergeSortBottomUp(odd7.slice());
const r2 = mergeSortBottomUp(dup9.slice());

console.log("7 元素迭代归并:", JSON.stringify(r1));
console.log("9 元素重复迭代归并:", JSON.stringify(r2));

const ok =
  JSON.stringify(r1) === "[1,2,4,5,7,8,9]" &&
  JSON.stringify(r2) === "[1,1,2,2,3,5,5,5,5]";
console.log(ok ? "✅ 自底向上迭代归并排序自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function mergeSortBottomUp(arr: number[]): number[] {
  const n = arr.length;
  if (n <= 1) return arr;
  const temp = new Array<number>(n);

  for (let width = 1; width < n; width *= 2) {
    for (let left = 0; left < n - width; left += 2 * width) {
      const mid = left + width - 1;
      const right = Math.min(left + 2 * width - 1, n - 1);
      if (arr[mid] <= arr[mid + 1]) continue;

      let i = left, j = mid + 1, k = left;
      while (i <= mid && j <= right) {
        temp[k++] = arr[i] <= arr[j] ? arr[i++] : arr[j++];
      }
      while (i <= mid) temp[k++] = arr[i++];
      while (j <= right) temp[k++] = arr[j++];
      for (let idx = left; idx <= right; idx++) arr[idx] = temp[idx];
    }
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MergeSortBottomUp {
    public static void sort(int[] arr) {
        int n = arr.length;
        if (n <= 1) return;
        int[] temp = new int[n];
        for (int width = 1; width < n; width *= 2) {
            for (int left = 0; left < n - width; left += 2 * width) {
                int mid = left + width - 1;
                int right = Math.min(left + 2 * width - 1, n - 1);
                if (arr[mid] <= arr[mid + 1]) continue;

                int i = left, j = mid + 1, k = left;
                while (i <= mid && j <= right) {
                    temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
                }
                while (i <= mid) temp[k++] = arr[i++];
                while (j <= right) temp[k++] = arr[j++];
                System.arraycopy(temp, left, arr, left, right - left + 1);
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

void mergeSortBottomUp(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    if (n <= 1) return;
    std::vector<int> temp(n);
    for (int width = 1; width < n; width *= 2) {
        for (int left = 0; left < n - width; left += 2 * width) {
            int mid = left + width - 1;
            int right = std::min(left + 2 * width - 1, n - 1);
            if (arr[mid] <= arr[mid + 1]) continue;

            int i = left, j = mid + 1, k = left;
            while (i <= mid && j <= right) {
                temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
            }
            while (i <= mid) temp[k++] = arr[i++];
            while (j <= right) temp[k++] = arr[j++];
            for (int idx = left; idx <= right; ++idx) arr[idx] = temp[idx];
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func MergeSortBottomUp(arr []int) {
	n := len(arr)
	if n <= 1 {
		return
	}
	temp := make([]int, n)
	for width := 1; width < n; width *= 2 {
		for left := 0; left < n-width; left += 2 * width {
			mid := left + width - 1
			right := left + 2*width - 1
			if right >= n {
				right = n - 1
			}
			if arr[mid] <= arr[mid+1] {
				continue
			}
			i, j, k := left, mid+1, left
			for i <= mid && j <= right {
				if arr[i] <= arr[j] {
					temp[k] = arr[i]
					i++
				} else {
					temp[k] = arr[j]
					j++
				}
				k++
			}
			for i <= mid {
				temp[k] = arr[i]
				i++
				k++
			}
			for j <= right {
				temp[k] = arr[j]
				j++
				k++
			}
			copy(arr[left:right+1], temp[left:right+1])
		}
	}
}
```

</details>


## Key Variants & What to Learn Next

Explore **TimSort** (detecting natural sorted runs), **K-Way Merge** with a [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for [Merge k Sorted Lists](https://algo.codefather.cn/en/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and **Inversion Counting** (LC 315).

![Counting mid - i + 1 inversions in O(1) whenever left(i) > right(j) during Merge Sort](../../../../assets/whiteboard/mergeSort-inversion-count-en.jpg)

1. Contrast Merge Sort directly against [Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and our [Quick Sort vs. Merge Sort Comparison](https://algo.codefather.cn/en/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Review [Divide and Conquer](https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and the Master Theorem.
3. Cement your skills on [Merge Two Sorted Lists](https://algo.codefather.cn/en/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Sort List](https://algo.codefather.cn/en/problems/148-sort-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Merge k Sorted Lists](https://algo.codefather.cn/en/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#912 Sort an Array](https://leetcode.com/problems/sort-an-array/) (Medium)
- [#148 Sort List](https://leetcode.com/problems/sort-list/) (Medium)
- [#23 Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) (Hard)
- [#315 Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) (Hard)

## Frequently Asked Questions

**Q: If Merge Sort guarantees O(n log n) and stability, why do C++ std::sort and Go slices.Sort center on Quick Sort?**

Array Merge Sort requires an O(n) auxiliary buffer and extra memory copies, whereas in-place Quick Sort achieves tighter CPU cache locality and smaller constants. Standard libraries use Quick Sort hybrids when instability is allowed and Merge Sort hybrids (TimSort, std::stable_sort) whenever stability is required.

**Q: Is array Merge Sort's auxiliary space O(n) or O(n + log n)?**

For arrays, O(n) buffer plus O(log n) call stack simplifies to O(n). For singly linked lists, no auxiliary array is needed—top-down recursion uses O(log n) stack space while bottom-up iterative merge achieves strict O(1) extra space.

**Q: How does Merge Sort count array inversions in O(n log n) instead of O(n²)?**

During merge, whenever arr[i] > arr[j], every remaining element in the sorted left half from i through mid is also greater than arr[j]—adding (mid - i + 1) counts all cross-half inversions in O(1) per step for O(n log n) total time.

**Q: How does external sorting use Merge Sort when data exceeds available RAM?**

First, divide the huge file into RAM-sized chunks, sort each in memory, and write sorted runs to disk. Second, run a K-way merge using small input buffers per run and a size-K min-heap to stream the globally sorted file back to disk.

**Q: How does TimSort in Python and Java differ from textbook Merge Sort?**

TimSort exploits real-world partial order: it scans for natural ascending/descending runs, pads short runs with Binary Insertion Sort, and merges them using a balanced run stack and galloping binary search—approaching O(n) on nearly sorted production data.

**Q: Should I write top-down recursive or bottom-up iterative Merge Sort in coding interviews?**

Default to top-down recursive Merge Sort with one pre-allocated temp buffer—it is cleaner and less bug-prone. Pull out bottom-up iterative Merge Sort when asked for O(1)-space linked-list sorting or zero recursion stack.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

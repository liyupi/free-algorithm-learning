# Merge Sort (归并排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Merge Sort — Divide in half, recursively sort, and merge in linear time — guaranteed O(n log n) and stable. It runs in O(n log n) time and O(n) space and is stable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n log n)` | `O(n)` | `O(n log n)` |

![Merge Sort Whiteboard Diagram](../../../../assets/whiteboard/mergeSort-en.jpg)

## Starting from Two Sorted Stacks of Exam Papers

Imagine two teachers who each hold a stack of exam papers already sorted by student ID, and they need to combine both stacks into one master sorted list. Nobody would shuffle the papers back together—instead, they place the two stacks side by side, look at the two top papers, and repeatedly pick whichever ID is smaller until both stacks run empty.

Merge Sort pushes that effortless merge trick all the way down. Given one completely unsorted stack, split it in half over and over until every tiny pile contains just `1` item (a single item is automatically sorted). Then zip neighboring sorted piles back together level by level until one fully sorted array emerges.

## Why Performance Stays Locked at $O(n \log n)$

Merging two already-sorted segments of combined length $m$ takes strict $O(m)$ time because the two read pointers only walk forward. Better yet, Merge Sort always splits right down the middle regardless of the element values. Whether the input is reversed, already sorted, or full of duplicates, the recursion tree stays perfectly balanced at depth $\log_2 n$ with $O(n)$ total merge work per level—guaranteeing $O(n \log n)$ in best, average, and worst cases alike.

## Slow-Motion Trace on `[6, 2, 8, 3]`

Splitting divides `[6, 2, 8, 3]` into `[6, 2]` and `[8, 3]`, then into singletons `[6]`, `[2]`, `[8]`, `[3]`. Merging those singletons produces `[2, 6]` and `[3, 8]`. Now watch the final merge step by step with pointer `i` on `[2, 6]` and `j` on `[3, 8]`:

| Step | `left[i]` | `right[j]` | Decision | Merged `res` |
| --- | --- | --- | --- | --- |
| 1 | `2` (`i = 0`) | `3` (`j = 0`) | `2 <= 3`, take left `2`, advance `i` | `[2]` |
| 2 | `6` (`i = 1`) | `3` (`j = 0`) | `6 > 3`, take right `3`, advance `j` | `[2, 3]` |
| 3 | `6` (`i = 1`) | `8` (`j = 1`) | `6 <= 8`, take left `6`, left exhausted | `[2, 3, 6]` |
| Tail | Empty | `[8]` | Append remaining right elements | `[2, 3, 6, 8]` |

## Three Crucial Details for Interviews and Systems

First, always write `left[i] <= right[j]` rather than strict `<`. Preferring the left item on ties is the single character that guarantees **stability**, preserving original relative order for multi-key sorts.

Second, Merge Sort dominates two domains where Quick Sort struggles: **sorting linked lists** (LC 148, where random indexing doesn't exist and pointer relinking avoids an $O(n)$ array buffer) and **external sorting** of massive disk files (e.g., sorting a 100GB log file inside 4GB RAM by sorting chunks and running an external k-way merge).

Third, remember the classic **inversion counting** bonus trick: whenever `left[i] > right[j]` during a merge, every element from `i` to the end of `left` is also greater than `right[j]`. Adding `mid - i + 1` in that single branch counts inversions in $O(n \log n)$ instead of $O(n^2)$.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def merge_sort(arr: list[int]) -> list[int]:
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    res, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            res.append(left[i]); i += 1
        else:
            res.append(right[j]); j += 1
    res.extend(left[i:])
    res.extend(right[j:])
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = arr.length >> 1;
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const res = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) res.push(left[i++]);
    else res.push(right[j++]);
  }
  while (i < left.length) res.push(left[i++]);
  while (j < right.length) res.push(right[j++]);
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function mergeSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  const mid = arr.length >> 1;
  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
}

function merge(left: number[], right: number[]): number[] {
  const res: number[] = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    res.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return res.concat(left.slice(i), right.slice(j));
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MergeSort {
    public static void sort(int[] arr) {
        int[] buf = new int[arr.length];
        dfs(arr, buf, 0, arr.length - 1);
    }
    private static void dfs(int[] a, int[] buf, int l, int r) {
        if (l >= r) return;
        int mid = l + ((r - l) >> 1);
        dfs(a, buf, l, mid);
        dfs(a, buf, mid + 1, r);
        int i = l, j = mid + 1, k = l;
        while (i <= mid && j <= r) buf[k++] = a[i] <= a[j] ? a[i++] : a[j++];
        while (i <= mid) buf[k++] = a[i++];
        while (j <= r) buf[k++] = a[j++];
        System.arraycopy(buf, l, a, l, r - l + 1);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void mergeSort(std::vector<int>& a, std::vector<int>& buf, int l, int r) {
    if (l >= r) return;
    int mid = l + ((r - l) >> 1);
    mergeSort(a, buf, l, mid);
    mergeSort(a, buf, mid + 1, r);
    int i = l, j = mid + 1, k = l;
    while (i <= mid && j <= r) buf[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= mid) buf[k++] = a[i++];
    while (j <= r) buf[k++] = a[j++];
    for (int t = l; t <= r; ++t) a[t] = buf[t];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func MergeSort(arr []int) []int {
	if len(arr) <= 1 {
		return arr
	}
	mid := len(arr) / 2
	left := MergeSort(arr[:mid])
	right := MergeSort(arr[mid:])
	res := make([]int, 0, len(arr))
	i, j := 0, 0
	for i < len(left) && j < len(right) {
		if left[i] <= right[j] {
			res = append(res, left[i]); i++
		} else {
			res = append(res, right[j]); j++
		}
	}
	res = append(res, left[i:]...)
	res = append(res, right[j:]...)
	return res
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdlib.h>

static void merge(int a[], int buf[], int l, int mid, int r) {
    int i = l, j = mid + 1, k = l;
    while (i <= mid && j <= r) buf[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= mid) buf[k++] = a[i++];
    while (j <= r) buf[k++] = a[j++];
    for (int t = l; t <= r; t++) a[t] = buf[t];
}

void mergeSortRec(int a[], int buf[], int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSortRec(a, buf, l, mid);
    mergeSortRec(a, buf, mid + 1, r);
    merge(a, buf, l, mid, r);
}
```

</details>

## Curated LeetCode Practice

- [#148 Sort List](https://leetcode.com/problems/sort-list/) (Medium)
- [#912 Sort an Array](https://leetcode.com/problems/sort-an-array/) (Medium)
- [#315 Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) (Hard)

## Frequently Asked Questions

**Q: Why does Merge Sort guarantee O(n log n) time on every input without degrading?**

Because splitting always cuts strictly at the midpoint regardless of element values. The recursion tree is guaranteed to have depth log₂ n with O(n) total merge work per level, eliminating any adversarial worst case.

**Q: What is the difference between left[i] <= right[j] and left[i] < right[j] during the merge step?**

That single equals sign determines stability. Using <= picks the left-half element first on a tie, preserving original relative order; using < picks the right-half element first and silently breaks stability.

**Q: Why is Merge Sort preferred over Quick Sort for sorting linked lists (LC 148)?**

Linked lists lack O(1) random access. Merge Sort splits lists cleanly with fast/slow pointers and merges by relinking next pointers without allocating an O(n) array buffer—achieving O(n log n) time and O(log n) stack space (or O(1) space bottom-up).

**Q: How does Merge Sort count inversion pairs in O(n log n) time?**

Whenever left[i] > right[j] during a merge, every remaining element in the sorted left half from i through mid is also greater than right[j]. Adding mid - i + 1 to your counter tallies all inversions in O(n log n) total time.

**Q: How do you sort a 100GB file on disk when you only have 4GB of RAM?**

Use External Multi-Way Merge Sort: split the 100GB file into ~30 chunks that fit in RAM, sort each chunk in memory and write sorted runs to disk, then open read buffers for all runs and stream out the globally smallest record using a 30-element Min-Heap.

**Q: How does TimSort in Python and Java relate to Merge Sort?**

TimSort is a production-hardened hybrid of Merge Sort and Insertion Sort. It detects naturally ordered runs in real-world data, extends tiny runs with Insertion Sort, and merges them stably—matching O(n log n) worst case while hitting O(n) on nearly sorted inputs.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

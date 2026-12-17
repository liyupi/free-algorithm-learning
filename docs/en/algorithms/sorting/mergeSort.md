# Merge Sort (归并排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Merge Sort — Divide in half, recursively sort, and merge in linear time — guaranteed O(n log n) and stable. It runs in O(n log n) time and O(n) space and is stable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n log n)` | `O(n)` | `O(n log n)` |

![Merge Sort Whiteboard Diagram](../../../../assets/whiteboard/mergeSort-en.jpg)

## Merge Sort in Plain English

Split an unsorted deck in half over and over until every pile has just 1 card (a single card is already sorted). Then zip pairs of sorted piles back together by always picking the smaller front card.

That two-phase rhythm — **Divide blindly, Merge carefully** — is all of Merge Sort.

## Three Superpowers of Merge Sort

1. **Guaranteed $O(n \log n)$**: Because splits always cut strictly in half, worst-case, average, and best-case performance are identical. No adversarial input can break it.
2. **Strictly stable**: When two elements tie, taking the left element first (`<=`) guarantees their original order is preserved — essential for multi-key sorting.
3. **King of Linked Lists & External Sorting**: Linked lists lack random access, making Merge Sort the #1 choice (LC 148). When sorting 100GB disk files that exceed RAM, external multi-way Merge Sort is the industry standard.

## Bonus Interview Trick: Counting Inversions

During the merge step, whenever `left[i] > right[j]`, every remaining element from `i` to the end of `left` is also greater than `right[j]`. That single observation counts inversions in $O(n \log n)$ instead of $O(n^2)$.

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

**Q: What are the time and space complexities of Merge Sort?**

Merge Sort operates in O(n log n) time and O(n) space. Worst-case time can reach O(n log n).

**Q: What is the fastest way for beginners to master Merge Sort?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Merge Sort over alternatives?**

Divide in half, recursively sort, and merge in linear time — guaranteed O(n log n) and stable. Reach for it whenever you encounter 归并排序, Merge Sort, mergeSort requirements.

**Q: What is the #1 interview pitfall with Merge Sort?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

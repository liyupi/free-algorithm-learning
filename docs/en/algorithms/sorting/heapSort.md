# Heap Sort (堆排序)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Heap Sort turns an array in place into a binary max-heap, repeatedly swaps the root maximum to the back of the unsorted region, shrinks the heap size by one, and sifts the replacement down to restore the heap invariant.

Its hallmark strength is ironclad predictability: best, average, and worst-case runtimes all stay strictly at O(n log n) in O(1) auxiliary space with zero recursion stack risk. Its trade-offs are instability and weaker CPU cache locality compared to Quick Sort because tree jumps leap across indices i and 2i + 1.

Because it never degrades to O(n²) and allocates zero extra memory, Heap Sort serves as the worst-case fallback in C++ std::sort (Introsort), the Linux kernel's lib/sort.c, and tight-memory embedded firmware.

Keep one anchor insight in mind first: build a max-heap for ascending sort, move each winner to the tail, and sift down the replacement to crown the next leader.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n log n)` | `O(1)` | `O(n log n)` |

![Heap Sort Whiteboard Diagram](../../../../assets/whiteboard/heapSort-en.jpg)

## Understanding Heap Sort Through a Knockout Arena

Imagine Yupi hosting a 5-player coding tournament with power ratings `[4, 10, 3, 5, 1]` inside a tiny room—no extra space allowed, yet players must finish lined up in ascending order.

**Heap Sort** treats the array in place as a compact complete binary tree called a **Max-Heap** ([Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), where every parent is greater than or equal to both of its children. The moment you build the heap, the strongest player (`10`) stands at index `0`.

Each round then takes just two steps: swap the root champion (`10`) to the back of the active arena so it locks permanently into sorted position, then **sift down** the replacement element from index `0` along the larger child until the next strongest leader rises to the top.

Beginners often ask: if we want **ascending** order, why build a **Max-Heap** instead of a Min-Heap? Swapping the maximum root straight to the tail `arr[end]` locks elements from right to left while keeping the remaining prefix `[0..end-1]` an intact heap—achieving strict $O(1)$ extra space with zero shifting.

## Why Floyd Bottom-Up Heapify Takes Only $O(n)$ Time

Inside a flat array, node `i` has left child `2*i + 1`, right child `2*i + 2`, and parent `floor((i - 1) / 2)`—zero pointer objects required.

![Floyd bottom-up heapify work per level: half the nodes are leaves (0 steps), summing to O(n)](../../../../assets/whiteboard/heapSort-floyd-build-en.jpg)

Many engineers assume building a heap costs $O(n \log n)$, which is true only if you insert elements one by one from the top. **Floyd's bottom-up heapify** starts at the last internal node `floor(n / 2) - 1` and sifts downward to index `0`. Half of all nodes are leaves requiring 0 work, a quarter sift at most 1 level, an eighth sift at most 2 levels, and only the single root can travel $\log_2 n$ levels:

$$\sum_{h=1}^{\lfloor \log_2 n \rfloor} \frac{n}{2^{h+1}} \cdot h < n$$

**Bottom-up heap construction runs in strict linear $O(n)$ time.** Extraction then performs $n - 1$ root swaps and sifts of at most $\log_2 n$ steps, giving guaranteed $O(n \log n)$ total time.

## Step-by-Step Trace From Heapify to Sorted Output

Let's trace `[4, 10, 3, 5, 1]` (`n = 5`, last non-leaf at index `1`):

| Phase / Step | Action | Array (`|` separates sorted suffix) |
| --- | --- | --- |
| Heapify `i = 1` | `10 >= 5, 1`, already valid | `[4, 10, 3, 5, 1]` |
| Heapify `i = 0` | Sift `4` past `10`, then past `5` | `[10, 5, 3, 4, 1]` (Max-Heap built) |
| Extract 1 | Swap `10` to index `4`, sift `1` in `[0..3]` | `[5, 4, 3, 1 | 10]` |
| Extract 2 | Swap `5` to index `3`, sift `1` in `[0..2]` | `[4, 1, 3 | 5, 10]` |
| Extract 3 | Swap `4` to index `2`, `3 >= 1` stops | `[3, 1 | 4, 5, 10]` |
| Extract 4 | Swap `3` to index `1`, `1` stays at `0` | `[1, 3, 4, 5, 10]` (Done) |

To see why Heap Sort is **unstable**, test `[5a, 5b, 1]`: swapping root `5a` to index `2` immediately throws `5a` behind `5b`, finishing as `[1, 5b, 5a]`.

| Metric | Performance | Reason |
| --- | --- | --- |
| Best Time | $O(n \log n)$ | Even sorted arrays undergo heapify and $n - 1$ extractions |
| Average Time | $O(n \log n)$ | $O(n)$ heapify plus $n - 1$ sifts of depth $\le \log_2 n$ |
| Worst Time | $O(n \log n)$ | Complete binary tree height never exceeds $\lfloor \log_2 n \rfloor$ |
| Auxiliary Space | $O(1)$ | Iterative `siftDown` uses zero recursion stack or extra buffers |
| Stability | Unstable | Long-distance root-to-tail swaps invert equal keys |

## Four Mission-Critical Engineering Scenarios for Heap Sort

**Introsort worst-case fallback (C++ `std::sort`, Go `pdqsort`)** runs Quick Sort at full speed, but switches immediately to Heap Sort if recursion depth passes `2 * log2(n)`, blocking adversarial $O(n^2)$ DoS inputs completely.

**Linux kernel (`lib/sort.c`) & embedded RTOS firmware** cannot risk deep recursion stacks (kernel stacks are tiny) or dynamic heap allocations—pure in-place, stack-safe Heap Sort delivers rock-solid predictability.

**Partial sorting (`std::partial_sort`)** builds a heap in $O(n)$ and extracts only the Top K elements in $O(n + K \log n)$ instead of sorting the entire million-row buffer.

**K-way external merge & scheduler timers** reuse the exact same `siftDown` primitive inside [Priority Queues](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to merge sorted disk runs or fire the next expiring timer.

## Heap Sort vs. Quick Sort and Why Cache Locality Decides

Even though Heap Sort has a superior worst-case time bound ($O(n \log n)$ vs. $O(n^2)$) and tighter space ($O(1)$ vs. $O(\log n)$), Quick Sort typically runs **2–3× faster** on large in-memory arrays.

![Quick Sort sequential L1 cache hits vs. Heap Sort strided 2i+1 jumps causing cache misses](../../../../assets/whiteboard/heapSort-cache-jump-en.jpg)

Quick Sort scans memory sequentially, riding CPU 64-byte L1 cache lines. Heap Sort hops exponentially across indices (`0 -> 1 -> 3 -> 7 -> 15 -> 31...`), triggering far more cache misses on large arrays, and pulling tiny leaves to the root doubles average comparisons. Explore the full side-by-side breakdown in [Quick Sort vs. Heap Sort](https://algo.codefather.cn/en/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Binary Heap vs. BST](https://algo.codefather.cn/en/compare/heap-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build In-Place Heap Sort, Then Implement Partial Top-K Heap Sort

### 1. Standard In-Place Max-Heap Sort

Write `siftDown` iteratively with a `while` loop for genuine $O(1)$ space, and always guard child indices against `heapSize` so you never touch the locked sorted suffix.

#### 💻 In-Place O(1) Space Standard Max-Heap Sort

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def heap_sort(nums: List[int]) -> List[int]:
    arr = nums[:]
    n = len(arr)

    def sift_down(root: int, heap_size: int) -> None:
        while True:
            largest = root
            left = 2 * root + 1
            right = 2 * root + 2
            if left < heap_size and arr[left] > arr[largest]:
                largest = left
            if right < heap_size and arr[right] > arr[largest]:
                largest = right
            if largest == root:
                break
            arr[root], arr[largest] = arr[largest], arr[root]
            root = largest

    # 自底向上 O(n) 建大根堆
    for i in range(n // 2 - 1, -1, -1):
        sift_down(i, n)

    # 逐个将堆顶最大值换至末尾并恢复堆序
    for end in range(n - 1, 0, -1):
        arr[0], arr[end] = arr[end], arr[0]
        sift_down(0, end)
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 标准原地堆排序：Floyd O(n) 建堆 + 迭代 siftDown，严格 O(1) 额外空间
function heapSort(nums) {
  const arr = nums.slice();
  const n = arr.length;

  // 迭代下沉：在 [0, heapSize) 范围内维护大根堆性质
  function siftDown(root, heapSize) {
    while (true) {
      let largest = root;
      const left = 2 * root + 1;
      const right = 2 * root + 2;

      if (left < heapSize && arr[left] > arr[largest]) largest = left;
      if (right < heapSize && arr[right] > arr[largest]) largest = right;
      if (largest === root) break;

      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      root = largest;
    }
  }

  // 阶段 1：从倒数第一个非叶子节点自底向上 O(n) 建大根堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(i, n);
  }

  // 阶段 2：反复把堆顶最大值换到末尾并缩窄堆大小
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    siftDown(0, end);
  }
  return arr;
}

// 运行演示与自测断言
const demo = [4, 10, 3, 5, 1];
console.log("排序前:", demo, "排序后:", heapSort(demo));

const cases = [
  [],
  [7],
  [5, 5, 5, 1, 5],
  [9, -3, 0, 14, -8, 2, 2],
  [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
];
const ok = cases.every((c) => {
  const got = heapSort(c);
  const exp = c.slice().sort((a, b) => a - b);
  return JSON.stringify(got) === JSON.stringify(exp);
});
console.log(ok ? "✅ 标准原地堆排序全部自测通过" : "❌ 自测失败，请检查边界条件");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function heapSort(nums: number[]): number[] {
  const arr = [...nums];
  const n = arr.length;

  const siftDown = (root: number, heapSize: number): void => {
    while (true) {
      let largest = root;
      const left = 2 * root + 1;
      const right = 2 * root + 2;
      if (left < heapSize && arr[left] > arr[largest]) largest = left;
      if (right < heapSize && arr[right] > arr[largest]) largest = right;
      if (largest === root) break;
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      root = largest;
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(i, n);
  }
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    siftDown(0, end);
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class HeapSortBasic {
    public static int[] heapSort(int[] nums) {
        int[] arr = nums.clone();
        int n = arr.length;

        for (int i = n / 2 - 1; i >= 0; i--) {
            siftDown(arr, i, n);
        }
        for (int end = n - 1; end > 0; end--) {
            swap(arr, 0, end);
            siftDown(arr, 0, end);
        }
        return arr;
    }

    private static void siftDown(int[] arr, int root, int heapSize) {
        while (true) {
            int largest = root;
            int left = 2 * root + 1;
            int right = 2 * root + 2;
            if (left < heapSize && arr[left] > arr[largest]) largest = left;
            if (right < heapSize && arr[right] > arr[largest]) largest = right;
            if (largest == root) break;
            swap(arr, root, largest);
            root = largest;
        }
    }

    private static void swap(int[] arr, int i, int j) {
        int tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

void siftDown(std::vector<int>& arr, int root, int heapSize) {
    while (true) {
        int largest = root;
        int left = 2 * root + 1;
        int right = 2 * root + 2;
        if (left < heapSize && arr[left] > arr[largest]) largest = left;
        if (right < heapSize && arr[right] > arr[largest]) largest = right;
        if (largest == root) break;
        std::swap(arr[root], arr[largest]);
        root = largest;
    }
}

std::vector<int> heapSort(std::vector<int> arr) {
    int n = static_cast<int>(arr.size());
    for (int i = n / 2 - 1; i >= 0; --i) {
        siftDown(arr, i, n);
    }
    for (int end = n - 1; end > 0; --end) {
        std::swap(arr[0], arr[end]);
        siftDown(arr, 0, end);
    }
    return arr;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func siftDown(arr []int, root, heapSize int) {
	for {
		largest := root
		left := 2*root + 1
		right := 2*root + 2
		if left < heapSize && arr[left] > arr[largest] {
			largest = left
		}
		if right < heapSize && arr[right] > arr[largest] {
			largest = right
		}
		if largest == root {
			break
		}
		arr[root], arr[largest] = arr[largest], arr[root]
		root = largest
	}
}

func heapSort(nums []int) []int {
	arr := append([]int(nil), nums...)
	n := len(arr)
	for i := n/2 - 1; i >= 0; i-- {
		siftDown(arr, i, n)
	}
	for end := n - 1; end > 0; end-- {
		arr[0], arr[end] = arr[end], arr[0]
		siftDown(arr, 0, end)
	}
	return arr
}

func main() {
	fmt.Println(heapSort([]int{4, 10, 3, 5, 1}))
}
```

</details>


### 2. Partial Heap Sort for Ordered Top-K Extraction

When you need only the **sorted Top K** items, run $O(n)$ bottom-up heapify and stop after just `k` root extractions—delivering a ranked Top-K list in $O(n + K \log n)$ time.

#### 💻 Partial Heap Sort: Ordered Top-K in O(n + K log n)

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def partial_heap_top_k(nums: List[int], k: int) -> List[int]:
    n = len(nums)
    limit = min(max(0, k), n)
    if limit == 0:
        return []
    arr = nums[:]

    def sift_down(root: int, heap_size: int) -> None:
        while True:
            largest = root
            left = 2 * root + 1
            right = 2 * root + 2
            if left < heap_size and arr[left] > arr[largest]:
                largest = left
            if right < heap_size and arr[right] > arr[largest]:
                largest = right
            if largest == root:
                break
            arr[root], arr[largest] = arr[largest], arr[root]
            root = largest

    for i in range(n // 2 - 1, -1, -1):
        sift_down(i, n)

    top_k: List[int] = []
    heap_size = n
    for _ in range(limit):
        top_k.append(arr[0])
        heap_size -= 1
        if heap_size > 0:
            arr[0] = arr[heap_size]
            sift_down(0, heap_size)
    return top_k
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 局部堆排序：O(n) 建堆 + 仅弹出 K 次堆顶，直接返回严格降序的 Top-K 榜单
function partialHeapTopK(nums, k) {
  const n = nums.length;
  const limit = Math.min(Math.max(0, k), n);
  if (limit === 0) return [];
  const arr = nums.slice();

  function siftDown(root, heapSize) {
    while (true) {
      let largest = root;
      const left = 2 * root + 1;
      const right = 2 * root + 2;
      if (left < heapSize && arr[left] > arr[largest]) largest = left;
      if (right < heapSize && arr[right] > arr[largest]) largest = right;
      if (largest === root) break;
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      root = largest;
    }
  }

  // O(n) 自底向上建大根堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(i, n);
  }

  // 只执行 limit 次提取，不浪费时间排序剩余 n - k 个元素
  const topK = [];
  let heapSize = n;
  for (let step = 0; step < limit; step++) {
    topK.push(arr[0]);
    heapSize--;
    if (heapSize > 0) {
      arr[0] = arr[heapSize];
      siftDown(0, heapSize);
    }
  }
  return topK;
}

// 运行演示与自测断言
const scores = [62, 98, 75, 100, 84, 91, 55, 88, 98, 43];
const top4 = partialHeapTopK(scores, 4);
console.log("全部成绩:", scores);
console.log("局部堆排序有序 Top-4:", top4);

const ok =
  JSON.stringify(top4) === JSON.stringify([100, 98, 98, 91]) &&
  JSON.stringify(partialHeapTopK([3, 1, 2], 0)) === JSON.stringify([]) &&
  JSON.stringify(partialHeapTopK([3, 1, 2], 10)) === JSON.stringify([3, 2, 1]);
console.log(ok ? "✅ 局部堆排序有序 Top-K 全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function partialHeapTopK(nums: number[], k: number): number[] {
  const n = nums.length;
  const limit = Math.min(Math.max(0, k), n);
  if (limit === 0) return [];
  const arr = [...nums];

  const siftDown = (root: number, heapSize: number): void => {
    while (true) {
      let largest = root;
      const left = 2 * root + 1;
      const right = 2 * root + 2;
      if (left < heapSize && arr[left] > arr[largest]) largest = left;
      if (right < heapSize && arr[right] > arr[largest]) largest = right;
      if (largest === root) break;
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      root = largest;
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(i, n);

  const topK: number[] = [];
  let heapSize = n;
  for (let step = 0; step < limit; step++) {
    topK.push(arr[0]);
    heapSize--;
    if (heapSize > 0) {
      arr[0] = arr[heapSize];
      siftDown(0, heapSize);
    }
  }
  return topK;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class PartialHeapTopK {
    public static int[] partialHeapTopK(int[] nums, int k) {
        int n = nums.length;
        int limit = Math.min(Math.max(0, k), n);
        if (limit == 0) return new int[0];
        int[] arr = nums.clone();

        for (int i = n / 2 - 1; i >= 0; i--) {
            siftDown(arr, i, n);
        }

        int[] topK = new int[limit];
        int heapSize = n;
        for (int step = 0; step < limit; step++) {
            topK[step] = arr[0];
            heapSize--;
            if (heapSize > 0) {
                arr[0] = arr[heapSize];
                siftDown(arr, 0, heapSize);
            }
        }
        return topK;
    }

    private static void siftDown(int[] arr, int root, int heapSize) {
        while (true) {
            int largest = root;
            int left = 2 * root + 1;
            int right = 2 * root + 2;
            if (left < heapSize && arr[left] > arr[largest]) largest = left;
            if (right < heapSize && arr[right] > arr[largest]) largest = right;
            if (largest == root) break;
            int tmp = arr[root];
            arr[root] = arr[largest];
            arr[largest] = tmp;
            root = largest;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>
#include <vector>

std::vector<int> partialHeapTopK(std::vector<int> arr, int k) {
    int n = static_cast<int>(arr.size());
    int limit = std::min(std::max(0, k), n);
    if (limit == 0) return {};

    auto siftDown = [&](int root, int heapSize) {
        while (true) {
            int largest = root;
            int left = 2 * root + 1;
            int right = 2 * root + 2;
            if (left < heapSize && arr[left] > arr[largest]) largest = left;
            if (right < heapSize && arr[right] > arr[largest]) largest = right;
            if (largest == root) break;
            std::swap(arr[root], arr[largest]);
            root = largest;
        }
    };

    for (int i = n / 2 - 1; i >= 0; --i) siftDown(i, n);

    std::vector<int> topK;
    topK.reserve(limit);
    int heapSize = n;
    for (int step = 0; step < limit; ++step) {
        topK.push_back(arr[0]);
        --heapSize;
        if (heapSize > 0) {
            arr[0] = arr[heapSize];
            siftDown(0, heapSize);
        }
    }
    return topK;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func partialHeapTopK(nums []int, k int) []int {
	n := len(nums)
	if k <= 0 || n == 0 {
		return nil
	}
	if k > n {
		k = n
	}
	arr := append([]int(nil), nums...)

	siftDown := func(root, heapSize int) {
		for {
			largest := root
			left := 2*root + 1
			right := 2*root + 2
			if left < heapSize && arr[left] > arr[largest] {
				largest = left
			}
			if right < heapSize && arr[right] > arr[largest] {
				largest = right
			}
			if largest == root {
				break
			}
			arr[root], arr[largest] = arr[largest], arr[root]
			root = largest
		}
	}

	for i := n/2 - 1; i >= 0; i-- {
		siftDown(i, n)
	}

	topK := make([]int, 0, k)
	heapSize := n
	for step := 0; step < k; step++ {
		topK = append(topK, arr[0])
		heapSize--
		if heapSize > 0 {
			arr[0] = arr[heapSize]
			siftDown(0, heapSize)
		}
	}
	return topK
}

func main() {
	fmt.Println(partialHeapTopK([]int{62, 98, 75, 100, 84, 91, 55, 88}, 4))
}
```

</details>


## Variants and What to Learn Next

High-performance engines refine Heap Sort with **4-ary heaps** (halving tree height and fitting all 4 children in one cache line), **Bottom-Up Heapsort** (cutting extraction comparisons nearly in half), and Dijkstra's **Smoothsort** (adaptive $O(n)$ on nearly sorted inputs).

Next steps to round out your mastery:
1. Review [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for streaming Top-K and scheduling.
2. Break the $\Omega(n \log n)$ comparison barrier with [Counting Sort](https://algo.codefather.cn/en/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Bucket Sort](https://algo.codefather.cn/en/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Radix Sort](https://algo.codefather.cn/en/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice [Kth Largest Element](https://algo.codefather.cn/en/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Find Median from Data Stream](https://algo.codefather.cn/en/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Merge K Sorted Lists](https://algo.codefather.cn/en/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#912 Sort an Array](https://leetcode.com/problems/sort-an-array/) (Medium)
- [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (Medium)
- [#23 Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) (Hard)
- [#295 Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) (Hard)

## Frequently Asked Questions

**Q: Why is Heap Sort considered O(1) in-place if it uses a binary tree?**

A binary heap is a complete binary tree with zero gaps, so it maps directly onto the original array indices (left = 2i + 1, right = 2i + 2). With iterative siftDown, it allocates no nodes, no buffer, and no recursion stack—strictly O(1) space.

**Q: Does Heap Sort run faster when the input array is already sorted?**

No—an already-sorted ascending array must first be reversed into a max-heap and then dismantled back into ascending order, so Heap Sort stays strictly O(n log n) even on sorted inputs.

**Q: Why doesn't C++ std::sort simply use Heap Sort everywhere instead of Introsort?**

Quick Sort is 2–3× faster on typical inputs thanks to cache locality, while Heap Sort eliminates Quick Sort's O(n²) worst-case vulnerability. Introsort captures both worlds by starting with Quick Sort and switching to Heap Sort only when recursion depth exceeds 2 log n.

**Q: Can you prove Heap Sort is unstable with a minimal 3-element example?**

Trace [5a, 5b, 1]: it is already a max-heap, so Extraction 1 swaps 5a with 1 to get [1, 5b | 5a], sifting gives [5b, 1 | 5a], and Extraction 2 yields [1, 5b, 5a]. Equal key 5a moved behind 5b, proving instability.

**Q: How does Heap Sort differ from using a PriorityQueue (Min-Heap) for Top-K?**

Both share the binary-heap siftDown engine. Full Heap Sort builds a size-n heap in place (O(n log n) time, O(1) space), whereas streaming Top-K maintains a separate size-K Min-Heap (O(n log K) time, O(K) space) that works without holding all data in RAM.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Binary Heap (二叉堆)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Binary Heap is a complete binary tree packed tightly into a flat 1D array where every parent stays smaller than (Min-Heap) or larger than (Max-Heap) its children. Rather than sorting every element, it guarantees instant O(1) access to the current extreme value with O(log n) insertions and removals.

Binary heaps power real-time Top-K leaderboards, OS and runtime timers, priority task schedulers, external K-way merges, and Dijkstra's shortest-path algorithm.

When learning heaps for the first time, lock in two core intuitions: zero-pointer arithmetic indexing inside a flat array, and partial ordering focused purely on keeping the top extreme ready at all times.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

![Binary Heap Whiteboard Diagram](../../../../assets/whiteboard/binary-heap-en.jpg)

## Understanding Binary Heaps Through an ER Triage Desk

A regular service line runs strictly first-come, first-served with a plain [Queue](https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). A hospital emergency triage desk works differently: nobody waits behind 30 mild colds when a critical trauma arrives. Even better, the desk never needs all 50 patients sorted from rank 1 to rank 50—it only needs instant access to the **single most urgent case right now**, plus fast adjustments whenever someone arrives or gets called in.

That exact contract is what a **Binary Heap** provides. It dynamically maintains the current minimum or maximum element with minimal bookkeeping, offering $O(1)$ peek and $O(\log n)$ insertion and extraction.

Beginners often confuse a binary heap with the **heap memory** region in Java or C++. They only share an English word—heap memory is a pool for dynamic object allocation, whereas a binary heap is a complete binary tree governed by strict ordering rules.

## Packing a Complete Binary Tree Into a Flat Array

Standard tree nodes live in separate heap objects linked by `left` and `right` pointers. A binary heap eliminates pointers completely by enforcing the **Complete Binary Tree** shape: every level is completely full except possibly the bottom level, which fills strictly from left to right with zero gaps.

Because there are no gaps, laying nodes out level by level inside a contiguous [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) turns every tree link into pure integer arithmetic (with 0-based indexing):

$$\text{parent}(i) = \left\lfloor \frac{i - 1}{2} \right\rfloor, \quad \text{left}(i) = 2i + 1, \quad \text{right}(i) = 2i + 2$$

Verify this against `[10, 20, 15, 40, 50, 30]` in the hero diagram: node `20` at index `1` has left child `2(1)+1 = 3` (`40`), right child `2(1)+2 = 4` (`50`), and parent `floor((1-1)/2) = 0` (`10`). Contiguous storage saves pointer memory and gives the CPU much better cache locality.

Alongside its complete shape, a binary heap enforces the **Heap Property**. In a **Min-Heap**, every parent is less than or equal to its children, pinning the global minimum at `arr[0]`. In a **Max-Heap**, every parent is greater than or equal to its children, pinning the global maximum at `arr[0]`.

**Crucially, heaps enforce parent-child ordering only—siblings have no required ordering between left and right.** In `[10, 20, 15, ...]`, left child `20` is larger than right sibling `15`, which is completely valid.

## Maintaining Order via Sift-Up and Sift-Down

Inserting a new element or removing the root temporarily disturbs the heap property, and two crisp operations restore it in $O(\log n)$.

![Binary Heap Sift-Up on push and Sift-Down on pop](../../../../assets/whiteboard/binary-heap-sift-en.jpg)

To **insert** (`push(5)`), append `5` to the end of the array so the complete tree shape stays intact, then **Sift-Up**: compare `5` with parent `15`, swap because `5 < 15`, then compare with `10` and swap again until `5` reaches the root or meets a smaller parent.

To **extract the minimum** (`pop()`), save `arr[0]` (`10`), move the **last** element (`30`) into index `0`, shrink the array length by 1, and **Sift-Down**: compare `30` with its **smaller** child (`15`), swap them, and repeat downward until the invariant holds.

Because a complete binary tree with $n$ nodes has height $\lfloor \log_2 n \rfloor + 1$, both sift paths travel at most one root-to-leaf path, locking worst-case time to $O(\log n)$.

| Operation | Underlying Mechanics | Time Complexity |
| --- | --- | --- |
| Peek extreme `peek()` | Read contiguous `arr[0]` directly | $O(1)$ |
| Insert `push(x)` | Append to tail and Sift-Up along ancestors | $O(\log n)$ |
| Pop extreme `pop()` | Move tail to root and Sift-Down via better child | $O(\log n)$ |
| Bulk build `heapify` | Sift-Down backward from last non-leaf `floor(n/2)-1` | $O(n)$ |
| Search arbitrary key | Partial order forces linear scan | $O(n)$ |

A favorite interview follow-up asks why Floyd's bottom-up `heapify` runs in strict **$O(n)$** rather than $O(n \log n)$. Half of all nodes are leaves that need 0 swaps, a quarter move at most 1 level, and only the single root can travel the full $\log n$ height. Summing this geometric series yields fewer than $2n$ operations total.

## Where Binary Heaps Power Production Systems

The #1 production pattern is streaming **Top-K ranking**—finding the 100 hottest posts or highest-latency endpoints across millions of events without sorting everything in RAM. Counter-intuitively, finding the **largest** $K$ items uses a **Min-Heap** of fixed size $K$ as a gatekeeper.

![Size-K Min-Heap gatekeeper for streaming Top-K largest elements](../../../../assets/whiteboard/binary-heap-topk-en.jpg)

The root holds the weakest member of the current Top-K (`85`). Any newcomer `<= 85` bounces off in $O(1)$; any newcomer `> 85` evicts the root and sifts down in $O(\log K)$, finishing an $n$-item stream in $O(n \log K)$ time and tiny $O(K)$ memory.

Operating systems and runtimes rely on min-heaps for **timer wheels and delayed job schedulers** (Go's `runtime.timer`, Java's `ScheduledThreadPoolExecutor`): a worker peeks at the soonest deadline in $O(1)$ and sleeps until that exact millisecond instead of polling every timer.

Heaps also drive graph and compression engines—[Dijkstra's Shortest Path](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) pops the closest frontier node in $O(\log V)$, [Huffman Coding](https://algo.codefather.cn/en/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) merges the two rarest symbols repeatedly, and distributed **K-way external merge** combines hundreds of sorted disk shards using a tiny $K$-element min-heap.

## Clearing Up Common Confusions

First, **Priority Queue vs. Binary Heap**: a [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) is the abstract interface (Java `PriorityQueue`, C++ `std::priority_queue`, Python `heapq`), while a binary heap is its classic array-backed implementation.

Second, **Binary Heap vs. BST**: a [Binary Search Tree](https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) keeps all keys globally ordered for $O(\log n)$ arbitrary lookups and range queries, whereas a heap trades away arbitrary search to gain $O(1)$ extreme peek, $O(n)$ bulk build, and pointer-free memory. Read our full [Heap vs. BST Comparison](https://algo.codefather.cn/en/compare/heap-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for decision rules.

Third, **Heap Sort vs. Quick Sort**: [Heap Sort](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) guarantees $O(n \log n)$ worst-case in $O(1)$ extra space, yet standard libraries prefer introsort/quicksort because jumping from `i` to `2i + 1` suffers poorer CPU cache locality—see [Quick Sort vs. Heap Sort](https://algo.codefather.cn/en/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On Implementation: Min-Heap & Streaming Top-K

Build a reusable `MinHeap` with `push`, `pop`, and $O(n)$ `heapify` first. Watch the bounds check `right < n` before comparing children, and break immediately once the parent satisfies the heap invariant.

#### 💻 Min-Heap with Sift-Up, Sift-Down & O(n) Heapify

<details open>
<summary><b>Python</b></summary>

```python
class MinHeap:
    def __init__(self, items=None):
        self.data = list(items) if items else []
        # O(n) 自底向上建堆
        for i in range(len(self.data) // 2 - 1, -1, -1):
            self._sift_down(i)

    def peek(self):
        return self.data[0] if self.data else None

    def push(self, val: int) -> None:
        self.data.append(val)
        self._sift_up(len(self.data) - 1)

    def pop(self):
        if not self.data:
            return None
        min_val = self.data[0]
        tail = self.data.pop()
        if self.data:
            self.data[0] = tail
            self._sift_down(0)
        return min_val

    def _sift_up(self, i: int) -> None:
        while i > 0:
            parent = (i - 1) // 2
            if self.data[i] >= self.data[parent]:
                break
            self.data[i], self.data[parent] = self.data[parent], self.data[i]
            i = parent

    def _sift_down(self, i: int) -> None:
        n = len(self.data)
        while True:
            smallest = i
            left, right = 2 * i + 1, 2 * i + 2
            if left < n and self.data[left] < self.data[smallest]:
                smallest = left
            if right < n and self.data[right] < self.data[smallest]:
                smallest = right
            if smallest == i:
                break
            self.data[i], self.data[smallest] = self.data[smallest], self.data[i]
            i = smallest
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MinHeap {
  constructor(items = []) {
    this.data = items.slice();
    // O(n) 自底向上原地建堆，跳过全部叶子节点
    for (let i = Math.floor(this.data.length / 2) - 1; i >= 0; i--) {
      this._siftDown(i);
    }
  }

  get size() {
    return this.data.length;
  }

  // O(1) 读取堆顶最小值
  peek() {
    return this.size > 0 ? this.data[0] : undefined;
  }

  // O(log n) 尾部插入并上浮
  push(val) {
    this.data.push(val);
    this._siftUp(this.size - 1);
  }

  // O(log n) 弹出堆顶并用末位补位下沉
  pop() {
    if (this.size === 0) return undefined;
    const minVal = this.data[0];
    const tail = this.data.pop();
    if (this.size > 0) {
      this.data[0] = tail;
      this._siftDown(0);
    }
    return minVal;
  }

  _siftUp(i) {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.data[i] >= this.data[parent]) break;
      [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
      i = parent;
    }
  }

  _siftDown(i) {
    const n = this.size;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < n && this.data[left] < this.data[smallest]) smallest = left;
      if (right < n && this.data[right] < this.data[smallest]) smallest = right;
      if (smallest === i) break;
      [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
      i = smallest;
    }
  }
}

// 运行演示与自测
const heap = new MinHeap([40, 20, 30, 10, 50, 15]);
console.log("O(n) 原地建堆数组:", heap.data, "堆顶:", heap.peek());
heap.push(5);
console.log("插入 5 上浮后堆顶:", heap.peek());
const sorted = [];
while (heap.size > 0) sorted.push(heap.pop());
console.log("依次弹出结果:", sorted);
console.log(JSON.stringify(sorted) === "[5,10,15,20,30,40,50]" ? "✅ 小根堆建堆与上浮下沉全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MinHeap {
  private data: number[];

  constructor(items: number[] = []) {
    this.data = items.slice();
    for (let i = Math.floor(this.data.length / 2) - 1; i >= 0; i--) {
      this.siftDown(i);
    }
  }

  get size(): number {
    return this.data.length;
  }

  peek(): number | undefined {
    return this.data[0];
  }

  push(val: number): void {
    this.data.push(val);
    this.siftUp(this.data.length - 1);
  }

  pop(): number | undefined {
    if (this.data.length === 0) return undefined;
    const minVal = this.data[0];
    const tail = this.data.pop()!;
    if (this.data.length > 0) {
      this.data[0] = tail;
      this.siftDown(0);
    }
    return minVal;
  }

  private siftUp(i: number): void {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.data[i] >= this.data[parent]) break;
      [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
      i = parent;
    }
  }

  private siftDown(i: number): void {
    const n = this.data.length;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < n && this.data[left] < this.data[smallest]) smallest = left;
      if (right < n && this.data[right] < this.data[smallest]) smallest = right;
      if (smallest === i) break;
      [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
      i = smallest;
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class MinHeap {
    private final List<Integer> data = new ArrayList<>();

    public MinHeap(int[] items) {
        for (int v : items) data.add(v);
        for (int i = data.size() / 2 - 1; i >= 0; i--) siftDown(i);
    }

    public int peek() {
        return data.get(0);
    }

    public void push(int val) {
        data.add(val);
        siftUp(data.size() - 1);
    }

    public int pop() {
        int minVal = data.get(0);
        int tail = data.remove(data.size() - 1);
        if (!data.isEmpty()) {
            data.set(0, tail);
            siftDown(0);
        }
        return minVal;
    }

    private void siftUp(int i) {
        while (i > 0) {
            int p = (i - 1) / 2;
            if (data.get(i) >= data.get(p)) break;
            Collections.swap(data, i, p);
            i = p;
        }
    }

    private void siftDown(int i) {
        int n = data.size();
        while (true) {
            int smallest = i, left = 2 * i + 1, right = 2 * i + 2;
            if (left < n && data.get(left) < data.get(smallest)) smallest = left;
            if (right < n && data.get(right) < data.get(smallest)) smallest = right;
            if (smallest == i) break;
            Collections.swap(data, i, smallest);
            i = smallest;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <utility>

class MinHeap {
    std::vector<int> data;

    void siftUp(int i) {
        while (i > 0) {
            int p = (i - 1) / 2;
            if (data[i] >= data[p]) break;
            std::swap(data[i], data[p]);
            i = p;
        }
    }

    void siftDown(int i) {
        int n = (int)data.size();
        while (true) {
            int smallest = i, left = 2 * i + 1, right = 2 * i + 2;
            if (left < n && data[left] < data[smallest]) smallest = left;
            if (right < n && data[right] < data[smallest]) smallest = right;
            if (smallest == i) break;
            std::swap(data[i], data[smallest]);
            i = smallest;
        }
    }

public:
    explicit MinHeap(std::vector<int> items = {}) : data(std::move(items)) {
        for (int i = (int)data.size() / 2 - 1; i >= 0; --i) siftDown(i);
    }

    int peek() const { return data[0]; }
    void push(int val) { data.push_back(val); siftUp((int)data.size() - 1); }

    int pop() {
        int minVal = data[0];
        data[0] = data.back();
        data.pop_back();
        if (!data.empty()) siftDown(0);
        return minVal;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type MinHeap struct {
	data []int
}

func NewMinHeap(items []int) *MinHeap {
	h := &MinHeap{data: append([]int(nil), items...)}
	for i := len(h.data)/2 - 1; i >= 0; i-- {
		h.siftDown(i)
	}
	return h
}

func (h *MinHeap) Push(val int) {
	h.data = append(h.data, val)
	h.siftUp(len(h.data) - 1)
}

func (h *MinHeap) Pop() int {
	minVal := h.data[0]
	last := len(h.data) - 1
	h.data[0] = h.data[last]
	h.data = h.data[:last]
	if len(h.data) > 0 {
		h.siftDown(0)
	}
	return minVal
}

func (h *MinHeap) siftUp(i int) {
	for i > 0 {
		p := (i - 1) / 2
		if h.data[i] >= h.data[p] {
			break
		}
		h.data[i], h.data[p] = h.data[p], h.data[i]
		i = p
	}
}

func (h *MinHeap) siftDown(i int) {
	n := len(h.data)
	for {
		smallest, left, right := i, 2*i+1, 2*i+2
		if left < n && h.data[left] < h.data[smallest] {
			smallest = left
		}
		if right < n && h.data[right] < h.data[smallest] {
			smallest = right
		}
		if smallest == i {
			break
		}
		h.data[i], h.data[smallest] = h.data[smallest], h.data[i]
		i = smallest
	}
}
```

</details>


Now apply that exact `MinHeap` to implement a streaming Top-K gatekeeper that keeps only $K$ elements in RAM:

#### 💻 Streaming Top-K Largest with Size-K Min-Heap

<details open>
<summary><b>Python</b></summary>

```python
import heapq

def top_k_largest(stream, k: int):
    heap = []
    for val in stream:
        if len(heap) < k:
            heapq.heappush(heap, val)
        elif val > heap[0]:
            heapq.heapreplace(heap, val)  # 一步弹出旧门槛并压入新值
    return sorted(heap, reverse=True)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function topKLargest(stream, k) {
  const heap = []; // 容量不超过 k 的小根堆
  const siftUp = (i) => {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[i] >= heap[p]) break;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  };
  const siftDown = (i) => {
    const n = heap.length;
    while (true) {
      let s = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && heap[l] < heap[s]) s = l;
      if (r < n && heap[r] < heap[s]) s = r;
      if (s === i) break;
      [heap[i], heap[s]] = [heap[s], heap[i]];
      i = s;
    }
  };

  for (const val of stream) {
    if (heap.length < k) {
      heap.push(val);
      siftUp(heap.length - 1);
    } else if (val > heap[0]) {
      // 新数大于门槛守门员，直接踢掉堆顶并下沉
      heap[0] = val;
      siftDown(0);
    }
  }
  return heap.sort((a, b) => b - a);
}

const scores = [42, 85, 92, 98, 70, 95, 61, 88, 99, 73];
const top3 = topKLargest(scores, 3);
console.log("数据流 Top 3 最大值:", top3);
console.log(JSON.stringify(top3) === "[99,98,95]" ? "✅ 流式 Top-K 小根堆筛选通过" : "❌ 检查结果");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function topKLargest(stream: number[], k: number): number[] {
  const heap: number[] = [];
  const siftUp = (i: number) => {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[i] >= heap[p]) break;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  };
  const siftDown = (i: number) => {
    const n = heap.length;
    while (true) {
      let s = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && heap[l] < heap[s]) s = l;
      if (r < n && heap[r] < heap[s]) s = r;
      if (s === i) break;
      [heap[i], heap[s]] = [heap[s], heap[i]];
      i = s;
    }
  };
  for (const val of stream) {
    if (heap.length < k) {
      heap.push(val);
      siftUp(heap.length - 1);
    } else if (val > heap[0]) {
      heap[0] = val;
      siftDown(0);
    }
  }
  return heap.sort((a, b) => b - a);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TopKStream {
    public static List<Integer> topKLargest(int[] stream, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>(k);
        for (int val : stream) {
            if (minHeap.size() < k) {
                minHeap.offer(val);
            } else if (val > minHeap.peek()) {
                minHeap.poll();
                minHeap.offer(val);
            }
        }
        List<Integer> res = new ArrayList<>(minHeap);
        res.sort(Collections.reverseOrder());
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <queue>
#include <algorithm>

std::vector<int> topKLargest(const std::vector<int>& stream, int k) {
    std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;
    for (int val : stream) {
        if ((int)minHeap.size() < k) {
            minHeap.push(val);
        } else if (val > minHeap.top()) {
            minHeap.pop();
            minHeap.push(val);
        }
    }
    std::vector<int> res;
    while (!minHeap.empty()) {
        res.push_back(minHeap.top());
        minHeap.pop();
    }
    std::reverse(res.begin(), res.end());
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"container/heap"
	"sort"
)

type IntMinHeap []int

func (h IntMinHeap) Len() int           { return len(h) }
func (h IntMinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntMinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMinHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *IntMinHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func TopKLargest(stream []int, k int) []int {
	h := &IntMinHeap{}
	for _, val := range stream {
		if h.Len() < k {
			heap.Push(h, val)
		} else if val > (*h)[0] {
			(*h)[0] = val
			heap.Fix(h, 0)
		}
	}
	res := append([]int(nil), (*h)...)
	sort.Sort(sort.Reverse(sort.IntSlice(res)))
	return res
}
```

</details>


## Variants & What to Learn Next

Three practical extensions show up frequently in systems and interviews: **Two Heaps** (a Max-Heap for the lower half paired with a Min-Heap for the upper half to report a streaming median in $O(1)$), **d-ary Heaps** (such as Go's 4-ary timer heap for flatter height and fewer cache misses), and **Indexed Heaps** (pairing an index map so you can update arbitrary priorities in $O(\log n)$).

Next, solidify your mental model with [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Heap Sort](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then solve two classic interview staples: [Kth Largest Element in an Array](https://algo.codefather.cn/en/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Find Median from Data Stream](https://algo.codefather.cn/en/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (Medium)
- [#347 Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) (Medium)
- [#295 Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) (Hard)
- [#23 Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) (Hard)

## Frequently Asked Questions

**Q: Is a Binary Heap data structure related to Heap Memory in Java or C++?**

Not at all—they only share a name. Heap memory is a pool for dynamic object allocation with no ordering invariant, whereas a Binary Heap is a complete binary tree packed in an array for fast extreme-value operations.

**Q: Why do we use a Min-Heap to find the K largest elements and a Max-Heap for the K smallest?**

You want the weakest candidate inside your K-slot roster sitting at the O(1) root as a gatekeeper. For the K largest, the smallest of those K sits at the Min-Heap root so stronger newcomers can evict it immediately.

**Q: How does bottom-up heapify differ from pushing elements one by one?**

Repeated push lets the bottom half of nodes sift up O(log n) levels, totaling O(n log n). Bottom-up heapify skips all leaves and sifts down from the middle back to index 0, so most nodes move at most 1–2 levels, totaling O(n).

**Q: How can I efficiently delete an arbitrary element from the middle of a Binary Heap?**

The simplest and cleanest approach is lazy deletion: record deleted values in a hash map and discard them only when they surface to the root. For frequent in-place priority updates, maintain an indexed heap with a key-to-index map.

**Q: JavaScript has no built-in Priority Queue—what should I do in coding interviews?**

A clean MinHeap class takes under 30 lines in JS (an array plus siftUp and siftDown). Practicing the template above lets you write a bug-free heap in two minutes during any interview.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

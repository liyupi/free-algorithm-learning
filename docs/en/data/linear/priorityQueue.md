# Priority Queue (优先队列)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Priority Queue breaks FIFO arrival order so every dequeue extracts the highest-priority (minimum or maximum) element currently waiting. Usually backed by an array-packed Binary Heap, it peeks the top item in O(1) and handles both push and pop in O(log n).

Priority queues power Dijkstra's shortest-path routing, OS task schedulers, timer wheels, streaming Top-K leaderboards, Huffman compression, and K-way merging.

The essential beginner intuition is simple: a priority queue only guarantees the single winner stands at the top without wasting time keeping every element fully sorted.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

![Priority Queue Whiteboard Diagram](../../../../assets/whiteboard/priorityQueue-en.jpg)

## Understanding Priority Queues Through an ER Triage Desk

Regular outpatient clinics follow strict FIFO order like a [Queue](https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Walk into a hospital Emergency Room, however, and arrival time stops deciding who goes next: the triage desk always pulls the single most critical patient straight into treatment first.

A **Priority Queue** works the exact same way. Every item carries a priority key; `peek()` inspects the top-priority item in $O(1)$, and `push()` / `pop()` keep the winner at the front in $O(\log n)$—using a **Min-Heap** when smaller values have higher priority, or a **Max-Heap** when larger values win.

## Why Priority Queues Are Almost Always Backed by a Binary Heap

An unsorted array gives $O(1)$ push but $O(n)$ pop; a sorted array gives $O(1)$ pop but $O(n)$ push. A [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) hits the sweet spot by maintaining *partial* order inside a complete binary tree packed flat inside a 1D array with arithmetic indexing:

![Pointer-free arithmetic mapping of a complete binary tree into a flat array](../../../../assets/whiteboard/priorityQueue-array-mapping-en.jpg)

$$\text{parent}(i) = \left\lfloor \frac{i - 1}{2} \right\rfloor, \quad \text{left}(i) = 2i + 1, \quad \text{right}(i) = 2i + 2$$

## Core Mechanics: Sift-Up and Sift-Down

![Min-Heap push Sift-Up and pop Sift-Down operations](../../../../assets/whiteboard/binary-heap-sift-en.jpg)

On `push(x)`, append `x` to the array tail and bubble it upward (`siftUp`) whenever it beats its parent—at most $O(\log n)$ swaps. On `pop()`, remove the root at index `0`, drop the array's last element into index `0`, and push it downward (`siftDown`) by swapping with its higher-priority child until heap order holds—again strictly $O(\log n)$.

| Operation | Underlying Binary Heap Action | Time Complexity |
| --- | --- | --- |
| `peek()` | Read index `0` directly | $O(1)$ |
| `push(x)` | Append at end + `siftUp` | $O(\log n)$ |
| `pop()` | Move last item to root + `siftDown` | $O(\log n)$ |
| Bulk `heapify` | Bottom-up `siftDown` from last parent | $O(n)$ |
| Arbitrary search | Linear scan (not globally sorted) | $O(n)$ |

## Real-World Engineering Applications

Priority queues excel at **Streaming Top-K leaderboards**: keep a fixed size-$K$ **Min-Heap** whose root acts as the gatekeeper (the current $K$-th largest item). Any incoming value smaller than the gatekeeper is rejected in $O(1)$, while larger values replace the root in $O(\log K)$, scanning millions of events in $O(n \log K)$ time and $O(K)$ RAM.

![Size-K Min-Heap filtering streaming Top-K largest items in O(n log K)](../../../../assets/whiteboard/binary-heap-topk-en.jpg)

They also drive [Dijkstra's Shortest Path](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) in map routing, timer schedulers (Java `ScheduledThreadPoolExecutor`, Go runtime timers), K-way sorted stream merging (LC 23), and [Huffman Coding](https://algo.codefather.cn/en/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Priority Queue vs. Balanced BST

Need only the single min/max element? A heap-backed priority queue beats a balanced BST in memory density, speed, and simplicity. Need sorted range queries or `floor`/`ceiling` lookups? Switch to a Red-Black Tree. See [Heap vs. BST](https://algo.codefather.cn/en/compare/heap-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Quick Sort vs. Heap Sort](https://algo.codefather.cn/en/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On: Generic Priority Queue & Streaming Top-K

### 1. Custom-Comparator Priority Queue (MyPriorityQueue)

#### 💻 Generic Priority Queue (Binary Heap with Custom Comparator)

<details open>
<summary><b>Python</b></summary>

```python
class MinPriorityQueue:
    def __init__(self):
        self.heap = []

    def push(self, val) -> None:
        self.heap.append(val)
        self._sift_up(len(self.heap) - 1)

    def pop(self):
        if not self.heap:
            raise IndexError("优先队列为空")
        top = self.heap[0]
        tail = self.heap.pop()
        if self.heap:
            self.heap[0] = tail
            self._sift_down(0)
        return top

    def peek(self):
        return self.heap[0] if self.heap else None

    def _sift_up(self, idx: int) -> None:
        while idx > 0:
            parent = (idx - 1) // 2
            if self.heap[idx] < self.heap[parent]:
                self.heap[idx], self.heap[parent] = self.heap[parent], self.heap[idx]
                idx = parent
            else:
                break

    def _sift_down(self, idx: int) -> None:
        n = len(self.heap)
        while True:
            best = idx
            left, right = idx * 2 + 1, idx * 2 + 2
            if left < n and self.heap[left] < self.heap[best]:
                best = left
            if right < n and self.heap[right] < self.heap[best]:
                best = right
            if best == idx:
                break
            self.heap[idx], self.heap[best] = self.heap[best], self.heap[idx]
            idx = best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyPriorityQueue {
  // 默认 compare(a, b) < 0 时 a 优先级更高（小根堆）
  constructor(compare = (a, b) => a - b) {
    this.heap = [];
    this.compare = compare;
  }

  size() { return this.heap.length; }
  isEmpty() { return this.heap.length === 0; }
  peek() { return this.heap[0]; }

  // O(log n) 入队：插到末尾并上浮 Sift-Up
  push(val) {
    this.heap.push(val);
    this._siftUp(this.heap.length - 1);
  }

  // O(log n) 出队：末尾补到堆顶并下沉 Sift-Down
  pop() {
    if (this.isEmpty()) throw new Error("优先队列为空");
    const top = this.heap[0];
    const tail = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = tail;
      this._siftDown(0);
    }
    return top;
  }

  _siftUp(idx) {
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (this.compare(this.heap[idx], this.heap[parent]) < 0) {
        [this.heap[idx], this.heap[parent]] = [this.heap[parent], this.heap[idx]];
        idx = parent;
      } else {
        break;
      }
    }
  }

  _siftDown(idx) {
    const n = this.heap.length;
    while (true) {
      let best = idx;
      const left = idx * 2 + 1;
      const right = idx * 2 + 2;
      if (left < n && this.compare(this.heap[left], this.heap[best]) < 0) best = left;
      if (right < n && this.compare(this.heap[right], this.heap[best]) < 0) best = right;
      if (best === idx) break;
      [this.heap[idx], this.heap[best]] = [this.heap[best], this.heap[idx]];
      idx = best;
    }
  }
}

// 运行演示与自测：按危急等级（数字越小越紧急）调度急诊病人
const triage = new MyPriorityQueue((a, b) => a.level - b.level);
triage.push({ name: "轻度感冒", level: 3 });
triage.push({ name: "急性心梗", level: 1 });
triage.push({ name: "高烧不退", level: 2 });
const order = [];
while (!triage.isEmpty()) order.push(triage.pop().name);
console.log("急诊接诊顺序:", order);
console.log(order.join(",") === "急性心梗,高烧不退,轻度感冒" ? "✅ 通用二叉堆优先队列测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyPriorityQueue<T> {
  private heap: T[] = [];

  constructor(private readonly compare: (a: T, b: T) => number) {}

  size(): number { return this.heap.length; }
  isEmpty(): boolean { return this.heap.length === 0; }
  peek(): T | undefined { return this.heap[0]; }

  push(val: T): void {
    this.heap.push(val);
    this.siftUp(this.heap.length - 1);
  }

  pop(): T {
    if (this.isEmpty()) throw new Error("PriorityQueue is empty");
    const top = this.heap[0];
    const tail = this.heap.pop() as T;
    if (this.heap.length > 0) {
      this.heap[0] = tail;
      this.siftDown(0);
    }
    return top;
  }

  private siftUp(idx: number): void {
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (this.compare(this.heap[idx], this.heap[parent]) < 0) {
        [this.heap[idx], this.heap[parent]] = [this.heap[parent], this.heap[idx]];
        idx = parent;
      } else break;
    }
  }

  private siftDown(idx: number): void {
    const n = this.heap.length;
    while (true) {
      let best = idx;
      const left = idx * 2 + 1;
      const right = idx * 2 + 2;
      if (left < n && this.compare(this.heap[left], this.heap[best]) < 0) best = left;
      if (right < n && this.compare(this.heap[right], this.heap[best]) < 0) best = right;
      if (best === idx) break;
      [this.heap[idx], this.heap[best]] = [this.heap[best], this.heap[idx]];
      idx = best;
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class MinPriorityQueue {
    private final List<Integer> heap = new ArrayList<>();

    public void push(int val) {
        heap.add(val);
        siftUp(heap.size() - 1);
    }

    public int pop() {
        if (heap.isEmpty()) throw new IllegalStateException("Queue is empty");
        int top = heap.get(0);
        int tail = heap.remove(heap.size() - 1);
        if (!heap.isEmpty()) {
            heap.set(0, tail);
            siftDown(0);
        }
        return top;
    }

    public int peek() { return heap.get(0); }
    public int size() { return heap.size(); }

    private void siftUp(int idx) {
        while (idx > 0) {
            int p = (idx - 1) / 2;
            if (heap.get(idx) < heap.get(p)) {
                swap(idx, p);
                idx = p;
            } else break;
        }
    }

    private void siftDown(int idx) {
        int n = heap.size();
        while (true) {
            int best = idx, l = idx * 2 + 1, r = idx * 2 + 2;
            if (l < n && heap.get(l) < heap.get(best)) best = l;
            if (r < n && heap.get(r) < heap.get(best)) best = r;
            if (best == idx) break;
            swap(idx, best);
            idx = best;
        }
    }

    private void swap(int i, int j) {
        int tmp = heap.get(i);
        heap.set(i, heap.get(j));
        heap.set(j, tmp);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <stdexcept>
#include <vector>

class MinPriorityQueue {
    std::vector<int> heap;

    void siftUp(int idx) {
        while (idx > 0) {
            int p = (idx - 1) / 2;
            if (heap[idx] < heap[p]) {
                std::swap(heap[idx], heap[p]);
                idx = p;
            } else break;
        }
    }

    void siftDown(int idx) {
        int n = static_cast<int>(heap.size());
        while (true) {
            int best = idx, l = idx * 2 + 1, r = idx * 2 + 2;
            if (l < n && heap[l] < heap[best]) best = l;
            if (r < n && heap[r] < heap[best]) best = r;
            if (best == idx) break;
            std::swap(heap[idx], heap[best]);
            idx = best;
        }
    }

public:
    void push(int val) {
        heap.push_back(val);
        siftUp(static_cast<int>(heap.size()) - 1);
    }

    int pop() {
        if (heap.empty()) throw std::underflow_error("Queue is empty");
        int top = heap[0];
        heap[0] = heap.back();
        heap.pop_back();
        if (!heap.empty()) siftDown(0);
        return top;
    }

    int peek() const { return heap[0]; }
    bool empty() const { return heap.empty(); }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "errors"

type MinPriorityQueue struct {
	heap []int
}

func (pq *MinPriorityQueue) Push(val int) {
	pq.heap = append(pq.heap, val)
	idx := len(pq.heap) - 1
	for idx > 0 {
		p := (idx - 1) / 2
		if pq.heap[idx] < pq.heap[p] {
			pq.heap[idx], pq.heap[p] = pq.heap[p], pq.heap[idx]
			idx = p
		} else {
			break
		}
	}
}

func (pq *MinPriorityQueue) Pop() (int, error) {
	if len(pq.heap) == 0 {
		return 0, errors.New("priority queue is empty")
	}
	top := pq.heap[0]
	n := len(pq.heap) - 1
	pq.heap[0] = pq.heap[n]
	pq.heap = pq.heap[:n]
	idx := 0
	for {
		best, l, r := idx, idx*2+1, idx*2+2
		if l < len(pq.heap) && pq.heap[l] < pq.heap[best] {
			best = l
		}
		if r < len(pq.heap) && pq.heap[r] < pq.heap[best] {
			best = r
		}
		if best == idx {
			break
		}
		pq.heap[idx], pq.heap[best] = pq.heap[best], pq.heap[idx]
		idx = best
	}
	return top, nil
}
```

</details>


### 2. Streaming Top-K Largest Elements With a Size-K Min-Heap

#### 💻 Streaming Top-K Largest via a Size-K Min-Heap

<details open>
<summary><b>Python</b></summary>

```python
import heapq


def top_k_largest(nums: list[int], k: int) -> list[int]:
    min_heap: list[int] = []
    for x in nums:
        if len(min_heap) < k:
            heapq.heappush(min_heap, x)
        elif x > min_heap[0]:
            heapq.heapreplace(min_heap, x)
    return sorted(min_heap, reverse=True)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// O(n log k) 时间 + O(k) 空间维护数据流 Top-K 最大值
function topKLargest(nums, k) {
  const heap = []; // 容量不超过 k 的小根堆

  const siftUp = (i) => {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[i] < heap[p]) {
        [heap[i], heap[p]] = [heap[p], heap[i]];
        i = p;
      } else break;
    }
  };

  const siftDown = (i) => {
    const n = heap.length;
    while (true) {
      let minIdx = i;
      const l = i * 2 + 1;
      const r = i * 2 + 2;
      if (l < n && heap[l] < heap[minIdx]) minIdx = l;
      if (r < n && heap[r] < heap[minIdx]) minIdx = r;
      if (minIdx === i) break;
      [heap[i], heap[minIdx]] = [heap[minIdx], heap[i]];
      i = minIdx;
    }
  };

  for (const x of nums) {
    if (heap.length < k) {
      heap.push(x);
      siftUp(heap.length - 1);
    } else if (x > heap[0]) {
      // 比当前第 K 大的守门员更强，直接替换堆顶并下沉
      heap[0] = x;
      siftDown(0);
    }
  }
  return heap.sort((a, b) => b - a);
}

// 运行演示与自测
const stream = [70, 92, 85, 60, 98, 95, 42, 88];
const top3 = topKLargest(stream, 3);
console.log("数据流 Top 3 最大值:", top3, "第 3 大门槛:", top3[2]);
console.log(top3.join(",") === "98,95,92" ? "✅ 容量为 K 小根堆 Top-K 测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function topKLargest(nums: number[], k: number): number[] {
  const heap: number[] = [];

  const siftUp = (i: number): void => {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[i] < heap[p]) {
        [heap[i], heap[p]] = [heap[p], heap[i]];
        i = p;
      } else break;
    }
  };

  const siftDown = (i: number): void => {
    const n = heap.length;
    while (true) {
      let minIdx = i;
      const l = i * 2 + 1;
      const r = i * 2 + 2;
      if (l < n && heap[l] < heap[minIdx]) minIdx = l;
      if (r < n && heap[r] < heap[minIdx]) minIdx = r;
      if (minIdx === i) break;
      [heap[i], heap[minIdx]] = [heap[minIdx], heap[i]];
      i = minIdx;
    }
  };

  for (const x of nums) {
    if (heap.length < k) {
      heap.push(x);
      siftUp(heap.length - 1);
    } else if (x > heap[0]) {
      heap[0] = x;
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
import java.util.PriorityQueue;

public class TopKLargest {
    public static int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>(k);
        for (int x : nums) {
            if (minHeap.size() < k) {
                minHeap.offer(x);
            } else if (x > minHeap.peek()) {
                minHeap.poll();
                minHeap.offer(x);
            }
        }
        return minHeap.peek();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <functional>
#include <queue>
#include <vector>

int findKthLargest(const std::vector<int>& nums, int k) {
    std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;
    for (int x : nums) {
        if (static_cast<int>(minHeap.size()) < k) {
            minHeap.push(x);
        } else if (x > minHeap.top()) {
            minHeap.pop();
            minHeap.push(x);
        }
    }
    return minHeap.top();
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "container/heap"

type IntMinHeap []int

func (h IntMinHeap) Len() int           { return len(h) }
func (h IntMinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntMinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMinHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *IntMinHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

func FindKthLargest(nums []int, k int) int {
	h := &IntMinHeap{}
	for _, x := range nums {
		if h.Len() < k {
			heap.Push(h, x)
		} else if x > (*h)[0] {
			(*h)[0] = x
			heap.Fix(h, 0)
		}
	}
	return (*h)[0]
}
```

</details>


## What to Learn Next

1. Dive deeper into bottom-up $O(n)$ `heapify` in [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Apply your heap directly to [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Huffman Coding](https://algo.codefather.cn/en/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Solve [Kth Largest Element in an Array](https://algo.codefather.cn/en/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Top K Frequent Elements](https://algo.codefather.cn/en/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and the dual-heap classic [Find Median from Data Stream](https://algo.codefather.cn/en/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (Medium)
- [#347 Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) (Medium)
- [#23 Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) (Hard)
- [#295 Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) (Hard)

## Frequently Asked Questions

**Q: Are a Priority Queue and a Binary Heap the exact same thing?**

No—Priority Queue is the abstract interface (insert + extract highest priority), while Binary Heap is its most common concrete backing implementation (other options include d-ary heaps, Fibonacci heaps, or pairing heaps).

**Q: Why do we use a Min-Heap to find the K largest elements and a Max-Heap for the K smallest?**

To keep only K candidates, you must evict the weakest candidate quickly. Among the top K largest items, the weakest is the smallest—which sits right at the root of a Min-Heap in O(1).

**Q: Why does building a heap from an unsorted array (heapify) take O(n) instead of O(n log n)?**

Bottom-up heapify skips all n/2 leaves and runs siftDown from the last internal node upward. Most nodes sit near the bottom and move only 1–2 steps, summing to strictly O(n) work overall.

**Q: Does a standard Priority Queue support O(log n) update or deletion of an arbitrary element?**

Standard heaps cannot locate interior elements in O(log n). In practice, either push an updated duplicate and skip stale entries lazily on pop (common in Dijkstra), or build an Indexed Heap pairing the array with a value-to-index map.

**Q: Are built-in priority queues Min-Heaps or Max-Heaps by default in Java, Python, C++, and Go?**

Java PriorityQueue and Python heapq default to Min-Heaps; C++ std::priority_queue defaults to a Max-Heap (pass std::greater<> for a Min-Heap); Go's container/heap lets your Less(i, j) method choose either.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

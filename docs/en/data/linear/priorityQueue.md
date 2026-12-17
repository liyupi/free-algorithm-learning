# Priority Queue (优先队列)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Priority Queue — Always dequeues the highest-priority element in O(log n), typically backed by a Binary Heap. Typical complexities: Access O(1) peek, Search O(n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

## Why an Emergency Room Refuses First-Come First-Served

A regular queue treats everyone equally by arrival time. An emergency room cannot work that way: a critical patient arriving right now must jump ahead of someone waiting for a mild cold.

A **Priority Queue** models that exact rule, always extracting the highest-priority item regardless of arrival order. Sorting an array on every insert costs $O(n \log n)$, and inserting into a sorted array still shifts elements in $O(n)$.

## Building a Binary Heap Inside a Plain Array

Most priority queues are powered by a **Binary Heap**, a complete binary tree stored compactly inside an ordinary array with zero pointer overhead:
- Left child of `i` sits at `2 * i + 1`
- Right child of `i` sits at `2 * i + 2`
- Parent of `i` sits at `(i - 1) // 2`

A **Min-Heap** enforces one simple rule: every parent is less than or equal to its children, pinning the global minimum at index `0`.

When pushing a new value, append it to the end and repeatedly swap it upward with its parent whenever it is smaller (**Sift Up**). When popping the minimum at index `0`, move the last element to index `0` and repeatedly swap it downward with its smaller child (**Sift Down**).

**Because tree height is only $\log_2 n$, both push and pop run in $O(\log n)$ while peeking the top costs $O(1)$.**

## Tracing Push and Pop on a Min-Heap

Start with min-heap `[3, 5, 8, 9]`:
1. `push(2)`: append at index `4` -> `[3, 5, 8, 9, 2]`. Parent at index `1` (`5`) is larger -> swap to `[3, 2, 8, 9, 5]`. Parent at index `0` (`3`) is larger -> swap to `[2, 3, 8, 9, 5]`.
2. `pop()`: remove `2`, move tail `5` to index `0` -> `[5, 3, 8, 9]`. Smaller child of `5` is `3` at index `1` -> swap to `[3, 5, 8, 9]`. At index `1`, child `9` is already larger than `5`, so stop!

## Where It Shines and Pitfalls

Priority queues power Top-K selection, merging `k` sorted lists, Dijkstra's shortest path, and OS task schedulers.

Watch three classic traps: default ordering differs by language (Python `heapq` and Java `PriorityQueue` are min-heaps, while C++ `std::priority_queue` is a max-heap); the internal array is not globally sorted; and deleting an arbitrary middle element is not natively $O(\log n)$ without lazy deletion or an index map.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
import heapq

def top_k_elements(nums: list[int], k: int) -> list[int]:
    min_heap: list[int] = []
    for x in nums:
        heapq.heappush(min_heap, x)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return sorted(min_heap, reverse=True)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MinPriorityQueue {
  constructor() { this.heap = []; }
  size() { return this.heap.length; }
  peek() { return this.heap[0]; }

  push(val) {
    this.heap.push(val);
    let i = this.heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.heap[p] <= this.heap[i]) break;
      [this.heap[p], this.heap[i]] = [this.heap[i], this.heap[p]];
      i = p;
    }
  }

  pop() {
    if (!this.heap.length) return undefined;
    const top = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length) {
      this.heap[0] = last;
      let i = 0, n = this.heap.length;
      while (true) {
        let smallest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.heap[l] < this.heap[smallest]) smallest = l;
        if (r < n && this.heap[r] < this.heap[smallest]) smallest = r;
        if (smallest === i) break;
        [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];
        i = smallest;
      }
    }
    return top;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class MinPriorityQueue {
  private heap: number[] = [];
  get size(): number { return this.heap.length; }
  peek(): number | undefined { return this.heap[0]; }
  push(val: number): void {
    this.heap.push(val);
    let i = this.heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.heap[p] <= this.heap[i]) break;
      [this.heap[p], this.heap[i]] = [this.heap[i], this.heap[p]];
      i = p;
    }
  }
  pop(): number | undefined {
    if (!this.heap.length) return undefined;
    const top = this.heap[0];
    const last = this.heap.pop()!;
    if (this.heap.length) {
      this.heap[0] = last;
      let i = 0;
      const n = this.heap.length;
      while (true) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.heap[l] < this.heap[s]) s = l;
        if (r < n && this.heap[r] < this.heap[s]) s = r;
        if (s === i) break;
        [this.heap[i], this.heap[s]] = [this.heap[s], this.heap[i]];
        i = s;
      }
    }
    return top;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PriorityQueueDemo {
    public static int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int x : nums) {
            minHeap.offer(x);
            if (minHeap.size() > k) minHeap.poll();
        }
        return minHeap.peek();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <queue>
#include <vector>

int findKthLargest(const std::vector<int>& nums, int k) {
    std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;
    for (int x : nums) {
        minHeap.push(x);
        if ((int)minHeap.size() > k) minHeap.pop();
    }
    return minHeap.top();
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package ds

import "container/heap"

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

func TopK(nums []int, k int) []int {
	h := &IntMinHeap{}
	heap.Init(h)
	for _, x := range nums {
		heap.Push(h, x)
		if h.Len() > k {
			heap.Pop(h)
		}
	}
	return *h
}
```

</details>

## Curated LeetCode Practice

- [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (Medium)
- [#23 Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Priority Queue?**

Priority Queue operates in O(log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Priority Queue?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Priority Queue over alternatives?**

Always dequeues the highest-priority element in O(log n), typically backed by a Binary Heap. Inside Linear Data Structures workflows, reach for Priority Queue whenever you see 优先队列, Priority Queue, priorityQueue requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Priority Queue?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Priority Queue actually used in real-world software engineering?**

As a core building block of Linear Data Structures, Priority Queue powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Priority Queue?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Linear Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

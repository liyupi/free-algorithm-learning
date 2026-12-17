# #295 Find Median from Data Stream (数据流的中位数)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/find-median-from-data-stream/](https://leetcode.com/problems/find-median-from-data-stream/)

Find Median from Data Stream maintains two opposite heaps—a max-heap for the smaller half and a min-heap for the larger half—balanced within one element to support O(log n) insertions and O(1) median queries.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | heap | `O(log n) / O(1)` | `O(n)` |

## Original Summary

Design an online data structure that continuously ingests integers from a stream and returns the median of all numbers received so far at any time.

Maintaining a sorted array on every incoming number shifts O(n) elements per insertion, while re-sorting on every median query costs O(n log n). Neither scales when tens of thousands of stream updates arrive interleaved with queries.

Computing a median does not require full sorted order—we only need instant access to the middle one or two elements. Splitting all seen numbers into a smaller half and a larger half gives us exactly that: the maximum of the smaller half and the minimum of the larger half sit right next to the median.

Two facing heaps implement this cleanly. A max-heap called lower stores the smaller half so its top is the largest value on the left, while a min-heap called upper stores the larger half so its top is the smallest value on the right. We maintain two strict invariants: every number in lower is at most every number in upper, and lower's size equals either upper's size or upper's size plus one.

Instead of writing tangled if/else comparisons, a clean two-step transfer preserves both invariants effortlessly on every addNum(num): first push num into lower, then pop lower's maximum and push it into upper—filtering the boundary so cross-heap ordering always holds. Next, if upper now holds more elements than lower, pop upper's minimum and push it back into lower. Querying findMedian() is pure O(1): return lower.peek() when lower has one extra element, or the average of lower.peek() and upper.peek() when both sizes match.

## Fresh Dry-Run Example

Let us trace streaming the values 5, 2, 9, and 4 one by one.

After addNum(5), pushing 5 to lower and transferring its max to upper gives lower = [], upper = [5]. Because upper is larger, we move 5 back to lower -> lower = [5], upper = []. findMedian() returns lower's top: 5.

After addNum(2), pushing 2 to lower ([5, 2]) and moving its max 5 to upper gives lower = [2], upper = [5]. Both heaps have size 1, so findMedian() returns (2 + 5) / 2 = 3.5.

After addNum(9), pushing 9 to lower ([9, 2]) and moving its max 9 to upper ([5, 9]) makes upper larger, so we move upper's min 5 back to lower -> lower = [5, 2] (top 5), upper = [9] (top 9). findMedian() returns 5.

After addNum(4), pushing 4 to lower ([5, 4, 2]) and moving its max 5 to upper ([5, 9]) leaves both heaps at size 2 -> lower top is 4, upper top is 5. findMedian() returns (4 + 5) / 2 = 4.5, matching sorted [2, 4, 5, 9].

**Complexity**: `O(log n) / O(1)` / `O(n)` — Each addNum performs at most three heap push/pop operations in O(log n) time, while findMedian reads heap tops in O(1) time. Together the two heaps store all n stream elements, requiring O(n) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
import heapq


class MedianFinder:
    def __init__(self) -> None:
        self.lower: list[int] = []  # max-heap stored as negated values
        self.upper: list[int] = []  # min-heap

    def add_num(self, num: int) -> None:
        heapq.heappush(self.lower, -num)
        heapq.heappush(self.upper, -heapq.heappop(self.lower))
        if len(self.upper) > len(self.lower):
            heapq.heappush(self.lower, -heapq.heappop(self.upper))

    def find_median(self) -> float:
        if len(self.lower) > len(self.upper):
            return float(-self.lower[0])
        return (-self.lower[0] + self.upper[0]) / 2.0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BinaryHeap {
  constructor(compare) {
    this.data = [];
    this.compare = compare;
  }

  size() {
    return this.data.length;
  }

  peek() {
    return this.data[0];
  }

  push(val) {
    this.data.push(val);
    this.siftUp(this.data.length - 1);
  }

  pop() {
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      this.siftDown(0);
    }
    return top;
  }

  siftUp(idx) {
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (!this.compare(this.data[idx], this.data[parent])) break;
      [this.data[idx], this.data[parent]] = [this.data[parent], this.data[idx]];
      idx = parent;
    }
  }

  siftDown(idx) {
    const n = this.data.length;
    while (true) {
      let best = idx;
      const left = 2 * idx + 1;
      const right = 2 * idx + 2;
      if (left < n && this.compare(this.data[left], this.data[best])) best = left;
      if (right < n && this.compare(this.data[right], this.data[best])) best = right;
      if (best === idx) break;
      [this.data[idx], this.data[best]] = [this.data[best], this.data[idx]];
      idx = best;
    }
  }
}

class MedianFinder {
  constructor() {
    this.lower = new BinaryHeap((a, b) => a > b); // max-heap
    this.upper = new BinaryHeap((a, b) => a < b); // min-heap
  }

  addNum(num) {
    this.lower.push(num);
    this.upper.push(this.lower.pop());
    if (this.upper.size() > this.lower.size()) {
      this.lower.push(this.upper.pop());
    }
  }

  findMedian() {
    if (this.lower.size() > this.upper.size()) {
      return this.lower.peek();
    }
    return (this.lower.peek() + this.upper.peek()) / 2;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class BinaryHeap {
  private data: number[] = [];
  constructor(private compare: (a: number, b: number) => boolean) {}

  size(): number {
    return this.data.length;
  }

  peek(): number {
    return this.data[0];
  }

  push(val: number): void {
    this.data.push(val);
    this.siftUp(this.data.length - 1);
  }

  pop(): number {
    const top = this.data[0];
    const last = this.data.pop()!;
    if (this.data.length > 0) {
      this.data[0] = last;
      this.siftDown(0);
    }
    return top;
  }

  private siftUp(idx: number): void {
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (!this.compare(this.data[idx], this.data[parent])) break;
      [this.data[idx], this.data[parent]] = [this.data[parent], this.data[idx]];
      idx = parent;
    }
  }

  private siftDown(idx: number): void {
    const n = this.data.length;
    while (true) {
      let best = idx;
      const left = 2 * idx + 1;
      const right = 2 * idx + 2;
      if (left < n && this.compare(this.data[left], this.data[best])) best = left;
      if (right < n && this.compare(this.data[right], this.data[best])) best = right;
      if (best === idx) break;
      [this.data[idx], this.data[best]] = [this.data[best], this.data[idx]];
      idx = best;
    }
  }
}

class MedianFinder {
  private lower = new BinaryHeap((a, b) => a > b);
  private upper = new BinaryHeap((a, b) => a < b);

  addNum(num: number): void {
    this.lower.push(num);
    this.upper.push(this.lower.pop());
    if (this.upper.size() > this.lower.size()) {
      this.lower.push(this.upper.pop());
    }
  }

  findMedian(): number {
    if (this.lower.size() > this.upper.size()) {
      return this.lower.peek();
    }
    return (this.lower.peek() + this.upper.peek()) / 2;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class MedianFinder {
    private final PriorityQueue<Integer> lower = new PriorityQueue<>(Collections.reverseOrder());
    private final PriorityQueue<Integer> upper = new PriorityQueue<>();

    public MedianFinder() {}

    public void addNum(int num) {
        lower.offer(num);
        upper.offer(lower.poll());
        if (upper.size() > lower.size()) {
            lower.offer(upper.poll());
        }
    }

    public double findMedian() {
        if (lower.size() > upper.size()) {
            return lower.peek();
        }
        return (lower.peek() + upper.peek()) / 2.0;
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
using namespace std;

class MedianFinder {
private:
    priority_queue<int> lower; // max-heap
    priority_queue<int, vector<int>, greater<int>> upper; // min-heap

public:
    MedianFinder() {}

    void addNum(int num) {
        lower.push(num);
        upper.push(lower.top());
        lower.pop();
        if (upper.size() > lower.size()) {
            lower.push(upper.top());
            upper.pop();
        }
    }

    double findMedian() {
        if (lower.size() > upper.size()) {
            return static_cast<double>(lower.top());
        }
        return (lower.top() + upper.top()) / 2.0;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "container/heap"

type maxHeap []int

func (h maxHeap) Len() int           { return len(h) }
func (h maxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h maxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *maxHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *maxHeap) Pop() any {
	old := *h
	n := len(old)
	val := old[n-1]
	*h = old[:n-1]
	return val
}

type minHeap []int

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *minHeap) Pop() any {
	old := *h
	n := len(old)
	val := old[n-1]
	*h = old[:n-1]
	return val
}

type MedianFinder struct {
	lower maxHeap
	upper minHeap
}

func Constructor() MedianFinder {
	return MedianFinder{}
}

func (mf *MedianFinder) AddNum(num int) {
	heap.Push(&mf.lower, num)
	heap.Push(&mf.upper, heap.Pop(&mf.lower).(int))
	if mf.upper.Len() > mf.lower.Len() {
		heap.Push(&mf.lower, heap.Pop(&mf.upper).(int))
	}
}

func (mf *MedianFinder) FindMedian() float64 {
	if mf.lower.Len() > mf.upper.Len() {
		return float64(mf.lower[0])
	}
	return float64(mf.lower[0]+mf.upper[0]) / 2.0
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Follow-up: How would you optimize if every stream integer is guaranteed to lie in [0, 100]?**

With a tiny bounded range [0, 100], replace both heaps with a 101-element frequency array and a total counter. addNum becomes O(1), and findMedian scans at most 101 buckets to locate the middle rank(s)—constant O(1) time and O(1) space.

**Q: Can two heaps still work if we also need to delete arbitrary older elements (Sliding Window Median)?**

Standard binary heaps cannot delete arbitrary interior nodes in O(log n), yet pairing two heaps with lazy deletion—tracking pending removals in a hash map and pruning them whenever they reach a heap top—extends this exact architecture to Sliding Window Median in O(log n) per step.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

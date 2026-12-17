# #295 数据流的中位数 (Find Median from Data Stream)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/find-median-from-data-stream/](https://leetcode.cn/problems/find-median-from-data-stream/)

数据流的中位数采用对顶双堆结构：大顶堆 lower 保存较小的一半元素，小顶堆 upper 保存较大的一半元素，始终维持两堆尺寸相差不超过 1，从而实现 O(log n) 插入与 O(1) 中位数查询。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | heap | `O(log n) / O(1)` | `O(n)` |

## 题目核心要求

请你设计一个在线统计器，能够源源不断地接收实时流入的整数，并在任意时刻立刻返回截至目前所接收全部数字的中位数。

面对实时不断涌入的数字，如果我们每收到一个新数字就把它插进有序数组里，单次插入挪动元素就需要 O(n) 时间；如果先随意追加再在查询中位数时临时排序，单次查询又会退化到 O(n log n)。一旦数据流规模扩大到数万次交互，这两种思路都会彻底卡顿。

想让插入和查询同时飞快，我们要再次回到中位数的本质：求中位数根本不需要知道整个数据流完整的排序结果，我们只关心「排在最中间的那一两个数字」是谁！如果能把已到达的所有数字稳稳劈成较小的一半和较大的一半，并且能够瞬间拿到较小半区的最大值与较大半区的最小值，中位数就能在 O(1) 时间内直接算出来。

「对顶双堆」就是专门为此而生的绝妙结构。我们准备一座大顶堆 lower，专门装较小那一半的数字，它的堆顶恰好是左半区的最大值；再准备一座小顶堆 upper，专门装较大那一半的数字，它的堆顶恰好是右半区的最小值。与此同时，我们强制维护两条铁律：第一，lower 里所有数字都不大于 upper 里所有数字；第二，lower 的元素数量要么恰好等于 upper，要么比 upper 多 1 个。

很多同学写双堆时容易陷入繁琐的 if/else 分支判断，其实有一个极其简洁、永远不会破坏有序性的「过桥平衡法」：每当新数字 num 到来时，我们无条件先把 num 塞进大顶堆 lower，紧接着立刻把 lower 的堆顶最大值弹出并送到小顶堆 upper 里去。这一步像筛子一样，保证了送去 upper 的一定比留在 lower 里的所有数都大！随后检查两座堆的数量：如果 upper 的数量反超了 lower，就把 upper 的堆顶最小值弹出送回 lower。短短四行代码，同时锁死了数值有序性和数量平衡性！查询中位数时，如果 lower 比 upper 多一个元素，直接返回 lower 堆顶；否则返回两座堆顶的平均值。

## 手算推演示例

我们按顺序往数据流里送入 5、2、9、4 四个数字，并在每次插入后观察双堆状态与中位数。

首先调用 addNum(5)：把 5 放入大顶堆 lower（[5]），随即弹出最大值 5 移入小顶堆 upper（[5]）。此时 upper 比 lower 多 1 个元素，于是把 upper 堆顶 5 移回 lower，结果 lower = [5]、upper = []。此时调用 findMedian()，因为 lower 多 1 个元素，直接返回堆顶 5。

接着调用 addNum(2)：把 2 放入 lower（堆内 [5, 2]），弹出最大值 5 移入 upper（[5]）。此时两堆各含 1 个元素，数量已经平衡，结果 lower = [2]、upper = [5]。此时 findMedian() 返回 (2 + 5) / 2 = 3.5。

接着调用 addNum(9)：把 9 放入 lower（[9, 2]），弹出最大值 9 移入 upper（[5, 9]）。因为 upper 数量 2 大于 lower 数量 1，我们把 upper 堆顶最小值 5 移回 lower，结果 lower = [5, 2]（堆顶 5）、upper = [9]（堆顶 9）。此时 findMedian() 返回 lower 堆顶 5。

最后调用 addNum(4)：把 4 放入 lower（[5, 4, 2]），弹出最大值 5 移入 upper（[5, 9]）。两堆数量各为 2，平衡成立，结果 lower 堆顶为 4、upper 堆顶为 5。调用 findMedian() 返回 (4 + 5) / 2 = 4.5，与完整排序序列 [2, 4, 5, 9] 的中位数分毫不差。

**复杂度分析**: `O(log n) / O(1)` / `O(n)` — 每次调用 addNum 最多执行三次二叉堆的入堆或出堆操作，耗时严格为 O(log n)；每次调用 findMedian 只读取两个堆顶，耗时严格为 O(1)。两个堆合计保存已流入的全部 n 个元素，空间复杂度为 O(n)。

## 六大语言参考实现（已编译验证）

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

## 面试追问与常见疑惑 (FAQ)

**Q: 如果面试官追问：所有输入整数都落在 0 到 100 之间，如何继续优化？**

当值域极小且固定在 [0, 100] 时，我们完全不需要二叉堆，只需开一个长度为 101 的计数数组和总计数器 totalCount。每次 addNum 直接给对应槽位加一做到严格 O(1)，查询中位数时遍历这 101 个桶累加频次，走到第 totalCount / 2 个数即得答案，同样是常数级 O(101) = O(1) 时间与 O(1) 空间。

**Q: 如果题目扩展成「需要支持删除流中指定历史数字（如滑动窗口中位数）」，双堆还能胜任吗？**

普通二叉堆不支持直接按值删除堆中间的任意元素，但我们可以在对顶双堆的基础上叠加「延迟删除（Lazy Deletion）」技术：用一张哈希表记录待删除元素的欠债次数，只要被删除的数字还没浮到堆顶就先按兵不动，等它浮出堆顶时再顺手弹出清理。这样就能继续保持 O(log n) 的单次更新效率。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

# #295 数据流的中位数 (Find Median from Data Stream)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/find-median-from-data-stream/](https://leetcode.cn/problems/find-median-from-data-stream/)

数据流的中位数用对顶双堆把数字劈成两半，大顶堆 lower 管较小那一半，小顶堆 upper 管较大那一半，两堆人数相差不超过 1，轻松实现 O(log n) 插入和 O(1) 查中位数。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | heap | `O(log n) / O(1)` | `O(n)` |

## 题目核心要求

请你设计一个实时统计器，一边源源不断地接收新涌进来的整数，一边能在任意时刻马上报出截至目前所有数字的中位数。

## 直播打分，别每次重排

直播间搞观众打分互动时，鱼皮看着弹幕评分一条条不停往里涌，大屏要求随时显示「截至目前全部打分的中位数」。

如果每来一个新分数就塞进有序数组挪动位置，单次插入要花 $O(n)$；如果先随便存着、查询时再临时排序，单次查询又会掉到 $O(n \log n)$。弹幕一多，系统当场就卡顿了。

其实算中位数压根不需要知道所有数的完整排名，**我们只关心排在最正中间的那 1 个或者 2 个数是谁**。

只要能把已经收到的数字稳稳分成「低分半区」和「高分半区」，还能一秒拿出低分半区的老大和高分半区的老小，中位数 $O(1)$ 就能算出来！

## 对顶双堆，像两座相对的小山

实现这个想法的数据结构叫做**对顶双堆**，听着挺高大上，拆开看其实特别直白。

我们建一座大顶堆 `lower`，专门装较小那一半的数字，堆顶露出来的正好是左半区最大值；再建一座小顶堆 `upper`，专门装较大那一半的数字，堆顶露出来的正好是右半区最小值。

两座堆死守两条规矩，`lower` 里所有数都不大于 `upper` 里所有数，而且 `lower` 的元素个数要么跟 `upper` 相等，要么恰好比 `upper` 多 `1` 个。

## 四行「过桥法」，既稳又省心

新手写双堆特别容易陷进一堆乱七八糟的 `if/else` 分类讨论里。其实有一套超省心的「过桥筛子法」，压根不用分类！

每来一个新数 `num`，不管三七二十一先放进 `lower`，紧接着把 `lower` 的堆顶最大值弹出来送进 `upper`。这一步就像过了一遍筛子，送去 `upper` 的数肯定比留在 `lower` 里的每个数都大。

接着看一眼两堆人数，要是 `upper` 的人数反超了 `lower`，就把 `upper` 堆顶的最小值再弹回来放进 `lower`。

短短四行代码，有序性和数量平衡一起搞定！查询中位数时更痛快，`lower` 多 1 个数就直接返回 `lower` 堆顶，两堆一样多就返回两个堆顶的平均数。

## 手算推演示例

按顺序往数据流里送入 `5`、`2`、`9`、`4` 四个数，每进一个就查一次中位数看看双堆怎么配合。

第 1 步执行 `addNum(5)`。把 `5` 塞进 `lower`，再把 `lower` 最大值 `5` 挪到 `upper`。此时 `upper` 比 `lower` 多 1 个，再把 `5` 挪回 `lower`，得到 `lower = [5]`、`upper = []`，调 `findMedian()` 返回 `5`。

第 2 步执行 `addNum(2)`。把 `2` 放进 `lower`（`[5, 2]`），弹出最大值 `5` 送到 `upper`（`[5]`）。两堆各占 1 个已经平衡，结果 `lower = [2]`、`upper = [5]`，中位数是 `(2 + 5) / 2 = 3.5`。

第 3 步执行 `addNum(9)`。把 `9` 放进 `lower`（`[9, 2]`），弹出最大值 `9` 送到 `upper`（`[5, 9]`）。因为 `upper` 变成 2 个反超了 `lower`，把 `upper` 最小值 `5` 送回 `lower`，得到 `lower` 堆顶 `5`、`upper` 堆顶 `9`，中位数返回 `5`。

第 4 步执行 `addNum(4)`。把 `4` 放进 `lower`（`[5, 4, 2]`），弹出最大值 `5` 送到 `upper`（`[5, 9]`）。两堆各 2 个刚好平衡，`lower` 堆顶 `4`、`upper` 堆顶 `5`，中位数是 `(4 + 5) / 2 = 4.5`，跟排好序的 `[2, 4, 5, 9]` 分毫不差。

**复杂度分析**: `O(log n) / O(1)` / `O(n)` — 每次调用 addNum 最多做 3 次堆的插入或弹出，耗时严格是 O(log n)；调用 findMedian 只瞄一眼两个堆顶，耗时严格是 O(1)。两座堆加起来存着已经流入的全部 n 个数，空间复杂度为 O(n)。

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

**Q: 如果面试官追问，所有输入整数都在 0 到 100 之间，还能怎么优化？**

数值范围锁死在 `[0, 100]` 的话，连二叉堆都省了，直接开一个长度 `101` 的计数数组加一个总数计数器 `totalCount`。每次 `addNum` 直接给对应槽位加 1 做到 `O(1)`，查中位数时从 0 扫到 100 累加频次，数到中间位置就行，时间和空间全是常数 `O(1)`。

**Q: 如果题目加需求，还要支持删除指定历史数字（像滑动窗口中位数），双堆还能顶住吗？**

普通二叉堆没法直接删掉堆肚子里的任意元素，但可以对顶双堆再套一层「延迟删除（Lazy Deletion）」。准备一张哈希表记下哪些数欠着没删，只要它还埋在堆中间就先不动，等哪天浮到堆顶了再顺手弹走，单次更新依然能稳在 `O(log n)`。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

# 优先队列 (Priority Queue)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

优先队列（Priority Queue），不按到达先后，而是每次以 O(log n) 弹出优先级最高（最大/最小）的元素，底层通常由二叉堆实现。它的典型操作复杂度为访问 O(1) peek、查找 O(n)、插入 O(log n)、删除 O(log n)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 急诊室不按先来后到

普通队列讲究公平排队，先来的人先办业务。

可鱼皮去医院急诊科看了一眼，规矩完全不一样。刚被救护车送进来的重症伤员，哪怕来得最晚，也必须立刻越过轻症患者先进抢救室。

在程序世界里，这种「每次只挑优先级最高的元素出队」的结构，就是**优先队列（Priority Queue）**。如果用普通数组硬撑，每次插入都重排需要 $O(n \log n)$；就算一直维持数组有序，新元素插在中间也得搬动一大片数据，插入还是 $O(n)$，数据一多就卡住。

## 数组里搭一棵二叉堆

优先队列的默认底层实现叫做「二叉堆（Binary Heap）」。它压根儿不强求所有元素都排得整整齐齐，只保证最紧急的元素稳坐在最顶上。

以「小顶堆」为例，它只维持一条规矩，就是**任意父节点的值都小于等于它的左右孩子**，最小值因此一定待在堆顶。

更妙的是，因为二叉堆是一棵紧凑的完全二叉树，连节点对象和左右指针都不用建，直接存进普通数组就行。下标 `i` 的左孩子就在 `2 * i + 1`，右孩子在 `2 * i + 2`，父节点在 `(i - 1) // 2`。

新元素入队时先放到数组末尾，再一路跟父节点比较往上爬，叫做「上浮（Sift Up）」。

取出堆顶最小值后，把末尾元素挪到下标 `0` 顶替，再一路跟两个孩子里更小的那个交换往下沉，叫做「下沉（Sift Down）」。

**完全二叉树高度只有 $\log_2 n$，所以插入和弹出最值都是 $O(\log n)$，查看堆顶只要 $O(1)$！**

## 手算一次入队出队

假设当前小顶堆数组是 `[3, 5, 8, 9]`（数字越小病情越急），根是 `3`，左右孩子是 `5` 和 `8`，`5` 的左孩子是 `9`。

先演示入队 `push(2)`。把 `2` 追加到末尾下标 `4`，数组变成 `[3, 5, 8, 9, 2]`。

下标 `4` 的父节点是下标 `1`（值 `5`），因为 `2 < 5`，交换两人得到 `[3, 2, 8, 9, 5]`。继续跟父节点下标 `0`（值 `3`）比较，`2 < 3`，再次交换得到 `[2, 3, 8, 9, 5]`，登顶结束！

再演示出队 `pop()`。拿走堆顶 `2`，把末尾 `5` 挪到下标 `0` 顶岗，数组变成 `[5, 3, 8, 9]`。

下标 `0` 的孩子是 `3` 和 `8`，挑更小的 `3` 交换得到 `[3, 5, 8, 9]`。此时 `5` 在下标 `1`，唯一孩子是 `9`，`5 < 9` 已经合法，下沉停止！

## 高频应用与避坑

求海量数据的前 K 大元素（Top K）、合并 K 个有序链表、Dijkstra 最短路径和操作系统进程调度，幕后全靠优先队列。

实战里有三个常见坑一定要记牢。

第一是不同语言的默认方向不一样。Python 的 `heapq` 和 Java 的 `PriorityQueue` 默认都是小顶堆，而 C++ 的 `std::priority_queue` 默认是大顶堆。在 Python 里想做大顶堆，最常用的小技巧是把数字取相反数存进去，拿出来再取反。

第二是别误以为堆底层数组整体有序。像 `[2, 3, 8, 9, 5]` 是合法的小顶堆，可 `5` 排在 `9` 后面，想拿完整有序序列必须逐个弹出。

第三是标准优先队列不支持 $O(\log n)$ 删除队列中间的指定元素。如果业务确实要删除中间元素，通常配合哈希表做「懒删除」，先标记作废，等它以后浮到堆顶再丢弃。

## 多语言参考实现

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

## 配套 LeetCode 真题

- [#215 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)
- [#23 合并 K 个升序链表](https://leetcode.cn/problems/merge-k-sorted-lists/) (Hard)

## 常见问题 (FAQ)

**Q: 优先队列 的时间和空间复杂度分别是多少？**

优先队列 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 优先队列？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 优先队列？**

不按到达先后，而是每次以 O(log n) 弹出优先级最高（最大/最小）的元素，底层通常由二叉堆实现。在线性结构相关的刷题或工程研发中，当你遇到与 优先队列、Priority Queue、priorityQueue 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，优先队列 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 优先队列 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 优先队列 在真实后端或前端软件工程中有哪些应用？**

作为线性结构中的基础构建模块，优先队列 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 优先队列 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「线性结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

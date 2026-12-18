# 优先队列 (Priority Queue)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

优先队列（Priority Queue）是一种打破「先来后到」规矩的队列，每次出队都会直接弹出当前优先级最高（数值最小或最大）的元素。它底层通常由数组实现的二叉堆支撑，查看最高优先级元素只需 O(1)，入队与出队都稳稳落在 O(log n)。

地图导航的 Dijkstra 最短路算法、操作系统高优先级任务调度、后端延时定时器、实时热搜 Top-K 排行榜以及合并 K 个有序数据流，底层全都离不开优先队列。

零基础同学学优先队列时，最先要建立的核心直觉是「它只保证老大永远站在堆顶，绝不费劲给全体成员排完队」。正是这种克制的局部有序，换来了远超全量排序的动态调度速度。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(log n)` | `O(n)` | `O(log n)` |

![优先队列 Whiteboard Diagram](../../../../assets/whiteboard/priorityQueue-zh.jpg)

## 从医院急诊科分诊台认清优先队列

鱼皮有一次陪发烧的朋友去医院看急诊。普通门诊讲究先挂号先看病，严格遵守 [队列](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的 FIFO 原则。

到了急诊科分诊台，规矩瞬间变了。哪怕你一小时前就已经挂好号坐在椅子上，只要门外突然推进来一位心梗危重病人，分诊护士立刻会把他顶到最前面优先抢救。急诊室压根不看谁先到，永远只把**当前最紧急的那一位**最先送进诊室。

计算机里的**优先队列（Priority Queue）**就是这张时刻动态刷新危急程度的急诊分诊清单。每个进入队列的任务都带着一个「优先级权重」，每次调用 `peek()` 都能 $O(1)$ 一眼瞄到最紧急的任务，每次调用 `pop()` 都能 $O(\log n)$ 把它取走并迅速把下一位最紧急的候选人顶上榜首。

如果优先级按「数字越小越紧急」排列，底层就是**小根堆（Min-Heap）**；按「数字越大越紧急」排列，底层就是**大根堆（Max-Heap）**。

## 为什么优先队列底层几乎全选二叉堆

听到「每次弹出最大值或最小值」，很多同学的第一反应是：我拿普通数组存着，每次插完重新排序不行吗，或者每次出队扫一遍找最小值不行吗？

![完全二叉树免指针直接平铺进一维数组的下标算术映射](../../../../assets/whiteboard/priorityQueue-array-mapping-zh.jpg)

我们来算笔账就全明白了。如果用无序数组，入队虽然只要 $O(1)$，可每次出队都得遍历全表找最小值，耗时 $O(n)$；如果用有序数组，每次出队虽然 $O(1)$，可新元素入队又得挪动半个数组保序，照样耗时 $O(n)$。一旦每秒涌进十万个任务，两种朴素做法都会直接慢到崩溃。

而工程标准库（Java `PriorityQueue`、Python `heapq`、C++ `std::priority_queue`、Go `container/heap`）几乎清一色选用 [二叉堆（Binary Heap）](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 来撑起优先队列，秘诀就在于**局部有序 + 数组直达**。

二叉堆在逻辑上是一棵从上到下、从左到右填满的完全二叉树，只要求一条极其轻松的规矩：**任意父节点都比它的左右孩子优先级更高**（小根堆里父节点 $\le$ 子节点）。它压根不在乎左兄弟大还是右兄弟大，所以维护成本极低！

更妙的是，这棵完全二叉树完全不需要用指针节点去建树，直接按层序平铺进一块紧凑的一维数组里就能靠算术公式一步直达亲戚坐标（从 0 开始编号）：

$$\text{parent}(i) = \left\lfloor \frac{i - 1}{2} \right\rfloor, \quad \text{left}(i) = 2i + 1, \quad \text{right}(i) = 2i + 2$$

## 上浮 Sift-Up 与下沉 Sift-Down 原理

把完全二叉树装进数组后，优先队列最精彩的两个维护动作就是入队时的**上浮（Sift-Up）**和出队时的**下沉（Sift-Down）**，看下面这张手绘图一秒就能彻底懂透。

![小根堆插入上浮 Sift-Up 与弹出下沉 Sift-Down 过程](../../../../assets/whiteboard/binary-heap-sift-zh.jpg)

当新元素 `5` 调用 `push(5)` 入队时，我们先把 `5` 顺手追加到数组末尾（完全二叉树最右下角的空位），接着让它不断和父节点比大小：`5 < 15` 交换上去，`5 < 10` 再交换上去，一路冒泡浮到它该待的位置。因为树的高度最多只有 $\log_2 n$ 层，上浮最多只需走 $O(\log n)$ 步！

当调用 `pop()` 弹出堆顶最小值 `10` 时，千万别把数组后面所有元素往前搬移。正确操作极其聪明：先把数组末尾那个元素 `30` 拎出来直接顶替到下标 `0` 的堆顶空位上，同时把数组长度减一；接着让 `30` 不断和左右孩子里**更小（优先级更高）的那一个**比较并交换，一路往下沉，直到比两个孩子都小或沉到底层为止，同样严格封顶在 $O(\log n)$！

| 常见操作 | 底层二叉堆动作 | 时间复杂度 |
| --- | --- | --- |
| 查看队首极值 `peek()` | 直接返回数组下标 `0` | $O(1)$ |
| 入队 `push(x)` | 追加到数组尾部并执行 `siftUp` 上浮 | $O(\log n)$ |
| 弹出极值 `pop()` | 末尾补顶后执行 `siftDown` 下沉 | $O(\log n)$ |
| 批量原地建堆 `heapify` | 从末尾首个非叶节点倒序下沉 | $O(n)$ |
| 查找任意非堆顶元素 | 堆不保证整体有序，需线性扫描 | $O(n)$ |

## 真实项目里优先队列都在扛哪些硬核场景

优先队列绝对是算法面试和后端基建里的超级常青树，下面四个经典落地场景几乎每个程序员都会遇到。

第一个是**海量数据流实时 Top-K 排行榜**。比如面试鸭想从一百万道题的刷题记录里实时维护热度最高的 Top 100 题目，或者大厂日志系统想统计延迟最高的 Top 10 接口。如果把一百万条全量排序需要 $O(n \log n)$ 且内存吃紧，而维护一个容量固定为 $K$ 的**小根堆**就能优雅破局！

![用容量为 K 的小根堆在一遍扫描中维护海量数据流 Top-K](../../../../assets/whiteboard/binary-heap-topk-zh.jpg)

你看图就能瞬间明白为什么「求前 K 大反而要用小根堆」：这个小根堆的堆顶正好站着目前前 $K$ 名里的「守门员（第 $K$ 名）」。每来一条新数据，只要它连守门员都打不过，直接 $O(1)$ 淘汰扔掉；一旦它比守门员大，就踢掉堆顶让新数据入堆下沉，全程只花 $O(K)$ 极小内存和 $O(n \log K)$ 时间！

第二个是**地图导航与网络路由的 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。高德或百度地图帮你算从家到公司的最快路线时，优先队列每一步都能在 $O(\log V)$ 内精准拎出「当前离起点最近的未锁定路口」进行松弛扩展，让上百万个路口的导航规划在几十毫秒内完成。

第三个是**后端延时任务与定时调度器**。像 Java 的 `ScheduledThreadPoolExecutor`、Go 的运行时 Timer 以及电商「订单 15 分钟未支付自动取消」的轻量级调度器，都会把所有待触发任务按「到期时间戳」塞进一个小根堆。调度线程只需 $O(1)$ 瞄一眼堆顶最早到期的任务，还没到点就安心休眠，到点立刻弹出执行，绝不傻傻每秒全表轮询。

第四个是**多路归并（Merge K Sorted Lists）与无损压缩**。像分布式日志系统合并几十台机器各自有序的日志流、数据库外部归并排序（对应 LeetCode 23），以及 ZIP/JPEG 背后的 [哈夫曼编码](https://algo.codefather.cn/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，全靠优先队列在每一步快速挑出当前最小头元素。

## 优先队列和平衡搜索树、堆排序怎么区分

学到这，很多人会把优先队列和平衡二叉搜索树（如 Java `TreeMap`、C++ `std::set`）拿来对比。两者都能在 $O(\log n)$ 内维护极值，但分工非常清楚：如果你只需要随时取走最大或最小值（无需查前驱后继、无需按区间范围遍历），优先队列凭借紧凑数组布局、极小内存占用和极简代码完胜红黑树；一旦业务还要求查「大于等于 `x` 的最小值」或者有序范围输出，就得换红黑树或跳表，详见 [堆 vs 二叉搜索树深度对比](https://algo.codefather.cn/compare/heap-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

另外如果你想了解为什么堆排序在内存数组排序上实测打不过快速排序，还可以顺手看看 [快速排序 vs 堆排序深度对比](https://algo.codefather.cn/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现通用优先队列与流式 Top-K 筛选器

JavaScript 标准库直到今天依然没有内置优先队列，面试遇到 Dijkstra、合并 K 链表或 Top-K 题时，能够 3 分钟干净利落手写一个带自定义比较器的堆队列，会让你在面试官眼里瞬间脱颖而出！

### 1、手写支持自定义比较器的优先队列（MyPriorityQueue）

下面这份 `MyPriorityQueue` 默认是小根堆 `(a, b) => a - b`，只要传入 `(a, b) => b - a` 立刻变身大根堆，传入对象字段比较函数还能直接排任意业务任务，六种主流语言完整对照。

#### 💻 手写通用优先队列（支持自定义比较器的二叉堆）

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


### 2、用容量为 K 的小根堆求解 Top-K 热门榜单

复用上面的小根堆思维，亲手写出 LeetCode 215 和大厂实时榜单通用的流式 Top-K 筛选器，点击「运行代码」亲自验证一遍！

#### 💻 容量为 K 的小根堆求实时 Top-K 最大值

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


## 下一步学习路线

把优先队列拿下之后，你就正式完成了整个「线性数据结构」大板块的全部闯关，而且一只脚已经迈进了树形结构的大门！

第一步可以趁热直奔 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 深入理解原地 $O(n)$ 建堆的数学证明与堆排序细节。

第二步直接拿优先队列去征服它最经典的两大算法舞台：[Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [哈夫曼编码](https://algo.codefather.cn/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第三步动手刷三道下方关联的超高频面试真题：[数组中的第 K 个最大元素](https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[前 K 个高频元素](https://algo.codefather.cn/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，以及双堆联动的压轴好题 [数据流的中位数](https://algo.codefather.cn/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 配套 LeetCode 真题

- [#215 数组中的第K个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)
- [#347 前 K 个高频元素](https://leetcode.cn/problems/top-k-frequent-elements/) (Medium)
- [#23 合并 K 个升序链表](https://leetcode.cn/problems/merge-k-sorted-lists/) (Hard)
- [#295 数据流的中位数](https://leetcode.cn/problems/find-median-from-data-stream/) (Hard)

## 常见问题 (FAQ)

**Q: 「优先队列」和「二叉堆」到底是不是同一个概念？**

不是完全等同。优先队列是面向调用者的「抽象数据类型（接口规范）」，它只规定支持插入元素和按最高优先级弹出元素；而二叉堆是实现优先队列最常用、综合效率最高的「具体底层数据结构」。理论上优先队列也能用斐波那契堆、配对堆、左偏树甚至有序数组来实现。

**Q: 为什么求海量数据的「前 K 大」要用小根堆，求「前 K 小」反倒要用大根堆？**

因为容量限制为 K 的堆需要快速淘汰「最不合格的那一位」。找前 K 大时，留在堆里的都是目前排名前 K 的强者，强者里最弱的那位（最小值）正好站在小根堆堆顶当守门员，新元素比守门员大就立刻替换掉守门员；找前 K 小时同理，需要大根堆堆顶守住当前前 K 小里的最大值。

**Q: 为什么把一个现成的无序数组批量建成二叉堆只需要 O(n)，并不需要 O(n log n)？**

逐个元素调用 push 上浮建堆确实是 O(n log n)，但自底向上批量 heapify 是从末尾第一个非叶节点开始倒序执行下沉。二叉树里超过一半的节点都是叶子根本不用下沉（0 步），倒数第二层节点最多下沉 1 步，越往树顶需要下沉步数越多的节点数量呈指数级锐减，级数求和收敛到严格小于 2n，也就是 O(n)。

**Q: 优先队列支持 O(log n) 修改或删除堆中间任意一个元素吗？**

标准库自带的优先队列通常不支持 O(log n) 按值定位中间元素（比如 Java PriorityQueue.remove(obj) 查找本身就要 O(n)）。在 Dijkstra 或高频调度器里有两种常见解法：一种是「懒删除法」，直接把带新优先级的副本重新 push 进堆，弹出时跳过已过期的旧记录；另一种是手写「索引堆（Indexed Heap）」，额外配一张哈希表记录每个键在堆数组里的实时下标，就能支持真正的 O(log n) 原地更新与删除。

**Q: Java、Python、C++ 和 Go 四大语言的优先队列默认分别是大根堆还是小根堆？**

面试跨语言切换时一定要记清默认方向。Java 的 PriorityQueue 和 Python 的 heapq 默认都是小根堆；C++ 的 std::priority_queue 默认是大根堆（改成小根堆需传 std::greater<>）；Go 语言没有泛型开箱堆容器，通过实现 container/heap 接口的 Less(i, j) 方法自由决定小根堆还是大根堆。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

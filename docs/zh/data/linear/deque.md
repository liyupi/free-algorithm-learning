# 双端队列 (Deque)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

双端队列（Deque，全称 Double-Ended Queue）是同时在队头和队尾两个端口都开放 O(1) 插入与删除的超级线性容器。你只要堵住它的一头操作，它就能立刻化身成栈；只让右进左出，它就是标准队列，一把钥匙同时涵盖两种经典结构。

算法面试里的滑动窗口最大值（单调队列）、0-1 权值最短路 BFS，以及大厂底层多线程框架（如 Java ForkJoinPool 和 Go 调度器）里的「工作窃取算法」，全都离不开双端队列。

学双端队列时，最先要抓住的直觉就是「两端全开放且全是 O(1)」。尤其是结合「队尾淘汰弱者、队头淘汰过期者」的单调队列玩法，能把很多看似复杂的区间极值难题压成漂亮的线性时间。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1)` | `O(n)` | `O(1)` |

![双端队列 Whiteboard Diagram](../../../../assets/whiteboard/deque-zh.jpg)

## 从一条两头开口的透明票据盒认清双端队列

鱼皮桌面上摆着一条左右两头都没封口的透明亚克力票据盒，专门用来放每天要处理的工单卡片。

平时收到普通工单，鱼皮习惯顺手从右边口塞进去，处理时从左边口依次抽出来（这就是普通队列）。可偶尔遇上网站宕机这种十万火急的紧急告警，鱼皮可以直接把加急单从左边口直接塞到最前面优先处理；如果刚从右边口塞进去一张重复工单，也能立刻伸手从右边再抽出来作废。

计算机里的**双端队列（Deque，读作 "deck"）**就是这条两头敞开的超级通道。它打破了普通栈只能动一头、普通队列只能右进左出的限制，让**头部插入（`pushFront`）、头部删除（`popFront`）、尾部插入（`pushBack`）、尾部删除（`popBack`）**四项动作统统达到 $O(1)$。

也正因如此，双端队列在各大编程语言标准库里几乎成了「全能一哥」。比如 Java 的 `ArrayDeque` 和 Python 的 `collections.deque`，官方文档全都明确建议你用它们同时替代普通栈和普通队列，一份容器就能通吃两种语义。

## 底层实现的三种主流流派与复杂度

想让左右两端同时做到 $O(1)$ 增删，工程标准库里主要有三种成熟落地方案。

第一种是**环形数组**（Java `ArrayDeque` 的选择）。给一块连续数组配上 `head` 和 `tail` 两个下标，尾部加元素向右绕环 `(tail + 1) % cap`，头部加元素向左绕环 `(head - 1 + cap) % cap`，满容时自动两倍扩容。它内存紧凑且 CPU 缓存命中极高，实测速度往往称霸全场。

第二种是**双向链表**（Java `LinkedList` 的选择）。头尾双哨兵天然支持两端 $O(1)$ 挂接与摘除，优点是单次插入绝不触发整块扩容抖动，缺点是节点分散且多占指针内存。

第三种是 C++ `std::deque` 和 Python `collections.deque` 采用的折中绝活，叫做**分块数组（固定长度内存块链表）**。它把元素装进一块块定长小数组（比如每块装 64 个元素），再用一个小巧的指针数组或双向链表把这些块串起来，既保住了块内极高的 CPU 缓存局部性，又做到两端无限扩容而不用把旧数据全量搬家。

| 常见操作 | 底层动作（环形数组 / 分块数组 / 双链表） | 时间复杂度 |
| --- | --- | --- |
| 队头入队 `pushFront(x)` | `head` 左移一格写入新元素 | 均摊 $O(1)$ |
| 队尾入队 `pushBack(x)` | `tail` 右移一格写入新元素 | 均摊 $O(1)$ |
| 队头出队 `popFront()` | 取出 `head` 元素并右移 `head` | $O(1)$ |
| 队尾出队 `popBack()` | 左移 `tail` 并取出原末尾元素 | $O(1)$ |
| 查看队头或队尾 | 直接读取 `head` 或 `tail` 槽位 | $O(1)$ |
| 中间查找或按值搜索 | 只能从一端顺序扫描 | $O(n)$ |

## 真实项目里双端队列都在玩什么高级活

双端队列最令人拍案叫绝的工业落地，莫过于并发计算领域大名鼎鼎的**工作窃取调度器（Work-Stealing Scheduler）**。

![多线程工作窃取调度器利用双端队列两端分离本地消费与跨核窃取](../../../../assets/whiteboard/deque-work-stealing-zh.jpg)

无论是 Java 并发包的 `ForkJoinPool`、Rust 异步运行时 `Tokio`，还是 Go 语言的 GMP 协程调度器，为了榨干多核 CPU 的每一分算力，都会给每个工作线程分配一条专属的双端队列。

线程自己拆分出来的细粒度子任务，一律从队列的**本地底端**按 LIFO 顺序压入和弹出（刚拆出来的任务热乎乎留在当前核的 L1 缓存里，命中率最高）；一旦隔壁某个 CPU 核心干完自己的活闲了下来，它就会悄悄跑到忙得不可开交的线程队列**另一端（顶端）**按 FIFO 顺序「偷走」最老的大块任务来帮忙分担。

**自己从一端拿、别人从另一端偷，双端队列用最优雅的方式同时兼顾了本地缓存热度和跨线程极低锁竞争。**

在日常软件开发里，带容量上限的撤销历史记录也是双端队列的拿手好戏。假设编辑器最多保留最近 50 步撤销记录，用户每操作一步就从队尾压入一条记录，撤销时从队尾弹出；一旦总条数超过 50 步，立刻顺手从队头 $O(1)$ 扔掉最古老的第 1 条记录，换普通栈可办不到这么轻巧。

到了图论算法工程里，如果一张图的边权只包含 `0` 和 `1`（比如网络路由里的同机房零延迟转发与跨机房 1 跳转发），根本不需要上 $O(E \log V)$ 的堆优化 Dijkstra，直接用双端队列就能跑出 $O(V + E)$ 的 **0-1 BFS**。遇到权值为 `0` 的免费边把邻居直接塞到队头立刻处理，遇到权值为 `1` 的边塞到队尾排队，代码简短又飞快。

## 双端队列与单调队列的黄金搭档

面试里考双端队列，十道题里有八道都在考它最著名的衍生玩法，也就是 [单调队列（Monotonic Queue）](https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，专门用来在 $O(n)$ 时间内秒杀「滑动窗口最大值（LeetCode 239）」。

![单调双端队列队尾清弱、队头清过期实时维护窗口最大值](../../../../assets/whiteboard/deque-monotonic-window-zh.jpg)

![滑动窗口配合双端队列在线性时间维护动态区间](../../../../assets/whiteboard/slidingWindow-zh.jpg)

想象一个宽度为 `k` 的窗口顺着数组 `[1, 3, -1, -3, 5, 3, 6, 7]` 向右滑动，每滑一格都要立刻报出窗口里的最大值。暴力扫描每格都要看 `k` 个数，总耗时 $O(n \cdot k)$。

借助双端队列，我们可以给队列定下两条「优胜劣汰」的铁律。

第一条规则是在**队尾淘汰弱者**。每当新下标 `i` 准备从队尾入队，只要队尾已有元素的数值小于等于 `nums[i]`，就把它们统统从队尾踢出去。为什么敢这么果断？因为新来的 `nums[i]` 既比它们大，又比它们年轻（留在窗口里的时间更久），那些又小又老的元素这辈子再也不可能成为最大值了！

第二条规则是在**队头淘汰过期者**。如果队头保存的下标已经滑出了当前窗口左边界 `i - k + 1`，立刻从队头把它请出去。

两条规矩一叠加，双端队列里剩下的元素从队头到队尾永远严格递减，**队头下标对应的元素时时刻刻就是当前窗口的绝对最大值**！因为每个元素最多进队一次、出队一次，整趟扫描总时间稳稳就是 $O(n)$。想把单调队列和单调栈彻底区分清楚，建议读一读 [单调栈 vs 单调队列深度对比](https://algo.codefather.cn/compare/monotonic-stack-vs-monotonic-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现循环双端队列与滑动窗口最大值

下面我们亲手写两段核心代码，先从零用环形数组打造一个严格 $O(1)$ 的双端队列，再顺势用它拿下 LeetCode 239 困难题！

### 1、用环形数组手写双端队列（MyCircularDeque）

编写环形双端队列时，最容易写错的一行代码是**队头指针向左退一格**的负数取模陷阱。在 JavaScript、Java、C++ 和 Go 里，`-1 % cap` 算出来是负数 `-1`，并非我们需要的 `cap - 1`，所以向左退一格一定要养成统一写法：`(head - 1 + cap) % cap`！

#### 💻 环形数组手写双端队列（MyCircularDeque）

<details open>
<summary><b>Python</b></summary>

```python
class MyCircularDeque:
    def __init__(self, capacity: int = 5):
        self.cap = capacity
        self.data = [None] * capacity
        self.head = 0
        self.tail = 0
        self.size = 0

    def is_empty(self) -> bool:
        return self.size == 0

    def is_full(self) -> bool:
        return self.size == self.cap

    def push_front(self, val) -> bool:
        if self.is_full():
            return False
        self.head = (self.head - 1 + self.cap) % self.cap
        self.data[self.head] = val
        self.size += 1
        return True

    def push_back(self, val) -> bool:
        if self.is_full():
            return False
        self.data[self.tail] = val
        self.tail = (self.tail + 1) % self.cap
        self.size += 1
        return True

    def pop_front(self):
        if self.is_empty():
            raise IndexError("双端队列为空")
        val = self.data[self.head]
        self.head = (self.head + 1) % self.cap
        self.size -= 1
        return val

    def pop_back(self):
        if self.is_empty():
            raise IndexError("双端队列为空")
        self.tail = (self.tail - 1 + self.cap) % self.cap
        val = self.data[self.tail]
        self.size -= 1
        return val
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyCircularDeque {
  constructor(capacity = 5) {
    this.cap = capacity;
    this.data = new Array(capacity);
    this.head = 0; // 指向队头第一个有效元素
    this.tail = 0; // 指向队尾下一个待写入空槽
    this.size = 0;
  }

  isEmpty() { return this.size === 0; }
  isFull() { return this.size === this.cap; }

  // O(1) 队头入队：注意负数取模保护 (head - 1 + cap) % cap
  pushFront(val) {
    if (this.isFull()) return false;
    this.head = (this.head - 1 + this.cap) % this.cap;
    this.data[this.head] = val;
    this.size++;
    return true;
  }

  // O(1) 队尾入队
  pushBack(val) {
    if (this.isFull()) return false;
    this.data[this.tail] = val;
    this.tail = (this.tail + 1) % this.cap;
    this.size++;
    return true;
  }

  // O(1) 队头出队
  popFront() {
    if (this.isEmpty()) throw new Error("双端队列为空");
    const val = this.data[this.head];
    this.head = (this.head + 1) % this.cap;
    this.size--;
    return val;
  }

  // O(1) 队尾出队
  popBack() {
    if (this.isEmpty()) throw new Error("双端队列为空");
    this.tail = (this.tail - 1 + this.cap) % this.cap;
    const val = this.data[this.tail];
    this.size--;
    return val;
  }

  peekFront() { return this.isEmpty() ? undefined : this.data[this.head]; }
  peekBack() { return this.isEmpty() ? undefined : this.data[(this.tail - 1 + this.cap) % this.cap]; }
}

// 运行演示与自测
const dq = new MyCircularDeque(4);
dq.pushBack(20);
dq.pushBack(30);
dq.pushFront(10); // [10, 20, 30]
dq.pushFront(5);  // [5, 10, 20, 30] 满容
const fullPush = dq.pushBack(99); // false
const f = dq.popFront(); // 5
const b = dq.popBack();  // 30
console.log("满容拒收:", fullPush, "头出:", f, "尾出:", b, "剩余头尾:", dq.peekFront(), dq.peekBack());
console.log(!fullPush && f === 5 && b === 30 && dq.peekFront() === 10 && dq.peekBack() === 20 ? "✅ 环形双端队列测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyCircularDeque<T> {
  private data: (T | undefined)[];
  private head = 0;
  private tail = 0;
  public size = 0;

  constructor(private readonly cap: number = 5) {
    this.data = new Array<T | undefined>(cap);
  }

  isEmpty(): boolean { return this.size === 0; }
  isFull(): boolean { return this.size === this.cap; }

  pushFront(val: T): boolean {
    if (this.isFull()) return false;
    this.head = (this.head - 1 + this.cap) % this.cap;
    this.data[this.head] = val;
    this.size++;
    return true;
  }

  pushBack(val: T): boolean {
    if (this.isFull()) return false;
    this.data[this.tail] = val;
    this.tail = (this.tail + 1) % this.cap;
    this.size++;
    return true;
  }

  popFront(): T {
    if (this.isEmpty()) throw new Error("Deque is empty");
    const val = this.data[this.head] as T;
    this.head = (this.head + 1) % this.cap;
    this.size--;
    return val;
  }

  popBack(): T {
    if (this.isEmpty()) throw new Error("Deque is empty");
    this.tail = (this.tail - 1 + this.cap) % this.cap;
    const val = this.data[this.tail] as T;
    this.size--;
    return val;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MyCircularDeque {
    private final int[] data;
    private final int cap;
    private int head = 0, tail = 0, size = 0;

    public MyCircularDeque(int capacity) {
        this.cap = capacity;
        this.data = new int[capacity];
    }

    public boolean pushFront(int val) {
        if (size == cap) return false;
        head = (head - 1 + cap) % cap;
        data[head] = val;
        size++;
        return true;
    }

    public boolean pushBack(int val) {
        if (size == cap) return false;
        data[tail] = val;
        tail = (tail + 1) % cap;
        size++;
        return true;
    }

    public int popFront() {
        if (size == 0) throw new IllegalStateException("Deque is empty");
        int val = data[head];
        head = (head + 1) % cap;
        size--;
        return val;
    }

    public int popBack() {
        if (size == 0) throw new IllegalStateException("Deque is empty");
        tail = (tail - 1 + cap) % cap;
        size--;
        return data[tail];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stdexcept>
#include <vector>

class MyCircularDeque {
    std::vector<int> data;
    int cap, head = 0, tail = 0, size = 0;

public:
    explicit MyCircularDeque(int capacity) : data(capacity), cap(capacity) {}

    bool pushFront(int val) {
        if (size == cap) return false;
        head = (head - 1 + cap) % cap;
        data[head] = val;
        ++size;
        return true;
    }

    bool pushBack(int val) {
        if (size == cap) return false;
        data[tail] = val;
        tail = (tail + 1) % cap;
        ++size;
        return true;
    }

    int popFront() {
        if (size == 0) throw std::underflow_error("Deque is empty");
        int val = data[head];
        head = (head + 1) % cap;
        --size;
        return val;
    }

    int popBack() {
        if (size == 0) throw std::underflow_error("Deque is empty");
        tail = (tail - 1 + cap) % cap;
        --size;
        return data[tail];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "errors"

type MyCircularDeque struct {
	data []int
	cap  int
	head int
	tail int
	size int
}

func NewCircularDeque(capacity int) *MyCircularDeque {
	return &MyCircularDeque{data: make([]int, capacity), cap: capacity}
}

func (d *MyCircularDeque) PushFront(val int) bool {
	if d.size == d.cap {
		return false
	}
	d.head = (d.head - 1 + d.cap) % d.cap
	d.data[d.head] = val
	d.size++
	return true
}

func (d *MyCircularDeque) PushBack(val int) bool {
	if d.size == d.cap {
		return false
	}
	d.data[d.tail] = val
	d.tail = (d.tail + 1) % d.cap
	d.size++
	return true
}

func (d *MyCircularDeque) PopFront() (int, error) {
	if d.size == 0 {
		return 0, errors.New("deque is empty")
	}
	val := d.data[d.head]
	d.head = (d.head + 1) % d.cap
	d.size--
	return val, nil
}

func (d *MyCircularDeque) PopBack() (int, error) {
	if d.size == 0 {
		return 0, errors.New("deque is empty")
	}
	d.tail = (d.tail - 1 + d.cap) % d.cap
	d.size--
	return d.data[d.tail], nil
}
```

</details>


### 2、实战单调队列解决滑动窗口最大值（LC 239）

直接运用双端队列「队尾清弱、队头清过期」的两条规则，十几行核心代码就能把原本 $O(n \cdot k)$ 的困难题压成 $O(n)$ 线性时间。

#### 💻 单调双端队列求滑动窗口最大值（O(n)）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


def max_sliding_window(nums: list[int], k: int) -> list[int]:
    dq = deque()
    ans = []
    for i, val in enumerate(nums):
        while dq and nums[dq[-1]] <= val:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            ans.append(nums[dq[0]])
    return ans
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// O(n) 滑动窗口最大值：队尾清弱、队头清过期
function maxSlidingWindow(nums, k) {
  const dq = []; // 存放候选元素下标，对应数值从头到尾严格递减
  let head = 0;  // 读指针替代 shift()，保证队头弹出严格 O(1)
  const ans = [];

  for (let i = 0; i < nums.length; i++) {
    // 1. 队尾淘汰弱者：比新元素小且更早过期的旧下标全部出队
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) {
      dq.pop();
    }
    dq.push(i);

    // 2. 队头淘汰过期者：滑出当前窗口 [i - k + 1, i] 左侧的下标
    if (dq[head] <= i - k) head++;

    // 3. 窗口形成后，队头就是当前窗口最大值
    if (i >= k - 1) ans.push(nums[dq[head]]);
  }
  return ans;
}

// 运行演示与自测
const nums = [1, 3, -1, -3, 5, 3, 6, 7];
const res = maxSlidingWindow(nums, 3);
console.log("数组:", nums, "k=3 最大值序列:", res);
console.log(res.join(",") === "3,3,5,5,6,7" ? "✅ 单调双端队列滑窗最大值通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function maxSlidingWindow(nums: number[], k: number): number[] {
  const dq: number[] = [];
  let head = 0;
  const ans: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) {
      dq.pop();
    }
    dq.push(i);
    if (dq[head] <= i - k) head++;
    if (i >= k - 1) ans.push(nums[dq[head]]);
  }
  return ans;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class SlidingWindowMax {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> dq = new ArrayDeque<>();
        int[] ans = new int[nums.length - k + 1];
        for (int i = 0; i < nums.length; i++) {
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (dq.peekFirst() <= i - k) dq.pollFirst();
            if (i >= k - 1) ans[i - k + 1] = nums[dq.peekFirst()];
        }
        return ans;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <deque>
#include <vector>

std::vector<int> maxSlidingWindow(const std::vector<int>& nums, int k) {
    std::deque<int> dq;
    std::vector<int> ans;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();
        if (i >= k - 1) ans.push_back(nums[dq.front()]);
    }
    return ans;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func MaxSlidingWindow(nums []int, k int) []int {
	dq := make([]int, 0, len(nums))
	ans := make([]int, 0, len(nums)-k+1)
	for i, val := range nums {
		for len(dq) > 0 && nums[dq[len(dq)-1]] <= val {
			dq = dq[:len(dq)-1]
		}
		dq = append(dq, i)
		if dq[0] <= i-k {
			dq = dq[1:]
		}
		if i >= k-1 {
			ans = append(ans, nums[dq[0]])
		}
	}
	return ans
}
```

</details>


点「运行代码」看看测试输出，也可以点「编辑代码」自己换一组带负数的数组和窗口大小 `k` 跑一遍观察队头极值变化。

## 下一步学习路线

把双端队列玩转之后，你对线性容器两端指针操控的功力已经提升了一大截。建议趁热打铁走完下面三步。

第一步紧接着攻克 [循环队列](https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把环形数组空满判定、取模与位运算掩码优化彻底吃透。

第二步专门刷一遍 [单调队列](https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 专题，再亲手通过下方关联的经典真题 [滑动窗口最大值](https://algo.codefather.cn/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把双端队列的面试最高含金量考点彻底装进兜里。

## 配套 LeetCode 真题

- [#239 滑动窗口最大值](https://leetcode.cn/problems/sliding-window-maximum/) (Hard)
- [#3 无重复字符的最长子串](https://leetcode.cn/problems/longest-substring-without-repeating-characters/) (Medium)
- [#76 最小覆盖子串](https://leetcode.cn/problems/minimum-window-substring/) (Hard)

## 常见问题 (FAQ)

**Q: Deque 这个词怎么读，它和出队操作 dequeue 是同一个词吗？**

Deque 是 Double-Ended Queue（双端队列）的缩写，标准读音和扑克牌的 deck 完全一样；而 dequeue 是动词，特指队列的「出队」动作。两者拼写很像但意思不同，技术沟通和面试时读对名字会显得非常专业。

**Q: 为什么 Python 和 Java 的标准库都推荐用 Deque 来当普通栈和普通队列使用？**

因为双端队列在两头都是严格的 O(1) 常数操作，而且底层（如 Java ArrayDeque 的环形数组、Python collections.deque 的 C 语言双向分块链表）都经过高度内存和缓存优化。既避免 Python list.pop(0) 的 O(n) 性能坑，也避开 Java 老旧 Stack 类的同步锁开销。

**Q: C++ 的 std::deque 和 std::vector 有什么区别，什么时候该用 std::deque？**

std::vector 使用一整块连续内存，只支持尾部均摊 O(1) 插入，头部插入需要 O(n) 搬移且满容时会整体重分配拷贝；std::deque 底层由多段固定大小内存块加上中控指针表组成，头尾插入都是 O(1) 且扩容不需要搬移已有元素，但随机访问多一次指针间接跳转，遍历缓存局部性略逊于 vector。

**Q: 手写滑动窗口最大值时，为什么单调队列要存数组下标，不能直接存元素值？**

因为窗口向右滑动时，必须精准判断队头那个最大值是不是已经落在了当前窗口 [i - k + 1, i] 之外。如果只存数值，遇到数组里有重复元素时根本分不清它属于窗口外还是窗口内；存下标既能用 nums[idx] 一步读出数值，又能用 idx < i - k + 1 一步判断过期。

**Q: 什么是 0-1 BFS，为什么它必须借助双端队列？**

当图里每条边的权重只可能是 0 或 1 时，走一条 0 权边不会增加总距离，应该和当前层同优先级立刻处理；走一条 1 权边会使总距离加 1，应该排到下一层。双端队列允许把 0 权边到达的节点直接 pushFront 到队头、把 1 权边到达的节点 pushBack 到队尾，从而省去优先队列的 O(log V) 堆维护，线性 O(V + E) 求出最短路。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

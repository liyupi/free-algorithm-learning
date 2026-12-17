# 循环队列 (Circular Queue (Ring Buffer))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

循环队列（Circular Queue (Ring Buffer)）是用取模运算 `(rear + 1) % cap` 把固定数组首尾相接复用空间，彻底告别普通数组出队假溢出。典型操作复杂度：访问 O(1) front、查找 O(n)、插入 O(1)、删除 O(1)，空间复杂度 O(k)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1)` | `O(k)` | `O(1)` |

## 有空位怎么报满了

鱼皮想用一块长度为 `4` 的固定数组模拟奶茶店的叫号排队机。

新顾客来了就往队尾 `rear` 放，做好一杯就从队头 `front` 叫走。

前 3 位顾客依次进队占了下标 `0, 1, 2`，随后前 2 位顾客拿走奶茶离开，`front` 往右走到了下标 `2`。

紧接着又来了 2 位新顾客，第 1 位放进下标 `3`，这时 `rear` 顶到了数组最右边。第 2 位顾客刚要入队，程序突然报错说「队列满了」！

鱼皮一看就无语了，数组前面的下标 `0` 和 `1` 明明空着两个大位置，怎么能算满呢？

这就是普通数组队列最让人头疼的「假溢出」。如果为了腾位置，每次出队都把后面所有元素整体往前搬一格，那出队又会从 $O(1)$ 退化成 $O(n)$，得不偿失。

## 把数组弯成一个圆环

循环队列（在工程里也叫「环形缓冲区」或者 Ring Buffer）的解法非常聪明。

我们不需要真的去搬动数组里的元素，只要在逻辑上把数组的尾巴和开头接起来，弯成一个首尾相连的圆环！

怎么让下标走到尽头以后自动绕回开头呢？只需要一行取模公式 `(index + 1) % cap`。

假设容量 `cap = 4`，当 `rear` 走到下标 `3` 时，下一步 `(3 + 1) % 4` 刚好等于 `0`，指针丝滑绕回了数组最左边，直接复用之前腾出来的空槽！

**有了取模绕回，入队和出队都只需读写一个槽位再挪一下下标，彻底告别假溢出，全程严严实实 $O(1)$，而且不需要反复申请释放内存。**

不过弯成圆环后会冒出一个小尴尬。队列完全为空时 `front == rear`，可队列彻底塞满时，`rear` 绕了一整圈追上 `front`，竟然也是 `front == rear`！

怎么区分队空和队满呢？零基础最省心、最不容易写错的方案，是额外维护一个整数变量 `count` 记录当前队列里有多少个元素。`count == 0` 就是空，`count == cap` 就是满，清晰得一目了然！（另一种经典方案是刻意空出 1 个槽位不放数据，用 `(rear + 1) % cap == front` 判满。）

## 容量 4 的绕回演示

我们准备一个容量 `cap = 4` 的数组 `[_, _, _, _]`，初始时 `front = 0`、`rear = 0`、`count = 0`。

第 1 步，顾客 `A`、`B`、`C` 依次入队，放进下标 `0, 1, 2`。数组变成 `[A, B, C, _]`，此时 `front = 0`、`rear = 3`、`count = 3`。

第 2 步，出队两次，把下标 `0` 的 `A` 和下标 `1` 的 `B` 叫走。`front` 往前推进两次变成 `2`，`count` 降到 `1`。此时下标 `0` 和 `1` 已经空出来了。

第 3 步，顾客 `D` 入队。放到当前 `rear = 3` 的位置，然后计算新队尾 `rear = (3 + 1) % 4 = 0`！看，指针自动绕回了开头，`count` 变成 `2`。

第 4 步，顾客 `E` 入队。直接写进 `arr[0] = E`，然后 `rear = (0 + 1) % 4 = 1`，`count` 变成 `3`。

现在数组物理存储是 `[E, _, C, D]`，沿着 `front = 2` 往后数 `count = 3` 个，逻辑顺序正是 `C -> D -> E`，一个元素都没搬运过！

## 工程场景与避坑

循环队列在底层系统里出镜率极高。操作系统网卡收发数据包、音视频流媒体播放缓冲、高并发消息队列（比如 Java 著名的无锁框架 Disruptor）、键盘输入缓冲区，全靠固定大小的环形缓冲区实现零内存分配、极低延迟的数据中转。

写循环队列（比如面试原题 LC 622）时，最容易踩中三个小坑。

第一是硬靠 `front` 和 `rear` 判空判满，结果边界算错导致少存一个元素或死循环。强烈建议直接多加一个 `count` 字段，代码立刻清爽一半。

第二是读取「队尾元素」时容易数组越界。因为 `rear` 通常指向下一个空槽位，真正的最后一个元素在 `rear - 1`。当 `rear == 0` 时直接减 `1` 会变成 `-1`，必须加上容量再取模，写成 `arr[(rear - 1 + cap) % cap]` 才安全。

第三是并发场景下（单生产者单消费者）如果想免锁使用，要注意读写顺序和内存可见性，不能在数据还没写完时就提前把 `rear` 暴露给消费者。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class CircularQueue:
    def __init__(self, k: int):
        self.data = [0] * k
        self.cap = k
        self.head = 0
        self.count = 0

    def en_queue(self, val: int) -> bool:
        if self.count == self.cap:
            return False
        self.data[(self.head + self.count) % self.cap] = val
        self.count += 1
        return True

    def de_queue(self) -> bool:
        if self.count == 0:
            return False
        self.head = (self.head + 1) % self.cap
        self.count -= 1
        return True

    def front(self) -> int:
        return -1 if self.count == 0 else self.data[self.head]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class CircularQueue {
  constructor(k) {
    this.data = new Array(k);
    this.cap = k;
    this.head = 0;
    this.count = 0;
  }
  enQueue(val) {
    if (this.isFull()) return false;
    const tail = (this.head + this.count) % this.cap;
    this.data[tail] = val;
    this.count++;
    return true;
  }
  deQueue() {
    if (this.isEmpty()) return false;
    this.head = (this.head + 1) % this.cap;
    this.count--;
    return true;
  }
  front() { return this.isEmpty() ? -1 : this.data[this.head]; }
  rear() { return this.isEmpty() ? -1 : this.data[(this.head + this.count - 1) % this.cap]; }
  isEmpty() { return this.count === 0; }
  isFull() { return this.count === this.cap; }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class CircularQueue<T> {
  private data: (T | undefined)[];
  private head = 0;
  private count = 0;
  constructor(private readonly cap: number) {
    this.data = new Array(cap);
  }
  enQueue(val: T): boolean {
    if (this.count === this.cap) return false;
    this.data[(this.head + this.count) % this.cap] = val;
    this.count++;
    return true;
  }
  deQueue(): boolean {
    if (this.count === 0) return false;
    this.head = (this.head + 1) % this.cap;
    this.count--;
    return true;
  }
  front(): T | undefined { return this.count === 0 ? undefined : this.data[this.head]; }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class CircularQueue {
    private final int[] data;
    private int head = 0, count = 0;

    public CircularQueue(int k) { this.data = new int[k]; }

    public boolean enQueue(int val) {
        if (count == data.length) return false;
        data[(head + count) % data.length] = val;
        count++;
        return true;
    }

    public boolean deQueue() {
        if (count == 0) return false;
        head = (head + 1) % data.length;
        count--;
        return true;
    }

    public int front() { return count == 0 ? -1 : data[head]; }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
class CircularQueue {
    std::vector<int> data;
    int head = 0, count = 0;
public:
    explicit CircularQueue(int k) : data(k) {}
    bool enQueue(int val) {
        if (count == (int)data.size()) return false;
        data[(head + count) % data.size()] = val;
        count++;
        return true;
    }
    bool deQueue() {
        if (count == 0) return false;
        head = (head + 1) % data.size();
        count--;
        return true;
    }
    int front() const { return count == 0 ? -1 : data[head]; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
type CircularQueue struct {
    data        []int
    head, count int
}

func NewCircularQueue(k int) *CircularQueue {
    return &CircularQueue{data: make([]int, k)}
}

func (q *CircularQueue) EnQueue(val int) bool {
    if q.count == len(q.data) { return false }
    q.data[(q.head+q.count)%len(q.data)] = val
    q.count++
    return true
}

func (q *CircularQueue) DeQueue() bool {
    if q.count == 0 { return false }
    q.head = (q.head + 1) % len(q.data)
    q.count--
    return true
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
typedef struct {
    int *data;
    int cap, head, count;
} CircularQueue;

int enQueue(CircularQueue *q, int val) {
    if (q->count == q->cap) return 0;
    q->data[(q->head + q->count) % q->cap] = val;
    q->count++;
    return 1;
}

int deQueue(CircularQueue *q) {
    if (q->count == 0) return 0;
    q->head = (q->head + 1) % q->cap;
    q->count--;
    return 1;
}
```

</details>

## 配套 LeetCode 真题

- [#622 设计循环队列](https://leetcode.cn/problems/design-circular-queue/) (Medium)
- [#641 设计循环双端队列](https://leetcode.cn/problems/design-circular-deque/) (Medium)

## 常见问题 (FAQ)

**Q: 循环队列 的时间和空间复杂度分别是多少？**

循环队列 的核心时间复杂度为 O(1)，空间复杂度为 O(k)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 循环队列？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 循环队列？**

用取模运算 `(rear + 1) % cap` 把固定数组首尾相接复用空间，彻底告别普通数组出队假溢出。在线性结构相关的刷题或工程研发中，当你遇到与 循环队列、Circular Queue (Ring Buffer)、circularQueue 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，循环队列 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 循环队列 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 循环队列 在真实后端或前端软件工程中有哪些应用？**

作为线性结构中的基础构建模块，循环队列 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 循环队列 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「线性结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

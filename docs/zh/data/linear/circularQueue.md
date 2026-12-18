# 循环队列 (Circular Queue (Ring Buffer))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

循环队列（Circular Queue，也叫环形缓冲区 Ring Buffer）是用一块固定长度的连续数组，通过取模运算 (index + 1) % capacity 把数组首尾逻辑相连的高性能队列。它既彻底消灭了普通数组出队搬移元素的 O(n) 开销，又避免了数组尾满头空的「假溢出」空间浪费。

高并发架构里的 LMAX Disruptor 无锁队列、Linux 内核网卡收发环、音视频流媒体采集缓冲以及实时监控日志滚动缓存，全都在重度依赖循环队列。

新手学循环队列时，第一时间盯紧两件事就能彻底通关：一是用取模运算让头尾指针绕环前进，二是清楚分辨「队空」和「队满」的判定办法，绝不让两个状态互相撞车。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1)` | `O(k)` | `O(1)` |

![循环队列 Whiteboard Diagram](../../../../assets/whiteboard/circularQueue-zh.jpg)

## 从游乐园的 6 座摩天轮认清循环队列

鱼皮周末去游乐园坐摩天轮，轮盘上固定挂着编号 `0` 到 `5` 一共 6 个座舱。游客从检票口依次登舱，摩天轮每转一格，新来的游客坐进下一个空座舱，转完一圈的游客从对应出口离开。

![普通数组队列假溢出浪费头部空槽 vs 循环队列绕回 (0) 复用](../../../../assets/whiteboard/circularQueue-false-overflow-zh.jpg)

到了 `5` 号座舱坐满之后，游乐园当然不需要临时再加焊一个 `6` 号座舱。因为刚才 `0` 号座舱的游客早就下车空出来了，轮盘轻轻一转就自然绕回 `0` 号继续接客，6 个固定座舱周而复始循环复用，永不浪费。

计算机里的**循环队列（Circular Queue）**，在系统编程界也常被称为**环形缓冲区（Ring Buffer）**，运作机制和这座摩天轮分毫不差。

为什么工程师非要把一块笔直的数组弯成圆环呢？

试想一下，如果我们直接用定长数组配合 `head` 和 `tail` 两个指针做普通队列，每次出队只把 `head` 右移一格不搬移数据。很快就会遇上一个尴尬的局面：前面 `[0]`、`[1]`、`[2]` 三个格子里的老元素早就出队空着了，可 `tail` 指针已经顶到了数组末尾 `[5]`，新元素再也写不进去，这就是经典的**假溢出（False Overflow）**现象。

循环队列只用了一条极其简洁的取模公式，就让指针到达末尾后丝滑绕回下标 `0`，把前面腾出来的空位百分百循环利用起来。

![环形数组通过取模实现首尾相连与不搬移出队](../../../../assets/whiteboard/array-ring-buffer-zh.jpg)

$$\text{nextIndex} = (\text{index} + 1) \bmod \text{capacity}$$

因为底层依然是一整块提前分配好的连续内存数组，循环队列同时集齐了三大梦幻属性：**入队出队严格 $O(1)$、CPU 缓存局部性拉满、全程零内存申请和垃圾回收停顿**。

## 队空和队满撞车怎么办

设计循环队列时，新手一定会撞上一道极其经典的门槛：`head` 和 `tail` 都在圆环上转圈，怎么区分队列现在是「完全空的」还是「已经塞满的」呢？

![分辨循环队列队空与队满的两种经典方案对比](../../../../assets/whiteboard/circularQueue-full-vs-empty-zh.jpg)

你会发现，队列刚初始化完全为空时 `head === tail`；可如果不停入队把全部 `cap` 个格子都填满，`tail` 绕完一整圈重新追上 `head` 时，居然也出现了 `head === tail`！同一个条件对应两种截然相反的状态，程序当场就分不清了。

工业界和算法题里，破解这个冲突主要有两种干净利落的方案。

第一种是**多记一个长度计数器 `count`**（也是日常写代码最不容易出错的推荐写法）。队列里装进一个元素就 `count++`，拿出一个元素就 `count--`。于是判断空队列直接看 `count === 0`，判断满队列直接看 `count === capacity`，`cap` 个格子一个都不浪费，逻辑清晰到闭着眼睛都写不错。

第二种是教科书和部分无锁并发场景喜欢的**空一格哨兵法**。底层数组故意多开 1 个冗余槽位 `cap + 1`，约定队尾永远至少空着 1 格不写数据。此时队列为空依然是 `head === tail`，而队列已满变成 `(tail + 1) % (cap + 1) === head`。它不需要额外维护共享计数器变量，在单生产者单消费者（SPSC）无锁并发环里特别香，生产者只改 `tail`、消费者只改 `head`，连互斥锁都可以省掉。

我们可以把循环队列各项操作的复杂度和内存特征汇总如下。

| 常见操作 | 底层发生了什么 | 时间复杂度 |
| --- | --- | --- |
| 队尾入队 `enqueue(x)` | 写入 `data[tail]` 后按 `(tail + 1) % cap` 推进 | $O(1)$ |
| 队头出队 `dequeue()` | 读取 `data[head]` 后按 `(head + 1) % cap` 推进 | $O(1)$ |
| 查看队头 `front()` | 直接访问 `data[head]` | $O(1)$ |
| 查看队尾 `rear()` | 直接访问 `data[(tail - 1 + cap) % cap]` | $O(1)$ |
| 判空与判满 | 比较 `count` 或检查 `(tail + 1) % cap === head` | $O(1)$ |
| 整体空间占用 | 启动时一次性预分配固定长度 `k` 的连续数组 | $O(k)$ |

## 真实项目里循环队列都在飙什么极限性能

但凡你在后端面试或架构分享里听到「百万级 QPS」「零 GC 停顿」「微秒级低延迟」，扒开底层源码，十有八九能看见一块闪闪发光的循环队列（Ring Buffer）。

最出圈的案例是金融交易领域神级开源框架 **LMAX Disruptor**。高频撮合引擎每秒要吞吐数百万笔委托订单，如果用 Java 普通链表队列，每来一笔订单就要 `new Node()`、出队后再等垃圾回收，JVM 的 GC 停顿足以让交易延迟瞬间飙升。Disruptor 在启动瞬间就提前预分配好一块定长环形数组，把所有事件槽位一次性填满复用，全程几乎零对象创建，单机吞吐直接拉到数百万甚至上千万 OPS。

再往下看操作系统内核。Linux 的高速异步 I/O 框架 **`io_uring`** 在用户态和内核态之间共享了两条环形队列（提交环 SQ 和完成环 CQ），应用程序把磁盘读写请求批量写进提交环，内核直接从环上消费并把结果放进完成环，把昂贵的系统调用开销压到极致。网卡驱动的收发包描述符环（RX/TX Ring）同样是标准循环队列。

在音视频与直播推流工程里，麦克风以固定采样率源源不断涌入 PCM 音频帧，网络传输却忽快忽慢。采集端和编码线程之间永远架着一块固定大小的环形缓冲区（Jitter Buffer），平稳抹平网络抖动且绝不因为偶发断网把手机内存撑爆。

平时线上排查问题时常见的**滚动日志缓冲（Rolling Log Buffer）**和监控最近 60 秒指标的滑动窗口，也会用「满容自动覆盖最旧数据」的环形缓冲区实现，内存占用永远锁死在固定上限，机器跑一年都不会涨内存。

## 大厂底层爱用的 2 的幂次位运算优化

在普通算法题里，指针绕环写 `(idx + 1) % cap` 已经足够清晰。可到了 Netty、Disruptor、Java `ArrayDeque` 和 Linux 内核这些寸土必争的高频底层库里，你会发现它们几乎清一色要求环形队列的容量必须是 **2 的整数次幂**（例如 `16`、`64`、`1024`、`65536`）。

为什么呢？因为对 CPU 而言，整数取模 `%` 底层走的是昂贵的除法指令，耗时往往要十几个时钟周期；而一旦 `cap` 是 2 的幂，`cap - 1` 的二进制低位全是 `1`（比如 `8 - 1 = 7 = 0b0111`），取模运算就能等价替换成只要 1 个时钟周期的**按位与运算**！

$$\text{index} \bmod 2^k \equiv \text{index} \mathbin{\&} (2^k - 1)$$

也就是说，`(tail + 1) & (cap - 1)` 的数学结果和 `(tail + 1) % cap` 完全等价，但把除法指令彻底消灭掉了。这也是为什么 Java `ArrayDeque` 和 `HashMap` 的默认容量总爱选 16、32、64 的底层真相。

## 动手实现基础循环队列与工程级位掩码 RingBuffer

下面我们分两步亲手实现循环队列：先写出面试最稳妥的「计数器版循环队列」，再升级成大厂基础设施同款的「2 的幂位运算 + 支持满容覆写日志环」。

### 1、计数器版定长循环队列（MyCircularQueue）

这份实现直接对应高频设计题 LeetCode 622，使用 `head`、`tail` 和 `count` 三个整型字段，零槽位浪费，边界条件一目了然。

#### 💻 计数器版循环队列（MyCircularQueue，零空槽浪费）

<details open>
<summary><b>Python</b></summary>

```python
class MyCircularQueue:
    def __init__(self, capacity: int = 4):
        self.cap = capacity
        self.data = [None] * capacity
        self.head = 0
        self.tail = 0
        self.count = 0

    def is_empty(self) -> bool:
        return self.count == 0

    def is_full(self) -> bool:
        return self.count == self.cap

    def enqueue(self, val) -> bool:
        if self.is_full():
            return False
        self.data[self.tail] = val
        self.tail = (self.tail + 1) % self.cap
        self.count += 1
        return True

    def dequeue(self):
        if self.is_empty():
            raise IndexError("循环队列为空")
        val = self.data[self.head]
        self.data[self.head] = None
        self.head = (self.head + 1) % self.cap
        self.count -= 1
        return val

    def front(self):
        return None if self.is_empty() else self.data[self.head]

    def rear(self):
        return None if self.is_empty() else self.data[(self.tail - 1 + self.cap) % self.cap]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyCircularQueue {
  constructor(capacity = 4) {
    this.cap = capacity;
    this.data = new Array(capacity);
    this.head = 0;  // 队头读取下标
    this.tail = 0;  // 队尾待写入下标
    this.count = 0; // 显式计数，彻底区分队空与队满
  }

  isEmpty() { return this.count === 0; }
  isFull() { return this.count === this.cap; }

  // O(1) 队尾入队
  enqueue(val) {
    if (this.isFull()) return false;
    this.data[this.tail] = val;
    this.tail = (this.tail + 1) % this.cap;
    this.count++;
    return true;
  }

  // O(1) 队头出队
  dequeue() {
    if (this.isEmpty()) throw new Error("循环队列为空");
    const val = this.data[this.head];
    this.data[this.head] = undefined; // 帮助 GC 及时回收对象引用
    this.head = (this.head + 1) % this.cap;
    this.count--;
    return val;
  }

  front() {
    return this.isEmpty() ? undefined : this.data[this.head];
  }

  rear() {
    return this.isEmpty() ? undefined : this.data[(this.tail - 1 + this.cap) % this.cap];
  }
}

// 运行演示与绕环自测
const cq = new MyCircularQueue(3);
cq.enqueue(10);
cq.enqueue(20);
cq.enqueue(30);
const rejected = cq.enqueue(40); // 已满拒收
const out1 = cq.dequeue();       // 释放 [0] 号槽位
const wrapped = cq.enqueue(40);  // tail 绕回 [0] 复用空间！
console.log("满容拒收:", rejected, "出队:", out1, "绕环写入 40:", wrapped, "当前队头/队尾:", cq.front(), cq.rear());
console.log(!rejected && out1 === 10 && wrapped && cq.front() === 20 && cq.rear() === 40 ? "✅ 循环队列绕环测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyCircularQueue<T> {
  private data: (T | undefined)[];
  private head = 0;
  private tail = 0;
  public count = 0;

  constructor(private readonly cap: number = 4) {
    this.data = new Array<T | undefined>(cap);
  }

  isEmpty(): boolean { return this.count === 0; }
  isFull(): boolean { return this.count === this.cap; }

  enqueue(val: T): boolean {
    if (this.isFull()) return false;
    this.data[this.tail] = val;
    this.tail = (this.tail + 1) % this.cap;
    this.count++;
    return true;
  }

  dequeue(): T {
    if (this.isEmpty()) throw new Error("Circular queue is empty");
    const val = this.data[this.head] as T;
    this.data[this.head] = undefined;
    this.head = (this.head + 1) % this.cap;
    this.count--;
    return val;
  }

  front(): T | undefined {
    return this.isEmpty() ? undefined : this.data[this.head];
  }

  rear(): T | undefined {
    return this.isEmpty() ? undefined : this.data[(this.tail - 1 + this.cap) % this.cap];
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MyCircularQueue {
    private final int[] data;
    private final int cap;
    private int head = 0, tail = 0, count = 0;

    public MyCircularQueue(int capacity) {
        this.cap = capacity;
        this.data = new int[capacity];
    }

    public boolean enqueue(int val) {
        if (count == cap) return false;
        data[tail] = val;
        tail = (tail + 1) % cap;
        count++;
        return true;
    }

    public int dequeue() {
        if (count == 0) throw new IllegalStateException("Queue is empty");
        int val = data[head];
        head = (head + 1) % cap;
        count--;
        return val;
    }

    public int front() { return data[head]; }
    public int rear() { return data[(tail - 1 + cap) % cap]; }
    public boolean isEmpty() { return count == 0; }
    public boolean isFull() { return count == cap; }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stdexcept>
#include <vector>

class MyCircularQueue {
    std::vector<int> data;
    int cap, head = 0, tail = 0, count = 0;

public:
    explicit MyCircularQueue(int capacity) : data(capacity), cap(capacity) {}

    bool enqueue(int val) {
        if (count == cap) return false;
        data[tail] = val;
        tail = (tail + 1) % cap;
        ++count;
        return true;
    }

    int dequeue() {
        if (count == 0) throw std::underflow_error("Queue is empty");
        int val = data[head];
        head = (head + 1) % cap;
        --count;
        return val;
    }

    int front() const { return data[head]; }
    int rear() const { return data[(tail - 1 + cap) % cap]; }
    bool empty() const { return count == 0; }
    bool full() const { return count == cap; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "errors"

type MyCircularQueue struct {
	data  []int
	cap   int
	head  int
	tail  int
	count int
}

func NewCircularQueue(capacity int) *MyCircularQueue {
	return &MyCircularQueue{data: make([]int, capacity), cap: capacity}
}

func (q *MyCircularQueue) Enqueue(val int) bool {
	if q.count == q.cap {
		return false
	}
	q.data[q.tail] = val
	q.tail = (q.tail + 1) % q.cap
	q.count++
	return true
}

func (q *MyCircularQueue) Dequeue() (int, error) {
	if q.count == 0 {
		return 0, errors.New("queue is empty")
	}
	val := q.data[q.head]
	q.head = (q.head + 1) % q.cap
	q.count--
	return val, nil
}
```

</details>


### 2、用 2 的幂位运算掩码打造日志环形缓冲

在监控埋点或嵌入式采集场景里，当缓冲区满了往往不是拒收新数据，而是**自动丢弃最老的一条并写入最新一条**，始终保留「最近的 `cap` 条记录」。下面这份代码会自动把容量向上对齐到 2 的幂，用 `& mask` 代替取模，一口气体验工业级 Ring Buffer 的利落写法。

#### 💻 2 的幂位运算掩码环形日志缓冲（RingBuffer）

<details open>
<summary><b>Python</b></summary>

```python
class PowerOfTwoRingBuffer:
    def __init__(self, min_capacity: int):
        cap = 1
        while cap < min_capacity:
            cap <<= 1
        self.cap = cap
        self.mask = cap - 1
        self.data = [None] * cap
        self.head = 0
        self.tail = 0
        self.count = 0

    def write_overwrite(self, item) -> None:
        if self.count == self.cap:
            self.head = (self.head + 1) & self.mask
            self.count -= 1
        self.data[self.tail] = item
        self.tail = (self.tail + 1) & self.mask
        self.count += 1

    def snapshot(self) -> list:
        return [self.data[(self.head + i) & self.mask] for i in range(self.count)]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class PowerOfTwoRingBuffer {
  constructor(minCapacity) {
    // 向上对齐到 2 的整数次幂，解锁极速位运算掩码
    let cap = 1;
    while (cap < minCapacity) cap <<= 1;
    this.cap = cap;
    this.mask = cap - 1;
    this.data = new Array(cap);
    this.head = 0;
    this.tail = 0;
    this.count = 0;
  }

  // 写入最新日志：若缓冲已满则自动覆盖最老的一条
  writeOverwrite(item) {
    if (this.count === this.cap) {
      this.head = (this.head + 1) & this.mask; // 丢弃最旧条目
      this.count--;
    }
    this.data[this.tail] = item;
    this.tail = (this.tail + 1) & this.mask;
    this.count++;
  }

  snapshot() {
    const out = [];
    for (let i = 0; i < this.count; i++) {
      out.push(this.data[(this.head + i) & this.mask]);
    }
    return out;
  }
}

// 运行演示与自测：请求最小容量 5 -> 自动对齐到 8，连写 10 条仅留最新 8 条
const logRing = new PowerOfTwoRingBuffer(5);
for (let i = 1; i <= 10; i++) logRing.writeOverwrite(`log-${i}`);
const latest = logRing.snapshot();
console.log("对齐容量:", logRing.cap, "保留最新日志:", latest);
console.log(logRing.cap === 8 && latest[0] === "log-3" && latest[7] === "log-10" ? "✅ 2的幂位掩码环形缓冲测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class PowerOfTwoRingBuffer<T> {
  public readonly cap: number;
  private readonly mask: number;
  private data: (T | undefined)[];
  private head = 0;
  private tail = 0;
  public count = 0;

  constructor(minCapacity: number) {
    let cap = 1;
    while (cap < minCapacity) cap <<= 1;
    this.cap = cap;
    this.mask = cap - 1;
    this.data = new Array<T | undefined>(cap);
  }

  writeOverwrite(item: T): void {
    if (this.count === this.cap) {
      this.head = (this.head + 1) & this.mask;
      this.count--;
    }
    this.data[this.tail] = item;
    this.tail = (this.tail + 1) & this.mask;
    this.count++;
  }

  snapshot(): T[] {
    const out: T[] = [];
    for (let i = 0; i < this.count; i++) {
      out.push(this.data[(this.head + i) & this.mask] as T);
    }
    return out;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class PowerOfTwoRingBuffer<T> {
    private final Object[] data;
    private final int cap, mask;
    private int head = 0, tail = 0, count = 0;

    public PowerOfTwoRingBuffer(int minCapacity) {
        int c = 1;
        while (c < minCapacity) c <<= 1;
        this.cap = c;
        this.mask = c - 1;
        this.data = new Object[c];
    }

    public void writeOverwrite(T item) {
        if (count == cap) {
            head = (head + 1) & mask;
            count--;
        }
        data[tail] = item;
        tail = (tail + 1) & mask;
        count++;
    }

    @SuppressWarnings("unchecked")
    public List<T> snapshot() {
        List<T> out = new ArrayList<>(count);
        for (int i = 0; i < count; i++) out.add((T) data[(head + i) & mask]);
        return out;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

template <typename T>
class PowerOfTwoRingBuffer {
    std::vector<T> data;
    size_t cap = 1, mask = 0, head = 0, tail = 0, count = 0;

public:
    explicit PowerOfTwoRingBuffer(size_t minCap) {
        while (cap < minCap) cap <<= 1;
        mask = cap - 1;
        data.resize(cap);
    }

    void writeOverwrite(const T& item) {
        if (count == cap) {
            head = (head + 1) & mask;
            --count;
        }
        data[tail] = item;
        tail = (tail + 1) & mask;
        ++count;
    }

    std::vector<T> snapshot() const {
        std::vector<T> out;
        out.reserve(count);
        for (size_t i = 0; i < count; ++i) out.push_back(data[(head + i) & mask]);
        return out;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type PowerOfTwoRingBuffer[T any] struct {
	data  []T
	cap   int
	mask  int
	head  int
	tail  int
	count int
}

func NewPowerOfTwoRingBuffer[T any](minCap int) *PowerOfTwoRingBuffer[T] {
	cap := 1
	for cap < minCap {
		cap <<= 1
	}
	return &PowerOfTwoRingBuffer[T]{data: make([]T, cap), cap: cap, mask: cap - 1}
}

func (r *PowerOfTwoRingBuffer[T]) WriteOverwrite(item T) {
	if r.count == r.cap {
		r.head = (r.head + 1) & r.mask
		r.count--
	}
	r.data[r.tail] = item
	r.tail = (r.tail + 1) & r.mask
	r.count++
}
```

</details>


点击「运行代码」观察容量如何从 `5` 自动对齐到 `8`，以及写满后最旧记录如何被丝滑覆盖，也可以点「编辑代码」调大写入轮数验证指针绕环的稳定性。

## 下一步学习路线

把循环队列彻底吃透之后，线性结构里的「按顺序排队」这一大分支就已经全部打通了。接下来只差一块重磅拼图，那就是打破先来后到规则、按紧急程度自动排座次的 [优先队列（Priority Queue）](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)！

趁着理解还热乎，推荐顺手完成下面这两步巩固。

第一步马上进入 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看如何把完全二叉树塞进一维数组里实现 $O(\log n)$ 极速提取极值。

第二步顺带复习一遍 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [队列](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的内存特性，对照 [栈 vs 队列深度对比](https://algo.codefather.cn/compare/stack-vs-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把数组、链表、栈、队列、双端队列、循环队列的底层选型脉络连成一张清晰的知识网。

## 配套 LeetCode 真题

- [#102 二叉树的层序遍历](https://leetcode.cn/problems/binary-tree-level-order-traversal/) (Medium)
- [#994 腐烂的橘子](https://leetcode.cn/problems/rotting-oranges/) (Medium)
- [#239 滑动窗口最大值](https://leetcode.cn/problems/sliding-window-maximum/) (Hard)

## 常见问题 (FAQ)

**Q: 循环队列和普通队列在对外接口上有什么不同？**

对外提供的 FIFO 先进先出语义完全一致（都是队尾入队、队头出队），区别在于底层实现和容量约束：循环队列是用固定大小数组取模绕环实现的有界队列，入队满容时会返回失败、阻塞等待或覆写最旧数据，从而换取零内存重分配、零 GC 压力和极高的 CPU 缓存命中率。

**Q: 实现循环队列时，「维护 count 计数器」和「空一格哨兵法」到底该选哪一种？**

在面试手写和单线程业务代码里，强烈推荐维护 count 计数器，既不会白白浪费 1 个槽位，判空（count == 0）、判满（count == cap）和获取当前元素个数全是一行代码最不容易写错。只有在极端追求无锁并发的单生产者单消费者（SPSC）环形队列里，为了避免两个线程同时争抢修改共享 count 变量，才会采用空一格哨兵法或单调递增序号法。

**Q: 循环队列满了以后，如果想支持自动扩容怎么办？**

完全可以，Java 的 ArrayDeque 就是会自动扩容的循环数组。满容时申请一块 2 倍大的新数组，把原数组从 head 到末尾的前半段拷贝到新数组开头，再把原数组从下标 0 到 tail 的后半段紧接着拷过去，然后把 head 重置为 0、tail 重置为原元素个数即可，均摊入队时间依然是 O(1)。

**Q: 为什么循环队列在单生产者单消费者（SPSC）多线程场景下甚至可以做到完全无锁？**

因为在单生产者单消费者模型里，写入位置 tail 只由生产者线程独自更新，读取位置 head 只由消费者线程独自更新，双方不存在同时写同一个变量的竞争。配合内存屏障（acquire/release 原子语义）保证写入的数据对消费者可见，就能做到全程不加互斥锁、吞吐飙升的极致并发。

**Q: 在固定容量的循环队列里，怎么用 head 和 tail 直接算出当前有多少个元素？**

套用统一公式 (tail - head + M) % M 即可。当 tail >= head 时，结果就是 tail - head；当 tail 绕回数组前面导致 tail < head 时，加上 M 再取模同样精确算出两段有效元素的总和，无需写任何 if 分支判断绕环情况。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# Circular Queue (Ring Buffer) (循环队列)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Circular Queue (Ring Buffer) wraps a fixed-size contiguous array into a logical ring via modulo indexing (index + 1) % capacity. It delivers strict O(1) enqueue and dequeue with zero element shifting, zero GC allocations, and zero front-space waste.

Ring buffers power LMAX Disruptor, Linux kernel networking (io_uring, NIC rings), audio/video capture pipelines, and bounded real-time telemetry logs.

Beginners only need two core intuitions: modulo wrap-around recycles vacated front slots, and an explicit count (or one reserved sentinel slot) cleanly separates empty from full.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1)` | `O(k)` | `O(1)` |

![Circular Queue (Ring Buffer) Whiteboard Diagram](../../../../assets/whiteboard/circularQueue-en.jpg)

## Understanding Circular Queues Through a 6-Cabin Ferris Wheel

Picture a Ferris wheel with 6 fixed cabins numbered `0` through `5`. Riders board cabin by cabin as the wheel turns. Once cabin `5` fills up, the park does not weld on a 7th cabin—by then cabin `0` has already unloaded its rider and smoothly loops back around to accept the next guest.

![Linear queue false overflow vs circular wrap-around reusing slot (0)](../../../../assets/whiteboard/circularQueue-false-overflow-en.jpg)

A **Circular Queue**—known as a **Ring Buffer** in systems programming—applies the exact same trick to a fixed-capacity contiguous array. A plain linear array queue suffers from **false overflow**: even after front items dequeue and leave empty slots at `[0]`, `[1]`, and `[2]`, the `rear` pointer hits the array boundary and refuses new insertions.

Wrapping indices with modulo arithmetic turns that flat array into a reusable ring with zero element shifting:

![Circular array wrapping head and tail pointers via modulo with zero shifting](../../../../assets/whiteboard/array-ring-buffer-en.jpg)

$$\text{nextIndex} = (\text{index} + 1) \bmod \text{capacity}$$

That single formula unlocks all three systems superpowers simultaneously: strict $O(1)$ enqueue/dequeue, maximum CPU cache locality, and zero heap allocations or GC pauses after startup.

## Solving the Empty vs. Full Ambiguity

When pointers loop around a ring, `head === tail` occurs both when the queue is completely empty AND when it fills all `cap` slots. Two clean designs eliminate the collision:

![Comparing explicit count vs reserved empty slot to separate empty and full](../../../../assets/whiteboard/circularQueue-full-vs-empty-en.jpg)

1. **Explicit `count` field** (cleanest for general code and interviews): empty is `count === 0`, full is `count === cap`, with zero wasted slots.
2. **One reserved empty slot** (popular in lock-free SPSC queues): allocate `cap + 1` slots so empty stays `head === tail` while full becomes `(tail + 1) % (cap + 1) === head`. Producers touch only `tail` and consumers touch only `head` without sharing a mutable counter.

| Operation | Underlying Mechanics | Time Complexity |
| --- | --- | --- |
| `enqueue(x)` | Write `data[tail]`, advance `(tail + 1) % cap` | $O(1)$ |
| `dequeue()` | Read `data[head]`, advance `(head + 1) % cap` | $O(1)$ |
| `front()` | Read `data[head]` | $O(1)$ |
| `rear()` | Read `data[(tail - 1 + cap) % cap]` | $O(1)$ |
| `isEmpty` / `isFull` | Check `count` or sentinel distance | $O(1)$ |
| Total Space | Single pre-allocated array of size `k` | $O(k)$ |

## Real-World Engineering Applications

Ring buffers sit underneath ultra-low-latency infrastructure everywhere. **LMAX Disruptor** pre-allocates a giant ring of reusable event objects to sustain millions of financial orders per second with zero GC pauses. Linux **`io_uring`** and NIC RX/TX driver queues share submission and completion rings between user space and the kernel. Audio/video pipelines rely on jitter ring buffers to smooth network variance, and embedded/observability telemetry engines use overwrite-oldest ring buffers to retain the latest `N` events in bounded RAM forever.

## The Power-of-Two Bitmask Trick

High-throughput libraries (Java `ArrayDeque`, Netty, Disruptor, Linux kernel) round ring capacity up to a **power of two** (`2^k`) so expensive integer division modulo `%` becomes a single-cycle bitwise AND:

$$\text{index} \bmod 2^k \equiv \text{index} \mathbin{\&} (2^k - 1)$$

## Hands-On: Count-Based Circular Queue & Power-of-Two RingBuffer

### 1. Clean Fixed-Capacity Circular Queue (LC 622 Style)

#### 💻 Count-Based Circular Queue (Zero Wasted Slots)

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


### 2. Engineering Upgrade: Power-of-Two Bitmask RingBuffer (Overwrite-Oldest Mode)

#### 💻 Power-of-Two Bitmask RingBuffer (Overwrite-Oldest Logs)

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


## What to Learn Next

Advance to the final member of our linear structures—[Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—to see how a binary heap breaks FIFO order to serve the highest-priority item in $O(\log n)$.

## Curated LeetCode Practice

- [#102 Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) (Medium)
- [#994 Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) (Medium)
- [#239 Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) (Hard)

## Frequently Asked Questions

**Q: How does a Circular Queue differ from a regular Queue in its external API?**

Its FIFO semantics are identical, but it is a bounded, fixed-array implementation that trades dynamic unbounded growth for zero allocations, zero GC pressure, and peak CPU cache speed.

**Q: Should I use an explicit count variable or the reserved-empty-slot trick when implementing a circular queue?**

Use an explicit count variable for interviews and single-threaded code—it is clearer and wastes zero slots. Reserve one empty slot (or use monotonic sequence counters) in lock-free SPSC concurrent rings so producer and consumer never contend on a shared count.

**Q: Can a circular queue automatically resize if it becomes full?**

Yes—Java's ArrayDeque does exactly this. Allocate a 2x array, copy [head..cap-1] followed by [0..tail-1] sequentially starting at index 0, then reset head = 0 and tail = oldSize for amortized O(1) appends.

**Q: Why can an SPSC Circular Queue operate completely lock-free?**

With one producer exclusively updating tail and one consumer exclusively updating head, there is zero write-write contention—proper atomic acquire/release memory barriers alone guarantee safe lock-free visibility.

**Q: Without a count field, how do you calculate the current size from head and tail in a circular array of length M?**

Use (tail - head + M) % M. It yields the exact element count cleanly whether tail is ahead of head or has wrapped around past index 0.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

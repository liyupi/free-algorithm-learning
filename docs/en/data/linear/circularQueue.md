# Circular Queue (Ring Buffer) (循环队列)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Circular Queue (Ring Buffer) — Wrap a fixed array into a ring using modulo arithmetic to eliminate front-space waste with O(1) enqueue/dequeue. Typical complexities: Access O(1) front, Search O(n), Insert O(1), Delete O(1), Space O(k). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1)` | `O(k)` | `O(1)` |

## Why a Plain Array Queue Reports Full Too Early

Suppose Yupi implements a queue of capacity `4` using a fixed array. Three customers arrive at indices `0, 1, 2`, then the first two leave so `front` advances to `2`. One more customer takes index `3`, pushing `rear` to the right edge. When the next customer arrives, a plain array queue throws a "full" error even though indices `0` and `1` sit wide open.

Shifting every remaining item left after each dequeue fixes the wasted space, yet degrades dequeue from $O(1)$ to $O(n)$.

## Wrapping the Array Into a Ring

A **Circular Queue** (or **Ring Buffer**) connects the end of the array back to index `0` logically using modulo arithmetic: `nextIndex = (index + 1) % cap`.

When `rear` reaches `3` in a capacity-4 array, `(3 + 1) % 4` wraps cleanly around to `0` and reuses the freed front slots. **Both enqueue and dequeue stay strictly $O(1)$ with zero element shifting and zero heap allocations.**

One classic subtlety pops up on a ring: `front == rear` happens both when the queue is completely empty and when it wraps around completely full. The cleanest bug-proof fix is to store an explicit `count` variable (`count == 0` means empty, `count == cap` means full), though sacrificing one unused slot (`(rear + 1) % cap == front`) is another common option.

## Hand Trace With Capacity 4

Start with `[_, _, _, _]`, `front = 0, rear = 0, count = 0`:
1. Enqueue `A, B, C` into indices `0, 1, 2` -> `[A, B, C, _]`, `rear = 3, count = 3`.
2. Dequeue `A` and `B` -> `front` advances to `2`, `count = 1`. Indices `0` and `1` are now free.
3. Enqueue `D` at index `3` -> `rear = (3 + 1) % 4 = 0`, `count = 2`.
4. Enqueue `E` at index `0` -> `rear = (0 + 1) % 4 = 1`, `count = 3`.

The physical array holds `[E, _, C, D]`, while the logical queue starting at `front = 2` reads `C -> D -> E` cleanly.

## Production Uses and Pitfalls

Ring buffers power network card packet buffers, audio/video streaming pipelines, keyboard buffers, and high-throughput messaging frameworks like Disruptor.

Watch two classic bugs (especially on LC 622): keep a `count` variable so empty vs. full checks stay trivial, and when reading the tail element behind `rear`, always write `(rear - 1 + cap) % cap` so `rear == 0` never reads index `-1`.

## Multi-Language Implementations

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

## Curated LeetCode Practice

- [#622 Design Circular Queue](https://leetcode.com/problems/design-circular-queue/) (Medium)
- [#641 Design Circular Deque](https://leetcode.com/problems/design-circular-deque/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Circular Queue (Ring Buffer)?**

Circular Queue (Ring Buffer) operates in O(1) time and O(k) space.

**Q: What is the fastest way for beginners to master Circular Queue (Ring Buffer)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Circular Queue (Ring Buffer) over alternatives?**

Wrap a fixed array into a ring using modulo arithmetic to eliminate front-space waste with O(1) enqueue/dequeue. Inside Linear Data Structures workflows, reach for Circular Queue (Ring Buffer) whenever you see 循环队列, Circular Queue (Ring Buffer), circularQueue requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Circular Queue (Ring Buffer)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Circular Queue (Ring Buffer) actually used in real-world software engineering?**

As a core building block of Linear Data Structures, Circular Queue (Ring Buffer) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Circular Queue (Ring Buffer)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Linear Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

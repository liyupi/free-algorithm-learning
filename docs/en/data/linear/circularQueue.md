# Circular Queue (Ring Buffer) (循环队列)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Circular Queue (Ring Buffer) — Wrap a fixed array into a ring using modulo arithmetic to eliminate front-space waste with O(1) enqueue/dequeue. Typical complexities: Access O(1) front, Search O(n), Insert O(1), Delete O(1), Space O(k). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1)` | `O(k)` | `O(1)` |

## Intuition First

**Circular Queue (Ring Buffer)** is a foundational pillar of **Linear Data Structures**. In plain English: Wrap a fixed array into a ring using modulo arithmetic to eliminate front-space waste with O(1) enqueue/dequeue.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(1) front` | Read an element by position or key |
| Search | `O(n)` | Check membership or locate a target |
| Insert | `O(1)` | Add an item while preserving invariants |
| Delete | `O(1)` | Remove an item and restore structure |
| Space | `O(k)` | Total memory footprint |

## When to Reach for Circular Queue (Ring Buffer)

Whenever a problem mentions cues like 循环队列, Circular Queue (Ring Buffer), circularQueue, 环形队列, or your brute-force draft risks Time Limit Exceeded, check whether **Circular Queue (Ring Buffer)** eliminates the bottleneck.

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

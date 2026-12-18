# Queue (队列)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Queue is a linear data structure enforcing First-In, First-Out (FIFO) fairness: new items always enter at the rear (enqueue) and leave from the front (dequeue), both in O(1) time.

Queues power message brokers (Kafka, RabbitMQ), thread-pool task buffers, network packet pipelines, print spoolers, and Breadth-First Search (BFS).

The #1 pitfall for beginners is faking a queue with plain array shift() or pop(0), which silently degrades dequeue to O(n). Mastering true O(1) linked or circular queues unlocks real performance.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1)` | `O(n)` | `O(1)` |

![Queue Whiteboard Diagram](../../../../assets/whiteboard/queue-en.jpg)

## Understanding Queues Through a Coffee Shop Line

Picture a single-lane rope line at a busy coffee counter. New customers always join at the back (`rear`), and the barista always serves whoever has been waiting longest at the front (`front`).

A **Queue** implements that exact **FIFO (First-In, First-Out)** fairness rule: `enqueue` appends at the rear, while `dequeue` and `peek` operate at the front—all in $O(1)$ time.

## The Hidden O(n) Trap of Array shift()

A classic beginner mistake in JavaScript or Python is faking a queue with `arr.push()` and `arr.shift()` (or `list.pop(0)`). Removing index `0` from a plain contiguous array forces every remaining element to shift left one slot—turning every single dequeue into $O(n)$ and turning a linear BFS over 100,000 nodes into a slow $O(n^2)$ timeout.

![Array shift() O(n) shifting trap vs O(1) linked queue pointer advance](../../../../assets/whiteboard/queue-shift-trap-en.jpg)

Real $O(1)$ queues take one of two routes: a **Linked Queue** with `head` and `tail` pointers (zero shifting, unbounded growth) or a **Circular Array Queue** advancing indices via modulo arithmetic (zero shifting plus top CPU cache locality—covered in depth in [Circular Queue](https://algo.codefather.cn/en/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)).

| Operation | True Queue Mechanics (Linked / Circular) | Time Complexity |
| --- | --- | --- |
| `enqueue(x)` | Append at `tail` and advance rear pointer | $O(1)$ |
| `dequeue()` | Remove `head` element and advance front pointer | $O(1)$ |
| `peek()` | Inspect `head` element without removal | $O(1)$ |
| `isEmpty()` | Check whether count equals 0 | $O(1)$ |
| Search middle item | Scan sequentially from front to rear | $O(n)$ |
| Anti-pattern `arr.shift()` | Pop index 0 and shift all remaining elements | $O(n)$ (avoid!) |

## Real-World Engineering Applications

Message brokers like **Kafka, RabbitMQ, and RocketMQ** place durable FIFO queues between traffic spikes and databases, absorbing sudden bursts in $O(1)$ while downstream workers drain messages at a safe steady pace.

Thread pools (Java `ThreadPoolExecutor`) and Go buffered `channel`s queue incoming jobs whenever workers are saturated. In algorithms, queues drive [Breadth-First Search (BFS)](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), guaranteeing shortest unweighted paths by expanding nodes strictly layer by layer.

![BFS ripples outward level-by-level using a FIFO queue](../../../../assets/whiteboard/bfs-en.jpg)

OS network buffers, disk I/O schedulers, and printer spoolers also rely on FIFO queues to ensure fairness without starvation.

## Queue vs. Stack and Deque

Swapping a [Stack](https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for a Queue transforms DFS into BFS overnight. Review full trade-offs in [Stack vs. Queue](https://algo.codefather.cn/en/compare/stack-vs-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [BFS vs. DFS](https://algo.codefather.cn/en/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Whenever you need $O(1)$ additions or removals at *both* ends, upgrade to a [Deque](https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On: True O(1) Linked Queue & Two-Stack Queue

### 1. O(1) Linked Queue With Head & Tail Pointers

Watch the two edge cases: inserting into an empty queue sets both `head` and `tail` to the new node, and dequeuing the final node resets `tail` back to `null`.

#### 💻 True O(1) Linked Queue

<details open>
<summary><b>Python</b></summary>

```python
class QNode:
    def __init__(self, val):
        self.val = val
        self.next = None


class LinkedQueue:
    def __init__(self):
        self.head = None
        self.tail = None
        self.size = 0

    def enqueue(self, val) -> None:
        node = QNode(val)
        if not self.tail:
            self.head = self.tail = node
        else:
            self.tail.next = node
            self.tail = node
        self.size += 1

    def dequeue(self):
        if not self.head:
            raise IndexError("空队列无法出队")
        val = self.head.val
        self.head = self.head.next
        if not self.head:
            self.tail = None
        self.size -= 1
        return val

    def peek(self):
        if not self.head:
            raise IndexError("空队列无法查看队头")
        return self.head.val
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class QNode {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class LinkedQueue {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  // O(1) 队尾入队
  enqueue(val) {
    const node = new QNode(val);
    if (!this.tail) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.size++;
  }

  // O(1) 队头出队，彻底告别 arr.shift() 的 O(n) 搬移
  dequeue() {
    if (!this.head) throw new Error("空队列无法出队");
    const val = this.head.val;
    this.head = this.head.next;
    if (!this.head) this.tail = null; // 删掉最后一个节点时同步重置 tail
    this.size--;
    return val;
  }

  peek() {
    if (!this.head) throw new Error("空队列无法查看队头");
    return this.head.val;
  }

  isEmpty() {
    return this.size === 0;
  }
}

// 运行演示与自测
const q = new LinkedQueue();
q.enqueue("订单A");
q.enqueue("订单B");
q.enqueue("订单C");
const first = q.dequeue();
const second = q.dequeue();
q.enqueue("订单D");
const third = q.dequeue();
const fourth = q.dequeue();
console.log("依次出队:", [first, second, third, fourth], "已空:", q.isEmpty());
console.log(first === "订单A" && fourth === "订单D" && q.isEmpty() ? "✅ O(1) 链式队列运行通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class QNode<T> {
  public next: QNode<T> | null = null;
  constructor(public val: T) {}
}

class LinkedQueue<T> {
  private head: QNode<T> | null = null;
  private tail: QNode<T> | null = null;
  public size = 0;

  enqueue(val: T): void {
    const node = new QNode<T>(val);
    if (!this.tail) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.size++;
  }

  dequeue(): T {
    if (!this.head) throw new Error("Queue is empty");
    const val = this.head.val;
    this.head = this.head.next;
    if (!this.head) this.tail = null;
    this.size--;
    return val;
  }

  peek(): T {
    if (!this.head) throw new Error("Queue is empty");
    return this.head.val;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LinkedQueue<T> {
    private static class Node<T> {
        T val;
        Node<T> next;
        Node(T val) { this.val = val; }
    }

    private Node<T> head, tail;
    private int size = 0;

    public void enqueue(T val) {
        Node<T> node = new Node<>(val);
        if (tail == null) {
            head = tail = node;
        } else {
            tail.next = node;
            tail = node;
        }
        size++;
    }

    public T dequeue() {
        if (head == null) throw new IllegalStateException("Queue is empty");
        T val = head.val;
        head = head.next;
        if (head == null) tail = null;
        size--;
        return val;
    }

    public T peek() {
        if (head == null) throw new IllegalStateException("Queue is empty");
        return head.val;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stdexcept>

template <typename T>
class LinkedQueue {
    struct Node {
        T val;
        Node* next = nullptr;
        explicit Node(const T& v) : val(v) {}
    };

    Node* head = nullptr;
    Node* tail = nullptr;
    int count = 0;

public:
    ~LinkedQueue() {
        while (head) dequeue();
    }

    void enqueue(const T& val) {
        Node* node = new Node(val);
        if (!tail) {
            head = tail = node;
        } else {
            tail->next = node;
            tail = node;
        }
        ++count;
    }

    T dequeue() {
        if (!head) throw std::underflow_error("Queue is empty");
        Node* old = head;
        T val = old->val;
        head = head->next;
        if (!head) tail = nullptr;
        delete old;
        --count;
        return val;
    }

    bool empty() const { return count == 0; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "errors"

type qNode struct {
	val  int
	next *qNode
}

type LinkedQueue struct {
	head *qNode
	tail *qNode
	size int
}

func (q *LinkedQueue) Enqueue(val int) {
	node := &qNode{val: val}
	if q.tail == nil {
		q.head = node
		q.tail = node
	} else {
		q.tail.next = node
		q.tail = node
	}
	q.size++
}

func (q *LinkedQueue) Dequeue() (int, error) {
	if q.head == nil {
		return 0, errors.New("queue is empty")
	}
	val := q.head.val
	q.head = q.head.next
	if q.head == nil {
		q.tail = nil
	}
	q.size--
	return val, nil
}
```

</details>


### 2. Classic Interview Design: Queue Using Two Stacks (LC 232)

Push incoming items onto `inStack`. When `outStack` is empty on a dequeue or peek, pour every item from `inStack` into `outStack`—reversing LIFO twice produces FIFO order! Because each element moves across the two stacks at most once, every operation achieves **amortized $O(1)$** time.

![Two-stack lazy pour turning LIFO twice into amortized O(1) FIFO](../../../../assets/whiteboard/queue-two-stacks-en.jpg)

#### 💻 Classic Interview: Amortized O(1) Queue via Two Stacks

<details open>
<summary><b>Python</b></summary>

```python
class MyQueueByStacks:
    def __init__(self):
        self.in_stack = []
        self.out_stack = []

    def _pour_if_needed(self) -> None:
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())

    def enqueue(self, val) -> None:
        self.in_stack.append(val)

    def dequeue(self):
        self._pour_if_needed()
        if not self.out_stack:
            raise IndexError("队列为空")
        return self.out_stack.pop()

    def peek(self):
        self._pour_if_needed()
        return self.out_stack[-1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyQueueByStacks {
  constructor() {
    this.inStack = [];  // 专管入队
    this.outStack = []; // 专管出队
  }

  // 仅当 outStack 为空时，一次性把 inStack 全倒过去，保证 FIFO 顺序与均摊 O(1)
  _pourIfNeeded() {
    if (this.outStack.length === 0) {
      while (this.inStack.length > 0) {
        this.outStack.push(this.inStack.pop());
      }
    }
  }

  enqueue(val) {
    this.inStack.push(val);
  }

  dequeue() {
    this._pourIfNeeded();
    if (this.outStack.length === 0) throw new Error("队列为空");
    return this.outStack.pop();
  }

  peek() {
    this._pourIfNeeded();
    return this.outStack[this.outStack.length - 1];
  }

  isEmpty() {
    return this.inStack.length === 0 && this.outStack.length === 0;
  }
}

// 运行演示与自测（交叉入队出队检验保序能力）
const q = new MyQueueByStacks();
q.enqueue(1);
q.enqueue(2);
const a = q.dequeue(); // 触发倒栈，弹出 1
q.enqueue(3);          // 3 留在 inStack，绝不能提前压到 outStack 里的 2 上面
const b = q.dequeue(); // 弹出 2
const c = q.dequeue(); // outStack 空了再倒 3，弹出 3
console.log("交叉出队顺序:", [a, b, c], "已空:", q.isEmpty());
console.log(a === 1 && b === 2 && c === 3 && q.isEmpty() ? "✅ 双栈队列保序测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyQueueByStacks<T> {
  private inStack: T[] = [];
  private outStack: T[] = [];

  private pourIfNeeded(): void {
    if (this.outStack.length === 0) {
      while (this.inStack.length > 0) {
        this.outStack.push(this.inStack.pop() as T);
      }
    }
  }

  enqueue(val: T): void {
    this.inStack.push(val);
  }

  dequeue(): T {
    this.pourIfNeeded();
    if (this.outStack.length === 0) throw new Error("Queue is empty");
    return this.outStack.pop() as T;
  }

  peek(): T {
    this.pourIfNeeded();
    return this.outStack[this.outStack.length - 1];
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class MyQueueByStacks {
    private final Deque<Integer> inStack = new ArrayDeque<>();
    private final Deque<Integer> outStack = new ArrayDeque<>();

    private void pourIfNeeded() {
        if (outStack.isEmpty()) {
            while (!inStack.isEmpty()) outStack.push(inStack.pop());
        }
    }

    public void enqueue(int val) {
        inStack.push(val);
    }

    public int dequeue() {
        pourIfNeeded();
        return outStack.pop();
    }

    public int peek() {
        pourIfNeeded();
        return outStack.peek();
    }

    public boolean isEmpty() {
        return inStack.isEmpty() && outStack.isEmpty();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stack>

class MyQueueByStacks {
    std::stack<int> inStack, outStack;

    void pourIfNeeded() {
        if (outStack.empty()) {
            while (!inStack.empty()) {
                outStack.push(inStack.top());
                inStack.pop();
            }
        }
    }

public:
    void enqueue(int val) { inStack.push(val); }

    int dequeue() {
        pourIfNeeded();
        int val = outStack.top();
        outStack.pop();
        return val;
    }

    int peek() {
        pourIfNeeded();
        return outStack.top();
    }

    bool empty() const { return inStack.empty() && outStack.empty(); }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type MyQueueByStacks struct {
	inStack  []int
	outStack []int
}

func (q *MyQueueByStacks) pourIfNeeded() {
	if len(q.outStack) == 0 {
		for len(q.inStack) > 0 {
			n := len(q.inStack) - 1
			q.outStack = append(q.outStack, q.inStack[n])
			q.inStack = q.inStack[:n]
		}
	}
}

func (q *MyQueueByStacks) Enqueue(val int) {
	q.inStack = append(q.inStack, val)
}

func (q *MyQueueByStacks) Dequeue() int {
	q.pourIfNeeded()
	n := len(q.outStack) - 1
	val := q.outStack[n]
	q.outStack = q.outStack[:n]
	return val
}
```

</details>


## Queue Variants & What to Learn Next

1. Continue immediately to [Deque](https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Circular Queue](https://algo.codefather.cn/en/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Apply your FIFO queue directly to [Breadth-First Search (BFS)](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and solve [Binary Tree Level Order Traversal](https://algo.codefather.cn/en/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) plus [Rotting Oranges](https://algo.codefather.cn/en/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#102 Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) (Medium)
- [#994 Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) (Medium)
- [#200 Number of Islands](https://leetcode.com/problems/number-of-islands/) (Medium)
- [#207 Course Schedule](https://leetcode.com/problems/course-schedule/) (Medium)

## Frequently Asked Questions

**Q: JavaScript has no built-in Queue class—how do I write a true O(1) queue in interviews?**

For one-shot interview BFS, a plain array with a monotonically advancing head index (q[head++]) gives two-line O(1) performance. For long-lived services, use a linked queue or circular ring buffer so dequeued slots get reclaimed.

**Q: Why do interviewers frequently ask 'Implement Queue using Stacks' and vice versa?**

They test whether you truly grasp LIFO vs. FIFO, handle state invariants cleanly (lazy pouring only when outStack is empty), and reason rigorously about amortized O(1) complexity.

**Q: How do Queue, Deque, Circular Queue, and Priority Queue differ?**

A regular Queue is FIFO (rear in, front out); a Deque supports O(1) operations at both ends; a Circular Queue implements a fixed-capacity queue inside a wrapping ring array; a Priority Queue dequeues the highest-priority element in O(log n) regardless of arrival order.

**Q: Why do production backend systems prefer bounded queues with backpressure over unbounded queues?**

Unbounded queues absorb traffic silently until RAM runs out and crashes the process. Bounded queues enforce backpressure—rejecting, shedding, or throttling excess load to keep the core service healthy.

**Q: Which Queue implementations should I pick in Java?**

For single-threaded code and interviews, choose ArrayDeque for top cache performance. For concurrent producer-consumer pipelines, use bounded ArrayBlockingQueue, LinkedBlockingQueue, or lock-free ConcurrentLinkedQueue.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

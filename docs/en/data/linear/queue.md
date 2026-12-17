# Queue (队列)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Queue — First-In First-Out (FIFO) container powering BFS level-order traversal and task queues. Typical complexities: Access O(1) front, Search O(n), Insert O(1), Delete O(1), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1)` | `O(n)` | `O(1)` |

## A Bubble-Tea Checkout Line

A Queue works like a checkout line: **First-In, First-Out (FIFO)**. Newcomers join at the rear (`enqueue`) and leave from the front (`dequeue`) in $O(1)$.

## Step-by-Step Head-Pointer Trace

Starting with `q = ["Task-1", "Task-2", "Task-3"]` and `head = 0`, push `"Task-4"` and dequeue using `q[head++]`:

| Step | Action | `head` | Output |
| --- | --- | --- | --- |
| Enqueue | Append `"Task-4"` | `0` | — |
| Dequeue 1 | Read `q[0]`, `head++` | `1` | `"Task-1"` |
| Dequeue 2 | Read `q[1]`, `head++` | `2` | `"Task-2"` |
| Dequeue 3–4 | Read `q[2]`, `q[3]` | `4` (done) | `"Task-3"`, `"Task-4"` |

## Watch Out for `Array.shift()` in JavaScript

Calling `Array.shift()` in JS (or `list.pop(0)` in Python) shifts every remaining item left in $O(n)$, degrading BFS to $O(V^2)$! Using a `head` cursor, a ring buffer, or Python's `collections.deque` keeps every dequeue strictly $O(1)$.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
# 使用列表实现队列
class Queue:
    def __init__(self):
        self.items = []
    
    # 入队操作 - O(1)
    def enqueue(self, item):
        self.items.append(item)
    
    # 出队操作 - O(n)，因为需要移动列表中的所有元素
    def dequeue(self):
        if self.is_empty():
            return "队列为空"
        return self.items.pop(0)
    
    # 查看队首元素而不移除 - O(1)
    def front(self):
        if self.is_empty():
            return "队列为空"
        return self.items[0]
    
    # 检查队列是否为空 - O(1)
    def is_empty(self):
        return len(self.items) == 0
    
    # 获取队列的大小 - O(1)
    def size(self):
        return len(self.items)
    
    # 清空队列 - O(1)
    def clear(self):
        self.items = []
        
# 使用例子
queue = Queue()
queue.enqueue("编")
queue.enqueue("程")
queue.enqueue("导")
print("队首元素:", queue.front())  # 输出: 队首元素: 编
print("出队:", queue.dequeue())  # 输出: 出队: 编
print("是否为空:", queue.is_empty())  # 输出: 是否为空: False
print("队列大小:", queue.size())  # 输出: 队列大小: 2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 使用数组实现队列
class Queue {
  constructor() {
    this.items = [];
  }
  
  // 入队操作 - O(1)
  enqueue(element) {
    this.items.push(element);
  }
  
  // 出队操作 - O(1)
  dequeue() {
    if (this.isEmpty()) {
      return "队列为空";
    }
    return this.items.shift();
  }
  
  // 查看队首元素而不移除 - O(1)
  front() {
    if (this.isEmpty()) {
      return "队列为空";
    }
    return this.items[0];
  }
  
  // 检查队列是否为空 - O(1)
  isEmpty() {
    return this.items.length === 0;
  }
  
  // 获取队列的大小 - O(1)
  size() {
    return this.items.length;
  }
  
  // 清空队列 - O(1)
  clear() {
    this.items = [];
  }
}

// 使用例子
const queue = new Queue();
queue.enqueue("编");
queue.enqueue("程");
queue.enqueue("导");
queue.enqueue("航");
console.log("队首元素:", queue.front()); // 输出: 队首元素: 编
console.log("出队:", queue.dequeue()); // 输出: 出队: 编
console.log("是否为空:", queue.isEmpty()); // 输出: 是否为空: false
console.log("队列大小:", queue.size()); // 输出: 队列大小: 2
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Queue
// 使用数组实现队列
class Queue {
  constructor() {
    this.items = [];
  }
  
  // 入队操作 - O(1)
  enqueue(element) {
    this.items.push(element);
  }
  
  // 出队操作 - O(1)
  dequeue() {
    if (this.isEmpty()) {
      return "队列为空";
    }
    return this.items.shift();
  }
  
  // 查看队首元素而不移除 - O(1)
  front() {
    if (this.isEmpty()) {
      return "队列为空";
    }
    return this.items[0];
  }
  
  // 检查队列是否为空 - O(1)
  isEmpty() {
    return this.items.length === 0;
  }
  
  // 获取队列的大小 - O(1)
  size() {
    return this.items.length;
  }
  
  // 清空队列 - O(1)
  clear() {
    this.items = [];
  }
}

// 使用例子
const queue = new Queue();
queue.enqueue("编");
queue.enqueue("程");
queue.enqueue("导");
queue.enqueue("航");
console.log("队首元素:", queue.front()); // 输出: 队首元素: 编
console.log("出队:", queue.dequeue()); // 输出: 出队: 编
console.log("是否为空:", queue.isEmpty()); // 输出: 是否为空: false
console.log("队列大小:", queue.size()); // 输出: 队列大小: 2
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.NoSuchElementException;

// 使用数组实现队列
public class Queue<T> {
    private Object[] elements;
    private int front = 0;
    private int rear = -1;
    private int size = 0;
    private static final int DEFAULT_CAPACITY = 10;
    
    public Queue() {
        elements = new Object[DEFAULT_CAPACITY];
    }
    
    // 入队操作 - O(1)，考虑扩容则为均摊O(1)
    public void enqueue(T element) {
        ensureCapacity();
        rear = (rear + 1) % elements.length;
        elements[rear] = element;
        size++;
    }
    
    // 出队操作 - O(1)
    @SuppressWarnings("unchecked")
    public T dequeue() {
        if (isEmpty()) {
            throw new NoSuchElementException("队列为空");
        }
        T element = (T) elements[front];
        elements[front] = null;
        front = (front + 1) % elements.length;
        size--;
        return element;
    }
    
    // 查看队首元素而不移除 - O(1)
    @SuppressWarnings("unchecked")
    public T front() {
        if (isEmpty()) {
            throw new NoSuchElementException("队列为空");
        }
        return (T) elements[front];
    }
    
    // 检查队列是否为空 - O(1)
    public boolean isEmpty() {
        return size == 0;
    }
    
    // 获取队列的大小 - O(1)
    public int size() {
        return size;
    }
    
    // 清空队列 - O(n)
    public void clear() {
        for (int i = 0; i < elements.length; i++) {
            elements[i] = null;
        }
        front = 0;
        rear = -1;
        size = 0;
    }
    
    // 确保容量足够，如果不够则扩容
    private void ensureCapacity() {
        if (size == elements.length) {
            int newCapacity = elements.length * 2;
            Object[] newElements = new Object[newCapacity];
            
            for (int i = 0; i < size; i++) {
                newElements[i] = elements[(front + i) % elements.length];
            }
            
            elements = newElements;
            front = 0;
            rear = size - 1;
        }
    }
}

// 使用例子
class QueueExample {
    public static void main(String[] args) {
        Queue<String> queue = new Queue<>();
        queue.enqueue("编");
        queue.enqueue("程");
        queue.enqueue("导");
        System.out.println("队首元素: " + queue.front()); // 输出: 队首元素: 编
        System.out.println("出队: " + queue.dequeue()); // 输出: 出队: 编
        System.out.println("队列大小: " + queue.size()); // 输出: 队列大小: 2
        System.out.println("是否为空: " + queue.isEmpty()); // 输出: 是否为空: false
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <stdexcept>

template <typename T>
class Queue {
private:
    std::vector<T> items;
    
public:
    // 入队
    void enqueue(T item) {
        items.push_back(item);
    }
    
    // 出队
    T dequeue() {
        if (isEmpty()) {
            throw std::runtime_error("队列为空");
        }
        T item = items.front();
        items.erase(items.begin());
        return item;
    }
    
    // 查看队头
    T front() {
        if (isEmpty()) {
            throw std::runtime_error("队列为空");
        }
        return items.front();
    }
    
    // 判断队列是否为空
    bool isEmpty() {
        return items.empty();
    }
    
    // 获取队列大小
    size_t size() {
        return items.size();
    }
};

int main() {
    Queue<int> queue;
    
    queue.enqueue(10);
    queue.enqueue(20);
    queue.enqueue(30);
    
    std::cout << "队头元素: " << queue.front() << std::endl; // 输出: 10
    std::cout << "出队的元素: " << queue.dequeue() << std::endl; // 输出: 10
    std::cout << "队列大小: " << queue.size() << std::endl; // 输出: 2
    std::cout << "队列是否为空: " << (queue.isEmpty() ? "是" : "否") << std::endl; // 输出: 否
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "errors"
    "fmt"
)

// Queue 结构体
type Queue struct {
    items []interface{}
}

// 创建新队列
func NewQueue() *Queue {
    return &Queue{
        items: []interface{}{},
    }
}

// Enqueue 入队
func (q *Queue) Enqueue(item interface{}) {
    q.items = append(q.items, item)
}

// Dequeue 出队
func (q *Queue) Dequeue() (interface{}, error) {
    if q.IsEmpty() {
        return nil, errors.New("队列为空")
    }
    
    item := q.items[0]
    q.items = q.items[1:]
    return item, nil
}

// Front 查看队头
func (q *Queue) Front() (interface{}, error) {
    if q.IsEmpty() {
        return nil, errors.New("队列为空")
    }
    
    return q.items[0], nil
}

// IsEmpty 判断队列是否为空
func (q *Queue) IsEmpty() bool {
    return len(q.items) == 0
}

// Size 获取队列大小
func (q *Queue) Size() int {
    return len(q.items)
}

func main() {
    queue := NewQueue()
    
    queue.Enqueue(10)
    queue.Enqueue(20)
    queue.Enqueue(30)
    
    front, _ := queue.Front()
    fmt.Println("队头元素:", front) // 输出: 10
    
    dequeued, _ := queue.Dequeue()
    fmt.Println("出队的元素:", dequeued) // 输出: 10
    
    fmt.Println("队列大小:", queue.Size()) // 输出: 2
    fmt.Println("队列是否为空:", queue.IsEmpty()) // 输出: false
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define MAX_SIZE 100

typedef struct {
    int items[MAX_SIZE];
    int front;
    int rear;
    int size;
} Queue;

// 初始化队列
void initialize(Queue *queue) {
    queue->front = 0;
    queue->rear = 0;
    queue->size = 0;
}

// 判断队列是否为空
bool isEmpty(Queue *queue) {
    return queue->size == 0;
}

// 判断队列是否已满
bool isFull(Queue *queue) {
    return queue->size == MAX_SIZE;
}

// 获取队列大小
int size(Queue *queue) {
    return queue->size;
}

// 入队
void enqueue(Queue *queue, int item) {
    if (isFull(queue)) {
        printf("队列已满，无法入队\n");
        return;
    }
    
    queue->items[queue->rear] = item;
    queue->rear = (queue->rear + 1) % MAX_SIZE; // 循环队列
    queue->size++;
}

// 出队
int dequeue(Queue *queue) {
    if (isEmpty(queue)) {
        printf("队列为空，无法出队\n");
        return -1;
    }
    
    int item = queue->items[queue->front];
    queue->front = (queue->front + 1) % MAX_SIZE; // 循环队列
    queue->size--;
    return item;
}

// 查看队头元素
int front(Queue *queue) {
    if (isEmpty(queue)) {
        printf("队列为空，无法查看队头\n");
        return -1;
    }
    
    return queue->items[queue->front];
}

int main() {
    Queue queue;
    initialize(&queue);
    
    enqueue(&queue, 10);
    enqueue(&queue, 20);
    enqueue(&queue, 30);
    
    printf("队头元素: %d\n", front(&queue)); // 输出: 10
    printf("出队的元素: %d\n", dequeue(&queue)); // 输出: 10
    printf("队列大小: %d\n", size(&queue)); // 输出: 2
    printf("队列是否为空: %s\n", isEmpty(&queue) ? "是" : "否"); // 输出: 否
    
    return 0;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Queue?**

Queue operates in O(1) time and O(n) space.

**Q: What is the fastest way for beginners to master Queue?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Queue over alternatives?**

First-In First-Out (FIFO) container powering BFS level-order traversal and task queues. Inside Linear Data Structures workflows, reach for Queue whenever you see 队列, Queue, queue requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Queue?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Queue actually used in real-world software engineering?**

As a core building block of Linear Data Structures, Queue powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Queue?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Linear Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

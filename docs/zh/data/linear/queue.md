# 队列 (Queue)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

队列（Queue），先进先出（FIFO）排队模型，队尾入队、队头出队均为 O(1)，BFS 广搜与消息队列的核心载体。它的典型操作复杂度为访问 O(1) front、查找 O(n)、插入 O(1)、删除 O(1)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1)` | `O(n)` | `O(1)` |

## 奶茶店门口的排队规矩

周末鱼皮去热门奶茶店买奶茶，店门口拉了两条隔离带。最先到的人排在队头，点完单拿到奶茶就先走；新来的顾客只能老老实实排在队尾等着。

队列（Queue）就是把这套排队秩序搬进了代码里，守的是「**先进先出（FIFO）**」的规矩。新元素从队尾加入（入队 `enqueue`），最早进来的老元素从队头离开（出队 `dequeue`），绝不插队。

## 手算队头指针怎么出队

假设队列里已经有三个待办任务 `["Task-1", "Task-2", "Task-3"]`，我们准备一个游标下标 `head = 0` 指着队头，再新加一个 `"Task-4"` 进来，看看出队怎么走。

| 步骤 | 执行动作 | `head` 位置 | 拿到的元素 |
| --- | --- | --- | --- |
| 初始入队 | 队尾追加 `"Task-4"` | `0` | 尚未出队 |
| 第 1 次出队 | 读 `q[0]`，`head` 加 `1` | `1` | `"Task-1"` |
| 第 2 次出队 | 读 `q[1]`，`head` 加 `1` | `2` | `"Task-2"` |
| 第 3–4 次出队 | 依次读 `q[2]`、`q[3]` | `4`（队列清空） | `"Task-3"`、`"Task-4"` |

数组里原来的元素压根没挪过半步，单靠 `head++` 往前挪一格，就顺顺当当完成了 $O(1)$ 出队。

## 别踩 JS 里的出队性能坑

不少同学在 JavaScript 里写广度优先搜索（BFS）时，图省事直接调用 `queue.shift()` 出队，或者在 Python 里拿普通列表写 `list.pop(0)`。

**坑就在这里，`Array.shift()` 每删一次队头，都要把后面所有元素整体往前搬一格，单次耗时是 $O(n)$！**

一旦队列塞进 10 万个节点，程序就会悄悄退化成 $O(n^2)$ 直接超时。刷题时在 JS/TS 里用刚才演示的 `head` 游标指针，或者在 Python 里换用 `collections.deque`，就能稳稳守住 $O(1)$ 出队。像消息队列削峰填谷、任务调度和按层扩散的 BFS，全靠队列维持先来后到的秩序。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 队列 的时间和空间复杂度分别是多少？**

队列 的核心时间复杂度为 O(1)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 队列？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 队列？**

先进先出（FIFO）排队模型，队尾入队、队头出队均为 O(1)，BFS 广搜与消息队列的核心载体。在线性结构相关的刷题或工程研发中，当你遇到与 队列、Queue、queue 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，队列 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 队列 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 队列 在真实后端或前端软件工程中有哪些应用？**

作为线性结构中的基础构建模块，队列 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 队列 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「线性结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

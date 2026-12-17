# Deque (双端队列)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Deque — Double-ended queue allowing O(1) push and pop at both ends — foundation of Monotonic Queue. Typical complexities: Access O(1) ends, Search O(n), Insert O(1), Delete O(1), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1)` | `O(n)` | `O(1)` |

## When One Entry and One Exit Are Not Enough

Imagine Yupi designing a multi-threaded task scheduler. Normal jobs queue up at the back and run from the front. Soon two new needs show up: urgent alerts must jump straight to the front, and idle worker threads want to "steal" waiting jobs from the **back** of a busy thread's queue to avoid front-end contention.

A stack only works at one end, and a standard queue only pushes at the back and pops at the front. Neither fits.

## Opening Both Doors in O(1)

A **Deque** (Double-Ended Queue, pronounced "deck") opens both ends for full $O(1)$ insertion and removal: `pushFront`, `popFront`, `pushBack`, and `popBack`.

**It subsumes both stacks and queues in one structure**, acting as a queue when you push back and pop front, or as a stack when you push and pop on the same end.

Under the hood, a deque is built either with a doubly linked list or, more commonly in production, a circular dynamic array or chunked array (such as Java's `ArrayDeque`, Python's `collections.deque`, and C++ `std::deque`) for much better CPU cache locality.

## 5-Step Trace on Both Ends

Start with an empty deque `[]`:
1. `pushBack(10)` -> `[10]`
2. `pushBack(20)` -> `[10, 20]`
3. `pushFront(5)` (urgent alert cuts to the front) -> `[5, 10, 20]`
4. `popBack()` (idle thread steals `20`) -> returns `20`, deque is `[5, 10]`
5. `popFront()` (main worker runs `5`) -> returns `5`, deque is `[10]`

Every operation touches only an endpoint in $O(1)$ without shifting middle elements.

## Monotonic Queue Power and Pitfalls

In coding interviews, deques power the **Monotonic Queue** pattern for Sliding Window Maximum (LC 239): pop smaller useless elements from the back while expiring out-of-window indices from the front, keeping the window maximum at the front in $O(n)$ total time.

Watch one huge performance trap: never simulate a deque with Python `list.pop(0)` or JavaScript `array.shift()`/`unshift()`, because shifting all elements turns $O(1)$ into $O(n)$! Use `collections.deque` in Python, `ArrayDeque` in Java, or a lightweight circular array in JavaScript, and always check for emptiness before popping.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

# 创建双端队列
deque_obj = deque()

# 在前端添加元素
deque_obj.appendleft(10)
deque_obj.appendleft(20)

# 在后端添加元素
deque_obj.append(30)
deque_obj.append(40)

print("双端队列:", list(deque_obj))  # 输出: [20, 10, 30, 40]

# 查看前端元素（不移除）
first = deque_obj[0]
print("前端元素:", first)  # 输出: 20

# 查看后端元素（不移除）
last = deque_obj[-1]
print("后端元素:", last)  # 输出: 40

# 从前端移除元素
removed_first = deque_obj.popleft()
print("从前端移除:", removed_first)  # 输出: 20

# 从后端移除元素
removed_last = deque_obj.pop()
print("从后端移除:", removed_last)  # 输出: 40

print("最终双端队列:", list(deque_obj))  # 输出: [10, 30]

# 自定义双端队列实现
class MyDeque:
    def __init__(self):
        self.items = []
    
    def add_first(self, item):
        self.items.insert(0, item)
    
    def add_last(self, item):
        self.items.append(item)
    
    def remove_first(self):
        if self.is_empty():
            return None
        return self.items.pop(0)
    
    def remove_last(self):
        if self.is_empty():
            return None
        return self.items.pop()
    
    def peek_first(self):
        if self.is_empty():
            return None
        return self.items[0]
    
    def peek_last(self):
        if self.is_empty():
            return None
        return self.items[-1]
    
    def is_empty(self):
        return len(self.items) == 0
    
    def size(self):
        return len(self.items)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 双端队列实现
 */
class Deque {
  constructor() {
    this.items = {}; // 使用对象存储元素
    this.frontIndex = 0; // 前端指针
    this.backIndex = 0;  // 后端指针
  }
  
  // 在队列前端添加元素
  addFront(element) {
    // 减少前端索引
    this.frontIndex--;
    // 在前端位置添加新元素
    this.items[this.frontIndex] = element;
  }
  
  // 在队列后端添加元素
  addBack(element) {
    // 在后端位置添加新元素
    this.items[this.backIndex] = element;
    // 增加后端索引
    this.backIndex++;
  }
  
  // 从队列前端移除元素
  removeFront() {
    // 如果队列为空
    if (this.isEmpty()) {
      return undefined;
    }
    
    // 获取前端元素
    const result = this.items[this.frontIndex];
    // 删除前端元素
    delete this.items[this.frontIndex];
    // 增加前端索引
    this.frontIndex++;
    
    return result;
  }
  
  // 从队列后端移除元素
  removeBack() {
    // 如果队列为空
    if (this.isEmpty()) {
      return undefined;
    }
    
    // 减少后端索引
    this.backIndex--;
    // 获取后端元素
    const result = this.items[this.backIndex];
    // 删除后端元素
    delete this.items[this.backIndex];
    
    return result;
  }
  
  // 查看队列前端元素
  peekFront() {
    // 如果队列为空
    if (this.isEmpty()) {
      return undefined;
    }
    
    return this.items[this.frontIndex];
  }
  
  // 查看队列后端元素
  peekBack() {
    // 如果队列为空
    if (this.isEmpty()) {
      return undefined;
    }
    
    return this.items[this.backIndex - 1];
  }
  
  // 检查队列是否为空
  isEmpty() {
    return this.size() === 0;
  }
  
  // 获取队列大小
  size() {
    return this.backIndex - this.frontIndex;
  }
  
  // 清空队列
  clear() {
    this.items = {};
    this.frontIndex = 0;
    this.backIndex = 0;
  }
  
  // 转换为数组
  toArray() {
    const array = [];
    for (let i = this.frontIndex; i < this.backIndex; i++) {
      array.push(this.items[i]);
    }
    return array;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Deque
/**
 * 双端队列实现
 */
class Deque {
  constructor() {
    this.items = {}; // 使用对象存储元素
    this.frontIndex = 0; // 前端指针
    this.backIndex = 0;  // 后端指针
  }
  
  // 在队列前端添加元素
  addFront(element) {
    // 减少前端索引
    this.frontIndex--;
    // 在前端位置添加新元素
    this.items[this.frontIndex] = element;
  }
  
  // 在队列后端添加元素
  addBack(element) {
    // 在后端位置添加新元素
    this.items[this.backIndex] = element;
    // 增加后端索引
    this.backIndex++;
  }
  
  // 从队列前端移除元素
  removeFront() {
    // 如果队列为空
    if (this.isEmpty()) {
      return undefined;
    }
    
    // 获取前端元素
    const result = this.items[this.frontIndex];
    // 删除前端元素
    delete this.items[this.frontIndex];
    // 增加前端索引
    this.frontIndex++;
    
    return result;
  }
  
  // 从队列后端移除元素
  removeBack() {
    // 如果队列为空
    if (this.isEmpty()) {
      return undefined;
    }
    
    // 减少后端索引
    this.backIndex--;
    // 获取后端元素
    const result = this.items[this.backIndex];
    // 删除后端元素
    delete this.items[this.backIndex];
    
    return result;
  }
  
  // 查看队列前端元素
  peekFront() {
    // 如果队列为空
    if (this.isEmpty()) {
      return undefined;
    }
    
    return this.items[this.frontIndex];
  }
  
  // 查看队列后端元素
  peekBack() {
    // 如果队列为空
    if (this.isEmpty()) {
      return undefined;
    }
    
    return this.items[this.backIndex - 1];
  }
  
  // 检查队列是否为空
  isEmpty() {
    return this.size() === 0;
  }
  
  // 获取队列大小
  size() {
    return this.backIndex - this.frontIndex;
  }
  
  // 清空队列
  clear() {
    this.items = {};
    this.frontIndex = 0;
    this.backIndex = 0;
  }
  
  // 转换为数组
  toArray() {
    const array = [];
    for (let i = this.frontIndex; i < this.backIndex; i++) {
      array.push(this.items[i]);
    }
    return array;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class DequeExample {
    public static void main(String[] args) {
        // 使用Java标准库中的ArrayDeque
        Deque<Integer> deque = new ArrayDeque<>();
        
        // 在前端添加元素
        deque.addFirst(10);
        deque.addFirst(20);
        
        // 在后端添加元素
        deque.addLast(30);
        deque.addLast(40);
        
        System.out.println("双端队列: " + deque);  // 输出: [20, 10, 30, 40]
        System.out.println("前端元素: " + deque.peekFirst());  // 输出: 20
        System.out.println("后端元素: " + deque.peekLast());   // 输出: 40
        
        System.out.println("从前端移除: " + deque.removeFirst());  // 输出: 20
        System.out.println("从后端移除: " + deque.removeLast());   // 输出: 40
        System.out.println("队列大小: " + deque.size());  // 输出: 2
        System.out.println("最终双端队列: " + deque);  // 输出: [10, 30]
    }
}

// 自定义双端队列实现
class MyDeque<T> {
    private Node<T> head;
    private Node<T> tail;
    private int size;
    
    private static class Node<T> {
        T data;
        Node<T> prev;
        Node<T> next;
        
        Node(T data) {
            this.data = data;
        }
    }
    
    public MyDeque() {
        head = null;
        tail = null;
        size = 0;
    }
    
    // 在前端添加元素
    public void addFirst(T item) {
        Node<T> newNode = new Node<>(item);
        if (isEmpty()) {
            head = newNode;
            tail = newNode;
        } else {
            newNode.next = head;
            head.prev = newNode;
            head = newNode;
        }
        size++;
    }
    
    // 在后端添加元素
    public void addLast(T item) {
        Node<T> newNode = new Node<>(item);
        if (isEmpty()) {
            head = newNode;
            tail = newNode;
        } else {
            newNode.prev = tail;
            tail.next = newNode;
            tail = newNode;
        }
        size++;
    }
    
    // 从前端移除元素
    public T removeFirst() {
        if (isEmpty()) return null;
        
        T data = head.data;
        if (head == tail) {
            head = null;
            tail = null;
        } else {
            head = head.next;
            head.prev = null;
        }
        size--;
        return data;
    }
    
    // 从后端移除元素
    public T removeLast() {
        if (isEmpty()) return null;
        
        T data = tail.data;
        if (head == tail) {
            head = null;
            tail = null;
        } else {
            tail = tail.prev;
            tail.next = null;
        }
        size--;
        return data;
    }
    
    // 查看前端元素
    public T peekFirst() {
        return isEmpty() ? null : head.data;
    }
    
    // 查看后端元素
    public T peekLast() {
        return isEmpty() ? null : tail.data;
    }
    
    // 判断双端队列是否为空
    public boolean isEmpty() {
        return size == 0;
    }
    
    // 获取双端队列大小
    public int size() {
        return size;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <deque>

int main() {
    // 使用STL的deque
    std::deque<int> deque;
    
    // 在前端添加元素
    deque.push_front(10);
    deque.push_front(20);
    
    // 在后端添加元素
    deque.push_back(30);
    deque.push_back(40);
    
    std::cout << "前端元素: " << deque.front() << std::endl;  // 输出: 20
    std::cout << "后端元素: " << deque.back() << std::endl;   // 输出: 40
    
    // 从前端移除元素
    deque.pop_front();
    std::cout << "从前端移除后的前端元素: " << deque.front() << std::endl;  // 输出: 10
    
    // 从后端移除元素
    deque.pop_back();
    std::cout << "从后端移除后的后端元素: " << deque.back() << std::endl;   // 输出: 30
    
    std::cout << "队列大小: " << deque.size() << std::endl;  // 输出: 2
    std::cout << "队列是否为空: " << (deque.empty() ? "是" : "否") << std::endl;  // 输出: 否
    
    // 使用迭代器遍历
    std::cout << "双端队列内容: ";
    for (const auto& item : deque) {
        std::cout << item << " ";
    }
    std::cout << std::endl;  // 输出: 10 30
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "container/list"
    "fmt"
)

// 使用双向链表实现双端队列
type Deque struct {
    list *list.List
}

// 创建新的双端队列
func NewDeque() *Deque {
    return &Deque{list: list.New()}
}

// 在前端添加元素
func (d *Deque) AddFirst(value interface{}) {
    d.list.PushFront(value)
}

// 在后端添加元素
func (d *Deque) AddLast(value interface{}) {
    d.list.PushBack(value)
}

// 从前端移除元素
func (d *Deque) RemoveFirst() interface{} {
    if d.IsEmpty() {
        return nil
    }
    return d.list.Remove(d.list.Front())
}

// 从后端移除元素
func (d *Deque) RemoveLast() interface{} {
    if d.IsEmpty() {
        return nil
    }
    return d.list.Remove(d.list.Back())
}

// 查看前端元素
func (d *Deque) PeekFirst() interface{} {
    if d.IsEmpty() {
        return nil
    }
    return d.list.Front().Value
}

// 查看后端元素
func (d *Deque) PeekLast() interface{} {
    if d.IsEmpty() {
        return nil
    }
    return d.list.Back().Value
}

// 判断双端队列是否为空
func (d *Deque) IsEmpty() bool {
    return d.list.Len() == 0
}

// 获取双端队列大小
func (d *Deque) Size() int {
    return d.list.Len()
}

func main() {
    deque := NewDeque()
    
    deque.AddFirst(10)
    deque.AddFirst(20)
    deque.AddLast(30)
    deque.AddLast(40)
    
    fmt.Println("前端元素:", deque.PeekFirst())  // 输出: 20
    fmt.Println("后端元素:", deque.PeekLast())   // 输出: 40
    
    fmt.Println("从前端移除:", deque.RemoveFirst())  // 输出: 20
    fmt.Println("从后端移除:", deque.RemoveLast())   // 输出: 40
    
    fmt.Println("队列大小:", deque.Size())  // 输出: 2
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
    int array[MAX_SIZE];
    int front;
    int rear;
    int size;
} Deque;

// 初始化双端队列
void initialize(Deque* deque) {
    deque->front = 0;
    deque->rear = 0;
    deque->size = 0;
}

// 判断双端队列是否为空
bool isEmpty(Deque* deque) {
    return deque->size == 0;
}

// 判断双端队列是否已满
bool isFull(Deque* deque) {
    return deque->size == MAX_SIZE;
}

// 在前端添加元素
bool addFirst(Deque* deque, int item) {
    if (isFull(deque)) {
        return false;
    }
    
    // 前端指针向前移动（循环）
    deque->front = (deque->front - 1 + MAX_SIZE) % MAX_SIZE;
    deque->array[deque->front] = item;
    deque->size++;
    return true;
}

// 在后端添加元素
bool addLast(Deque* deque, int item) {
    if (isFull(deque)) {
        return false;
    }
    
    deque->array[deque->rear] = item;
    deque->rear = (deque->rear + 1) % MAX_SIZE;
    deque->size++;
    return true;
}

// 从前端移除元素
bool removeFirst(Deque* deque, int* result) {
    if (isEmpty(deque)) {
        return false;
    }
    
    *result = deque->array[deque->front];
    deque->front = (deque->front + 1) % MAX_SIZE;
    deque->size--;
    return true;
}

// 从后端移除元素
bool removeLast(Deque* deque, int* result) {
    if (isEmpty(deque)) {
        return false;
    }
    
    deque->rear = (deque->rear - 1 + MAX_SIZE) % MAX_SIZE;
    *result = deque->array[deque->rear];
    deque->size--;
    return true;
}

// 查看前端元素
bool peekFirst(Deque* deque, int* result) {
    if (isEmpty(deque)) {
        return false;
    }
    
    *result = deque->array[deque->front];
    return true;
}

// 查看后端元素
bool peekLast(Deque* deque, int* result) {
    if (isEmpty(deque)) {
        return false;
    }
    
    int index = (deque->rear - 1 + MAX_SIZE) % MAX_SIZE;
    *result = deque->array[index];
    return true;
}

// 获取双端队列大小
int size(Deque* deque) {
    return deque->size;
}

int main() {
    Deque deque;
    initialize(&deque);
    
    addFirst(&deque, 10);
    addFirst(&deque, 20);
    addLast(&deque, 30);
    addLast(&deque, 40);
    
    int first, last;
    peekFirst(&deque, &first);
    peekLast(&deque, &last);
    
    printf("前端元素: %d\n", first);  // 输出: 20
    printf("后端元素: %d\n", last);   // 输出: 40
    
    int removedFirst, removedLast;
    removeFirst(&deque, &removedFirst);
    removeLast(&deque, &removedLast);
    
    printf("从前端移除: %d\n", removedFirst);  // 输出: 20
    printf("从后端移除: %d\n", removedLast);   // 输出: 40
    printf("队列大小: %d\n", size(&deque));    // 输出: 2
    
    return 0;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Deque?**

Deque operates in O(1) time and O(n) space.

**Q: What is the fastest way for beginners to master Deque?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Deque over alternatives?**

Double-ended queue allowing O(1) push and pop at both ends — foundation of Monotonic Queue. Inside Linear Data Structures workflows, reach for Deque whenever you see 双端队列, Deque, deque requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Deque?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Deque actually used in real-world software engineering?**

As a core building block of Linear Data Structures, Deque powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Deque?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Linear Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

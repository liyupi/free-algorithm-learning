# 双端队列 (Deque)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

双端队列（Deque）是队头和队尾两端都支持 O(1) 插入与删除，是单调队列与工作窃取调度器的底层利器。典型操作复杂度：访问 O(1) ends、查找 O(n)、插入 O(1)、删除 O(1)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1)` | `O(n)` | `O(1)` |

## 一句话建立直觉

**双端队列**属于「线性结构」核心板块。用最通俗的话来说：队头和队尾两端都支持 O(1) 插入与删除，是单调队列与工作窃取调度器的底层利器。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **双端队列** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(1) ends` | 按位置或键读取元素 |
| 查找（Search） | `O(n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(1)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「双端队列、Deque、deque、两端队列」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **双端队列** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 双端队列 的时间和空间复杂度分别是多少？**

双端队列 的核心时间复杂度为 O(1)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 双端队列？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 双端队列？**

队头和队尾两端都支持 O(1) 插入与删除，是单调队列与工作窃取调度器的底层利器。 遇到 双端队列、Deque、deque 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 双端队列 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

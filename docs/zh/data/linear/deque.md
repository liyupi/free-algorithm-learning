# 双端队列 (Deque)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

双端队列（Deque）是队头和队尾两端都支持 O(1) 插入与删除，是单调队列与工作窃取调度器的底层利器。典型操作复杂度：访问 O(1) ends、查找 O(n)、插入 O(1)、删除 O(1)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1)` | `O(n)` | `O(1)` |

## 一句话建立直觉

**双端队列** 属于「线性结构」核心板块。用最通俗的大白话来理解，队头和队尾两端都支持 O(1) 插入与删除，是单调队列与工作窃取调度器的底层利器。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **双端队列**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(1) ends` | 按位置或键读取元素 |
| 查找（Search） | `O(n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(1)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「双端队列、Deque、deque、两端队列」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **双端队列** 来打破性能瓶颈。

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

双端队列 的核心时间复杂度为 O(1)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 双端队列？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 双端队列？**

队头和队尾两端都支持 O(1) 插入与删除，是单调队列与工作窃取调度器的底层利器。在线性结构相关的刷题或工程研发中，当你遇到与 双端队列、Deque、deque 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，双端队列 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 双端队列 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 双端队列 在真实后端或前端软件工程中有哪些应用？**

作为线性结构中的基础构建模块，双端队列 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 双端队列 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「线性结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 单向链表 (Singly Linked List)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

单向链表（Singly Linked List），节点通过 next 指针串联，已知位置时 O(1) 摘插无需搬移，掌握哨兵虚拟头节点（Dummy Head）神技。它的典型操作复杂度为访问 O(n)、查找 O(n)、插入 O(1)、删除 O(1)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## 跟着纸条线索玩寻宝

鱼厂团建在公园玩寻宝，宝盒没有紧挨着排成一排，而是散落在草坪、凉亭和湖边。鱼皮每打开一个盒子，里面除了奖品 `val`，还塞着一张写着下一站位置的纸条 `next`。

单向链表（Singly Linked List）就是这么存数据的。节点可以随便落在内存的不同角落，不用提前申请一大块连续空间，彼此全靠 `next` 指针手拉手串成一条线。

## 手算一次原地反转链表

面试高频题「反转链表（LeetCode 206）」，新手最容易一改指针就把后面的节点弄丢。其实只要盯紧 `prev`、`cur`、`next` 三个变量，记住「先存下一站、调转箭头、一起前移」，拿 `1 -> 2 -> 3` 走一遍就彻底明白。

| 轮次 | 当前 `cur` | 存下 `next` 并改指针 | 反转好的前半段 |
| --- | --- | --- | --- |
| 初始 | `cur = 1` | `prev = null`，准备出发 | `null` |
| 第 1 步 | `cur = 1` | 存 `next = 2`，`1 -> null` | `1 -> null` |
| 第 2 步 | `cur = 2` | 存 `next = 3`，`2 -> 1` | `2 -> 1 -> null` |
| 第 3 步 | `cur = 3` | 存 `next = null`，`3 -> 2` | `3 -> 2 -> 1 -> null` |

循环退出时 `cur` 刚好走到 `null`，此时 `prev` 稳稳指着新表头 `3`，全程只用了 $O(n)$ 时间和 $O(1)$ 额外空间。

## 链表和数组怎么选

只要手里已经握着目标节点的前驱指针，链表插入或删除只要改两根指针，$O(1)$ 瞬间搞定，完全不用大批量搬家。

反过来，链表没法按 `[i]` 直接跳转，想找第 `k` 个节点只能从头顺藤摸瓜走 $O(n)$ 步，而且节点分散在内存各处，缓存命中率也比数组低一截。

## 写链表题的三个实用招

碰到可能删掉或换掉原头节点的题，先建一个虚拟头节点 `dummy = new Node(0, head)`，从此头节点和普通节点一视同仁，省掉一大堆边界判空。

改指针前一定先在纸上画个三节点小图再写代码。至于找链表中点、判断有没有环或者求倒数第 `k` 个节点，直接请出快慢双指针，一趟遍历就能搞定。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

# 创建链表
head = Node(10)
head.next = Node(20)
head.next.next = Node(30)

# 遍历链表
current = head
while current:
    print(current.value)
    current = current.next

# 在头部插入节点
def insert_at_head(head, value):
    new_node = Node(value)
    new_node.next = head
    return new_node

# 在尾部插入节点
def insert_at_tail(head, value):
    new_node = Node(value)
    if not head:
        return new_node
    
    current = head
    while current.next:
        current = current.next
    current.next = new_node
    return head

# 删除头节点
def delete_head(head):
    if not head:
        return None
    return head.next

# 删除尾节点
def delete_tail(head):
    if not head or not head.next:
        return None
    
    current = head
    while current.next.next:
        current = current.next
    current.next = None
    return head

# 查找节点
def search(head, value):
    current = head
    index = 0
    
    while current:
        if current.value == value:
            return index
        current = current.next
        index += 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 单向链表的实现
 */

// 链表节点类
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

// 从数组创建链表
function createLinkedList(array) {
  if (!array || array.length === 0) return null;
  
  let head = null;
  let current = null;
  
  // 遍历数组，为每个元素创建节点
  for (let i = 0; i < array.length; i++) {
    const newNode = new Node(array[i]);
    if (!head) {
      // 如果是第一个节点，设为头节点
      head = newNode;
      current = head;
    } else {
      // 否则，添加到链表末尾
      current.next = newNode;
      current = newNode;
    }
  }
  
  return head;
}

// 遍历并打印链表
function traverseLinkedList(head) {
  let current = head;
  let index = 0;
  
  console.log("链表内容:");
  while (current) {
    console.log(`索引 ${index}: ${current.value}`);
    current = current.next;
    index++;
  }
}

// 在链表头部插入节点
function insertAtHead(head, value) {
  const newNode = new Node(value);
  newNode.next = head;
  return newNode;
}

// 在链表尾部插入节点
function insertAtTail(head, value) {
  const newNode = new Node(value);
  
  // 处理空链表的情况
  if (!head) return newNode;
  
  // 找到链表的最后一个节点
  let current = head;
  while (current.next) {
    current = current.next;
  }
  
  // 在末尾添加新节点
  current.next = newNode;
  return head;
}

// 删除链表头部节点
function deleteHead(head) {
  if (!head) return null;
  
  // 保存旧头节点的值（用于显示）
  const oldHeadValue = head.value;
  
  // 将头指针更新为下一个节点
  head = head.next;
  console.log(`已删除头节点: ${oldHeadValue}`);
  
  return head;
}

// 删除链表尾部节点
function deleteTail(head) {
  // 处理空链表或只有一个节点的情况
  if (!head || !head.next) {
    if (head) console.log(`已删除唯一节点: ${head.value}`);
    return null;
  }
  
  // 找到倒数第二个节点
  let current = head;
  while (current.next && current.next.next) {
    current = current.next;
  }
  
  // 保存尾节点的值
  const tailValue = current.next.value;
  
  // 移除尾节点
  current.next = null;
  console.log(`已删除尾节点: ${tailValue}`);
  
  return head;
}

// 在链表中查找指定值
function search(head, targetValue) {
  let current = head;
  let index = 0;
  
  while (current) {
    if (current.value === targetValue) {
      console.log(`找到值 ${targetValue} 在索引 ${index} 处`);
      return index;
    }
    current = current.next;
    index++;
  }
  
  console.log(`未找到值 ${targetValue}`);
  return -1;
}

// 使用示例
const initialArray = [10, 20, 30, 40, 50];
console.log(`初始数组: ${initialArray}`);

// 创建链表
let head = createLinkedList(initialArray);
traverseLinkedList(head);

// 在头部插入节点
head = insertAtHead(head, 0);
console.log("在头部插入0后:");
traverseLinkedList(head);

// 在尾部插入节点
head = insertAtTail(head, 99);
console.log("在尾部插入99后:");
traverseLinkedList(head);

// 删除头节点
head = deleteHead(head);
traverseLinkedList(head);

// 删除尾节点
head = deleteTail(head);
traverseLinkedList(head);

// 查找节点
search(head, 30);
search(head, 99); // 已被删除，应该找不到
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Singly Linked List
/**
 * 单向链表的实现
 */

// 链表节点类
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

// 从数组创建链表
function createLinkedList(array) {
  if (!array || array.length === 0) return null;
  
  let head = null;
  let current = null;
  
  // 遍历数组，为每个元素创建节点
  for (let i = 0; i < array.length; i++) {
    const newNode = new Node(array[i]);
    if (!head) {
      // 如果是第一个节点，设为头节点
      head = newNode;
      current = head;
    } else {
      // 否则，添加到链表末尾
      current.next = newNode;
      current = newNode;
    }
  }
  
  return head;
}

// 遍历并打印链表
function traverseLinkedList(head) {
  let current = head;
  let index = 0;
  
  console.log("链表内容:");
  while (current) {
    console.log(`索引 ${index}: ${current.value}`);
    current = current.next;
    index++;
  }
}

// 在链表头部插入节点
function insertAtHead(head, value) {
  const newNode = new Node(value);
  newNode.next = head;
  return newNode;
}

// 在链表尾部插入节点
function insertAtTail(head, value) {
  const newNode = new Node(value);
  
  // 处理空链表的情况
  if (!head) return newNode;
  
  // 找到链表的最后一个节点
  let current = head;
  while (current.next) {
    current = current.next;
  }
  
  // 在末尾添加新节点
  current.next = newNode;
  return head;
}

// 删除链表头部节点
function deleteHead(head) {
  if (!head) return null;
  
  // 保存旧头节点的值（用于显示）
  const oldHeadValue = head.value;
  
  // 将头指针更新为下一个节点
  head = head.next;
  console.log(`已删除头节点: ${oldHeadValue}`);
  
  return head;
}

// 删除链表尾部节点
function deleteTail(head) {
  // 处理空链表或只有一个节点的情况
  if (!head || !head.next) {
    if (head) console.log(`已删除唯一节点: ${head.value}`);
    return null;
  }
  
  // 找到倒数第二个节点
  let current = head;
  while (current.next && current.next.next) {
    current = current.next;
  }
  
  // 保存尾节点的值
  const tailValue = current.next.value;
  
  // 移除尾节点
  current.next = null;
  console.log(`已删除尾节点: ${tailValue}`);
  
  return head;
}

// 在链表中查找指定值
function search(head, targetValue) {
  let current = head;
  let index = 0;
  
  while (current) {
    if (current.value === targetValue) {
      console.log(`找到值 ${targetValue} 在索引 ${index} 处`);
      return index;
    }
    current = current.next;
    index++;
  }
  
  console.log(`未找到值 ${targetValue}`);
  return -1;
}

// 使用示例
const initialArray = [10, 20, 30, 40, 50];
console.log(`初始数组: ${initialArray}`);

// 创建链表
let head = createLinkedList(initialArray);
traverseLinkedList(head);

// 在头部插入节点
head = insertAtHead(head, 0);
console.log("在头部插入0后:");
traverseLinkedList(head);

// 在尾部插入节点
head = insertAtTail(head, 99);
console.log("在尾部插入99后:");
traverseLinkedList(head);

// 删除头节点
head = deleteHead(head);
traverseLinkedList(head);

// 删除尾节点
head = deleteTail(head);
traverseLinkedList(head);

// 查找节点
search(head, 30);
search(head, 99); // 已被删除，应该找不到
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Node {
    int value;
    Node next;
    
    Node(int value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    Node head;
    
    // 创建链表
    public void createList() {
        head = new Node(10);
        head.next = new Node(20);
        head.next.next = new Node(30);
    }
    
    // 遍历链表
    public void traverse() {
        Node current = head;
        while (current != null) {
            System.out.println(current.value);
            current = current.next;
        }
    }
    
    // 在头部插入节点
    public void insertAtHead(int value) {
        Node newNode = new Node(value);
        newNode.next = head;
        head = newNode;
    }
    
    // 在尾部插入节点
    public void insertAtTail(int value) {
        Node newNode = new Node(value);
        if (head == null) {
            head = newNode;
            return;
        }
        
        Node current = head;
        while (current.next != null) {
            current = current.next;
        }
        current.next = newNode;
    }
    
    // 删除头节点
    public void deleteHead() {
        if (head != null) {
            head = head.next;
        }
    }
    
    // 删除尾节点
    public void deleteTail() {
        if (head == null || head.next == null) {
            head = null;
            return;
        }
        
        Node current = head;
        while (current.next.next != null) {
            current = current.next;
        }
        current.next = null;
    }
    
    // 查找节点
    public int search(int value) {
        Node current = head;
        int index = 0;
        
        while (current != null) {
            if (current.value == value) {
                return index;
            }
            current = current.next;
            index++;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>

// 定义节点类
class Node {
public:
    int data;
    Node* next;
    
    // 构造函数
    Node(int data) {
        this->data = data;
        this->next = nullptr;
    }
};

// 单向链表类
class SinglyLinkedList {
private:
    Node* head;
    
public:
    // 构造函数
    SinglyLinkedList() {
        head = nullptr;
    }
    
    // 析构函数
    ~SinglyLinkedList() {
        Node* current = head;
        Node* next = nullptr;
        
        while (current != nullptr) {
            next = current->next;
            delete current;
            current = next;
        }
    }
    
    // 判断链表是否为空
    bool isEmpty() {
        return head == nullptr;
    }
    
    // 在链表头部插入节点
    void insertAtHead(int data) {
        Node* newNode = new Node(data);
        if (isEmpty()) {
            head = newNode;
        } else {
            newNode->next = head;
            head = newNode;
        }
    }
    
    // 在链表尾部插入节点
    void insertAtTail(int data) {
        Node* newNode = new Node(data);
        if (isEmpty()) {
            head = newNode;
            return;
        }
        
        Node* current = head;
        while (current->next != nullptr) {
            current = current->next;
        }
        current->next = newNode;
    }
    
    // 在指定位置插入节点
    void insertAtPosition(int data, int position) {
        if (position < 0) {
            std::cout << "位置无效" << std::endl;
            return;
        }
        
        if (position == 0) {
            insertAtHead(data);
            return;
        }
        
        Node* newNode = new Node(data);
        Node* current = head;
        Node* previous = nullptr;
        int count = 0;
        
        while (current != nullptr && count < position) {
            previous = current;
            current = current->next;
            count++;
        }
        
        previous->next = newNode;
        newNode->next = current;
    }
    
    // 删除第一个值为data的节点
    void deleteNode(int data) {
        if (isEmpty()) {
            std::cout << "链表为空，无法删除" << std::endl;
            return;
        }
        
        if (head->data == data) {
            Node* temp = head;
            head = head->next;
            delete temp;
            return;
        }
        
        Node* current = head;
        Node* previous = nullptr;
        
        while (current != nullptr && current->data != data) {
            previous = current;
            current = current->next;
        }
        
        if (current != nullptr) {
            previous->next = current->next;
            delete current;
        } else {
            std::cout << "未找到要删除的元素" << std::endl;
        }
    }
    
    // 查找节点
    bool search(int data) {
        if (isEmpty()) {
            return false;
        }
        
        Node* current = head;
        while (current != nullptr) {
            if (current->data == data) {
                return true;
            }
            current = current->next;
        }
        return false;
    }
    
    // 打印链表
    void display() {
        if (isEmpty()) {
            std::cout << "链表为空" << std::endl;
            return;
        }
        
        Node* current = head;
        while (current != nullptr) {
            std::cout << current->data << " -> ";
            current = current->next;
        }
        std::cout << "nullptr" << std::endl;
    }
    
    // 获取链表长度
    int size() {
        int count = 0;
        Node* current = head;
        while (current != nullptr) {
            count++;
            current = current->next;
        }
        return count;
    }
};

// 使用示例
int main() {
    SinglyLinkedList list;
    
    list.insertAtTail(10);
    list.insertAtTail(20);
    list.insertAtTail(30);
    list.insertAtHead(5);
    list.display();  // 输出: 5 -> 10 -> 20 -> 30 -> nullptr
    
    list.insertAtPosition(15, 2);
    list.display();  // 输出: 5 -> 10 -> 15 -> 20 -> 30 -> nullptr
    
    list.deleteNode(15);
    list.display();  // 输出: 5 -> 10 -> 20 -> 30 -> nullptr
    
    std::cout << "查找结果: " << (list.search(20) ? "true" : "false") << std::endl;  // 输出: 查找结果: true
    std::cout << "链表长度: " << list.size() << std::endl;                          // 输出: 链表长度: 4
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

// 定义节点结构体
type Node struct {
    data int
    next *Node
}

// 单向链表结构体
type SinglyLinkedList struct {
    head *Node
}

// 创建新链表
func NewSinglyLinkedList() *SinglyLinkedList {
    return &SinglyLinkedList{nil}
}

// 判断链表是否为空
func (list *SinglyLinkedList) IsEmpty() bool {
    return list.head == nil
}

// 在链表头部插入节点
func (list *SinglyLinkedList) InsertAtHead(data int) {
    newNode := &Node{data: data, next: nil}
    if list.IsEmpty() {
        list.head = newNode
    } else {
        newNode.next = list.head
        list.head = newNode
    }
}

// 在链表尾部插入节点
func (list *SinglyLinkedList) InsertAtTail(data int) {
    newNode := &Node{data: data, next: nil}
    if list.IsEmpty() {
        list.head = newNode
        return
    }
    
    current := list.head
    for current.next != nil {
        current = current.next
    }
    current.next = newNode
}

// 在指定位置插入节点
func (list *SinglyLinkedList) InsertAtPosition(data int, position int) {
    if position < 0 {
        fmt.Println("位置无效")
        return
    }
    
    if position == 0 {
        list.InsertAtHead(data)
        return
    }
    
    newNode := &Node{data: data, next: nil}
    current := list.head
    var previous *Node
    count := 0
    
    for current != nil && count < position {
        previous = current
        current = current.next
        count++
    }
    
    previous.next = newNode
    newNode.next = current
}

// 删除第一个值为data的节点
func (list *SinglyLinkedList) Delete(data int) {
    if list.IsEmpty() {
        fmt.Println("链表为空，无法删除")
        return
    }
    
    if list.head.data == data {
        list.head = list.head.next
        return
    }
    
    current := list.head
    var previous *Node
    
    for current != nil && current.data != data {
        previous = current
        current = current.next
    }
    
    if current != nil {
        previous.next = current.next
    } else {
        fmt.Println("未找到要删除的元素")
    }
}

// 查找节点
func (list *SinglyLinkedList) Search(data int) bool {
    if list.IsEmpty() {
        return false
    }
    
    current := list.head
    for current != nil {
        if current.data == data {
            return true
        }
        current = current.next
    }
    return false
}

// 打印链表
func (list *SinglyLinkedList) Display() {
    if list.IsEmpty() {
        fmt.Println("链表为空")
        return
    }
    
    current := list.head
    for current != nil {
        fmt.Printf("%d -> ", current.data)
        current = current.next
    }
    fmt.Println("nil")
}

// 获取链表长度
func (list *SinglyLinkedList) Size() int {
    count := 0
    current := list.head
    for current != nil {
        count++
        current = current.next
    }
    return count
}

func main() {
    list := NewSinglyLinkedList()
    
    list.InsertAtTail(10)
    list.InsertAtTail(20)
    list.InsertAtTail(30)
    list.InsertAtHead(5)
    list.Display()  // 输出: 5 -> 10 -> 20 -> 30 -> nil
    
    list.InsertAtPosition(15, 2)
    list.Display()  // 输出: 5 -> 10 -> 15 -> 20 -> 30 -> nil
    
    list.Delete(15)
    list.Display()  // 输出: 5 -> 10 -> 20 -> 30 -> nil
    
    fmt.Printf("查找结果: %t\n", list.Search(20))  // 输出: 查找结果: true
    fmt.Printf("链表长度: %d\n", list.Size())     // 输出: 链表长度: 4
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

// 定义节点结构
typedef struct Node {
    int data;
    struct Node* next;
} Node;

// 定义链表结构
typedef struct {
    Node* head;
} SinglyLinkedList;

// 创建新链表
SinglyLinkedList* createList() {
    SinglyLinkedList* list = (SinglyLinkedList*)malloc(sizeof(SinglyLinkedList));
    if (list == NULL) {
        printf("内存分配失败\n");
        exit(1);
    }
    list->head = NULL;
    return list;
}

// 判断链表是否为空
bool isEmpty(SinglyLinkedList* list) {
    return list->head == NULL;
}

// 创建新节点
Node* createNode(int data) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    if (newNode == NULL) {
        printf("内存分配失败\n");
        exit(1);
    }
    newNode->data = data;
    newNode->next = NULL;
    return newNode;
}

// 在链表头部插入节点
void insertAtHead(SinglyLinkedList* list, int data) {
    Node* newNode = createNode(data);
    if (isEmpty(list)) {
        list->head = newNode;
    } else {
        newNode->next = list->head;
        list->head = newNode;
    }
}

// 在链表尾部插入节点
void insertAtTail(SinglyLinkedList* list, int data) {
    Node* newNode = createNode(data);
    if (isEmpty(list)) {
        list->head = newNode;
        return;
    }
    
    Node* current = list->head;
    while (current->next != NULL) {
        current = current->next;
    }
    current->next = newNode;
}

// 在指定位置插入节点
void insertAtPosition(SinglyLinkedList* list, int data, int position) {
    if (position < 0) {
        printf("位置无效\n");
        return;
    }
    
    if (position == 0) {
        insertAtHead(list, data);
        return;
    }
    
    Node* newNode = createNode(data);
    Node* current = list->head;
    Node* previous = NULL;
    int count = 0;
    
    while (current != NULL && count < position) {
        previous = current;
        current = current->next;
        count++;
    }
    
    previous->next = newNode;
    newNode->next = current;
}

// 删除第一个值为data的节点
void deleteNode(SinglyLinkedList* list, int data) {
    if (isEmpty(list)) {
        printf("链表为空，无法删除\n");
        return;
    }
    
    if (list->head->data == data) {
        Node* temp = list->head;
        list->head = list->head->next;
        free(temp);
        return;
    }
    
    Node* current = list->head;
    Node* previous = NULL;
    
    while (current != NULL && current->data != data) {
        previous = current;
        current = current->next;
    }
    
    if (current != NULL) {
        previous->next = current->next;
        free(current);
    } else {
        printf("未找到要删除的元素\n");
    }
}

// 查找节点
bool search(SinglyLinkedList* list, int data) {
    if (isEmpty(list)) {
        return false;
    }
    
    Node* current = list->head;
    while (current != NULL) {
        if (current->data == data) {
            return true;
        }
        current = current->next;
    }
    return false;
}

// 打印链表
void display(SinglyLinkedList* list) {
    if (isEmpty(list)) {
        printf("链表为空\n");
        return;
    }
    
    Node* current = list->head;
    while (current != NULL) {
        printf("%d -> ", current->data);
        current = current->next;
    }
    printf("NULL\n");
}

// 获取链表长度
int size(SinglyLinkedList* list) {
    int count = 0;
    Node* current = list->head;
    while (current != NULL) {
        count++;
        current = current->next;
    }
    return count;
}

// 释放链表内存
void freeList(SinglyLinkedList* list) {
    Node* current = list->head;
    Node* next;
    
    while (current != NULL) {
        next = current->next;
        free(current);
        current = next;
    }
    
    free(list);
}

// 使用示例
int main() {
    SinglyLinkedList* list = createList();
    
    insertAtTail(list, 10);
    insertAtTail(list, 20);
    insertAtTail(list, 30);
    insertAtHead(list, 5);
    display(list);  // 输出: 5 -> 10 -> 20 -> 30 -> NULL
    
    insertAtPosition(list, 15, 2);
    display(list);  // 输出: 5 -> 10 -> 15 -> 20 -> 30 -> NULL
    
    deleteNode(list, 15);
    display(list);  // 输出: 5 -> 10 -> 20 -> 30 -> NULL
    
    printf("查找结果: %s\n", search(list, 20) ? "true" : "false");  // 输出: 查找结果: true
    printf("链表长度: %d\n", size(list));                         // 输出: 链表长度: 4
    
    freeList(list);
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 单向链表 的时间和空间复杂度分别是多少？**

单向链表 的核心时间复杂度为 O(1) / O(n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 单向链表？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 单向链表？**

节点通过 next 指针串联，已知位置时 O(1) 摘插无需搬移，掌握哨兵虚拟头节点（Dummy Head）神技。在线性结构相关的刷题或工程研发中，当你遇到与 单向链表、Singly Linked List、linked 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，单向链表 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 单向链表 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 单向链表 在真实后端或前端软件工程中有哪些应用？**

作为线性结构中的基础构建模块，单向链表 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 单向链表 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「线性结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# Singly Linked List (单向链表)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Singly Linked List — Pointer-chained nodes enabling O(1) splice with zero shifting — master the Dummy Head sentinel trick. Typical complexities: Access O(n), Search O(n), Insert O(1), Delete O(1), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## A Memory Treasure Hunt

If an Array is a row of adjacent lockers, a Singly Linked List is a **treasure hunt**: each node sits anywhere in memory holding a value `val` and a pointer `next` to the following node.

## Step-by-Step Trace of In-Place Reversal (LC 206)

To reverse `1 -> 2 -> 3` without losing the rest of the chain, track `prev`, `cur`, and `next`: always save `next = cur.next` before flipping `cur.next = prev`.

| Step | `cur` | Save `next` & flip pointer | Reversed prefix |
| --- | --- | --- | --- |
| Start | `1` | `prev = null` | `null` |
| 1 | `1` | `next = 2`, `1 -> null` | `1 -> null` |
| 2 | `2` | `next = 3`, `2 -> 1` | `2 -> 1 -> null` |
| 3 | `3` | `next = null`, `3 -> 2` | `3 -> 2 -> 1 -> null` |

When `cur` reaches `null`, `prev` points to the new head `3` in $O(n)$ time and $O(1)$ space.

## Array vs. Linked List

Given a predecessor pointer, a linked list inserts or deletes in $O(1)$ with zero shifting. However, it lacks $O(1)$ random access (reaching index `k` takes $O(n)$ hops) and has weaker CPU cache locality.

## 3 Practical Linked List Habits

1. Create a **Dummy Head** `dummy = new Node(0, head)` whenever the head itself might change.
2. Sketch 3 nodes on paper before rewiring pointers.
3. Use **Fast & Slow Pointers** to find midpoints, detect cycles, or locate the Kth node from the end in one pass.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Singly Linked List?**

Singly Linked List operates in O(1) / O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master Singly Linked List?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Singly Linked List over alternatives?**

Pointer-chained nodes enabling O(1) splice with zero shifting — master the Dummy Head sentinel trick. Inside Linear Data Structures workflows, reach for Singly Linked List whenever you see 单向链表, Singly Linked List, linked requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Singly Linked List?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Singly Linked List actually used in real-world software engineering?**

As a core building block of Linear Data Structures, Singly Linked List powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Singly Linked List?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Linear Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

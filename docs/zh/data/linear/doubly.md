# 双向链表 (Doubly Linked List)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

双向链表（Doubly Linked List），每个节点同时持有 prev 与 next 双向指针，给定节点引用即可 O(1) 原地删除自身，LRU 缓存核心组件。它的典型操作复杂度为访问 O(n)、查找 O(n)、插入 O(1)、删除 O(1)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## 单向链表的两个痛点

鱼皮用音乐播放器听歌单，切换下一首很顺滑，可刚切换过去突然想点「上一首」重听刚才那首歌。

如果底层用的是普通单向链表，每个节点只存了一个 `next` 指针指向后面，压根儿不知道前面站着谁。

想退回上一首歌，程序只能憋屈地从歌单第 1 首歌重新遍历一遍，效率一下跌成 $O(n)$。

更别扭的是删除操作。哪怕你手里已经牢牢抓着待删除节点的引用，单向链表还是得从表头一路往后找，才能拿到它的「前驱节点」去改指针。

## 给节点加上前驱指针

双向链表解决痛点的办法特别直白。给每个节点多加一根 `prev` 指针，专门指着排在自己前面的邻居。

这样一来，每个节点左手牵着 `prev`，右手牵着 `next`，整条链表变成了一条双向通行的高速路。

往前翻一格是 $O(1)$，往后翻一格也是 $O(1)$。

**最核心的威力在于原地删除，只要你手里握着目标节点的引用，根本不用从头遍历，改两根指针就能在 $O(1)$ 时间内把它干净摘除！**

正是凭着这个本领，双向链表和哈希表搭档，撑起了大厂面试超高频的「LRU 缓存」结构，能在 $O(1)$ 内把任意命中的缓存节点摘出来挪到最前面。

写双向链表还有个保命绝招，叫做「双哨兵节点」。提前在链表最左端放一个空的 `head` 节点，最右端放一个空的 `tail` 节点，初始化时让 `head.next = tail` 且 `tail.prev = head`。以后不管插入还是删除真实节点，它的前后一定都有节点兜底，彻底告别让人头秃的空指针边界判断！

## 慢动作演练删除和插入

假设我们有一条带哨兵的双向链表，状态是 `head <-> [10] <-> [20] <-> [30] <-> tail`。

先来演示把手里拿着的节点 `[20]` 原地删除。

第 1 步，让 `[20]` 前面的邻居跨过自己直接牵住后面的邻居，也就是 `node.prev.next = node.next`，现在 `[10]` 的 `next` 指到了 `[30]`。

第 2 步，让 `[20]` 后面的邻居反过来牵住前面的邻居，也就是 `node.next.prev = node.prev`，现在 `[30]` 的 `prev` 指回了 `[10]`。

仅仅 2 行赋值，链表就变成了 `head <-> [10] <-> [30] <-> tail`，节点 `[20]` 瞬间脱离队伍！

接着演示在 `[10]` 后面插入新节点 `[25]`。这里有个铁规矩，**一定要先把新节点自己的两根指针接好，再去动左右邻居的指针**，防止把后半截链表弄丢。

第 1 步，接好新节点自己，设置 `[25].prev = [10]` 和 `[25].next = [30]`。

第 2 步，更新两位邻居，设置 `[30].prev = [25]` 和 `[10].next = [25]`。

检查一下，链表丝滑变成了 `head <-> [10] <-> [25] <-> [30] <-> tail`，前后两条链条严丝合缝。

## 适用场景与常见坑

需要频繁在两端增删、支持前后双向跳转、或者配合哈希表做 $O(1)$ 节点移动的场景，像浏览器前进后退历史、文本编辑器撤销重做、操作系统任务队列、LRU 和 LFU 缓存，全都是双向链表的主场。

需要留意的是，它虽然增删快，可按序号访问第 `k` 个元素依然要一步步走，耗时 $O(n)$，而且每个节点多存一根指针，内存开销更大，也不如数组对 CPU 缓存友好。

写代码最常踩三个坑。

第一个是插入节点时改指针顺序搞反，先把 `[10].next` 改成了新节点，结果把原本的 `[30]` 弄丢了再也找不到。

第二个是改了 `next` 却忘了同步改 `prev`，表面上正向遍历完全正常，可一反向遍历或者再次删除就直接崩溃。

第三个是不用哨兵节点时，删除表头、删除表尾、链表只剩 1 个节点全都要单独判空，非常容易漏掉一种情况。强烈建议上来就直接上双哨兵，省心一半！

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
        self.prev = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None
        self.tail = None
        self.size = 0
    
    def is_empty(self):
        return self.head is None
    
    def get_size(self):
        return self.size
    
    def insert_at_head(self, data):
        new_node = Node(data)
        if self.is_empty():
            self.head = new_node
            self.tail = new_node
        else:
            new_node.next = self.head
            self.head.prev = new_node
            self.head = new_node
        self.size += 1
    
    def insert_at_tail(self, data):
        new_node = Node(data)
        if self.is_empty():
            self.head = new_node
            self.tail = new_node
        else:
            self.tail.next = new_node
            new_node.prev = self.tail
            self.tail = new_node
        self.size += 1
    
    def insert_at_position(self, data, position):
        # 位置无效
        if position < 0 or position > self.size:
            print("位置无效")
            return
        
        # 插入位置为0，相当于在头部插入
        if position == 0:
            self.insert_at_head(data)
            return
        
        # 插入位置为size，相当于在尾部插入
        if position == self.size:
            self.insert_at_tail(data)
            return
        
        # 插入到中间位置
        new_node = Node(data)
        # 判断从头部还是尾部遍历更快
        if position <= self.size // 2:
            # 从头部遍历
            current = self.head
            for i in range(position):
                current = current.next
            # 在current之前插入新节点
            new_node.prev = current.prev
            new_node.next = current
            current.prev.next = new_node
            current.prev = new_node
        else:
            # 从尾部遍历
            current = self.tail
            for i in range(self.size - 1, position, -1):
                current = current.prev
            # 在current之前插入新节点
            new_node.prev = current.prev
            new_node.next = current
            current.prev.next = new_node
            current.prev = new_node
        self.size += 1
    
    def delete_head(self):
        if self.is_empty():
            print("链表为空，无法删除")
            return
        
        if self.head == self.tail:
            # 只有一个节点
            self.head = None
            self.tail = None
        else:
            self.head = self.head.next
            self.head.prev = None
        self.size -= 1
    
    def delete_tail(self):
        if self.is_empty():
            print("链表为空，无法删除")
            return
        
        if self.head == self.tail:
            # 只有一个节点
            self.head = None
            self.tail = None
        else:
            self.tail = self.tail.prev
            self.tail.next = None
        self.size -= 1
    
    def delete_at_position(self, position):
        # 位置无效
        if position < 0 or position >= self.size:
            print("位置无效")
            return
        
        # 删除头节点
        if position == 0:
            self.delete_head()
            return
        
        # 删除尾节点
        if position == self.size-1:
            self.delete_tail()
            return
        
        # 删除中间节点
        # 判断从头部还是尾部遍历更快
        if position <= self.size//2:
            # 从头部遍历
            current = self.head
            for i in range(position):
                current = current.next
            current.prev.next = current.next
            current.next.prev = current.prev
        else:
            # 从尾部遍历
            current = self.tail
            for i in range(self.size-1, position, -1):
                current = current.prev
            current.prev.next = current.next
            current.next.prev = current.prev
        self.size -= 1
    
    def delete(self, data):
        if self.is_empty():
            print("链表为空，无法删除")
            return
        
        # 删除的是头节点
        if self.head.data == data:
            self.delete_head()
            return
        
        # 删除的是尾节点
        if self.tail.data == data:
            self.delete_tail()
            return
        
        # 删除的是中间节点
        current = self.head.next
        while current is not None and current != self.tail:
            if current.data == data:
                current.prev.next = current.next
                current.next.prev = current.prev
                self.size -= 1
                return
            current = current.next
        
        print("未找到要删除的元素")
    
    def search(self, data):
        if self.is_empty():
            return False
        
        current = self.head
        while current is not None:
            if current.data == data:
                return True
            current = current.next
        return False
    
    def display_forward(self):
        if self.is_empty():
            print("链表为空")
            return
        
        result = "null <- "
        current = self.head
        while current is not None:
            result += str(current.data)
            if current.next is not None:
                result += " <-> "
            else:
                result += " -> "
            current = current.next
        result += "null"
        print(result)
    
    def display_backward(self):
        if self.is_empty():
            print("链表为空")
            return
        
        result = "null <- "
        current = self.tail
        while current is not None:
            result += str(current.data)
            if current.prev is not None:
                result += " <-> "
            else:
                result += " -> "
            current = current.prev
        result += "null"
        print(result)

# 使用示例
if __name__ == "__main__":
    linked_list = DoublyLinkedList()
    
    linked_list.insert_at_tail(10)
    linked_list.insert_at_tail(20)
    linked_list.insert_at_tail(30)
    linked_list.insert_at_head(5)
    
    print("从头到尾打印：")
    linked_list.display_forward()  # 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null
    
    print("从尾到头打印：")
    linked_list.display_backward() # 输出: null <- 30 <-> 20 <-> 10 <-> 5 -> null
    
    linked_list.insert_at_position(15, 2)
    print("插入15到位置2后：")
    linked_list.display_forward()  # 输出: null <- 5 <-> 10 <-> 15 <-> 20 <-> 30 -> null
    
    linked_list.delete(15)
    print("删除15后：")
    linked_list.display_forward()  # 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null
    
    print(f"查找结果: {linked_list.search(20)}")  # 输出: 查找结果: True
    print(f"链表长度: {linked_list.get_size()}")   # 输出: 链表长度: 4
    
    linked_list.delete_head()
    print("删除头节点后：")
    linked_list.display_forward()  # 输出: null <- 10 <-> 20 <-> 30 -> null
    
    linked_list.delete_tail()
    print("删除尾节点后：")
    linked_list.display_forward()  # 输出: null <- 10 <-> 20 -> null
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 双向链表的实现
 */

// 链表节点类
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
    this.prev = null;
  }
}

// 双向链表类
class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }
  
  // 判断链表是否为空
  isEmpty() {
    return this.head === null;
  }
  
  // 获取链表大小
  getSize() {
    return this.size;
  }
  
  // 在链表头部插入节点
  insertAtHead(data) {
    const newNode = new Node(data);
    if (this.isEmpty()) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this.size++;
  }
  
  // 在链表尾部插入节点
  insertAtTail(data) {
    const newNode = new Node(data);
    if (this.isEmpty()) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
    this.size++;
  }
  
  // 在指定位置插入节点
  insertAtPosition(data, position) {
    // 位置无效
    if (position < 0 || position > this.size) {
      console.log("位置无效");
      return;
    }
    
    // 插入位置为0，相当于在头部插入
    if (position === 0) {
      this.insertAtHead(data);
      return;
    }
    
    // 插入位置为size，相当于在尾部插入
    if (position === this.size) {
      this.insertAtTail(data);
      return;
    }
    
    // 插入到中间位置
    const newNode = new Node(data);
    // 判断从头部还是尾部遍历更快
    if (position <= this.size / 2) {
      // 从头部遍历
      let current = this.head;
      for (let i = 0; i < position; i++) {
        current = current.next;
      }
      // 在current之前插入新节点
      newNode.prev = current.prev;
      newNode.next = current;
      current.prev.next = newNode;
      current.prev = newNode;
    } else {
      // 从尾部遍历
      let current = this.tail;
      for (let i = this.size - 1; i > position; i--) {
        current = current.prev;
      }
      // 在current之前插入新节点
      newNode.prev = current.prev;
      newNode.next = current;
      current.prev.next = newNode;
      current.prev = newNode;
    }
    this.size++;
  }
  
  // 删除头节点
  deleteHead() {
    if (this.isEmpty()) {
      console.log("链表为空，无法删除");
      return;
    }
    
    if (this.head === this.tail) {
      // 只有一个节点
      this.head = null;
      this.tail = null;
    } else {
      this.head = this.head.next;
      this.head.prev = null;
    }
    this.size--;
  }
  
  // 删除尾节点
  deleteTail() {
    if (this.isEmpty()) {
      console.log("链表为空，无法删除");
      return;
    }
    
    if (this.head === this.tail) {
      // 只有一个节点
      this.head = null;
      this.tail = null;
    } else {
      this.tail = this.tail.prev;
      this.tail.next = null;
    }
    this.size--;
  }
  
  // 删除指定位置的节点
  deleteAtPosition(position) {
    // 位置无效
    if (position < 0 || position >= this.size) {
      console.log("位置无效");
      return;
    }
    
    // 删除头节点
    if (position === 0) {
      this.deleteHead();
      return;
    }
    
    // 删除尾节点
    if (position === this.size - 1) {
      this.deleteTail();
      return;
    }
    
    // 删除中间节点
    // 判断从头部还是尾部遍历更快
    if (position <= this.size / 2) {
      // 从头部遍历
      let current = this.head;
      for (let i = 0; i < position; i++) {
        current = current.next;
      }
      current.prev.next = current.next;
      current.next.prev = current.prev;
    } else {
      // 从尾部遍历
      let current = this.tail;
      for (let i = this.size - 1; i > position; i--) {
        current = current.prev;
      }
      current.prev.next = current.next;
      current.next.prev = current.prev;
    }
    this.size--;
  }
  
  // 删除第一个值为data的节点
  delete(data) {
    if (this.isEmpty()) {
      console.log("链表为空，无法删除");
      return;
    }
    
    // 删除的是头节点
    if (this.head.data === data) {
      this.deleteHead();
      return;
    }
    
    // 删除的是尾节点
    if (this.tail.data === data) {
      this.deleteTail();
      return;
    }
    
    // 删除的是中间节点
    let current = this.head.next;
    while (current !== null && current !== this.tail) {
      if (current.data === data) {
        current.prev.next = current.next;
        current.next.prev = current.prev;
        this.size--;
        return;
      }
      current = current.next;
    }
    
    console.log("未找到要删除的元素");
  }
  
  // 查找节点
  search(data) {
    if (this.isEmpty()) {
      return false;
    }
    
    let current = this.head;
    while (current !== null) {
      if (current.data === data) {
        return true;
      }
      current = current.next;
    }
    return false;
  }
  
  // 从头到尾打印链表
  displayForward() {
    if (this.isEmpty()) {
      console.log("链表为空");
      return;
    }
    
    let result = "null <- ";
    let current = this.head;
    while (current !== null) {
      result += current.data;
      if (current.next !== null) {
        result += " <-> ";
      } else {
        result += " -> ";
      }
      current = current.next;
    }
    result += "null";
    console.log(result);
  }
  
  // 从尾到头打印链表
  displayBackward() {
    if (this.isEmpty()) {
      console.log("链表为空");
      return;
    }
    
    let result = "null <- ";
    let current = this.tail;
    while (current !== null) {
      result += current.data;
      if (current.prev !== null) {
        result += " <-> ";
      } else {
        result += " -> ";
      }
      current = current.prev;
    }
    result += "null";
    console.log(result);
  }
}

// 使用示例
const list = new DoublyLinkedList();

list.insertAtTail(10);
list.insertAtTail(20);
list.insertAtTail(30);
list.insertAtHead(5);

console.log("从头到尾打印：");
list.displayForward();  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null

console.log("从尾到头打印：");
list.displayBackward(); // 输出: null <- 30 <-> 20 <-> 10 <-> 5 -> null

list.insertAtPosition(15, 2);
console.log("插入15到位置2后：");
list.displayForward();  // 输出: null <- 5 <-> 10 <-> 15 <-> 20 <-> 30 -> null

list.delete(15);
console.log("删除15后：");
list.displayForward();  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null

console.log("查找结果:", list.search(20));  // 输出: 查找结果: true
console.log("链表长度:", list.getSize());   // 输出: 链表长度: 4

list.deleteHead();
console.log("删除头节点后：");
list.displayForward();  // 输出: null <- 10 <-> 20 <-> 30 -> null

list.deleteTail();
console.log("删除尾节点后：");
list.displayForward();  // 输出: null <- 10 <-> 20 -> null
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Doubly Linked List
/**
 * 双向链表的实现
 */

// 链表节点类
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
    this.prev = null;
  }
}

// 双向链表类
class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }
  
  // 判断链表是否为空
  isEmpty() {
    return this.head === null;
  }
  
  // 获取链表大小
  getSize() {
    return this.size;
  }
  
  // 在链表头部插入节点
  insertAtHead(data) {
    const newNode = new Node(data);
    if (this.isEmpty()) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this.size++;
  }
  
  // 在链表尾部插入节点
  insertAtTail(data) {
    const newNode = new Node(data);
    if (this.isEmpty()) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
    this.size++;
  }
  
  // 在指定位置插入节点
  insertAtPosition(data, position) {
    // 位置无效
    if (position < 0 || position > this.size) {
      console.log("位置无效");
      return;
    }
    
    // 插入位置为0，相当于在头部插入
    if (position === 0) {
      this.insertAtHead(data);
      return;
    }
    
    // 插入位置为size，相当于在尾部插入
    if (position === this.size) {
      this.insertAtTail(data);
      return;
    }
    
    // 插入到中间位置
    const newNode = new Node(data);
    // 判断从头部还是尾部遍历更快
    if (position <= this.size / 2) {
      // 从头部遍历
      let current = this.head;
      for (let i = 0; i < position; i++) {
        current = current.next;
      }
      // 在current之前插入新节点
      newNode.prev = current.prev;
      newNode.next = current;
      current.prev.next = newNode;
      current.prev = newNode;
    } else {
      // 从尾部遍历
      let current = this.tail;
      for (let i = this.size - 1; i > position; i--) {
        current = current.prev;
      }
      // 在current之前插入新节点
      newNode.prev = current.prev;
      newNode.next = current;
      current.prev.next = newNode;
      current.prev = newNode;
    }
    this.size++;
  }
  
  // 删除头节点
  deleteHead() {
    if (this.isEmpty()) {
      console.log("链表为空，无法删除");
      return;
    }
    
    if (this.head === this.tail) {
      // 只有一个节点
      this.head = null;
      this.tail = null;
    } else {
      this.head = this.head.next;
      this.head.prev = null;
    }
    this.size--;
  }
  
  // 删除尾节点
  deleteTail() {
    if (this.isEmpty()) {
      console.log("链表为空，无法删除");
      return;
    }
    
    if (this.head === this.tail) {
      // 只有一个节点
      this.head = null;
      this.tail = null;
    } else {
      this.tail = this.tail.prev;
      this.tail.next = null;
    }
    this.size--;
  }
  
  // 删除指定位置的节点
  deleteAtPosition(position) {
    // 位置无效
    if (position < 0 || position >= this.size) {
      console.log("位置无效");
      return;
    }
    
    // 删除头节点
    if (position === 0) {
      this.deleteHead();
      return;
    }
    
    // 删除尾节点
    if (position === this.size - 1) {
      this.deleteTail();
      return;
    }
    
    // 删除中间节点
    // 判断从头部还是尾部遍历更快
    if (position <= this.size / 2) {
      // 从头部遍历
      let current = this.head;
      for (let i = 0; i < position; i++) {
        current = current.next;
      }
      current.prev.next = current.next;
      current.next.prev = current.prev;
    } else {
      // 从尾部遍历
      let current = this.tail;
      for (let i = this.size - 1; i > position; i--) {
        current = current.prev;
      }
      current.prev.next = current.next;
      current.next.prev = current.prev;
    }
    this.size--;
  }
  
  // 删除第一个值为data的节点
  delete(data) {
    if (this.isEmpty()) {
      console.log("链表为空，无法删除");
      return;
    }
    
    // 删除的是头节点
    if (this.head.data === data) {
      this.deleteHead();
      return;
    }
    
    // 删除的是尾节点
    if (this.tail.data === data) {
      this.deleteTail();
      return;
    }
    
    // 删除的是中间节点
    let current = this.head.next;
    while (current !== null && current !== this.tail) {
      if (current.data === data) {
        current.prev.next = current.next;
        current.next.prev = current.prev;
        this.size--;
        return;
      }
      current = current.next;
    }
    
    console.log("未找到要删除的元素");
  }
  
  // 查找节点
  search(data) {
    if (this.isEmpty()) {
      return false;
    }
    
    let current = this.head;
    while (current !== null) {
      if (current.data === data) {
        return true;
      }
      current = current.next;
    }
    return false;
  }
  
  // 从头到尾打印链表
  displayForward() {
    if (this.isEmpty()) {
      console.log("链表为空");
      return;
    }
    
    let result = "null <- ";
    let current = this.head;
    while (current !== null) {
      result += current.data;
      if (current.next !== null) {
        result += " <-> ";
      } else {
        result += " -> ";
      }
      current = current.next;
    }
    result += "null";
    console.log(result);
  }
  
  // 从尾到头打印链表
  displayBackward() {
    if (this.isEmpty()) {
      console.log("链表为空");
      return;
    }
    
    let result = "null <- ";
    let current = this.tail;
    while (current !== null) {
      result += current.data;
      if (current.prev !== null) {
        result += " <-> ";
      } else {
        result += " -> ";
      }
      current = current.prev;
    }
    result += "null";
    console.log(result);
  }
}

// 使用示例
const list = new DoublyLinkedList();

list.insertAtTail(10);
list.insertAtTail(20);
list.insertAtTail(30);
list.insertAtHead(5);

console.log("从头到尾打印：");
list.displayForward();  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null

console.log("从尾到头打印：");
list.displayBackward(); // 输出: null <- 30 <-> 20 <-> 10 <-> 5 -> null

list.insertAtPosition(15, 2);
console.log("插入15到位置2后：");
list.displayForward();  // 输出: null <- 5 <-> 10 <-> 15 <-> 20 <-> 30 -> null

list.delete(15);
console.log("删除15后：");
list.displayForward();  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null

console.log("查找结果:", list.search(20));  // 输出: 查找结果: true
console.log("链表长度:", list.getSize());   // 输出: 链表长度: 4

list.deleteHead();
console.log("删除头节点后：");
list.displayForward();  // 输出: null <- 10 <-> 20 <-> 30 -> null

list.deleteTail();
console.log("删除尾节点后：");
list.displayForward();  // 输出: null <- 10 <-> 20 -> null
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Node {
    int data;       // 数据域
    Node next;      // 指向下一个节点的指针
    Node prev;      // 指向前一个节点的指针
    
    // 构造函数
    public Node(int data) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList {
    private Node head;  // 头节点
    private Node tail;  // 尾节点
    private int size;   // 链表大小
    
    // 构造函数，创建一个空链表
    public DoublyLinkedList() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }
    
    // 判断链表是否为空
    public boolean isEmpty() {
        return head == null;
    }
    
    // 获取链表大小
    public int size() {
        return size;
    }
    
    // 在链表头部插入节点
    public void insertAtHead(int data) {
        Node newNode = new Node(data);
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
    
    // 在链表尾部插入节点
    public void insertAtTail(int data) {
        Node newNode = new Node(data);
        if (isEmpty()) {
            head = newNode;
            tail = newNode;
        } else {
            tail.next = newNode;
            newNode.prev = tail;
            tail = newNode;
        }
        size++;
    }
    
    // 在指定位置插入节点
    public void insertAtPosition(int data, int position) {
        // 位置无效
        if (position < 0 || position > size) {
            System.out.println("位置无效");
            return;
        }
        
        // 插入位置为0，相当于在头部插入
        if (position == 0) {
            insertAtHead(data);
            return;
        }
        
        // 插入位置为size，相当于在尾部插入
        if (position == size) {
            insertAtTail(data);
            return;
        }
        
        // 插入到中间位置
        Node newNode = new Node(data);
        // 判断从头部还是尾部遍历更快
        if (position <= size / 2) {
            // 从头部遍历
            Node current = head;
            for (int i = 0; i < position; i++) {
                current = current.next;
            }
            // 在current之前插入新节点
            newNode.prev = current.prev;
            newNode.next = current;
            current.prev.next = newNode;
            current.prev = newNode;
        } else {
            // 从尾部遍历
            Node current = tail;
            for (int i = size - 1; i > position; i--) {
                current = current.prev;
            }
            // 在current之前插入新节点
            newNode.prev = current.prev;
            newNode.next = current;
            current.prev.next = newNode;
            current.prev = newNode;
        }
        size++;
    }
    
    // 删除头节点
    public void deleteHead() {
        if (isEmpty()) {
            System.out.println("链表为空，无法删除");
            return;
        }
        
        if (head == tail) {
            // 只有一个节点
            head = null;
            tail = null;
        } else {
            head = head.next;
            head.prev = null;
        }
        size--;
    }
    
    // 删除尾节点
    public void deleteTail() {
        if (isEmpty()) {
            System.out.println("链表为空，无法删除");
            return;
        }
        
        if (head == tail) {
            // 只有一个节点
            head = null;
            tail = null;
        } else {
            tail = tail.prev;
            tail.next = null;
        }
        size--;
    }
    
    // 删除指定位置的节点
    public void deleteAtPosition(int position) {
        // 位置无效
        if (position < 0 || position >= size) {
            System.out.println("位置无效");
            return;
        }
        
        // 删除头节点
        if (position == 0) {
            deleteHead();
            return;
        }
        
        // 删除尾节点
        if (position == size - 1) {
            deleteTail();
            return;
        }
        
        // 删除中间节点
        // 判断从头部还是尾部遍历更快
        if (position <= size / 2) {
            // 从头部遍历
            Node current = head;
            for (int i = 0; i < position; i++) {
                current = current.next;
            }
            current.prev.next = current.next;
            current.next.prev = current.prev;
        } else {
            // 从尾部遍历
            Node current = tail;
            for (int i = size - 1; i > position; i--) {
                current = current.prev;
            }
            current.prev.next = current.next;
            current.next.prev = current.prev;
        }
        size--;
    }
    
    // 删除第一个值为data的节点
    public void delete(int data) {
        if (isEmpty()) {
            System.out.println("链表为空，无法删除");
            return;
        }
        
        // 删除的是头节点
        if (head.data == data) {
            deleteHead();
            return;
        }
        
        // 删除的是尾节点
        if (tail.data == data) {
            deleteTail();
            return;
        }
        
        // 删除的是中间节点
        Node current = head.next;
        while (current != null && current != tail) {
            if (current.data == data) {
                current.prev.next = current.next;
                current.next.prev = current.prev;
                size--;
                return;
            }
            current = current.next;
        }
        
        System.out.println("未找到要删除的元素");
    }
    
    // 查找节点
    public boolean search(int data) {
        if (isEmpty()) {
            return false;
        }
        
        Node current = head;
        while (current != null) {
            if (current.data == data) {
                return true;
            }
            current = current.next;
        }
        return false;
    }
    
    // 从头到尾打印链表
    public void traverseForward() {
        Node current = head;
        
        System.out.println("正向遍历:");
        while (current != null) {
            System.out.print(current.data + " ");
            current = current.next;
        }
        System.out.println();
    }
    
    // 反向遍历
    public void traverseBackward() {
        Node current = tail;
        
        System.out.println("反向遍历:");
        while (current != null) {
            System.out.print(current.data + " ");
            current = current.prev;
        }
        System.out.println();
    }
}

// 使用示例
public class DoublyLinkedListDemo {
    public static void main(String[] args) {
        DoublyLinkedList list = new DoublyLinkedList();
        
        list.insertAtTail(10);
        list.insertAtTail(20);
        list.insertAtTail(30);
        list.insertAtHead(5);
        
        System.out.println("从头到尾打印：");
        list.traverseForward();  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null
        
        System.out.println("从尾到头打印：");
        list.traverseBackward(); // 输出: null <- 30 <-> 20 <-> 10 <-> 5 -> null
        
        list.insertAtPosition(15, 2);
        System.out.println("插入15到位置2后：");
        list.traverseForward();  // 输出: null <- 5 <-> 10 <-> 15 <-> 20 <-> 30 -> null
        
        list.delete(15);
        System.out.println("删除15后：");
        list.traverseForward();  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null
        
        System.out.println("查找结果: " + list.search(20));  // 输出: 查找结果: true
        System.out.println("链表长度: " + list.size());      // 输出: 链表长度: 4
        
        list.deleteHead();
        System.out.println("删除头节点后：");
        list.traverseForward();  // 输出: null <- 10 <-> 20 <-> 30 -> null
        
        list.deleteTail();
        System.out.println("删除尾节点后：");
        list.traverseForward();  // 输出: null <- 10 <-> 20 -> null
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
    Node* prev;
    
    // 构造函数
    Node(int data) {
        this->data = data;
        this->next = nullptr;
        this->prev = nullptr;
    }
};

// 双向链表类
class DoublyLinkedList {
private:
    Node* head;
    Node* tail;
    int size;
    
public:
    // 构造函数
    DoublyLinkedList() {
        head = nullptr;
        tail = nullptr;
        size = 0;
    }
    
    // 析构函数
    ~DoublyLinkedList() {
        Node* current = head;
        Node* next = nullptr;
        
        while (current != nullptr) {
            next = current->next;
            delete current;
            current = next;
        }
        
        head = nullptr;
        tail = nullptr;
    }
    
    // 判断链表是否为空
    bool isEmpty() {
        return head == nullptr;
    }
    
    // 获取链表大小
    int getSize() {
        return size;
    }
    
    // 在链表头部插入节点
    void insertAtHead(int data) {
        Node* newNode = new Node(data);
        if (isEmpty()) {
            head = newNode;
            tail = newNode;
        } else {
            newNode->next = head;
            head->prev = newNode;
            head = newNode;
        }
        size++;
    }
    
    // 在链表尾部插入节点
    void insertAtTail(int data) {
        Node* newNode = new Node(data);
        if (isEmpty()) {
            head = newNode;
            tail = newNode;
        } else {
            tail->next = newNode;
            newNode->prev = tail;
            tail = newNode;
        }
        size++;
    }
    
    // 在指定位置插入节点
    void insertAtPosition(int data, int position) {
        // 位置无效
        if (position < 0 || position > size) {
            std::cout << "位置无效" << std::endl;
            return;
        }
        
        // 插入位置为0，相当于在头部插入
        if (position == 0) {
            insertAtHead(data);
            return;
        }
        
        // 插入位置为size，相当于在尾部插入
        if (position == size) {
            insertAtTail(data);
            return;
        }
        
        // 插入到中间位置
        Node* newNode = new Node(data);
        // 判断从头部还是尾部遍历更快
        if (position <= size / 2) {
            // 从头部遍历
            Node* current = head;
            for (int i = 0; i < position; i++) {
                current = current->next;
            }
            // 在current之前插入新节点
            newNode->prev = current->prev;
            newNode->next = current;
            current->prev->next = newNode;
            current->prev = newNode;
        } else {
            // 从尾部遍历
            Node* current = tail;
            for (int i = size - 1; i > position; i--) {
                current = current->prev;
            }
            // 在current之前插入新节点
            newNode->prev = current->prev;
            newNode->next = current;
            current->prev->next = newNode;
            current->prev = newNode;
        }
        size++;
    }
    
    // 删除头节点
    void deleteHead() {
        if (isEmpty()) {
            std::cout << "链表为空，无法删除" << std::endl;
            return;
        }
        
        Node* temp = head;
        if (head == tail) {
            // 只有一个节点
            head = nullptr;
            tail = nullptr;
        } else {
            head = head->next;
            head->prev = nullptr;
        }
        delete temp;
        size--;
    }
    
    // 删除尾节点
    void deleteTail() {
        if (isEmpty()) {
            std::cout << "链表为空，无法删除" << std::endl;
            return;
        }
        
        Node* temp = tail;
        if (head == tail) {
            // 只有一个节点
            head = nullptr;
            tail = nullptr;
        } else {
            tail = tail->prev;
            tail->next = nullptr;
        }
        delete temp;
        size--;
    }
    
    // 删除指定位置的节点
    void deleteAtPosition(int position) {
        // 位置无效
        if (position < 0 || position >= size) {
            std::cout << "位置无效" << std::endl;
            return;
        }
        
        // 删除头节点
        if (position == 0) {
            deleteHead();
            return;
        }
        
        // 删除尾节点
        if (position == size - 1) {
            deleteTail();
            return;
        }
        
        // 删除中间节点
        Node* current;
        // 判断从头部还是尾部遍历更快
        if (position <= size / 2) {
            // 从头部遍历
            current = head;
            for (int i = 0; i < position; i++) {
                current = current->next;
            }
        } else {
            // 从尾部遍历
            current = tail;
            for (int i = size - 1; i > position; i--) {
                current = current->prev;
            }
        }
        current->prev->next = current->next;
        current->next->prev = current->prev;
        delete current;
        size--;
    }
    
    // 删除第一个值为data的节点
    void deleteNode(int data) {
        if (isEmpty()) {
            std::cout << "链表为空，无法删除" << std::endl;
            return;
        }
        
        // 删除的是头节点
        if (head->data == data) {
            deleteHead();
            return;
        }
        
        // 删除的是尾节点
        if (tail->data == data) {
            deleteTail();
            return;
        }
        
        // 删除的是中间节点
        Node* current = head->next;
        while (current != nullptr && current != tail) {
            if (current->data == data) {
                current->prev->next = current->next;
                current->next->prev = current->prev;
                delete current;
                size--;
                return;
            }
            current = current->next;
        }
        
        std::cout << "未找到要删除的元素" << std::endl;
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
    
    // 从头到尾打印链表
    void displayForward() {
        if (isEmpty()) {
            std::cout << "链表为空" << std::endl;
            return;
        }
        
        std::cout << "null <- ";
        Node* current = head;
        while (current != nullptr) {
            std::cout << current->data;
            if (current->next != nullptr) {
                std::cout << " <-> ";
            } else {
                std::cout << " -> ";
            }
            current = current->next;
        }
        std::cout << "null" << std::endl;
    }
    
    // 从尾到头打印链表
    void displayBackward() {
        if (isEmpty()) {
            std::cout << "链表为空" << std::endl;
            return;
        }
        
        std::cout << "null <- ";
        Node* current = tail;
        while (current != nullptr) {
            std::cout << current->data;
            if (current->prev != nullptr) {
                std::cout << " <-> ";
            } else {
                std::cout << " -> ";
            }
            current = current->prev;
        }
        std::cout << "null" << std::endl;
    }
};

// 使用示例
int main() {
    DoublyLinkedList list;
    
    list.insertAtTail(10);
    list.insertAtTail(20);
    list.insertAtTail(30);
    list.insertAtHead(5);
    
    std::cout << "从头到尾打印：" << std::endl;
    list.displayForward();  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null
    
    std::cout << "从尾到头打印：" << std::endl;
    list.displayBackward(); // 输出: null <- 30 <-> 20 <-> 10 <-> 5 -> null
    
    list.insertAtPosition(15, 2);
    std::cout << "插入15到位置2后：" << std::endl;
    list.displayForward();  // 输出: null <- 5 <-> 10 <-> 15 <-> 20 <-> 30 -> null
    
    list.deleteNode(15);
    std::cout << "删除15后：" << std::endl;
    list.displayForward();  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null
    
    std::cout << "查找结果: " << (list.search(20) ? "true" : "false") << std::endl;  // 输出: 查找结果: true
    std::cout << "链表长度: " << list.getSize() << std::endl;                         // 输出: 链表长度: 4
    
    list.deleteHead();
    std::cout << "删除头节点后：" << std::endl;
    list.displayForward();  // 输出: null <- 10 <-> 20 <-> 30 -> null
    
    list.deleteTail();
    std::cout << "删除尾节点后：" << std::endl;
    list.displayForward();  // 输出: null <- 10 <-> 20 -> null
    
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
    prev *Node
}

// 双向链表结构体
type DoublyLinkedList struct {
    head *Node
    tail *Node
    size int
}

// 创建新链表
func NewDoublyLinkedList() *DoublyLinkedList {
    return &DoublyLinkedList{nil, nil, 0}
}

// 判断链表是否为空
func (list *DoublyLinkedList) IsEmpty() bool {
    return list.head == nil
}

// 获取链表大小
func (list *DoublyLinkedList) Size() int {
    return list.size
}

// 在链表头部插入节点
func (list *DoublyLinkedList) InsertAtHead(data int) {
    newNode := &Node{data: data, next: nil, prev: nil}
    if list.IsEmpty() {
        list.head = newNode
        list.tail = newNode
    } else {
        newNode.next = list.head
        list.head.prev = newNode
        list.head = newNode
    }
    list.size++
}

// 在链表尾部插入节点
func (list *DoublyLinkedList) InsertAtTail(data int) {
    newNode := &Node{data: data, next: nil, prev: nil}
    if list.IsEmpty() {
        list.head = newNode
        list.tail = newNode
    } else {
        list.tail.next = newNode
        newNode.prev = list.tail
        list.tail = newNode
    }
    list.size++
}

// 在指定位置插入节点
func (list *DoublyLinkedList) InsertAtPosition(data int, position int) {
    // 位置无效
    if position < 0 || position > list.size {
        fmt.Println("位置无效")
        return
    }
    
    // 插入位置为0，相当于在头部插入
    if position == 0 {
        list.InsertAtHead(data)
        return
    }
    
    // 插入位置为size，相当于在尾部插入
    if position == list.size {
        list.InsertAtTail(data)
        return
    }
    
    // 插入到中间位置
    newNode := &Node{data: data, next: nil, prev: nil}
    // 判断从头部还是尾部遍历更快
    if position <= list.size / 2 {
        // 从头部遍历
        current := list.head
        for i := 0; i < position; i++ {
            current = current.next
        }
        // 在current之前插入新节点
        newNode.prev = current.prev
        newNode.next = current
        current.prev.next = newNode
        current.prev = newNode
    } else {
        // 从尾部遍历
        current := list.tail
        for i := list.size - 1; i > position; i-- {
            current = current.prev
        }
        // 在current之前插入新节点
        newNode.prev = current.prev
        newNode.next = current
        current.prev.next = newNode
        current.prev = newNode
    }
    list.size++
}

// 删除头节点
func (list *DoublyLinkedList) DeleteHead() {
    if list.IsEmpty() {
        fmt.Println("链表为空，无法删除")
        return
    }
    
    if list.head == list.tail {
        // 只有一个节点
        list.head = nil
        list.tail = nil
    } else {
        list.head = list.head.next
        list.head.prev = nil
    }
    list.size--
}

// 删除尾节点
func (list *DoublyLinkedList) DeleteTail() {
    if list.IsEmpty() {
        fmt.Println("链表为空，无法删除")
        return
    }
    
    if list.head == list.tail {
        // 只有一个节点
        list.head = nil
        list.tail = nil
    } else {
        list.tail = list.tail.prev
        list.tail.next = nil
    }
    list.size--
}

// 删除指定位置的节点
func (list *DoublyLinkedList) DeleteAtPosition(position int) {
    // 位置无效
    if position < 0 || position >= list.size {
        fmt.Println("位置无效")
        return
    }
    
    // 删除头节点
    if position == 0 {
        list.DeleteHead()
        return
    }
    
    // 删除尾节点
    if position == list.size-1 {
        list.DeleteTail()
        return
    }
    
    // 删除中间节点
    // 判断从头部还是尾部遍历更快
    if position <= list.size/2 {
        // 从头部遍历
        current := list.head
        for i := 0; i < position; i++ {
            current = current.next
        }
        current.prev.next = current.next
        current.next.prev = current.prev
    } else {
        // 从尾部遍历
        current := list.tail
        for i := list.size - 1; i > position; i-- {
            current = current.prev
        }
        current.prev.next = current.next
        current.next.prev = current.prev
    }
    list.size--
}

// 删除第一个值为data的节点
func (list *DoublyLinkedList) Delete(data int) {
    if list.IsEmpty() {
        fmt.Println("链表为空，无法删除")
        return
    }
    
    // 删除的是头节点
    if list.head.data == data {
        list.DeleteHead()
        return
    }
    
    // 删除的是尾节点
    if list.tail.data == data {
        list.DeleteTail()
        return
    }
    
    // 删除的是中间节点
    current := list.head.next
    for current != nil && current != list.tail {
        if current.data == data {
            current.prev.next = current.next
            current.next.prev = current.prev
            list.size--
            return
        }
        current = current.next
    }
    
    fmt.Println("未找到要删除的元素")
}

// 查找节点
func (list *DoublyLinkedList) Search(data int) bool {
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

// 从头到尾打印链表
func (list *DoublyLinkedList) DisplayForward() {
    if list.IsEmpty() {
        fmt.Println("链表为空")
        return
    }
    
    result := "null <- "
    current := list.head
    for current != nil {
        result += fmt.Sprintf("%d", current.data)
        if current.next != nil {
            result += " <-> "
        } else {
            result += " -> "
        }
        current = current.next
    }
    result += "null"
    fmt.Println(result)
}

// 从尾到头打印链表
func (list *DoublyLinkedList) DisplayBackward() {
    if list.IsEmpty() {
        fmt.Println("链表为空")
        return
    }
    
    result := "null <- "
    current := list.tail
    for current != nil {
        result += fmt.Sprintf("%d", current.data)
        if current.prev != nil {
            result += " <-> "
        } else {
            result += " -> "
        }
        current = current.prev
    }
    result += "null"
    fmt.Println(result)
}

func main() {
    list := NewDoublyLinkedList()
    
    list.InsertAtTail(10)
    list.InsertAtTail(20)
    list.InsertAtTail(30)
    list.InsertAtHead(5)
    
    fmt.Println("从头到尾打印：")
    list.DisplayForward()  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null
    
    fmt.Println("从尾到头打印：")
    list.DisplayBackward() // 输出: null <- 30 <-> 20 <-> 10 <-> 5 -> null
    
    list.InsertAtPosition(15, 2)
    fmt.Println("插入15到位置2后：")
    list.DisplayForward()  // 输出: null <- 5 <-> 10 <-> 15 <-> 20 <-> 30 -> null
    
    list.Delete(15)
    fmt.Println("删除15后：")
    list.DisplayForward()  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null
    
    fmt.Printf("查找结果: %t\n", list.Search(20))  // 输出: 查找结果: true
    fmt.Printf("链表长度: %d\n", list.Size())      // 输出: 链表长度: 4
    
    list.DeleteHead()
    fmt.Println("删除头节点后：")
    list.DisplayForward()  // 输出: null <- 10 <-> 20 <-> 30 -> null
    
    list.DeleteTail()
    fmt.Println("删除尾节点后：")
    list.DisplayForward()  // 输出: null <- 10 <-> 20 -> null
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
    struct Node* prev;
} Node;

// 定义链表结构
typedef struct {
    Node* head;
    Node* tail;
    int size;
} DoublyLinkedList;

// 创建新链表
DoublyLinkedList* createList() {
    DoublyLinkedList* list = (DoublyLinkedList*)malloc(sizeof(DoublyLinkedList));
    if (list == NULL) {
        printf("内存分配失败\n");
        exit(1);
    }
    list->head = NULL;
    list->tail = NULL;
    list->size = 0;
    return list;
}

// 判断链表是否为空
bool isEmpty(DoublyLinkedList* list) {
    return list->head == NULL;
}

// 获取链表大小
int size(DoublyLinkedList* list) {
    return list->size;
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
    newNode->prev = NULL;
    return newNode;
}

// 在链表头部插入节点
void insertAtHead(DoublyLinkedList* list, int data) {
    Node* newNode = createNode(data);
    if (isEmpty(list)) {
        list->head = newNode;
        list->tail = newNode;
    } else {
        newNode->next = list->head;
        list->head->prev = newNode;
        list->head = newNode;
    }
    list->size++;
}

// 在链表尾部插入节点
void insertAtTail(DoublyLinkedList* list, int data) {
    Node* newNode = createNode(data);
    if (isEmpty(list)) {
        list->head = newNode;
        list->tail = newNode;
    } else {
        list->tail->next = newNode;
        newNode->prev = list->tail;
        list->tail = newNode;
    }
    list->size++;
}

// 在指定位置插入节点
void insertAtPosition(DoublyLinkedList* list, int data, int position) {
    // 位置无效
    if (position < 0 || position > list->size) {
        printf("位置无效\n");
        return;
    }
    
    // 插入位置为0，相当于在头部插入
    if (position == 0) {
        insertAtHead(list, data);
        return;
    }
    
    // 插入位置为size，相当于在尾部插入
    if (position == list->size) {
        insertAtTail(list, data);
        return;
    }
    
    // 插入到中间位置
    Node* newNode = createNode(data);
    // 判断从头部还是尾部遍历更快
    if (position <= list->size / 2) {
        // 从头部遍历
        Node* current = list->head;
        for (int i = 0; i < position; i++) {
            current = current->next;
        }
        // 在current之前插入新节点
        newNode->prev = current->prev;
        newNode->next = current;
        current->prev->next = newNode;
        current->prev = newNode;
    } else {
        // 从尾部遍历
        Node* current = list->tail;
        for (int i = list->size - 1; i > position; i--) {
            current = current->prev;
        }
        // 在current之前插入新节点
        newNode->prev = current->prev;
        newNode->next = current;
        current->prev->next = newNode;
        current->prev = newNode;
    }
    list->size++;
}

// 删除头节点
void deleteHead(DoublyLinkedList* list) {
    if (isEmpty(list)) {
        printf("链表为空，无法删除\n");
        return;
    }
    
    Node* temp = list->head;
    if (list->head == list->tail) {
        // 只有一个节点
        list->head = NULL;
        list->tail = NULL;
    } else {
        list->head = list->head->next;
        list->head->prev = NULL;
    }
    free(temp);
    list->size--;
}

// 删除尾节点
void deleteTail(DoublyLinkedList* list) {
    if (isEmpty(list)) {
        printf("链表为空，无法删除\n");
        return;
    }
    
    Node* temp = list->tail;
    if (list->head == list->tail) {
        // 只有一个节点
        list->head = NULL;
        list->tail = NULL;
    } else {
        list->tail = list->tail->prev;
        list->tail->next = NULL;
    }
    free(temp);
    list->size--;
}

// 删除指定位置的节点
void deleteAtPosition(DoublyLinkedList* list, int position) {
    // 位置无效
    if (position < 0 || position >= list->size) {
        printf("位置无效\n");
        return;
    }
    
    // 删除头节点
    if (position == 0) {
        deleteHead(list);
        return;
    }
    
    // 删除尾节点
    if (position == list->size - 1) {
        deleteTail(list);
        return;
    }
    
    // 删除中间节点
    Node* current;
    // 判断从头部还是尾部遍历更快
    if (position <= list->size / 2) {
        // 从头部遍历
        current = list->head;
        for (int i = 0; i < position; i++) {
            current = current->next;
        }
    } else {
        // 从尾部遍历
        current = list->tail;
        for (int i = list->size - 1; i > position; i--) {
            current = current->prev;
        }
    }
    current->prev->next = current->next;
    current->next->prev = current->prev;
    free(current);
    list->size--;
}

// 删除第一个值为data的节点
void deleteNode(DoublyLinkedList* list, int data) {
    if (isEmpty(list)) {
        printf("链表为空，无法删除\n");
        return;
    }
    
    // 删除的是头节点
    if (list->head->data == data) {
        deleteHead(list);
        return;
    }
    
    // 删除的是尾节点
    if (list->tail->data == data) {
        deleteTail(list);
        return;
    }
    
    // 删除的是中间节点
    Node* current = list->head->next;
    while (current != NULL && current != list->tail) {
        if (current->data == data) {
            current->prev->next = current->next;
            current->next->prev = current->prev;
            free(current);
            list->size--;
            return;
        }
        current = current->next;
    }
    
    printf("未找到要删除的元素\n");
}

// 查找节点
bool search(DoublyLinkedList* list, int data) {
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

// 从头到尾打印链表
void displayForward(DoublyLinkedList* list) {
    if (isEmpty(list)) {
        printf("链表为空\n");
        return;
    }
    
    printf("null <- ");
    Node* current = list->head;
    while (current != NULL) {
        printf("%d", current->data);
        if (current->next != NULL) {
            printf(" <-> ");
        } else {
            printf(" -> ");
        }
        current = current->next;
    }
    printf("null\n");
}

// 从尾到头打印链表
void displayBackward(DoublyLinkedList* list) {
    if (isEmpty(list)) {
        printf("链表为空\n");
        return;
    }
    
    printf("null <- ");
    Node* current = list->tail;
    while (current != NULL) {
        printf("%d", current->data);
        if (current->prev != NULL) {
            printf(" <-> ");
        } else {
            printf(" -> ");
        }
        current = current->prev;
    }
    printf("null\n");
}

// 释放链表内存
void freeList(DoublyLinkedList* list) {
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
    DoublyLinkedList* list = createList();
    
    insertAtTail(list, 10);
    insertAtTail(list, 20);
    insertAtTail(list, 30);
    insertAtHead(list, 5);
    
    printf("从头到尾打印：\n");
    displayForward(list);  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null
    
    printf("从尾到头打印：\n");
    displayBackward(list); // 输出: null <- 30 <-> 20 <-> 10 <-> 5 -> null
    
    insertAtPosition(list, 15, 2);
    printf("插入15到位置2后：\n");
    displayForward(list);  // 输出: null <- 5 <-> 10 <-> 15 <-> 20 <-> 30 -> null
    
    deleteNode(list, 15);
    printf("删除15后：\n");
    displayForward(list);  // 输出: null <- 5 <-> 10 <-> 20 <-> 30 -> null
    
    printf("查找结果: %s\n", search(list, 20) ? "true" : "false");  // 输出: 查找结果: true
    printf("链表长度: %d\n", size(list));                          // 输出: 链表长度: 4
    
    deleteHead(list);
    printf("删除头节点后：\n");
    displayForward(list);  // 输出: null <- 10 <-> 20 <-> 30 -> null
    
    deleteTail(list);
    printf("删除尾节点后：\n");
    displayForward(list);  // 输出: null <- 10 <-> 20 -> null
    
    // 释放内存
    freeList(list);
    
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 双向链表 的时间和空间复杂度分别是多少？**

双向链表 的核心时间复杂度为 O(1) / O(n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 双向链表？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 双向链表？**

每个节点同时持有 prev 与 next 双向指针，给定节点引用即可 O(1) 原地删除自身，LRU 缓存核心组件。在线性结构相关的刷题或工程研发中，当你遇到与 双向链表、Doubly Linked List、doubly 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，双向链表 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 双向链表 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 双向链表 在真实后端或前端软件工程中有哪些应用？**

作为线性结构中的基础构建模块，双向链表 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 双向链表 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「线性结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

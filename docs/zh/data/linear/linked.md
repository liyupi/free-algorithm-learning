# 单向链表 (Singly Linked List)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

单向链表是把零散存放在内存各个角落的节点，靠每个节点自带的一根 next 指针首尾串联起来的数据结构。它最大的优势是不需要提前申请一整块连续内存，已知前驱节点时插入和删除只需改两根指针就能 O(1) 完成，短板则是无法按编号直接跳转，查找元素只能从头挨个往后走。

日常项目里的哈希表拉链桶、操作系统空闲内存管理、区块链哈希链以及 Git 提交历史，底层都在大量运用单向链表思维。

新手刚学链表时，第一时间记住「指针牵线、不用搬家」和「虚拟头节点（Dummy Head）」这两大核心武器，就能避开九成以上的空指针和断链报错。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

![单向链表 Whiteboard Diagram](../../../../assets/whiteboard/linked-zh.jpg)

## 跟着线索纸条玩一场公园寻宝

鱼厂周末团建在公园玩寻宝游戏。这次奖品盒没有像储物柜那样紧挨着排成一排，而是散落在草坪、凉亭、石桥和湖边各个角落。

鱼皮手里只有一张起点卡片，写着「去草坪大树下找第 1 个盒子」。打开盒子后，里面除了装着数据 `10`，还贴着一张写着下一站地址 `0x3A20` 的线索纸条。顺着纸条一路跑到凉亭找到 `20`，再顺着新纸条跑到湖边找到 `30`，等到纸条上写着 `null`，整条寻宝路线就走到终点了。

单向链表（Singly Linked List）在计算机堆内存里的运作方式和这场寻宝游戏完全一致。操作系统不用费劲去凑一整块巨大的连续内存，每新增一个元素，只要随便找块空地塞下一个节点对象，把数据放进 `val` 字段，再把下一个节点的内存地址填进 `next` 指针里，整串数据就稳稳连起来了。

正因为每个节点之间靠指针牵线，想要在 `10` 和 `20` 中间塞进一个新节点 `15` 时，后面的 `20` 和 `30` 压根儿不用往后挪半步。你只需要先让新节点 `15` 的 `next` 指向 `20`，再把 `10` 的 `next` 改指向 `15`，两步改完就大功告成。

**千万记住插节点时的先后顺序：一定要先把新节点连上后半段，再断开前半段的旧连接，顺序写反会把整条后半段链表直接丢进内存黑洞。**

## 离散指针带来的取舍与复杂度

甩掉连续内存的束缚之后，单向链表在头部插入删除和按需动态分配内存上显得特别轻盈。哪怕程序一开始压根不知道会进来 10 条还是 100 万条数据，链表也可以来一个节点申请一块内存，绝不会像动态数组那样突然触发一次全量搬家扩容。

可硬币的另一面同样明显。如果鱼皮问你「公园里第 5 个宝盒装的是什么」，由于每个盒子只知道自己下一站在哪，你完全没法像数组那样算一下公式一步瞬移过去，只能老老实实从 `head` 头节点一步一步顺藤摸瓜走到第 5 站，时间复杂度是 $O(n)$。

更隐蔽的一点在于硬件缓存。数组元素肩并肩排在连续内存里，CPU 缓存行一次预取就能命中后面十几个元素；而链表节点散落在堆内存的东南西北，CPU 每跨过一根 `next` 指针都可能触发一次缓存未命中（Cache Miss），所以即使同样是 $O(n)$ 顺序遍历，链表的实测速度往往也比数组慢出一大截。

而且每个节点除了存业务数据之外，还得额外多花 8 字节（64 位系统下）存放 `next` 指针。我们可以把单向链表核心操作的真实代价汇总在一起对照记忆。

| 常见操作 | 底层发生了什么 | 时间复杂度 |
| --- | --- | --- |
| 按下标访问第 `i` 个节点 | 必须从 `head` 顺着 `next` 走 `i` 步 | $O(n)$ |
| 按值查找目标节点 | 从头逐个比对直到命中或遇到 `null` | $O(n)$ |
| 头部插入或删除 | 直接修改 `head` 指向，无需搬移元素 | $O(1)$ |
| 已知前驱节点的插入或删除 | 只需改写两根 `next` 指针 | $O(1)$ |
| 尾部插入（无尾指针） | 需先遍历到末尾再挂载 | $O(n)$ |
| 尾部插入（维护 `tail` 指针） | 直接挂在 `tail.next` 并更新 `tail` | $O(1)$ |

## 真实项目里单向链表用在哪

很多刚入行的同学听说工程里动态数组比链表更常用，就误以为单向链表只活在算法面试里。其实在底层基础软件里，单向链表依然牢牢占据着几块不可替代的阵地。

最经典的是哈希表的冲突拉链。你在 Java 里几乎天天用的 `HashMap`，底层是一排数组桶，当两个不同的键碰巧算出同一个桶位时，Java 就会把这些发生碰撞的键值对串成一条单向链表挂在桶下面（单桶超过 8 个才进一步升级成红黑树）。这里单桶长度极短，用单向链表省内存又好维护。

再往系统底层看，操作系统的内存分配器（如 C 语言的 `malloc` 或 JVM 内存池）会把被程序释放掉的零散空闲内存块，直接借用空闲块头部自己的空间串成一条「空闲链表（Free List）」。下次程序申请内存时，分配器只需 $O(1)$ 从空闲链表头部摘下一块递出去，连额外的管理数组都不需要。

在多线程高并发基础设施里，很多无锁栈和无锁队列（比如 Java 里的 `ConcurrentLinkedQueue`）都基于单向链表配合硬件原子指令 CAS 构建。因为每次入队出队只需原子地替换一根 `next` 指针，完全不用像数组那样为整块扩容加全局大锁。

像 Git 版本控制系统的提交记录和区块链的区块连接，在逻辑模型上也是典型的单向链式结构，每个新提交都存着指向父提交的哈希指针，顺着指针就能一路回溯整条历史脉络。

## 单向链表和数组怎么选型不纠结

把数组和单向链表放在一起对比，你会对「内存布局决定数据结构性格」有刻骨铭心的体会。

![数组与链表内存布局对比](../../../../assets/whiteboard/array-vs-linked-zh.jpg)

在平时写业务代码（比如编程导航的帖子列表或面试鸭的题目分页）时，95% 以上的普通列表场景直接用动态数组就够了，不仅下标访问快、遍历缓存命中率高，内存占用也更紧凑。只有当你明确需要高频头部插删、无锁并发指针替换，或者绝不想承受动态数组偶尔扩容搬家带来的延迟毛刺时，单向链表才是最趁手的选择。更细致的选型维度可以直接对照 [数组 vs 链表深度对比](https://algo.codefather.cn/compare/array-vs-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 写链表题不翻车的两大核心神技

新手写链表代码最容易被两件事折磨得怀疑人生，一是删头节点时到处写空指针特判，二是反转链表时一改指针就把后半段弄丢。只要掌握下面这两招，链表代码立刻变得清爽利落。

第一招叫**虚拟头节点（Dummy Head）**。假设链表是 `10 -> 20 -> 30`，现在要删除值为 `10` 的节点。因为 `10` 刚好是头节点，它前面没有前驱节点，不加哨兵就必须单独写一套 `if (head.val === 10)` 的特殊分支。

![虚拟头节点统一链表删除逻辑](../../../../assets/whiteboard/linked-dummy-head-zh.jpg)

如果我们在真正的 `head` 前面顺手挂一个不存真实业务的占位节点 `dummy = new ListNode(-1, head)`，从此整个链表里每一个真实节点（包括原本的头节点）都稳稳拥有前驱！无论删头部还是删中间，统一一句 `prev.next = prev.next.next` 就能搞定，方法结束时直接 `return dummy.next` 即可。

第二招是**三指针原地反转**，也就是大厂一面常客「反转链表（LeetCode 206）」。想把 `1 -> 2 -> 3` 原地翻转成 `3 -> 2 -> 1`，只要盯紧 `prev`、`cur`、`next` 三个变量，每轮死守三步口诀：先存下一站、调转当前箭头、双双向右前移。

![单向链表三指针原地反转过程](../../../../assets/whiteboard/linked-reverse-3ptr-zh.jpg)

你看图里第 ① 步最关键，必须先把 `cur.next` 存进 `next` 抓牢，再去改写 `cur.next = prev`。循环一直跑到 `cur === null` 为止，此时 `prev` 刚好停在原来的尾节点 `3` 上，也就是反转后的全新表头，全程只用了 $O(n)$ 时间和 $O(1)$ 额外空间。

## 动手实现单向链表与经典算法

光画图还不够扎实，接下来我们用两套可运行代码工坊把单向链表吃透。

### 1、用虚拟头节点手写完整单向链表

下面这份 `MySinglyLinkedList` 用虚拟头节点统一了头插、尾插、指定位置插入和删除逻辑，你可以切换六种语言对照指针写法，并在 JavaScript 标签页直接点击「运行代码」验证结果。

#### 💻 带虚拟头节点的单向链表（MySinglyLinkedList）

<details open>
<summary><b>Python</b></summary>

```python
class ListNode:
    def __init__(self, val=0, next_node=None):
        self.val = val
        self.next = next_node


class MySinglyLinkedList:
    def __init__(self):
        self.dummy = ListNode(-1)
        self.size = 0

    def get(self, index: int):
        if index < 0 or index >= self.size:
            raise IndexError("下标越界")
        cur = self.dummy.next
        for _ in range(index):
            cur = cur.next
        return cur.val

    def insert_at(self, index: int, val) -> None:
        if index < 0 or index > self.size:
            raise IndexError("插入位置越界")
        prev = self.dummy
        for _ in range(index):
            prev = prev.next
        prev.next = ListNode(val, prev.next)
        self.size += 1

    def remove_at(self, index: int):
        if index < 0 or index >= self.size:
            raise IndexError("删除位置越界")
        prev = self.dummy
        for _ in range(index):
            prev = prev.next
        removed = prev.next.val
        prev.next = prev.next.next
        self.size -= 1
        return removed
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

class MySinglyLinkedList {
  constructor() {
    this.dummy = new ListNode(-1); // 虚拟头节点统一所有边界
    this.size = 0;
  }

  // O(n) 按下标读取
  get(index) {
    if (index < 0 || index >= this.size) throw new RangeError("下标越界");
    let cur = this.dummy.next;
    for (let i = 0; i < index; i++) cur = cur.next;
    return cur.val;
  }

  // 头部 O(1)，任意位置 O(n) 插入
  insertAt(index, val) {
    if (index < 0 || index > this.size) throw new RangeError("插入位置越界");
    let prev = this.dummy;
    for (let i = 0; i < index; i++) prev = prev.next;
    // 先连后半段，再连前半段，绝不断链
    prev.next = new ListNode(val, prev.next);
    this.size++;
  }

  // 头部 O(1)，任意位置 O(n) 删除
  removeAt(index) {
    if (index < 0 || index >= this.size) throw new RangeError("删除位置越界");
    let prev = this.dummy;
    for (let i = 0; i < index; i++) prev = prev.next;
    const removed = prev.next.val;
    prev.next = prev.next.next;
    this.size--;
    return removed;
  }

  toArray() {
    const out = [];
    let cur = this.dummy.next;
    while (cur) {
      out.push(cur.val);
      cur = cur.next;
    }
    return out;
  }
}

// 运行演示与自测
const list = new MySinglyLinkedList();
list.insertAt(0, 10);
list.insertAt(1, 30);
list.insertAt(1, 20);
console.log("插入后链表:", list.toArray());
const delHead = list.removeAt(0); // 删头节点无需任何特判
console.log("删掉原头节点:", delHead, "当前链表:", list.toArray());
console.log(delHead === 10 && list.get(0) === 20 && list.size === 2 ? "✅ 单向链表增删全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class ListNode<T> {
  constructor(public val: T, public next: ListNode<T> | null = null) {}
}

class MySinglyLinkedList<T> {
  private dummy = new ListNode<T>(null as unknown as T);
  public size = 0;

  get(index: number): T {
    if (index < 0 || index >= this.size) throw new RangeError("Index out of bounds");
    let cur = this.dummy.next;
    for (let i = 0; i < index; i++) cur = cur!.next;
    return cur!.val;
  }

  insertAt(index: number, val: T): void {
    if (index < 0 || index > this.size) throw new RangeError("Insert index out of bounds");
    let prev = this.dummy;
    for (let i = 0; i < index; i++) prev = prev.next!;
    prev.next = new ListNode<T>(val, prev.next);
    this.size++;
  }

  removeAt(index: number): T {
    if (index < 0 || index >= this.size) throw new RangeError("Delete index out of bounds");
    let prev = this.dummy;
    for (let i = 0; i < index; i++) prev = prev.next!;
    const removed = prev.next!.val;
    prev.next = prev.next!.next;
    this.size--;
    return removed;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MySinglyLinkedList {
    private static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    private final Node dummy = new Node(-1, null);
    private int size = 0;

    public int get(int index) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("下标越界");
        Node cur = dummy.next;
        for (int i = 0; i < index; i++) cur = cur.next;
        return cur.val;
    }

    public void insertAt(int index, int val) {
        if (index < 0 || index > size) throw new IndexOutOfBoundsException("插入位置越界");
        Node prev = dummy;
        for (int i = 0; i < index; i++) prev = prev.next;
        prev.next = new Node(val, prev.next);
        size++;
    }

    public int removeAt(int index) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("删除位置越界");
        Node prev = dummy;
        for (int i = 0; i < index; i++) prev = prev.next;
        int removed = prev.next.val;
        prev.next = prev.next.next;
        size--;
        return removed;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stdexcept>

class MySinglyLinkedList {
    struct Node {
        int val;
        Node* next;
        Node(int v, Node* n = nullptr) : val(v), next(n) {}
    };

    Node dummy{-1, nullptr};
    int size = 0;

public:
    ~MySinglyLinkedList() {
        Node* cur = dummy.next;
        while (cur) {
            Node* nxt = cur->next;
            delete cur;
            cur = nxt;
        }
    }

    int get(int index) const {
        if (index < 0 || index >= size) throw std::out_of_range("Index out of bounds");
        Node* cur = dummy.next;
        for (int i = 0; i < index; ++i) cur = cur->next;
        return cur->val;
    }

    void insertAt(int index, int val) {
        if (index < 0 || index > size) throw std::out_of_range("Insert out of bounds");
        Node* prev = &dummy;
        for (int i = 0; i < index; ++i) prev = prev->next;
        prev->next = new Node(val, prev->next);
        ++size;
    }

    int removeAt(int index) {
        if (index < 0 || index >= size) throw std::out_of_range("Delete out of bounds");
        Node* prev = &dummy;
        for (int i = 0; i < index; ++i) prev = prev->next;
        Node* target = prev->next;
        int removed = target->val;
        prev->next = target->next;
        delete target;
        --size;
        return removed;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "errors"

type ListNode struct {
	Val  int
	Next *ListNode
}

type MySinglyLinkedList struct {
	dummy *ListNode
	size  int
}

func NewSinglyLinkedList() *MySinglyLinkedList {
	return &MySinglyLinkedList{dummy: &ListNode{Val: -1}}
}

func (l *MySinglyLinkedList) InsertAt(index, val int) error {
	if index < 0 || index > l.size {
		return errors.New("insert index out of bounds")
	}
	prev := l.dummy
	for i := 0; i < index; i++ {
		prev = prev.Next
	}
	prev.Next = &ListNode{Val: val, Next: prev.Next}
	l.size++
	return nil
}

func (l *MySinglyLinkedList) RemoveAt(index int) (int, error) {
	if index < 0 || index >= l.size {
		return 0, errors.New("delete index out of bounds")
	}
	prev := l.dummy
	for i := 0; i < index; i++ {
		prev = prev.Next
	}
	removed := prev.Next.Val
	prev.Next = prev.Next.Next
	l.size--
	return removed, nil
}
```

</details>


### 2、实战三指针反转与快慢指针找中点

除了基础增删，链表面试题最常考的就是「三指针原地反转」和「快慢双指针」。快指针每次跨 2 步、慢指针每次跨 1 步，当快指针抵达链表末尾时，慢指针刚好稳稳停在链表正中间；如果链表里有环，快指针早晚会在环里从背后追上慢指针。

#### 💻 三指针原地反转 + 快慢指针找中点与判环

<details open>
<summary><b>Python</b></summary>

```python
def reverse_list(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    return prev


def find_middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow


def has_cycle(head) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class Node {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

// 1. 三指针原地反转链表：O(n) 时间，O(1) 空间
function reverseList(head) {
  let prev = null;
  let cur = head;
  while (cur) {
    const next = cur.next; // ① 先存下一站
    cur.next = prev;       // ② 调转箭头
    prev = cur;            // ③ 双双右移
    cur = next;
  }
  return prev;
}

// 2. 快慢双指针一趟找中点
function findMiddle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

// 3. Floyd 龟兔赛跑判环
function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

// 运行演示与自测
const n5 = new Node(5);
const n4 = new Node(4, n5);
const n3 = new Node(3, n4);
const n2 = new Node(2, n3);
const n1 = new Node(1, n2);
const mid = findMiddle(n1);
const revHead = reverseList(n1);
const vals = [];
for (let p = revHead; p; p = p.next) vals.push(p.val);
console.log("中点值:", mid.val, "反转结果:", vals);

// 构造环测试判环
n1.next = n3;
const cyclic = hasCycle(revHead);
console.log("构环后判环:", cyclic);
console.log(mid.val === 3 && vals.join(",") === "5,4,3,2,1" && cyclic ? "✅ 反转与快慢指针全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class Node<T> {
  constructor(public val: T, public next: Node<T> | null = null) {}
}

function reverseList<T>(head: Node<T> | null): Node<T> | null {
  let prev: Node<T> | null = null;
  let cur = head;
  while (cur) {
    const next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  return prev;
}

function findMiddle<T>(head: Node<T> | null): Node<T> | null {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;
  }
  return slow;
}

function hasCycle<T>(head: Node<T> | null): boolean {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LinkedListPatterns {
    static class Node {
        int val;
        Node next;
        Node(int val) { this.val = val; }
    }

    public static Node reverseList(Node head) {
        Node prev = null, cur = head;
        while (cur != null) {
            Node next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        return prev;
    }

    public static Node findMiddle(Node head) {
        Node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }

    public static boolean hasCycle(Node head) {
        Node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct Node {
    int val;
    Node* next;
    explicit Node(int v, Node* n = nullptr) : val(v), next(n) {}
};

Node* reverseList(Node* head) {
    Node* prev = nullptr;
    Node* cur = head;
    while (cur) {
        Node* nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }
    return prev;
}

Node* findMiddle(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

bool hasCycle(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func ReverseList(head *ListNode) *ListNode {
	var prev *ListNode
	cur := head
	for cur != nil {
		next := cur.Next
		cur.Next = prev
		prev = cur
		cur = next
	}
	return prev
}

func FindMiddle(head *ListNode) *ListNode {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}
	return slow
}

func HasCycle(head *ListNode) bool {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
		if slow == fast {
			return true
		}
	}
	return false
}
```

</details>


点击「运行代码」看看反转和判环断言全绿的过程，也可以点「编辑代码」把节点改成偶数个，亲自观察一下快慢指针停在哪个中点上。

## 单向链表的衍生变种与下一步路线

吃透单向链表之后，你很快就会碰到它的几位进化兄弟。最直接的升级版是给每个节点多配一根往回指的 `prev` 指针，变身成支持 $O(1)$ 原地自删的 [双向链表](https://algo.codefather.cn/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；如果把尾节点的 `next` 重新连回头节点，就能组成约瑟夫环游戏里的**循环链表**；如果在有序链表上方叠加多层随机「快车道」索引，还能进化出 Redis 有序集合底层用的 [跳表](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

趁着手感正热，推荐你沿着这条路线继续闯关。

第一步马上去学 [双向链表](https://algo.codefather.cn/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，彻底看透「多花一根指针」怎么换来 LRU 缓存最核心的 $O(1)$ 节点摘除能力。

第二步结合刚练过的快慢指针，系统梳理一遍 [双指针技巧](https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和链表最擅长的 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（链表归并排序甚至不需要额外数组空间）。

第三步动手刷两道下方关联的必考真题热身。先手撕 [反转链表](https://algo.codefather.cn/problems/206-reverse-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把三指针练成肌肉记忆，再写一遍 [合并两个有序链表](https://algo.codefather.cn/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体验虚拟头节点有多香。

## 配套 LeetCode 真题

- [#206 反转链表](https://leetcode.cn/problems/reverse-linked-list/) (Easy)
- [#21 合并两个有序链表](https://leetcode.cn/problems/merge-two-sorted-lists/) (Easy)
- [#141 环形链表](https://leetcode.cn/problems/linked-list-cycle/) (Easy)
- [#19 删除链表的倒数第 N 个结点](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/) (Medium)
- [#148 排序链表](https://leetcode.cn/problems/sort-list/) (Medium)

## 常见问题 (FAQ)

**Q: 单向链表插入和删除的时间复杂度到底是 O(1) 还是 O(n)？**

这要分两段看。如果你手里已经拿着目标位置的前驱节点引用，修改两根指针本身严格是 O(1)，头插和头删也永远是 O(1)；但如果你只知道要插到「第 k 个位置」或者删除「值为 x 的节点」，那么从头遍历寻找前驱节点这一步需要花费 O(n)，合起来整体就是 O(n)。

**Q: 为什么实际业务开发里很少有人直接用 Java 的 LinkedList，几乎清一色用 ArrayList？**

因为绝大多数业务列表是读多写少或者只在尾部追加，ArrayList 的尾部追加均摊 O(1)、按索引读取 O(1)，而且连续内存让遍历速度远超链表，内存还省掉大量节点对象头和指针开销。只有在真正需要 O(1) 头部弹出或已知节点原地摘除（如手写 LRU 缓存）时，链表才有显著优势。

**Q: 如何只用一次遍历就找出单向链表的正中间节点，或者倒数第 k 个节点？**

全部使用快慢双指针。找中点时让快指针每次走 2 步、慢指针走 1 步，快指针到末尾时慢指针刚好在中点；找倒数第 k 个节点时，先让快指针提前走 k 步拉开距离，再让快慢指针同步每次走 1 步，快指针抵达 null 时慢指针恰好停在倒数第 k 个节点上。

**Q: 只给待删节点本身、不给头指针，单向链表能 O(1) 删除它吗？**

只要它不是尾节点，可以通过一个巧妙的「狸猫换太子」技巧做到 O(1)：把下一个节点的值复制到当前节点，再把当前节点的 next 跳过下一个节点即可（对应 LeetCode 237）。但如果待删的是尾节点或者节点对象外部被引用着不能改值，单向链表就无能为力，必须升级成双向链表。

**Q: 给单向链表排序，为什么面试官几乎都推荐归并排序，不推荐快速排序？**

归并排序只需用快慢指针从中间拆开，合并两个有序链表时仅修改 next 指针即可完成，不仅严格保证 O(n log n) 且稳定，还省去了数组归并所需的 O(n) 辅助缓冲区；而快速排序依赖高效的双向随机访问来回交换，在单向链表上不仅代码别扭，还会丢失数组快排最大的 CPU 缓存优势。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

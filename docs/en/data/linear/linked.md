# Singly Linked List (单向链表)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Singly Linked List connects nodes scattered across heap memory by having each node store its data alongside a single next pointer. It needs no contiguous memory block and inserts or deletes in O(1) once you hold the predecessor, at the trade-off of O(n) sequential lookup.

Singly linked lists power hash-table collision chains, OS allocator free lists, lock-free queues, and versioned commit chains.

Beginners should lock in two intuitions right away: pointer rewiring avoids element shifting, and a Dummy Head sentinel eliminates special-case head bugs.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

![Singly Linked List Whiteboard Diagram](../../../../assets/whiteboard/linked-en.jpg)

## A Park Treasure Hunt in Memory

Imagine a treasure hunt where prize boxes are scattered across the lawn, pavilion, and lakeside instead of lined up like gym lockers. You start with one clue card pointing to box 1. Opening box 1 reveals value `10` plus a note pointing to address `0x3A20`. Following note after note leads you through `20` and `30` until a note says `null`.

A **Singly Linked List** works the exact same way inside heap memory. Nodes need no contiguous RAM block—each node stores its `val` plus a `next` pointer holding the address of the following node. Inserting `15` between `10` and `20` never shifts `20` or `30`: simply point `15.next` to `20`, then point `10.next` to `15`.

**Always attach the new node's `next` pointer to the remaining chain first before overwriting the predecessor's `next`, or you will orphan the entire tail of the list.**

## Trade-Offs and Complexity Intuition

Freeing data from contiguous storage gives linked lists $O(1)$ head mutations and dynamic per-node growth without occasional full-array resizes.

The trade-offs are equally sharp. Reaching the `k`-th element requires walking `k` pointers from `head` in $O(n)$. Worse, scattered heap allocations defeat CPU cache-line prefetching, causing frequent cache misses during scans, and every node spends an extra 8 bytes (on 64-bit systems) storing its `next` pointer.

| Operation | What Happens in Memory | Time Complexity |
| --- | --- | --- |
| Access index `i` | Walk `i` hops from `head` | $O(n)$ |
| Search by value | Traverse until match or `null` | $O(n)$ |
| Head insert / delete | Update `head` reference only | $O(1)$ |
| Insert / delete given predecessor | Rewire two `next` pointers | $O(1)$ |
| Tail insert (without `tail`) | Traverse full list to find end | $O(n)$ |
| Tail insert (with `tail` pointer) | Attach to `tail.next` and update `tail` | $O(1)$ |

## Real-World Engineering Applications

Even though dynamic arrays win for everyday lists, singly linked lists remain irreplaceable in systems infrastructure.

Hash tables such as Java's `HashMap` chain colliding entries inside each bucket using a short singly linked list (upgrading to a Red-Black Tree only if a bucket exceeds 8 nodes). OS memory allocators and JVM pools link freed blocks into an intrusive **Free List** so allocation pops a block in $O(1)$. Lock-free concurrent structures like `ConcurrentLinkedQueue` rely on singly linked nodes with atomic CAS pointer updates, and both Git commit graphs and blockchains follow the same backward-chaining pointer model.

## Array vs. Linked List

![Array vs Linked List memory layout](../../../../assets/whiteboard/array-vs-linked-en.jpg)

Use a dynamic array by default for general lists, indexed reads, and fast iteration. Reach for a linked list when you need $O(1)$ splices with existing node references, lock-free pointer swaps, or zero bulk-resize spikes. See our [Array vs. Linked List Guide](https://algo.codefather.cn/en/compare/array-vs-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for a complete breakdown.

## Two Game-Changing Linked List Techniques

First, master the **Dummy Head Sentinel**. Deleting the head node normally requires a separate `if` branch because it has no predecessor. Attaching a placeholder `dummy` before `head` guarantees every real node has a predecessor, unifying every deletion into `prev.next = prev.next.next` and returning `dummy.next`.

![Dummy Head sentinel unifies head and middle deletion](../../../../assets/whiteboard/linked-dummy-head-en.jpg)

Second, lock in **3-Pointer In-Place Reversal** (LeetCode 206). Across `prev`, `cur`, and `next`, repeat three steps until `cur === null`: save `next = cur.next`, flip `cur.next = prev`, and slide both pointers forward. That reverses the entire list in $O(n)$ time and $O(1)$ extra space.

![Three-pointer in-place linked list reversal](../../../../assets/whiteboard/linked-reverse-3ptr-en.jpg)

## Hands-On: Build a Linked List & Core Patterns

### 1. Singly Linked List With a Dummy Head

#### 💻 Singly Linked List with Dummy Head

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


### 2. In-Place Reversal, Middle Node, and Cycle Detection

Pairing a 2-step `fast` pointer with a 1-step `slow` pointer locates the middle node in one pass and detects cycles in $O(1)$ space (Floyd's Tortoise and Hare).

#### 💻 3-Pointer Reversal + Fast/Slow Middle & Cycle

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


## Extensions and What to Learn Next

1. Advance to [Doubly Linked List](https://algo.codefather.cn/en/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how adding one `prev` pointer enables $O(1)$ self-removal for LRU Caches.
2. Pair your pointer intuition with [Two Pointers](https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), plus explore [Skip Lists](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Cement your skills on [Reverse Linked List](https://algo.codefather.cn/en/problems/206-reverse-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Merge Two Sorted Lists](https://algo.codefather.cn/en/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#206 Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) (Easy)
- [#21 Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) (Easy)
- [#141 Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) (Easy)
- [#19 Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) (Medium)
- [#148 Sort List](https://leetcode.com/problems/sort-list/) (Medium)

## Frequently Asked Questions

**Q: Is insertion/deletion in a singly linked list O(1) or O(n)?**

Rewiring pointers once you hold the predecessor node is strictly O(1) (including head insert/delete). However, searching from head to locate index k or value x costs O(n) first.

**Q: Why do developers rarely use LinkedList over ArrayList in production?**

Dynamic arrays offer amortized O(1) append, O(1) indexing, far better CPU cache locality, and lower memory overhead. Linked lists shine mainly when you hold node references for O(1) splicing (like LRU cache) or need lock-free pointer chains.

**Q: How can you find the middle node or the k-th node from the end in a single pass?**

Use fast and slow pointers: move fast 2 steps and slow 1 step to land on the middle; advance fast by k steps first, then walk both together 1 step at a time to land on the k-th node from the end.

**Q: Can you delete a node in O(1) given only a pointer to that node (not head)?**

If it is not the tail node, copy node.next.val into node.val and bypass node.next (LeetCode 237). That trick fails on the tail node or when external references depend on node identity—true O(1) self-removal requires a Doubly Linked List.

**Q: Why is Merge Sort preferred over Quick Sort for sorting a linked list?**

Merge Sort splits via fast/slow pointers and merges sorted lists purely by rewiring next pointers with zero O(n) array buffer, guaranteeing stable O(n log n) time without requiring random access.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

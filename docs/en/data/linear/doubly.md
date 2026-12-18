# Doubly Linked List (双向链表)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Doubly Linked List extends a singly linked list by giving every node both a prev pointer and a next pointer, allowing traversal in both directions. Its signature superpower is O(1) self-removal: given only a direct reference to a node, you can detach it immediately without scanning from the head.

Doubly linked lists power browser back/forward history, playlist navigation, InnoDB B+ Tree leaf chains, OS process runqueues, and O(1) LRU Caches.

Remember two core principles first: one extra pointer buys O(1) self-deletion, and pairing head and tail sentinel nodes eliminates every boundary null check.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

![Doubly Linked List Whiteboard Diagram](../../../../assets/whiteboard/doubly-en.jpg)

## Understanding Doubly Linked Lists via a Podcast Playlist

Imagine listening to a three-episode podcast queue on your commute. With a singly linked list, tapping **Next** follows `next` effortlessly, yet tapping **Previous** hits a dead end—you would have to restart from episode 1 and walk forward again.

A **Doubly Linked List** solves this cleanly by giving every node a backward `prev` pointer alongside its value `val` and forward `next` pointer, plus `head` and `tail` handles at the two ends. You can traverse freely in either direction, and indexed lookup can even start from whichever end is closer to cut worst-case hops in half.

## Why One Extra Pointer Unlocks O(1) Self-Removal

Storing `prev` costs an extra 8 bytes per node (on 64-bit systems) and requires updating more pointers on mutation. Why do production engineers still rely on it heavily?

![Doubly linked list achieves O(1) self-removal via node.prev in two pointer writes](../../../../assets/whiteboard/doubly-self-remove-en.jpg)

Suppose you already hold a direct pointer to node `20` (for instance, fetched in $O(1)$ from a hash map) and want to remove it immediately. A singly linked list cannot reach node `10` without walking $O(n)$ from `head`. A doubly linked list reads `node.prev` and `node.next` directly and bypasses `node` in just two assignments:

```
node.prev.next = node.next
node.next.prev = node.prev
```

**That strict $O(1)$ self-removal regardless of list size is the entire architectural reason Doubly Linked Lists exist.**

| Operation | Underlying Mechanics | Time Complexity |
| --- | --- | --- |
| Head insert / delete | Update pointers at `head` | $O(1)$ |
| Tail insert / delete | Update pointers directly via `tail` | $O(1)$ |
| Delete given node reference | Connect `node.prev` and `node.next` directly | $O(1)$ |
| Move given node to head | Detach in $O(1)$, re-attach at head in $O(1)$ | $O(1)$ |
| Access / search by index or value | Walk sequentially from nearer end | $O(n)$ |
| Pointer overhead per node | Two pointers (`prev` + `next`) per node | $O(n)$ space |

## Real-World Engineering Applications

The most famous showcase of doubly linked lists is the [LRU Cache](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

![LRU Cache combining HashMap and Doubly Linked List for O(1) operations](../../../../assets/whiteboard/lruCache-en.jpg)

A HashMap maps each cache key to its node reference in $O(1)$, and the doubly linked list moves accessed nodes to the front or evicts the stalest node from the tail in $O(1)$.

Inside databases, MySQL InnoDB links every leaf page of its [B+ Tree](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) into a doubly linked list so both ascending and descending `ORDER BY` range scans sweep sequentially across leaves. Inside the Linux kernel, intrusive circular doubly linked lists (`list_head`) manage process runqueues, wait queues, and timers with $O(1)$ insertion and removal. Everyday applications also use them for browser navigation history, undo/redo timelines, and editable playlists.

## Doubly vs. Singly Linked List and Arrays

Stick to a singly linked list when you only traverse forward or need minimal per-node overhead (such as hash-table collision chains). Switch to a doubly linked list whenever you need $O(1)$ tail deletion, backward iteration, or $O(1)$ self-removal given a node pointer. Compare memory layouts in [Array vs. Linked List](https://algo.codefather.cn/en/compare/array-vs-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and cache policies in [LRU vs. LFU Cache](https://algo.codefather.cn/en/compare/lru-vs-lfu?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Dual Sentinels: Zero Null Checks Forever

Manual doubly linked lists become bug-prone around empty lists, single-element lists, and head/tail boundaries. Adding **both a dummy `head` sentinel and a dummy `tail` sentinel** initialized with `head.next = tail` and `tail.prev = head` guarantees that every real node always sits between two non-null neighbors.

![Dual head/tail sentinels and 4-pointer insertion with zero null checks](../../../../assets/whiteboard/doubly-sentinel-insert-en.jpg)

When inserting node `x` between `prevNode` and `nextNode`, follow the clean 4-pointer rhythm—connect `x` outward first (`x.prev = prevNode`, `x.next = nextNode`), then connect neighbors back (`prevNode.next = x`, `nextNode.prev = x`). Zero `if` checks needed.

## Hands-On: Dual-Sentinel Doubly Linked List

The implementation below includes $O(1)$ `addFirst`, `addLast`, `removeNode`, and `moveToHead`—the exact backbone of an LRU Cache—verified with both forward and backward traversals to prove pointer symmetry.

#### 💻 Dual-Sentinel Doubly Linked List (with O(1) moveToHead)

<details open>
<summary><b>Python</b></summary>

```python
class DNode:
    def __init__(self, val=0):
        self.val = val
        self.prev = None
        self.next = None


class MyDoublyLinkedList:
    def __init__(self):
        self.head = DNode(-1)
        self.tail = DNode(-1)
        self.head.next = self.tail
        self.tail.prev = self.head
        self.size = 0

    def _insert_between(self, node: DNode, prev_node: DNode, next_node: DNode) -> None:
        node.prev = prev_node
        node.next = next_node
        prev_node.next = node
        next_node.prev = node
        self.size += 1

    def add_first(self, val) -> DNode:
        node = DNode(val)
        self._insert_between(node, self.head, self.head.next)
        return node

    def add_last(self, val) -> DNode:
        node = DNode(val)
        self._insert_between(node, self.tail.prev, self.tail)
        return node

    def remove_node(self, node: DNode):
        node.prev.next = node.next
        node.next.prev = node.prev
        node.prev = None
        node.next = None
        self.size -= 1
        return node.val

    def move_to_head(self, node: DNode) -> None:
        self.remove_node(node)
        self._insert_between(node, self.head, self.head.next)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class DNode {
  constructor(val) {
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

class MyDoublyLinkedList {
  constructor() {
    // 头尾双哨兵：真实节点永远夹在 head 和 tail 之间，零空指针特判
    this.head = new DNode(-1);
    this.tail = new DNode(-1);
    this.head.next = this.tail;
    this.tail.prev = this.head;
    this.size = 0;
  }

  // 在 prevNode 和 nextNode 之间插入新节点：先连自己，再连邻居
  _insertBetween(node, prevNode, nextNode) {
    node.prev = prevNode;
    node.next = nextNode;
    prevNode.next = node;
    nextNode.prev = node;
    this.size++;
  }

  // O(1) 表头插入，返回节点引用方便外部（如哈希表）持有
  addFirst(val) {
    const node = new DNode(val);
    this._insertBetween(node, this.head, this.head.next);
    return node;
  }

  // O(1) 表尾插入
  addLast(val) {
    const node = new DNode(val);
    this._insertBetween(node, this.tail.prev, this.tail);
    return node;
  }

  // O(1) 已知节点引用原地自删
  removeNode(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
    node.prev = null;
    node.next = null;
    this.size--;
    return node.val;
  }

  // O(1) 挪到表头（LRU 缓存命中热点的核心动作）
  moveToHead(node) {
    this.removeNode(node);
    this._insertBetween(node, this.head, this.head.next);
  }

  toArrayForward() {
    const res = [];
    for (let cur = this.head.next; cur !== this.tail; cur = cur.next) res.push(cur.val);
    return res;
  }

  toArrayBackward() {
    const res = [];
    for (let cur = this.tail.prev; cur !== this.head; cur = cur.prev) res.push(cur.val);
    return res;
  }
}

// 运行演示与正反向对称校验
const dll = new MyDoublyLinkedList();
const n1 = dll.addLast(10);
const n2 = dll.addLast(20);
const n3 = dll.addLast(30);
dll.moveToHead(n3);        // 30 命中缓存挪到表头 -> [30, 10, 20]
const del = dll.removeNode(n1); // O(1) 原地自删 10 -> [30, 20]
const fwd = dll.toArrayForward();
const bwd = dll.toArrayBackward();
console.log("删除:", del, "正向遍历:", fwd, "反向遍历:", bwd);
console.log(fwd.join(",") === "30,20" && bwd.join(",") === "20,30" && dll.size === 2 ? "✅ 双向链表正反链路校验通过" : "❌ 检查指针");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class DNode<T> {
  public prev: DNode<T> | null = null;
  public next: DNode<T> | null = null;
  constructor(public val: T) {}
}

class MyDoublyLinkedList<T> {
  private head = new DNode<T>(null as unknown as T);
  private tail = new DNode<T>(null as unknown as T);
  public size = 0;

  constructor() {
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private insertBetween(node: DNode<T>, prevNode: DNode<T>, nextNode: DNode<T>): void {
    node.prev = prevNode;
    node.next = nextNode;
    prevNode.next = node;
    nextNode.prev = node;
    this.size++;
  }

  addFirst(val: T): DNode<T> {
    const node = new DNode<T>(val);
    this.insertBetween(node, this.head, this.head.next!);
    return node;
  }

  addLast(val: T): DNode<T> {
    const node = new DNode<T>(val);
    this.insertBetween(node, this.tail.prev!, this.tail);
    return node;
  }

  removeNode(node: DNode<T>): T {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
    node.prev = null;
    node.next = null;
    this.size--;
    return node.val;
  }

  moveToHead(node: DNode<T>): void {
    this.removeNode(node);
    this.insertBetween(node, this.head, this.head.next!);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MyDoublyLinkedList {
    public static class DNode {
        public int val;
        public DNode prev, next;
        public DNode(int val) { this.val = val; }
    }

    private final DNode head = new DNode(-1);
    private final DNode tail = new DNode(-1);
    private int size = 0;

    public MyDoublyLinkedList() {
        head.next = tail;
        tail.prev = head;
    }

    private void insertBetween(DNode node, DNode prevNode, DNode nextNode) {
        node.prev = prevNode;
        node.next = nextNode;
        prevNode.next = node;
        nextNode.prev = node;
        size++;
    }

    public DNode addFirst(int val) {
        DNode node = new DNode(val);
        insertBetween(node, head, head.next);
        return node;
    }

    public DNode addLast(int val) {
        DNode node = new DNode(val);
        insertBetween(node, tail.prev, tail);
        return node;
    }

    public int removeNode(DNode node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
        node.prev = null;
        node.next = null;
        size--;
        return node.val;
    }

    public void moveToHead(DNode node) {
        removeNode(node);
        insertBetween(node, head, head.next);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
class MyDoublyLinkedList {
public:
    struct DNode {
        int val;
        DNode* prev = nullptr;
        DNode* next = nullptr;
        explicit DNode(int v) : val(v) {}
    };

private:
    DNode head{-1};
    DNode tail{-1};
    int size = 0;

    void insertBetween(DNode* node, DNode* prevNode, DNode* nextNode) {
        node->prev = prevNode;
        node->next = nextNode;
        prevNode->next = node;
        nextNode->prev = node;
        ++size;
    }

public:
    MyDoublyLinkedList() {
        head.next = &tail;
        tail.prev = &head;
    }

    ~MyDoublyLinkedList() {
        DNode* cur = head.next;
        while (cur != &tail) {
            DNode* nxt = cur->next;
            delete cur;
            cur = nxt;
        }
    }

    DNode* addLast(int val) {
        DNode* node = new DNode(val);
        insertBetween(node, tail.prev, &tail);
        return node;
    }

    void detach(DNode* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
        node->prev = nullptr;
        node->next = nullptr;
        --size;
    }

    void moveToHead(DNode* node) {
        detach(node);
        insertBetween(node, &head, head.next);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type DNode struct {
	Val  int
	Prev *DNode
	Next *DNode
}

type MyDoublyLinkedList struct {
	head *DNode
	tail *DNode
	size int
}

func NewDoublyLinkedList() *MyDoublyLinkedList {
	h := &DNode{Val: -1}
	t := &DNode{Val: -1}
	h.Next = t
	t.Prev = h
	return &MyDoublyLinkedList{head: h, tail: t}
}

func (l *MyDoublyLinkedList) insertBetween(node, prevNode, nextNode *DNode) {
	node.Prev = prevNode
	node.Next = nextNode
	prevNode.Next = node
	nextNode.Prev = node
	l.size++
}

func (l *MyDoublyLinkedList) AddLast(val int) *DNode {
	node := &DNode{Val: val}
	l.insertBetween(node, l.tail.Prev, l.tail)
	return node
}

func (l *MyDoublyLinkedList) RemoveNode(node *DNode) int {
	node.Prev.Next = node.Next
	node.Next.Prev = node.Prev
	node.Prev = nil
	node.Next = nil
	l.size--
	return node.Val
}

func (l *MyDoublyLinkedList) MoveToHead(node *DNode) {
	l.RemoveNode(node)
	l.insertBetween(node, l.head, l.head.Next)
}
```

</details>


## Extensions and What to Learn Next

1. Apply `removeNode` and `addFirst` right now to solve the #1 interview design classic: [LRU Cache](https://algo.codefather.cn/en/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. See how doubly linked lists also back [Deques](https://algo.codefather.cn/en/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then continue our linear progression with [Stack](https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Queue](https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#146 LRU Cache](https://leetcode.com/problems/lru-cache/) (Medium)
- [#234 Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) (Easy)
- [#24 Swap Nodes in Pairs](https://leetcode.com/problems/swap-nodes-in-pairs/) (Medium)
- [#25 Reverse Nodes in k-Group](https://leetcode.com/problems/reverse-nodes-in-k-group/) (Hard)

## Frequently Asked Questions

**Q: Does a Doubly Linked List make indexed access O(1)?**

No, indexed lookup remains O(n). However, checking whether index < size / 2 lets you walk from the closer end (head or tail), cutting maximum hops in half.

**Q: Why do clean implementations almost always include both dummy head and dummy tail sentinels?**

Without sentinels, empty lists, single-node lists, and head/tail updates require tedious null checks that easily introduce bugs. Dual sentinels guarantee every real node has valid neighbors on both sides.

**Q: Is Java's LinkedList backed by a singly or doubly linked list?**

Java's LinkedList is a doubly linked list with first and last pointers, implementing both List and Deque. Still, Java's own docs recommend ArrayDeque for stacks and queues due to far better cache locality and lower memory overhead.

**Q: Why does MySQL InnoDB connect B+ Tree leaf pages with a doubly linked list instead of a singly linked list?**

A singly linked list only accelerates ascending scans. Linking leaves bidirectionally lets InnoDB serve descending queries (ORDER BY DESC) by jumping to the right boundary and scanning backward sequentially.

**Q: Should you set node.prev = null and node.next = null after removing a node?**

Yes. Clearing dangling links helps garbage collection reclaim memory promptly and protects the list if callers accidentally attempt to remove the same node twice.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

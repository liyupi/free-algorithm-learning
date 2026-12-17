# LRU Cache (LRU 缓存)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

LRU Cache — The #1 coding interview design problem: HashMap + Doubly Linked List delivering strict O(1) get and put. Typical complexities: Access O(1), Search O(1), Insert O(1), Delete O(1), Space O(cap). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(1)` | `O(cap)` | `O(1)` |

![LRU Cache Whiteboard Diagram](../../../../assets/whiteboard/lruCache-en.jpg)

## When Your Desk Only Fits Two Books

Picture a tiny desk that holds only 2 reference books. Whenever you read a book, you place it right on top to mark it as most recently used.

When a 3rd book arrives and space runs out, you shelve the book buried at the bottom—the **Least Recently Used (LRU)** one.

## Why It Pairs a HashMap with a Doubly Linked List

Coding interviews (LC 146) require both `get(key)` and `put(key, val)` to run in strict **$O(1)$**.

1. **List alone?** Finding a key scans in $O(n)$.
2. **HashMap alone?** Lookup is $O(1)$, but a hash map cannot track recency order.
3. **HashMap + Singly Linked List?** Still fails! Moving a middle node to the head requires its `prev` pointer, which a singly linked list lacks.

Combine both: **`Map<key, Node>`** jumps to any node in $O(1)$, while a **Doubly Linked List** detaches, promotes to head, and evicts the tail in $O(1)$.

## Step-by-Step Trace (Capacity = 2)

| Operation | What happens | List order (hot → cold) |
| --- | --- | --- |
| `put("A", 1)` | Insert `A` at head | `[A:1]` |
| `put("B", 2)` | Insert `B` at head | `[B:2, A:1]` |
| `get("A")` | Hit `A`, promote to head | `[A:1, B:2]` |
| `put("C", 3)` | Full! Evict tail `B`, insert `C` | `[C:3, A:1]` |

## Add Two Dummy Sentinel Nodes

Initialize empty sentinel nodes `head <-> tail`. Every insert and removal happens strictly between two real nodes, completely eliminating empty-list and boundary null checks. Production systems like Redis `allkeys-lru`, OS page replacement, and MySQL InnoDB's Buffer Pool all build on this design.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class Node:
    __slots__ = ("key", "val", "prev", "next")
    def __init__(self, key=0, val=0):
        self.key, self.val = key, val
        self.prev = self.next = None

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.map: dict[int, Node] = {}
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, n: Node):
        n.prev.next, n.next.prev = n.next, n.prev

    def _add_first(self, n: Node):
        n.next, n.prev = self.head.next, self.head
        self.head.next.prev = n
        self.head.next = n

    def get(self, key: int) -> int:
        if key not in self.map:
            return -1
        n = self.map[key]
        self._remove(n); self._add_first(n)
        return n.val

    def put(self, key: int, val: int) -> None:
        if key in self.map:
            n = self.map[key]
            n.val = val
            self._remove(n); self._add_first(n)
            return
        n = Node(key, val)
        self.map[key] = n
        self._add_first(n)
        if len(self.map) > self.cap:
            lru = self.tail.prev
            self._remove(lru)
            del self.map[lru.key]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class DNode {
  constructor(key = 0, val = 0) {
    this.key = key; this.val = val;
    this.prev = null; this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.map = new Map();
    this.head = new DNode(); // 哨兵头
    this.tail = new DNode(); // 哨兵尾
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  _remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  _addFirst(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }

  get(key) {
    const node = this.map.get(key);
    if (!node) return -1;
    this._remove(node);
    this._addFirst(node);
    return node.val;
  }

  put(key, value) {
    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.val = value;
      this._remove(node);
      this._addFirst(node);
      return;
    }
    const node = new DNode(key, value);
    this.map.set(key, node);
    this._addFirst(node);
    if (this.map.size > this.cap) {
      const lru = this.tail.prev;
      this._remove(lru);
      this.map.delete(lru.key);
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class DNode {
  prev: DNode | null = null;
  next: DNode | null = null;
  constructor(public key = 0, public val = 0) {}
}

export class LRUCache {
  private map = new Map<number, DNode>();
  private head = new DNode();
  private tail = new DNode();

  constructor(private readonly cap: number) {
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private remove(n: DNode) { n.prev!.next = n.next; n.next!.prev = n.prev; }
  private addFirst(n: DNode) {
    n.next = this.head.next; n.prev = this.head;
    this.head.next!.prev = n; this.head.next = n;
  }

  get(key: number): number {
    const n = this.map.get(key);
    if (!n) return -1;
    this.remove(n); this.addFirst(n);
    return n.val;
  }

  put(key: number, val: number): void {
    const existing = this.map.get(key);
    if (existing) {
      existing.val = val; this.remove(existing); this.addFirst(existing);
      return;
    }
    const n = new DNode(key, val);
    this.map.set(key, n); this.addFirst(n);
    if (this.map.size > this.cap) {
      const lru = this.tail.prev!;
      this.remove(lru); this.map.delete(lru.key);
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class LRUCache {
    static class Node {
        int key, val; Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }
    private final int cap;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node head = new Node(0, 0), tail = new Node(0, 0);

    public LRUCache(int capacity) {
        this.cap = capacity;
        head.next = tail; tail.prev = head;
    }

    private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }
    private void addFirst(Node n) {
        n.next = head.next; n.prev = head;
        head.next.prev = n; head.next = n;
    }

    public int get(int key) {
        Node n = map.get(key);
        if (n == null) return -1;
        remove(n); addFirst(n);
        return n.val;
    }

    public void put(int key, int val) {
        if (map.containsKey(key)) {
            Node n = map.get(key);
            n.val = val; remove(n); addFirst(n);
            return;
        }
        Node n = new Node(key, val);
        map.put(key, n); addFirst(n);
        if (map.size() > cap) {
            Node lru = tail.prev;
            remove(lru); map.remove(lru.key);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
#include <list>

class LRUCache {
    int cap;
    std::list<std::pair<int, int>> dq;
    std::unordered_map<int, std::list<std::pair<int, int>>::iterator> mp;
public:
    explicit LRUCache(int capacity) : cap(capacity) {}
    int get(int key) {
        auto it = mp.find(key);
        if (it == mp.end()) return -1;
        dq.splice(dq.begin(), dq, it->second);
        return it->second->second;
    }
    void put(int key, int val) {
        if (auto it = mp.find(key); it != mp.end()) {
            it->second->second = val;
            dq.splice(dq.begin(), dq, it->second);
            return;
        }
        if ((int)dq.size() == cap) {
            mp.erase(dq.back().first);
            dq.pop_back();
        }
        dq.emplace_front(key, val);
        mp[key] = dq.begin();
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package cache

import "container/list"

type entry struct{ key, val int }

type LRUCache struct {
	cap int
	ll  *list.List
	mp  map[int]*list.Element
}

func NewLRU(capacity int) *LRUCache {
	return &LRUCache{cap: capacity, ll: list.New(), mp: make(map[int]*list.Element)}
}

func (c *LRUCache) Get(key int) int {
	if el, ok := c.mp[key]; ok {
		c.ll.MoveToFront(el)
		return el.Value.(*entry).val
	}
	return -1
}

func (c *LRUCache) Put(key, val int) {
	if el, ok := c.mp[key]; ok {
		el.Value.(*entry).val = val
		c.ll.MoveToFront(el)
		return
	}
	el := c.ll.PushFront(&entry{key, val})
	c.mp[key] = el
	if c.ll.Len() > c.cap {
		back := c.ll.Back()
		c.ll.Remove(back)
		delete(c.mp, back.Value.(*entry).key)
	}
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
/* Concept outline: open-addressed hash table + doubly linked node pool */
typedef struct DNode {
    int key, val;
    struct DNode *prev, *next;
} DNode;

static void detach(DNode *n) { n->prev->next = n->next; n->next->prev = n->prev; }
static void attachFront(DNode *head, DNode *n) {
    n->next = head->next; n->prev = head;
    head->next->prev = n; head->next = n;
}
```

</details>

## Curated LeetCode Practice

- [#146 LRU Cache](https://leetcode.com/problems/lru-cache/) (Medium)
- [#460 LFU Cache](https://leetcode.com/problems/lfu-cache/) (Hard)

## Frequently Asked Questions

**Q: Why does LRU Cache require a Doubly Linked List instead of a Singly Linked List?**

Promoting an accessed node to the front requires updating its predecessor's `next` pointer. A singly linked list lacks a `prev` pointer, forcing an O(n) traversal to find the predecessor and breaking strict O(1) guarantees.

**Q: Why must each linked-list node store both `key` and `val`?**

When evicting the tail node upon reaching capacity, you must also delete its entry from the HashMap in O(1) — which requires reading `node.key` directly from the evicted tail node.

**Q: Can I use Java's `LinkedHashMap` or Python's `OrderedDict` in an interview?**

In production code, built-in ordered maps are ideal. In coding interviews, mention them briefly and then implement the explicit HashMap + Doubly Linked List with dummy head/tail sentinels unless the interviewer explicitly waives it.

**Q: What is the difference between LRU and LFU caching?**

LRU evicts the least recently accessed item (great for shifting hot sets and simple O(1) code), whereas LFU evicts the least frequently accessed item (resistant to one-off bulk scans polluting the cache).

**Q: Why does Redis use approximate LRU instead of an exact doubly linked list?**

Maintained exact doubly linked pointers add 16 bytes per key and mutate pointers on every read. Redis instead stores a compact 24-bit clock per object and randomly samples a few keys on eviction, matching near-exact hit rates at far lower memory cost.

**Q: How do you make an LRU Cache thread-safe under high concurrency?**

Because `get()` mutates the linked list, simple RW locks serialize readers. Production caches shard keys across multiple independent LRU buckets (segmented locking) or batch recency updates asynchronously through ring buffers like Caffeine.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

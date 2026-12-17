# LRU Cache (LRU 缓存)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

LRU Cache — The #1 coding interview design problem: HashMap + Doubly Linked List delivering strict O(1) get and put. Typical complexities: Access O(1), Search O(1), Insert O(1), Delete O(1), Space O(cap). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(1)` | `O(cap)` | `O(1)` |

![LRU Cache Whiteboard Diagram](../../../../assets/whiteboard/lruCache-en.jpg)

## LRU Cache in Plain English

Think of your desk as a tiny cache that holds only 3 books. Whenever you open a book, you place it right on top (most recently used).

When a 4th book arrives and space runs out, you put away the book buried at the very bottom — the **Least Recently Used** one.

## Why It Must Be HashMap + Doubly Linked List

Coding interviews (LC 146) require both `get(key)` and `put(key, val)` to run in strict **$O(1)$**:

1. **List alone?** Lookup takes $O(n)$.
2. **HashMap alone?** No ordering — you cannot find the oldest key in $O(1)$.
3. **HashMap + Singly Linked List?** Still fails! Removing a node from the middle requires its `prev` pointer, which a singly linked list lacks.

Combine both: **`Map<key, Node>`** jumps directly to any node in $O(1)$, while a **Doubly Linked List** detaches, promotes to head, and evicts the tail in $O(1)$.

## Zero-Bug Trick: Dummy Head & Dummy Tail

Initialize two sentinel nodes `head <-> tail`. Every insert and delete happens strictly between two real pointers — completely eliminating empty-list and boundary null checks.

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

**Q: What are the time and space complexities of LRU Cache?**

LRU Cache operates in O(1) time and O(cap) space.

**Q: What is the fastest way for beginners to master LRU Cache?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose LRU Cache over alternatives?**

The #1 coding interview design problem: HashMap + Doubly Linked List delivering strict O(1) get and put. Reach for it whenever you encounter LRU 缓存, LRU Cache, lruCache requirements.

**Q: What is the #1 interview pitfall with LRU Cache?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

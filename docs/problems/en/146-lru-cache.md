# #146 LRU Cache (LRU 缓存)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/lru-cache/](https://leetcode.com/problems/lru-cache/)

LRU Cache achieves strict O(1) get and put operations by combining a HashMap with a doubly linked list. The HashMap jumps directly to any node in O(1), while the sentinel-guarded doubly linked list promotes accessed nodes to the front and evicts the least recently used tail node in O(1).

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | linked-list | `O(1)` | `O(capacity)` |

![#146 LRU Cache Whiteboard](../../../assets/whiteboard/lruCache-en.jpg)

## Original Summary

Design and implement a fixed-capacity cache following the Least Recently Used eviction policy, supporting O(1) average time for both get(key) and put(key, value). When inserting a new key at full capacity, evict the key that has gone the longest without being accessed or updated.

LRU Cache is one of the most frequently asked design-and-coding interview questions across the industry. Picture a desk that holds only a fixed stack of books: every time you read or add a book, you place it on top of the stack; whenever the stack overflows, you remove the book buried at the very bottom that has gone untouched the longest.

Achieving strict $O(1)$ time for both `get` and `put` is impossible with a single basic structure. A HashMap finds keys in $O(1)$ yet tracks no recency order. A list tracks recency order yet takes $O(n)$ to find a key. Even pairing a HashMap with a singly linked list falls short, because detaching an arbitrary node from the middle requires its `prev` pointer, which a singly linked list lacks.

Combining a HashMap with a doubly linked list solves both halves cleanly. The HashMap maps each `key` directly to its node object for $O(1)$ lookup, while the doubly linked list orders nodes from most recently used at the front to least recently used at the back for $O(1)$ removal, promotion, and eviction.

To keep pointer manipulation bug-free, initialize two dummy sentinel nodes `head` and `tail` linked to each other. Every real node lives strictly between two valid neighbors, turning detach and insert-at-front into fixed four-line routines with zero null edge cases.

Finally, make sure each node stores BOTH its `key` and its `val`. When capacity is exceeded and you evict `tail.prev`, you need `oldest.key` to delete that exact entry from the HashMap as well.

## Fresh Dry-Run Example

Suppose we initialize an LRU cache with capacity `2`. At the start, the list is simply `head <-> tail` and the map is empty.

Calling `put(10, 100)` inserts `(10, 100)` right after `head`: `head <-> (10,100) <-> tail`. Calling `put(20, 200)` inserts at the front: `head <-> (20,200) <-> (10,100) <-> tail`.

Next, `get(10)` locates `(10, 100)` via the map, promotes it to the front—making the order `head <-> (10,100) <-> (20,200) <-> tail`—and returns `100`. Now key `20` is the oldest item.

Then `put(30, 300)` adds `(30, 300)` at the front, pushing the size to 3 (over capacity 2). We evict `tail.prev`, which is `(20, 200)`, from both the doubly linked list and the HashMap. Afterward, `get(20)` returns `-1` while `get(30)` returns `300`.

**Complexity**: `O(1)` / `O(capacity)` — Both get and put perform constant-time map lookups and pointer updates for O(1) time, while storing at most capacity entries in O(capacity) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from __future__ import annotations
from typing import Optional


class DNode:
    def __init__(self, key: int = 0, val: int = 0) -> None:
        self.key = key
        self.val = val
        self.prev: Optional[DNode] = None
        self.next: Optional[DNode] = None


class LRUCache:
    def __init__(self, capacity: int) -> None:
        self.capacity = capacity
        self.cache: dict[int, DNode] = {}
        self.head = DNode()
        self.tail = DNode()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove_node(self, node: DNode) -> None:
        assert node.prev is not None and node.next is not None
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_to_front(self, node: DNode) -> None:
        assert self.head.next is not None
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node

    def _move_to_front(self, node: DNode) -> None:
        self._remove_node(node)
        self._add_to_front(node)

    def get(self, key: int) -> int:
        node = self.cache.get(key)
        if node is None:
            return -1
        self._move_to_front(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        existing = self.cache.get(key)
        if existing is not None:
            existing.val = value
            self._move_to_front(existing)
            return
        node = DNode(key, value)
        self.cache[key] = node
        self._add_to_front(node)
        if len(self.cache) > self.capacity:
            oldest = self.tail.prev
            assert oldest is not None
            self._remove_node(oldest)
            del self.cache[oldest.key]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class DNode {
  constructor(key = 0, val = 0) {
    this.key = key;
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
    this.head = new DNode();
    this.tail = new DNode();
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  _removeNode(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  _addToFront(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }

  _moveToFront(node) {
    this._removeNode(node);
    this._addToFront(node);
  }

  get(key) {
    const node = this.cache.get(key);
    if (!node) {
      return -1;
    }
    this._moveToFront(node);
    return node.val;
  }

  put(key, value) {
    const existing = this.cache.get(key);
    if (existing) {
      existing.val = value;
      this._moveToFront(existing);
      return;
    }
    const node = new DNode(key, value);
    this.cache.set(key, node);
    this._addToFront(node);
    if (this.cache.size > this.capacity) {
      const oldest = this.tail.prev;
      this._removeNode(oldest);
      this.cache.delete(oldest.key);
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class DNode {
  key: number;
  val: number;
  prev: DNode | null = null;
  next: DNode | null = null;
  constructor(key = 0, val = 0) {
    this.key = key;
    this.val = val;
  }
}

class LRUCache {
  private capacity: number;
  private cache: Map<number, DNode> = new Map();
  private head: DNode = new DNode();
  private tail: DNode = new DNode();

  constructor(capacity: number) {
    this.capacity = capacity;
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private removeNode(node: DNode): void {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
  }

  private addToFront(node: DNode): void {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next!.prev = node;
    this.head.next = node;
  }

  private moveToFront(node: DNode): void {
    this.removeNode(node);
    this.addToFront(node);
  }

  get(key: number): number {
    const node = this.cache.get(key);
    if (!node) {
      return -1;
    }
    this.moveToFront(node);
    return node.val;
  }

  put(key: number, value: number): void {
    const existing = this.cache.get(key);
    if (existing) {
      existing.val = value;
      this.moveToFront(existing);
      return;
    }
    const node = new DNode(key, value);
    this.cache.set(key, node);
    this.addToFront(node);
    if (this.cache.size > this.capacity) {
      const oldest = this.tail.prev!;
      this.removeNode(oldest);
      this.cache.delete(oldest.key);
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class LRUCache {
    static class DNode {
        int key;
        int val;
        DNode prev;
        DNode next;
        DNode(int key, int val) {
            this.key = key;
            this.val = val;
        }
    }

    private final int capacity;
    private final Map<Integer, DNode> cache = new HashMap<>();
    private final DNode head = new DNode(0, 0);
    private final DNode tail = new DNode(0, 0);

    public LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }

    private void removeNode(DNode node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void addToFront(DNode node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }

    private void moveToFront(DNode node) {
        removeNode(node);
        addToFront(node);
    }

    public int get(int key) {
        DNode node = cache.get(key);
        if (node == null) {
            return -1;
        }
        moveToFront(node);
        return node.val;
    }

    public void put(int key, int value) {
        DNode existing = cache.get(key);
        if (existing != null) {
            existing.val = value;
            moveToFront(existing);
            return;
        }
        DNode node = new DNode(key, value);
        cache.put(key, node);
        addToFront(node);
        if (cache.size() > capacity) {
            DNode oldest = tail.prev;
            removeNode(oldest);
            cache.remove(oldest.key);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
using namespace std;

class LRUCache {
    struct DNode {
        int key;
        int val;
        DNode* prev;
        DNode* next;
        DNode(int k = 0, int v = 0) : key(k), val(v), prev(nullptr), next(nullptr) {}
    };

    int capacity;
    unordered_map<int, DNode*> cache;
    DNode* head;
    DNode* tail;

    void removeNode(DNode* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }

    void addToFront(DNode* node) {
        node->next = head->next;
        node->prev = head;
        head->next->prev = node;
        head->next = node;
    }

    void moveToFront(DNode* node) {
        removeNode(node);
        addToFront(node);
    }

public:
    LRUCache(int cap) : capacity(cap) {
        head = new DNode();
        tail = new DNode();
        head->next = tail;
        tail->prev = head;
    }

    ~LRUCache() {
        DNode* curr = head;
        while (curr != nullptr) {
            DNode* nextNode = curr->next;
            delete curr;
            curr = nextNode;
        }
    }

    int get(int key) {
        auto it = cache.find(key);
        if (it == cache.end()) {
            return -1;
        }
        moveToFront(it->second);
        return it->second->val;
    }

    void put(int key, int value) {
        auto it = cache.find(key);
        if (it != cache.end()) {
            it->second->val = value;
            moveToFront(it->second);
            return;
        }
        DNode* node = new DNode(key, value);
        cache[key] = node;
        addToFront(node);
        if (static_cast<int>(cache.size()) > capacity) {
            DNode* oldest = tail->prev;
            removeNode(oldest);
            cache.erase(oldest->key);
            delete oldest;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

type dNode struct {
	key  int
	val  int
	prev *dNode
	next *dNode
}

type LRUCache struct {
	capacity int
	cache    map[int]*dNode
	head     *dNode
	tail     *dNode
}

func Constructor(capacity int) LRUCache {
	h := &dNode{}
	t := &dNode{}
	h.next = t
	t.prev = h
	return LRUCache{
		capacity: capacity,
		cache:    make(map[int]*dNode, capacity),
		head:     h,
		tail:     t,
	}
}

func (c *LRUCache) removeNode(node *dNode) {
	node.prev.next = node.next
	node.next.prev = node.prev
}

func (c *LRUCache) addToFront(node *dNode) {
	node.next = c.head.next
	node.prev = c.head
	c.head.next.prev = node
	c.head.next = node
}

func (c *LRUCache) moveToFront(node *dNode) {
	c.removeNode(node)
	c.addToFront(node)
}

func (c *LRUCache) Get(key int) int {
	node, ok := c.cache[key]
	if !ok {
		return -1
	}
	c.moveToFront(node)
	return node.val
}

func (c *LRUCache) Put(key int, value int) {
	if existing, ok := c.cache[key]; ok {
		existing.val = value
		c.moveToFront(existing)
		return
	}
	node := &dNode{key: key, val: value}
	c.cache[key] = node
	c.addToFront(node)
	if len(c.cache) > c.capacity {
		oldest := c.tail.prev
		c.removeNode(oldest)
		delete(c.cache, oldest.key)
	}
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Can we just use JavaScript's Map or Python's OrderedDict instead of writing a doubly linked list?**

In production code, JavaScript Map, Python OrderedDict, and Java LinkedHashMap are great shortcuts. In coding interviews, however, the whole goal is testing your command of combining a HashMap with manual doubly linked list pointers, so always implement the explicit structure.

**Q: Why do real systems like MySQL InnoDB and Redis modify classic LRU rather than using it verbatim?**

Classic LRU suffers from cache pollution: a single full table scan floods the front with one-off cold pages and evicts genuinely hot data. MySQL InnoDB splits its list into young and old sublists to guard against scans, while Redis approximates LRU via random sampling to avoid per-key pointer overhead.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

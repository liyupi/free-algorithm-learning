# LRU Cache (LRU 缓存)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

An LRU (Least Recently Used) Cache manages bounded memory by tracking recency: whenever capacity fills up, it evicts whichever key has gone untouched the longest. By pairing a HashMap with a Doubly Linked List, it guarantees strict $O(1)$ time for both `get` and `put`.

LRU drives Redis `allkeys-lru`, MySQL InnoDB's Buffer Pool, OS page replacement, and the #1 coding-interview design problem (LeetCode 146).

Remember one crisp blueprint: the HashMap jumps to any node in $O(1)$, while the Doubly Linked List detaches, promotes to head, and evicts the tail in $O(1)$.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(1)` | `O(cap)` | `O(1)` |

![LRU Cache Whiteboard Diagram](../../../../assets/whiteboard/lruCache-en.jpg)

## Keeping Only Two Books on a Tiny Desk

Picture a compact desk that fits only 2 reference books. Every time you open a book, you set it right on top to mark it as most recently used. When a 3rd book arrives and space runs out, you put away the book buried at the bottom—the one untouched the longest.

That simple policy—retain hot recently accessed items, evict the stalest one when full—is the **LRU (Least Recently Used) Cache**, grounded in temporal locality: data accessed just now is very likely to be accessed again soon.

## Why It Takes Both a HashMap and a Doubly Linked List

Coding interviews (LeetCode 146) and production caches require both `get(key)` and `put(key, val)` in strict **$O(1)$** time. No single basic structure achieves that alone:

- **Array or Linked List alone**: tracking order is easy, yet finding a key scans in $O(n)$.
- **HashMap alone**: lookup is $O(1)$, yet a [Hash Table](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) has no ordering to identify the stalest key.
- **HashMap + Singly Linked List**: still fails! Detaching a middle node requires its `prev` pointer, which a [Singly Linked List](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) lacks ($O(n)$ scan).

Pairing `Map<key, Node>` with a [Doubly Linked List](https://algo.codefather.cn/en/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) solves everything: the map jumps to any node in $O(1)$, and `prev` + `next` pointers detach, move to head, and evict the tail in $O(1)$.

| Operation | Internal Steps | Time Complexity |
| --- | --- | --- |
| `get(key)` | Map lookup; if found, detach node and move to head | $O(1)$ |
| `put(key, val)` (existing) | Map lookup, update value, promote to head | $O(1)$ |
| `put(key, val)` (new, space left) | Create node, insert at head, record in map | $O(1)$ |
| `put(key, val)` (full) | Remove tail node, delete `tail.key` from map, insert new head | $O(1)$ |
| Space Complexity | Map + Doubly Linked List holding at most `cap` nodes | $O(\text{cap})$ |

**One HashMap for $O(1)$ lookup plus one Doubly Linked List for $O(1)$ reordering—neither can do the job alone.**

## Step-by-Step Trace (Capacity = 2)

Convention: nodes near `head` are hot (most recent), nodes near `tail` are cold (evicted first).

![Four-step LRU Cache trace (capacity 2) showing promotion to head and tail eviction](../../../../assets/whiteboard/lruCache-trace-en.jpg)

| Operation | Action Taken | List Order (Hot → Cold) | Map Keys |
| --- | --- | --- | --- |
| `put("A", 1)` | Insert `A` at head | `[A:1]` | `{A}` |
| `put("B", 2)` | Insert `B` at head | `[B:2, A:1]` | `{A, B}` |
| `get("A")` | Hit `A`, promote to head | `[A:1, B:2]` | `{A, B}` |
| `put("C", 3)` | Full! Evict tail `B`, insert `C` | `[C:3, A:1]` | `{A, C}` |
| `get("B")` | Miss -> returns `-1` | `[C:3, A:1]` | `{A, C}` |

Watch a classic interview bug in Step 4: when evicting `tail.prev`, you must also delete that entry from the HashMap—which is why every node **must store both `key` and `val`**.

## Eliminate Edge Cases With Dummy Sentinel Nodes

Initialize two empty sentinel nodes `head <-> tail` so every real entry sits strictly between them. Unlinking any node is always 2 pointer assignments and inserting after `head` is always 4—zero null checks, zero empty-list branches.

![Dummy head and tail sentinels enabling null-free O(1) node detach and head insertion](../../../../assets/whiteboard/lruCache-sentinel-rewire-en.jpg)

## How Production Systems Adapt LRU

**Redis `allkeys-lru`** avoids maintaining a massive global doubly linked list across millions of keys. Instead, each object stores a 24-bit access clock and evicts the oldest key among a small random sample (`maxmemory-samples`), achieving near-identical hit rates with virtually zero pointer overhead.

**MySQL InnoDB Buffer Pool** guards against bulk table-scan **cache pollution** by splitting its LRU list into a 5/8 Young (hot) zone and a 3/8 Old (cold) zone: newly loaded pages enter Old first and only promote to Young after surviving an age window (`innodb_old_blocks_time`).

Frontend frameworks such as Vue's `<keep-alive max="10">` and edge CDNs rely on the exact same recency mechanics.

## LRU vs. LFU Trade-Offs

LRU adapts rapidly to shifting hot topics and stays tiny to implement, yet a single cold table scan can flush hot entries. [LFU Cache](https://algo.codefather.cn/en/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) resists cold scans by counting frequency, at the cost of extra metadata and stale-hot-key inertia. Compare both deeply in [LRU Cache vs. LFU Cache](https://algo.codefather.cn/en/compare/lru-vs-lfu?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Implement Strict O(1) LRU Cache From Scratch

Split pointer manipulation into clean `_remove` and `_addFirst` helpers, then run the live JavaScript self-check or switch across TypeScript, Python, Java, C++, and Go:

#### 💻 Strict O(1) LRU Cache (HashMap + Sentinel DLL)

<details open>
<summary><b>Python</b></summary>

```python
class DNode:
    __slots__ = ("key", "val", "prev", "next")

    def __init__(self, key=0, val=0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None


class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache: dict[int, DNode] = {}
        self.head = DNode()
        self.tail = DNode()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node: DNode) -> None:
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_first(self, node: DNode) -> None:
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        node = self.cache.get(key)
        if not node:
            return -1
        self._remove(node)
        self._add_first(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if self.capacity <= 0:
            return
        if key in self.cache:
            node = self.cache[key]
            node.val = value
            self._remove(node)
            self._add_first(node)
            return
        if len(self.cache) == self.capacity:
            oldest = self.tail.prev
            self._remove(oldest)
            del self.cache[oldest.key]
        fresh = DNode(key, value)
        self._add_first(fresh)
        self.cache[key] = fresh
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
    this.map = new Map();
    // 虚拟哨兵头尾节点，彻底省去所有空指针分支
    this.head = new DNode();
    this.tail = new DNode();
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

  _moveToHead(node) {
    this._remove(node);
    this._addFirst(node);
  }

  get(key) {
    const node = this.map.get(key);
    if (!node) return -1;
    this._moveToHead(node);
    return node.val;
  }

  put(key, value) {
    if (this.capacity <= 0) return;
    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.val = value;
      this._moveToHead(node);
      return;
    }
    if (this.map.size === this.capacity) {
      const oldest = this.tail.prev;
      this._remove(oldest);
      this.map.delete(oldest.key);
    }
    const fresh = new DNode(key, value);
    this._addFirst(fresh);
    this.map.set(key, fresh);
  }
}

// 运行 LeetCode 146 经典样例自测
const lru = new LRUCache(2);
lru.put("A", 1);
lru.put("B", 2);
const r1 = lru.get("A"); // 1，A 晋升表头
lru.put("C", 3);         // 淘汰 B
const r2 = lru.get("B"); // -1
lru.put("D", 4);         // 淘汰 A
const r3 = lru.get("A"); // -1
const r4 = lru.get("C"); // 3
const r5 = lru.get("D"); // 4
console.log("查询结果:", [r1, r2, r3, r4, r5]);
console.log(r1 === 1 && r2 === -1 && r3 === -1 && r4 === 3 && r5 === 4
  ? "✅ LRU 缓存 O(1) 读写与淘汰测试全部通过"
  : "❌ 检查链表指针操作");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class DNode<K, V> {
  prev: DNode<K, V> | null = null;
  next: DNode<K, V> | null = null;
  constructor(public key?: K, public val?: V) {}
}

class LRUCache<K, V> {
  private map = new Map<K, DNode<K, V>>();
  private head = new DNode<K, V>();
  private tail = new DNode<K, V>();

  constructor(private readonly capacity: number) {
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private remove(node: DNode<K, V>): void {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
  }

  private addFirst(node: DNode<K, V>): void {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next!.prev = node;
    this.head.next = node;
  }

  get(key: K): V | undefined {
    const node = this.map.get(key);
    if (!node) return undefined;
    this.remove(node);
    this.addFirst(node);
    return node.val;
  }

  put(key: K, value: V): void {
    if (this.capacity <= 0) return;
    const existing = this.map.get(key);
    if (existing) {
      existing.val = value;
      this.remove(existing);
      this.addFirst(existing);
      return;
    }
    if (this.map.size === this.capacity) {
      const oldest = this.tail.prev!;
      this.remove(oldest);
      this.map.delete(oldest.key!);
    }
    const fresh = new DNode(key, value);
    this.addFirst(fresh);
    this.map.set(key, fresh);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.HashMap;
import java.util.Map;

public class LRUCache {
    private static class Node {
        int key, val;
        Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }

    private final int capacity;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node head = new Node(0, 0);
    private final Node tail = new Node(0, 0);

    public LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void addFirst(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }

    public int get(int key) {
        Node node = map.get(key);
        if (node == null) return -1;
        remove(node);
        addFirst(node);
        return node.val;
    }

    public void put(int key, int value) {
        if (capacity <= 0) return;
        Node node = map.get(key);
        if (node != null) {
            node.val = value;
            remove(node);
            addFirst(node);
            return;
        }
        if (map.size() == capacity) {
            Node oldest = tail.prev;
            remove(oldest);
            map.remove(oldest.key);
        }
        Node fresh = new Node(key, value);
        addFirst(fresh);
        map.put(key, fresh);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <list>
#include <unordered_map>
#include <utility>

class LRUCache {
    int capacity;
    std::list<std::pair<int, int>> dll;
    std::unordered_map<int, std::list<std::pair<int, int>>::iterator> pos;

public:
    explicit LRUCache(int cap) : capacity(cap) {}

    int get(int key) {
        auto it = pos.find(key);
        if (it == pos.end()) return -1;
        dll.splice(dll.begin(), dll, it->second);
        return it->second->second;
    }

    void put(int key, int value) {
        if (capacity <= 0) return;
        auto it = pos.find(key);
        if (it != pos.end()) {
            it->second->second = value;
            dll.splice(dll.begin(), dll, it->second);
            return;
        }
        if (static_cast<int>(dll.size()) == capacity) {
            pos.erase(dll.back().first);
            dll.pop_back();
        }
        dll.emplace_front(key, value);
        pos[key] = dll.begin();
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type dNode struct {
	key, val   int
	prev, next *dNode
}

type LRUCache struct {
	cap        int
	m          map[int]*dNode
	head, tail *dNode
}

func NewLRUCache(capacity int) *LRUCache {
	h, t := &dNode{}, &dNode{}
	h.next, t.prev = t, h
	return &LRUCache{cap: capacity, m: make(map[int]*dNode, capacity), head: h, tail: t}
}

func (c *LRUCache) remove(n *dNode) {
	n.prev.next = n.next
	n.next.prev = n.prev
}

func (c *LRUCache) addFirst(n *dNode) {
	n.next = c.head.next
	n.prev = c.head
	c.head.next.prev = n
	c.head.next = n
}

func (c *LRUCache) Get(key int) int {
	n, ok := c.m[key]
	if !ok {
		return -1
	}
	c.remove(n)
	c.addFirst(n)
	return n.val
}

func (c *LRUCache) Put(key, value int) {
	if c.cap <= 0 {
		return
	}
	if n, ok := c.m[key]; ok {
		n.val = value
		c.remove(n)
		c.addFirst(n)
		return
	}
	if len(c.m) == c.cap {
		oldest := c.tail.prev
		c.remove(oldest)
		delete(c.m, oldest.key)
	}
	fresh := &dNode{key: key, val: value}
	c.addFirst(fresh)
	c.m[key] = fresh
}
```

</details>


## Modern Extensions & What to Learn Next

Production caches combine recency and frequency via **LRU-K** (requiring $K$ hits before entering the hot queue) and **W-TinyLFU** (used by Java's **Caffeine** cache, blending a small LRU admission window with a decaying Count-Min Sketch).

Next, level up to [LFU Cache](https://algo.codefather.cn/en/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and cement your muscle memory by solving [LRU Cache (LeetCode 146)](https://algo.codefather.cn/en/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) from a blank editor.

## Curated LeetCode Practice

- [#146 LRU Cache](https://leetcode.com/problems/lru-cache/) (Medium)
- [#460 LFU Cache](https://leetcode.com/problems/lfu-cache/) (Hard)
- [#432 All O`one Data Structure](https://leetcode.com/problems/all-oone-data-structure/) (Hard)
- [#380 Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/) (Medium)

## Frequently Asked Questions

**Q: Why is LRU Cache (LeetCode 146) one of the most frequently asked coding interview questions?**

Without relying on obscure tricks, it simultaneously tests composite data-structure design, bug-free pointer manipulation with sentinels, clean helper decomposition, and practical systems awareness.

**Q: How do you make an LRU cache thread-safe under high concurrency without heavy lock contention?**

A single global mutex stalls concurrent reads since even get() mutates list links. Production caches shard into N independent striped LRU segments or buffer read events in lock-free ring buffers for batched async updates (like Caffeine).

**Q: Can Java's LinkedHashMap or Python's OrderedDict implement an LRU cache directly?**

Yes—Java's LinkedHashMap with accessOrder=true plus removeEldestEntry(), or Python's OrderedDict with move_to_end() and popitem(last=False), work in ~10 lines. In interviews, confirm whether manual doubly linked list code is expected.

**Q: Why does Redis use approximated LRU sampling instead of an exact doubly linked list?**

Maintaining 16 bytes of prev/next pointers across tens of millions of keys wastes hundreds of megabytes. Redis's 24-bit clock plus random sampling and a small eviction pool matches exact LRU closely at near-zero memory cost.

**Q: How do you add per-key TTL expiration to an LRU cache?**

Store an expireAt timestamp on each node and combine lazy expiration on get() (unlink & return -1 if expired) with periodic background sampling or a min-heap/timing wheel so stale untouched keys do not hold memory forever.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

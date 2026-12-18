# LFU Cache (LFU 缓存)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

An LFU (Least Frequently Used) Cache protects long-lived hot keys by evicting whichever item has the fewest total accesses when memory fills up—breaking frequency ties using LRU (least recently used first).

Redis 4.0+ `allkeys-lfu`, edge CDNs, hot product-detail caches, and LeetCode 460 rely on LFU to prevent one-time cold scans from flushing genuinely popular data.

Anchor immediately on its strict $O(1)$ triad: `keyToNode` HashMap, `freqToList` HashMap of Doubly Linked Lists, and a `minFreq` pointer tracking the lowest non-empty bucket.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(1)` | `O(cap)` | `O(1)` |

![LFU Cache Whiteboard Diagram](../../../../assets/whiteboard/lfuCache-en.jpg)

## Why a Reference Book Opened 100 Times Should Survive a Random Browse

Suppose your desk shelf fits only 2 books, and you have already opened your two favorite algorithm manuals 50 times each. At lunch, you briefly skim two obscure magazines once and set them down. Under [LRU Cache](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), those two one-off magazines push both heavily used manuals straight off the shelf—a failure mode called **scan pollution**.

![LRU cache pollution vs. LFU hot-key protection under a burst of one-time cold scans](../../../../assets/whiteboard/lfuCache-vs-lru-scan-en.jpg)

An **LFU (Least Frequently Used) Cache** fixes this by attaching an access counter `freq` to every entry. When full, it evicts the key with the **lowest total frequency**; if multiple keys tie at the lowest frequency, it evicts the **least recently used** one among them. One-time scan items sit at `freq = 1` and get swept away before touching long-lived `freq = 50` favorites.

## Why Strict O(1) Uses Dual HashMaps Instead of a Min-Heap

Using a [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) ordered by `(freq, timestamp)` works conceptually, yet costs $O(\log n)$ per access. Achieving strict **$O(1)$** for both `get` and `put` (LeetCode 460) relies on three components working in lockstep:

1. **`keyToNode` (`Map<key, Node>`)**: locates any node in $O(1)$, storing `key`, `val`, and `freq`.
2. **`freqToList` (`Map<freq, DoublyList>`)**: groups all nodes sharing the same frequency inside a sentinel-bounded [Doubly Linked List](https://algo.codefather.cn/en/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Newly touched nodes move to the head; ties are broken naturally by evicting from the tail.
3. **`minFreq`**: a single integer tracking the smallest non-empty frequency bucket.

| Operation | Internal Steps | Time Complexity |
| --- | --- | --- |
| `get(key)` | Find node via `keyToNode`, detach from `freq` list, insert at `freq + 1` head, update `minFreq` if needed | $O(1)$ |
| `put` (existing) | Overwrite `val`, promote frequency via `_touch(node)` | $O(1)$ |
| `put` (new, space left) | Create `freq = 1` node at `freqToList[1]` head, set `minFreq = 1` | $O(1)$ |
| `put` (new, full) | Pop tail of `freqToList[minFreq]`, erase from `keyToNode`, insert new `freq = 1` node, set `minFreq = 1` | $O(1)$ |
| Space Complexity | Two hash maps plus up to `capacity` list nodes | $O(\text{cap})$ |

**Zero sorting, zero heap sift operations—every frequency promotion and eviction reduces to $O(1)$ pointer rewiring.**

## Two Rules That Keep minFreq Always Exact

Almost every LFU bug comes from mishandling `minFreq`. Only two transitions ever change it:

![Promoting a key to freq+1 and advancing minFreq only when the old minFreq bucket empties](../../../../assets/whiteboard/lfuCache-promote-en.jpg)

- **On frequency promotion (`_touch(node)`)**: after removing `node` from `freqToList[oldFreq]`, if `oldFreq === minFreq` AND that bucket is now empty, increment `minFreq` to `oldFreq + 1`. Otherwise leave `minFreq` untouched.
- **On inserting a brand-new key**: every new entry starts with `freq = 1`, so immediately assign `minFreq = 1` regardless of what `minFreq` was before.

| Step | Frequency Buckets (freq: Head → Tail) | `minFreq` | Why |
| --- | --- | --- | --- |
| `put(1, 10)` | `1: [1]` | `1` | New key enters bucket `1` |
| `put(2, 20)` | `1: [2, 1]` | `1` | `2` is newer than `1` |
| `get(1)` | `1: [2]`, `2: [1]` | `1` | Bucket `1` still holds `2`, so `minFreq` stays `1` |
| `put(3, 30)` | `1: [3]`, `2: [1]` | `1` | Full -> evict tail `2` from `minFreq=1`, add `3` |
| `get(3)` | `2: [3, 1]` | `2` | Bucket `1` emptied -> `minFreq` advances to `2`! |
| `put(4, 40)` | `1: [4]`, `2: [3]` | `1` | Full -> evict oldest tail `1` in bucket `2`, insert `4` -> `minFreq = 1` |

## How Real Production Systems Prevent Stale Hot Keys

Naive LFU has one real-world flaw: a flash-sale item hit 500,000 times during a 10-minute event can hog memory long after demand dies.

**Redis 4.0+ `allkeys-lfu`** solves this using a 24-bit object-header field split into a 16-bit decay timestamp and an 8-bit probabilistic **Morris logarithmic counter** (capped at `255`, initialized at `5` so newcomers are not evicted instantly). As minutes elapse past `lfu-decay-time`, counters automatically decay downward so yesterday's viral keys gracefully fade away. Similarly, **Caffeine's W-TinyLFU** halves frequency counters periodically and pairs them with a tiny LRU admission window.

## Choosing Between LRU and LFU

Pick [LRU Cache](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when trends rotate fast and simplicity matters most; pick LFU (or decaying W-TinyLFU) when hot sets stay stable despite periodic cold scans or crawler traffic. Read the full comparison in [LRU Cache vs. LFU Cache](https://algo.codefather.cn/en/compare/lru-vs-lfu?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Implement Strict O(1) LFU Cache From Scratch

Encapsulating each frequency bucket inside a clean `DoublyList` helper keeps `LFUCache` concise and readable—do not forget the `capacity === 0` guard:

#### 💻 Strict O(1) LFU Cache (Dual Maps + Frequency Lists)

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict


class LFUNode:
    __slots__ = ("key", "val", "freq", "prev", "next")

    def __init__(self, key: int = 0, val: int = 0):
        self.key = key
        self.val = val
        self.freq = 1
        self.prev = None
        self.next = None


class DoublyList:
    def __init__(self):
        self.head = LFUNode()
        self.tail = LFUNode()
        self.head.next = self.tail
        self.tail.prev = self.head
        self.size = 0

    def add_first(self, node: LFUNode) -> None:
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node
        self.size += 1

    def remove(self, node: LFUNode) -> None:
        node.prev.next = node.next
        node.next.prev = node.prev
        self.size -= 1

    def pop_last(self) -> LFUNode | None:
        if self.size == 0:
            return None
        node = self.tail.prev
        self.remove(node)
        return node


class LFUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.min_freq = 0
        self.key_to_node: dict[int, LFUNode] = {}
        self.freq_to_list: dict[int, DoublyList] = defaultdict(DoublyList)

    def _touch(self, node: LFUNode) -> None:
        old_freq = node.freq
        old_list = self.freq_to_list[old_freq]
        old_list.remove(node)
        if old_freq == self.min_freq and old_list.size == 0:
            self.min_freq = old_freq + 1
        node.freq = old_freq + 1
        self.freq_to_list[node.freq].add_first(node)

    def get(self, key: int) -> int:
        node = self.key_to_node.get(key)
        if not node:
            return -1
        self._touch(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if self.capacity <= 0:
            return
        if key in self.key_to_node:
            node = self.key_to_node[key]
            node.val = value
            self._touch(node)
            return
        if len(self.key_to_node) == self.capacity:
            victim = self.freq_to_list[self.min_freq].pop_last()
            del self.key_to_node[victim.key]
        fresh = LFUNode(key, value)
        self.key_to_node[key] = fresh
        self.freq_to_list[1].add_first(fresh)
        self.min_freq = 1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class LFUNode {
  constructor(key = 0, val = 0) {
    this.key = key;
    this.val = val;
    this.freq = 1;
    this.prev = null;
    this.next = null;
  }
}

class DoublyList {
  constructor() {
    this.head = new LFUNode();
    this.tail = new LFUNode();
    this.head.next = this.tail;
    this.tail.prev = this.head;
    this.size = 0;
  }

  addFirst(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
    this.size++;
  }

  remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
    this.size--;
  }

  popLast() {
    if (this.size === 0) return null;
    const last = this.tail.prev;
    this.remove(last);
    return last;
  }
}

class LFUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.minFreq = 0;
    this.keyToNode = new Map();
    this.freqToList = new Map();
  }

  _getList(freq) {
    if (!this.freqToList.has(freq)) this.freqToList.set(freq, new DoublyList());
    return this.freqToList.get(freq);
  }

  _touch(node) {
    const oldFreq = node.freq;
    const oldList = this.freqToList.get(oldFreq);
    oldList.remove(node);
    // 只有原频次等于 minFreq 且原桶彻底空了，minFreq 才加 1
    if (oldFreq === this.minFreq && oldList.size === 0) {
      this.minFreq = oldFreq + 1;
    }
    node.freq = oldFreq + 1;
    this._getList(node.freq).addFirst(node);
  }

  get(key) {
    const node = this.keyToNode.get(key);
    if (!node) return -1;
    this._touch(node);
    return node.val;
  }

  put(key, value) {
    if (this.capacity <= 0) return;
    if (this.keyToNode.has(key)) {
      const node = this.keyToNode.get(key);
      node.val = value;
      this._touch(node);
      return;
    }
    if (this.keyToNode.size === this.capacity) {
      const victim = this.freqToList.get(this.minFreq).popLast();
      this.keyToNode.delete(victim.key);
    }
    const fresh = new LFUNode(key, value);
    this.keyToNode.set(key, fresh);
    this._getList(1).addFirst(fresh);
    this.minFreq = 1;
  }
}

// 运行 LeetCode 460 核心轨迹 + capacity=0 边界自测
const lfu = new LFUCache(2);
lfu.put(1, 10);
lfu.put(2, 20);
const a = lfu.get(1); // 10 (freq: 1->2, 2->1)
lfu.put(3, 30);       // 淘汰 freq=1 的 2
const b = lfu.get(2); // -1
const c = lfu.get(3); // 30 (freq: 1->2, 3->2, minFreq=2)
lfu.put(4, 40);       // 同频次 freq=2，淘汰更早用过的 1
const d = lfu.get(1); // -1
const e = lfu.get(3); // 30
const f = lfu.get(4); // 40
const zero = new LFUCache(0);
zero.put(9, 9);
console.log("轨迹输出:", [a, b, c, d, e, f], "零容量查询:", zero.get(9));
console.log(a === 10 && b === -1 && c === 30 && d === -1 && e === 30 && f === 40 && zero.get(9) === -1
  ? "✅ LFU 缓存严格 O(1) 频次晋升与同频 LRU 淘汰测试通过"
  : "❌ 检查 minFreq 或频次链表逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class LFUNode {
  freq = 1;
  prev: LFUNode | null = null;
  next: LFUNode | null = null;
  constructor(public key = 0, public val = 0) {}
}

class DoublyList {
  private head = new LFUNode();
  private tail = new LFUNode();
  public size = 0;

  constructor() {
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  addFirst(node: LFUNode): void {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next!.prev = node;
    this.head.next = node;
    this.size++;
  }

  remove(node: LFUNode): void {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
    this.size--;
  }

  popLast(): LFUNode | null {
    if (this.size === 0) return null;
    const last = this.tail.prev!;
    this.remove(last);
    return last;
  }
}

class LFUCache {
  private minFreq = 0;
  private keyToNode = new Map<number, LFUNode>();
  private freqToList = new Map<number, DoublyList>();

  constructor(private readonly capacity: number) {}

  private getList(freq: number): DoublyList {
    let list = this.freqToList.get(freq);
    if (!list) {
      list = new DoublyList();
      this.freqToList.set(freq, list);
    }
    return list;
  }

  private touch(node: LFUNode): void {
    const oldFreq = node.freq;
    const oldList = this.freqToList.get(oldFreq)!;
    oldList.remove(node);
    if (oldFreq === this.minFreq && oldList.size === 0) {
      this.minFreq = oldFreq + 1;
    }
    node.freq = oldFreq + 1;
    this.getList(node.freq).addFirst(node);
  }

  get(key: number): number {
    const node = this.keyToNode.get(key);
    if (!node) return -1;
    this.touch(node);
    return node.val;
  }

  put(key: number, value: number): void {
    if (this.capacity <= 0) return;
    const existing = this.keyToNode.get(key);
    if (existing) {
      existing.val = value;
      this.touch(existing);
      return;
    }
    if (this.keyToNode.size === this.capacity) {
      const victim = this.freqToList.get(this.minFreq)!.popLast()!;
      this.keyToNode.delete(victim.key);
    }
    const fresh = new LFUNode(key, value);
    this.keyToNode.set(key, fresh);
    this.getList(1).addFirst(fresh);
    this.minFreq = 1;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.HashMap;
import java.util.Map;

public class LFUCache {
    private static class Node {
        int key, val, freq = 1;
        Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }

    private static class DoublyList {
        final Node head = new Node(0, 0), tail = new Node(0, 0);
        int size = 0;
        DoublyList() { head.next = tail; tail.prev = head; }
        void addFirst(Node n) {
            n.next = head.next; n.prev = head;
            head.next.prev = n; head.next = n;
            size++;
        }
        void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; size--; }
        Node popLast() { Node last = tail.prev; remove(last); return last; }
    }

    private final int capacity;
    private int minFreq = 0;
    private final Map<Integer, Node> keyToNode = new HashMap<>();
    private final Map<Integer, DoublyList> freqToList = new HashMap<>();

    public LFUCache(int capacity) { this.capacity = capacity; }

    private void touch(Node node) {
        int oldFreq = node.freq;
        DoublyList oldList = freqToList.get(oldFreq);
        oldList.remove(node);
        if (oldFreq == minFreq && oldList.size == 0) minFreq = oldFreq + 1;
        node.freq = oldFreq + 1;
        freqToList.computeIfAbsent(node.freq, k -> new DoublyList()).addFirst(node);
    }

    public int get(int key) {
        Node node = keyToNode.get(key);
        if (node == null) return -1;
        touch(node);
        return node.val;
    }

    public void put(int key, int value) {
        if (capacity <= 0) return;
        Node node = keyToNode.get(key);
        if (node != null) {
            node.val = value;
            touch(node);
            return;
        }
        if (keyToNode.size() == capacity) {
            Node victim = freqToList.get(minFreq).popLast();
            keyToNode.remove(victim.key);
        }
        Node fresh = new Node(key, value);
        keyToNode.put(key, fresh);
        freqToList.computeIfAbsent(1, k -> new DoublyList()).addFirst(fresh);
        minFreq = 1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <list>
#include <unordered_map>

class LFUCache {
    struct Node { int key, val, freq; };
    int capacity, minFreq = 0;
    std::unordered_map<int, std::list<Node>> freqToList;
    std::unordered_map<int, std::list<Node>::iterator> keyToIter;

    void touch(std::list<Node>::iterator it) {
        int k = it->key, v = it->val, f = it->freq;
        freqToList[f].erase(it);
        if (f == minFreq && freqToList[f].empty()) minFreq = f + 1;
        freqToList[f + 1].push_front({k, v, f + 1});
        keyToIter[k] = freqToList[f + 1].begin();
    }

public:
    explicit LFUCache(int cap) : capacity(cap) {}

    int get(int key) {
        auto it = keyToIter.find(key);
        if (it == keyToIter.end()) return -1;
        int val = it->second->val;
        touch(it->second);
        return val;
    }

    void put(int key, int value) {
        if (capacity <= 0) return;
        auto it = keyToIter.find(key);
        if (it != keyToIter.end()) {
            it->second->val = value;
            touch(it->second);
            return;
        }
        if (static_cast<int>(keyToIter.size()) == capacity) {
            auto victim = freqToList[minFreq].back();
            keyToIter.erase(victim.key);
            freqToList[minFreq].pop_back();
        }
        freqToList[1].push_front({key, value, 1});
        keyToIter[key] = freqToList[1].begin();
        minFreq = 1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type lfuNode struct {
	key, val, freq int
	prev, next     *lfuNode
}

type lfuList struct {
	head, tail *lfuNode
	size       int
}

func newLFUList() *lfuList {
	h, t := &lfuNode{}, &lfuNode{}
	h.next, t.prev = t, h
	return &lfuList{head: h, tail: t}
}

func (l *lfuList) addFirst(n *lfuNode) {
	n.next, n.prev = l.head.next, l.head
	l.head.next.prev = n
	l.head.next = n
	l.size++
}

func (l *lfuList) remove(n *lfuNode) {
	n.prev.next = n.next
	n.next.prev = n.prev
	l.size--
}

func (l *lfuList) popLast() *lfuNode {
	last := l.tail.prev
	l.remove(last)
	return last
}

type LFUCache struct {
	cap        int
	minFreq    int
	keyToNode  map[int]*lfuNode
	freqToList map[int]*lfuList
}

func NewLFUCache(capacity int) *LFUCache {
	return &LFUCache{
		cap:        capacity,
		keyToNode:  make(map[int]*lfuNode, capacity),
		freqToList: make(map[int]*lfuList),
	}
}

func (c *LFUCache) listFor(freq int) *lfuList {
	l, ok := c.freqToList[freq]
	if !ok {
		l = newLFUList()
		c.freqToList[freq] = l
	}
	return l
}

func (c *LFUCache) touch(n *lfuNode) {
	oldFreq := n.freq
	oldList := c.freqToList[oldFreq]
	oldList.remove(n)
	if oldFreq == c.minFreq && oldList.size == 0 {
		c.minFreq = oldFreq + 1
	}
	n.freq++
	c.listFor(n.freq).addFirst(n)
}

func (c *LFUCache) Get(key int) int {
	n, ok := c.keyToNode[key]
	if !ok {
		return -1
	}
	c.touch(n)
	return n.val
}

func (c *LFUCache) Put(key, value int) {
	if c.cap <= 0 {
		return
	}
	if n, ok := c.keyToNode[key]; ok {
		n.val = value
		c.touch(n)
		return
	}
	if len(c.keyToNode) == c.cap {
		victim := c.freqToList[c.minFreq].popLast()
		delete(c.keyToNode, victim.key)
	}
	fresh := &lfuNode{key: key, val: value, freq: 1}
	c.keyToNode[key] = fresh
	c.listFor(1).addFirst(fresh)
	c.minFreq = 1
}
```

</details>


## Variants & What to Learn Next

With both single-node eviction pillars mastered, scale out to distributed clusters next: learn [Consistent Hashing](https://algo.codefather.cn/en/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how multi-node Redis and CDN fleets route keys across servers without catastrophic cache avalanches during scaling.

## Curated LeetCode Practice

- [#460 LFU Cache](https://leetcode.com/problems/lfu-cache/) (Hard)
- [#146 LRU Cache](https://leetcode.com/problems/lru-cache/) (Medium)
- [#432 All O`one Data Structure](https://leetcode.com/problems/all-oone-data-structure/) (Hard)
- [#347 Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) (Medium)

## Frequently Asked Questions

**Q: Why does each bucket in freqToList need a Doubly Linked List rather than an array or singly linked list?**

Promoting a key requires detaching an arbitrary node from the middle of its current frequency bucket in O(1) and appending to the next bucket's head, while eviction pops the tail—only a doubly linked list does all three in O(1).

**Q: If an LFU cache also supports explicit delete(key), could minFreq break?**

Yes—in LC 460 keys are only promoted (+1) or newly inserted (1). Supporting arbitrary delete(key) in O(1) requires linking non-empty frequency buckets themselves into a doubly linked list (like LeetCode 432) so emptying the lowest bucket advances straight to the next active bucket.

**Q: Why does Caffeine's W-TinyLFU beat both classic LRU and classic LFU in real benchmarks?**

W-TinyLFU fronts the main cache with a 1% Window LRU to absorb sudden bursts, then uses a compact periodically halved Count-Min Sketch to admit candidates only if they outscore the main cache's eviction victim.

**Q: How does Redis LFU avoid overflowing its 8-bit counter (max 255) under millions of requests?**

Redis uses a logarithmic Morris counter: the higher the current value, the lower the probability of incrementing on each hit. With default settings, reaching 255 represents roughly a million hits inside a single byte.

**Q: How can I cleanly code LeetCode 460 (LFU Cache) in under 20 minutes during an interview?**

Decompose first: write a tiny standalone DoublyList (addFirst, remove, popLast) and a single _touch(node) promotion helper. Then get() is 4 lines and put() cleanly handles update vs. insert/evict without tangled pointers.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

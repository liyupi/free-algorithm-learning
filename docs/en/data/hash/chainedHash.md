# Hash Table (Separate Chaining) (哈希表（链地址法）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Separate Chaining Hash Table pairs a bucket array with linked lists: a hash function converts any key directly into a bucket index, and colliding keys that land in the same bucket are chained together. It delivers average $O(1)$ lookup, insertion, and deletion, trading away key ordering and exposing a worst-case $O(n)$ chain without safeguards.

Production workhorses such as Java `HashMap`, C++ `std::unordered_map`, and in-memory key-value stores all rely on separate chaining at their core.

To build rock-solid intuition on day one, anchor on three mechanisms working together: hashing jumps to a bucket, chaining absorbs collisions, and load-factor rehashing keeps chains short.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(1)` | `O(n)` | `O(1)` |

![Hash Table (Separate Chaining) Whiteboard Diagram](../../../../assets/whiteboard/chainedHash-en.jpg)

## Understanding Hash Tables Through Parcel-Station Shelves

Picture walking into a busy neighborhood parcel station stacked with 2,000 packages. If the clerk piled every box randomly on the floor, finding yours would require an $O(n)$ scan and leave a huge line out the door.

Instead, the clerk assigns shelf numbers using the last two digits of each recipient's phone number. Give them `03`, and they walk straight to shelf `3` in one step without glancing at any other shelf.

A **Hash Table** works the exact same way. While an [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) already gives instant $O(1)$ access by integer index, real software looks up arbitrary keys such as `"yupi"` or `"sku_9981"`. A **Hash Function** acts as a fast translator: it turns any key into an integer hash code and maps it to a valid bucket slot via `index = hash(key) % capacity`.

When you look up a key later, you run the exact same hash function to jump directly to its bucket—achieving average $O(1)$ reads, inserts, and deletes.

## What Happens When Two Keys Collide

With only 100 shelves (`00` through `99`) serving thousands of residents, multiple people are guaranteed to share the last two digits `03`. When two distinct keys hash to the same bucket index, we call it a **Hash Collision**. By the pigeonhole principle, collisions are mathematically unavoidable whenever the key universe exceeds the number of buckets.

**Separate Chaining** resolves collisions simply: each bucket holds the head of a [Singly Linked List](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Every key-value entry landing in bucket `3` links onto that bucket's chain. To fetch `"peach"`, we jump to bucket `3` and compare keys node by node until we match or hit `null`.

What if an attacker crafts thousands of keys that deliberately collide into bucket `3` (a hash-flooding DoS attack)? That single chain stretches to length $n$, degrading lookup to $O(n)$.

Java 8's `HashMap` neutralizes this worst case cleanly: when a bucket's chain reaches length `8` AND the table capacity is at least `64`, it automatically transforms that linked list into a balanced [Red-Black Tree](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (**Treeify**), capping worst-case lookup at $O(\log n)$. If deletions later shrink the bucket to `6` nodes, it untreeifies back to a lightweight list.

![Java HashMap converts long collision chains into Red-Black Trees at length 8](../../../../assets/whiteboard/chainedHash-collision-en.jpg)

Requiring capacity `>= 64` before treeifying ensures small tables simply resize and spread keys out first instead of paying tree overhead prematurely.

## Load Factor, 2× Rehashing, and Amortized O(1)

How does a hash table decide when to grow? It tracks one ratio called the **Load Factor**:

$$\alpha = \frac{\text{stored entries } n}{\text{bucket count } m}$$

If 1,000 keys cram into 100 buckets ($\alpha = 10$), every lookup scans ~10 nodes on average. Production maps such as Java `HashMap` therefore cap $\alpha$ at `0.75`. Once `size > capacity * 0.75`, the table allocates a **2× larger** bucket array and re-inserts every entry using its fresh `hash(key) % newCapacity` (**Rehash**).

![Load factor exceeding 0.75 triggers 2x bucket expansion and rehashing](../../../../assets/whiteboard/chainedHash-rehash-en.jpg)

Notice how `k=5` and `k=9`, which collided in bucket `[1]` at capacity `4`, split cleanly into buckets `[5]` and `[1]` once capacity doubles to `8`. Although a single rehash moves all $n$ entries in $O(n)$, geometric doubling buys proportionally many cheap inserts afterward—keeping insertions **Amortized $O(1)$**.

| Operation | Average Case | Worst Case (List / Treeified) | What Happens Internally |
| --- | --- | --- | --- |
| Lookup `get(key)` | $O(1)$ | $O(n)$ / $O(\log n)$ | Hash to bucket, scan chain or RB-Tree |
| Insert / Update `put` | Amortized $O(1)$ | $O(n)$ / $O(\log n)$ | Update existing key or append node; rehash if $\alpha > 0.75$ |
| Delete `delete(key)` | $O(1)$ | $O(n)$ / $O(\log n)$ | Unlink target node from its bucket chain |
| Space Complexity | $O(n + m)$ | $O(n + m)$ | Bucket array plus entry nodes and `next` pointers |

**With a well-distributed hash function and timely load-factor rehashing, average bucket chains stay tiny and every operation remains $O(1)$.**

## Where Separate Chaining Powers Production Systems

In everyday backend engineering, Java `HashMap`, `ConcurrentHashMap`, and C++ `std::unordered_map` turn nested $O(n^2)$ data-joining loops into linear $O(n)$ index lookups for API aggregation, permission caches, and entity enrichment.

Inside relational databases like MySQL and PostgreSQL, **Hash Joins** build an in-memory chained hash table over the smaller table's join key, then stream the larger table through $O(1)$ probes to join millions of rows without an index.

**Redis** powers its entire global keyspace and `Hash` type with a chained hash table (`dict`). To avoid freezing its single-threaded event loop during a massive rehash, Redis executes **incremental rehashing**, keeping both old and new bucket arrays alive and migrating one bucket per incoming command.

**Go's `map`** takes a cache-conscious hybrid approach: each bucket packs 8 key-value pairs tightly together before chaining an overflow bucket, blending separate chaining's simplicity with strong CPU cache locality.

## Separate Chaining vs. Open Addressing vs. Balanced BSTs

Beginners often mix up two key trade-offs. First, compare separate chaining against [Open Addressing](https://algo.codefather.cn/en/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning): chaining tolerates higher load factors and makes deletion effortless by unlinking nodes, while open addressing packs all slots into one flat array for superior cache speed at the cost of clustering and tombstone complexity. Read our full [Chained Hash vs. Open Addressing](https://algo.codefather.cn/en/compare/chained-hash-vs-open-addressing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) breakdown for sizing rules.

Second, compare hash tables against [Binary Search Trees](https://algo.codefather.cn/en/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning): hash tables crush exact-key lookups in $O(1)$ but scramble key order completely. Whenever you need sorted iteration, predecessor/successor lookup, or range filters like `80 <= score <= 90`, switch to a balanced BST or B+ Tree—see [Hash Table vs. BST](https://algo.codefather.cn/en/compare/hash-table-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build a Basic Chained Hash Map, Then Add Auto-Rehashing

Coding a hash table from scratch makes hashing, collision traversal, and rehashing stick permanently. Let's start with a fixed-bucket version and then add 2× load-factor expansion.

### 1. Fixed-Bucket Separate Chaining Hash Map

Watch one common bug in `put(key, val)`: always scan the target bucket first to overwrite an existing key's value rather than inserting duplicate keys into the same chain.

#### 💻 Fixed-Bucket Chained Hash Map (SimpleChainedHashMap)

<details open>
<summary><b>Python</b></summary>

```python
class EntryNode:
    def __init__(self, key: str, val, next_node=None):
        self.key = key
        self.val = val
        self.next = next_node


class SimpleChainedHashMap:
    def __init__(self, capacity: int = 4):
        self.capacity = capacity
        self.buckets = [None] * capacity
        self.size = 0

    def _hash(self, key: str) -> int:
        return hash(key) % self.capacity

    def put(self, key: str, val) -> None:
        idx = self._hash(key)
        curr = self.buckets[idx]
        while curr:
            if curr.key == key:
                curr.val = val
                return
            curr = curr.next
        self.buckets[idx] = EntryNode(key, val, self.buckets[idx])
        self.size += 1

    def get(self, key: str):
        curr = self.buckets[self._hash(key)]
        while curr:
            if curr.key == key:
                return curr.val
            curr = curr.next
        return None

    def delete(self, key: str) -> bool:
        idx = self._hash(key)
        curr, prev = self.buckets[idx], None
        while curr:
            if curr.key == key:
                if prev:
                    prev.next = curr.next
                else:
                    self.buckets[idx] = curr.next
                self.size -= 1
                return True
            prev, curr = curr, curr.next
        return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class EntryNode {
  constructor(key, val, next = null) {
    this.key = key;
    this.val = val;
    this.next = next;
  }
}

class SimpleChainedHashMap {
  constructor(capacity = 4) {
    this.capacity = capacity;
    this.buckets = new Array(capacity).fill(null);
    this.size = 0;
  }

  _hash(key) {
    const str = String(key);
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = (h * 31 + str.charCodeAt(i)) | 0;
    }
    return ((h % this.capacity) + this.capacity) % this.capacity;
  }

  put(key, val) {
    const idx = this._hash(key);
    let curr = this.buckets[idx];
    // 先查重，已存在则原地覆盖 value
    while (curr) {
      if (curr.key === key) {
        curr.val = val;
        return;
      }
      curr = curr.next;
    }
    this.buckets[idx] = new EntryNode(key, val, this.buckets[idx]);
    this.size++;
  }

  get(key) {
    let curr = this.buckets[this._hash(key)];
    while (curr) {
      if (curr.key === key) return curr.val;
      curr = curr.next;
    }
    return undefined;
  }

  delete(key) {
    const idx = this._hash(key);
    let curr = this.buckets[idx];
    let prev = null;
    while (curr) {
      if (curr.key === key) {
        if (prev) prev.next = curr.next;
        else this.buckets[idx] = curr.next;
        this.size--;
        return true;
      }
      prev = curr;
      curr = curr.next;
    }
    return false;
  }
}

// 运行演示与自测
const map = new SimpleChainedHashMap(4);
map.put("apple", 10);
map.put("cat", 20);
map.put("peach", 35);
map.put("apple", 99); // 更新已有键
console.log("apple =", map.get("apple"), "peach =", map.get("peach"), "size =", map.size);
map.delete("cat");
console.log(map.get("apple") === 99 && map.get("cat") === undefined && map.size === 2
  ? "✅ 基础链地址法哈希表测试通过"
  : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class EntryNode<V> {
  constructor(
    public key: string,
    public val: V,
    public next: EntryNode<V> | null = null
  ) {}
}

class SimpleChainedHashMap<V> {
  private buckets: (EntryNode<V> | null)[];
  public size = 0;

  constructor(private readonly capacity = 4) {
    this.buckets = new Array<EntryNode<V> | null>(capacity).fill(null);
  }

  private hash(key: string): number {
    let h = 0;
    for (let i = 0; i < key.length; i++) {
      h = (h * 31 + key.charCodeAt(i)) | 0;
    }
    return ((h % this.capacity) + this.capacity) % this.capacity;
  }

  put(key: string, val: V): void {
    const idx = this.hash(key);
    let curr = this.buckets[idx];
    while (curr) {
      if (curr.key === key) {
        curr.val = val;
        return;
      }
      curr = curr.next;
    }
    this.buckets[idx] = new EntryNode(key, val, this.buckets[idx]);
    this.size++;
  }

  get(key: string): V | undefined {
    let curr = this.buckets[this.hash(key)];
    while (curr) {
      if (curr.key === key) return curr.val;
      curr = curr.next;
    }
    return undefined;
  }

  delete(key: string): boolean {
    const idx = this.hash(key);
    let curr = this.buckets[idx];
    let prev: EntryNode<V> | null = null;
    while (curr) {
      if (curr.key === key) {
        if (prev) prev.next = curr.next;
        else this.buckets[idx] = curr.next;
        this.size--;
        return true;
      }
      prev = curr;
      curr = curr.next;
    }
    return false;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SimpleChainedHashMap<V> {
    private static class Node<V> {
        String key;
        V val;
        Node<V> next;
        Node(String k, V v, Node<V> n) { key = k; val = v; next = n; }
    }

    private final Node<V>[] buckets;
    private int size = 0;

    @SuppressWarnings("unchecked")
    public SimpleChainedHashMap(int capacity) {
        this.buckets = (Node<V>[]) new Node[capacity];
    }

    private int index(String key) {
        return (key.hashCode() & 0x7fffffff) % buckets.length;
    }

    public void put(String key, V val) {
        int idx = index(key);
        for (Node<V> cur = buckets[idx]; cur != null; cur = cur.next) {
            if (cur.key.equals(key)) {
                cur.val = val;
                return;
            }
        }
        buckets[idx] = new Node<>(key, val, buckets[idx]);
        size++;
    }

    public V get(String key) {
        for (Node<V> cur = buckets[index(key)]; cur != null; cur = cur.next) {
            if (cur.key.equals(key)) return cur.val;
        }
        return null;
    }

    public boolean delete(String key) {
        int idx = index(key);
        Node<V> cur = buckets[idx], prev = null;
        while (cur != null) {
            if (cur.key.equals(key)) {
                if (prev != null) prev.next = cur.next;
                else buckets[idx] = cur.next;
                size--;
                return true;
            }
            prev = cur;
            cur = cur.next;
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <list>
#include <optional>
#include <string>
#include <utility>
#include <vector>

class SimpleChainedHashMap {
    std::vector<std::list<std::pair<std::string, int>>> buckets;

    size_t index(const std::string& key) const {
        return std::hash<std::string>{}(key) % buckets.size();
    }

public:
    explicit SimpleChainedHashMap(size_t cap = 4) : buckets(cap) {}

    void put(const std::string& key, int val) {
        auto& chain = buckets[index(key)];
        for (auto& kv : chain) {
            if (kv.first == key) {
                kv.second = val;
                return;
            }
        }
        chain.emplace_back(key, val);
    }

    std::optional<int> get(const std::string& key) const {
        for (const auto& kv : buckets[index(key)]) {
            if (kv.first == key) return kv.second;
        }
        return std::nullopt;
    }

    bool erase(const std::string& key) {
        auto& chain = buckets[index(key)];
        for (auto it = chain.begin(); it != chain.end(); ++it) {
            if (it->first == key) {
                chain.erase(it);
                return true;
            }
        }
        return false;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "hash/fnv"

type entry struct {
	key  string
	val  int
	next *entry
}

type SimpleChainedHashMap struct {
	buckets []*entry
	size    int
}

func NewSimpleChainedHashMap(cap int) *SimpleChainedHashMap {
	return &SimpleChainedHashMap{buckets: make([]*entry, cap)}
}

func (m *SimpleChainedHashMap) index(key string) int {
	h := fnv.New32a()
	h.Write([]byte(key))
	return int(h.Sum32()) % len(m.buckets)
}

func (m *SimpleChainedHashMap) Put(key string, val int) {
	idx := m.index(key)
	for cur := m.buckets[idx]; cur != nil; cur = cur.next {
		if cur.key == key {
			cur.val = val
			return
		}
	}
	m.buckets[idx] = &entry{key: key, val: val, next: m.buckets[idx]}
	m.size++
}

func (m *SimpleChainedHashMap) Get(key string) (int, bool) {
	for cur := m.buckets[m.index(key)]; cur != nil; cur = cur.next {
		if cur.key == key {
			return cur.val, true
		}
	}
	return 0, false
}
```

</details>


### 2. Upgrade to an Auto-Rehashing Hash Map

Once `size / capacity > 0.75`, `_rehash` doubles the bucket array and redistributes every node under the new modulus so chain lengths immediately snap back toward `1`:

#### 💻 Auto-Rehashing Chained Hash Map (ResizableHashMap)

<details open>
<summary><b>Python</b></summary>

```python
class ResizableHashMap:
    def __init__(self, initial_capacity: int = 4, load_factor: float = 0.75):
        self.capacity = initial_capacity
        self.load_factor = load_factor
        self.buckets = [[] for _ in range(self.capacity)]
        self.size = 0

    def _index(self, key: str, cap: int | None = None) -> int:
        return hash(key) % (cap or self.capacity)

    def _rehash(self, new_cap: int) -> None:
        next_buckets = [[] for _ in range(new_cap)]
        for chain in self.buckets:
            for k, v in chain:
                next_buckets[self._index(k, new_cap)].append([k, v])
        self.buckets = next_buckets
        self.capacity = new_cap

    def put(self, key: str, val) -> None:
        chain = self.buckets[self._index(key)]
        for pair in chain:
            if pair[0] == key:
                pair[1] = val
                return
        chain.append([key, val])
        self.size += 1
        if self.size / self.capacity > self.load_factor:
            self._rehash(self.capacity * 2)

    def get(self, key: str):
        for k, v in self.buckets[self._index(key)]:
            if k == key:
                return v
        return None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ResizableHashMap {
  constructor(initialCapacity = 4, loadFactor = 0.75) {
    this.capacity = initialCapacity;
    this.loadFactor = loadFactor;
    this.buckets = Array.from({ length: this.capacity }, () => []);
    this.size = 0;
  }

  _index(key, cap = this.capacity) {
    const s = String(key);
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % cap;
  }

  _rehash(newCap) {
    console.log("[触发 Rehash] 桶容量 " + this.capacity + " -> " + newCap + "，搬移 " + this.size + " 个键");
    const nextBuckets = Array.from({ length: newCap }, () => []);
    for (const chain of this.buckets) {
      for (const pair of chain) {
        nextBuckets[this._index(pair[0], newCap)].push(pair);
      }
    }
    this.buckets = nextBuckets;
    this.capacity = newCap;
  }

  put(key, val) {
    const idx = this._index(key);
    for (const pair of this.buckets[idx]) {
      if (pair[0] === key) {
        pair[1] = val;
        return;
      }
    }
    this.buckets[idx].push([key, val]);
    this.size++;
    if (this.size / this.capacity > this.loadFactor) {
      this._rehash(this.capacity * 2);
    }
  }

  get(key) {
    for (const pair of this.buckets[this._index(key)]) {
      if (pair[0] === key) return pair[1];
    }
    return undefined;
  }

  delete(key) {
    const chain = this.buckets[this._index(key)];
    for (let i = 0; i < chain.length; i++) {
      if (chain[i][0] === key) {
        chain.splice(i, 1);
        this.size--;
        return true;
      }
    }
    return false;
  }
}

// 运行演示与自测
const hm = new ResizableHashMap(4, 0.75);
["k1", "k2", "k3", "k4", "k5", "k6", "k7"].forEach((k, i) => hm.put(k, i * 10));
hm.put("k4", 444);
hm.delete("k2");
console.log("扩容后容量:", hm.capacity, "当前大小:", hm.size, "k4 =", hm.get("k4"));
console.log(hm.capacity === 16 && hm.get("k4") === 444 && hm.get("k2") === undefined && hm.size === 6
  ? "✅ 自动扩容哈希表测试通过"
  : "❌ 检查 Rehash 逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class ResizableHashMap<V> {
  private buckets: [string, V][][];
  public size = 0;

  constructor(
    public capacity = 4,
    private readonly loadFactor = 0.75
  ) {
    this.buckets = Array.from({ length: capacity }, () => []);
  }

  private index(key: string, cap = this.capacity): number {
    let h = 2166136261;
    for (let i = 0; i < key.length; i++) {
      h ^= key.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % cap;
  }

  private rehash(newCap: number): void {
    const nextBuckets: [string, V][][] = Array.from({ length: newCap }, () => []);
    for (const chain of this.buckets) {
      for (const pair of chain) {
        nextBuckets[this.index(pair[0], newCap)].push(pair);
      }
    }
    this.buckets = nextBuckets;
    this.capacity = newCap;
  }

  put(key: string, val: V): void {
    const chain = this.buckets[this.index(key)];
    for (const pair of chain) {
      if (pair[0] === key) {
        pair[1] = val;
        return;
      }
    }
    chain.push([key, val]);
    this.size++;
    if (this.size / this.capacity > this.loadFactor) {
      this.rehash(this.capacity * 2);
    }
  }

  get(key: string): V | undefined {
    for (const [k, v] of this.buckets[this.index(key)]) {
      if (k === key) return v;
    }
    return undefined;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.LinkedList;

public class ResizableHashMap<V> {
    private static class Pair<V> {
        String key;
        V val;
        Pair(String k, V v) { key = k; val = v; }
    }

    private LinkedList<Pair<V>>[] buckets;
    private int size = 0;
    private static final double LOAD_FACTOR = 0.75;

    @SuppressWarnings("unchecked")
    public ResizableHashMap(int cap) {
        buckets = (LinkedList<Pair<V>>[]) new LinkedList[cap];
        for (int i = 0; i < cap; i++) buckets[i] = new LinkedList<>();
    }

    private int index(String key, int cap) {
        return (key.hashCode() & 0x7fffffff) % cap;
    }

    @SuppressWarnings("unchecked")
    private void rehash(int newCap) {
        LinkedList<Pair<V>>[] next = (LinkedList<Pair<V>>[]) new LinkedList[newCap];
        for (int i = 0; i < newCap; i++) next[i] = new LinkedList<>();
        for (LinkedList<Pair<V>> chain : buckets) {
            for (Pair<V> p : chain) next[index(p.key, newCap)].add(p);
        }
        buckets = next;
    }

    public void put(String key, V val) {
        LinkedList<Pair<V>> chain = buckets[index(key, buckets.length)];
        for (Pair<V> p : chain) {
            if (p.key.equals(key)) { p.val = val; return; }
        }
        chain.add(new Pair<>(key, val));
        if (++size > buckets.length * LOAD_FACTOR) rehash(buckets.length * 2);
    }

    public V get(String key) {
        for (Pair<V> p : buckets[index(key, buckets.length)]) {
            if (p.key.equals(key)) return p.val;
        }
        return null;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <list>
#include <optional>
#include <string>
#include <utility>
#include <vector>

class ResizableHashMap {
    std::vector<std::list<std::pair<std::string, int>>> buckets;
    size_t count = 0;
    static constexpr double MAX_LOAD = 0.75;

    size_t index(const std::string& key, size_t cap) const {
        return std::hash<std::string>{}(key) % cap;
    }

    void rehash(size_t newCap) {
        std::vector<std::list<std::pair<std::string, int>>> next(newCap);
        for (auto& chain : buckets) {
            for (auto& kv : chain) next[index(kv.first, newCap)].push_back(std::move(kv));
        }
        buckets.swap(next);
    }

public:
    explicit ResizableHashMap(size_t cap = 4) : buckets(cap) {}

    void put(const std::string& key, int val) {
        auto& chain = buckets[index(key, buckets.size())];
        for (auto& kv : chain) {
            if (kv.first == key) { kv.second = val; return; }
        }
        chain.emplace_back(key, val);
        if (static_cast<double>(++count) / buckets.size() > MAX_LOAD) rehash(buckets.size() * 2);
    }

    std::optional<int> get(const std::string& key) const {
        for (const auto& kv : buckets[index(key, buckets.size())]) {
            if (kv.first == key) return kv.second;
        }
        return std::nullopt;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "hash/fnv"

type kvPair struct {
	key string
	val int
}

type ResizableHashMap struct {
	buckets [][]kvPair
	size    int
}

func NewResizableHashMap(cap int) *ResizableHashMap {
	return &ResizableHashMap{buckets: make([][]kvPair, cap)}
}

func (m *ResizableHashMap) index(key string, cap int) int {
	h := fnv.New32a()
	h.Write([]byte(key))
	return int(h.Sum32()) % cap
}

func (m *ResizableHashMap) rehash(newCap int) {
	next := make([][]kvPair, newCap)
	for _, chain := range m.buckets {
		for _, p := range chain {
			idx := m.index(p.key, newCap)
			next[idx] = append(next[idx], p)
		}
	}
	m.buckets = next
}

func (m *ResizableHashMap) Put(key string, val int) {
	idx := m.index(key, len(m.buckets))
	for i := range m.buckets[idx] {
		if m.buckets[idx][i].key == key {
			m.buckets[idx][i].val = val
			return
		}
	}
	m.buckets[idx] = append(m.buckets[idx], kvPair{key: key, val: val})
	m.size++
	if float64(m.size)/float64(len(m.buckets)) > 0.75 {
		m.rehash(len(m.buckets) * 2)
	}
}
```

</details>


## Common Variants & What to Learn Next

Production systems extend separate chaining with hybrid List + Red-Black Tree buckets (Java `HashMap`), insertion-order linked hash maps (Java `LinkedHashMap`, Python `dict`, and the foundation of [LRU Cache](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), and Redis-style incremental dual-table rehashing.

Keep your momentum going with these next steps:

1. Contrast this design with [Open Addressing Hash Table](https://algo.codefather.cn/en/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how Python `dict` avoids linked lists altogether.
2. Solve three essential hash-table interview classics linked below: [Two Sum](https://algo.codefather.cn/en/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Group Anagrams](https://algo.codefather.cn/en/problems/49-group-anagrams?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Longest Consecutive Sequence](https://algo.codefather.cn/en/problems/128-longest-consecutive-sequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#1 Two Sum](https://leetcode.com/problems/two-sum/) (Easy)
- [#49 Group Anagrams](https://leetcode.com/problems/group-anagrams/) (Medium)
- [#128 Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) (Medium)
- [#706 Design HashMap](https://leetcode.com/problems/design-hashmap/) (Easy)
- [#560 Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) (Medium)

## Frequently Asked Questions

**Q: Why is Java HashMap capacity always a power of two (16, 32, 64...)?**

When capacity m is a power of two, hash % m simplifies to the fast bitwise mask hash & (m - 1). On 2x resize, every node either stays at the same index or shifts by exactly +oldCap without recomputing modulo.

**Q: Can a better hash function completely eliminate hash collisions?**

No. Because the key space vastly exceeds the finite bucket count, collisions are guaranteed by the pigeonhole principle. Good hash functions minimize and spread collisions uniformly, while chaining or probing handles them cleanly.

**Q: Why doesn't resizing a 10-million-key Redis hash table freeze production traffic?**

Redis uses incremental rehashing: it allocates a second table ht[1] alongside ht[0] and migrates just one bucket per incoming command (plus background ticks), spreading O(n) work smoothly with zero big pause.

**Q: When is a chained hash table worse than a balanced BST like TreeMap or std::map?**

Whenever you need sorted iteration, range queries, floor/ceiling predecessor lookups, or strict latency bounds without occasional rehash pauses, a balanced BST outperforms a hash table.

**Q: Why did Java 8 HashMap switch bucket insertion from head-insertion to tail-insertion?**

In Java 7, concurrent resizing with head-insertion reversed chain order and could create an infinite pointer cycle spiking CPU to 100%. Java 8 switched to tail-insertion to preserve order (though concurrent code still needs ConcurrentHashMap).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

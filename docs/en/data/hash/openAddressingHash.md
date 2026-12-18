# Hash Table (Open Addressing) (哈希表（开放寻址法）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

An Open Addressing Hash Table resolves collisions without any external linked lists: when a key's home slot is occupied, it probes directly inside the same flat array until it finds an open slot. Packing everything into contiguous RAM removes pointer overhead and maximizes CPU cache locality, though high load factors cause slot clustering.

Python `dict`, Java `ThreadLocalMap`, and Google's `SwissTable` (`absl::flat_hash_map`) all build on open addressing.

Remember two golden rules right away: collisions probe inward for an empty slot, and deletions must place a tombstone marker rather than wiping the slot blank so subsequent lookups never stop early.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(1)` | `O(n)` | `O(1)` |

![Hash Table (Open Addressing) Whiteboard Diagram](../../../../assets/whiteboard/openAddressingHash-en.jpg)

## Finding a Parking Spot When Your Target Slot Is Taken

Imagine pulling into a shopping-mall garage aiming for spot `#2`, only to see a car already parked there. You do not stack your car on top of its roof—you simply drive forward down the aisle checking `#3`, then `#4`, until you land in the first open space.

An **Open Addressing Hash Table** follows the exact same intuition. Instead of hanging linked-list nodes off buckets, every entry lives inside one flat contiguous [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

When `"pear"` hashes to index `2` and finds `"apple"` at `[2]` and `"cat"` at `[3]`, it probes forward slot by slot—wrapping around via `(idx + 1) % capacity`—until it claims empty slot `[4]`.

Keeping everything inside one flat array yields two huge speed wins: zero `next` pointer memory or per-node heap allocations, and extraordinary **CPU cache locality** because neighboring slots share the same 64-byte cache line.

## Primary Clustering and Three Probing Strategies

Stepping by `+1` each time (**Linear Probing**, `(h + i) % m`) is dead simple and ultra cache-friendly, yet it suffers from **Primary Clustering**. As colliding keys line up side by side, contiguous occupied blocks snowball longer and longer—any new key hashing anywhere inside the block has to march all the way to its end.

![Linear probing primary clustering vs quadratic probing leaps](../../../../assets/whiteboard/openAddressingHash-clustering-en.jpg)

Two probing upgrades break up these traffic jams:

- **Quadratic Probing** (`(h + i²) % m`) leaps by `+1, +4, +9...`, jumping cleanly across local congestion while keeping small initial steps fairly cache-friendly (though keys sharing the exact same initial hash still share a probe sequence, known as secondary clustering).
- **Double Hashing** (`(h1(k) + i * h2(k)) % m`) uses a second hash function to assign each key its own stride, virtually eliminating clustering at the cost of extra hashing and less sequential cache behavior.

| Probing Strategy | Probe Formula | Clustering Risk | CPU Cache Locality |
| --- | --- | --- | --- |
| Linear Probing | `(h + i) % m` | High (primary clustering) | Best (strictly sequential) |
| Quadratic Probing | `(h + i²) % m` | Medium (secondary only) | Moderate |
| Double Hashing | `(h1 + i * h2) % m` | Minimal | Lower (random jumps) |

**Keep open-addressing load factors looser than separate chaining (typically 0.5–0.7); once free slots grow scarce, probe chains spike sharply.**

## Why Deleting a Slot Requires a Tombstone

A classic interview trap asks: if you delete `"cat"` from slot `[3]`, can you simply set slot `[3]` back to `EMPTY`?

Never! Remember that `"apple"`, `"cat"`, and `"pear"` all hashed to `[2]`, pushing `"pear"` into `[4]`. If you wipe `[3]` to `EMPTY`, a later `get("pear")` starting at `[2]` hits empty slot `[3]`, assumes the probe chain ended, and falsely reports `"pear"` missing!

![Direct deletion breaks the probe chain vs tombstone lazy deletion preserves lookup](../../../../assets/whiteboard/openAddressingHash-tombstone-en.jpg)

The fix is **Tombstone Lazy Deletion**: mark deleted slot `[3]` with a special `TOMBSTONE` (`DELETED`) sentinel instead of `EMPTY`:

- **Lookup (`get`)** skips over `TOMBSTONE` slots and keeps probing until it matches the key or hits a genuinely `EMPTY` slot.
- **Insert (`put`)** remembers the first `TOMBSTONE` seen along the probe path, finishes scanning to ensure the key is not already present further down, and then reuses that tombstone slot.
- **Rehashing** counts both live keys AND tombstones toward capacity (`(size + tombstones) / cap > 0.5`) and discards all tombstones during resize so dead markers never bloat lookups into $O(n)$.

## Open Addressing in Production Systems

Modern high-performance runtimes love open addressing. **Python 3.6+ `dict`** splits a compact open-addressed index array from a dense insertion-ordered entries array, cutting memory by 20%+ while preserving insertion order.

Java's **`ThreadLocalMap`** uses linear probing for lightweight per-thread variables without linked-list node wrappers, actively expunging stale slots to avoid memory leaks.

Google's **SwissTable** (also backing Rust's standard `HashMap` via `hashbrown`) packs 7-bit hash metadata for 16 slots into control bytes and checks 16 slots in parallel with a single CPU SIMD instruction.

## Open Addressing vs. Separate Chaining

Choose open addressing for compact keys/values, tight memory budgets, and extreme cache throughput when you can keep load factor near 0.5. Choose [Separate Chaining](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when values are large, deletions are heavy, or load factors fluctuate unpredictably. Explore the full side-by-side matrix in [Chained Hash vs. Open Addressing](https://algo.codefather.cn/en/compare/chained-hash-vs-open-addressing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On Open Addressing Hash Table With Tombstones

Notice how `put()` below records `firstTombstone` yet keeps scanning until an `EMPTY` slot before reusing it—preventing duplicate keys when the same key already lives past a deleted slot:

#### 💻 Linear Probing Hash Table (Tombstones + Auto-Rehash)

<details open>
<summary><b>Python</b></summary>

```python
class LinearProbingHashMap:
    _TOMBSTONE = object()

    def __init__(self, initial_capacity: int = 8):
        self.capacity = initial_capacity
        self.keys = [None] * self.capacity
        self.vals = [None] * self.capacity
        self.size = 0
        self.tombstones = 0

    def _rehash(self, new_cap: int) -> None:
        old_keys, old_vals = self.keys, self.vals
        self.capacity = new_cap
        self.keys = [None] * new_cap
        self.vals = [None] * new_cap
        self.size = 0
        self.tombstones = 0
        for k, v in zip(old_keys, old_vals):
            if k is not None and k is not self._TOMBSTONE:
                self.put(k, v)

    def put(self, key: str, val) -> None:
        if (self.size + self.tombstones + 1) / self.capacity > 0.5:
            self._rehash(self.capacity * 2)
        base = hash(key) % self.capacity
        first_tomb = -1
        for step in range(self.capacity):
            slot = (base + step) % self.capacity
            cur = self.keys[slot]
            if cur is None:
                target = first_tomb if first_tomb != -1 else slot
                if first_tomb != -1:
                    self.tombstones -= 1
                self.keys[target] = key
                self.vals[target] = val
                self.size += 1
                return
            if cur is self._TOMBSTONE:
                if first_tomb == -1:
                    first_tomb = slot
            elif cur == key:
                self.vals[slot] = val
                return

    def get(self, key: str):
        base = hash(key) % self.capacity
        for step in range(self.capacity):
            slot = (base + step) % self.capacity
            cur = self.keys[slot]
            if cur is None:
                return None
            if cur is not self._TOMBSTONE and cur == key:
                return self.vals[slot]
        return None

    def delete(self, key: str) -> bool:
        base = hash(key) % self.capacity
        for step in range(self.capacity):
            slot = (base + step) % self.capacity
            cur = self.keys[slot]
            if cur is None:
                return False
            if cur is not self._TOMBSTONE and cur == key:
                self.keys[slot] = self._TOMBSTONE
                self.vals[slot] = None
                self.size -= 1
                self.tombstones += 1
                return True
        return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
const EMPTY = 0;
const OCCUPIED = 1;
const TOMBSTONE = 2;

class LinearProbingHashMap {
  constructor(initialCapacity = 8) {
    this.capacity = initialCapacity;
    this.states = new Uint8Array(this.capacity);
    this.keys = new Array(this.capacity);
    this.vals = new Array(this.capacity);
    this.size = 0;
    this.tombstones = 0;
  }

  _hash(key, cap = this.capacity) {
    const s = String(key);
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % cap;
  }

  _rehash(newCap) {
    console.log("[开放寻址 Rehash] 容量 " + this.capacity + " -> " + newCap + "，顺手清理 " + this.tombstones + " 块墓碑");
    const oldStates = this.states;
    const oldKeys = this.keys;
    const oldVals = this.vals;
    this.capacity = newCap;
    this.states = new Uint8Array(newCap);
    this.keys = new Array(newCap);
    this.vals = new Array(newCap);
    this.size = 0;
    this.tombstones = 0;
    for (let i = 0; i < oldStates.length; i++) {
      if (oldStates[i] === OCCUPIED) this.put(oldKeys[i], oldVals[i]);
    }
  }

  put(key, val) {
    if ((this.size + this.tombstones + 1) / this.capacity > 0.5) {
      this._rehash(this.size * 2 >= this.capacity ? this.capacity * 2 : this.capacity);
    }
    let idx = this._hash(key);
    let firstTombstone = -1;
    for (let step = 0; step < this.capacity; step++) {
      const slot = (idx + step) % this.capacity;
      const st = this.states[slot];
      if (st === OCCUPIED && this.keys[slot] === key) {
        this.vals[slot] = val;
        return;
      }
      if (st === TOMBSTONE && firstTombstone === -1) {
        firstTombstone = slot;
      }
      if (st === EMPTY) {
        const target = firstTombstone !== -1 ? firstTombstone : slot;
        if (firstTombstone !== -1) this.tombstones--;
        this.states[target] = OCCUPIED;
        this.keys[target] = key;
        this.vals[target] = val;
        this.size++;
        return;
      }
    }
  }

  get(key) {
    const idx = this._hash(key);
    for (let step = 0; step < this.capacity; step++) {
      const slot = (idx + step) % this.capacity;
      const st = this.states[slot];
      if (st === EMPTY) return undefined;
      if (st === OCCUPIED && this.keys[slot] === key) return this.vals[slot];
    }
    return undefined;
  }

  delete(key) {
    const idx = this._hash(key);
    for (let step = 0; step < this.capacity; step++) {
      const slot = (idx + step) % this.capacity;
      const st = this.states[slot];
      if (st === EMPTY) return false;
      if (st === OCCUPIED && this.keys[slot] === key) {
        this.states[slot] = TOMBSTONE;
        this.keys[slot] = undefined;
        this.vals[slot] = undefined;
        this.size--;
        this.tombstones++;
        return true;
      }
    }
    return false;
  }
}

// 运行演示与自测
const lp = new LinearProbingHashMap(8);
lp.put("apple", 10);
lp.put("cat", 20);
lp.put("pear", 35);
lp.delete("cat"); // 放置墓碑，不扯断探测链
console.log("删掉 cat 后查 pear:", lp.get("pear"), "墓碑数:", lp.tombstones);
lp.put("grape", 50);
lp.put("melon", 60);
lp.put("peach", 70); // 触发 Rehash 清理墓碑
console.log("当前容量:", lp.capacity, "有效键数:", lp.size, "剩余墓碑:", lp.tombstones);
console.log(lp.get("pear") === 35 && lp.get("cat") === undefined && lp.get("peach") === 70
  ? "✅ 开放寻址法（墓碑懒删与自动扩容）测试通过"
  : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
const enum SlotState { Empty = 0, Occupied = 1, Tombstone = 2 }

class LinearProbingHashMap<V> {
  private states: Uint8Array;
  private keys: (string | undefined)[];
  private vals: (V | undefined)[];
  public size = 0;
  private tombstones = 0;

  constructor(public capacity = 8) {
    this.states = new Uint8Array(capacity);
    this.keys = new Array(capacity);
    this.vals = new Array(capacity);
  }

  private hash(key: string): number {
    let h = 2166136261;
    for (let i = 0; i < key.length; i++) {
      h ^= key.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % this.capacity;
  }

  private rehash(newCap: number): void {
    const oldStates = this.states;
    const oldKeys = this.keys;
    const oldVals = this.vals;
    this.capacity = newCap;
    this.states = new Uint8Array(newCap);
    this.keys = new Array(newCap);
    this.vals = new Array(newCap);
    this.size = 0;
    this.tombstones = 0;
    for (let i = 0; i < oldStates.length; i++) {
      if (oldStates[i] === SlotState.Occupied) {
        this.put(oldKeys[i] as string, oldVals[i] as V);
      }
    }
  }

  put(key: string, val: V): void {
    if ((this.size + this.tombstones + 1) / this.capacity > 0.5) {
      this.rehash(this.capacity * 2);
    }
    const base = this.hash(key);
    let firstTombstone = -1;
    for (let step = 0; step < this.capacity; step++) {
      const slot = (base + step) % this.capacity;
      if (this.states[slot] === SlotState.Occupied && this.keys[slot] === key) {
        this.vals[slot] = val;
        return;
      }
      if (this.states[slot] === SlotState.Tombstone && firstTombstone === -1) {
        firstTombstone = slot;
      }
      if (this.states[slot] === SlotState.Empty) {
        const target = firstTombstone !== -1 ? firstTombstone : slot;
        if (firstTombstone !== -1) this.tombstones--;
        this.states[target] = SlotState.Occupied;
        this.keys[target] = key;
        this.vals[target] = val;
        this.size++;
        return;
      }
    }
  }

  get(key: string): V | undefined {
    const base = this.hash(key);
    for (let step = 0; step < this.capacity; step++) {
      const slot = (base + step) % this.capacity;
      if (this.states[slot] === SlotState.Empty) return undefined;
      if (this.states[slot] === SlotState.Occupied && this.keys[slot] === key) {
        return this.vals[slot];
      }
    }
    return undefined;
  }

  delete(key: string): boolean {
    const base = this.hash(key);
    for (let step = 0; step < this.capacity; step++) {
      const slot = (base + step) % this.capacity;
      if (this.states[slot] === SlotState.Empty) return false;
      if (this.states[slot] === SlotState.Occupied && this.keys[slot] === key) {
        this.states[slot] = SlotState.Tombstone;
        this.size--;
        this.tombstones++;
        return true;
      }
    }
    return false;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LinearProbingHashMap<V> {
    private static final int EMPTY = 0, OCCUPIED = 1, TOMBSTONE = 2;
    private int[] state;
    private String[] keys;
    private V[] vals;
    private int size = 0, tombstones = 0;

    @SuppressWarnings("unchecked")
    public LinearProbingHashMap(int cap) {
        state = new int[cap];
        keys = new String[cap];
        vals = (V[]) new Object[cap];
    }

    private int baseIndex(String key) {
        return (key.hashCode() & 0x7fffffff) % keys.length;
    }

    @SuppressWarnings("unchecked")
    private void rehash(int newCap) {
        int[] oldState = state;
        String[] oldKeys = keys;
        V[] oldVals = vals;
        state = new int[newCap];
        keys = new String[newCap];
        vals = (V[]) new Object[newCap];
        size = 0;
        tombstones = 0;
        for (int i = 0; i < oldState.length; i++) {
            if (oldState[i] == OCCUPIED) put(oldKeys[i], oldVals[i]);
        }
    }

    public void put(String key, V val) {
        if ((size + tombstones + 1) * 2 > keys.length) rehash(keys.length * 2);
        int base = baseIndex(key), firstTomb = -1;
        for (int step = 0; step < keys.length; step++) {
            int slot = (base + step) % keys.length;
            if (state[slot] == OCCUPIED && keys[slot].equals(key)) { vals[slot] = val; return; }
            if (state[slot] == TOMBSTONE && firstTomb == -1) firstTomb = slot;
            if (state[slot] == EMPTY) {
                int target = firstTomb != -1 ? firstTomb : slot;
                if (firstTomb != -1) tombstones--;
                state[target] = OCCUPIED;
                keys[target] = key;
                vals[target] = val;
                size++;
                return;
            }
        }
    }

    public V get(String key) {
        int base = baseIndex(key);
        for (int step = 0; step < keys.length; step++) {
            int slot = (base + step) % keys.length;
            if (state[slot] == EMPTY) return null;
            if (state[slot] == OCCUPIED && keys[slot].equals(key)) return vals[slot];
        }
        return null;
    }

    public boolean delete(String key) {
        int base = baseIndex(key);
        for (int step = 0; step < keys.length; step++) {
            int slot = (base + step) % keys.length;
            if (state[slot] == EMPTY) return false;
            if (state[slot] == OCCUPIED && keys[slot].equals(key)) {
                state[slot] = TOMBSTONE;
                size--;
                tombstones++;
                return true;
            }
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <optional>
#include <string>
#include <vector>

class LinearProbingHashMap {
    enum State { EMPTY, OCCUPIED, TOMBSTONE };
    struct Slot { State state = EMPTY; std::string key; int val = 0; };
    std::vector<Slot> table;
    size_t count = 0, tombs = 0;

    size_t baseIndex(const std::string& key) const {
        return std::hash<std::string>{}(key) % table.size();
    }

    void rehash(size_t newCap) {
        auto old = std::move(table);
        table.assign(newCap, Slot{});
        count = tombs = 0;
        for (const auto& s : old) {
            if (s.state == OCCUPIED) put(s.key, s.val);
        }
    }

public:
    explicit LinearProbingHashMap(size_t cap = 8) : table(cap) {}

    void put(const std::string& key, int val) {
        if ((count + tombs + 1) * 2 > table.size()) rehash(table.size() * 2);
        size_t base = baseIndex(key);
        int firstTomb = -1;
        for (size_t step = 0; step < table.size(); ++step) {
            size_t slot = (base + step) % table.size();
            if (table[slot].state == OCCUPIED && table[slot].key == key) {
                table[slot].val = val;
                return;
            }
            if (table[slot].state == TOMBSTONE && firstTomb == -1) firstTomb = static_cast<int>(slot);
            if (table[slot].state == EMPTY) {
                size_t target = firstTomb != -1 ? static_cast<size_t>(firstTomb) : slot;
                if (firstTomb != -1) --tombs;
                table[target] = {OCCUPIED, key, val};
                ++count;
                return;
            }
        }
    }

    std::optional<int> get(const std::string& key) const {
        size_t base = baseIndex(key);
        for (size_t step = 0; step < table.size(); ++step) {
            size_t slot = (base + step) % table.size();
            if (table[slot].state == EMPTY) return std::nullopt;
            if (table[slot].state == OCCUPIED && table[slot].key == key) return table[slot].val;
        }
        return std::nullopt;
    }

    bool erase(const std::string& key) {
        size_t base = baseIndex(key);
        for (size_t step = 0; step < table.size(); ++step) {
            size_t slot = (base + step) % table.size();
            if (table[slot].state == EMPTY) return false;
            if (table[slot].state == OCCUPIED && table[slot].key == key) {
                table[slot].state = TOMBSTONE;
                --count;
                ++tombs;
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

const (
	slotEmpty     = 0
	slotOccupied  = 1
	slotTombstone = 2
)

type lpSlot struct {
	state uint8
	key   string
	val   int
}

type LinearProbingHashMap struct {
	table []lpSlot
	size  int
	tombs int
}

func NewLinearProbingHashMap(cap int) *LinearProbingHashMap {
	return &LinearProbingHashMap{table: make([]lpSlot, cap)}
}

func (m *LinearProbingHashMap) base(key string) int {
	h := fnv.New32a()
	h.Write([]byte(key))
	return int(h.Sum32()) % len(m.table)
}

func (m *LinearProbingHashMap) rehash(newCap int) {
	old := m.table
	m.table = make([]lpSlot, newCap)
	m.size, m.tombs = 0, 0
	for _, s := range old {
		if s.state == slotOccupied {
			m.Put(s.key, s.val)
		}
	}
}

func (m *LinearProbingHashMap) Put(key string, val int) {
	if (m.size+m.tombs+1)*2 > len(m.table) {
		m.rehash(len(m.table) * 2)
	}
	base, firstTomb := m.base(key), -1
	for step := 0; step < len(m.table); step++ {
		slot := (base + step) % len(m.table)
		switch m.table[slot].state {
		case slotOccupied:
			if m.table[slot].key == key {
				m.table[slot].val = val
				return
			}
		case slotTombstone:
			if firstTomb == -1 {
				firstTomb = slot
			}
		case slotEmpty:
			target := slot
			if firstTomb != -1 {
				target = firstTomb
				m.tombs--
			}
			m.table[target] = lpSlot{state: slotOccupied, key: key, val: val}
			m.size++
			return
		}
	}
}

func (m *LinearProbingHashMap) Get(key string) (int, bool) {
	base := m.base(key)
	for step := 0; step < len(m.table); step++ {
		slot := (base + step) % len(m.table)
		if m.table[slot].state == slotEmpty {
			return 0, false
		}
		if m.table[slot].state == slotOccupied && m.table[slot].key == key {
			return m.table[slot].val, true
		}
	}
	return 0, false
}
```

</details>


## Advanced Variants & What to Learn Next

Two celebrated extensions push open addressing even further: **Robin Hood Hashing** steals slots from keys closer to their home index to flatten worst-case probe variance, while **Cuckoo Hashing** maintains two candidate slots per key for guaranteed worst-case $O(1)$ lookups.

Next up, explore the space-saving probabilistic cousin of hash tables—[Bloom Filter](https://algo.codefather.cn/en/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—and practice array-plus-hashing techniques with [Find the Duplicate Number](https://algo.codefather.cn/en/problems/287-find-the-duplicate-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Longest Substring Without Repeating Characters](https://algo.codefather.cn/en/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#705 Design HashSet](https://leetcode.com/problems/design-hashset/) (Easy)
- [#706 Design HashMap](https://leetcode.com/problems/design-hashmap/) (Easy)
- [#380 Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/) (Medium)
- [#287 Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/) (Medium)

## Frequently Asked Questions

**Q: Why must open addressing keep load factor around 0.5–0.7 and never exceed 1.0?**

Each slot holds at most one item, so load factor can never exceed 1. Worse, expected linear-probing cost explodes once α > 0.7, so production tables resize around 0.5–0.67.

**Q: Why do Python dict and Rust HashMap use open addressing while Java HashMap uses separate chaining?**

Java HashMap prioritizes predictable behavior across arbitrary user hash codes and historical compatibility (backed by Red-Black Tree fallback), whereas Python dict and Rust's SwissTable prioritize memory density and SIMD/cache throughput.

**Q: Is there any way to delete from an open-addressing table without tombstones?**

Yes—for linear probing, backward-shift deletion pulls subsequent displaced keys forward into the gap whenever their home slot permits, leaving zero tombstones behind.

**Q: What is Robin Hood Hashing and what problem does it solve?**

Robin Hood Hashing tracks each entry's probe distance from its home slot and swaps out 'richer' entries (smaller distance) in favor of 'poorer' ones, sharply reducing probe-length variance even at high load factors.

**Q: Why can quadratic probing sometimes fail to find an empty slot even when the table is not full?**

Squares modulo a composite table size only visit a subset of slots. You guarantee full reachability either by using a prime size with load factor < 0.5, or a power-of-two size with triangular numbers (i² + i) / 2.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

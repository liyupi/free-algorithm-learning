# LFU Cache (LFU 缓存)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

LFU Cache — Evict the least frequently used key (LRU on ties) in O(1) via keyMap + freq-bucketed doubly linked lists. Typical complexities: Access O(1), Search O(1), Insert O(1), Delete O(1), Space O(cap). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(1)` | `O(cap)` | `O(1)` |

## Keeping Your Most-Played Songs Cached

Imagine a tiny offline music cache holding only `2` songs. Under plain LRU, casually sampling two random tracks flushes out a favorite song you have played 100 times! **LFU (Least Frequently Used)** prevents one-off scans from polluting hot caches by evicting the key with the lowest access frequency, breaking ties via LRU.

## Achieving Strict $O(1)$

Combine two hash maps with a `minFreq` tracker:

- `keyMap` maps each key to `{ val, freq }`.
- `freqMap` maps each frequency `f` to an ordered bucket of keys (doubly linked list or JS `Set` / Python `OrderedDict`).
- On every access, promote the key from bucket `f` to `f + 1`, incrementing `minFreq` whenever bucket `minFreq` empties. On eviction, drop the oldest key in `freqMap[minFreq]` in $O(1)$.

## Step-by-Step Trace (Capacity = 2)

| Operation | What happens | Frequency buckets | `minFreq` |
| --- | --- | --- | --- |
| `put(1, 10)` | Insert key `1` (`freq = 1`) | `1 -> [1]` | `1` |
| `put(2, 20)` | Insert key `2` (`freq = 1`) | `1 -> [1, 2]` | `1` |
| `get(1)` | Promote key `1` to `freq = 2` | `1 -> [2]`, `2 -> [1]` | `1` |
| `put(3, 30)` | Evict key `2` from `minFreq = 1`, add `3` | `1 -> [3]`, `2 -> [1]` | `1` |

Whenever a brand-new key is inserted, always reset `minFreq = 1`.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict, OrderedDict

class LFUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.min_freq = 0
        self.key_map: dict[int, tuple[int, int]] = {}
        self.freq_map: dict[int, OrderedDict[int, None]] = defaultdict(OrderedDict)

    def _touch(self, key: int):
        val, f = self.key_map[key]
        del self.freq_map[f][key]
        if not self.freq_map[f] and f == self.min_freq:
            self.min_freq += 1
        self.key_map[key] = (val, f + 1)
        self.freq_map[f + 1][key] = None

    def get(self, key: int) -> int:
        if key not in self.key_map:
            return -1
        self._touch(key)
        return self.key_map[key][0]

    def put(self, key: int, val: int) -> None:
        if self.cap <= 0:
            return
        if key in self.key_map:
            _, f = self.key_map[key]
            self.key_map[key] = (val, f)
            self._touch(key)
            return
        if len(self.key_map) >= self.cap:
            evict, _ = self.freq_map[self.min_freq].popitem(last=False)
            del self.key_map[evict]
        self.key_map[key] = (val, 1)
        self.freq_map[1][key] = None
        self.min_freq = 1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class LFUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.minFreq = 0;
    this.keyMap = new Map();  // key -> { val, freq }
    this.freqMap = new Map(); // freq -> Set(keys in LRU order)
  }
  _touch(key) {
    const entry = this.keyMap.get(key);
    const oldSet = this.freqMap.get(entry.freq);
    oldSet.delete(key);
    if (oldSet.size === 0) {
      this.freqMap.delete(entry.freq);
      if (this.minFreq === entry.freq) this.minFreq++;
    }
    entry.freq++;
    if (!this.freqMap.has(entry.freq)) this.freqMap.set(entry.freq, new Set());
    this.freqMap.get(entry.freq).add(key);
  }
  get(key) {
    if (!this.keyMap.has(key)) return -1;
    this._touch(key);
    return this.keyMap.get(key).val;
  }
  put(key, val) {
    if (this.cap <= 0) return;
    if (this.keyMap.has(key)) {
      this.keyMap.get(key).val = val;
      this._touch(key);
      return;
    }
    if (this.keyMap.size >= this.cap) {
      const minSet = this.freqMap.get(this.minFreq);
      const evict = minSet.values().next().value;
      minSet.delete(evict);
      this.keyMap.delete(evict);
    }
    this.keyMap.set(key, { val, freq: 1 });
    if (!this.freqMap.has(1)) this.freqMap.set(1, new Set());
    this.freqMap.get(1).add(key);
    this.minFreq = 1;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of LFU Cache
class LFUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.minFreq = 0;
    this.keyMap = new Map();  // key -> { val, freq }
    this.freqMap = new Map(); // freq -> Set(keys in LRU order)
  }
  _touch(key) {
    const entry = this.keyMap.get(key);
    const oldSet = this.freqMap.get(entry.freq);
    oldSet.delete(key);
    if (oldSet.size === 0) {
      this.freqMap.delete(entry.freq);
      if (this.minFreq === entry.freq) this.minFreq++;
    }
    entry.freq++;
    if (!this.freqMap.has(entry.freq)) this.freqMap.set(entry.freq, new Set());
    this.freqMap.get(entry.freq).add(key);
  }
  get(key) {
    if (!this.keyMap.has(key)) return -1;
    this._touch(key);
    return this.keyMap.get(key).val;
  }
  put(key, val) {
    if (this.cap <= 0) return;
    if (this.keyMap.has(key)) {
      this.keyMap.get(key).val = val;
      this._touch(key);
      return;
    }
    if (this.keyMap.size >= this.cap) {
      const minSet = this.freqMap.get(this.minFreq);
      const evict = minSet.values().next().value;
      minSet.delete(evict);
      this.keyMap.delete(evict);
    }
    this.keyMap.set(key, { val, freq: 1 });
    if (!this.freqMap.has(1)) this.freqMap.set(1, new Set());
    this.freqMap.get(1).add(key);
    this.minFreq = 1;
  }
}
```

</details>

## Curated LeetCode Practice

- [#460 LFU Cache](https://leetcode.com/problems/lfu-cache/) (Hard)
- [#146 LRU Cache](https://leetcode.com/problems/lru-cache/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of LFU Cache?**

LFU Cache operates in O(1) time and O(cap) space.

**Q: What is the fastest way for beginners to master LFU Cache?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose LFU Cache over alternatives?**

Evict the least frequently used key (LRU on ties) in O(1) via keyMap + freq-bucketed doubly linked lists. Inside Hashing & Caching workflows, reach for LFU Cache whenever you see LFU 缓存, LFU Cache, lfuCache requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with LFU Cache?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is LFU Cache actually used in real-world software engineering?**

As a core building block of Hashing & Caching, LFU Cache powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering LFU Cache?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Hashing & Caching, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

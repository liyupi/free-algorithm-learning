# LFU Cache (LFU 缓存)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

LFU Cache — Evict the least frequently used key (LRU on ties) in O(1) via keyMap + freq-bucketed doubly linked lists. Typical complexities: Access O(1), Search O(1), Insert O(1), Delete O(1), Space O(cap). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(1)` | `O(cap)` | `O(1)` |

## LFU Cache in Plain English

While LRU evicts the oldest-touched key, a one-off scan can flush hot keys out of an LRU cache. **LFU (Least Frequently Used)** evicts the key with the lowest access frequency, breaking ties by LRU.

## Achieving Strict $O(1)$

Maintain two hash maps plus a `minFreq` tracker:
- `keyMap`: maps each key to its `{ val, freq }`.
- `freqMap`: maps each frequency `f` to an ordered bucket of keys with that frequency.
- On every access, promote the key from bucket `f` to `f + 1`, bumping `minFreq` if bucket `minFreq` becomes empty. On eviction, drop the oldest key from `freqMap[minFreq]` in $O(1)$.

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

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose LFU Cache over alternatives?**

Evict the least frequently used key (LRU on ties) in O(1) via keyMap + freq-bucketed doubly linked lists. Reach for it whenever you encounter LFU 缓存, LFU Cache, lfuCache requirements.

**Q: What is the #1 interview pitfall with LFU Cache?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

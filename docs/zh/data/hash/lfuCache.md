# LFU 缓存 (LFU Cache)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

LFU 缓存（LFU Cache）是优先淘汰访问频次最低的键（同频次按 LRU），用双哈希表 + 频次链表 + minFreq 指针做到严格 O(1)。典型操作复杂度：访问 O(1)、查找 O(1)、插入 O(1)、删除 O(1)，空间复杂度 O(cap)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(1)` | `O(cap)` | `O(1)` |

## 一句话听懂 LFU 缓存

LRU 看「谁最久没用」，遇到一次全表扫描（偶发冷数据冲刷）可能把真正高频的热点数据全挤出去。

LFU（Least Frequently Used，最不经常使用）专治这个问题：**优先淘汰访问次数最少的键**；如果次数打平，再按 LRU 淘汰最久没碰的那个。

## 怎么做才能严格 $O(1)$？

用两张哈希表 + 一个 `minFreq` 指针：
- `keyMap`：保存每个 key 对应的 `{ val, freq }`。
- `freqMap`：每个频次 `freq` 对应一条按访问先后排列的链表（或 JS `Map`）。
- 每次访问 key 时，把它从 `freq` 链表挪到 `freq + 1` 链表；如果旧链表空了且正好等于 `minFreq`，把 `minFreq++`！淘汰时直接删掉 `freqMap.get(minFreq)` 的队头，全程 $O(1)$！

## 多语言参考实现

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

## 配套 LeetCode 真题

- [#460 LFU 缓存](https://leetcode.cn/problems/lfu-cache/) (Hard)
- [#146 LRU 缓存](https://leetcode.cn/problems/lru-cache/) (Medium)

## 常见问题 (FAQ)

**Q: LFU 缓存 的时间和空间复杂度分别是多少？**

LFU 缓存 的核心时间复杂度为 O(1)，空间复杂度为 O(cap)。

**Q: 零基础怎么最快掌握 LFU 缓存？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 LFU 缓存？**

优先淘汰访问频次最低的键（同频次按 LRU），用双哈希表 + 频次链表 + minFreq 指针做到严格 O(1)。 遇到 LFU 缓存、LFU Cache、lfuCache 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: LFU 缓存 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# LFU 缓存 (LFU Cache)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

LFU 缓存（LFU Cache），优先淘汰访问频次最低的键（同频次按 LRU），用双哈希表 + 频次链表 + minFreq 指针做到严格 O(1)。它的典型操作复杂度为访问 O(1)、查找 O(1)、插入 O(1)、删除 O(1)，空间复杂度为 O(cap)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(1)` | `O(cap)` | `O(1)` |

## 听歌歌单怎么留住最爱

鱼皮手机里的离线缓存空间很紧，最多只能存 `2` 首歌。如果按 LRU 只看「最近刚听过」，万一鱼皮临时刷榜单点开两首只听一遍的新歌，就会把平时循环了 100 遍的本命单曲给挤掉！

后台系统里也经常遇到类似尴尬，一次偶发的全表扫描就能把真正的热点缓存冲得干干净净。**LFU 缓存**（Least Frequently Used，最不经常使用）专门防这种偶发冲刷，它优先淘汰访问次数最少的数据；次数打平时，再按 LRU 淘汰最久没碰的那个。

## 怎么做到操作都是 $O(1)$

既要按频次分档，又要维护同频次里的先后顺序，靠的是两张哈希表配一个最小频次指针 `minFreq`。

第一张表 `keyMap` 记下每个键的数值和访问频次 `{ val, freq }`。第二张表 `freqMap` 给每个频次 `freq` 配一个按访问先后排队的桶（比如双向链表或 JS 里的 `Set`）。

每次访问某个键，就把它从 `freq` 桶挪进 `freq + 1` 桶。要是旧的 `freq` 桶空了，而且它正好等于 `minFreq`，就顺手把 `minFreq` 加 `1`。淘汰时直接踢掉 `minFreq` 桶里排在最前面的老数据，全程稳稳 $O(1)$。

## 手算容量为 2 的淘汰演示

拿容量为 `2` 的 LFU 缓存走一遍真实操作，看看高频数据是怎么保住位置的。

| 操作 | 内部变化 | 各频次桶状态 | `minFreq` |
| --- | --- | --- | --- |
| `put(1, 10)` | 写入键 `1`，频次 `1` | `freq 1 -> [1]` | `1` |
| `put(2, 20)` | 写入键 `2`，频次 `1` | `freq 1 -> [1, 2]` | `1` |
| `get(1)` | 命中 `1`，频次升到 `2` | `freq 1 -> [2]`，`freq 2 -> [1]` | `1` |
| `put(3, 30)` | 满了！踢掉 `freq 1` 里的 `2`，写入 `3` | `freq 1 -> [3]`，`freq 2 -> [1]` | `1` |

最后去查，频次为 `2` 的键 `1` 稳稳留了下来，只被碰过一次的键 `2` 乖乖退场。别忘了一个容易漏的小细节，每次 `put` 进来全新键时，新键频次都是 `1`，所以一定要把 `minFreq` 重置回 `1`。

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

LFU 缓存 的核心时间复杂度为 O(1)，空间复杂度为 O(cap)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 LFU 缓存？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 LFU 缓存？**

优先淘汰访问频次最低的键（同频次按 LRU），用双哈希表 + 频次链表 + minFreq 指针做到严格 O(1)。在哈希与缓存相关的刷题或工程研发中，当你遇到与 LFU 缓存、LFU Cache、lfuCache 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，LFU 缓存 往往是兼顾代码可读性与执行效率的优选方案。

**Q: LFU 缓存 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: LFU 缓存 在真实后端或前端软件工程中有哪些应用？**

作为哈希与缓存中的基础构建模块，LFU 缓存 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 LFU 缓存 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「哈希与缓存」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

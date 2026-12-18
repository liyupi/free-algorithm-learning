# Bloom Filter (布隆过滤器)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Bloom Filter is a remarkably compact probabilistic data structure made of a single bit array and $k$ independent hash functions. In $O(k)$ time and a fraction of a hash table's memory, it answers whether an item is "definitely absent" or "possibly present"—guaranteeing zero false negatives at the cost of a tunable false-positive rate and no standard deletion.

Production systems use Bloom Filters as Redis cache-penetration shields, malicious URL blockers, web-crawler deduplicators, and RocksDB/LSM-Tree disk read filters.

Lock in one golden rule right away: "absent" is 100% guaranteed, while "present" carries a small chance of overlap because multiple keys share the same bit array.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(k)` | `O(m bits)` | `O(k)` |

![Bloom Filter Whiteboard Diagram](../../../../assets/whiteboard/bloomFilter-en.jpg)

## Checking 100 Million Items Without Storing a Single One

Suppose you run a web crawler indexing 100 million URLs and need to skip pages you have already visited. Storing 100 million full URL strings in a standard [Separate Chaining Hash Table](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) easily devours 6+ GB of RAM.

A **Bloom Filter** takes a bold shortcut: it stores **zero raw keys**.

Instead, it allocates a flat **Bit Array** of $m$ bits initialized to `0` (8 slots packed into every single byte) alongside $k$ independent hash functions `h1, h2, ..., hk`. Inserting `"yupi"` computes $k$ bit indices (say `1, 4, 8`) and flips those $k$ bits to `1`. No original characters, no pointers, no collision chains.

## Why "Absent" Is 100% Certain While "Present" Can False-Positive

To test membership, hash the query key through the exact same $k$ functions and inspect those $k$ bits:

- If **even one bit is `0`**, the key is **100% guaranteed absent** (had it ever been inserted, all $k$ bits would be `1`).
- If **all $k$ bits are `1`**, the key is **possibly present**—with a small chance of a **False Positive**.

![Bloom Filter bit overlap causing false positive while preserving zero false negatives](../../../../assets/whiteboard/bloomFilter-false-positive-en.jpg)

In the diagram above, only `"yupi"` (bits `1, 4`) and `"algo"` (bits `4, 8`) were inserted. Yet querying `"cat"` happens to inspect bits `1` and `8`, both already flipped to `1` by earlier keys—producing a false positive.

Because multiple keys share the same bits, **a standard Bloom Filter cannot delete keys**: resetting bit `4` back to `0` when removing `"yupi"` would silently break lookups for `"algo"` and destroy the zero-false-negative guarantee.

| Dimension | Bloom Filter | Standard HashSet |
| --- | --- | --- |
| Insert & Lookup Time | Strict $O(k)$ (typically $k = 3..10$) | Average $O(1)$ |
| RAM for 100M URLs (1% FP) | ~114 MB (~9.6 bits/key) | 6+ GB (full strings + pointers) |
| "Not Present" Result | 100% guaranteed (zero false negatives) | 100% exact |
| "Present" Result | Small tunable false-positive rate $p$ | 100% exact |
| Single-Key Deletion | Unsupported in standard version | $O(1)$ native delete |

**Trading a tiny 1% false-positive rate for a 50× memory reduction is why Bloom Filters sit at the front door of high-scale systems.**

## Production Engineering Scenarios

**Redis Cache Penetration Shield**: Attackers or buggy clients flooding an API with nonexistent IDs (`id = -999`) bypass Redis and hammer MySQL directly. Preloading 10 million valid product IDs into a 1% Bloom Filter consumes just ~12 MB of RAM and drops 99% of fake traffic before it ever touches Redis or the database.

![Bloom Filter blocking nonexistent IDs to stop Redis cache penetration](../../../../assets/whiteboard/bloomFilter-cache-shield-en.jpg)

**LSM-Tree Disk Engines (RocksDB, LevelDB, HBase)**: Each immutable on-disk SSTable keeps a tiny in-memory Bloom Filter. Point lookups check the filter first and skip 99% of files that definitely do not contain the key, slashing random disk I/O.

**Web Crawlers, Safe Browsing & Feed Deduplication**: Search crawlers deduplicate billions of URLs in RAM, browsers screen malicious domains locally before hitting remote verification APIs, and recommendation feeds filter recently viewed items cheaply without giant per-user hash sets.

## Tuning Bit-Array Size and Hash Count Scientifically

Given expected item count $n$ and target false-positive probability $p$, the mathematically optimal bit-array length $m$ and hash count $k$ are:

$$m = -\frac{n \ln p}{(\ln 2)^2} \approx 1.44 \, n \log_2\left(\frac{1}{p}\right), \qquad k = \frac{m}{n} \ln 2 \approx 0.693 \frac{m}{n}$$

Two handy rules of thumb: **1% false positives** need only **~9.6 bits/item** with $k = 7$; **0.1% false positives** need **~14.4 bits/item** with $k = 10$. Using **Kirsch-Mitzenmacher double hashing**, just two fast base hashes `h1` and `h2` generate all $k$ indices via `(h1 + i * h2) % m` with virtually identical accuracy.

## Build a Bit-Packed Bloom Filter From Scratch

The implementation below packs 8 bits per byte using bitmasks (`bit >> 3` and `1 << (bit & 7)`), computes optimal `m` and `k` automatically, and verifies 0% false negatives plus empirical false-positive accuracy live:

#### 💻 Bit-Packed Bloom Filter (Double Hashing)

<details open>
<summary><b>Python</b></summary>

```python
import hashlib
import math


class BloomFilter:
    def __init__(self, expected_items: int = 1000, fp_rate: float = 0.01):
        self.m = max(16, math.ceil(-(expected_items * math.log(fp_rate)) / (math.log(2) ** 2)))
        self.k = max(1, round((self.m / expected_items) * math.log(2)))
        self.bits = bytearray((self.m + 7) // 8)

    def _hashes(self, item: str) -> tuple[int, int]:
        digest = hashlib.sha256(item.encode("utf-8")).digest()
        h1 = int.from_bytes(digest[:8], "little")
        h2 = int.from_bytes(digest[8:16], "little") | 1
        return h1, h2

    def add(self, item: str) -> None:
        h1, h2 = self._hashes(item)
        for i in range(self.k):
            pos = (h1 + i * h2) % self.m
            self.bits[pos >> 3] |= 1 << (pos & 7)

    def might_contain(self, item: str) -> bool:
        h1, h2 = self._hashes(item)
        for i in range(self.k):
            pos = (h1 + i * h2) % self.m
            if (self.bits[pos >> 3] & (1 << (pos & 7))) == 0:
                return False
        return True
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BloomFilter {
  constructor(expectedItems = 1000, falsePositiveRate = 0.01) {
    // 按最优公式自动推导位长 m 与哈希个数 k
    this.m = Math.max(16, Math.ceil(-(expectedItems * Math.log(falsePositiveRate)) / (Math.LN2 * Math.LN2)));
    this.k = Math.max(1, Math.round((this.m / expectedItems) * Math.LN2));
    this.bits = new Uint8Array(Math.ceil(this.m / 8));
  }

  _hash1(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  _hash2(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i++) {
      h = (Math.imul(h, 33) ^ str.charCodeAt(i)) >>> 0;
    }
    return (h | 1) >>> 0; // 保持奇数减少周期重合
  }

  add(item) {
    const s = String(item);
    const h1 = this._hash1(s);
    const h2 = this._hash2(s);
    for (let i = 0; i < this.k; i++) {
      const pos = (h1 + i * h2) % this.m;
      this.bits[pos >> 3] |= 1 << (pos & 7);
    }
  }

  mightContain(item) {
    const s = String(item);
    const h1 = this._hash1(s);
    const h2 = this._hash2(s);
    for (let i = 0; i < this.k; i++) {
      const pos = (h1 + i * h2) % this.m;
      if ((this.bits[pos >> 3] & (1 << (pos & 7))) === 0) return false;
    }
    return true;
  }
}

// 运行演示与零漏报 / 误判率实测
const bf = new BloomFilter(1000, 0.01);
for (let i = 0; i < 1000; i++) bf.add("sku_" + i);

let falseNegatives = 0;
for (let i = 0; i < 1000; i++) {
  if (!bf.mightContain("sku_" + i)) falseNegatives++;
}
let falsePositives = 0;
for (let i = 1000; i < 2000; i++) {
  if (bf.mightContain("sku_" + i)) falsePositives++;
}
console.log("位长 m =", bf.m, "哈希数 k =", bf.k, "内存字节 =", bf.bits.length);
console.log("漏报数:", falseNegatives, "抽样 1000 个非法 ID 误报数:", falsePositives);
console.log(falseNegatives === 0 && falsePositives < 40
  ? "✅ 布隆过滤器零漏报与低误判测试通过"
  : "❌ 检查哈希或位操作");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class BloomFilter {
  public readonly m: number;
  public readonly k: number;
  private readonly bits: Uint8Array;

  constructor(expectedItems = 1000, falsePositiveRate = 0.01) {
    this.m = Math.max(16, Math.ceil(-(expectedItems * Math.log(falsePositiveRate)) / (Math.LN2 ** 2)));
    this.k = Math.max(1, Math.round((this.m / expectedItems) * Math.LN2));
    this.bits = new Uint8Array(Math.ceil(this.m / 8));
  }

  private hash1(s: string): number {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  private hash2(s: string): number {
    let h = 5381;
    for (let i = 0; i < s.length; i++) {
      h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0;
    }
    return (h | 1) >>> 0;
  }

  add(item: string): void {
    const h1 = this.hash1(item);
    const h2 = this.hash2(item);
    for (let i = 0; i < this.k; i++) {
      const pos = (h1 + i * h2) % this.m;
      this.bits[pos >> 3] |= 1 << (pos & 7);
    }
  }

  mightContain(item: string): boolean {
    const h1 = this.hash1(item);
    const h2 = this.hash2(item);
    for (let i = 0; i < this.k; i++) {
      const pos = (h1 + i * h2) % this.m;
      if ((this.bits[pos >> 3] & (1 << (pos & 7))) === 0) return false;
    }
    return true;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.BitSet;

public class BloomFilter {
    private final int m;
    private final int k;
    private final BitSet bits;

    public BloomFilter(int expectedItems, double fpRate) {
        this.m = Math.max(16, (int) Math.ceil(-(expectedItems * Math.log(fpRate)) / (Math.log(2) * Math.log(2))));
        this.k = Math.max(1, (int) Math.round(((double) m / expectedItems) * Math.log(2)));
        this.bits = new BitSet(m);
    }

    private int hash1(String s) {
        int h = 0x811c9dc5;
        for (int i = 0; i < s.length(); i++) {
            h ^= s.charAt(i);
            h *= 16777619;
        }
        return h & 0x7fffffff;
    }

    private int hash2(String s) {
        int h = 5381;
        for (int i = 0; i < s.length(); i++) h = h * 33 ^ s.charAt(i);
        return (h & 0x7fffffff) | 1;
    }

    public void add(String item) {
        int h1 = hash1(item), h2 = hash2(item);
        for (int i = 0; i < k; i++) {
            int pos = Math.floorMod(h1 + (long) i * h2, m);
            bits.set(pos);
        }
    }

    public boolean mightContain(String item) {
        int h1 = hash1(item), h2 = hash2(item);
        for (int i = 0; i < k; i++) {
            int pos = Math.floorMod(h1 + (long) i * h2, m);
            if (!bits.get(pos)) return false;
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cmath>
#include <cstdint>
#include <string>
#include <vector>

class BloomFilter {
    size_t m, k;
    std::vector<uint8_t> bits;

    static uint32_t hash1(const std::string& s) {
        uint32_t h = 2166136261u;
        for (unsigned char c : s) { h ^= c; h *= 16777619u; }
        return h;
    }

    static uint32_t hash2(const std::string& s) {
        uint32_t h = 5381u;
        for (unsigned char c : s) h = (h * 33u) ^ c;
        return h | 1u;
    }

public:
    BloomFilter(size_t expectedItems = 1000, double fpRate = 0.01) {
        m = std::max<size_t>(16, static_cast<size_t>(std::ceil(-(expectedItems * std::log(fpRate)) / (std::log(2.0) * std::log(2.0)))));
        k = std::max<size_t>(1, static_cast<size_t>(std::llround((static_cast<double>(m) / expectedItems) * std::log(2.0))));
        bits.assign((m + 7) / 8, 0);
    }

    void add(const std::string& item) {
        uint64_t h1 = hash1(item), h2 = hash2(item);
        for (size_t i = 0; i < k; ++i) {
            size_t pos = static_cast<size_t>((h1 + i * h2) % m);
            bits[pos >> 3] |= static_cast<uint8_t>(1u << (pos & 7));
        }
    }

    bool mightContain(const std::string& item) const {
        uint64_t h1 = hash1(item), h2 = hash2(item);
        for (size_t i = 0; i < k; ++i) {
            size_t pos = static_cast<size_t>((h1 + i * h2) % m);
            if ((bits[pos >> 3] & (1u << (pos & 7))) == 0) return false;
        }
        return true;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"hash/fnv"
	"math"
)

type BloomFilter struct {
	m    uint64
	k    uint64
	bits []byte
}

func NewBloomFilter(expected int, fpRate float64) *BloomFilter {
	m := uint64(math.Max(16, math.Ceil(-float64(expected)*math.Log(fpRate)/(math.Ln2*math.Ln2))))
	k := uint64(math.Max(1, math.Round(float64(m)/float64(expected)*math.Ln2)))
	return &BloomFilter{m: m, k: k, bits: make([]byte, (m+7)/8)}
}

func bloomHashes(item string) (uint64, uint64) {
	h1 := fnv.New64a()
	h1.Write([]byte(item))
	h2 := fnv.New64()
	h2.Write([]byte(item))
	return h1.Sum64(), h2.Sum64() | 1
}

func (bf *BloomFilter) Add(item string) {
	h1, h2 := bloomHashes(item)
	for i := uint64(0); i < bf.k; i++ {
		pos := (h1 + i*h2) % bf.m
		bf.bits[pos>>3] |= 1 << (pos & 7)
	}
}

func (bf *BloomFilter) MightContain(item string) bool {
	h1, h2 := bloomHashes(item)
	for i := uint64(0); i < bf.k; i++ {
		pos := (h1 + i*h2) % bf.m
		if bf.bits[pos>>3]&(1<<(pos&7)) == 0 {
			return false
		}
	}
	return true
}
```

</details>


## Deletion-Capable Variants & What to Learn Next

When workloads require deletion or unbounded growth, reach for **Counting Bloom Filters** (4-bit counters per slot, 4× memory), **Cuckoo Filters** (storing compact fingerprints for native deletion and high space efficiency), or **Scalable Bloom Filters** (chaining larger bit layers dynamically, as in `RedisBloom`).

Continue by sharpening [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and then diving into the two flagship cache-eviction designs: [LRU Cache](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [LFU Cache](https://algo.codefather.cn/en/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#705 Design HashSet](https://leetcode.com/problems/design-hashset/) (Easy)
- [#217 Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) (Easy)
- [#287 Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/) (Medium)
- [#128 Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) (Medium)

## Frequently Asked Questions

**Q: How do you keep a Bloom Filter synchronized when database records are added or deleted?**

Stream newly inserted IDs into the filter via CDC/Binlog or message queues. For deletes, either rely on short-TTL null caching in Redis, periodically rebuild and atomically swap a fresh filter offline, or switch to a Cuckoo Filter.

**Q: Does adding more hash functions k always lower a Bloom Filter's false-positive rate?**

No! Too few hashes leave weak fingerprints, while too many hashes saturate the bit array with 1s too quickly and burn CPU. The sweet spot k = (m / n) ln 2 balances the array near 50% ones.

**Q: What is the difference between a Bloom Filter and a regular BitMap (BitSet)?**

A BitMap maps dense integer IDs 1-to-1 with zero false positives and native deletes, but blows up on sparse 64-bit IDs or strings. A Bloom Filter hashes arbitrary keys into a compact bit array at the cost of small false positives.

**Q: How do production teams deploy Bloom Filters with Redis—do you write one from scratch?**

Teams typically use the official RedisBloom module (BF.ADD / BF.EXISTS), Redisson RBloomFilter, or Guava BloomFilter in-process—understanding the math ensures you size capacity and error rates properly.

**Q: What advantages does a Cuckoo Filter offer over a standard Bloom Filter?**

Cuckoo Filters store compact fingerprints across two candidate buckets, supporting safe deletion, constant 2-bucket cache lookups, and better space efficiency below ~3% FP—though insertions can fail if the table approaches saturation.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

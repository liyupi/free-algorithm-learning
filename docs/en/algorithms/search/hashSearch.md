# Hash Search (哈希查找)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Hash Search (Scatter / Hash-Based Lookup) feeds a key into a hash function to compute its target bucket index directly, jumping straight to the right slot instead of narrowing down candidates through repeated comparisons. With a well-controlled load factor, average lookup, insertion, and deletion all run in amortized O(1).

Its superpower is instant lookup on completely unsorted data; its trade-offs are O(n) extra table memory, zero native support for range scans or sorted order, and an O(n) worst case under severe hash collisions.

From interview staples like Two Sum and prefix-sum frequency maps to Redis dictionaries, MySQL Hash Joins, and API deduplication, Hash Search is everywhere. Remember its core trade-off first: spend O(n) memory to turn search into one direct address calculation.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(1)` | `O(n)` | `O(n)` |

![Hash Search Whiteboard Diagram](../../../../assets/whiteboard/hashSearch-en.jpg)

## Walking Straight to Your Shelf in $O(1)$

Imagine picking up a parcel from a busy neighborhood locker hub storing thousands of boxes. If parcels sat in one unsorted pile, you would scan linearly in $O(n)$ ([Linear Search](https://algo.codefather.cn/en/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)). If sorted by phone number, you could halve the shelves in $O(\log n)$ ([Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)).

Real parcel hubs do something smarter: they map the last two digits of your phone number straight to a shelf number (say shelf `73`). You walk straight to shelf `73` and spot your parcel among two or three boxes immediately.

Turning lookup into a direct address calculation via a hash function is **Hash Search**.

## Trading Space for Constant-Time Lookups

Hash Search runs in three crisp steps:

![Three steps of Hash Search (hash, modulo bucket, exact verify) bounded by load factor alpha](../../../../assets/whiteboard/hashSearch-shelf-mapping-en.jpg)

1. **Hash the key**: pass `key` through a hash function `h(key)` to produce an evenly spread integer digest.
2. **Select the bucket**: compute `idx = hash % capacity` (or bitmask `hash & (capacity - 1)` when capacity is a power of two).
3. **Verify exact equality**: scan the tiny bucket at `idx` to confirm an exact key match—required because different keys can occasionally collide into the same bucket (**Hash Collision**).

Performance depends on the **Load Factor**:

$$\alpha = \frac{n}{m} = \frac{\text{stored entries}}{\text{bucket capacity}}$$

Keeping $\alpha$ bounded (typically $\le 0.75$ for separate chaining or $\le 0.5$–$0.67$ for open addressing) triggers automatic capacity doubling and rehashing before buckets grow long, locking average lookup at amortized **$O(1)$**.

| Metric | Result | Why |
| --- | --- | --- |
| Best Time | $O(1)$ | Bucket has zero collisions—instant direct hit |
| Average Time | $O(1)$ | Bounded load factor keeps bucket chains constant length |
| Worst Time | $O(n)$ | Pathological collisions dump all keys into one bucket |
| Extra Space | $O(n)$ | Allocates bucket array plus slack slots to limit collisions |
| Ordering & Ranges | Unordered | Hashing deliberately scrambles key order |

## Step-by-Step Trace of Hashing and Collisions

Take an 8-bucket chained table using `h(k) = k % 8` after inserting `[10, 26, 15, 3, 18]`. Notice `10`, `26`, and `18` all collide in bucket `2`.

![Separate chaining resolving hash collisions inside a bucket linked list](../../../../assets/whiteboard/chainedHash-collision-en.jpg)

| Query Key | Bucket `k % 8` | Bucket Contents | Trace & Result |
| --- | --- | --- | --- |
| Search `18` | `2` | `[10 → 26 → 18]` | Jump to bucket `2`, compare `10`, `26`, `18` → Hit in 3 checks |
| Search `15` | `7` | `[15]` | Jump to bucket `7`, compare `15` → Instant hit |
| Search `19` | `3` | `[3]` | Jump to bucket `3`, `3 != 19` → Miss in 1 check |
| Search `20` | `4` | Empty | Empty slot → Instant miss with 0 key comparisons |

## Four Production Engineering Use Cases

1. **Collapsing $O(n^2)$ interview loops to $O(n)$**: complement lookup solves [Two Sum](https://algo.codefather.cn/en/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) in a single pass, and pairing a frequency hash map with [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) cracks [Subarray Sum Equals K](https://algo.codefather.cn/en/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) even with negative numbers.
2. **In-memory caches and session stores**: Redis runs a progressively resized hash table at its core, and combining a hash table with a doubly linked list builds an $O(1)$ [LRU Cache](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. **Database Hash Joins**: MySQL 8.0 and PostgreSQL hash the smaller join table in memory and probe every row of the larger table in $O(1)$, massively outperforming nested-loop joins.
4. **Compiler symbol tables, idempotency dedup, and sharding**: compilers resolve identifiers via hash tables, payment webhooks deduplicate request IDs in hash sets, and distributed clusters evolve modulo hashing into [Consistent Hashing](https://algo.codefather.cn/en/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

![Two Sum using O(1) complement hash lookup to collapse an O(n²) double loop into a single O(n) pass](../../../../assets/whiteboard/hashSearch-two-sum-complement-en.jpg)

## Hash Search vs. Binary Search vs. BST

Hash Search is not a silver bullet. Avoid it in three situations:

1. **Range queries, sorted iteration, or nearest-neighbor floor/ceiling**: hashing destroys key order—choose [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), a [Red-Black Tree](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), or a [B+ Tree](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) instead (see [Hash Table vs. BST](https://algo.codefather.cn/en/compare/hash-table-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)).
2. **Extreme memory budgets**: slack capacity plus node pointers often take 2×–4× the RAM of a tight sorted array.
3. **Prefix autocomplete**: hash maps only match whole keys—compare with a prefix tree in [Trie vs. Hash Map](https://algo.codefather.cn/en/compare/trie-vs-hash-map?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build a Chained Hash Table, Then Apply Complement & Prefix Lookups

![Doubling bucket capacity at alpha > 0.75 and re-indexing keys under the new modulo](../../../../assets/whiteboard/hashSearch-load-factor-rehash-en.jpg)

### 1. Start With an Auto-Resizing Chained Hash Search Table

Watch two engineering details below: guarding negative modulo results via unsigned bit operations (or adding capacity before modulo), and triggering `_rehash` to double bucket capacity whenever `size / capacity > 0.75`.

#### 💻 Auto-Resizing Chained Hash Search Table

<details open>
<summary><b>Python</b></summary>

```python
class HashSearchTable:
    def __init__(self, initial_capacity: int = 8):
        self.capacity = initial_capacity
        self.buckets: list[list[list]] = [[] for _ in range(self.capacity)]
        self.size = 0

    def _bucket_index(self, key, cap: int | None = None) -> int:
        c = self.capacity if cap is None else cap
        return (hash(key) & 0x7FFFFFFF) % c

    def _rehash(self, new_capacity: int) -> None:
        next_buckets: list[list[list]] = [[] for _ in range(new_capacity)]
        for bucket in self.buckets:
            for pair in bucket:
                next_buckets[self._bucket_index(pair[0], new_capacity)].append(pair)
        self.capacity = new_capacity
        self.buckets = next_buckets

    def put(self, key, value) -> None:
        bucket = self.buckets[self._bucket_index(key)]
        for pair in bucket:
            if pair[0] == key:
                pair[1] = value
                return
        if (self.size + 1) / self.capacity > 0.75:
            self._rehash(self.capacity * 2)
            bucket = self.buckets[self._bucket_index(key)]
        bucket.append([key, value])
        self.size += 1

    def get(self, key):
        bucket = self.buckets[self._bucket_index(key)]
        for pair in bucket:
            if pair[0] == key:
                return pair[1]
        return None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class HashSearchTable {
  constructor(initialCapacity = 8) {
    this.capacity = initialCapacity;
    this.buckets = Array.from({ length: this.capacity }, () => []);
    this.size = 0;
  }

  // 支持字符串与整数的非负哈希函数（FNV-1a 风格混洗）
  _bucketIndex(key, cap = this.capacity) {
    const str = typeof key === "string" ? "s:" + key : "n:" + String(key);
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) % cap;
  }

  _rehash(newCapacity) {
    const nextBuckets = Array.from({ length: newCapacity }, () => []);
    for (const bucket of this.buckets) {
      for (const entry of bucket) {
        const idx = this._bucketIndex(entry.key, newCapacity);
        nextBuckets[idx].push(entry);
      }
    }
    this.capacity = newCapacity;
    this.buckets = nextBuckets;
  }

  put(key, value) {
    let bucket = this.buckets[this._bucketIndex(key)];
    for (const entry of bucket) {
      if (entry.key === key) {
        entry.value = value;
        return;
      }
    }
    if ((this.size + 1) / this.capacity > 0.75) {
      this._rehash(this.capacity * 2);
      bucket = this.buckets[this._bucketIndex(key)];
    }
    bucket.push({ key, value });
    this.size++;
  }

  get(key) {
    const bucket = this.buckets[this._bucketIndex(key)];
    for (const entry of bucket) {
      if (entry.key === key) return entry.value;
    }
    return undefined;
  }

  delete(key) {
    const bucket = this.buckets[this._bucketIndex(key)];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1);
        this.size--;
        return true;
      }
    }
    return false;
  }
}

// 运行演示与自测（小容量起步触发自动翻倍扩容）
const table = new HashSearchTable(4);
const items = [
  ["apple", 10], ["banana", 20], ["cherry", 30],
  ["date", 40], ["elderberry", 50], [1001, "VIP用户"],
];
for (const [k, v] of items) table.put(k, v);
table.put("banana", 99); // 更新已有键
const deleted = table.delete("cherry");

console.log("当前容量:", table.capacity, "| 元素数:", table.size);
console.log("查询 banana:", table.get("banana"), "| 查询 1001:", table.get(1001), "| 已删 cherry:", table.get("cherry"));
const ok =
  table.capacity === 8 &&
  table.size === 5 &&
  table.get("banana") === 99 &&
  table.get(1001) === "VIP用户" &&
  deleted === true &&
  table.get("cherry") === undefined;
console.log(ok ? "✅ 自动扩容拉链哈希查找表自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface Entry<K, V> {
  key: K;
  value: V;
}

export class HashSearchTable<K extends string | number, V> {
  private buckets: Entry<K, V>[][];
  private capacity: number;
  public size = 0;

  constructor(initialCapacity = 8) {
    this.capacity = initialCapacity;
    this.buckets = Array.from({ length: this.capacity }, () => []);
  }

  private bucketIndex(key: K, cap = this.capacity): number {
    const str = typeof key === "string" ? "s:" + key : "n:" + String(key);
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) % cap;
  }

  private rehash(newCapacity: number): void {
    const nextBuckets: Entry<K, V>[][] = Array.from({ length: newCapacity }, () => []);
    for (const bucket of this.buckets) {
      for (const entry of bucket) {
        nextBuckets[this.bucketIndex(entry.key, newCapacity)].push(entry);
      }
    }
    this.capacity = newCapacity;
    this.buckets = nextBuckets;
  }

  put(key: K, value: V): void {
    let bucket = this.buckets[this.bucketIndex(key)];
    for (const entry of bucket) {
      if (entry.key === key) {
        entry.value = value;
        return;
      }
    }
    if ((this.size + 1) / this.capacity > 0.75) {
      this.rehash(this.capacity * 2);
      bucket = this.buckets[this.bucketIndex(key)];
    }
    bucket.push({ key, value });
    this.size++;
  }

  get(key: K): V | undefined {
    const bucket = this.buckets[this.bucketIndex(key)];
    for (const entry of bucket) {
      if (entry.key === key) return entry.value;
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

public class HashSearchTable<K, V> {
    private static class Entry<K, V> {
        final K key;
        V value;
        Entry(K key, V value) { this.key = key; this.value = value; }
    }

    private LinkedList<Entry<K, V>>[] buckets;
    private int size = 0;

    @SuppressWarnings("unchecked")
    public HashSearchTable(int initialCapacity) {
        this.buckets = new LinkedList[initialCapacity];
        for (int i = 0; i < initialCapacity; i++) buckets[i] = new LinkedList<>();
    }

    private int bucketIndex(K key, int cap) {
        return (key.hashCode() & 0x7FFFFFFF) % cap;
    }

    @SuppressWarnings("unchecked")
    private void rehash(int newCap) {
        LinkedList<Entry<K, V>>[] next = new LinkedList[newCap];
        for (int i = 0; i < newCap; i++) next[i] = new LinkedList<>();
        for (LinkedList<Entry<K, V>> bucket : buckets) {
            for (Entry<K, V> e : bucket) {
                next[bucketIndex(e.key, newCap)].add(e);
            }
        }
        buckets = next;
    }

    public void put(K key, V value) {
        LinkedList<Entry<K, V>> bucket = buckets[bucketIndex(key, buckets.length)];
        for (Entry<K, V> e : bucket) {
            if (e.key.equals(key)) { e.value = value; return; }
        }
        if ((double) (size + 1) / buckets.length > 0.75) {
            rehash(buckets.length * 2);
            bucket = buckets[bucketIndex(key, buckets.length)];
        }
        bucket.add(new Entry<>(key, value));
        size++;
    }

    public V get(K key) {
        for (Entry<K, V> e : buckets[bucketIndex(key, buckets.length)]) {
            if (e.key.equals(key)) return e.value;
        }
        return null;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <functional>
#include <list>
#include <optional>
#include <utility>
#include <vector>

template <typename K, typename V>
class HashSearchTable {
    std::vector<std::list<std::pair<K, V>>> buckets;
    size_t count = 0;

    size_t bucketIndex(const K& key, size_t cap) const {
        return std::hash<K>{}(key) % cap;
    }

    void rehash(size_t newCap) {
        std::vector<std::list<std::pair<K, V>>> next(newCap);
        for (auto& bucket : buckets) {
            for (auto& kv : bucket) {
                next[bucketIndex(kv.first, newCap)].push_back(std::move(kv));
            }
        }
        buckets = std::move(next);
    }

public:
    explicit HashSearchTable(size_t initialCap = 8) : buckets(initialCap) {}

    void put(const K& key, const V& value) {
        auto& existing = buckets[bucketIndex(key, buckets.size())];
        for (auto& kv : existing) {
            if (kv.first == key) { kv.second = value; return; }
        }
        if (static_cast<double>(count + 1) / buckets.size() > 0.75) {
            rehash(buckets.size() * 2);
        }
        buckets[bucketIndex(key, buckets.size())].emplace_back(key, value);
        ++count;
    }

    std::optional<V> get(const K& key) const {
        const auto& bucket = buckets[bucketIndex(key, buckets.size())];
        for (const auto& kv : bucket) {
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
package searchalgo

import "hash/fnv"

type entry struct {
	key string
	val int
}

type HashSearchTable struct {
	buckets [][]entry
	size    int
}

func NewHashSearchTable(initialCap int) *HashSearchTable {
	return &HashSearchTable{buckets: make([][]entry, initialCap)}
}

func bucketIndex(key string, cap int) int {
	h := fnv.New32a()
	_, _ = h.Write([]byte(key))
	return int(h.Sum32()) % cap
}

func (t *HashSearchTable) rehash(newCap int) {
	next := make([][]entry, newCap)
	for _, b := range t.buckets {
		for _, e := range b {
			idx := bucketIndex(e.key, newCap)
			next[idx] = append(next[idx], e)
		}
	}
	t.buckets = next
}

func (t *HashSearchTable) Put(key string, val int) {
	idx := bucketIndex(key, len(t.buckets))
	for i := range t.buckets[idx] {
		if t.buckets[idx][i].key == key {
			t.buckets[idx][i].val = val
			return
		}
	}
	if float64(t.size+1)/float64(len(t.buckets)) > 0.75 {
		t.rehash(len(t.buckets) * 2)
		idx = bucketIndex(key, len(t.buckets))
	}
	t.buckets[idx] = append(t.buckets[idx], entry{key: key, val: val})
	t.size++
}

func (t *HashSearchTable) Get(key string) (int, bool) {
	idx := bucketIndex(key, len(t.buckets))
	for _, e := range t.buckets[idx] {
		if e.key == key {
			return e.val, true
		}
	}
	return 0, false
}
```

</details>


### 2. Apply Hash Search to Two Sum and Prefix-Sum Lookup

In daily code and interviews, built-in hash containers (`Map`, `dict`, `HashMap`, `unordered_map`, Go `map`) let you focus on turning quadratic scans into single-pass $O(1)$ lookups—demonstrated below with both `twoSum` and `countSubarraysSumK`.

#### 💻 Two Sum & Prefix-Sum Hash Lookup (O(n))

<details open>
<summary><b>Python</b></summary>

```python
def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return [-1, -1]

def count_subarrays_sum_k(nums: list[int], k: int) -> int:
    freq: dict[int, int] = {0: 1}
    prefix = 0
    count = 0
    for x in nums:
        prefix += x
        count += freq.get(prefix - k, 0)
        freq[prefix] = freq.get(prefix, 0) + 1
    return count
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 实战 1：单趟哈希补数查找（LeetCode 1 两数之和），O(n) 时间
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [-1, -1];
}

// 实战 2：前缀和 + 哈希频次查找（LeetCode 560 和为 K 的子数组），兼容负数
function countSubarraysSumK(nums, k) {
  const freq = new Map([[0, 1]]);
  let prefix = 0;
  let count = 0;
  for (const x of nums) {
    prefix += x;
    count += freq.get(prefix - k) || 0;
    freq.set(prefix, (freq.get(prefix) || 0) + 1);
  }
  return count;
}

// 运行演示与自测
const pair1 = twoSum([2, 7, 11, 15], 9);
const pair2 = twoSum([3, 3], 6);
const subCount1 = countSubarraysSumK([1, 1, 1], 2);
const subCount2 = countSubarraysSumK([1, -1, 0, 2, -2, 2], 2);
console.log("两数之和 [2,7,11,15] 凑 9:", pair1, "| 重复元素 [3,3] 凑 6:", pair2);
console.log("和为 2 的子数组个数 ([1,1,1]):", subCount1, "| 含负数数组:", subCount2);
const ok =
  JSON.stringify(pair1) === "[0,1]" &&
  JSON.stringify(pair2) === "[0,1]" &&
  subCount1 === 2 &&
  subCount2 === 7;
console.log(ok ? "✅ 哈希补数与前缀和频次查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function twoSum(nums: readonly number[], target: number): [number, number] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    const prevIdx = seen.get(need);
    if (prevIdx !== undefined) return [prevIdx, i];
    seen.set(nums[i], i);
  }
  return [-1, -1];
}

export function countSubarraysSumK(nums: readonly number[], k: number): number {
  const freq = new Map<number, number>([[0, 1]]);
  let prefix = 0;
  let count = 0;
  for (const x of nums) {
    prefix += x;
    count += freq.get(prefix - k) ?? 0;
    freq.set(prefix, (freq.get(prefix) ?? 0) + 1);
  }
  return count;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.HashMap;
import java.util.Map;

public class HashSearchPatterns {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) return new int[]{seen.get(need), i};
            seen.put(nums[i], i);
        }
        return new int[]{-1, -1};
    }

    public static int countSubarraysSumK(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1);
        int prefix = 0, count = 0;
        for (int x : nums) {
            prefix += x;
            count += freq.getOrDefault(prefix - k, 0);
            freq.put(prefix, freq.getOrDefault(prefix, 0) + 1);
        }
        return count;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
#include <utility>
#include <vector>

std::pair<int, int> twoSum(const std::vector<int>& nums, int target) {
    std::unordered_map<int, int> seen;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        int need = target - nums[i];
        if (auto it = seen.find(need); it != seen.end()) {
            return {it->second, i};
        }
        seen[nums[i]] = i;
    }
    return {-1, -1};
}

int countSubarraysSumK(const std::vector<int>& nums, int k) {
    std::unordered_map<int, int> freq{{0, 1}};
    int prefix = 0, count = 0;
    for (int x : nums) {
        prefix += x;
        if (auto it = freq.find(prefix - k); it != freq.end()) count += it->second;
        freq[prefix]++;
    }
    return count;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func TwoSum(nums []int, target int) [2]int {
	seen := make(map[int]int, len(nums))
	for i, x := range nums {
		if j, ok := seen[target-x]; ok {
			return [2]int{j, i}
		}
		seen[x] = i
	}
	return [2]int{-1, -1}
}

func CountSubarraysSumK(nums []int, k int) int {
	freq := map[int]int{0: 1}
	prefix, count := 0, 0
	for _, x := range nums {
		prefix += x
		count += freq[prefix-k]
		freq[prefix]++
	}
	return count
}
```

</details>


## Collision Strategies and Advanced Hash Variants

The two foundational collision engines are **[Separate Chaining](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)** (e.g., Java `HashMap`, upgrading long chains to Red-Black Trees at length 8 to defeat hash-flooding DoS) and **[Open Addressing](https://algo.codefather.cn/en/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)** (e.g., Python `dict` and Google SwissTable, packing entries into one cache-friendly array with tombstone deletion)—see [Separate Chaining vs. Open Addressing](https://algo.codefather.cn/en/compare/chained-hash-vs-open-addressing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

When memory cannot hold full keys and you only need ultra-compact negative filtering against cache penetration, reach for a **[Bloom Filter](https://algo.codefather.cn/en/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**. For sliding substring lookups, incremental polynomial hashing unlocks **[Rabin-Karp Rolling Hash](https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**.

## What to Learn Next

1. Dive into the internals of [Separate Chaining Hash Table](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Open Addressing Hash Table](https://algo.codefather.cn/en/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Add production caching weapons: [Bloom Filter](https://algo.codefather.cn/en/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [LRU Cache](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Drill three iconic Hot 100 problems: [Two Sum](https://algo.codefather.cn/en/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Longest Consecutive Sequence](https://algo.codefather.cn/en/problems/128-longest-consecutive-sequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Subarray Sum Equals K](https://algo.codefather.cn/en/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#1 Two Sum](https://leetcode.com/problems/two-sum/) (Easy)
- [#49 Group Anagrams](https://leetcode.com/problems/group-anagrams/) (Medium)
- [#128 Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) (Medium)
- [#560 Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) (Medium)
- [#146 LRU Cache](https://leetcode.com/problems/lru-cache/) (Medium)

## Frequently Asked Questions

**Q: Why can O(1) Hash Search degrade to O(n) in the worst case, and how do real systems prevent it?**

Poor hash functions or adversarial hash-flooding inputs can dump all keys into one bucket, degrading lookups to O(n). Production systems defeat this with randomized hash seeds (SipHash in Rust/Python), load-factor resizing, and treeified buckets (Java 8 converts long chains to Red-Black Trees for O(log n) worst-case).

**Q: Why can't rehashing simply copy old buckets straight into the first half of the larger array?**

Bucket indices depend on hash % capacity. When capacity doubles from 8 to 16, key 10 moves from bucket 2 to bucket 10 while key 18 stays at bucket 2; failing to re-index every entry causes subsequent lookups to miss.

**Q: Why do some hash tables use prime capacities while Java HashMap uses powers of two?**

Prime capacities naturally scatter poorly mixed keys under modulo %, whereas power-of-two capacities replace slow modulo with a 1-cycle bitmask hash & (cap - 1)—paired with a bit-mixing step (XORing high bits into low bits) to keep distribution uniform.

**Q: Why must hash-table keys be immutable and satisfy equal keys => equal hash codes?**

Lookup jumps to hashCode's bucket first, then checks equality. If equal keys hashed differently they would land in separate buckets and miss; if a key mutates after insertion, its hash changes and the entry becomes orphaned.

**Q: How does single-threaded Redis rehash tens of millions of keys without freezing?**

Redis uses incremental (progressive) rehashing: it allocates the new table alongside the old one and migrates just one bucket per subsequent command (checking both tables during lookups), spreading O(n) work smoothly with zero latency spikes.

**Q: Which problem signals in a coding interview immediately point to Hash Search?**

Watch for signals like membership checks, frequency counting, unsorted pair-sum/complement matching, deduplication, O(1) node indexing (LRU cache, deep copy), and prefix-sum difference matching—all turn O(n²) brute force into O(n).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

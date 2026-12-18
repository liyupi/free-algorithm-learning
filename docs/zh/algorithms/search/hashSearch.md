# 哈希查找 (Hash Search)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

哈希查找（Hash Search，又称散列查找）是把要查的键丢进哈希函数里直接算出目标槽位编号，一步跳进对应桶内完成精准比对的高速查找算法。它彻底跳出了「靠反复比较大小来缩小范围」的思路，在负载因子合理的前提下能把平均查找、插入和删除统统压到均摊 O(1)。

它最耀眼的优势是根本不要求数据事先排好序，就能在海量键值里瞬间命中；代价则是必须付出 O(n) 额外哈希表存储空间、无法直接支持范围查询与有序遍历，而且极端哈希碰撞下最坏会退化为 O(n)。

日常算法刷题里的两数之和与子数组频次统计、Redis 内存键值引擎、MySQL 8.0 的 Hash Join 联表查询以及接口幂等去重都在重度使用哈希查找。新手最先要牢记的核心直觉，就是「用空间换时间，靠哈希函数把查找动作变成一次算术寻址」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(1)` | `O(n)` | `O(n)` |

![哈希查找 Whiteboard Diagram](../../../../assets/whiteboard/hashSearch-zh.jpg)

## 按尾号直奔货架的 $O(1)$ 直觉

鱼皮下班去社区快递驿站取包裹，屋里满满当当摆着上千件快递。

要是老板把包裹全堆成乱糟糟的一长排，你找自己的件只能从头翻到尾，对应 $O(n)$ 的 [线性查找](https://algo.codefather.cn/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；要是老板按手机号从小到大排整齐，你可以从中间对折着找，对应 $O(\log n)$ 的 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

可你去过菜鸟驿站就知道，现代驿站压根不让你挨个翻，也不让你折半找。老板直接把你手机尾号后两位映射成货架号（比如尾号 `73` 就放 `73` 号架）。你走进门只需要拿尾号算一下架子编号，迈开腿直奔 `73` 号架，扫一眼架子上的两三件包裹就稳稳拎走！

这种**靠一道「算货架号」的函数，把查找过程直接变成一次算术定位**的办法，就是**哈希查找（Hash Search）**。

## 用空间换时间的底层算盘

哈希查找能把平均耗时压到 $O(1)$，背后其实只有三步清晰利落的动作。

![哈希查找三步曲算指纹、定桶号、桶内验真身与负载因子警戒线](../../../../assets/whiteboard/hashSearch-shelf-mapping-zh.jpg)

第一步是**算指纹**，把待查的键 `key`（整数、字符串甚至业务 ID）送进哈希函数 `h(key)`，折算成一个分布尽量均匀的整数哈希码。

第二步是**定桶号**，把哈希码对底层连续数组（桶数组）的容量 `capacity` 取模（容量为 2 的幂时可用位与 `hash & (capacity - 1)` 加速），立刻得到目标桶下标 `idx`。

第三步是**验真身**，跳进第 `idx` 号桶里逐一比对真正的 `key` 是否完全相等。为什么非得验真身不可呢？因为输入空间近乎无穷大，而货架数量有限，按照鸽巢原理，**两个完全不同的键早晚可能被算到同一个桶号里**，这种撞车现象叫做**哈希冲突（Hash Collision）**。

决定哈希查找快不快的核心生命线，叫做**负载因子（Load Factor）**：

$$\alpha = \frac{\text{已存键值对总数 } n}{\text{桶数组容量 } m}$$

如果货架摆得太稀（比如 100 个架子只放 3 件包裹），浪费内存；如果货架塞得太满（10 个架子硬塞 500 件包裹），每个架子上都堆着长长一串包裹，跳进桶里照样得退化成 $O(n)$ 顺序翻找。所以工程实现都会给负载因子划一条警戒红线，比如链地址法通常设在 `0.75`（Java `HashMap` 默认值），开放寻址法通常压在 `0.5` 到 `0.67`；一旦超过红线，就自动把桶数组扩容翻倍并重新搬家（Rehash），让平均每个桶里始终只有寥寥 1 到 2 个元素，均摊查找时间稳稳锁在 $O(1)$！

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(1)$ | 目标桶内无冲突，一步定位即命中 |
| 平均时间复杂度 | $O(1)$ | 负载因子受控时，单桶平均链长或探测步数为常数 |
| 最坏时间复杂度 | $O(n)$ | 所有键恶意碰撞到同一个桶内，退化为线性扫描 |
| 额外空间复杂度 | $O(n)$ | 需要额外维护桶数组并预留空闲槽位压低冲突 |
| 有序性与范围查询 | 无序，不支持范围查 | 哈希函数刻意打散键值分布，破坏原有大小顺序 |

## 手算一次映射、碰撞与精准命中

假设底层桶数组容量 `m = 8`，采用链地址法化解冲突，哈希函数取 `h(k) = k % 8`。我们依次存入键 `[10, 26, 15, 3, 18]`。

算一眼每个键落进哪个桶，`10 % 8 = 2`、`26 % 8 = 2`、`15 % 8 = 7`、`3 % 8 = 3`、`18 % 8 = 2`。你看，`10`、`26`、`18` 三个键撞车了，全部挂进了 `2` 号桶的链表里。

![链地址法在哈希冲突时通过桶内链表挂载多个键值对](../../../../assets/whiteboard/chainedHash-collision-zh.jpg)

现在执行两次哈希查找，直观感受它的跳转效率。

| 查找目标 | 计算桶号 `k % 8` | 该桶内部挂载元素 | 实际比对过程与结果 |
| --- | --- | --- | --- |
| 查找 `18` | `18 % 8 = 2` | `[10 → 26 → 18]` | 直奔 `2` 号桶，依次比 `10`、`26`、`18`，3 次比对精准命中 |
| 查找 `15` | `15 % 8 = 7` | `[15]` | 直奔 `7` 号桶，1 次比对立刻命中 |
| 查找 `19` | `19 % 8 = 3` | `[3]` | 直奔 `3` 号桶，比对 `3 != 19` 后链表结束，1 次比对确认不存在 |
| 查找 `20` | `20 % 8 = 4` | `空桶` | 直奔 `4` 号桶发现为空，0 次键值比对直接返回未命中 |

留意后面两次未命中查询。哪怕表里存了 100 万条数据，判断一个不存在的键也只需要跳进对应桶瞄一眼空槽或短链，瞬间返回未命中，压根不用把整张表翻个底朝天！

## 哈希查找的四大核心工程场景

只要打开真实大厂代码库和 LeetCode 高频榜，哈希查找几乎是出镜率最高的提速发动机。

![两数之和用哈希表查补数把 O(n²) 双重循环一键压缩成单趟 O(n)](../../../../assets/whiteboard/hashSearch-two-sum-complement-zh.jpg)

第一个场景是**把算法题里的 $O(n^2)$ 暴力嵌套压平成 $O(n)$**。大名鼎鼎的 [两数之和](https://algo.codefather.cn/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 要在数组里找两个数相加等于 `target`，暴力写法是两层循环枚举每一对数字；改用哈希表一边遍历一边记录「已经见过的值和下标」，每拿到新数字 `x` 就用 $O(1)$ 哈希查找问表里有没有补数 `target - x`，一趟扫描直接收工！同样的思路搭配 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 记录历史前缀出现次数，还能直接秒杀 [和为 K 的子数组](https://algo.codefather.cn/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第二个场景是**高并发内存缓存与用户态秒查**。Redis 的全局键空间底层就是一张支持渐进式扩容的大哈希表；鱼皮团队在做编程导航与面试鸭的题库详情缓存、用户登录态校验和接口防刷限流时，也都靠内存哈希查找在微秒级返回结果，配合双向链表就进一步拼出了大名鼎鼎的 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第三个场景是**关系型数据库的 Hash Join 联表加速**。当 MySQL 8.0 或 PostgreSQL 执行两张大表的等值联表查询（比如 `SELECT * FROM orders o JOIN users u ON o.user_id = u.id`）且缺少可用索引时，数据库引擎不会傻傻跑 $O(M \times N)$ 嵌套循环，而是挑出数据量较小的驱动表在内存里现场构建一张哈希表，再把大表顺扫一遍逐行做 $O(1)$ 哈希查找匹配，查询速度往往能提速上百倍。

第四个场景是**编译器符号表、请求幂等去重与分布式分片**。编译器解析变量名和函数作用域时靠哈希表秒查符号定义；支付回调接口把全局唯一订单号塞进哈希集合做防重入幂等校验；而在多机集群路由里，把普通取模哈希进化成 [一致性哈希](https://algo.codefather.cn/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 环，还能在增减服务器时把数据迁移量压到最低。

## 哈希查找和二分查找、BST 怎么选

既然哈希查找平均只要 $O(1)$，是不是以后写程序再也用不上 $O(\log n)$ 的二分查找和平衡搜索树了？绝对不是！下面三个场景就是哈希查找的明确禁区。

第一，**只要业务需要范围查询、排序输出或者找最接近目标的前驱后继**（比如「查价格在 100 到 500 元之间的商品」「找比当前时间戳早的最近一条记录」），哈希查找完全使不上劲，因为哈希函数故意把相邻数字打散到了天南海北。这类需求请立刻交给有序数组上的 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、内存里的 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或磁盘上的 [B+ 树](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，更细致的面试选型建议可以直接看 [哈希表 vs 二叉搜索树](https://algo.codefather.cn/compare/hash-table-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第二，**如果内存预算极度吃紧**，哈希表为了保住低负载因子必须预留 25% 到 50% 的空槽，再加上拉链法节点指针或键值对象头，整体内存占用往往是紧密排序数组的 2 到 4 倍。

第三，**面对海量字符串前缀联想与自动补全**（输入 `alg` 弹出所有以 `alg` 开头的词），哈希查找只能做完整串精确匹配，这时候应该切换成按字符逐层共享前缀的字典树，详细差异可以参考 [字典树 vs 哈希表](https://algo.codefather.cn/compare/trie-vs-hash-map?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现拉链哈希查找与两数之和实战

下面分两步亲手把哈希查找写透。第一步从零封装一张支持字符串和整数键、带自动倍增扩容的哈希查找表，彻底看清取模、拉链查重和 Rehash 搬家细节；第二步直接用哈希查找实战两道大厂面试王牌题「两数之和」与「和为 K 的子数组」。

![负载因子突破 0.75 时桶数组翻倍扩容并按新容量重新散列分配](../../../../assets/whiteboard/hashSearch-load-factor-rehash-zh.jpg)

### 1、先手写支持自动扩容的哈希查找表

写手写哈希表时有两处关键细节。计算哈希码时要防止负数取模在 JS、Java、C++ 和 Go 里算出负下标（所以用无符号右移或加 `capacity` 再取模纠正）；当 `size / capacity > 0.75` 时触发 `_rehash` 翻倍扩容，把旧桶里所有条目按新容量重新散列定位。你可以直接点击「运行代码」观察碰撞处理与自动扩容结果。

#### 💻 手写自动扩容拉链哈希查找表（HashSearchTable）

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


把底层查表原理摸清之后，日常面试和写业务时我们直接复用语言内置的高性能哈希容器（JS `Map`、Python `dict`、Java `HashMap`、C++ `unordered_map`、Go `map`），把精力集中在「怎么把业务问题转化成 $O(1)$ 哈希查找」上。

### 2、再实战面试最高频的补数哈希查找

下面这份代码把面试里最经典的两种哈希查找套路放在一起对照演示。第一个函数 `twoSum` 边遍历边查补数 `target - x`，把嵌套循环从 $O(n^2)$ 压成单趟 $O(n)$；第二个函数 `countSubarraysSumK` 把历史前缀和的频次装进哈希表，每走到位置 `i` 就用 $O(1)$ 哈希查找统计「之前出现过多少次 `prefixSum - k`」，即使数组里混有负数照样稳稳通关！

#### 💻 两数之和与前缀和哈希查找实战（O(n)）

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


## 哈希查找的两大冲突流派与高阶变种

围绕「怎么化解哈希碰撞」和「怎么省内存抗抖动」，哈希查找在工程界演化出了几大王牌技术。

最核心的是两大底层冲突流派，分别是 **[链地址法](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**（如 Java `HashMap`，桶内挂链表并在长度超过 8 且表容量达标时升级成红黑树防哈希洪水攻击）与 **[开放寻址法](https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**（如 Python `dict` 与 Google SwissTable，元素全挤在同一块连续数组里靠线性或二次探测找空槽，CPU 缓存命中率极高，但删除时必须留「墓碑」防断链），完整对比可以读 [链地址法 vs 开放寻址法](https://algo.codefather.cn/compare/chained-hash-vs-open-addressing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

如果数据规模大到连哈希表都塞不下内存，只想以极小空间快速判断「某个键一定不存在」来挡住数据库缓存穿透，就轮到 **[布隆过滤器](https://algo.codefather.cn/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)** 登场了。

如果想在长文本里按滑动窗口连续比对子串，把多项式哈希做成 $O(1)$ 增量更新，就衍生出了字符串匹配名将 **[Rabin-Karp 滚动哈希](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。至于单次全表 Rehash 可能引发的毫秒级卡顿，Redis 靠「新旧双哈希表 + 每次读写顺手搬迁 1 个桶」的**渐进式 Rehash** 优雅化解，把尖刺延迟彻底抹平。

## 学完哈希查找后推荐继续学什么

至此你已经完整打通了线性、跳跃、二分、插值、哈希五大经典查找算法。趁热打铁，推荐沿着下面这条路线把哈希底层数据结构与高频实战题彻底锁死。

第一步深入底层数据结构篇的 [哈希表（链地址法）](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [哈希表（开放寻址法）](https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把 Java `HashMap` 树化机制和开放寻址墓碑删除吃透。

第二步解锁分布式与缓存系统的必备武器 [布隆过滤器](https://algo.codefather.cn/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把哈希查找直接用到架构面试里。

第三步直接动手刷三道站内 Hot 100 哈希王牌真题验收成果，依次通关 [两数之和](https://algo.codefather.cn/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[最长连续序列](https://algo.codefather.cn/problems/128-longest-consecutive-sequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [和为 K 的子数组](https://algo.codefather.cn/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 配套 LeetCode 真题

- [#1 两数之和](https://leetcode.cn/problems/two-sum/) (Easy)
- [#49 字母异位词分组](https://leetcode.cn/problems/group-anagrams/) (Medium)
- [#128 最长连续序列](https://leetcode.cn/problems/longest-consecutive-sequence/) (Medium)
- [#560 和为 K 的子数组](https://leetcode.cn/problems/subarray-sum-equals-k/) (Medium)
- [#146 LRU 缓存](https://leetcode.cn/problems/lru-cache/) (Medium)

## 常见问题 (FAQ)

**Q: 哈希查找的均摊时间复杂度是 O(1)，为什么最坏情况会退化到 O(n)？怎么预防？**

当哈希函数设计糟糕，或者遭遇攻击者刻意构造大量拥有相同哈希值的键（Hash Flooding）时，所有键都会堆进同一个桶里，查找不得不退化成遍历整条长链的 O(n)。现代工程主要靠三招预防，分别是采用带随机种子的安全哈希函数（如 Rust / Python 的 SipHash）、严格控制负载因子及时翻倍扩容，以及像 Java 8 HashMap 那样在单桶链长超过 8 时转为红黑树把最坏查询封顶在 O(log n)。

**Q: 手写哈希表扩容（Rehash）为什么不能直接把旧桶数组原封不动拷进新数组前半段？**

因为桶号依赖容量取模 hash % capacity。容量从 8 翻倍成 16 之后，原来落进 2 号桶的键 10 和键 18，按新容量取模分别变成 10 % 16 = 10 和 18 % 16 = 2，必须重新计算新桶号把它们分散安置。如果不重新散列，后续按新容量 % 16 去查找键 10 时就会扑空。

**Q: 为什么 Java HashMap 喜欢把桶数组容量设为 2 的整数次幂，而有些教材推荐选质数？**

质数容量对粗糙哈希函数的低位规律容忍度更高，取模分布更均匀，但整数取模指令 % 偏慢；2 的幂容量可以把取模替换成超快的位与运算 hash & (cap - 1)，为了避免只看低位引发碰撞，Java HashMap 额外把高 16 位异或混入低 16 位（扰动函数），兼顾速度与分布均匀度。

**Q: 为什么要求作为哈希表 Key 的对象必须是不可变的，或者相等对象的 hashCode 必须相同？**

哈希查找先靠 hashCode 定位桶，再靠 equals 确认真身。如果两个逻辑相等的对象算出了不同的 hashCode，它们会被放进不同桶里导致查找失败或重复存入；如果把可变对象存入后再修改其字段导致 hashCode 变化，后续查找会算到新桶里，原对象永远找不到也删不掉。

**Q: Redis 哈希表存了几千万个 Key，扩容 Rehash 不会把单线程主进程卡死吗？**

Redis 采用了「渐进式 Rehash」机制。触发扩容时它同时维护旧表 ht[0] 和新表 ht[1]，并不一次性把几千万个键全搬完，而是在后续每次执行 get、set、del 命令时顺手把旧表里的 1 个桶迁移到新表，同时查询会先查旧表再查新表，把 O(n) 的迁移成本丝滑摊薄到成千上万次日常请求中。

**Q: 面试刷题时，看到哪些题目特征应该第一时间想到用哈希查找优化？**

只要题目出现「判断元素是否出现过」「统计字符或数字频次」「在无序数组里找满足两数和/差等于目标值的配对」「去重」「快速按 ID 映射节点（如 LRU 缓存、随机链表深拷贝）」或「前缀和差值等于 K」，第一时间考虑哈希查找往往能直接把 O(n²) 暴力降维到 O(n)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

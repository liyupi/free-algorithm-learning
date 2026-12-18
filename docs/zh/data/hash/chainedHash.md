# 哈希表（链地址法） (Hash Table (Separate Chaining))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

链地址法哈希表（Separate Chaining Hash Table）把一个定长桶数组和链表结合起来，先通过哈希函数把任意键瞬间换算成桶下标，再把撞进同一个桶的键值对用链表串起来存放。它的核心优势是查找、插入和删除平均都能在 $O(1)$ 内完成，短板则是键没有固定顺序，冲突严重时会退化。

日常后端开发里用得最勤的 Java `HashMap`、Go 的 `map` 以及内存型键值存储，底层核心思想都离不开桶数组加链地址法。

刚开始学哈希表的同学，最先要牢牢记住「哈希函数定位桶，链表化解冲突，负载因子触发扩容」这三件事。看透了这三步配合，你不仅能立刻明白为什么哈希表查得飞快，还能一眼看懂面试官最爱追问的 Java `HashMap` 红黑树化与 2 倍扩容设计。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(1)` | `O(n)` | `O(1)` |

![哈希表（链地址法） Whiteboard Diagram](../../../../assets/whiteboard/chainedHash-zh.jpg)

## 从快递驿站的货架号看懂哈希表

鱼皮去楼下快递驿站拿包裹，货架上密密麻麻摆着两千多件快递。如果老板把包裹随便堆在地上，每次取件都得翻遍整间屋子，那就是 $O(n)$ 线性查找，排队的人早就炸锅了。

聪明的驿站老板定了一条规矩，直接拿收件人手机号末尾两位数字当货架编号。鱼皮报出手机号尾号 `03`，老板连抬头看别的货架都不用，一步跨到 `3` 号架子前顺手把包裹抽出来。

哈希表（Hash Table）干的就是完全一样的活儿。普通 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 虽然支持按数字下标 $O(1)$ 一步直达，但真实业务里我们手里拿的往往是用户名 `"yupi"`、商品编号 `"sku_9981"` 这样的字符串键，没法直接当下标用。

于是哈希表请来了一位「翻译官」，也就是**哈希函数（Hash Function）**。它把任意长度的键先算成一个整数哈希值，再对桶数组的长度取模，算出一个合法的桶下标 `index = hash(key) % capacity`。

算出来的下标落在几号，这个键值对就住进几号桶里。查找的时候根本不用逐个比对，再把键喂给同一个哈希函数算一遍，直接奔着对应桶去拿，平均耗时自然就是 $O(1)$。

## 两个包裹撞进同一个货架怎么办

顺着驿站的故事往下想，你很快就会发现一个绕不开的问题。手机号尾号只有 `00` 到 `99` 这 100 个货架，可小区里住了上千户人家，肯定会有好几个人的尾号都是 `03`。

在哈希表里，两个完全不同的键算出了相同的桶下标，这种现象就叫**哈希冲突（Hash Collision）**。只要键的可能数量远大于桶的数量，根据鸽巢原理，冲突就绝对不可能完全消除。

链地址法（也叫拉链法）给出的化解方案非常直白。既然 `3` 号货架不只放一件快递，那就在 `3` 号桶里挂一条 [单向链表](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把所有落进 `3` 号桶的键值对像串糖葫芦一样依次接在后面。

查找 `"peach"` 时，程序先用哈希函数算出桶下标 `3`，顺着 `3` 号桶里的链表挨个核对键名，对上了就立刻返回对应的值，走到 `null` 还没对上就说明表里压根没存这个键。

可要是有人故意构造几千个哈希值一模一样的恶意键，全都砸进同一个 `3` 号桶里，这条链表就会被拉得极长，查找耗时直接从 $O(1)$ 退化成 $O(n)$，这就是大厂安全面试里常聊的「哈希碰撞拒绝服务攻击」。

Java 8 里的 `HashMap` 为此加了一道非常漂亮的保险杠。当单个桶里的链表长度达到 `8`，并且整个桶数组容量已经不小于 `64` 时，它会自动把这条长链表改造成一棵 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，硬生生把最坏情况的查找复杂度锁死在 $O(\log n)$。等到删除元素让树节点降到 `6` 以下时，又会自动退回轻量链表节省内存。

![Java HashMap 链表长度超阈值自动转红黑树](../../../../assets/whiteboard/chainedHash-collision-zh.jpg)

之所以规定容量满 `64` 才树化，是因为桶数组还很小时，直接做一次扩容把元素打散往往比建树更划算。

## 负载因子与 2 倍扩容为什么是均摊 O(1)

既然冲突会让链表变长，那桶数组什么时候该「换大房子」呢？工程上全靠一个核心指标来拍板，也就是**负载因子（Load Factor）**。

$$\alpha = \frac{\text{已存元素总数 } n}{\text{桶数组容量 } m}$$

负载因子衡量的是整张哈希表有多拥挤。如果 100 个桶里塞进了 1000 个元素，负载因子高达 `10`，平均每个桶都拖着 10 节车厢，查询速度早就慢成蜗牛了。

因此像 Java `HashMap` 会把默认负载因子上限设为 `0.75`。一旦元素数量超过 `capacity * 0.75`，哈希表就会申请一块 **2 倍大**的新桶数组，把旧表里所有节点拿出来重新计算新下标（这个过程叫 **Rehash**），安顿进新桶里。

![负载因子超过阈值触发 2 倍扩容与重新取模打散冲突](../../../../assets/whiteboard/chainedHash-rehash-zh.jpg)

你看图里原本挤在 `[1]` 号桶的 `k=5` 和 `k=9`，经过容量从 `4` 扩到 `8` 并重新取模后，立刻被拆散到 `[5]` 和 `[1]` 两个独立的桶里，链长瞬间降回 `1`。

扩容时虽然要把全部 $n$ 个元素重新搬一遍，单次开销是 $O(n)$，但跟动态数组翻倍扩容算总账的逻辑完全一致，每次翻倍都提前买下了后面大量免搬家的 $O(1)$ 插入额度。把这笔搬家费平摊到每一次写入头上，链地址法哈希表的插入依然稳稳保持**均摊 $O(1)$**。

我们可以把链地址法哈希表各项操作的真实复杂度汇总出来，帮你把平均和最坏情况一眼记牢。

| 常见操作 | 平均情况 | 最坏情况（未树化 / 树化后） | 底层关键动作 |
| --- | --- | --- | --- |
| 按键查找 `get(key)` | $O(1)$ | $O(n)$ / $O(\log n)$ | 哈希定位桶后遍历桶内链或红黑树 |
| 插入更新 `put(key, val)` | 均摊 $O(1)$ | $O(n)$ / $O(\log n)$ | 查重更新或挂新节点，超负载因子触发 Rehash |
| 按键删除 `delete(key)` | $O(1)$ | $O(n)$ / $O(\log n)$ | 找到目标节点后摘链修改指针 |
| 空间占用 | $O(n + m)$ | $O(n + m)$ | 桶数组加所有节点及其 `next` 指针 |

**只要哈希函数散列均匀且及时按负载因子扩容，单个桶里的平均链表长度永远被压在常数级别，读写删就能一直享受 $O(1)$ 的爽感。**

## 真实项目里链地址法都在干什么

哈希表在互联网工程里的出场率几乎和数组并列第一，很多你每天都在用的中间件和框架背后全靠它在扛流量。

日常写后端接口时，Java 的 `HashMap` 和并发版的 `ConcurrentHashMap` 几乎无处不在。比如我们在 [面试鸭](https://www.mianshiya.com) 做题库权限校验、接口结果内存聚合或者把用户 ID 批量映射成头像昵称时，把数据库查出来的几百条用户信息先塞进一个 `HashMap`，后续拼装列表从嵌套循环 $O(n^2)$ 瞬间变成 $O(n)$，接口响应从几百毫秒掉到几毫秒。

往数据库底层走，MySQL 和 PostgreSQL 在执行两张大表的等值关联查询时，如果连接字段没建合适的索引，优化器经常会启用 **Hash Join（哈希连接）**。它会先把较小那张表的连接键塞进内存里的链地址法哈希表，再顺着扫描大表逐行去哈希表里 $O(1)$ 撞键匹配，比嵌套循环扫描快出几个数量级。

再看分布式缓存之王 Redis，它的整个全局键空间（Keyspace）以及 `Hash` 类型的底层实现 `dict`，用的就是经典的链地址法哈希表。Redis 为了避免上百万个键一次性 Rehash 卡住单线程主循环，还专门设计了极其巧妙的**渐进式 Rehash**，同时保留旧表和新表，每次有读写请求进来就顺手搬迁 1 个桶，把卡顿拆解得无影无踪。

到了前端与脚本语言生态，V8 引擎管理对象属性字典模式、C++ 的 `std::unordered_map` 以及 Go 语言通过「每桶打包 8 个键值再拉溢出桶链」优化缓存局部性的 `map`，全都是链地址法思想的工业级演进。

## 链地址法和开放寻址法还有搜索树怎么选

学到哈希表时，新手最容易在两对概念之间犯迷糊，一对是「链地址法 vs 开放寻址法」，另一对是「哈希表 vs 平衡二叉搜索树」。

先看链地址法和 [开放寻址法](https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的区别。链地址法允许负载因子适当超过 `0.75` 甚至大于 `1`，删除节点时直接摘链非常省心，不怕留下残留垃圾槽位；缺点是每个节点要额外存 `next` 指针，节点散落在堆内存里，CPU 缓存命中率不如连续数组。而开放寻址法把所有元素死死塞进同一块数组里，缓存极快，却非常怕高负载和频繁删除。想看完整对比，可以直接翻一遍 [链地址法 vs 开放寻址法](https://algo.codefather.cn/compare/chained-hash-vs-open-addressing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

再看哈希表和 [二叉搜索树](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的分工。哈希表强在精确等值查找平均 $O(1)$，但里面的键被哈希函数彻底打乱了，既不能按从小到大顺序遍历，也做不了「查出分数在 80 到 90 之间的所有同学」这种范围查询。如果你的业务要排序、要找前驱后继或者做区间检索，就该果断换上红黑树或 B+ 树，具体选型规律可以参考 [哈希表 vs 二叉搜索树](https://algo.codefather.cn/compare/hash-table-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现基础版与自动扩容链地址法哈希表

只背 `HashMap` 八股文很容易忘，自己动手把桶数组、哈希函数、冲突链表和自动扩容串起来跑一遍，底层细节马上就刻进脑子里了。我们照例先写一个固定桶数的极简基础版，再把它升级成带负载因子自动 2 倍扩容的进阶版。

### 1、先写一个固定桶数的链地址法哈希表

在这个基础版本里，我们用数组 `buckets` 充当桶，每个桶头指向一条由 `EntryNode` 组成的单向链表。写 `put` 方法时有个细节必须留心，遍历目标桶链表时如果发现相同的 `key` 已经存在，应该原地覆盖旧 `value` 并直接返回，千万不要傻傻地再插一个重复键节点进去。

下面这份多语言代码支持 6 种主流语言自由切换，在 JavaScript 标签页点击「运行代码」就能看到冲突链的实际效果和自测结果。

#### 💻 基础定长链地址法哈希表（SimpleChainedHashMap）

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


基础版把增删改查和拉链逻辑讲透了，但它只有固定 `4` 个桶，往里塞 100 条数据时每条链都会拖成 25 节长龙，查询效率会明显下滑。

### 2、再升级成按负载因子自动扩容的哈希表

要想在数据暴涨时依然保住 $O(1)$ 查询，我们只需要给哈希表加上 `loadFactor` 上限检查和 `_rehash` 方法。每次 `put` 插入新键后，只要 `size / capacity > 0.75`，就立刻开辟 2 倍大小的新桶数组，把旧桶里所有节点摘下来按新容量重新取模安家。

#### 💻 自动 2 倍扩容链地址法哈希表（ResizableHashMap）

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


运行上面这段进阶代码，你可以亲眼看到插入第 4 个键时触发 `容量 4 -> 8` 扩容日志，旧数据被自动打散，原有查询和删除全部精准命中。

## 工程里的常见变种与下一步路线

吃透基础链地址法之后，你会在源码和系统设计里频繁见到它的几款进化形态。

第一种是**链表加红黑树混合桶**，代表就是 Java 8+ 的 `HashMap`，平时挂轻量链表省内存，遭遇极端冲突时自动转 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 兜底 $O(\log n)$。

第二种是**带插入顺序的哈希链表**，也就是 Java 的 `LinkedHashMap` 和 Python 3.7+ 字典保留插入顺序的思路，把所有节点额外用一根双向链表穿起来，这也是后面手撕 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的直接灵感来源。

第三种是**渐进式 Rehash 双表结构**，像 Redis `dict` 那样维护 `ht[0]` 和 `ht[1]` 两张表，分摊扩容停顿，专门用来应对高并发低延迟的严苛毛刺要求。

趁着手感正热，推荐你顺着这条路线继续往下学。

下一步马上对比学习 [开放寻址法哈希表](https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看 Python `dict` 为什么宁愿不要链表也要把数据挤在同一块连续数组里。

接着直接去刷三道最经典的哈希表高频面试题巩固思维，先做 [两数之和](https://algo.codefather.cn/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟「空间换时间」，再刷 [字母异位词分组](https://algo.codefather.cn/problems/49-group-anagrams?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会「自定义哈希键」，紧接着攻克 [最长连续序列](https://algo.codefather.cn/problems/128-longest-consecutive-sequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体验用 `HashSet` 做到严格 $O(n)$ 的丝滑解法。

## 配套 LeetCode 真题

- [#1 两数之和](https://leetcode.cn/problems/two-sum/) (Easy)
- [#49 字母异位词分组](https://leetcode.cn/problems/group-anagrams/) (Medium)
- [#128 最长连续序列](https://leetcode.cn/problems/longest-consecutive-sequence/) (Medium)
- [#706 设计哈希映射](https://leetcode.cn/problems/design-hashmap/) (Easy)
- [#560 和为 K 的子数组](https://leetcode.cn/problems/subarray-sum-equals-k/) (Medium)

## 常见问题 (FAQ)

**Q: Java HashMap 的容量为什么总是 2 的幂（16、32、64……）？**

当容量 m 是 2 的幂时，取模运算 hash % m 可以直接等价替换成位与运算 hash & (m - 1)，CPU 执行位运算比除法取模快得多；同时 2 倍扩容时每个旧节点要么留在原下标，要么正好挪到「原下标 + 旧容量」，省去了重新取模计算。

**Q: 哈希冲突真的能靠设计一个超级复杂的哈希函数彻底消除吗？**

不可能。输入键的可能组合近乎无穷（比如任意字符串），而桶数组长度有限，根据鸽巢原理必然存在不同键映射到同一个桶。好的哈希函数追求的是「分布均匀、计算飞快」，冲突化解仍需链地址法或开放寻址法兜底。

**Q: Redis 里的哈希表数据量上千万时扩容，为什么不会把线上服务卡死？**

Redis 采用「渐进式 Rehash」机制，扩容时同时持有旧表 ht[0] 和新表 ht[1]，并不一口气把全部千万级数据搬完，而是每次处理读写命令顺手搬迁 1 个桶，期间查询同时查两张表、新增只写新表，把大停顿彻底平滑拆分。

**Q: 链地址法哈希表在什么情况下会比平衡二叉搜索树（TreeMap / std::map）更差？**

需要按大小顺序遍历全部键、做区间范围查询（如找出价格 100 到 200 的商品）、查找前驱后继或极值，以及硬实时系统里不能接受偶尔一次 Rehash 延迟抖动时，平衡搜索树表现得更稳更合适。

**Q: Java 8 的 HashMap 为什么把旧版的链表「头插法」改成了「尾插法」？**

Java 7 在多线程并发扩容时，头插法会颠倒链表顺序，极易把链表指针拧成死循环环路，导致后续查询直接把 CPU 打满到 100%。Java 8 改成尾插法保持节点原有顺序避免成环（但并发场景依然应该使用 ConcurrentHashMap）。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

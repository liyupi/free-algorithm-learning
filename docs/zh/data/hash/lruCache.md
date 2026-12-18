# LRU 缓存 (LRU Cache)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

LRU 缓存（Least Recently Used，最近最少使用）是一种按访问新鲜度管理有限内存的经典淘汰策略。每当缓存容量满额需要腾位置时，它会优先踢掉最久没被读取或修改过的冷数据，并靠「哈希表 + 双向链表」的黄金搭档把读写淘汰全部压到严格 $O(1)$。

Redis 的 `allkeys-lru` 内存淘汰、MySQL InnoDB 的缓冲池页管理、操作系统虚拟内存置换，以及各大厂手撕面试题头号常客 LeetCode 146，核心全都是 LRU。

刚学 LRU 的同学，第一时间盯死「哈希表负责 $O(1)$ 一步定位节点，双向链表负责 $O(1)$ 挪到表头和淘汰表尾」这句口诀。弄明白为什么单向链表不行、为什么必须放一对虚拟哨兵节点，手撕这道高频题就会变成肌肉记忆。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(1)` | `O(cap)` | `O(1)` |

![LRU 缓存 Whiteboard Diagram](../../../../assets/whiteboard/lruCache-zh.jpg)

## 书桌上最多只摆两本常用书

鱼皮工位上的书桌空间有限，手边最多只放得下 2 本正在翻的技术书。每读完其中一本，鱼皮都会顺手把它摆到最上面，代表这本书刚刚才用过，一会儿多半还得再翻。

过了一会儿新拿来第 3 本书，桌面彻底放不下了。鱼皮就会毫不犹豫把压在最底下、最久没碰过的那本收进书柜腾位置。

这套「保留最近刚用过的热数据，淘汰最久没碰过的冷数据」的规矩，就是计算机世界里使用率极高的 **LRU 缓存**（Least Recently Used）。它背后的直觉叫做**时间局部性原理**，也就是刚刚被用户访问过的数据，在接下来很短的时间里大概率还会再次被访问。

## 为什么必须是哈希表搭档双向链表

不管在真实系统还是大厂面试手撕 LeetCode 146 里，LRU 缓存都有一条死规矩，读取 `get(key)` 和写入 `put(key, value)` 都必须在严格 **$O(1)$** 时间内完成。单靠某一种基础数据结构根本完不成任务。

先试只用 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或链表。虽然把最新访问的节点放到头部就能维护顺序，可每次查找某个 `key` 在不在缓存里，都得从头扫到尾耗时 $O(n)$，高并发下立刻超时。

再试只用 [哈希表](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。查找倒是变成 $O(1)$ 了，可哈希表把键完全打散存放在各个桶里，压根没有先后顺序，容量满的时候你根本分不清谁才是最久没用过的倒霉蛋。

于是自然想到把「哈希表」和「链表」拼在一起，让哈希表存 `key -> 链表节点引用`。那用哈希表搭配 [单向链表](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 行不行呢？

还是不行！

假设 `get("A")` 通过哈希表 $O(1)$ 瞬间跳到了链表正中间的节点 `A`，现在你需要把 `A` 从原地摘下来挪到表头。想要把 `A` 摘掉，必须修改 `A` 前面那个前驱节点的 `next` 指针。单向链表手里只有往后指的 `next`，压根不知道谁在 `A` 前面，还得傻傻地从表头再走一遍 $O(n)$ 去找前驱。

换成 [双向链表](https://algo.codefather.cn/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 问题迎刃而解。每个节点同时攥着 `prev` 和 `next` 两根指针，只要哈希表把节点 `A` 的引用交到你手上，原地摘除它只需要两行指针改写，挪到表头和淘汰表尾统统一步到位。

| 核心操作 | 底层联动动作 | 时间复杂度 |
| --- | --- | --- |
| `get(key)` | 哈希表查节点；命中则原地摘链并插到表头 | $O(1)$ |
| `put(key, val)` 命中旧键 | 哈希表定位节点，更新值并移到表头 | $O(1)$ |
| `put(key, val)` 新增未满 | 新建节点插到表头，同时写入哈希表 | $O(1)$ |
| `put(key, val)` 满容淘汰 | 删掉表尾旧节点，用其 `key` 删哈希表项，再插新节点 | $O(1)$ |
| 空间复杂度 | 哈希表加双向链表各存最多 `capacity` 项 | $O(\text{cap})$ |

**哈希表负责 $O(1)$ 瞬间定位节点，双向链表负责 $O(1)$ 摘除、移头和删尾，两者各司其职缺一不可。**

## 手算容量为 2 的缓存完整演变

为了把每个指针流转看透，我们拿容量为 `2` 的空 LRU 缓存一步步手算，约定链表左边靠近 `head` 是刚刚用过的热数据，右边靠近 `tail` 是即将被淘汰的冷数据。

![容量为 2 的 LRU 缓存四步命中晋升与表尾淘汰演变](../../../../assets/whiteboard/lruCache-trace-zh.jpg)

| 操作步骤 | 缓存内部发生的动作 | 双向链表（热 → 冷） | 哈希表内容 |
| --- | --- | --- | --- |
| `put("A", 1)` | 新增节点 `A` 放表头 | `[A:1]` | `{A}` |
| `put("B", 2)` | 新增节点 `B` 放表头 | `[B:2, A:1]` | `{A, B}` |
| `get("A")` | 命中 `A` 返回 `1`，立刻把 `A` 提到表头 | `[A:1, B:2]` | `{A, B}` |
| `put("C", 3)` | 容量已满！踢掉表尾 `B` 并删表项，表头插 `C` | `[C:3, A:1]` | `{A, C}` |
| `get("B")` | 哈希表查无此键，返回 `-1` | `[C:3, A:1]` | `{A, C}` |

注意第 4 步藏着一个面试官专抓的致命细节。淘汰表尾节点 `B` 时，我们手里拿到的是链表末尾节点 `tail.prev`，接下来必须同步把 `B` 从哈希表里删掉。如果链表节点里只存了 `val` 而漏存了 `key`，此时你压根不知道该去哈希表里删哪个键！所以每个 `DNode` 节点**必须同时保存 `key` 和 `val`**。

## 用两个虚拟哨兵节点把边界代码清零

手写双向链表最容易翻车的地方就是满屏的空指针判断，删头节点要判空、删尾节点要判空、链表只剩 1 个节点要判空、空链表插入还得单独写分支。

![虚拟头尾哨兵节点让双向链表原地摘除与插头零判空](../../../../assets/whiteboard/lruCache-sentinel-rewire-zh.jpg)

老手写 LRU 永远会提前在链表最左和最右各放一个不存业务数据的虚拟哨兵节点 `head` 和 `tail`，初始化时让 `head.next = tail` 且 `tail.prev = head`。

有了这两尊门神坐镇，所有真实业务节点永远夹在 `head` 和 `tail` 之间，绝不可能出现 `node.prev === null` 或 `node.next === null`。不管是摘除任意节点（两行指针）还是把节点插到表头（四行指针），代码完全统一，一行判空都不用写，面试白板几乎零出错率。

## 真实工程里的 LRU 进化形态

面试里写的是严格精准版 LRU，到了千万级并发的生产系统里，工程师还会根据硬件和业务脾气给它做深度改造。

在 **Redis** 里，当内存达到 `maxmemory` 上限并开启 `allkeys-lru` 淘汰策略时，Redis 并没有真的为上亿个键维护一条巨型双向链表（那会白吃大量指针内存并拖慢全表操作）。它采用的是**近似 LRU（Approximated LRU）**，每个 Redis 对象头里顺手存一个 24 比特的最近访问时间戳，淘汰时随机抽样 `5` 到 `10` 个键（可通过 `maxmemory-samples` 调节），直接踢掉样本里时间戳最老的那一个，几乎零额外内存就换来了极其接近真实 LRU 的命中率。

在 **MySQL InnoDB** 存储引擎里，缓冲池（Buffer Pool）把 16 KB 数据页放进改进版 LRU 链表。普通 LRU 最怕「后台凌晨跑一次全表扫描备份，把平时热乎乎的业务热点页全部挤出内存」，这就是大名鼎鼎的**缓存污染（Cache Pollution）**。InnoDB 为此把链表切成了前 5/8 的热区（Young）和后 3/8 的冷区（Old），新读进来的数据页先放进冷区头部，只有熬过 `1` 秒后再次被访问，才有资格晋升到热区，彻底挡住了偶发全表扫描的冲击。

在前端与网关层，像 Vue 的 `<keep-alive max="10">` 组件实例缓存、CDN 边缘节点小文件缓存，以及我们在 [面试鸭](https://www.mianshiya.com) 服务里针对热点题目详情页做的本地进程级二级缓存，背后也全都是 LRU 及其改进变种。

## LRU 缓存和 LFU 缓存该怎么取舍

学完 LRU 后，最常被拿来一起对比的就是 [LFU 缓存](https://algo.codefather.cn/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

LRU 只看「最后一次访问离现在有多近」，实现轻巧、对热点快速切换极其敏锐（比如突然冒出一条热搜新闻，刚进来立刻升到表头），短板是怕偶发批量冷数据扫描把老热点全冲垮。

而 LFU 盯的是「累计访问次数谁更多」，天生免疫一次性冷扫描，短板则是实现复杂得多，且过去爆火、现在已经过气的历史热键因为累计次数太高，很难被及时淘汰。更细致的业务选型对照，可以随时阅读 [LRU 缓存 vs LFU 缓存深度对比](https://algo.codefather.cn/compare/lru-vs-lfu?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手手撕面试标准版 O(1) LRU 缓存

把哨兵节点、`_remove`、`_addFirst` 和 `_evictTail` 拆成干净的辅助方法后，整套 LRU 代码非常短小优雅。你可以点击下面 JavaScript 标签页里的「运行代码」亲自验证全流程，或者顺手对比 Python、Java、C++ 和 Go 的标准写法（在 Python 里还可以额外记住 `OrderedDict.move_to_end` 和 Java 的 `LinkedHashMap` 工程捷径，但面试手撕依然推荐写出完整的双向链表版）。

#### 💻 哈希表 + 双哨兵双向链表实现严格 O(1) LRU 缓存

<details open>
<summary><b>Python</b></summary>

```python
class DNode:
    __slots__ = ("key", "val", "prev", "next")

    def __init__(self, key=0, val=0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None


class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache: dict[int, DNode] = {}
        self.head = DNode()
        self.tail = DNode()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node: DNode) -> None:
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_first(self, node: DNode) -> None:
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        node = self.cache.get(key)
        if not node:
            return -1
        self._remove(node)
        self._add_first(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if self.capacity <= 0:
            return
        if key in self.cache:
            node = self.cache[key]
            node.val = value
            self._remove(node)
            self._add_first(node)
            return
        if len(self.cache) == self.capacity:
            oldest = self.tail.prev
            self._remove(oldest)
            del self.cache[oldest.key]
        fresh = DNode(key, value)
        self._add_first(fresh)
        self.cache[key] = fresh
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class DNode {
  constructor(key = 0, val = 0) {
    this.key = key;
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
    // 虚拟哨兵头尾节点，彻底省去所有空指针分支
    this.head = new DNode();
    this.tail = new DNode();
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  _remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  _addFirst(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }

  _moveToHead(node) {
    this._remove(node);
    this._addFirst(node);
  }

  get(key) {
    const node = this.map.get(key);
    if (!node) return -1;
    this._moveToHead(node);
    return node.val;
  }

  put(key, value) {
    if (this.capacity <= 0) return;
    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.val = value;
      this._moveToHead(node);
      return;
    }
    if (this.map.size === this.capacity) {
      const oldest = this.tail.prev;
      this._remove(oldest);
      this.map.delete(oldest.key);
    }
    const fresh = new DNode(key, value);
    this._addFirst(fresh);
    this.map.set(key, fresh);
  }
}

// 运行 LeetCode 146 经典样例自测
const lru = new LRUCache(2);
lru.put("A", 1);
lru.put("B", 2);
const r1 = lru.get("A"); // 1，A 晋升表头
lru.put("C", 3);         // 淘汰 B
const r2 = lru.get("B"); // -1
lru.put("D", 4);         // 淘汰 A
const r3 = lru.get("A"); // -1
const r4 = lru.get("C"); // 3
const r5 = lru.get("D"); // 4
console.log("查询结果:", [r1, r2, r3, r4, r5]);
console.log(r1 === 1 && r2 === -1 && r3 === -1 && r4 === 3 && r5 === 4
  ? "✅ LRU 缓存 O(1) 读写与淘汰测试全部通过"
  : "❌ 检查链表指针操作");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class DNode<K, V> {
  prev: DNode<K, V> | null = null;
  next: DNode<K, V> | null = null;
  constructor(public key?: K, public val?: V) {}
}

class LRUCache<K, V> {
  private map = new Map<K, DNode<K, V>>();
  private head = new DNode<K, V>();
  private tail = new DNode<K, V>();

  constructor(private readonly capacity: number) {
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private remove(node: DNode<K, V>): void {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
  }

  private addFirst(node: DNode<K, V>): void {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next!.prev = node;
    this.head.next = node;
  }

  get(key: K): V | undefined {
    const node = this.map.get(key);
    if (!node) return undefined;
    this.remove(node);
    this.addFirst(node);
    return node.val;
  }

  put(key: K, value: V): void {
    if (this.capacity <= 0) return;
    const existing = this.map.get(key);
    if (existing) {
      existing.val = value;
      this.remove(existing);
      this.addFirst(existing);
      return;
    }
    if (this.map.size === this.capacity) {
      const oldest = this.tail.prev!;
      this.remove(oldest);
      this.map.delete(oldest.key!);
    }
    const fresh = new DNode(key, value);
    this.addFirst(fresh);
    this.map.set(key, fresh);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.HashMap;
import java.util.Map;

public class LRUCache {
    private static class Node {
        int key, val;
        Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }

    private final int capacity;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node head = new Node(0, 0);
    private final Node tail = new Node(0, 0);

    public LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void addFirst(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }

    public int get(int key) {
        Node node = map.get(key);
        if (node == null) return -1;
        remove(node);
        addFirst(node);
        return node.val;
    }

    public void put(int key, int value) {
        if (capacity <= 0) return;
        Node node = map.get(key);
        if (node != null) {
            node.val = value;
            remove(node);
            addFirst(node);
            return;
        }
        if (map.size() == capacity) {
            Node oldest = tail.prev;
            remove(oldest);
            map.remove(oldest.key);
        }
        Node fresh = new Node(key, value);
        addFirst(fresh);
        map.put(key, fresh);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <list>
#include <unordered_map>
#include <utility>

class LRUCache {
    int capacity;
    std::list<std::pair<int, int>> dll;
    std::unordered_map<int, std::list<std::pair<int, int>>::iterator> pos;

public:
    explicit LRUCache(int cap) : capacity(cap) {}

    int get(int key) {
        auto it = pos.find(key);
        if (it == pos.end()) return -1;
        dll.splice(dll.begin(), dll, it->second);
        return it->second->second;
    }

    void put(int key, int value) {
        if (capacity <= 0) return;
        auto it = pos.find(key);
        if (it != pos.end()) {
            it->second->second = value;
            dll.splice(dll.begin(), dll, it->second);
            return;
        }
        if (static_cast<int>(dll.size()) == capacity) {
            pos.erase(dll.back().first);
            dll.pop_back();
        }
        dll.emplace_front(key, value);
        pos[key] = dll.begin();
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type dNode struct {
	key, val   int
	prev, next *dNode
}

type LRUCache struct {
	cap        int
	m          map[int]*dNode
	head, tail *dNode
}

func NewLRUCache(capacity int) *LRUCache {
	h, t := &dNode{}, &dNode{}
	h.next, t.prev = t, h
	return &LRUCache{cap: capacity, m: make(map[int]*dNode, capacity), head: h, tail: t}
}

func (c *LRUCache) remove(n *dNode) {
	n.prev.next = n.next
	n.next.prev = n.prev
}

func (c *LRUCache) addFirst(n *dNode) {
	n.next = c.head.next
	n.prev = c.head
	c.head.next.prev = n
	c.head.next = n
}

func (c *LRUCache) Get(key int) int {
	n, ok := c.m[key]
	if !ok {
		return -1
	}
	c.remove(n)
	c.addFirst(n)
	return n.val
}

func (c *LRUCache) Put(key, value int) {
	if c.cap <= 0 {
		return
	}
	if n, ok := c.m[key]; ok {
		n.val = value
		c.remove(n)
		c.addFirst(n)
		return
	}
	if len(c.m) == c.cap {
		oldest := c.tail.prev
		c.remove(oldest)
		delete(c.m, oldest.key)
	}
	fresh := &dNode{key: key, val: value}
	c.addFirst(fresh)
	c.m[key] = fresh
}
```

</details>


## 进阶变种与下一步学习路线

为了同时治好 LRU 怕冷扫描和 LFU 怕历史热点滞留这两个毛病，现代工业界演化出了两款顶流缓存算法。

第一款是 **LRU-K**（比如 MySQL 里的冷热分代思想就是 LRU-2 的工程化），要求一个键在历史记录里至少被访问满 $K$ 次才放进核心热缓存队列，轻松挡掉一次性冷读。

第二款是 **W-TinyLFU**，Java 生态性能之王 **Caffeine** 缓存的默认底座，用一个极小的 LRU 窗口接住突发新热键，再用压缩的 Count-Min Sketch 频次草图决定谁有资格进入主缓存并按时间自动减半衰减，把命中率推到了工业界天花板。

现在立刻沿着这条路径继续通关。

第一步趁热去攻克 [LFU 缓存](https://algo.codefather.cn/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看怎么用双哈希表加频次链表把按频次淘汰也做到严格 $O(1)$。

第二步打开站内真题 [LRU 缓存（LeetCode 146）](https://algo.codefather.cn/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，合上教程自己从头默写一遍，只要 10 分钟内一次写通不报错，这道大厂高频压轴题你就彻底拿捏了。

## 配套 LeetCode 真题

- [#146 LRU 缓存](https://leetcode.cn/problems/lru-cache/) (Medium)
- [#460 LFU 缓存](https://leetcode.cn/problems/lfu-cache/) (Hard)
- [#432 全 O(1) 的数据结构](https://leetcode.cn/problems/all-oone-data-structure/) (Hard)
- [#380 O(1) 时间插入、删除和获取随机元素](https://leetcode.cn/problems/insert-delete-getrandom-o1/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么大厂面试最爱考手撕 LRU 缓存（LeetCode 146）？**

它不考偏门数学技巧，却一次性精准检验了工程基本功的四个维度：复合数据结构选型直觉（HashMap + 双向链表）、指针操作与哨兵边界严谨度、代码模块化封装能力，以及向 Redis / InnoDB 真实缓存架构延伸的系统认知。

**Q: 在多线程高并发场景下，怎么把普通 LRU 改造成线程安全的高性能缓存？**

给整条链表加一把全局互斥锁在读多写多时极易成为瓶颈，因为连只读 get 都要改链表指针！工程上通常采用两招：一是按 key 哈希分片成 16 或 64 个独立小 LRU 分段加锁（类似 Guava Cache / Groupcache）；二是像 Caffeine 那样把读访问先放进无锁环形缓冲区，异步批量重放更新淘汰队列。

**Q: Java 的 LinkedHashMap 和 Python 的 OrderedDict 能直接当 LRU 用吗？**

可以！Java 里创建 new LinkedHashMap<>(cap, 0.75f, true)（第三个参数 accessOrder 设为 true）并重写 removeEldestEntry 方法不到 10 行就能用；Python 里用 OrderedDict 的 move_to_end 和 popitem(last=False) 同样极简。不过面试手撕时一定要主动问清楚面试官，是否要求手写底层双向链表。

**Q: Redis 的近似 LRU 为什么不维护完整的双向链表？**

Redis 极度看重内存效率和吞吐，给数千万个键各自额外维护 prev/next 两个 8 字节指针会白白多吃数百 MB 内存。通过复用对象头里的 24 位时间戳加随机抽样 5 到 10 个键淘汰最老项，Redis 3.0+ 加上淘汰候选池后，实测曲线已经和严格 LRU 几乎重合。

**Q: 如果 LRU 缓存还要支持每个键独立的过期时间（TTL），该怎么设计？**

在 DNode 里增加 expireAt 时间戳字段，采用「惰性删除 + 定期抽样清理」组合：每次 get 命中时先检查是否超时，超时则立即摘链并从哈希表删除返回 -1；同时后台定时抽查或借助时间轮/小根堆清理长期不访问的过期键，防止僵尸数据白占容量。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

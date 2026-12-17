# LRU 缓存 (LRU Cache)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

LRU 缓存（LRU Cache），大厂面试高频手撕设计题，靠哈希表 O(1) 定位加双向链表 O(1) 挪头删尾，实现最近最少使用淘汰。它的典型操作复杂度为访问 O(1)、查找 O(1)、插入 O(1)、删除 O(1)，空间复杂度为 O(cap)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(1)` | `O(cap)` | `O(1)` |

![LRU 缓存 Whiteboard Diagram](../../../../assets/whiteboard/lruCache-zh.jpg)

## 书桌上放不下第三本书

鱼皮的书桌空间不大，最多只摆得下 2 本手头常翻的技术书。每次看完一本书，他都会顺手放到最上面，代表这本书刚刚才用过。

等到第 3 本新书拿过来放不下时，鱼皮就会把压在最底下、最久没碰过的那本收进书柜。这套「淘汰最久没用过的数据」的规矩，就是大名鼎鼎的 **LRU 缓存**（Least Recently Used）。

## 为什么靠两样东西搭档

面试手撕 LeetCode 146 时，核心要求是读取 `get` 和写入 `put` 都必须严格做到 $O(1)$。光靠一种数据结构根本扛不住。

如果只用数组或链表，找一个 `key` 得从头扫到尾，$O(n)$ 直接超时。如果只用哈希表，查询倒是 $O(1)$ 了，可哈希表本身没顺序，你根本分不清谁最久没被碰过。

那用哈希表搭配单向链表行不行？还是不行！把中间某个节点挪到表头时，单向链表找不到它的前驱节点，还得花 $O(n)$ 从头摸过去。

**所以标准组合只有一个，哈希表负责 $O(1)$ 瞬间定位节点，双向链表负责 $O(1)$ 摘除节点、移到表头和淘汰表尾。**

## 手算容量为 2 的缓存变化

我们拿容量为 `2` 的空缓存走一遍真实操作，规定左边是刚用过的热数据，右边是快被淘汰的冷数据。

| 操作 | 内部发生了什么 | 链表顺序（热 → 冷） |
| --- | --- | --- |
| `put("A", 1)` | 存入 `A` 并放到表头 | `[A:1]` |
| `put("B", 2)` | 存入 `B` 并放到表头 | `[B:2, A:1]` |
| `get("A")` | 命中 `A`，立刻挪到表头 | `[A:1, B:2]` |
| `put("C", 3)` | 满了！踢掉表尾 `B`，放入 `C` | `[C:3, A:1]` |

你看，原本先来的 `A` 因为刚被读过一次保住了位置，反倒是更久没碰的 `B` 在容量爆满时被踢了出去。

## 加两个虚拟哨兵节点

手写双向链表最容易栽在空指针报错上。提前在链表两头各放一个不存数据的空节点 `head` 和 `tail`，初始化让它们互相指着，烦恼瞬间消失。

有了这对门神，不管删头、删尾还是往空链表里插元素，全都是完全一样的 4 行指针操作，一行判空代码都不用写。

真实工程里，Redis 的 `allkeys-lru` 淘汰策略、操作系统内存页面置换，还有 MySQL InnoDB 的缓冲池，背后都在用这套思路。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class Node:
    __slots__ = ("key", "val", "prev", "next")
    def __init__(self, key=0, val=0):
        self.key, self.val = key, val
        self.prev = self.next = None

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.map: dict[int, Node] = {}
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, n: Node):
        n.prev.next, n.next.prev = n.next, n.prev

    def _add_first(self, n: Node):
        n.next, n.prev = self.head.next, self.head
        self.head.next.prev = n
        self.head.next = n

    def get(self, key: int) -> int:
        if key not in self.map:
            return -1
        n = self.map[key]
        self._remove(n); self._add_first(n)
        return n.val

    def put(self, key: int, val: int) -> None:
        if key in self.map:
            n = self.map[key]
            n.val = val
            self._remove(n); self._add_first(n)
            return
        n = Node(key, val)
        self.map[key] = n
        self._add_first(n)
        if len(self.map) > self.cap:
            lru = self.tail.prev
            self._remove(lru)
            del self.map[lru.key]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class DNode {
  constructor(key = 0, val = 0) {
    this.key = key; this.val = val;
    this.prev = null; this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.map = new Map();
    this.head = new DNode(); // 哨兵头
    this.tail = new DNode(); // 哨兵尾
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

  get(key) {
    const node = this.map.get(key);
    if (!node) return -1;
    this._remove(node);
    this._addFirst(node);
    return node.val;
  }

  put(key, value) {
    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.val = value;
      this._remove(node);
      this._addFirst(node);
      return;
    }
    const node = new DNode(key, value);
    this.map.set(key, node);
    this._addFirst(node);
    if (this.map.size > this.cap) {
      const lru = this.tail.prev;
      this._remove(lru);
      this.map.delete(lru.key);
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class DNode {
  prev: DNode | null = null;
  next: DNode | null = null;
  constructor(public key = 0, public val = 0) {}
}

export class LRUCache {
  private map = new Map<number, DNode>();
  private head = new DNode();
  private tail = new DNode();

  constructor(private readonly cap: number) {
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private remove(n: DNode) { n.prev!.next = n.next; n.next!.prev = n.prev; }
  private addFirst(n: DNode) {
    n.next = this.head.next; n.prev = this.head;
    this.head.next!.prev = n; this.head.next = n;
  }

  get(key: number): number {
    const n = this.map.get(key);
    if (!n) return -1;
    this.remove(n); this.addFirst(n);
    return n.val;
  }

  put(key: number, val: number): void {
    const existing = this.map.get(key);
    if (existing) {
      existing.val = val; this.remove(existing); this.addFirst(existing);
      return;
    }
    const n = new DNode(key, val);
    this.map.set(key, n); this.addFirst(n);
    if (this.map.size > this.cap) {
      const lru = this.tail.prev!;
      this.remove(lru); this.map.delete(lru.key);
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class LRUCache {
    static class Node {
        int key, val; Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }
    private final int cap;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node head = new Node(0, 0), tail = new Node(0, 0);

    public LRUCache(int capacity) {
        this.cap = capacity;
        head.next = tail; tail.prev = head;
    }

    private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }
    private void addFirst(Node n) {
        n.next = head.next; n.prev = head;
        head.next.prev = n; head.next = n;
    }

    public int get(int key) {
        Node n = map.get(key);
        if (n == null) return -1;
        remove(n); addFirst(n);
        return n.val;
    }

    public void put(int key, int val) {
        if (map.containsKey(key)) {
            Node n = map.get(key);
            n.val = val; remove(n); addFirst(n);
            return;
        }
        Node n = new Node(key, val);
        map.put(key, n); addFirst(n);
        if (map.size() > cap) {
            Node lru = tail.prev;
            remove(lru); map.remove(lru.key);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
#include <list>

class LRUCache {
    int cap;
    std::list<std::pair<int, int>> dq;
    std::unordered_map<int, std::list<std::pair<int, int>>::iterator> mp;
public:
    explicit LRUCache(int capacity) : cap(capacity) {}
    int get(int key) {
        auto it = mp.find(key);
        if (it == mp.end()) return -1;
        dq.splice(dq.begin(), dq, it->second);
        return it->second->second;
    }
    void put(int key, int val) {
        if (auto it = mp.find(key); it != mp.end()) {
            it->second->second = val;
            dq.splice(dq.begin(), dq, it->second);
            return;
        }
        if ((int)dq.size() == cap) {
            mp.erase(dq.back().first);
            dq.pop_back();
        }
        dq.emplace_front(key, val);
        mp[key] = dq.begin();
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package cache

import "container/list"

type entry struct{ key, val int }

type LRUCache struct {
	cap int
	ll  *list.List
	mp  map[int]*list.Element
}

func NewLRU(capacity int) *LRUCache {
	return &LRUCache{cap: capacity, ll: list.New(), mp: make(map[int]*list.Element)}
}

func (c *LRUCache) Get(key int) int {
	if el, ok := c.mp[key]; ok {
		c.ll.MoveToFront(el)
		return el.Value.(*entry).val
	}
	return -1
}

func (c *LRUCache) Put(key, val int) {
	if el, ok := c.mp[key]; ok {
		el.Value.(*entry).val = val
		c.ll.MoveToFront(el)
		return
	}
	el := c.ll.PushFront(&entry{key, val})
	c.mp[key] = el
	if c.ll.Len() > c.cap {
		back := c.ll.Back()
		c.ll.Remove(back)
		delete(c.mp, back.Value.(*entry).key)
	}
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
/* Concept outline: open-addressed hash table + doubly linked node pool */
typedef struct DNode {
    int key, val;
    struct DNode *prev, *next;
} DNode;

static void detach(DNode *n) { n->prev->next = n->next; n->next->prev = n->prev; }
static void attachFront(DNode *head, DNode *n) {
    n->next = head->next; n->prev = head;
    head->next->prev = n; head->next = n;
}
```

</details>

## 配套 LeetCode 真题

- [#146 LRU 缓存](https://leetcode.cn/problems/lru-cache/) (Medium)
- [#460 LFU 缓存](https://leetcode.cn/problems/lfu-cache/) (Hard)

## 常见问题 (FAQ)

**Q: 为什么手写 LRU 缓存必须用「双向链表」而不能用「单向链表」？**

当我们通过哈希表在 O(1) 时间内定位到中间某个节点并打算把它摘出来挪到表头时，必须修改它前驱节点的 `next` 指针。单向链表没有指向前驱的 `prev` 指针，只能从头遍历找前驱，时间复杂度会直接退化为 O(n)，破坏严格 O(1) 约束。

**Q: 双向链表节点里为什么要同时保存 `key` 和 `val`？只存 `val` 行不行？**

当缓存容量满需要淘汰最久未使用的表尾节点时，我们不仅要把该节点从双向链表里摘除，还必须同步从哈希表中把对应的键删除。如果节点本身没有记录 `key`，就无法在 O(1) 时间内知道应该删除哈希表里的哪一项。

**Q: 面试时可以直接用 Java 的 `LinkedHashMap` 或 Python 的 `OrderedDict` 吗？**

工程开发里直接用语言内置有序哈希表完全没问题，但在技术面试手撕环节，面试官考察的核心就是你对双向链表指针操作和哈希表组合设计的掌控力。建议先口述内置容器做法，然后主动手写「双哨兵节点 + 双向链表 + 哈希表」的底层实现。

**Q: LRU 缓存和 LFU 缓存有什么区别？各自适合什么场景？**

LRU 按「最近访问时间」淘汰最久没碰的数据，实现简单且对突发热点响应极快；LFU 按「历史访问频次」淘汰访问次数最少的数据，能抵抗偶发的批量全表扫描造成的缓存污染。需要更低延迟与通用性选 LRU，存在明显长尾偶发扫描时可以考虑 LFU 或冷热分代 LRU。

**Q: Redis 为什么没有采用严格精确的双向链表 LRU，而是用近似 LRU？**

精确双向链表需要给每个键值对额外维护前后两条 8 字节指针，在千万级键规模下会吃掉大量内存，并且每次访问都要修改链表指针引起锁竞争与缓存抖动。Redis 通过在对象头记录 24 位时间戳并在淘汰时随机采样 5~10 个键踢掉最老的，既省内存又几乎达到同等命中率。

**Q: 如何在高并发多线程环境下实现线程安全的 LRU 缓存？**

由于 `get` 操作也要移动链表节点，传统读写锁无法让并发读真正并行。生产级高并发缓存（如 Go 的 groupcache 或 Java Caffeine）通常采用分段锁分片（Sharded LRU）把键按哈希分散到多个独立小 LRU 中，或借助环形缓冲区异步批量重排来降低锁争用。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

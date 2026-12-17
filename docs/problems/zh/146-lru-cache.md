# #146 LRU 缓存 (LRU Cache)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/lru-cache/](https://leetcode.cn/problems/lru-cache/)

LRU 缓存的标准实现是哈希表配双向链表的经典组合。哈希表把 key 直接映射到链表节点实现 O(1) 定位，带头尾双哨兵的双向链表按访问新旧排好顺序，支持 O(1) 把节点挪到最前面并从尾巴淘汰最久未用记录，让 get 和 put 都能严格跑在 O(1) 时间内。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(1)` | `O(capacity)` |

![#146 LRU 缓存 Whiteboard](../../../assets/whiteboard/lruCache-zh.jpg)

## 题目核心要求

请你设计并实现一个容量固定的「最近最少使用」缓存组件，对外提供按 key 查值的 get 方法，以及写入或更新键值对的 put 方法。缓存放满又要塞新键时，必须先把最久没被读过也没被改过的那条记录淘汰掉，而且要求两个方法的平均时间复杂度都是 O(1)。

LRU 缓存几乎是大厂面试和系统设计里的头号常客！你可以把它想象成鱼皮工位上那张空间有限的小书桌，最多只能叠放固定数量的几本技术书。

每次翻看或者新买一本书，鱼皮都会顺手把它摆到书堆最顶上。一旦书桌放满又来了新书，就得把压在最底下、最久没碰过的那本书先收进储藏室腾位置。

想让 `get` 和 `put` 都严格跑在 $O(1)$ 时间内，单靠一种数据结构压根搞不定。

如果只用哈希表，查找确实是 $O(1)$，但哈希表本身不记先后顺序，根本分不清谁最久没被用过。反过来，如果只用链表或数组维护时间顺序，每次按 `key` 查数据都得从头扫一遍，立马退化到 $O(n)$。

哪怕换成「哈希表 + 单向链表」也还是差一口气！当你通过哈希表一秒摸到中间某个节点、想把它抽出来挪到最前面时，单向链表手里没有它的前驱指针，还得花 $O(n)$ 从头找它前面的节点。

**所以真正能同时做到「一秒定位」和「一秒挪位置」的黄金搭档，就是「哈希表 + 双向链表」。**

哈希表负责把 `key` 直接映射到对应的双向链表节点，双向链表负责按最近访问顺序排队，越靠近头部越新鲜，越靠近尾巴越老旧。

写双向链表最怕在头尾碰上一堆空指针判断，破解办法特别省心，就是提前摆一对双哨兵节点 `head` 和 `tail`，一开始让它俩互相指着。有了这对门神，所有真实节点都夹在中间，不管删节点还是插到最前面，全是固定的 4 行指针赋值，彻底告别空指针报错！

最后千万别漏一个关键细节，每个节点里一定要同时存 `key` 和 `val` 两个字段。因为缓存满了需要淘汰 `tail.prev` 时，咱们不光要把它从双向链表里摘掉，还得靠 `oldest.key` 去把哈希表里的旧记录一并删除，不然就会留下脏数据。

## 手算推演示例

假设咱们建一个容量为 `2` 的缓存。刚开始双向链表只有互相指着的两个哨兵 `head <-> tail`，哈希表是空的。

执行 `put(10, 100)`，新建节点 `(10, 100)` 插到头部并写入哈希表，链表变成 `head <-> (10, 100) <-> tail`。再执行 `put(20, 200)`，新节点插到最前面，链表变成 `head <-> (20, 200) <-> (10, 100) <-> tail`，此时缓存已经装满。

接着执行 `get(10)`，通过哈希表瞬间找到 `(10, 100)`，把它抽出来挪到最前面，顺序刷新为 `head <-> (10, 100) <-> (20, 200) <-> tail` 并返回 `100`。现在 `20` 成了压在最底下、最久没碰过的节点。

紧接着执行 `put(30, 300)`，新键插到头部后数量涨到了 3，超过了容量 2。咱们立马找到 `tail.prev` 也就是 `(20, 200)`，从双向链表里摘除它，同时从哈希表里删除键 `20`。这时再调 `get(20)` 就会返回 `-1`，调 `get(30)` 则稳稳命中 `300`。

**复杂度分析**: `O(1)` / `O(capacity)` — get 和 put 都只做常数次哈希表读写和双向链表改指针，平均时间复杂度严格是 O(1)。缓存里最多同时存 capacity 个节点，空间复杂度是 O(capacity)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from __future__ import annotations
from typing import Optional


class DNode:
    def __init__(self, key: int = 0, val: int = 0) -> None:
        self.key = key
        self.val = val
        self.prev: Optional[DNode] = None
        self.next: Optional[DNode] = None


class LRUCache:
    def __init__(self, capacity: int) -> None:
        self.capacity = capacity
        self.cache: dict[int, DNode] = {}
        self.head = DNode()
        self.tail = DNode()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove_node(self, node: DNode) -> None:
        assert node.prev is not None and node.next is not None
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_to_front(self, node: DNode) -> None:
        assert self.head.next is not None
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node

    def _move_to_front(self, node: DNode) -> None:
        self._remove_node(node)
        self._add_to_front(node)

    def get(self, key: int) -> int:
        node = self.cache.get(key)
        if node is None:
            return -1
        self._move_to_front(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        existing = self.cache.get(key)
        if existing is not None:
            existing.val = value
            self._move_to_front(existing)
            return
        node = DNode(key, value)
        self.cache[key] = node
        self._add_to_front(node)
        if len(self.cache) > self.capacity:
            oldest = self.tail.prev
            assert oldest is not None
            self._remove_node(oldest)
            del self.cache[oldest.key]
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
    this.cache = new Map();
    this.head = new DNode();
    this.tail = new DNode();
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  _removeNode(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  _addToFront(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }

  _moveToFront(node) {
    this._removeNode(node);
    this._addToFront(node);
  }

  get(key) {
    const node = this.cache.get(key);
    if (!node) {
      return -1;
    }
    this._moveToFront(node);
    return node.val;
  }

  put(key, value) {
    const existing = this.cache.get(key);
    if (existing) {
      existing.val = value;
      this._moveToFront(existing);
      return;
    }
    const node = new DNode(key, value);
    this.cache.set(key, node);
    this._addToFront(node);
    if (this.cache.size > this.capacity) {
      const oldest = this.tail.prev;
      this._removeNode(oldest);
      this.cache.delete(oldest.key);
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class DNode {
  key: number;
  val: number;
  prev: DNode | null = null;
  next: DNode | null = null;
  constructor(key = 0, val = 0) {
    this.key = key;
    this.val = val;
  }
}

class LRUCache {
  private capacity: number;
  private cache: Map<number, DNode> = new Map();
  private head: DNode = new DNode();
  private tail: DNode = new DNode();

  constructor(capacity: number) {
    this.capacity = capacity;
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private removeNode(node: DNode): void {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
  }

  private addToFront(node: DNode): void {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next!.prev = node;
    this.head.next = node;
  }

  private moveToFront(node: DNode): void {
    this.removeNode(node);
    this.addToFront(node);
  }

  get(key: number): number {
    const node = this.cache.get(key);
    if (!node) {
      return -1;
    }
    this.moveToFront(node);
    return node.val;
  }

  put(key: number, value: number): void {
    const existing = this.cache.get(key);
    if (existing) {
      existing.val = value;
      this.moveToFront(existing);
      return;
    }
    const node = new DNode(key, value);
    this.cache.set(key, node);
    this.addToFront(node);
    if (this.cache.size > this.capacity) {
      const oldest = this.tail.prev!;
      this.removeNode(oldest);
      this.cache.delete(oldest.key);
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class LRUCache {
    static class DNode {
        int key;
        int val;
        DNode prev;
        DNode next;
        DNode(int key, int val) {
            this.key = key;
            this.val = val;
        }
    }

    private final int capacity;
    private final Map<Integer, DNode> cache = new HashMap<>();
    private final DNode head = new DNode(0, 0);
    private final DNode tail = new DNode(0, 0);

    public LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }

    private void removeNode(DNode node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void addToFront(DNode node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }

    private void moveToFront(DNode node) {
        removeNode(node);
        addToFront(node);
    }

    public int get(int key) {
        DNode node = cache.get(key);
        if (node == null) {
            return -1;
        }
        moveToFront(node);
        return node.val;
    }

    public void put(int key, int value) {
        DNode existing = cache.get(key);
        if (existing != null) {
            existing.val = value;
            moveToFront(existing);
            return;
        }
        DNode node = new DNode(key, value);
        cache.put(key, node);
        addToFront(node);
        if (cache.size() > capacity) {
            DNode oldest = tail.prev;
            removeNode(oldest);
            cache.remove(oldest.key);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
using namespace std;

class LRUCache {
    struct DNode {
        int key;
        int val;
        DNode* prev;
        DNode* next;
        DNode(int k = 0, int v = 0) : key(k), val(v), prev(nullptr), next(nullptr) {}
    };

    int capacity;
    unordered_map<int, DNode*> cache;
    DNode* head;
    DNode* tail;

    void removeNode(DNode* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }

    void addToFront(DNode* node) {
        node->next = head->next;
        node->prev = head;
        head->next->prev = node;
        head->next = node;
    }

    void moveToFront(DNode* node) {
        removeNode(node);
        addToFront(node);
    }

public:
    LRUCache(int cap) : capacity(cap) {
        head = new DNode();
        tail = new DNode();
        head->next = tail;
        tail->prev = head;
    }

    ~LRUCache() {
        DNode* curr = head;
        while (curr != nullptr) {
            DNode* nextNode = curr->next;
            delete curr;
            curr = nextNode;
        }
    }

    int get(int key) {
        auto it = cache.find(key);
        if (it == cache.end()) {
            return -1;
        }
        moveToFront(it->second);
        return it->second->val;
    }

    void put(int key, int value) {
        auto it = cache.find(key);
        if (it != cache.end()) {
            it->second->val = value;
            moveToFront(it->second);
            return;
        }
        DNode* node = new DNode(key, value);
        cache[key] = node;
        addToFront(node);
        if (static_cast<int>(cache.size()) > capacity) {
            DNode* oldest = tail->prev;
            removeNode(oldest);
            cache.erase(oldest->key);
            delete oldest;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

type dNode struct {
	key  int
	val  int
	prev *dNode
	next *dNode
}

type LRUCache struct {
	capacity int
	cache    map[int]*dNode
	head     *dNode
	tail     *dNode
}

func Constructor(capacity int) LRUCache {
	h := &dNode{}
	t := &dNode{}
	h.next = t
	t.prev = h
	return LRUCache{
		capacity: capacity,
		cache:    make(map[int]*dNode, capacity),
		head:     h,
		tail:     t,
	}
}

func (c *LRUCache) removeNode(node *dNode) {
	node.prev.next = node.next
	node.next.prev = node.prev
}

func (c *LRUCache) addToFront(node *dNode) {
	node.next = c.head.next
	node.prev = c.head
	c.head.next.prev = node
	c.head.next = node
}

func (c *LRUCache) moveToFront(node *dNode) {
	c.removeNode(node)
	c.addToFront(node)
}

func (c *LRUCache) Get(key int) int {
	node, ok := c.cache[key]
	if !ok {
		return -1
	}
	c.moveToFront(node)
	return node.val
}

func (c *LRUCache) Put(key int, value int) {
	if existing, ok := c.cache[key]; ok {
		existing.val = value
		c.moveToFront(existing)
		return
	}
	node := &dNode{key: key, val: value}
	c.cache[key] = node
	c.addToFront(node)
	if len(c.cache) > c.capacity {
		oldest := c.tail.prev
		c.removeNode(oldest)
		delete(c.cache, oldest.key)
	}
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 在 JavaScript 或 Python 里直接用内置的 Map 或 OrderedDict 替代手写双向链表可以吗？**

平时写业务代码时，直接用 JavaScript 的 `Map`（按插入顺序维护）、Python 的 `OrderedDict` 或 Java 的 `LinkedHashMap` 确实省事。但在面试场上，面试官出这题考的就是你组合底层数据结构和手搓双向链表指针的功底，所以强烈建议把哈希表配双向链表完整写出来。

**Q: 为什么 MySQL InnoDB 和 Redis 没有直接照搬经典 LRU，而是做了改良？**

经典 LRU 有个很头疼的问题叫「缓存污染」，一旦来一次全表扫描读进一大堆只用一次的冷数据，真正热门的数据全会被挤出缓存。所以 MySQL InnoDB 把链表拆成了热区和冷区，新页先待在冷区、再次被访问才晋升热区，而 Redis 为了省下每个键的指针内存改用了近似随机采样 LRU。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

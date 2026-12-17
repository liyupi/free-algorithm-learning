# #146 LRU 缓存 (LRU Cache)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/lru-cache/](https://leetcode.cn/problems/lru-cache/)

LRU 缓存的标准实现是哈希表与双向链表的黄金组合。哈希表记录键到链表节点的直接映射以实现 O(1) 定位，带有头尾双哨兵的双向链表按访问时间维护热冷顺序，支持 O(1) 将节点移动至头部并从尾部淘汰最久未用记录，使 get 与 put 均严格满足 O(1) 时间复杂度。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | linked-list | `O(1)` | `O(capacity)` |

![#146 LRU 缓存 Whiteboard](../../../assets/whiteboard/lruCache-zh.jpg)

## 题目核心要求

请你设计并实现一个符合“最近最少使用”淘汰规则的固定容量缓存组件，对外提供按 key 读取数值的 get 方法以及写入或更新键值对的 put 方法。当缓存已满且需要放入新键时，必须先淘汰掉最久没有被读取或修改过的那条记录，并且要求两个方法的平均时间复杂度都达到 O(1)。

LRU 缓存几乎是互联网大厂系统设计与手撕算法面试的头号常客。你可以把缓存想象成一张只能叠放固定数量书本的书桌：每次你翻阅或者新买一本书，都会顺手把它放到书堆最上面；一旦书桌放满又来了新书，你就得把压在最底下、最久没碰过的那本书收进储藏室。

要想让 `get` 和 `put` 都严格跑在 $O(1)$ 时间内，单一数据结构根本应付不来。如果我们只用哈希表，查找虽然是 $O(1)$，可哈希表本身没有顺序概念，你根本不知道谁最久没被用过。如果我们只用链表或数组维护时间顺序，每次查一个键都得从头遍历一遍，直接退化到 $O(n)$。哪怕换成“哈希表加单向链表”依然不行，因为当你通过哈希表瞬间找到中间某个节点并想把它抽出来移到表头时，单向链表手里没有它的前驱指针，还是得花 $O(n)$ 从头找前驱。

因此，唯一能同时满足快速定位与快速调序的黄金搭档，就是“哈希表 + 双向链表”。哈希表负责把 `key` 直接映射到对应的双向链表节点，双向链表负责按最近访问顺序排列所有节点——越靠近头部越新鲜，越靠近尾部越陈旧。

写双向链表最容易翻车的地方在于头尾空指针边界，而破解这个痛点的神技是提前安放一对双哨兵节点 `head` 和 `tail`，初始化时让它们互相指向。有了这对门神，所有真实数据节点都夹在两个哨兵中间，无论是从链表摘除任意节点，还是把节点插入最前面，全都变成了固定四行指针赋值，彻底告别冗长的空指针检查。

还要牢记一个非常关键的细节：每个链表节点里必须同时保存 `key` 和 `val` 两个字段。因为当缓存爆满需要淘汰 `tail.prev` 节点时，我们不仅要把它从双向链表里移除，还必须依靠 `oldest.key` 去把哈希表里对应的旧记录一并删除，否则就会造成内存泄漏和脏数据命中。

## 手算推演示例

假设我们创建一个容量为 `2` 的缓存。刚开始双向链表只有互相指着的两个哨兵 `head <-> tail`，哈希表为空。

执行 `put(10, 100)` 后，我们创建节点 `(10, 100)` 插入头部并写入哈希表，链表变为 `head <-> (10,100) <-> tail`。接着执行 `put(20, 200)`，新节点插入头部，链表变为 `head <-> (20,200) <-> (10,100) <-> tail`，此时缓存已满。

接着执行 `get(10)`，我们通过哈希表瞬间找到节点 `(10, 100)`，把它摘下来移到最前面，链表顺序刷新为 `head <-> (10,100) <-> (20,200) <-> tail`，并返回 `100`。此时 `20` 变成了最久未使用的节点。

紧接着执行 `put(30, 300)`，因为 `30` 是新键，我们先把它插入头部，此时哈希表大小变成了 3 超过容量 2。于是我们立刻定位到 `tail.prev` 也就是 `(20, 200)`，把它从双向链表摘除，同时从哈希表里删除键 `20`。现在再调用 `get(20)` 会返回 `-1`，调用 `get(30)` 则命中返回 `300`。

**复杂度分析**: `O(1)` / `O(capacity)` — get 和 put 方法都只涉及常数次哈希表读写与双向链表指针调整，平均时间复杂度严格为 O(1)；缓存最多同时保存 capacity 个键值对节点，空间复杂度为 O(capacity)。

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

**Q: 在 JavaScript 或 Python 里直接用内置的 Map 或 OrderedDict 可以替代手写双向链表吗？**

在实际业务开发里，直接利用 JavaScript Map 保持插入顺序的特性或者 Python 的 OrderedDict、Java 的 LinkedHashMap 非常省事。但在算法面试中，面试官出这道题主要是考察你对底层数据结构组合与双向链表指针操作的掌控力，因此强烈建议手写完整的哈希表加双向链表版本。

**Q: 为什么数据库（例如 MySQL InnoDB）和 Redis 没有完全照搬经典 LRU，而是做了改良？**

经典 LRU 有一个著名的痛点叫“缓存污染”：一旦发生一次全表遍历读取大量冷数据，这些只用一次的冷数据就会把真正热门的数据全部挤出缓存。MySQL InnoDB 因此将链表拆分成热区和冷区（新页先进入冷区，停留足够久再次被访问才晋升热区），而 Redis 为了节省每个键的指针内存采用了近似随机采样 LRU。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

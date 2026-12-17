# LRU 缓存 (LRU Cache)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

LRU 缓存（LRU Cache）是大厂面试手撕榜第一名：哈希表 O(1) 定位 + 双向链表 O(1) 挪头删尾，实现最近最少使用淘汰。典型操作复杂度：访问 O(1)、查找 O(1)、插入 O(1)、删除 O(1)，空间复杂度 O(cap)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(1)` | `O(cap)` | `O(1)` |

![LRU 缓存 Whiteboard Diagram](../../../../assets/whiteboard/lruCache-zh.jpg)

## 一句话听懂 LRU 缓存

把你的书桌想象成一块容量只有 3 本书的缓存。你每次看一本书，看完都顺手放到最上面（最近刚用过）。

当第 4 本新书拿过来放不下时，你把压在最底下、**最久没碰过的那本书**收进书柜。这就是 LRU（Least Recently Used，最近最少使用）淘汰策略！

## 为什么必须是「哈希表 + 双向链表」？

面试官考 LC 146 手撕 LRU，核心要求是 `get` 和 `put` **都必须严格 $O(1)$**：

1. **只用数组或链表？** 查 key 要从头扫到尾，$O(n)$ 直接淘汰。
2. **只用哈希表？** 查找是 $O(1)$，但哈希表无序，你根本不知道谁最久没被访问。
3. **哈希表 + 单向链表行不行？** 不行！当你把中间某个节点摘出来挪到链表头时，单向链表找不到它的**前驱节点**，还是得花 $O(n)$ 从头找前驱。

所以标准答案只有一个：**哈希表 `Map<key, Node>` 负责 $O(1)$ 瞬间定位节点 + 双向链表负责 $O(1)$ 摘除节点、移到表头、淘汰表尾**！

## 写代码不翻车的神技：双哨兵节点

提前在双向链表两端各放一个空的虚拟节点 `dummyHead` 和 `dummyTail`，初始化让它们互相指向。有了这对「门神」，删头、删尾、空链表插入全都变成完全一样的 4 行指针操作，一行 `null` 判空都不用写！

## 真实工程中的 LRU

Redis 的 `allkeys-lru` 淘汰策略、操作系统的页面置换算法、MySQL InnoDB 的 Buffer Pool（改良版冷热分代 LRU）背后全都是这套思想。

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

**Q: LRU 缓存 的时间和空间复杂度分别是多少？**

LRU 缓存 的核心时间复杂度为 O(1)，空间复杂度为 O(cap)。

**Q: 零基础怎么最快掌握 LRU 缓存？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 LRU 缓存？**

大厂面试手撕榜第一名：哈希表 O(1) 定位 + 双向链表 O(1) 挪头删尾，实现最近最少使用淘汰。 遇到 LRU 缓存、LRU Cache、lruCache 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: LRU 缓存 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

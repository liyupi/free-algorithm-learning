# 双向链表 (Doubly Linked List)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

双向链表是在单向链表基础上给每个节点多配一根 prev 前驱指针的数据结构，让整条链既能向后走也能往回退。它最亮眼的超能力是只要手里握着某个节点的引用，就能直接 O(1) 原地把自己从链中摘除，无需从头扫描寻找前驱。

浏览器的前进后退历史、音乐播放器切歌列表、MySQL InnoDB 的 B+ 树叶子节点链以及大厂面试必考的 LRU 缓存，底层全都在用双向链表。

新手学双向链表时，只需牢记「多花一根指针换取 O(1) 原地摘除」和「头尾双哨兵消灭空指针」这两条心法，就能把复杂的四根指针改写写得又稳又干净。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

![双向链表 Whiteboard Diagram](../../../../assets/whiteboard/doubly-zh.jpg)

## 从听播客的上下曲按钮认清双向链表

鱼皮上下班通勤路上喜欢听技术播客，播放列表里按顺序排着 3 期节目。如果这串列表用的是单向链表，点了「下一首」顺着 `next` 切到第 2 期很轻松，可一旦你想重听刚刚过去的上一期，因为单向链表没有回头路，播放器只能从第 1 期重新往后翻一遍才能找到上一首，体验简直让人崩溃。

双向链表（Doubly Linked List）的解法直接干脆，它给每个节点多装了一根指向前一个节点的 `prev` 指针。现在每一个节点都由三格组成，左手拉着前驱 `prev`，中间装着数据 `val`，右手拉着后继 `next`，同时链表两端分别挂着 `head` 和 `tail` 两个入口指针。

有了这根往回指的 `prev` 指针，整条链表立刻打通了任督二脉。无论是顺着 `next` 从前往后遍历，还是顺着 `prev` 从后往前倒着扫描，都能一路顺畅直达。在定位第 `k` 个节点时，程序甚至可以偷偷耍个小聪明，如果 `k` 离尾部更近，就直接从 `tail` 倒着往回走，把最坏遍历步数直接砍掉一半。

## 为什么多了 prev 就能 O(1) 原地自删

不少同学一开始会疑惑，双向链表每个节点比单向链表多占 8 字节内存，插删节点时要改 4 根指针也更麻烦，大厂工程和算法题为什么还是对它情有独钟呢？

答案全藏在下面这张对比图里。

![双向链表通过 prev 指针实现 O(1) 原地自删](../../../../assets/whiteboard/doubly-self-remove-zh.jpg)

假设你手里只握着节点 `20` 的直接引用（比如刚通过哈希表 $O(1)$ 查到了它的内存地址），现在要立刻把节点 `20` 从链表里摘掉。

换成单向链表，因为 `20` 根本不知道谁排在自己前面，你被迫只能从 `head` 重新走一遍 $O(n)$ 找出前驱节点 `10`，才能改写 `10.next = 30`。

换成双向链表，节点 `20` 自己身上就挂着 `node.prev`（直接指向 `10`）和 `node.next`（直接指向 `30`）。两行赋值代码 `node.prev.next = node.next` 和 `node.next.prev = node.prev` 一气呵成，节点 `20` 瞬间原地脱离队伍，**全程严格 $O(1)$，跟链表里有一百个还是十亿个节点毫无关系**。

我们可以把双向链表各项核心操作的耗时与内存开销整理成速查表，和单向链表放在一起一目了然。

| 常见操作 | 底层发生了什么 | 时间复杂度 |
| --- | --- | --- |
| 头部插入或删除 | 直接在 `head` 处改写双向指针 | $O(1)$ |
| 尾部插入或删除 | 直接通过 `tail` 改写双向指针，无需遍历 | $O(1)$ |
| 已知节点引用原地删除 | 直接令前后邻居互相牵手跳过自身 | $O(1)$ |
| 已知节点引用移动至表头 | 原地摘除后挂到表头，两步皆为常数次改指针 | $O(1)$ |
| 按下标或按值查找 | 虽可择近从头或尾出发，仍需顺序扫描 | $O(n)$ |
| 单个节点额外空间 | 比单向链表多存 1 根 `prev` 指针（64 位下多 8 字节） | 空间 $O(n)$ |

## 真实项目里双向链表都在扛哪些大梁

双向链表在工业界最出圈的舞台，莫过于大厂面试手撕榜常年霸榜第一的 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

![LRU 缓存使用哈希表配合双向链表实现 O(1) 读写淘汰](../../../../assets/whiteboard/lruCache-zh.jpg)

像 Redis 内存淘汰、浏览器图片缓存以及编程导航服务端热点题解缓存，都会用到 LRU（最近最少使用）策略。它的秘密武器就是「哈希表 + 双向链表」的黄金搭档：哈希表负责把键在 $O(1)$ 时间内映射到对应的链表节点引用，一旦缓存命中，双向链表立刻把这个节点 $O(1)$ 原地摘下并挪到表头标记为最新热点；缓存装满时，直接从 `tail` 表尾 $O(1)$ 淘汰掉最久没碰过的冷数据。缺了双向链表的原地摘除，整套缓存根本没法做到严格 $O(1)$。

再把视线拉到数据库底层。MySQL InnoDB 存储引擎的 [B+ 树索引](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把所有存放真实行数据的叶子页，用一条完整的双向链表首尾相连。当业务执行 `ORDER BY id DESC` 倒序分页或者 `BETWEEN` 区间扫描时，引擎定位到边界叶子页后，沿着双向链表正向或反向一口气顺序滑过去，彻底省掉了反复回到树顶重新查找的磁盘开销。

在操作系统内核里，Linux 甚至发明了极其精妙的「侵入式双向循环链表（`list_head`）」，把进程调度队列、文件缓存队列和定时器列表全部串在一起。每当一个等待 I/O 的进程被唤醒或超时取消，内核拿着进程结构体里的链表节点直接 $O(1)$ 把它从等待队列里摘出来放进就绪队列，丝滑得几乎零延迟。

回到大家天天用的桌面软件，浏览器的后退与前进历史栈、文本编辑器的撤销重做链表以及音乐播放器的动态插播歌单，底层也都在借用双向链表让前后漫游和中途删改变得无比顺手。

## 双向链表和单向链表、数组怎么选

碰到链表选型时，很多人会在单向链表和双向链表之间摇摆不定。判断原则其实很直白。

如果你的场景只是单纯做栈、哈希表拉链桶或者只需要从头往后单向追加遍历，单向链表每个节点少一根指针，更省内存，改指针出错概率也低。反过来，只要你需要 $O(1)$ 删除尾部元素、需要倒序遍历，或者手里握着节点引用要频繁原地摘除和移动位置，别犹豫，直接上双向链表。想看链表和数组在硬件缓存层面的全维度较量，可以对照 [数组 vs 链表深度对比](https://algo.codefather.cn/compare/array-vs-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；如果想深入了解缓存淘汰架构演进，推荐顺手读读 [LRU 缓存 vs LFU 缓存](https://algo.codefather.cn/compare/lru-vs-lfu?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 头尾双哨兵如何彻底告别空指针

手写双向链表时，新手最崩溃的瞬间莫过于「链表为空时插节点」「只剩 1 个节点时删节点」「删掉的恰好是头节点或尾节点」这四五种边界分支互相打架，一不留神就漏改了一根 `prev` 或 `next`，链条正着走对、倒着走全乱。

![双向链表头尾双哨兵与四步安全插入顺序](../../../../assets/whiteboard/doubly-sentinel-insert-zh.jpg)

工程和面试里有一招百试百灵的解药，叫做**头尾双哨兵（Dummy Head + Dummy Tail）**。

初始化链表时，我们在最左边放一个虚拟头哨兵 `head`，最右边放一个虚拟尾哨兵 `tail`，一开始就让 `head.next = tail` 且 `tail.prev = head`。从此以后，不管链表里有没有真实数据，每一个真实节点都稳稳夹在两个合法节点中间，`node.prev` 和 `node.next` 永远不可能是 `null`！

向 `prevNode` 和 `nextNode` 中间插入新节点 `x` 时，记住**先连自己、再连邻居**的四步固定节拍。第一步 `x.prev = prevNode`，第二步 `x.next = nextNode`，第三步 `prevNode.next = x`，第四步 `nextNode.prev = x`。四根指针一根不落，没有任何 `if` 判空分支，写起来稳如老狗。

## 动手实现带双哨兵的双向链表

下面这份 `MyDoublyLinkedList` 完整封装了头尾双哨兵、$O(1)$ 头插尾插、$O(1)$ 节点原地摘除以及 LRU 缓存里最核心的 `moveToHead(node)` 动作。你可以切换六种语言对照指针语法，并点击 JavaScript 标签页的「运行代码」亲自跑一遍正反向校验。

#### 💻 头尾双哨兵双向链表（含 LRU 核心 moveToHead）

<details open>
<summary><b>Python</b></summary>

```python
class DNode:
    def __init__(self, val=0):
        self.val = val
        self.prev = None
        self.next = None


class MyDoublyLinkedList:
    def __init__(self):
        self.head = DNode(-1)
        self.tail = DNode(-1)
        self.head.next = self.tail
        self.tail.prev = self.head
        self.size = 0

    def _insert_between(self, node: DNode, prev_node: DNode, next_node: DNode) -> None:
        node.prev = prev_node
        node.next = next_node
        prev_node.next = node
        next_node.prev = node
        self.size += 1

    def add_first(self, val) -> DNode:
        node = DNode(val)
        self._insert_between(node, self.head, self.head.next)
        return node

    def add_last(self, val) -> DNode:
        node = DNode(val)
        self._insert_between(node, self.tail.prev, self.tail)
        return node

    def remove_node(self, node: DNode):
        node.prev.next = node.next
        node.next.prev = node.prev
        node.prev = None
        node.next = None
        self.size -= 1
        return node.val

    def move_to_head(self, node: DNode) -> None:
        self.remove_node(node)
        self._insert_between(node, self.head, self.head.next)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class DNode {
  constructor(val) {
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

class MyDoublyLinkedList {
  constructor() {
    // 头尾双哨兵：真实节点永远夹在 head 和 tail 之间，零空指针特判
    this.head = new DNode(-1);
    this.tail = new DNode(-1);
    this.head.next = this.tail;
    this.tail.prev = this.head;
    this.size = 0;
  }

  // 在 prevNode 和 nextNode 之间插入新节点：先连自己，再连邻居
  _insertBetween(node, prevNode, nextNode) {
    node.prev = prevNode;
    node.next = nextNode;
    prevNode.next = node;
    nextNode.prev = node;
    this.size++;
  }

  // O(1) 表头插入，返回节点引用方便外部（如哈希表）持有
  addFirst(val) {
    const node = new DNode(val);
    this._insertBetween(node, this.head, this.head.next);
    return node;
  }

  // O(1) 表尾插入
  addLast(val) {
    const node = new DNode(val);
    this._insertBetween(node, this.tail.prev, this.tail);
    return node;
  }

  // O(1) 已知节点引用原地自删
  removeNode(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
    node.prev = null;
    node.next = null;
    this.size--;
    return node.val;
  }

  // O(1) 挪到表头（LRU 缓存命中热点的核心动作）
  moveToHead(node) {
    this.removeNode(node);
    this._insertBetween(node, this.head, this.head.next);
  }

  toArrayForward() {
    const res = [];
    for (let cur = this.head.next; cur !== this.tail; cur = cur.next) res.push(cur.val);
    return res;
  }

  toArrayBackward() {
    const res = [];
    for (let cur = this.tail.prev; cur !== this.head; cur = cur.prev) res.push(cur.val);
    return res;
  }
}

// 运行演示与正反向对称校验
const dll = new MyDoublyLinkedList();
const n1 = dll.addLast(10);
const n2 = dll.addLast(20);
const n3 = dll.addLast(30);
dll.moveToHead(n3);        // 30 命中缓存挪到表头 -> [30, 10, 20]
const del = dll.removeNode(n1); // O(1) 原地自删 10 -> [30, 20]
const fwd = dll.toArrayForward();
const bwd = dll.toArrayBackward();
console.log("删除:", del, "正向遍历:", fwd, "反向遍历:", bwd);
console.log(fwd.join(",") === "30,20" && bwd.join(",") === "20,30" && dll.size === 2 ? "✅ 双向链表正反链路校验通过" : "❌ 检查指针");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class DNode<T> {
  public prev: DNode<T> | null = null;
  public next: DNode<T> | null = null;
  constructor(public val: T) {}
}

class MyDoublyLinkedList<T> {
  private head = new DNode<T>(null as unknown as T);
  private tail = new DNode<T>(null as unknown as T);
  public size = 0;

  constructor() {
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private insertBetween(node: DNode<T>, prevNode: DNode<T>, nextNode: DNode<T>): void {
    node.prev = prevNode;
    node.next = nextNode;
    prevNode.next = node;
    nextNode.prev = node;
    this.size++;
  }

  addFirst(val: T): DNode<T> {
    const node = new DNode<T>(val);
    this.insertBetween(node, this.head, this.head.next!);
    return node;
  }

  addLast(val: T): DNode<T> {
    const node = new DNode<T>(val);
    this.insertBetween(node, this.tail.prev!, this.tail);
    return node;
  }

  removeNode(node: DNode<T>): T {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
    node.prev = null;
    node.next = null;
    this.size--;
    return node.val;
  }

  moveToHead(node: DNode<T>): void {
    this.removeNode(node);
    this.insertBetween(node, this.head, this.head.next!);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MyDoublyLinkedList {
    public static class DNode {
        public int val;
        public DNode prev, next;
        public DNode(int val) { this.val = val; }
    }

    private final DNode head = new DNode(-1);
    private final DNode tail = new DNode(-1);
    private int size = 0;

    public MyDoublyLinkedList() {
        head.next = tail;
        tail.prev = head;
    }

    private void insertBetween(DNode node, DNode prevNode, DNode nextNode) {
        node.prev = prevNode;
        node.next = nextNode;
        prevNode.next = node;
        nextNode.prev = node;
        size++;
    }

    public DNode addFirst(int val) {
        DNode node = new DNode(val);
        insertBetween(node, head, head.next);
        return node;
    }

    public DNode addLast(int val) {
        DNode node = new DNode(val);
        insertBetween(node, tail.prev, tail);
        return node;
    }

    public int removeNode(DNode node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
        node.prev = null;
        node.next = null;
        size--;
        return node.val;
    }

    public void moveToHead(DNode node) {
        removeNode(node);
        insertBetween(node, head, head.next);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
class MyDoublyLinkedList {
public:
    struct DNode {
        int val;
        DNode* prev = nullptr;
        DNode* next = nullptr;
        explicit DNode(int v) : val(v) {}
    };

private:
    DNode head{-1};
    DNode tail{-1};
    int size = 0;

    void insertBetween(DNode* node, DNode* prevNode, DNode* nextNode) {
        node->prev = prevNode;
        node->next = nextNode;
        prevNode->next = node;
        nextNode->prev = node;
        ++size;
    }

public:
    MyDoublyLinkedList() {
        head.next = &tail;
        tail.prev = &head;
    }

    ~MyDoublyLinkedList() {
        DNode* cur = head.next;
        while (cur != &tail) {
            DNode* nxt = cur->next;
            delete cur;
            cur = nxt;
        }
    }

    DNode* addLast(int val) {
        DNode* node = new DNode(val);
        insertBetween(node, tail.prev, &tail);
        return node;
    }

    void detach(DNode* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
        node->prev = nullptr;
        node->next = nullptr;
        --size;
    }

    void moveToHead(DNode* node) {
        detach(node);
        insertBetween(node, &head, head.next);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type DNode struct {
	Val  int
	Prev *DNode
	Next *DNode
}

type MyDoublyLinkedList struct {
	head *DNode
	tail *DNode
	size int
}

func NewDoublyLinkedList() *MyDoublyLinkedList {
	h := &DNode{Val: -1}
	t := &DNode{Val: -1}
	h.Next = t
	t.Prev = h
	return &MyDoublyLinkedList{head: h, tail: t}
}

func (l *MyDoublyLinkedList) insertBetween(node, prevNode, nextNode *DNode) {
	node.Prev = prevNode
	node.Next = nextNode
	prevNode.Next = node
	nextNode.Prev = node
	l.size++
}

func (l *MyDoublyLinkedList) AddLast(val int) *DNode {
	node := &DNode{Val: val}
	l.insertBetween(node, l.tail.Prev, l.tail)
	return node
}

func (l *MyDoublyLinkedList) RemoveNode(node *DNode) int {
	node.Prev.Next = node.Next
	node.Next.Prev = node.Prev
	node.Prev = nil
	node.Next = nil
	l.size--
	return node.Val
}

func (l *MyDoublyLinkedList) MoveToHead(node *DNode) {
	l.RemoveNode(node)
	l.insertBetween(node, l.head, l.head.Next)
}
```

</details>


你看，整套双向链表拆掉 `if` 判空之后竟然如此清爽，连 `removeNode` 和 `moveToHead` 加起来都不到十行代码，而且我们在测试里同时做了正向遍历和反向遍历双断言，确保 `prev` 和 `next` 两条链路 100% 对称无错。

## 双向链表的延伸结构与下一步学习路线

掌握双向链表之后，你会发现很多高阶容器其实只是在它身上加了一层外衣。比如把双向链表的 `head` 和 `tail` 首尾连通，就成了 Linux 内核最爱的**双向循环链表**；在两端统一暴露入队出队接口，就是大名鼎鼎的 [双端队列（Deque）](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（Java 的 `LinkedList` 就是用双向链表同时实现了 `List` 和 `Deque`）；再配上一张哈希表记录 `key -> node` 映射，就能立刻手撕出企业级 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

趁着指针手感正热，建议沿着下面两步立刻把知识变成战力。

第一步马上挑战面试高频王牌 [LRU 缓存](https://algo.codefather.cn/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把刚刚写熟的 `removeNode` 和 `addFirst` 直接复用上去，你会惊喜地发现原本令人生畏的中等设计题其实顺手就能拿下。

第二步继续往线性结构下一站推进，学习严格限定操作端点的 [栈](https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [队列](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看给链表或数组加上「操作约束」后能迸发出怎样的算法威力。

## 配套 LeetCode 真题

- [#146 LRU 缓存](https://leetcode.cn/problems/lru-cache/) (Medium)
- [#234 回文链表](https://leetcode.cn/problems/palindrome-linked-list/) (Easy)
- [#24 两两交换链表中的节点](https://leetcode.cn/problems/swap-nodes-in-pairs/) (Medium)
- [#25 K 个一组翻转链表](https://leetcode.cn/problems/reverse-nodes-in-k-group/) (Hard)

## 常见问题 (FAQ)

**Q: 双向链表真的能把按索引查找优化到 O(1) 吗？**

不能，按索引查找依然是 O(n)。不过相比单向链表，双向链表可以根据目标下标 index 是否大于 size / 2 来决定从 head 正向走还是从 tail 反向走，最多只需走 n / 2 步，把常数开销直接减半。

**Q: 为什么手写双向链表几乎总是要放 head 和 tail 两个虚拟哨兵节点？**

如果不放哨兵，在空链表插第一个节点、删掉仅剩的一个节点、以及删除表头或表尾时都要写一堆 if (node.prev == null) 和 if (node.next == null) 判断，极易漏改指针。放上头尾双哨兵后，所有真实节点左右两边永远都有实体节点兜底，插删代码能直接砍掉一半而且零空指针风险。

**Q: Java 的 LinkedList 底层是单向链表还是双向链表？**

Java 标准库 java.util.LinkedList 底层是双向链表，内部维护了 first 头指针和 last 尾指针，因此它同时实现了 List 和 Deque 接口，支持头部和尾部 O(1) 插入删除。不过如果你只是需要栈或队列，官方文档更推荐基于环形数组的 ArrayDeque，缓存友好度更高且更省内存。

**Q: MySQL 的 B+ 树为什么要用双向链表连叶子节点，用单向链表不行吗？**

单向链表只能高效支持升序范围扫描（ORDER BY id ASC）。实际业务里经常需要按时间倒序分页查最新订单（ORDER BY created_at DESC），有了双向链表之后，数据库只要定位到区间最右端叶子页，就能直接顺着 prev 指针高速倒序扫描，无需把整批数据读出来重新排序。

**Q: 在双向链表里删除节点时，有必要手动把 node.prev 和 node.next 设为 null 吗？**

非常建议这么做。一方面能立刻切断孤立节点指向链表内部的残余引用，帮助垃圾回收器更快回收已失效对象；另一方面可以防止业务代码不小心把同一个已删除节点再次传给 removeNode 导致破坏正常链表结构。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

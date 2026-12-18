# LFU 缓存 (LFU Cache)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

LFU 缓存（Least Frequently Used，最不经常使用）是一种优先保护长期高频热点的缓存淘汰策略。每当缓存容量满额时，它优先踢掉累计访问次数最少的数据；如果多个键的访问次数打成平手，再把其中最久没被访问过的那个踢出去。

在 Redis 4.0+ 的 `allkeys-lfu` 策略、CDN 静态爆款资源缓存、推荐系统热门商品详情缓存以及大厂 Hard 压轴面试题 LeetCode 460 里，LFU 都是抗住突发冷数据扫描的利器。

初学 LFU 时，最先抓住「双哈希表 + 频次分组双向链表 + `minFreq` 最小值指针」这套组合拳。弄清为什么不用堆排序、以及 `minFreq` 何时加 1 何时重置为 1，整道看似吓人的 Hard 题就会瞬间清晰。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(1)` | `O(cap)` | `O(1)` |

![LFU 缓存 Whiteboard Diagram](../../../../assets/whiteboard/lfuCache-zh.jpg)

## 书架上那本翻了一百遍的字典为什么不该被踢走

鱼皮书桌旁的展示架一共只摆得下 2 本书。平时写代码天天要翻的《算法手册》和《网络协议详解》，鱼皮已经各自翻过 50 遍了，绝对是高频刚需书。

![面对突发冷数据扫描时 LRU 缓存污染与 LFU 保护热点对比](../../../../assets/whiteboard/lfuCache-vs-lru-scan-zh.jpg)

某天中午鱼皮突然来了兴致，顺手扫了两本冷门期刊《极地气象年鉴》和《古代邮票图鉴》，翻了一眼就再也不看了。要是按照 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的规矩，这两本刚碰过的冷门期刊直接冲到最前面，反倒把翻了 50 遍的两本神书活活挤进了储藏室。

这就是普通 LRU 最头疼的**偶发冷扫描污染**。

**LFU 缓存**（Least Frequently Used，最不经常使用）换了一套更看重长期口碑的淘汰规矩。系统给缓存里的每个键配一个访问频次计数器 `freq`，容量满的时候优先淘汰**访问次数最少**的那个键；如果好几个键的访问次数一样少，再按照 LRU 规矩把同频次里**最久没碰过**的那个踢出去。

按照 LFU 的规矩，两本冷门期刊的 `freq` 都是可怜的 `1`，而《算法手册》的 `freq` 高达 `50`。新书进来时，冷门期刊立刻原地出局，真正的高频热书稳坐钓鱼台。

## 为什么不用小根堆而要双哈希表加频次链表

很多同学第一反应是，既然每次要踢掉 `freq` 最小的键，那用一个 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（小根堆）按 `(freq, timestamp)` 排序不就行了吗？

用堆确实能跑通，但堆插入、调整和弹出都需要 $O(\log n)$ 时间。而大厂面试题 LeetCode 460 和高并发缓存引擎要求 `get` 与 `put` 必须达到严格 **$O(1)$**。

怎么在不做任何排序和堆调整的情况下，每一步都在 $O(1)$ 内精准抓到「频次最小且同频次里最老」的那个节点呢？答案藏在三件套的默契配合里。

第一件是 **`keyToNode` 哈希表**（`Map<key, Node>`），负责按 `key` 一步直达对应节点，每个节点身上挂着 `key`、`val` 和当前频次 `freq`。

第二件是 **`freqToList` 哈希表**（`Map<freq, DoublyList>`），把所有频次相同的节点按「桶」分组，每个频次桶里挂一条带头尾哨兵的 [双向链表](https://algo.codefather.cn/data/linear/doubly?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。同一频次里，刚访问过的节点插在链表头，最久没碰过的节点自然沉在链表尾，天然满足「同频次按 LRU 淘汰」。

第三件是一个极简却至关重要的整数变量 **`minFreq`**，实时记录当前整张缓存里非空链表的最小频次是多少。

| 核心操作 | 底层三件套联动动作 | 时间复杂度 |
| --- | --- | --- |
| `get(key)` | `keyToNode` 定位节点，将节点从旧频次链表摘下，挪到 `freq + 1` 链表头，按需更新 `minFreq` | $O(1)$ |
| `put` 更新旧键 | 修改 `node.val`，复用 `_touch(node)` 给频次加 1 并搬桶 | $O(1)$ |
| `put` 插入新键（未满） | 新建 `freq = 1` 节点挂入 `freqToList[1]` 头部，把 `minFreq` 直接设为 `1` | $O(1)$ |
| `put` 插入新键（已满） | 从 `freqToList[minFreq]` 尾部 $O(1)$ 踢掉最老节点并删 `keyToNode`，再插新键并设 `minFreq = 1` | $O(1)$ |
| 空间复杂度 | 两个哈希表与双向链表节点总数为缓存容量级别 | $O(\text{cap})$ |

**整套结构里没有任何排序和树高开销，把所有按频次晋升和淘汰的操作全部拆解成了常数级链表摘插。**

## 盯紧最容易写错的 minFreq 维护法则

手撕 LFU 缓存时，十个里有八个报错都栽在 `minFreq` 什么时候该变、什么时候不该变上。其实只要把下面这两条铁律刻进脑子里，你这辈子都不会写错。

![访问节点晋升 freq+1 并触发 minFreq 自动递增条件](../../../../assets/whiteboard/lfuCache-promote-zh.jpg)

第一条法则发生在**已有节点频次加 1**（也就是 `_touch(node)`）的时候。假设节点 `A` 原先的频次是 `oldFreq`，我们把它从 `freqToList[oldFreq]` 里摘出来，准备放进 `freqToList[oldFreq + 1]`。此时只需要检查一个条件，如果 `oldFreq === minFreq` **并且** `freqToList[oldFreq]` 在摘掉 `A` 之后变成了空链表，那就说明原本最低的那个档位彻底空了，必须立刻把 `minFreq` 递增成 `oldFreq + 1`（也就是 `minFreq++`）。只要旧链表里还剩哪怕 1 个兄弟节点，`minFreq` 就纹丝不动。

第二条法则发生在**插入一个全新键**的时候。新键刚进门，它的初始频次永远是 `1`。不管淘汰旧键之前的 `minFreq` 曾经涨到了 `5` 还是 `50`，只要新键一插进来，全场最低频次立刻铁定变成 `1`，所以直接赋值 `this.minFreq = 1` 就完事，根本不用费劲去遍历找新的最小值！

我们来拿容量为 `2` 的空缓存走一遍真实推演，亲眼验证这两条法则有多稳。

| 操作步骤 | 频次桶状态（桶号: 头 → 尾） | `minFreq` | 关键说明 |
| --- | --- | --- | --- |
| `put(1, 10)` | `1: [1]` | `1` | 新键入 `freq=1` 桶 |
| `put(2, 20)` | `1: [2, 1]` | `1` | `2` 比 `1` 更新，排在头部 |
| `get(1)` | `1: [2]`, `2: [1]` | `1` | `1` 升至 `freq=2`，`freq=1` 还有 `2`，`minFreq` 不变 |
| `put(3, 30)` | `1: [3]`, `2: [1]` | `1` | 满容！踢掉 `minFreq=1` 尾部 `2`，新键 `3` 进 `freq=1` |
| `get(3)` | `2: [3, 1]` | `2` | `3` 升至 `freq=2`，`freq=1` 变空，`minFreq` 升为 `2`！ |
| `put(4, 40)` | `1: [4]`, `2: [3]` | `1` | 满容！踢掉 `minFreq=2` 尾部最老的 `1`，新键 `4` 令 `minFreq=1` |

你仔细看第 5 步和第 6 步，第 5 步 `freq=1` 桶空了，`minFreq` 自动跳到 `2`；第 6 步满容淘汰时，直接精准抓到 `freq=2` 桶里更早访问过的尾部 `1` 踢掉，接着放进新键 `4` 并把 `minFreq` 拍回 `1`，严丝合缝。

## 真实生产系统里 LFU 怎么防历史热点赖着不走

标准 LFU 虽然挡住了偶发冷扫描，但在真实互联网业务里却藏着一个很现实的短板，叫做**历史热键僵化（Stale Hot Keys）**。

比如双十一零点某款秒杀爆品 10 分钟内被点击了 50 万次，活动一结束再也没人看了。但在朴素 LFU 里，它的计数器永远停在 `500000`，后面新上的爆品哪怕每分钟被点几千次，也要等好久才能追上它，导致这块过气僵尸数据赖在宝贵内存里赶不走。

工业界早就用「**随时间衰减**」彻底解决了这个难题。

**Redis 4.0+ 的 `allkeys-lfu`** 极其巧妙。它复用了对象头里原本给 LRU 用的 24 比特字段，拆成 16 比特记录上次衰减时间（分钟级）和 8 比特存一个「对数增长的 Morris 计数器」（最大只到 `255`，频次越高越难继续加 1，初始新键给 `5` 防止刚进来就被秒杀）。每当键被访问且距离上次衰减超过了 `lfu-decay-time` 分钟，Redis 会先把计数器按流逝时间往下扣减，让过气热点自动退潮。

在 **CDN 静态资源节点** 和 **数据库缓冲池** 里，工程师同样会定期把所有计数右移一位（相当于除以 2，即「指数衰老」），既保留长期热点记忆，又保证新晋爆款能迅速上位。

像我们在 [编程导航](https://www.codefather.cn) 做热门专栏与高频面试题缓存时，也会在网关和本地内存缓存里选用带衰减能力的 Caffeine（W-TinyLFU），兼顾突发热点响应速度和抗批量爬虫扫描能力。

## LFU 缓存和 LRU 缓存什么时候选哪一个

两者都是严格 $O(1)$ 的经典缓存策略，核心差异就是「看新鲜度还是看累计人气」。

如果你的业务热点切换飞快、数据具有明显的短时效性（比如新闻快讯、实时聊天上下文），选 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 简单直接、新内容能瞬间热起来。如果你的热点相对稳定且系统经常面临后台离线扫描、批量导出或恶意爬虫遍历（比如商品详情页、静态素材 CDN），选 LFU 或带衰减的 W-TinyLFU 命中率会高出一大截。想把所有对比指标一口气看透，可以直接跳转 [LRU 缓存 vs LFU 缓存深度对比](https://algo.codefather.cn/compare/lru-vs-lfu?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现严格 O(1) 的 LFU 缓存

写 LFU 代码最怕把所有指针逻辑全搅在一个大函数里，写完自己都看不懂。把双向链表封装成独立的 `DoublyList` 类（自带 `head` / `tail` 哨兵和 `size` 计数），外层 `LFUCache` 只需要组合 `keyToNode`、`freqToList` 和 `minFreq`，逻辑立马清清爽爽。注意还要专门处理面试常考的边界 `capacity === 0`！

#### 💻 双哈希表 + 频次链表实现严格 O(1) LFU 缓存

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict


class LFUNode:
    __slots__ = ("key", "val", "freq", "prev", "next")

    def __init__(self, key: int = 0, val: int = 0):
        self.key = key
        self.val = val
        self.freq = 1
        self.prev = None
        self.next = None


class DoublyList:
    def __init__(self):
        self.head = LFUNode()
        self.tail = LFUNode()
        self.head.next = self.tail
        self.tail.prev = self.head
        self.size = 0

    def add_first(self, node: LFUNode) -> None:
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node
        self.size += 1

    def remove(self, node: LFUNode) -> None:
        node.prev.next = node.next
        node.next.prev = node.prev
        self.size -= 1

    def pop_last(self) -> LFUNode | None:
        if self.size == 0:
            return None
        node = self.tail.prev
        self.remove(node)
        return node


class LFUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.min_freq = 0
        self.key_to_node: dict[int, LFUNode] = {}
        self.freq_to_list: dict[int, DoublyList] = defaultdict(DoublyList)

    def _touch(self, node: LFUNode) -> None:
        old_freq = node.freq
        old_list = self.freq_to_list[old_freq]
        old_list.remove(node)
        if old_freq == self.min_freq and old_list.size == 0:
            self.min_freq = old_freq + 1
        node.freq = old_freq + 1
        self.freq_to_list[node.freq].add_first(node)

    def get(self, key: int) -> int:
        node = self.key_to_node.get(key)
        if not node:
            return -1
        self._touch(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if self.capacity <= 0:
            return
        if key in self.key_to_node:
            node = self.key_to_node[key]
            node.val = value
            self._touch(node)
            return
        if len(self.key_to_node) == self.capacity:
            victim = self.freq_to_list[self.min_freq].pop_last()
            del self.key_to_node[victim.key]
        fresh = LFUNode(key, value)
        self.key_to_node[key] = fresh
        self.freq_to_list[1].add_first(fresh)
        self.min_freq = 1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class LFUNode {
  constructor(key = 0, val = 0) {
    this.key = key;
    this.val = val;
    this.freq = 1;
    this.prev = null;
    this.next = null;
  }
}

class DoublyList {
  constructor() {
    this.head = new LFUNode();
    this.tail = new LFUNode();
    this.head.next = this.tail;
    this.tail.prev = this.head;
    this.size = 0;
  }

  addFirst(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
    this.size++;
  }

  remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
    this.size--;
  }

  popLast() {
    if (this.size === 0) return null;
    const last = this.tail.prev;
    this.remove(last);
    return last;
  }
}

class LFUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.minFreq = 0;
    this.keyToNode = new Map();
    this.freqToList = new Map();
  }

  _getList(freq) {
    if (!this.freqToList.has(freq)) this.freqToList.set(freq, new DoublyList());
    return this.freqToList.get(freq);
  }

  _touch(node) {
    const oldFreq = node.freq;
    const oldList = this.freqToList.get(oldFreq);
    oldList.remove(node);
    // 只有原频次等于 minFreq 且原桶彻底空了，minFreq 才加 1
    if (oldFreq === this.minFreq && oldList.size === 0) {
      this.minFreq = oldFreq + 1;
    }
    node.freq = oldFreq + 1;
    this._getList(node.freq).addFirst(node);
  }

  get(key) {
    const node = this.keyToNode.get(key);
    if (!node) return -1;
    this._touch(node);
    return node.val;
  }

  put(key, value) {
    if (this.capacity <= 0) return;
    if (this.keyToNode.has(key)) {
      const node = this.keyToNode.get(key);
      node.val = value;
      this._touch(node);
      return;
    }
    if (this.keyToNode.size === this.capacity) {
      const victim = this.freqToList.get(this.minFreq).popLast();
      this.keyToNode.delete(victim.key);
    }
    const fresh = new LFUNode(key, value);
    this.keyToNode.set(key, fresh);
    this._getList(1).addFirst(fresh);
    this.minFreq = 1;
  }
}

// 运行 LeetCode 460 核心轨迹 + capacity=0 边界自测
const lfu = new LFUCache(2);
lfu.put(1, 10);
lfu.put(2, 20);
const a = lfu.get(1); // 10 (freq: 1->2, 2->1)
lfu.put(3, 30);       // 淘汰 freq=1 的 2
const b = lfu.get(2); // -1
const c = lfu.get(3); // 30 (freq: 1->2, 3->2, minFreq=2)
lfu.put(4, 40);       // 同频次 freq=2，淘汰更早用过的 1
const d = lfu.get(1); // -1
const e = lfu.get(3); // 30
const f = lfu.get(4); // 40
const zero = new LFUCache(0);
zero.put(9, 9);
console.log("轨迹输出:", [a, b, c, d, e, f], "零容量查询:", zero.get(9));
console.log(a === 10 && b === -1 && c === 30 && d === -1 && e === 30 && f === 40 && zero.get(9) === -1
  ? "✅ LFU 缓存严格 O(1) 频次晋升与同频 LRU 淘汰测试通过"
  : "❌ 检查 minFreq 或频次链表逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class LFUNode {
  freq = 1;
  prev: LFUNode | null = null;
  next: LFUNode | null = null;
  constructor(public key = 0, public val = 0) {}
}

class DoublyList {
  private head = new LFUNode();
  private tail = new LFUNode();
  public size = 0;

  constructor() {
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  addFirst(node: LFUNode): void {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next!.prev = node;
    this.head.next = node;
    this.size++;
  }

  remove(node: LFUNode): void {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
    this.size--;
  }

  popLast(): LFUNode | null {
    if (this.size === 0) return null;
    const last = this.tail.prev!;
    this.remove(last);
    return last;
  }
}

class LFUCache {
  private minFreq = 0;
  private keyToNode = new Map<number, LFUNode>();
  private freqToList = new Map<number, DoublyList>();

  constructor(private readonly capacity: number) {}

  private getList(freq: number): DoublyList {
    let list = this.freqToList.get(freq);
    if (!list) {
      list = new DoublyList();
      this.freqToList.set(freq, list);
    }
    return list;
  }

  private touch(node: LFUNode): void {
    const oldFreq = node.freq;
    const oldList = this.freqToList.get(oldFreq)!;
    oldList.remove(node);
    if (oldFreq === this.minFreq && oldList.size === 0) {
      this.minFreq = oldFreq + 1;
    }
    node.freq = oldFreq + 1;
    this.getList(node.freq).addFirst(node);
  }

  get(key: number): number {
    const node = this.keyToNode.get(key);
    if (!node) return -1;
    this.touch(node);
    return node.val;
  }

  put(key: number, value: number): void {
    if (this.capacity <= 0) return;
    const existing = this.keyToNode.get(key);
    if (existing) {
      existing.val = value;
      this.touch(existing);
      return;
    }
    if (this.keyToNode.size === this.capacity) {
      const victim = this.freqToList.get(this.minFreq)!.popLast()!;
      this.keyToNode.delete(victim.key);
    }
    const fresh = new LFUNode(key, value);
    this.keyToNode.set(key, fresh);
    this.getList(1).addFirst(fresh);
    this.minFreq = 1;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.HashMap;
import java.util.Map;

public class LFUCache {
    private static class Node {
        int key, val, freq = 1;
        Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }

    private static class DoublyList {
        final Node head = new Node(0, 0), tail = new Node(0, 0);
        int size = 0;
        DoublyList() { head.next = tail; tail.prev = head; }
        void addFirst(Node n) {
            n.next = head.next; n.prev = head;
            head.next.prev = n; head.next = n;
            size++;
        }
        void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; size--; }
        Node popLast() { Node last = tail.prev; remove(last); return last; }
    }

    private final int capacity;
    private int minFreq = 0;
    private final Map<Integer, Node> keyToNode = new HashMap<>();
    private final Map<Integer, DoublyList> freqToList = new HashMap<>();

    public LFUCache(int capacity) { this.capacity = capacity; }

    private void touch(Node node) {
        int oldFreq = node.freq;
        DoublyList oldList = freqToList.get(oldFreq);
        oldList.remove(node);
        if (oldFreq == minFreq && oldList.size == 0) minFreq = oldFreq + 1;
        node.freq = oldFreq + 1;
        freqToList.computeIfAbsent(node.freq, k -> new DoublyList()).addFirst(node);
    }

    public int get(int key) {
        Node node = keyToNode.get(key);
        if (node == null) return -1;
        touch(node);
        return node.val;
    }

    public void put(int key, int value) {
        if (capacity <= 0) return;
        Node node = keyToNode.get(key);
        if (node != null) {
            node.val = value;
            touch(node);
            return;
        }
        if (keyToNode.size() == capacity) {
            Node victim = freqToList.get(minFreq).popLast();
            keyToNode.remove(victim.key);
        }
        Node fresh = new Node(key, value);
        keyToNode.put(key, fresh);
        freqToList.computeIfAbsent(1, k -> new DoublyList()).addFirst(fresh);
        minFreq = 1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <list>
#include <unordered_map>

class LFUCache {
    struct Node { int key, val, freq; };
    int capacity, minFreq = 0;
    std::unordered_map<int, std::list<Node>> freqToList;
    std::unordered_map<int, std::list<Node>::iterator> keyToIter;

    void touch(std::list<Node>::iterator it) {
        int k = it->key, v = it->val, f = it->freq;
        freqToList[f].erase(it);
        if (f == minFreq && freqToList[f].empty()) minFreq = f + 1;
        freqToList[f + 1].push_front({k, v, f + 1});
        keyToIter[k] = freqToList[f + 1].begin();
    }

public:
    explicit LFUCache(int cap) : capacity(cap) {}

    int get(int key) {
        auto it = keyToIter.find(key);
        if (it == keyToIter.end()) return -1;
        int val = it->second->val;
        touch(it->second);
        return val;
    }

    void put(int key, int value) {
        if (capacity <= 0) return;
        auto it = keyToIter.find(key);
        if (it != keyToIter.end()) {
            it->second->val = value;
            touch(it->second);
            return;
        }
        if (static_cast<int>(keyToIter.size()) == capacity) {
            auto victim = freqToList[minFreq].back();
            keyToIter.erase(victim.key);
            freqToList[minFreq].pop_back();
        }
        freqToList[1].push_front({key, value, 1});
        keyToIter[key] = freqToList[1].begin();
        minFreq = 1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type lfuNode struct {
	key, val, freq int
	prev, next     *lfuNode
}

type lfuList struct {
	head, tail *lfuNode
	size       int
}

func newLFUList() *lfuList {
	h, t := &lfuNode{}, &lfuNode{}
	h.next, t.prev = t, h
	return &lfuList{head: h, tail: t}
}

func (l *lfuList) addFirst(n *lfuNode) {
	n.next, n.prev = l.head.next, l.head
	l.head.next.prev = n
	l.head.next = n
	l.size++
}

func (l *lfuList) remove(n *lfuNode) {
	n.prev.next = n.next
	n.next.prev = n.prev
	l.size--
}

func (l *lfuList) popLast() *lfuNode {
	last := l.tail.prev
	l.remove(last)
	return last
}

type LFUCache struct {
	cap        int
	minFreq    int
	keyToNode  map[int]*lfuNode
	freqToList map[int]*lfuList
}

func NewLFUCache(capacity int) *LFUCache {
	return &LFUCache{
		cap:        capacity,
		keyToNode:  make(map[int]*lfuNode, capacity),
		freqToList: make(map[int]*lfuList),
	}
}

func (c *LFUCache) listFor(freq int) *lfuList {
	l, ok := c.freqToList[freq]
	if !ok {
		l = newLFUList()
		c.freqToList[freq] = l
	}
	return l
}

func (c *LFUCache) touch(n *lfuNode) {
	oldFreq := n.freq
	oldList := c.freqToList[oldFreq]
	oldList.remove(n)
	if oldFreq == c.minFreq && oldList.size == 0 {
		c.minFreq = oldFreq + 1
	}
	n.freq++
	c.listFor(n.freq).addFirst(n)
}

func (c *LFUCache) Get(key int) int {
	n, ok := c.keyToNode[key]
	if !ok {
		return -1
	}
	c.touch(n)
	return n.val
}

func (c *LFUCache) Put(key, value int) {
	if c.cap <= 0 {
		return
	}
	if n, ok := c.keyToNode[key]; ok {
		n.val = value
		c.touch(n)
		return
	}
	if len(c.keyToNode) == c.cap {
		victim := c.freqToList[c.minFreq].popLast()
		delete(c.keyToNode, victim.key)
	}
	fresh := &lfuNode{key: key, val: value, freq: 1}
	c.keyToNode[key] = fresh
	c.listFor(1).addFirst(fresh)
	c.minFreq = 1
}
```

</details>


点击上面 JavaScript 标签页里的「运行代码」，可以直接跑通 LeetCode 460 全套核心用例，验证同频次 LRU 淘汰、`minFreq` 自动抬升和容量为 0 边界保护。

## 常见变种与下一步学习路线

除了基础 LFU，工程界最常落地的是 **LFU-Aging（带周期衰减的 LFU）**、**Redis 概率对数 LFU**，以及把小窗口 LRU 与衰减频次草图合二为一的 **W-TinyLFU（Java Caffeine）**。

单机缓存的两大王牌 LRU 和 LFU 都已经收入囊中，接下来该把视野拉升到**分布式多机集群**了。

当单台 Redis 装不下百亿级缓存、必须横拆到几十台缓存服务器上时，普通的 `hash(key) % N` 取模路由在加减机器时会引发灾难级缓存雪崩。下一步马上攻克 [一致性哈希](https://algo.codefather.cn/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看大厂分布式缓存集群是怎么靠「哈希环 + 虚拟节点」把扩缩容迁移量压到极致的！同时别忘了把 [LRU 缓存（LeetCode 146）](https://algo.codefather.cn/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 LeetCode 460 对比着各手写一遍巩固手感。

## 配套 LeetCode 真题

- [#460 LFU 缓存](https://leetcode.cn/problems/lfu-cache/) (Hard)
- [#146 LRU 缓存](https://leetcode.cn/problems/lru-cache/) (Medium)
- [#432 全 O(1) 的数据结构](https://leetcode.cn/problems/all-oone-data-structure/) (Hard)
- [#347 前 K 个高频元素](https://leetcode.cn/problems/top-k-frequent-elements/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么 LFU 缓存的 freqToList 里每个桶要放双向链表，不能放普通数组或单向链表？**

当 get(key) 命中某个节点时，我们需要立刻把该节点从旧频次桶正中间摘除，再放进新频次桶头部，且满容时要从最小频次桶尾部弹出最老节点。只有双向链表能在持有节点引用的前提下把「原地摘除」「插头」「删尾」全部做到严格 O(1)。

**Q: LFU 缓存中如果只删掉普通键（支持 delete 接口），minFreq 会不会失效？**

会！标准 LeetCode 460 没有任意键删除接口，所以 minFreq 每次只会加 1 或重置为 1。如果业务需要支持任意 delete(key) 恰好删空了 minFreq 桶且没有节点升到 minFreq + 1，就需要把所有非空频次桶也串成一条有序双向链表（类似 LeetCode 432 全 O(1) 数据结构），删空时直接取下一个非空频次桶即可依然保持 O(1)。

**Q: Caffeine 的 W-TinyLFU 为什么比传统 LRU 和传统 LFU 命中率都高？**

W-TinyLFU 在主缓存前加了一个占总容量 1% 的 Window LRU 缓冲区接住突发新热点，并用极省内存的 4-bit Count-Min Sketch 记录历史频次并周期减半衰减。新晋候选者只有估算频次打赢主缓存淘汰受害者才能晋升，兼得了 LRU 的敏锐度和 LFU 的抗扫描能力。

**Q: 为什么 Redis 的 LFU 计数器最大只到 255，不怕大流量直接溢出吗？**

Redis 并没有每次访问都死板地把计数加 1，而是用了概率型对数递增（Morris Counter）：当前计数值越大，再次访问时触发 +1 的概率就越低（受 lfu-log-factor 控制）。默认配置下，要让计数器涨到满值 255 大约需要上百万次访问，仅用 1 字节就能精准区分千级、万级和百万级热度。

**Q: 面试被问到 LeetCode 460 LFU 缓存，怎么在 20 分钟内稳妥写完不写乱？**

秘诀是先抽出完全独立的 Node 和 DoublyList（只写 addFirst、remove、popLast 三个 4 行小方法），再在 LFUCache 里把核心的频次升级抽成单独的 _touch(node) 方法。这样 get 只有 4 行，put 更新分支直接调 _touch，整篇代码模块化极高，几乎不可能写串指针。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

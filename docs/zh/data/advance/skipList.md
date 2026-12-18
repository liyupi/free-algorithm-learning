# 跳表 (Skip List)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

跳表（Skip List）是在普通有序链表之上叠加多层随机索引快车道的概率型数据结构。它不需要像红黑树那样维护复杂的旋转和变色规则，单靠抛硬币随机决定节点层高，就能把查找、插入和删除的平均耗时稳定控制在 $O(\log n)$。

工业界高频使用的 Redis 有序集合（ZSet）、LevelDB 与 RocksDB 内存表，以及 Java 高并发容器 `ConcurrentSkipListMap`，底层全都在用跳表扛起有序检索与区间扫描。

刚接触跳表的同学，先记住「底层全站停靠、高层跨站直达」这条地铁快慢线直觉。只要脑海里浮现出逐层下楼梯的画面，你就能顺滑看懂查找路径、前驱数组和 Redis 为什么选中它。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高级数据结构 | `O(log n)` | `O(n)` | `O(log n)` |

![跳表 Whiteboard Diagram](../../../../assets/whiteboard/skipList-zh.jpg)

## 从地铁快慢线认清跳表

鱼皮平时坐地铁去科技园参加技术交流，沿线一共 `32` 个站点按顺序排成一条直线。如果这条线只有站站停的普通慢车，从第 `1` 站坐到第 `28` 站就得老老实实挨个停靠，赶时间的时候能把人急坏。

![在三层跳表中查找 19 的逐层跳跃与遇大下沉轨迹](../../../../assets/whiteboard/skipList-express-search-zh.jpg)

计算机里的有序[单向链表](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)碰到的正是这个尴尬局面。同样存着已经排好序的 100 万条数据，连续的[数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)靠[二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)只要 20 次比较就能命中目标，可数组往中间插一条数据要大面积搬移元素；单向链表插入删除倒是很轻快，偏偏没法一步跳到正中间，查找只能从头往后一步一步挪，耗时 $O(n)$。

为了同时拥有链表的灵活插删和二分查找的飞跃速度，计算机科学家 William Pugh 在 1990 年提出了**跳表（Skip List）**。它的灵感和地铁快慢线如出一辙。

最底下的第 `0` 层保留完整的有序链表，所有元素一站不落地排好队。设计师接着往上抽出部分核心站点连成第 `1` 层快线，再从第 `1` 层里挑出少数枢纽站连成第 `2` 层特快线，逐层叠成一座金字塔。

查找目标时，你先坐上最顶层的特快线大步往右飞。每次出发前先朝右边瞄一眼下一站的值，只要还没超过目标就直接坐过去；眼看下一站要坐过头了，立刻下楼梯换乘低一层的列车继续往右找，一路下到第 `0` 层就能精准停在目标门口。

我们拿一组具体数字亲手走一遍。假设第 `0` 层有序存着 `3 -> 7 -> 11 -> 19 -> 25 -> 30`，第 `1` 层抽了 `3 -> 11 -> 25`，第 `2` 层抽了 `3 -> 25`，现在要查找目标 `19`，从头节点顺着最高层出发。

| 步骤 | 当前所在层与节点 | 往右偷看下一站 | 与目标 `19` 比较 | 执行动作 |
| --- | --- | --- | --- | --- |
| 第 1 步 | 第 `2` 层 `head` | `3` | `3 < 19` | 往右跳到第 `2` 层的 `3` |
| 第 2 步 | 第 `2` 层 `3` | `25` | `25 > 19` | 会过站，下楼梯到第 `1` 层的 `3` |
| 第 3 步 | 第 `1` 层 `3` | `11` | `11 < 19` | 往右跳到第 `1` 层的 `11` |
| 第 4 步 | 第 `1` 层 `11` | `25` | `25 > 19` | 会过站，下楼梯到第 `0` 层的 `11` |
| 第 5 步 | 第 `0` 层 `11` | `19` | `19 === 19` | 往右一步精准命中 `19` |

原本在底层要走 4 步才能摸到，数据扩大到百万级时，每上一层都能跨越成倍的节点，平均只要二十来步就能稳稳落点。

## 抛硬币建索引与 Redis 概率密码

看到这里你一定会好奇，新插入一个节点时，程序怎么决定它到底该修到第几层呢？

要是死板地规定「每间隔 2 个节点必须提拔 1 个到上一层」，那只要你在链表头部插入一个新元素，后面所有节点的奇偶位置全乱套了，为了维持严格间隔还得把整座索引推倒重修，插删立刻退化成 $O(n)$。

跳表的解法非常潇洒，彻底放弃刻板的严格对称，改用**抛硬币（概率晋升）**。

每个新节点必定先落在第 `0` 层，接着循环抛一枚带概率 $p$ 的硬币。只要随机数小于 $p$ 且还没撞到最大层高上限，就给它加盖一层索引再抛一次；一旦没命中就立刻收手。这种看似随缘的策略在统计上会让每一层节点数近似按比例 $p$ 递减，不需要做一次旋转，整座索引就自然维持在 $O(\log n)$ 的健康高度。

在工程调优里，概率因子 $p$ 藏着一个大厂面试高频考点。教科书常把 $p$ 设为 `0.5`，而 **Redis 的有序集合 `ZSet` 专门把晋升概率 `ZSKIPLIST_P` 设成了 `0.25`，并把最大层高上限 `ZSKIPLIST_MAXLEVEL` 设为 `32`**。

为什么要改成 `0.25` 呢？算一笔内存账立刻就懂了。在几何分布下，每个节点平均拥有的前进指针数量等于下面这条公式。

$$\mathbb{E}[\text{层高}] = \frac{1}{1 - p}$$

当 $p = 0.5$ 时，平均每个节点要占 `2.0` 个指针槽位；而当 $p = 0.25$ 时，平均每个节点只占 `1.33` 个指针槽位，实打实省掉了一大块内存开销！至于查询比较次数，虽然单层往右多看了一两眼，但总层高变矮了，实战耗时几乎与 $p = 0.5$ 持平，而且树矮了之后对 CPU 缓存反而更友好。至于 32 层上限，按每层收缩 4 倍估算，足以轻松容纳 $4^{32} = 2^{64}$ 个元素，地球上任何单机内存都装不到顶。

执行插入和删除时，跳表会顺手带一个长度为 `MAX_LEVEL` 的 `update` 数组，记录下每一层「最靠右且严格小于目标值的前驱节点」。找到位置后，插入只需把新节点从 `0` 到 `newLevel - 1` 逐层接进 `update[i]` 后面；删除则把 `update[i].forward[i]` 绕过目标节点，如果删完导致最顶层变空，再顺手把跳表当前有效高度 `level` 往下调低即可。

| 核心操作 | 平均时间复杂度 | 最坏时间复杂度 | 核心机制说明 |
| --- | --- | --- | --- |
| 按值查找 `search` | $O(\log n)$ | $O(n)$（概率趋近于零） | 从最高层向右跳跃、遇大下沉 |
| 插入节点 `insert` | $O(\log n)$ | $O(n)$ | 记录各层前驱 `update[]` + 随机定层高 |
| 删除节点 `erase` | $O(\log n)$ | $O(n)$ | 各层前驱绕过目标并清理空顶层 |
| 范围遍历 `[L, R]` | $O(\log n + k)$ | $O(n)$ | 定位起点后沿第 0 层顺序走 $k$ 步 |
| 查排名 / 第 K 名 | $O(\log n)$ | $O(n)$ | 在每条前进指针上维护跨度 `span` |
| 空间复杂度 | $O(n)$ | $O(n \log n)$ | $p = 0.25$ 时平均每节点仅 1.33 个指针 |

## 大厂系统里跳表在干什么

跳表绝对不是停留在论文里的玩具，你在后端面试里天天背的几个明星中间件，心脏部位跳动的都是跳表。

最家喻户晓的就是 **Redis 的有序集合（ZSet）**。像游戏实时战力榜、[面试鸭](https://www.mianshiya.com)的刷题活跃度排行榜、订单超时延迟队列，背后几乎都在用 Redis ZSet。Redis 还在跳表每条前进指针上额外存了一个 `span`（跨度）字段，专门记录这一跳跨过了底层几个节点。查找时顺手把沿途跨度加起来，`ZRANK`（查你是全站第几名）能在 $O(\log n)$ 瞬间算出来，`ZRANGE`（拉取第 10 到 30 名）只要定位第 10 名再顺着第 0 层往右走 20 步就完事了。同时 Redis 外层配了一张[哈希表](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，让按用户 ID 查分数的 `ZSCORE` 直接做到 $O(1)$。

在 KV 存储引擎领域，**LevelDB 和 RocksDB 的内存表（MemTable）**同样把跳表当主力。LSM-Tree 架构收到海量高并发随机写请求时，不会傻傻地直接去磁盘随机改写，而是先把键值对按序写进内存里的跳表，等内存表攒满几兆后，顺着第 0 层天然有序地整块刷盘变成不可变文件（SSTable）。选跳表可以轻松做成单写多读的无锁结构，写入吞吐极高。

到了 Java 并发包，大名鼎鼎的 **`ConcurrentSkipListMap`** 也是跳表的代表作。普通 `TreeMap` 底层是[红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，多线程写入时一次旋转可能牵动上层整棵子树，想做到细粒度无锁并发难如登天。跳表插入删除只改动局部相邻的几根 `forward` 指针，配合底层 CAS 原子指令就能扛住高并发多线程有序读写。

在全文搜索引擎 Apache Lucene 的倒排索引里，也会在超长有序文档编号列表上叠加跳表索引。当你同时搜索「算法」和「面试」两个词求文档交集时，指针可以直接借道跳表跨过几万个不匹配的编号，把检索延迟压到毫秒级。

## 跳表和红黑树 B+ 树怎么选

大厂后端面试官最爱追问一道经典对比题，既然跳表和红黑树都是 $O(\log n)$ 有序结构，Redis 为什么选跳表做 ZSet，没选红黑树呢？

Redis 作者 Antirez 曾亲自给过三条特别务实的工程理由。

第一，做 `ZRANGE` 范围查询时，跳表找到左边界后直接顺着第 0 层链表一路往右读就行，代码干净又缓存友好，红黑树还得写中序后继回溯逻辑。第二，跳表的实现和调试难度比红黑树低了一大截，没有左旋、右旋和五条着色不变量折腾人，加上 `span` 跨度扩展排名功能也顺手得多。第三，通过调节概率参数 $p$，工程师可以在内存占用和查询速度之间自由做权衡，而且以后若要改并发锁也远比平衡树轻松。想看两者的逐项拆解，推荐顺手阅读 [跳表 vs 红黑树深度对比](https://algo.codefather.cn/compare/skip-list-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

那如果再拿跳表和 MySQL InnoDB 用的 [B+ 树](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 对比呢？记住一条分水岭就绝不会混。**跳表是纯内存王者，B+ 树是磁盘王者。** B+ 树把上千个键紧挨着塞进一个 16 KB 磁盘页里，把千万级数据的树高压到只有 3 层，目的是把昂贵的磁盘 I/O 次数降到最低；而跳表每个节点分散在内存里靠指针跳跃，如果在磁盘上跳二十几次早就卡死了，只有在纯内存数据库和引擎缓存里它才如鱼得水。

## 动手实现基础跳表与排行榜跳表

只听「抛硬币、快慢线」还不够踏实，自己把跳表的查找、前驱记录 `update[]`、指针缝合以及 Redis 同款的 `span` 跨度计算亲手敲出来，你面对任何跳表面试题都能对答如流。

![跳表前进指针上的跨度 span 如何累加算出 O(log n) 排名](../../../../assets/whiteboard/skipList-span-rank-zh.jpg)

### 1、先写一个标准基础跳表

我们先实现一个和 Redis 参数对齐的基础有序跳表 `BasicSkipList`，采用 `P = 0.25`、`MAX_LEVEL = 16`，完整支持 `search`、`insert` 和 `erase`。重点盯紧循环里的 `update[i] = curr` 这一行，它负责在每层下楼梯之前把「最靠右且小于目标的落脚点」记下来，供后面接指针或摘指针使用。

#### 💻 标准基础跳表（BasicSkipList）

<details open>
<summary><b>Python</b></summary>

```python
import random


class SkipNode:
    __slots__ = ("val", "forward")

    def __init__(self, val: float, level: int):
        self.val = val
        self.forward = [None] * level


class BasicSkipList:
    def __init__(self, max_level: int = 16, p: float = 0.25):
        self.max_level = max_level
        self.p = p
        self.level = 1
        self.head = SkipNode(float("-inf"), max_level)

    def _random_level(self) -> int:
        lvl = 1
        while random.random() < self.p and lvl < self.max_level:
            lvl += 1
        return lvl

    def search(self, target: int) -> bool:
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < target:
                curr = curr.forward[i]
        curr = curr.forward[0]
        return curr is not None and curr.val == target

    def insert(self, val: int) -> bool:
        update = [None] * self.max_level
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < val:
                curr = curr.forward[i]
            update[i] = curr

        if curr.forward[0] is not None and curr.forward[0].val == val:
            return False

        new_level = self._random_level()
        if new_level > self.level:
            for i in range(self.level, new_level):
                update[i] = self.head
            self.level = new_level

        node = SkipNode(val, new_level)
        for i in range(new_level):
            node.forward[i] = update[i].forward[i]
            update[i].forward[i] = node
        return True

    def erase(self, val: int) -> bool:
        update = [None] * self.max_level
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < val:
                curr = curr.forward[i]
            update[i] = curr

        target = curr.forward[0]
        if target is None or target.val != val:
            return False

        for i in range(self.level):
            if update[i].forward[i] is not target:
                break
            update[i].forward[i] = target.forward[i]

        while self.level > 1 and self.head.forward[self.level - 1] is None:
            self.level -= 1
        return True


if __name__ == "__main__":
    sl = BasicSkipList()
    for x in [19, 3, 25, 7, 30, 11]:
        sl.insert(x)
    assert sl.search(19) and sl.erase(11) and not sl.search(11)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class SkipNode {
  constructor(val, level) {
    this.val = val;
    this.forward = new Array(level).fill(null);
  }
}

class BasicSkipList {
  constructor(maxLevel = 16, p = 0.25) {
    this.maxLevel = maxLevel;
    this.p = p; // Redis 同款晋升概率 0.25
    this.level = 1;
    this.head = new SkipNode(-Infinity, maxLevel);
  }

  _randomLevel() {
    let lvl = 1;
    while (Math.random() < this.p && lvl < this.maxLevel) {
      lvl++;
    }
    return lvl;
  }

  // O(log n) 期望查找：高层快跳、遇大下沉
  search(target) {
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < target) {
        curr = curr.forward[i];
      }
    }
    curr = curr.forward[0];
    return curr !== null && curr.val === target;
  }

  // O(log n) 期望插入（去重集合语义）
  insert(val) {
    const update = new Array(this.maxLevel).fill(null);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < val) {
        curr = curr.forward[i];
      }
      update[i] = curr;
    }

    const next = curr.forward[0];
    if (next !== null && next.val === val) return false;

    const newLevel = this._randomLevel();
    if (newLevel > this.level) {
      for (let i = this.level; i < newLevel; i++) {
        update[i] = this.head;
      }
      this.level = newLevel;
    }

    const node = new SkipNode(val, newLevel);
    for (let i = 0; i < newLevel; i++) {
      node.forward[i] = update[i].forward[i];
      update[i].forward[i] = node;
    }
    return true;
  }

  // O(log n) 期望删除，并回收变空的最高层
  erase(val) {
    const update = new Array(this.maxLevel).fill(null);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < val) {
        curr = curr.forward[i];
      }
      update[i] = curr;
    }

    const target = curr.forward[0];
    if (target === null || target.val !== val) return false;

    for (let i = 0; i < this.level; i++) {
      if (update[i].forward[i] !== target) break;
      update[i].forward[i] = target.forward[i];
    }
    while (this.level > 1 && this.head.forward[this.level - 1] === null) {
      this.level--;
    }
    return true;
  }

  toArray() {
    const res = [];
    let curr = this.head.forward[0];
    while (curr !== null) {
      res.push(curr.val);
      curr = curr.forward[0];
    }
    return res;
  }
}

// 运行演示与自测
const sl = new BasicSkipList();
[19, 3, 25, 7, 30, 11].forEach((v) => sl.insert(v));
console.log("插入后有序序列:", sl.toArray(), "当前层高:", sl.level);
console.log("查找 19:", sl.search(19), "查找 15:", sl.search(15));
sl.erase(11);
sl.erase(30);
console.log("删除 11 和 30 后:", sl.toArray());
const ok = sl.search(19) && !sl.search(11) && JSON.stringify(sl.toArray()) === "[3,7,19,25]";
console.log(ok ? "✅ 基础跳表查插删自测全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class SkipNode {
  forward: (SkipNode | null)[];
  constructor(public val: number, level: number) {
    this.forward = new Array<SkipNode | null>(level).fill(null);
  }
}

export class BasicSkipList {
  private level = 1;
  private head: SkipNode;

  constructor(private readonly maxLevel = 16, private readonly p = 0.25) {
    this.head = new SkipNode(Number.NEGATIVE_INFINITY, maxLevel);
  }

  private randomLevel(): number {
    let lvl = 1;
    while (Math.random() < this.p && lvl < this.maxLevel) lvl++;
    return lvl;
  }

  search(target: number): boolean {
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < target) {
        curr = curr.forward[i]!;
      }
    }
    const cand = curr.forward[0];
    return cand !== null && cand.val === target;
  }

  insert(val: number): boolean {
    const update = new Array<SkipNode>(this.maxLevel);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < val) {
        curr = curr.forward[i]!;
      }
      update[i] = curr;
    }
    if (curr.forward[0] && curr.forward[0]!.val === val) return false;

    const newLevel = this.randomLevel();
    if (newLevel > this.level) {
      for (let i = this.level; i < newLevel; i++) update[i] = this.head;
      this.level = newLevel;
    }
    const node = new SkipNode(val, newLevel);
    for (let i = 0; i < newLevel; i++) {
      node.forward[i] = update[i].forward[i];
      update[i].forward[i] = node;
    }
    return true;
  }

  erase(val: number): boolean {
    const update = new Array<SkipNode>(this.maxLevel);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < val) {
        curr = curr.forward[i]!;
      }
      update[i] = curr;
    }
    const target = curr.forward[0];
    if (!target || target.val !== val) return false;

    for (let i = 0; i < this.level; i++) {
      if (update[i].forward[i] !== target) break;
      update[i].forward[i] = target.forward[i];
    }
    while (this.level > 1 && this.head.forward[this.level - 1] === null) {
      this.level--;
    }
    return true;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Random;

public class BasicSkipList {
    private static final int MAX_LEVEL = 16;
    private static final double P = 0.25;

    private static class Node {
        int val;
        Node[] forward;
        Node(int val, int level) {
            this.val = val;
            this.forward = new Node[level];
        }
    }

    private final Node head = new Node(Integer.MIN_VALUE, MAX_LEVEL);
    private final Random rand = new Random();
    private int level = 1;

    private int randomLevel() {
        int lvl = 1;
        while (rand.nextDouble() < P && lvl < MAX_LEVEL) lvl++;
        return lvl;
    }

    public boolean search(int target) {
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < target) {
                curr = curr.forward[i];
            }
        }
        curr = curr.forward[0];
        return curr != null && curr.val == target;
    }

    public boolean insert(int val) {
        Node[] update = new Node[MAX_LEVEL];
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < val) {
                curr = curr.forward[i];
            }
            update[i] = curr;
        }
        if (curr.forward[0] != null && curr.forward[0].val == val) return false;

        int newLevel = randomLevel();
        if (newLevel > level) {
            for (int i = level; i < newLevel; i++) update[i] = head;
            level = newLevel;
        }
        Node node = new Node(val, newLevel);
        for (int i = 0; i < newLevel; i++) {
            node.forward[i] = update[i].forward[i];
            update[i].forward[i] = node;
        }
        return true;
    }

    public boolean erase(int val) {
        Node[] update = new Node[MAX_LEVEL];
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < val) {
                curr = curr.forward[i];
            }
            update[i] = curr;
        }
        Node target = curr.forward[0];
        if (target == null || target.val != val) return false;

        for (int i = 0; i < level; i++) {
            if (update[i].forward[i] != target) break;
            update[i].forward[i] = target.forward[i];
        }
        while (level > 1 && head.forward[level - 1] == null) level--;
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <climits>
#include <random>
#include <vector>

class BasicSkipList {
    static constexpr int MAX_LEVEL = 16;
    static constexpr double P = 0.25;

    struct Node {
        int val;
        std::vector<Node*> forward;
        Node(int v, int lvl) : val(v), forward(lvl, nullptr) {}
    };

    Node* head;
    int level = 1;
    std::mt19937 rng{std::random_device{}()};
    std::uniform_real_distribution<double> dist{0.0, 1.0};

    int randomLevel() {
        int lvl = 1;
        while (dist(rng) < P && lvl < MAX_LEVEL) ++lvl;
        return lvl;
    }

public:
    BasicSkipList() : head(new Node(INT_MIN, MAX_LEVEL)) {}

    ~BasicSkipList() {
        Node* curr = head;
        while (curr) {
            Node* nxt = curr->forward[0];
            delete curr;
            curr = nxt;
        }
    }

    bool search(int target) const {
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < target) {
                curr = curr->forward[i];
            }
        }
        curr = curr->forward[0];
        return curr && curr->val == target;
    }

    bool insert(int val) {
        std::vector<Node*> update(MAX_LEVEL, nullptr);
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < val) {
                curr = curr->forward[i];
            }
            update[i] = curr;
        }
        if (curr->forward[0] && curr->forward[0]->val == val) return false;

        int newLevel = randomLevel();
        if (newLevel > level) {
            for (int i = level; i < newLevel; ++i) update[i] = head;
            level = newLevel;
        }
        Node* node = new Node(val, newLevel);
        for (int i = 0; i < newLevel; ++i) {
            node->forward[i] = update[i]->forward[i];
            update[i]->forward[i] = node;
        }
        return true;
    }

    bool erase(int val) {
        std::vector<Node*> update(MAX_LEVEL, nullptr);
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < val) {
                curr = curr->forward[i];
            }
            update[i] = curr;
        }
        Node* target = curr->forward[0];
        if (!target || target->val != val) return false;

        for (int i = 0; i < level; ++i) {
            if (update[i]->forward[i] != target) break;
            update[i]->forward[i] = target->forward[i];
        }
        delete target;
        while (level > 1 && head->forward[level - 1] == nullptr) --level;
        return true;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"math"
	"math/rand"
)

const (
	maxLevel = 16
	prob     = 0.25
)

type skipNode struct {
	val     int
	forward []*skipNode
}

type BasicSkipList struct {
	head  *skipNode
	level int
}

func NewBasicSkipList() *BasicSkipList {
	return &BasicSkipList{
		head:  &skipNode{val: math.MinInt, forward: make([]*skipNode, maxLevel)},
		level: 1,
	}
}

func randomLevel() int {
	lvl := 1
	for rand.Float64() < prob && lvl < maxLevel {
		lvl++
	}
	return lvl
}

func (s *BasicSkipList) Search(target int) bool {
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < target {
			curr = curr.forward[i]
		}
	}
	curr = curr.forward[0]
	return curr != nil && curr.val == target
}

func (s *BasicSkipList) Insert(val int) bool {
	update := make([]*skipNode, maxLevel)
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < val {
			curr = curr.forward[i]
		}
		update[i] = curr
	}
	if curr.forward[0] != nil && curr.forward[0].val == val {
		return false
	}
	newLvl := randomLevel()
	if newLvl > s.level {
		for i := s.level; i < newLvl; i++ {
			update[i] = s.head
		}
		s.level = newLvl
	}
	node := &skipNode{val: val, forward: make([]*skipNode, newLvl)}
	for i := 0; i < newLvl; i++ {
		node.forward[i] = update[i].forward[i]
		update[i].forward[i] = node
	}
	return true
}

func (s *BasicSkipList) Erase(val int) bool {
	update := make([]*skipNode, maxLevel)
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < val {
			curr = curr.forward[i]
		}
		update[i] = curr
	}
	target := curr.forward[0]
	if target == nil || target.val != val {
		return false
	}
	for i := 0; i < s.level; i++ {
		if update[i].forward[i] != target {
			break
		}
		update[i].forward[i] = target.forward[i]
	}
	for s.level > 1 && s.head.forward[s.level-1] == nil {
		s.level--
	}
	return true
}
```

</details>


跑完上面的基础版，你会发现整套核心逻辑其实不到 90 行代码，比起动辄三四百行的红黑树旋转变色确实清爽太多。

### 2、进阶加上跨度与范围排名查询

想真正体会 Redis ZSet 的灵魂，我们再给跳表每层节点加上 `span`（跨度）数组，打造一个支持排名与区间查询的 `RankedSkipList`。

维护跨度的秘诀只有两条规则。插入新节点时，先把每层走过的累加名次记在 `rank[i]` 里，新节点接进第 `i` 层后，前驱 `update[i]` 到新节点的距离正好是 `rank[0] - rank[i] + 1`，新节点继承剩下的跨度；至于比新节点还高的那些层，因为新节点插在它们脚下，对应前驱 `update[i]` 的跨度直接加 `1`。删除节点时把这两步反过来扣掉就行。

#### 💻 Redis ZSet 风格带跨度排行榜跳表（RankedSkipList）

<details open>
<summary><b>Python</b></summary>

```python
import random
from typing import List, Optional


class RankedNode:
    __slots__ = ("val", "forward", "span")

    def __init__(self, val: float, level: int):
        self.val = val
        self.forward = [None] * level
        self.span = [0] * level


class RankedSkipList:
    def __init__(self, max_level: int = 16, p: float = 0.25):
        self.max_level = max_level
        self.p = p
        self.level = 1
        self.length = 0
        self.head = RankedNode(float("-inf"), max_level)

    def _random_level(self) -> int:
        lvl = 1
        while random.random() < self.p and lvl < self.max_level:
            lvl += 1
        return lvl

    def insert(self, val: int) -> bool:
        update = [None] * self.max_level
        rank = [0] * self.max_level
        curr = self.head

        for i in range(self.level - 1, -1, -1):
            rank[i] = 0 if i == self.level - 1 else rank[i + 1]
            while curr.forward[i] is not None and curr.forward[i].val < val:
                rank[i] += curr.span[i]
                curr = curr.forward[i]
            update[i] = curr

        if curr.forward[0] is not None and curr.forward[0].val == val:
            return False

        new_level = self._random_level()
        if new_level > self.level:
            for i in range(self.level, new_level):
                rank[i] = 0
                update[i] = self.head
                update[i].span[i] = self.length
            self.level = new_level

        node = RankedNode(val, new_level)
        for i in range(new_level):
            node.forward[i] = update[i].forward[i]
            update[i].forward[i] = node
            node.span[i] = update[i].span[i] - (rank[0] - rank[i])
            update[i].span[i] = rank[0] - rank[i] + 1
        for i in range(new_level, self.level):
            update[i].span[i] += 1
        self.length += 1
        return True

    def erase(self, val: int) -> bool:
        update = [None] * self.max_level
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < val:
                curr = curr.forward[i]
            update[i] = curr

        target = curr.forward[0]
        if target is None or target.val != val:
            return False

        for i in range(self.level):
            if update[i].forward[i] is target:
                update[i].span[i] += target.span[i] - 1
                update[i].forward[i] = target.forward[i]
            else:
                update[i].span[i] -= 1
        while self.level > 1 and self.head.forward[self.level - 1] is None:
            self.level -= 1
        self.length -= 1
        return True

    def get_rank(self, val: int) -> int:
        traversed = 0
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < val:
                traversed += curr.span[i]
                curr = curr.forward[i]
        curr = curr.forward[0]
        return traversed + 1 if curr is not None and curr.val == val else -1

    def get_by_rank(self, k: int) -> Optional[int]:
        if k < 1 or k > self.length:
            return None
        traversed = 0
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and traversed + curr.span[i] <= k:
                traversed += curr.span[i]
                curr = curr.forward[i]
        return int(curr.val)

    def range_query(self, low: int, high: int) -> List[int]:
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < low:
                curr = curr.forward[i]
        res: List[int] = []
        curr = curr.forward[0]
        while curr is not None and curr.val <= high:
            res.append(int(curr.val))
            curr = curr.forward[0]
        return res


if __name__ == "__main__":
    rsl = RankedSkipList()
    for x in [40, 10, 30, 20, 50]:
        rsl.insert(x)
    assert rsl.get_rank(30) == 3 and rsl.get_by_rank(4) == 40
    assert rsl.range_query(15, 45) == [20, 30, 40]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class RankedNode {
  constructor(val, level) {
    this.val = val;
    this.forward = new Array(level).fill(null);
    // span[i] 记录当前节点到 forward[i] 跨越的底层步数（若 forward[i] 为空则记剩余尾长）
    this.span = new Array(level).fill(0);
  }
}

class RankedSkipList {
  constructor(maxLevel = 16, p = 0.25) {
    this.maxLevel = maxLevel;
    this.p = p;
    this.level = 1;
    this.length = 0;
    this.head = new RankedNode(-Infinity, maxLevel);
  }

  _randomLevel() {
    let lvl = 1;
    while (Math.random() < this.p && lvl < this.maxLevel) lvl++;
    return lvl;
  }

  insert(val) {
    const update = new Array(this.maxLevel).fill(null);
    const rank = new Array(this.maxLevel).fill(0);
    let curr = this.head;

    for (let i = this.level - 1; i >= 0; i--) {
      rank[i] = i === this.level - 1 ? 0 : rank[i + 1];
      while (curr.forward[i] !== null && curr.forward[i].val < val) {
        rank[i] += curr.span[i];
        curr = curr.forward[i];
      }
      update[i] = curr;
    }

    if (curr.forward[0] !== null && curr.forward[0].val === val) return false;

    const newLevel = this._randomLevel();
    if (newLevel > this.level) {
      for (let i = this.level; i < newLevel; i++) {
        rank[i] = 0;
        update[i] = this.head;
        update[i].span[i] = this.length;
      }
      this.level = newLevel;
    }

    const node = new RankedNode(val, newLevel);
    for (let i = 0; i < newLevel; i++) {
      node.forward[i] = update[i].forward[i];
      update[i].forward[i] = node;
      // 切分原跨度：前驱到新节点占 (rank[0] - rank[i] + 1)，其余归新节点
      node.span[i] = update[i].span[i] - (rank[0] - rank[i]);
      update[i].span[i] = rank[0] - rank[i] + 1;
    }
    // 新节点未触及的更高层，其对应前驱跨度统一加 1
    for (let i = newLevel; i < this.level; i++) {
      update[i].span[i]++;
    }
    this.length++;
    return true;
  }

  erase(val) {
    const update = new Array(this.maxLevel).fill(null);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < val) {
        curr = curr.forward[i];
      }
      update[i] = curr;
    }

    const target = curr.forward[0];
    if (target === null || target.val !== val) return false;

    for (let i = 0; i < this.level; i++) {
      if (update[i].forward[i] === target) {
        update[i].span[i] += target.span[i] - 1;
        update[i].forward[i] = target.forward[i];
      } else {
        update[i].span[i]--;
      }
    }
    while (this.level > 1 && this.head.forward[this.level - 1] === null) {
      this.level--;
    }
    this.length--;
    return true;
  }

  // O(log n) 查询 1-based 排名（类比 Redis ZRANK），不存在返回 -1
  getRank(val) {
    let traversed = 0;
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < val) {
        traversed += curr.span[i];
        curr = curr.forward[i];
      }
    }
    curr = curr.forward[0];
    return curr !== null && curr.val === val ? traversed + 1 : -1;
  }

  // O(log n) 按 1-based 排名取元素（类比 Redis ZRANGE 定位起点）
  getByRank(k) {
    if (k < 1 || k > this.length) return null;
    let traversed = 0;
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && traversed + curr.span[i] <= k) {
        traversed += curr.span[i];
        curr = curr.forward[i];
      }
    }
    return curr.val;
  }

  // O(log n + m) 区间范围查询 [low, high]
  rangeQuery(low, high) {
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < low) {
        curr = curr.forward[i];
      }
    }
    const res = [];
    curr = curr.forward[0];
    while (curr !== null && curr.val <= high) {
      res.push(curr.val);
      curr = curr.forward[0];
    }
    return res;
  }
}

// 全面对拍自测：随机插入删除并逐项核对排名与范围查询
const rsl = new RankedSkipList();
const refSet = new Set();
for (let i = 0; i < 60; i++) {
  const v = (i * 37 + 13) % 100;
  rsl.insert(v);
  refSet.add(v);
}
for (let i = 0; i < 20; i++) {
  const v = (i * 29 + 5) % 100;
  rsl.erase(v);
  refSet.delete(v);
}

const sorted = Array.from(refSet).sort((a, b) => a - b);
let allMatch = rsl.length === sorted.length;
for (let i = 0; i < sorted.length; i++) {
  if (rsl.getRank(sorted[i]) !== i + 1 || rsl.getByRank(i + 1) !== sorted[i]) {
    allMatch = false;
    break;
  }
}
const gotRange = rsl.rangeQuery(20, 60);
const expRange = sorted.filter((x) => x >= 20 && x <= 60);
allMatch = allMatch && JSON.stringify(gotRange) === JSON.stringify(expRange);
console.log("当前元素数:", rsl.length, "第 5 名分值:", rsl.getByRank(5), "[20, 60] 区间:", gotRange.slice(0, 6), "...");
console.log(allMatch ? "✅ 带跨度排行榜跳表排名与区间查询对拍全部通过" : "❌ 检查跨度实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class RankedNode {
  forward: (RankedNode | null)[];
  span: number[];
  constructor(public val: number, level: number) {
    this.forward = new Array<RankedNode | null>(level).fill(null);
    this.span = new Array<number>(level).fill(0);
  }
}

export class RankedSkipList {
  private level = 1;
  public length = 0;
  private head: RankedNode;

  constructor(private readonly maxLevel = 16, private readonly p = 0.25) {
    this.head = new RankedNode(Number.NEGATIVE_INFINITY, maxLevel);
  }

  private randomLevel(): number {
    let lvl = 1;
    while (Math.random() < this.p && lvl < this.maxLevel) lvl++;
    return lvl;
  }

  insert(val: number): boolean {
    const update = new Array<RankedNode>(this.maxLevel);
    const rank = new Array<number>(this.maxLevel).fill(0);
    let curr = this.head;

    for (let i = this.level - 1; i >= 0; i--) {
      rank[i] = i === this.level - 1 ? 0 : rank[i + 1];
      while (curr.forward[i] && curr.forward[i]!.val < val) {
        rank[i] += curr.span[i];
        curr = curr.forward[i]!;
      }
      update[i] = curr;
    }
    if (curr.forward[0] && curr.forward[0]!.val === val) return false;

    const newLevel = this.randomLevel();
    if (newLevel > this.level) {
      for (let i = this.level; i < newLevel; i++) {
        rank[i] = 0;
        update[i] = this.head;
        update[i].span[i] = this.length;
      }
      this.level = newLevel;
    }

    const node = new RankedNode(val, newLevel);
    for (let i = 0; i < newLevel; i++) {
      node.forward[i] = update[i].forward[i];
      update[i].forward[i] = node;
      node.span[i] = update[i].span[i] - (rank[0] - rank[i]);
      update[i].span[i] = rank[0] - rank[i] + 1;
    }
    for (let i = newLevel; i < this.level; i++) update[i].span[i]++;
    this.length++;
    return true;
  }

  erase(val: number): boolean {
    const update = new Array<RankedNode>(this.maxLevel);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < val) {
        curr = curr.forward[i]!;
      }
      update[i] = curr;
    }
    const target = curr.forward[0];
    if (!target || target.val !== val) return false;

    for (let i = 0; i < this.level; i++) {
      if (update[i].forward[i] === target) {
        update[i].span[i] += target.span[i] - 1;
        update[i].forward[i] = target.forward[i];
      } else {
        update[i].span[i]--;
      }
    }
    while (this.level > 1 && this.head.forward[this.level - 1] === null) {
      this.level--;
    }
    this.length--;
    return true;
  }

  getRank(val: number): number {
    let traversed = 0;
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < val) {
        traversed += curr.span[i];
        curr = curr.forward[i]!;
      }
    }
    const node = curr.forward[0];
    return node && node.val === val ? traversed + 1 : -1;
  }

  getByRank(k: number): number | null {
    if (k < 1 || k > this.length) return null;
    let traversed = 0;
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && traversed + curr.span[i] <= k) {
        traversed += curr.span[i];
        curr = curr.forward[i]!;
      }
    }
    return curr.val;
  }

  rangeQuery(low: number, high: number): number[] {
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < low) {
        curr = curr.forward[i]!;
      }
    }
    const out: number[] = [];
    let node = curr.forward[0];
    while (node && node.val <= high) {
      out.push(node.val);
      node = node.forward[0];
    }
    return out;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

public class RankedSkipList {
    private static final int MAX_LEVEL = 16;
    private static final double P = 0.25;

    private static class Node {
        int val;
        Node[] forward;
        int[] span;
        Node(int val, int level) {
            this.val = val;
            this.forward = new Node[level];
            this.span = new int[level];
        }
    }

    private final Node head = new Node(Integer.MIN_VALUE, MAX_LEVEL);
    private final Random rand = new Random();
    private int level = 1;
    private int length = 0;

    private int randomLevel() {
        int lvl = 1;
        while (rand.nextDouble() < P && lvl < MAX_LEVEL) lvl++;
        return lvl;
    }

    public boolean insert(int val) {
        Node[] update = new Node[MAX_LEVEL];
        int[] rank = new int[MAX_LEVEL];
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            rank[i] = (i == level - 1) ? 0 : rank[i + 1];
            while (curr.forward[i] != null && curr.forward[i].val < val) {
                rank[i] += curr.span[i];
                curr = curr.forward[i];
            }
            update[i] = curr;
        }
        if (curr.forward[0] != null && curr.forward[0].val == val) return false;

        int newLevel = randomLevel();
        if (newLevel > level) {
            for (int i = level; i < newLevel; i++) {
                rank[i] = 0;
                update[i] = head;
                update[i].span[i] = length;
            }
            level = newLevel;
        }
        Node node = new Node(val, newLevel);
        for (int i = 0; i < newLevel; i++) {
            node.forward[i] = update[i].forward[i];
            update[i].forward[i] = node;
            node.span[i] = update[i].span[i] - (rank[0] - rank[i]);
            update[i].span[i] = rank[0] - rank[i] + 1;
        }
        for (int i = newLevel; i < level; i++) update[i].span[i]++;
        length++;
        return true;
    }

    public boolean erase(int val) {
        Node[] update = new Node[MAX_LEVEL];
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < val) {
                curr = curr.forward[i];
            }
            update[i] = curr;
        }
        Node target = curr.forward[0];
        if (target == null || target.val != val) return false;

        for (int i = 0; i < level; i++) {
            if (update[i].forward[i] == target) {
                update[i].span[i] += target.span[i] - 1;
                update[i].forward[i] = target.forward[i];
            } else {
                update[i].span[i]--;
            }
        }
        while (level > 1 && head.forward[level - 1] == null) level--;
        length--;
        return true;
    }

    public int getRank(int val) {
        int traversed = 0;
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < val) {
                traversed += curr.span[i];
                curr = curr.forward[i];
            }
        }
        curr = curr.forward[0];
        return (curr != null && curr.val == val) ? traversed + 1 : -1;
    }

    public Integer getByRank(int k) {
        if (k < 1 || k > length) return null;
        int traversed = 0;
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && traversed + curr.span[i] <= k) {
                traversed += curr.span[i];
                curr = curr.forward[i];
            }
        }
        return curr.val;
    }

    public List<Integer> rangeQuery(int low, int high) {
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < low) {
                curr = curr.forward[i];
            }
        }
        List<Integer> out = new ArrayList<>();
        curr = curr.forward[0];
        while (curr != null && curr.val <= high) {
            out.add(curr.val);
            curr = curr.forward[0];
        }
        return out;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <climits>
#include <optional>
#include <random>
#include <vector>

class RankedSkipList {
    static constexpr int MAX_LEVEL = 16;
    static constexpr double P = 0.25;

    struct Node {
        int val;
        std::vector<Node*> forward;
        std::vector<int> span;
        Node(int v, int lvl) : val(v), forward(lvl, nullptr), span(lvl, 0) {}
    };

    Node* head;
    int level = 1;
    int length = 0;
    std::mt19937 rng{std::random_device{}()};
    std::uniform_real_distribution<double> dist{0.0, 1.0};

    int randomLevel() {
        int lvl = 1;
        while (dist(rng) < P && lvl < MAX_LEVEL) ++lvl;
        return lvl;
    }

public:
    RankedSkipList() : head(new Node(INT_MIN, MAX_LEVEL)) {}

    ~RankedSkipList() {
        Node* curr = head;
        while (curr) {
            Node* nxt = curr->forward[0];
            delete curr;
            curr = nxt;
        }
    }

    bool insert(int val) {
        std::vector<Node*> update(MAX_LEVEL, nullptr);
        std::vector<int> rank(MAX_LEVEL, 0);
        Node* curr = head;

        for (int i = level - 1; i >= 0; --i) {
            rank[i] = (i == level - 1) ? 0 : rank[i + 1];
            while (curr->forward[i] && curr->forward[i]->val < val) {
                rank[i] += curr->span[i];
                curr = curr->forward[i];
            }
            update[i] = curr;
        }
        if (curr->forward[0] && curr->forward[0]->val == val) return false;

        int newLevel = randomLevel();
        if (newLevel > level) {
            for (int i = level; i < newLevel; ++i) {
                rank[i] = 0;
                update[i] = head;
                update[i]->span[i] = length;
            }
            level = newLevel;
        }
        Node* node = new Node(val, newLevel);
        for (int i = 0; i < newLevel; ++i) {
            node->forward[i] = update[i]->forward[i];
            update[i]->forward[i] = node;
            node->span[i] = update[i]->span[i] - (rank[0] - rank[i]);
            update[i]->span[i] = rank[0] - rank[i] + 1;
        }
        for (int i = newLevel; i < level; ++i) ++update[i]->span[i];
        ++length;
        return true;
    }

    bool erase(int val) {
        std::vector<Node*> update(MAX_LEVEL, nullptr);
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < val) {
                curr = curr->forward[i];
            }
            update[i] = curr;
        }
        Node* target = curr->forward[0];
        if (!target || target->val != val) return false;

        for (int i = 0; i < level; ++i) {
            if (update[i]->forward[i] == target) {
                update[i]->span[i] += target->span[i] - 1;
                update[i]->forward[i] = target->forward[i];
            } else {
                --update[i]->span[i];
            }
        }
        delete target;
        while (level > 1 && head->forward[level - 1] == nullptr) --level;
        --length;
        return true;
    }

    int getRank(int val) const {
        int traversed = 0;
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < val) {
                traversed += curr->span[i];
                curr = curr->forward[i];
            }
        }
        curr = curr->forward[0];
        return (curr && curr->val == val) ? traversed + 1 : -1;
    }

    std::optional<int> getByRank(int k) const {
        if (k < 1 || k > length) return std::nullopt;
        int traversed = 0;
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && traversed + curr->span[i] <= k) {
                traversed += curr->span[i];
                curr = curr->forward[i];
            }
        }
        return curr->val;
    }

    std::vector<int> rangeQuery(int low, int high) const {
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < low) {
                curr = curr->forward[i];
            }
        }
        std::vector<int> out;
        curr = curr->forward[0];
        while (curr && curr->val <= high) {
            out.push_back(curr->val);
            curr = curr->forward[0];
        }
        return out;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"math"
	"math/rand"
)

const (
	rankedMaxLevel = 16
	rankedProb     = 0.25
)

type rankedNode struct {
	val     int
	forward []*rankedNode
	span    []int
}

type RankedSkipList struct {
	head   *rankedNode
	level  int
	length int
}

func NewRankedSkipList() *RankedSkipList {
	return &RankedSkipList{
		head: &rankedNode{
			val:     math.MinInt,
			forward: make([]*rankedNode, rankedMaxLevel),
			span:    make([]int, rankedMaxLevel),
		},
		level: 1,
	}
}

func rankedRandomLevel() int {
	lvl := 1
	for rand.Float64() < rankedProb && lvl < rankedMaxLevel {
		lvl++
	}
	return lvl
}

func (s *RankedSkipList) Insert(val int) bool {
	update := make([]*rankedNode, rankedMaxLevel)
	rank := make([]int, rankedMaxLevel)
	curr := s.head

	for i := s.level - 1; i >= 0; i-- {
		if i < s.level-1 {
			rank[i] = rank[i+1]
		}
		for curr.forward[i] != nil && curr.forward[i].val < val {
			rank[i] += curr.span[i]
			curr = curr.forward[i]
		}
		update[i] = curr
	}
	if curr.forward[0] != nil && curr.forward[0].val == val {
		return false
	}

	newLvl := rankedRandomLevel()
	if newLvl > s.level {
		for i := s.level; i < newLvl; i++ {
			rank[i] = 0
			update[i] = s.head
			update[i].span[i] = s.length
		}
		s.level = newLvl
	}
	node := &rankedNode{
		val:     val,
		forward: make([]*rankedNode, newLvl),
		span:    make([]int, newLvl),
	}
	for i := 0; i < newLvl; i++ {
		node.forward[i] = update[i].forward[i]
		update[i].forward[i] = node
		node.span[i] = update[i].span[i] - (rank[0] - rank[i])
		update[i].span[i] = rank[0] - rank[i] + 1
	}
	for i := newLvl; i < s.level; i++ {
		update[i].span[i]++
	}
	s.length++
	return true
}

func (s *RankedSkipList) Erase(val int) bool {
	update := make([]*rankedNode, rankedMaxLevel)
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < val {
			curr = curr.forward[i]
		}
		update[i] = curr
	}
	target := curr.forward[0]
	if target == nil || target.val != val {
		return false
	}
	for i := 0; i < s.level; i++ {
		if update[i].forward[i] == target {
			update[i].span[i] += target.span[i] - 1
			update[i].forward[i] = target.forward[i]
		} else {
			update[i].span[i]--
		}
	}
	for s.level > 1 && s.head.forward[s.level-1] == nil {
		s.level--
	}
	s.length--
	return true
}

func (s *RankedSkipList) GetRank(val int) int {
	traversed := 0
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < val {
			traversed += curr.span[i]
			curr = curr.forward[i]
		}
	}
	curr = curr.forward[0]
	if curr != nil && curr.val == val {
		return traversed + 1
	}
	return -1
}

func (s *RankedSkipList) GetByRank(k int) (int, bool) {
	if k < 1 || k > s.length {
		return 0, false
	}
	traversed := 0
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && traversed+curr.span[i] <= k {
			traversed += curr.span[i]
			curr = curr.forward[i]
		}
	}
	return curr.val, true
}

func (s *RankedSkipList) RangeQuery(low, high int) []int {
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < low {
			curr = curr.forward[i]
		}
	}
	var out []int
	for node := curr.forward[0]; node != nil && node.val <= high; node = node.forward[0] {
		out = append(out, node.val)
	}
	return out
}
```

</details>


点击「运行代码」，上面的自测会把随机插入和删除后的每次 `getRank`、`getByRank` 和 `rangeQuery` 结果与排序数组逐一核对，亲眼见证 $O(\log n)$ 查排名是怎么丝毫不差地跑起来的。

## 常见变种与下一步学习路线

掌握了单向跳表和带跨度跳表后，工程源码里还有几种高频变体值得顺手了解。

第一种是**双向跳表**。Redis 真实的 `zskiplist` 在最底层第 0 层还给每个节点加了一根 `backward` 后退指针，这样遇到 `ZREVRANGE`（按分数从高到低拉取榜首前十名）时，从尾节点顺着后退指针往回扫就行，不需要从头重新找。

第二种是**重复键处理策略**。刷题网站上的设计跳表（LC 1206）允许同一个数字重复插入多次，要么在节点里加一个 `count` 计数器，要么允许相同值并排存多个节点；而 Redis ZSet 遇到两个玩家分数相同时，会把 `(score, member)` 拼成联合键按成员名字典序打破平局，确保每个成员都有唯一确定的位置。

第三种是**无锁并发跳表**。像 Java `ConcurrentSkipListMap` 在多线程下删除节点时，不会直接莽撞改指针，而是采用「先通过 CAS 给节点打上逻辑删除标记，再自顶向下物理摘链」的两阶段协议，彻底规避并发修改相邻节点引发的断链隐患。

学完跳表之后，推荐沿着这条路线继续打通有序数据结构体系。

第一站立刻去看 [跳表 vs 红黑树深度对比](https://algo.codefather.cn/compare/skip-list-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把概率平衡和旋转平衡放在一起对照，大厂后端高频八股文瞬间通透。

第二站顺势阅读 [B+ 树（MySQL 索引）](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，分清内存有序索引和磁盘页索引的设计差异。

第三站动手练练底层指针数据结构设计手感，先刷站内的 [LRU 缓存](https://algo.codefather.cn/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [实现 Trie（前缀树）](https://algo.codefather.cn/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再挑战下方关联的 LeetCode 1206「设计跳表」，把跳表彻底变成你的拿手绝活。

## 配套 LeetCode 真题

- [#1206 设计跳表](https://leetcode.cn/problems/design-skiplist/) (Hard)
- [#146 LRU 缓存](https://leetcode.cn/problems/lru-cache/) (Medium)
- [#432 全 O(1) 的数据结构](https://leetcode.cn/problems/all-oone-data-structure/) (Hard)
- [#1825 求出 MK 平均值](https://leetcode.cn/problems/finding-mk-average/) (Hard)

## 常见问题 (FAQ)

**Q: Redis 的 ZSet 为什么选择跳表，没有选择红黑树或 B+ 树？**

相比红黑树，跳表代码简洁易维护、做 ZRANGE 范围扫描时直接沿底层链表顺序前行更顺手，加上跨度 span 扩展排名也很轻松，还能通过调节概率 p 控制内存占用。相比 B+ 树，B+ 树的核心优势是把大量键打包成 16 KB 磁盘页减少磁盘 I/O，而 Redis 是纯内存数据库，不需要按磁盘页做分裂合并，跳表在纯内存里反而更轻量直接。

**Q: 跳表里为什么 Redis 把晋升概率设为 0.25，最大层数设为 32？**

平均每个节点的指针期望是 1 / (1 - p)，设成 0.25 后平均只需 1.33 个前进指针，比 p = 0.5 省下三分之一索引指针内存，而查询耗时依然紧贴 O(log n)。最大层数设为 32 时，按每层收缩 4 倍估算已经足以支撑 4 的 32 次方（2 的 64 次方）个节点，单机内存永远不可能触及这个上限。

**Q: 跳表靠抛硬币建索引，最坏时间复杂度会退化成 O(n) 吗，工程上需要担心吗？**

理论上如果连续一百万次抛硬币全都没晋升，跳表确实会退化成一条单向链表耗时 O(n)。但发生这种极端事件的概率是 (1 - p) 的百万次方，比宇宙射线同时击中你电脑每一根内存条的概率还低无数个量级。而且随机化反而让攻击者无法像构造特定有序输入卡死普通 BST 那样恶意构造最坏样例，工程里完全放心用。

**Q: Redis ZSet 怎么做到既能按成员名 O(1) 查分数，又能按分数范围拉排行榜？**

Redis ZSet 底层并不是只用了一个跳表，而是「跳表 + 哈希表（dict）」双剑合璧，且两者共享同一份成员字符串对象指针不重复占大内存。查单个成员分数（ZSCORE）走哈希表 O(1) 一步命中；拉取区间排名（ZRANGE / ZRANK）走跳表 O(log n) 定位；更新分数时同步维护两边即可。

**Q: 跳表删除节点时如果最高层变空了，忘记下调 level 会有什么后果？**

功能本身不会算错，因为空层的 head.forward[i] 为空，循环会自动跳下去。但如果曾经插入过大量数据把层高撑到了 16 层，后来删得只剩 10 个元素却不下调 level，往后每一次查找都得在上面十几层空指针上白跑一圈，平白多出多余循环判断，所以删完顺手回收空顶层是标准好习惯。

**Q: 跳表和 B+ 树看起来都很擅长范围查询，它们各自最适合什么场景？**

看数据主要住在内存还是磁盘。B+ 树把几百上千个有序键打包进连续的 4 KB 或 16 KB 数据页里，专为最小化磁盘随机 I/O 和提升页缓存密度而生，是 MySQL 等关系型数据库磁盘索引的绝对标准；跳表每个节点分散在堆内存里靠指针跳跃，结构轻量且天然适合无锁并发，是纯内存数据库（Redis）与 LSM-Tree 内存表（LevelDB / RocksDB）的首选。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

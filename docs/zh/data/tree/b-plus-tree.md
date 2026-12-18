# B+ 树（MySQL 索引） (B+ Tree (Database Index))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

B+ 树是 MySQL InnoDB 等主流关系型数据库最核心的索引数据结构，它在普通 B 树基础上做了两处关键升级。非叶子节点只存放索引键和下一页指针、不存行数据，让单个 16KB 磁盘页能塞进上千个分支；所有完整行记录全部集中在最底层的叶子节点，并用双向链表串联成有序长链。

日常线上业务里的订单按时间区间查询、后台列表分页排序、主键点查以及联合覆盖索引，全都在靠 B+ 树撑起毫秒级响应。

零基础学习 B+ 树，只要第一时间牢记「目录页越轻树越矮，叶子手拉手范围扫极快」这两句话，就能彻底看穿三层存两千万行数据、聚簇索引回表、最左前缀匹配和自增主键为什么香的全部底层原理。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

![B+ 树（MySQL 索引） Whiteboard Diagram](../../../../assets/whiteboard/b-plus-tree-zh.jpg)

## 从厚词典的目录与正文认清 B+ 树

鱼皮平时翻一本上千页的实体大词典，发现排版设计其实藏着极高的工程智慧。最前面几页目录里，密密麻麻只印着「词条区间 + 对应页码」，绝不会把几百字的详细释义塞进目录里。等顺着目录翻到正文第 318 页之后，要是想把 318 页到 325 页的相关词条一口气看完，只要顺手一页页往后翻就行，完全不用每看完一个词又翻回开头重新查目录。

MySQL InnoDB 的 **B+ 树（B+ Tree）** 索引跟这本词典长得一模一样。在刚学完 [B 树](https://algo.codefather.cn/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的基础上，B+ 树精准动了两刀，把关系型数据库最痛的「树高磁盘 I/O」和「范围扫描跳来跳去」一次治好。

第一刀是**彻底给内部节点减重**。普通 B 树在内部节点里也混存了完整行记录，而 B+ 树把所有完整数据统统赶到底层叶子节点，内部节点只留下极其轻便的「索引键 + 下一层磁盘页指针」。

第二刀是**让所有叶子手拉手连成一条有序双向链表**。每一张叶子页都按主键从小到大排好队，相邻叶子页之间挂着 `prev` 和 `next` 指针，范围查询和排序扫描从此一路向东畅通无阻。

## 三层树为什么能稳装两千万行数据

几乎所有大厂后端面试都会抛出一道经典算术题，为什么大家总说一棵 3 层高的 MySQL B+ 树就能轻松存下两千多万行数据？我们拿 InnoDB 真实的字节数当场算一遍账。

![B 树与 MySQL InnoDB B+ 树 16KB 内部页容量对比](../../../../assets/whiteboard/b-plus-tree-vs-btree-zh.jpg)

MySQL InnoDB 每次和磁盘打交道的默认最小单位是一个 **16KB（16,384 字节）** 的数据页。

假设表的主键用 8 字节的 `BIGINT`，InnoDB 里指向下一层数据页的地址指针固定占 6 字节，那么非叶子节点里每一条路由索引项只占 `8 + 6 = 14` 字节。算一下除法 `16384 / 14 ≈ 1170`，也就是说**一个 16KB 内部页能一口气塞进约 1170 个分叉指针**！

反观普通 B 树，如果每行记录占 1KB，同样 16KB 的内部页装完键和整行数据后只能塞下可怜的十几个分支。B+ 树单页扇出比 B 树暴涨了接近百倍。

接着往下算总容量。第 1 层根节点指向约 1170 个第 2 层内部页；第 2 层每个页又指向 1170 个第 3 层叶子页，叶子页总数约 `1170 × 1170 ≈ 136.9 万` 页。如果每行业务数据占 1KB，每张 16KB 叶子页能放 16 行记录，整棵 3 层树的总容量就是：

$$1170 \times 1170 \times 16 \approx 2190 \text{ 万行}$$

**更厉害的是，InnoDB 的缓冲池通常把最顶上的根节点和大部分二层内部页常驻在内存里，查两千万行表真正落到物理磁盘的随机 I/O 往往只有 1 到 2 次。**

## 范围查询沿着叶子链表一路横扫

搞懂了树为什么这么矮，再来看 B+ 树的第二项杀手锏。日常写业务 SQL 时，我们极少只靠 `WHERE id = 8` 查单行，更多时候写的是 `WHERE id BETWEEN 8 AND 25` 或者 `WHERE created_at >= '2026-01-01' ORDER BY created_at LIMIT 20`。

![B+ 树沿叶子双向链表执行范围查询的过程](../../../../assets/whiteboard/b-plus-tree-range-scan-zh.jpg)

顺着图里的红色轨迹走一遍就彻底通透了。执行 `BETWEEN 8 AND 25` 时，B+ 树只在最开始从树顶往下走一趟，定位到起点 `8` 所在的叶子页 `[8, 10]`。从这一刻起，查询引擎再也不用抬头看上层内部节点，直接沿着叶子底部的双向链表向右平滑扫过 `[8, 10] -> [15, 20] -> [25, 30]`，一碰到 `30 > 25` 立刻收工。

| 常见数据库操作 | B+ 树底层表现 | 复杂度与 I/O 特征 |
| --- | --- | --- |
| 等值点查 `WHERE id = k` | 固定走完根到叶，每次耗时高度稳定 | 稳定 $O(\log_B n)$（约 1–3 次 I/O） |
| 范围扫描 `BETWEEN` | 下探一次定位起点，顺着叶子链表顺序横扫 | $O(\log_B n + k)$，极度利好顺序预读 |
| 排序分页 `ORDER BY id` | 叶子天然按索引键有序，无需额外排序 | 避免 `Using filesort` |
| 自增主键插入 | 顺序追加到最右叶子页末尾，写满再平滑开新页 | 极少触发页分裂，页填充率高 |
| 随机 UUID 主键插入 | 频繁挤进已满的中间叶子页触发页分裂与数据搬移 | 写放大严重，产生大量磁盘碎片 |

另外注意一个容易被忽略的优点，因为 B+ 树每次查询都必须落到叶子节点才能拿到数据，所以任何一次点查走的层数完全一致，查询响应延迟极其稳定，不会像普通 B 树那样忽快忽慢。

## 真实 MySQL 工程里必懂的四个实战机制

学 B+ 树绝不能只停留在画树，以下四个直接决定线上 SQL 是跑 2 毫秒还是慢到拖垮数据库的工程机制，平时写业务代码和面试都会天天撞见。

第一是**聚簇索引与二级索引（回表和覆盖索引）**。在 InnoDB 里，主键对应的那棵 B+ 树叫做「聚簇索引」，它的叶子节点里直接躺着整行完整数据。而在普通字段（比如 `email` 或 `category`）上建的索引叫做「二级索引」，叶子节点只存「索引字段 + 主键 ID」。像编程导航和 [面试鸭](https://www.mianshiya.com) 的题库列表页，如果查询语句只取二级联合索引里已经包含的 `(category, difficulty, id)`，MySQL 根本不用拿主键再去主键树查第二次（即「回表」），这就是能把接口提速几倍的「覆盖索引」。

第二是**联合索引的最左前缀匹配原则**。当你在 `(a, b, c)` 三个列上建一棵联合 B+ 树时，叶子节点是先严格按 `a` 全局排序，`a` 相等时才按 `b` 局部有序，`b` 也相等才按 `c` 排。如果你写 `WHERE b = 10` 直接跳过大哥 `a`，全局视角下 `b` 是乱序的，B+ 树就没法从顶二分导航，只能退化扫全表。

第三是**为什么主键强烈建议用自增 ID 或趋势递增雪花 ID**。用自增整数做主键时，新订单总是乖乖排在最右侧那张叶子页的末尾，写满一页再开辟下一张新页；可要是拿完全随机的 UUID 当主键，每次插入都可能硬往已经塞满的中间页里挤，逼着数据库频繁把满页拆成两半（页分裂），不仅写盘暴增，还会把页面撑得支离破碎。

第四是**缓冲池与顺序预读配合**。MySQL 会在内存里划出一大片 Buffer Pool（底层靠改良版 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 管理热页），顺着 B+ 树叶子链表顺序扫描时，底层存储引擎会顺手触发线性预读，把后面相邻的叶子页提前拉进内存，让大范围分页统计飞快完成。

## 容易混淆的三组存储结构对比

第一组当然是 **B+ 树 vs B 树**。一句话定调，B 树适合单点查多、希望偶尔高层早停的场景，而 B+ 树用极高扇出和叶子双向链表统治了几乎所有需要范围查询、排序和稳定延迟的关系型数据库，完整对照表可以直达 [B 树 vs B+ 树深度对比](https://algo.codefather.cn/compare/b-tree-vs-b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第二组是面试高频追问 **为什么 MySQL 用 B+ 树，而 Redis ZSet 用跳表**？关键全在硬件介质。[跳表](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 跑在纯内存里，按多层指针跳跃毫无磁盘寻道焦虑，而且插入删除不需要复杂的页分裂，代码短小、高并发锁粒度更轻；可一旦放到磁盘上，跳表每个节点只存单个元素，跳 20 层意味着 20 次磁盘随机读，而 B+ 树 16KB 打包一次读上千个键，两者的战场压根不同。

第三组是 **B+ 树 vs LSM-Tree**。B+ 树写数据时如果键比较分散，依然会产生磁盘随机写与页分裂；像 RocksDB、Cassandra、ClickHouse 这类极致写多读少的日志或监控引擎，干脆改用 LSM-Tree 把所有写入全变成内存缓冲加磁盘顺序追加，用后台合并的代价换取超高写入吞吐。

## 动手实现带叶子链表的迷你 B+ 树

下面我们亲手用 70 行左右的代码实现一棵真正会「叶子分裂 + 自动维护 `next` 链表指针」的内存版 B+ 树，把 `insert`、`search` 和模拟 SQL `BETWEEN` 的 `rangeScan` 一次跑通。

注意观察叶子分裂和普通 B 树分裂最大的区别。普通 B 树分裂时中位数被抽走上推，下面不再保留；而 B+ 树叶子分裂时，右半边新叶子的首键只是**复制一份**上推给父节点当路标，真实数据依然完整保留在叶子链表里，并且立刻把 `leaf.next` 串好。

#### 💻 带叶子链表与分裂的迷你 B+ 树（点查 + BETWEEN 范围扫描）

<details open>
<summary><b>Python</b></summary>

```python
class BPlusNode:
    def __init__(self, is_leaf: bool = True):
        self.is_leaf = is_leaf
        self.keys = []
        self.values = []
        self.children = []
        self.next = None

class BPlusTree:
    def __init__(self, order: int = 3):
        self.order = order
        self.root = BPlusNode(True)

    def _find_leaf(self, key: int) -> BPlusNode:
        cur = self.root
        while not cur.is_leaf:
            i = 0
            while i < len(cur.keys) and key >= cur.keys[i]:
                i += 1
            cur = cur.children[i]
        return cur

    def search(self, key: int):
        leaf = self._find_leaf(key)
        for k, v in zip(leaf.keys, leaf.values):
            if k == key:
                return v
        return None

    def range_scan(self, low: int, high: int):
        out = []
        cur = self._find_leaf(low)
        while cur:
            for k, v in zip(cur.keys, cur.values):
                if k > high:
                    return out
                if k >= low:
                    out.append((k, v))
            cur = cur.next
        return out

    def insert(self, key: int, value):
        promo = self._insert_rec(self.root, key, value)
        if promo:
            up_key, right = promo
            next_root = BPlusNode(False)
            next_root.keys = [up_key]
            next_root.children = [self.root, right]
            self.root = next_root

    def _insert_rec(self, node: BPlusNode, key: int, value):
        if node.is_leaf:
            i = 0
            while i < len(node.keys) and key > node.keys[i]:
                i += 1
            node.keys.insert(i, key)
            node.values.insert(i, value)
            if len(node.keys) <= self.order:
                return None
            mid = (len(node.keys) + 1) // 2
            right = BPlusNode(True)
            right.keys, node.keys = node.keys[mid:], node.keys[:mid]
            right.values, node.values = node.values[mid:], node.values[:mid]
            right.next = node.next
            node.next = right
            return right.keys[0], right
        i = 0
        while i < len(node.keys) and key >= node.keys[i]:
            i += 1
        promo = self._insert_rec(node.children[i], key, value)
        if not promo:
            return None
        up_key, right_child = promo
        node.keys.insert(i, up_key)
        node.children.insert(i + 1, right_child)
        if len(node.keys) <= self.order:
            return None
        mid = len(node.keys) // 2
        promoted = node.keys[mid]
        right = BPlusNode(False)
        right.keys, node.keys = node.keys[mid + 1:], node.keys[:mid]
        right.children, node.children = node.children[mid + 1:], node.children[:mid + 1]
        return promoted, right
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BPlusNode {
  constructor(isLeaf = true) {
    this.isLeaf = isLeaf;
    this.keys = [];
    this.values = [];   // 仅叶子节点存真实行数据
    this.children = []; // 仅内部节点存子页指针
    this.next = null;   // 叶子链表指针，支撑范围扫描
  }
}

class BPlusTree {
  constructor(order = 3) {
    this.order = order; // 单节点最多存 order 个键
    this.root = new BPlusNode(true);
  }

  _findLeaf(key) {
    let cur = this.root;
    while (!cur.isLeaf) {
      let i = 0;
      while (i < cur.keys.length && key >= cur.keys[i]) i++;
      cur = cur.children[i];
    }
    return cur;
  }

  // O(log_B n) 稳定点查：总是落到叶子页读取数据
  search(key) {
    const leaf = this._findLeaf(key);
    const idx = leaf.keys.indexOf(key);
    return idx === -1 ? null : leaf.values[idx];
  }

  // O(log_B n + k) 范围查询：一次下探定位起点，沿叶子链表向右横扫
  rangeScan(low, high) {
    const out = [];
    let cur = this._findLeaf(low);
    while (cur) {
      for (let i = 0; i < cur.keys.length; i++) {
        if (cur.keys[i] > high) return out;
        if (cur.keys[i] >= low) out.push([cur.keys[i], cur.values[i]]);
      }
      cur = cur.next;
    }
    return out;
  }

  insert(key, value) {
    const promo = this._insertRec(this.root, key, value);
    if (promo) {
      const nextRoot = new BPlusNode(false);
      nextRoot.keys = [promo.key];
      nextRoot.children = [this.root, promo.right];
      this.root = nextRoot;
    }
  }

  _insertRec(node, key, value) {
    if (node.isLeaf) {
      let i = 0;
      while (i < node.keys.length && key > node.keys[i]) i++;
      if (node.keys[i] === key) {
        node.values[i] = value;
        return null;
      }
      node.keys.splice(i, 0, key);
      node.values.splice(i, 0, value);
      if (node.keys.length <= this.order) return null;

      // 叶子分裂：右叶首键复制一份上推给父节点，并把 next 链表无缝接上
      const mid = Math.ceil(node.keys.length / 2);
      const right = new BPlusNode(true);
      right.keys = node.keys.splice(mid);
      right.values = node.values.splice(mid);
      right.next = node.next;
      node.next = right;
      return { key: right.keys[0], right };
    }

    let i = 0;
    while (i < node.keys.length && key >= node.keys[i]) i++;
    const promo = this._insertRec(node.children[i], key, value);
    if (!promo) return null;

    node.keys.splice(i, 0, promo.key);
    node.children.splice(i + 1, 0, promo.right);
    if (node.keys.length <= this.order) return null;

    const mid = Math.floor(node.keys.length / 2);
    const upKey = node.keys[mid];
    const right = new BPlusNode(false);
    right.keys = node.keys.splice(mid + 1);
    node.keys.pop(); // 弹出中位数 upKey 上推
    right.children = node.children.splice(mid + 1);
    return { key: upKey, right };
  }
}

// 运行演示与自测
const bpt = new BPlusTree(2);
[3, 5, 8, 10, 15, 20, 25, 30].forEach((id) => bpt.insert(id, `Row#${id}`));
const range = bpt.rangeScan(8, 25);
console.log("单点查 id=15:", bpt.search(15));
console.log("WHERE id BETWEEN 8 AND 25 ->", range.map(([k]) => k));
console.log(
  bpt.search(15) === "Row#15" && JSON.stringify(range.map(([k]) => k)) === "[8,10,15,20,25]"
    ? "✅ B+ 树叶子分裂与链表范围扫描全部通过"
    : "❌ 检查实现"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class BPlusNode<V> {
  keys: number[] = [];
  values: V[] = [];
  children: BPlusNode<V>[] = [];
  next: BPlusNode<V> | null = null;
  constructor(public isLeaf = true) {}
}

class BPlusTree<V> {
  root = new BPlusNode<V>(true);
  constructor(private order = 3) {}

  private findLeaf(key: number): BPlusNode<V> {
    let cur = this.root;
    while (!cur.isLeaf) {
      let i = 0;
      while (i < cur.keys.length && key >= cur.keys[i]) i++;
      cur = cur.children[i];
    }
    return cur;
  }

  search(key: number): V | null {
    const leaf = this.findLeaf(key);
    const idx = leaf.keys.indexOf(key);
    return idx === -1 ? null : leaf.values[idx];
  }

  rangeScan(low: number, high: number): Array<[number, V]> {
    const out: Array<[number, V]> = [];
    let cur: BPlusNode<V> | null = this.findLeaf(low);
    while (cur) {
      for (let i = 0; i < cur.keys.length; i++) {
        if (cur.keys[i] > high) return out;
        if (cur.keys[i] >= low) out.push([cur.keys[i], cur.values[i]]);
      }
      cur = cur.next;
    }
    return out;
  }

  insert(key: number, value: V): void {
    const promo = this.insertRec(this.root, key, value);
    if (promo) {
      const nextRoot = new BPlusNode<V>(false);
      nextRoot.keys = [promo.key];
      nextRoot.children = [this.root, promo.right];
      this.root = nextRoot;
    }
  }

  private insertRec(node: BPlusNode<V>, key: number, value: V): { key: number; right: BPlusNode<V> } | null {
    if (node.isLeaf) {
      let i = 0;
      while (i < node.keys.length && key > node.keys[i]) i++;
      node.keys.splice(i, 0, key);
      node.values.splice(i, 0, value);
      if (node.keys.length <= this.order) return null;
      const mid = Math.ceil(node.keys.length / 2);
      const right = new BPlusNode<V>(true);
      right.keys = node.keys.splice(mid);
      right.values = node.values.splice(mid);
      right.next = node.next;
      node.next = right;
      return { key: right.keys[0], right };
    }
    let i = 0;
    while (i < node.keys.length && key >= node.keys[i]) i++;
    const promo = this.insertRec(node.children[i], key, value);
    if (!promo) return null;
    node.keys.splice(i, 0, promo.key);
    node.children.splice(i + 1, 0, promo.right);
    if (node.keys.length <= this.order) return null;
    const mid = Math.floor(node.keys.length / 2);
    const upKey = node.keys[mid];
    const right = new BPlusNode<V>(false);
    right.keys = node.keys.splice(mid + 1);
    node.keys.pop();
    right.children = node.children.splice(mid + 1);
    return { key: upKey, right };
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BPlusTree {
    static class Node {
        boolean isLeaf;
        List<Integer> keys = new ArrayList<>();
        List<String> values = new ArrayList<>();
        List<Node> children = new ArrayList<>();
        Node next;
        Node(boolean leaf) { this.isLeaf = leaf; }
    }

    private final int order;
    private Node root = new Node(true);

    public BPlusTree(int order) { this.order = order; }

    private Node findLeaf(int key) {
        Node cur = root;
        while (!cur.isLeaf) {
            int i = 0;
            while (i < cur.keys.size() && key >= cur.keys.get(i)) i++;
            cur = cur.children.get(i);
        }
        return cur;
    }

    public List<String> rangeScan(int low, int high) {
        List<String> out = new ArrayList<>();
        for (Node cur = findLeaf(low); cur != null; cur = cur.next) {
            for (int i = 0; i < cur.keys.size(); i++) {
                int k = cur.keys.get(i);
                if (k > high) return out;
                if (k >= low) out.add(cur.values.get(i));
            }
        }
        return out;
    }

    public void insert(int key, String val) {
        Node[] rightOut = new Node[1];
        Integer up = insertRec(root, key, val, rightOut);
        if (up != null) {
            Node nr = new Node(false);
            nr.keys.add(up);
            nr.children.add(root);
            nr.children.add(rightOut[0]);
            root = nr;
        }
    }

    private Integer insertRec(Node node, int key, String val, Node[] rightOut) {
        if (node.isLeaf) {
            int i = 0;
            while (i < node.keys.size() && key > node.keys.get(i)) i++;
            node.keys.add(i, key);
            node.values.add(i, val);
            if (node.keys.size() <= order) return null;
            int mid = (node.keys.size() + 1) / 2;
            Node right = new Node(true);
            right.keys.addAll(node.keys.subList(mid, node.keys.size()));
            right.values.addAll(node.values.subList(mid, node.values.size()));
            node.keys.subList(mid, node.keys.size()).clear();
            node.values.subList(mid, node.values.size()).clear();
            right.next = node.next;
            node.next = right;
            rightOut[0] = right;
            return right.keys.get(0);
        }
        int i = 0;
        while (i < node.keys.size() && key >= node.keys.get(i)) i++;
        Node[] childRight = new Node[1];
        Integer up = insertRec(node.children.get(i), key, val, childRight);
        if (up == null) return null;
        node.keys.add(i, up);
        node.children.add(i + 1, childRight[0]);
        if (node.keys.size() <= order) return null;
        int mid = node.keys.size() / 2;
        int promoted = node.keys.get(mid);
        Node right = new Node(false);
        right.keys.addAll(node.keys.subList(mid + 1, node.keys.size()));
        right.children.addAll(node.children.subList(mid + 1, node.children.size()));
        node.keys.subList(mid, node.keys.size()).clear();
        node.children.subList(mid + 1, node.children.size()).clear();
        rightOut[0] = right;
        return promoted;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <string>

struct BPlusNode {
    bool isLeaf;
    std::vector<int> keys;
    std::vector<std::string> values;
    std::vector<BPlusNode*> children;
    BPlusNode* next = nullptr;
    explicit BPlusNode(bool leaf = true) : isLeaf(leaf) {}
};

class BPlusTree {
    int order;
    BPlusNode* root = new BPlusNode(true);

    BPlusNode* findLeaf(int key) const {
        BPlusNode* cur = root;
        while (!cur->isLeaf) {
            int i = 0;
            while (i < (int)cur->keys.size() && key >= cur->keys[i]) ++i;
            cur = cur->children[i];
        }
        return cur;
    }

public:
    explicit BPlusTree(int ord = 3) : order(ord) {}

    std::vector<std::string> rangeScan(int low, int high) const {
        std::vector<std::string> out;
        for (auto* cur = findLeaf(low); cur; cur = cur->next) {
            for (size_t i = 0; i < cur->keys.size(); ++i) {
                if (cur->keys[i] > high) return out;
                if (cur->keys[i] >= low) out.push_back(cur->values[i]);
            }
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

type BPlusNode struct {
	isLeaf   bool
	keys     []int
	values   []string
	children []*BPlusNode
	next     *BPlusNode
}

type BPlusTree struct {
	order int
	root  *BPlusNode
}

func NewBPlusTree(order int) *BPlusTree {
	return &BPlusTree{order: order, root: &BPlusNode{isLeaf: true}}
}

func (t *BPlusTree) findLeaf(key int) *BPlusNode {
	cur := t.root
	for !cur.isLeaf {
		i := 0
		for i < len(cur.keys) && key >= cur.keys[i] {
			i++
		}
		cur = cur.children[i]
	}
	return cur
}

func (t *BPlusTree) RangeScan(low, high int) []string {
	var out []string
	for cur := t.findLeaf(low); cur != nil; cur = cur.next {
		for i, k := range cur.keys {
			if k > high {
				return out
			}
			if k >= low {
				out = append(out, cur.values[i])
			}
		}
	}
	return out
}
```

</details>


## 下一步学习与实战建议

把 B+ 树这根数据库底层支柱啃透之后，你可以沿着三条线继续打通系统设计内功。

想补齐高并发内存有序结构，立刻对比阅读 [跳表（Redis ZSet 核心）](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [跳表 vs 红黑树深度对比](https://algo.codefather.cn/compare/skip-list-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；想吃透数据库 Buffer Pool 怎么管理内存里的热点数据页，马上把大厂手撕第一题 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 拿下，顺带刷一遍 [LRU 缓存真题](https://algo.codefather.cn/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，面试官从算法聊到 MySQL 底层都能接得滴水不漏。

## 配套 LeetCode 真题

- [#146 LRU 缓存](https://leetcode.cn/problems/lru-cache/) (Medium)
- [#35 搜索插入位置](https://leetcode.cn/problems/search-insert-position/) (Easy)
- [#98 验证二叉搜索树](https://leetcode.cn/problems/validate-binary-search-tree/) (Medium)
- [#230 二叉搜索树中第 K 小的元素](https://leetcode.cn/problems/kth-smallest-element-in-a-bst/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么一棵 3 层 B+ 树就能存两千多万行数据？**

MySQL InnoDB 默认一页大小为 16KB。非叶子节点不存行数据，每条索引项只占约 14 字节（8 字节主键加上 6 字节页指针），一页就能放下约 1170 个指针；叶子页如果每行数据占 1KB，一页可存 16 行。三层树总共可容纳约 1170 × 1170 × 16 ≈ 2190 万行数据，因此查两千万表最多只需三次磁盘 IO。

**Q: 聚簇索引和二级索引（回表）有什么区别？**

InnoDB 的主键索引是聚簇索引，叶子节点直接存放完整的表行数据；而你在普通字段上创建的二级索引叶子节点只保存对应的主键值。通过二级索引查到主键后再去主键树查一次完整行记录的过程叫做「回表」，如果查询字段全部包含在联合索引里就能触发覆盖索引从而避免回表。

**Q: 为什么 MySQL 选择 B+ 树，不用红黑树或普通 B 树来做索引？**

红黑树是二叉树，千万级数据树高超过二十层，单次查询可能触发二十多次磁盘随机 IO；而普通 B 树在非叶子节点也存整行数据导致单页分支数大减且叶子之间没有链表。B+ 树把数据全压在叶子层并用双向链表串起来，既让树极矮（三到四层），又让 BETWEEN 范围查询和 ORDER BY 变成高效的顺序扫描。

**Q: 为什么数据库主键通常推荐使用自增整数，尽量别用随机 UUID？**

使用自增整数主键时，新记录总是顺序追加到当前最右侧的叶子页末尾，写满后再平滑开辟新页，几乎不会破坏现有结构；而无序的随机 UUID 会让新数据不断插到已满的中间叶子页里，频繁引发代价高昂的「页分裂」与大量数据搬运，还会留下大量磁盘碎片。

**Q: 为什么数据库联合索引要遵循「最左前缀匹配原则」？**

B+ 树对联合索引 (a, b, c) 排序时，是先按第一个字段 a 整体有序，只有当 a 相等时才按 b 局部有序，再按 c 排序。因此如果查询条件跳过 a 直接查 b，数据在全局上是无序的，索引树无法直接二分定位，只能退化为扫描。

**Q: 什么情况下 B+ 树索引会失效，或者优化器宁愿走全表扫描？**

在索引列上套用函数运算、以通配符开头做模糊查询（如 LIKE '%abc'）、发生隐式类型转换，或者查询命中行数占比过高（大量随机回表的成本超过直接顺序扫聚簇索引）时，查询优化器都会放弃走索引直接回退为全表扫描。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# B 树 (B-Tree)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

B 树（B-Tree）是一种专门为磁盘与外存读写设计的多路平衡搜索树，每个节点对齐一个磁盘页，内部同时存放多个有序键、对应的数据指针以及指向下一层的多个分支。它靠极高的单页分支数把树高狠狠压扁，从而把磁盘 I/O 次数从几十次降到三四次。

操作系统的现代文件系统元数据（如 APFS、Btrfs、NTFS）、MongoDB 等文档存储引擎的索引结构，都在广泛使用 B 树家族。

刚开始接触 B 树的同学，最先要建立的核心直觉就是「矮胖省磁盘 I/O」。只要看懂节点如何按磁盘页打包、插满后如何把中位数向上推完成自底向上分裂，后续理解 MySQL 的 B+ 树也会水到渠成。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

![B 树 Whiteboard Diagram](../../../../assets/whiteboard/b-tree-zh.jpg)

## 从图书馆取书推车看懂 B 树

平时在内存里写代码，CPU 访问数组或链表节点的时间都是纳秒级，快到眨眼都跟不上。可一旦数据量膨胀到几千万行，内存条装不下了，数据必须落到 SSD 或机械硬盘上，整个世界的游戏规则瞬间就变了。

鱼皮打个通俗的比方。内存条就像摆在你手边的草稿纸，翻一眼几乎不花时间；而磁盘更像街对面的大型档案馆，每次跑过去取一趟资料耗时是看草稿纸的几万甚至十几万倍。

如果你用 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [AVL 树](https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把 100 万条数据存到磁盘上，因为二叉树每个节点只能分 2 条叉，树高会飙到 20 层左右。每往下跳 1 层就得跑一趟档案馆读 1 次磁盘，查一条记录来回跑 20 趟，再快的 CPU 也只能干坐着等磁盘。

B 树（B-Tree，这里的 B 代表 Balanced 平衡，并不是 Binary 二叉）用了一个特别实在的办法，既然每次跑档案馆的腿脚费这么贵，而且操作系统读磁盘本来就是按「一整页（常见 4KB 或 16KB）」批量搬运的，干嘛每次只拿 1 个键回来呢？

![二叉树与多路平衡 B 树磁盘 I/O 次数对比](../../../../assets/whiteboard/b-tree-disk-page-zh.jpg)

推一辆能装几百个书签的推车过去，把一整页有序键和分叉指针一次性搬回内存。把一个节点的分支数从 2 扩到几百路之后，同样存放 100 万条数据，树高直接从 20 层压扁到区区 3 层，查任何一条记录最多只要跑 3 趟磁盘。

## B 树节点的组织规矩

为了既能把树压扁，又不至于让节点长得歪歪扭扭失去平衡，一棵 $m$ 阶 B 树（即单个节点最多拥有 $m$ 个子节点）给自己立了四条硬规矩。

第一条，每个节点内部按升序存放多个键（Key），而且**键和数据（或数据记录指针）在内部节点与叶子节点里都会直接存放**。所以如果目标键刚好住在根节点或高层内部节点里，查找当场就能命中返回，不必非得一路走到最底层的叶子。

第二条，如果某个内部节点存了 $k$ 个有序键，它就会把整条数轴切成 $k + 1$ 段区间，正好挂出 $k + 1$ 根子节点指针。拿顶图里的根节点 `[10 | 25]` 来说，最左分支全小于 `10`，中间分支全落在 `10` 到 `25` 之间，最右分支全大于 `25`。

第三条，除了根节点之外，每个节点至少要装满一半左右（至少 $\lceil m/2 \rceil - 1$ 个键，最多 $m - 1$ 个键）。这样既不会把磁盘页浪费成空壳，又留出了后续插入新键的缓冲空位。

第四条，**整棵 B 树的所有叶子节点永远处在完全相同的深度**。不管你往里插入多少随机乱序的数据，左右两边的树高绝不会出现一边 3 层、一边 10 层的瘸腿现象。

## 满容上推分裂怎么保住绝对平衡

看到「所有叶子永远在同一层」，很多同学会犯嘀咕，普通二叉搜索树是在叶子底下不断挂新节点向下生长的，很容易长歪；B 树凭什么能永远保持左右齐平呢？

秘诀在于 B 树的生长方向完全反着来，它是**自底向上分裂生长**的。我们拿一个上限为 3 个键的节点 `[10 | 20 | 30]` 现场走一遍插入 `25` 的过程。

![B 树节点满容溢出与中位数上推分裂过程](../../../../assets/whiteboard/b-tree-node-split-zh.jpg)

新来的 `25` 按顺序插进去之后，节点暂时撑成了 4 个键 `[10 | 20 | 25 | 30]`，超出了单页容量上限。这时候 B 树毫不犹豫地挑出正中间的中位数 `20` 把它往上推交给父节点，同时把剩下的左半边 `[10]` 和右半边 `[25 | 30]` 拆成两个独立兄弟节点挂在 `20` 的左右两侧。

要是父节点接收 `20` 后也撑满了怎么办？照样把父节点的中位数继续往上推。只有一路连锁分裂把最顶上的根节点也撑爆时，新推上去的中位数才会成为全新的树根，整棵树的高度才顺理成章集体加 1 层，所有叶子的深度也同步加 1，绝对平衡就是这样天然守住的。

删除元素时刚好是分裂的逆动作。如果删完后某个节点剩下的键低于半满下限，它先看左右亲兄弟谁家有富余，够的话借一个键顺带通过父节点轮转补位；如果左右兄弟都刚过温饱线借不出，就拉上一个兄弟连同父节点里的分隔键一起合并成一个节点。

| 常见操作 | 底层过程 | 时间复杂度（磁盘 I/O） |
| --- | --- | --- |
| 点查 `search(k)` | 逐页在节点内二分定位，内部节点命中即直接返回 | $O(\log_m n)$ 次磁盘页读 |
| 插入 `insert(k)` | 落到对应叶子页有序写入，满容时中位数上推分裂 | $O(\log_m n)$ |
| 删除 `delete(k)` | 内部删除可用前驱/后继替补，欠满时向兄弟借位或合并 | $O(\log_m n)$ |
| 范围查询 | 需沿树做中序遍历，在父子节点页之间反复上下跳动 | $O(\log_m n + k)$（跨页跳动多） |

**因为节点内键是有序排列的，单页读进内存后 CPU 在页内只需做微秒级的 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，真正决定快慢的永远是树高 $\log_m n$ 对应的磁盘 I/O 次数。**

## 企业级系统里 B 树都在干什么

聊起数据库索引大家嘴边常挂着 B+ 树，但普通 B 树在真实基础软件里依然坐镇着好几块关键阵地。

第一块阵地是现代操作系统的**文件系统元数据管理**。你电脑硬盘里动辄几十万个文件夹、文件名和空闲磁盘块区间，macOS 的 APFS、Linux 的 Btrfs 和 XFS、Windows 的 NTFS 底层目录索引和块分配表几乎清一色采用 B 树及其变种，靠极低的树高让海量文件查找和目录更新稳如泰山。

第二块阵地是以 **MongoDB** 为代表的文档存储引擎。MongoDB 面向海量 JSON 文档的高频按主键点查场景，由于 B 树允许数据指针直接住在高层内部节点里，热点高频文档一旦落在靠近根部的页里，查一次甚至不需要下探到叶子层就能直接返回。

第三块阵地是各类**嵌入式键值存储与磁盘字典索引**，当业务主要围绕精确主键查单条记录、且希望减少冗余键拷贝时，经典 B 树结构紧凑直接，非常合适。

另外在后端面试里，像面试鸭的高频数据库题库中，「为什么内存索引常用红黑树，落盘索引要换 B 树和 B+ 树」几乎是必考题。把磁盘页对齐、局部性原理和树高对数底数从 2 放大到几百这三点讲顺，面试官基本就会频频点头。

## B 树和两类常见树的区别

把 B 树放在树家族里横向一比，它的定位会格外清楚。

拿 B 树和 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 对比，它们俩并不是谁淘汰谁，而是各管一块硬件地盘。数据全在内存里时，节点体积小、旋转次数有常数上限的红黑树操作最利索（比如 Java 的 `TreeMap` 和 Linux 进程调度器）；数据大到必须落盘时，单次寻道太贵，多路打包的 B 树把树高从 20 层压到 3 层，优势立竿见影。

再拿 B 树和它的升级亲兄弟 [B+ 树](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 对比，差距藏在两个细节里。B 树把整行数据也塞进了内部节点，导致同样 16KB 的一页能装下的分支指针数量大幅缩水，树高偏高一点；而且 B 树叶子之间没有链表串联，碰到 SQL 里的 `BETWEEN` 范围查询，必须在父子节点页之间上上下下来回中序遍历。正是为了治好这两个痛点，关系型数据库才进化出了 B+ 树。详细选型对照可以直接看 [B 树 vs B+ 树深度对比](https://algo.codefather.cn/compare/b-tree-vs-b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现一棵会分裂的 B 树

不少教程讲完 B 树原理就草草收场，其实用最小度数 `t`（每个非根节点键数在 `t - 1` 到 `2t - 1` 之间）来实现一棵支持查找和「预分裂插入」的经典 B 树，核心骨架非常清晰。

下面这份代码采用了《算法导论》里最优雅的**单趟预分裂策略**，顺着树往下找插入位置时，只要遇到已经装满 `2t - 1` 个键的子节点就提前一分为二，这样一路走到叶子直接插进去就行，完全不用再写繁琐的向上回溯逻辑。你可以点击运行亲眼看看节点分裂与中序有序输出。

#### 💻 最小度数 t 经典 B 树实现（查找 + 预分裂插入）

<details open>
<summary><b>Python</b></summary>

```python
class BTreeNode:
    def __init__(self, t: int, leaf: bool = True):
        self.t = t
        self.leaf = leaf
        self.keys = []
        self.children = []

class BTree:
    def __init__(self, t: int = 2):
        self.t = t
        self.root = BTreeNode(t, True)

    def search(self, key: int, node=None) -> bool:
        node = self.root if node is None else node
        i = 0
        while i < len(node.keys) and key > node.keys[i]:
            i += 1
        if i < len(node.keys) and node.keys[i] == key:
            return True
        return False if node.leaf else self.search(key, node.children[i])

    def _split_child(self, parent: BTreeNode, idx: int) -> None:
        t = self.t
        full = parent.children[idx]
        right = BTreeNode(t, full.leaf)
        median = full.keys[t - 1]
        right.keys = full.keys[t:]
        full.keys = full.keys[:t - 1]
        if not full.leaf:
            right.children = full.children[t:]
            full.children = full.children[:t]
        parent.children.insert(idx + 1, right)
        parent.keys.insert(idx, median)

    def insert(self, key: int) -> None:
        if len(self.root.keys) == 2 * self.t - 1:
            next_root = BTreeNode(self.t, False)
            next_root.children.append(self.root)
            self._split_child(next_root, 0)
            self.root = next_root
        self._insert_non_full(self.root, key)

    def _insert_non_full(self, node: BTreeNode, key: int) -> None:
        i = len(node.keys) - 1
        if node.leaf:
            while i >= 0 and key < node.keys[i]:
                i -= 1
            node.keys.insert(i + 1, key)
            return
        while i >= 0 and key < node.keys[i]:
            i -= 1
        i += 1
        if len(node.children[i].keys) == 2 * self.t - 1:
            self._split_child(node, i)
            if key > node.keys[i]:
                i += 1
        self._insert_non_full(node.children[i], key)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BTreeNode {
  constructor(t, leaf = true) {
    this.t = t;          // 最小度数：键数上限为 2t - 1
    this.leaf = leaf;
    this.keys = [];
    this.children = [];
  }
}

class BTree {
  constructor(t = 2) {
    this.t = t;
    this.root = new BTreeNode(t, true);
  }

  // O(log_t n) 逐层二分/有序查找，内部节点命中立即返回
  search(key, node = this.root) {
    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) i++;
    if (i < node.keys.length && node.keys[i] === key) return { node, index: i };
    if (node.leaf) return null;
    return this.search(key, node.children[i]);
  }

  // 把 parent.children[idx]（已满 2t - 1 个键）一分为二，中位数上推给 parent
  _splitChild(parent, idx) {
    const t = this.t;
    const full = parent.children[idx];
    const right = new BTreeNode(t, full.leaf);
    const median = full.keys[t - 1];

    right.keys = full.keys.slice(t);
    full.keys = full.keys.slice(0, t - 1);
    if (!full.leaf) {
      right.children = full.children.slice(t);
      full.children = full.children.slice(0, t);
    }

    parent.children.splice(idx + 1, 0, right);
    parent.keys.splice(idx, 0, median);
  }

  insert(key) {
    const r = this.root;
    if (r.keys.length === 2 * this.t - 1) {
      const nextRoot = new BTreeNode(this.t, false);
      nextRoot.children.push(r);
      this._splitChild(nextRoot, 0);
      this.root = nextRoot;
    }
    this._insertNonFull(this.root, key);
  }

  _insertNonFull(node, key) {
    let i = node.keys.length - 1;
    if (node.leaf) {
      while (i >= 0 && key < node.keys[i]) i--;
      node.keys.splice(i + 1, 0, key);
      return;
    }
    while (i >= 0 && key < node.keys[i]) i--;
    i++;
    if (node.children[i].keys.length === 2 * this.t - 1) {
      this._splitChild(node, i);
      if (key > node.keys[i]) i++;
    }
    this._insertNonFull(node.children[i], key);
  }

  inorder(node = this.root, out = []) {
    for (let i = 0; i < node.keys.length; i++) {
      if (!node.leaf) this.inorder(node.children[i], out);
      out.push(node.keys[i]);
    }
    if (!node.leaf) this.inorder(node.children[node.keys.length], out);
    return out;
  }
}

// 运行演示与自测（t = 2，单节点上限 3 个键）
const bt = new BTree(2);
[10, 20, 30, 25, 5, 15, 35, 12].forEach((k) => bt.insert(k));
const sorted = bt.inorder();
console.log("根节点键:", bt.root.keys, "中序有序输出:", sorted);
console.log("查找 25:", bt.search(25) !== null, "查找 99:", bt.search(99) !== null);
console.log(
  JSON.stringify(sorted) === "[5,10,12,15,20,25,30,35]" && bt.search(25) && !bt.search(99)
    ? "✅ B 树节点分裂与查找验证全部通过"
    : "❌ 检查实现"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class BTreeNode {
  keys: number[] = [];
  children: BTreeNode[] = [];
  constructor(public t: number, public leaf = true) {}
}

class BTree {
  root: BTreeNode;
  constructor(private t = 2) {
    this.root = new BTreeNode(t, true);
  }

  search(key: number, node: BTreeNode = this.root): boolean {
    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) i++;
    if (i < node.keys.length && node.keys[i] === key) return true;
    return node.leaf ? false : this.search(key, node.children[i]);
  }

  private splitChild(parent: BTreeNode, idx: number): void {
    const t = this.t;
    const full = parent.children[idx];
    const right = new BTreeNode(t, full.leaf);
    const median = full.keys[t - 1];
    right.keys = full.keys.slice(t);
    full.keys = full.keys.slice(0, t - 1);
    if (!full.leaf) {
      right.children = full.children.slice(t);
      full.children = full.children.slice(0, t);
    }
    parent.children.splice(idx + 1, 0, right);
    parent.keys.splice(idx, 0, median);
  }

  insert(key: number): void {
    if (this.root.keys.length === 2 * this.t - 1) {
      const nextRoot = new BTreeNode(this.t, false);
      nextRoot.children.push(this.root);
      this.splitChild(nextRoot, 0);
      this.root = nextRoot;
    }
    this.insertNonFull(this.root, key);
  }

  private insertNonFull(node: BTreeNode, key: number): void {
    let i = node.keys.length - 1;
    if (node.leaf) {
      while (i >= 0 && key < node.keys[i]) i--;
      node.keys.splice(i + 1, 0, key);
      return;
    }
    while (i >= 0 && key < node.keys[i]) i--;
    i++;
    if (node.children[i].keys.length === 2 * this.t - 1) {
      this.splitChild(node, i);
      if (key > node.keys[i]) i++;
    }
    this.insertNonFull(node.children[i], key);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BTree {
    static class Node {
        boolean leaf;
        List<Integer> keys = new ArrayList<>();
        List<Node> children = new ArrayList<>();
        Node(boolean leaf) { this.leaf = leaf; }
    }

    private final int t;
    private Node root;

    public BTree(int t) {
        this.t = t;
        this.root = new Node(true);
    }

    public boolean search(int key) {
        return search(root, key);
    }

    private boolean search(Node node, int key) {
        int i = 0;
        while (i < node.keys.size() && key > node.keys.get(i)) i++;
        if (i < node.keys.size() && node.keys.get(i) == key) return true;
        return !node.leaf && search(node.children.get(i), key);
    }

    private void splitChild(Node parent, int idx) {
        Node full = parent.children.get(idx);
        Node right = new Node(full.leaf);
        int median = full.keys.get(t - 1);
        right.keys.addAll(full.keys.subList(t, full.keys.size()));
        full.keys.subList(t - 1, full.keys.size()).clear();
        if (!full.leaf) {
            right.children.addAll(full.children.subList(t, full.children.size()));
            full.children.subList(t, full.children.size()).clear();
        }
        parent.children.add(idx + 1, right);
        parent.keys.add(idx, median);
    }

    public void insert(int key) {
        if (root.keys.size() == 2 * t - 1) {
            Node nextRoot = new Node(false);
            nextRoot.children.add(root);
            splitChild(nextRoot, 0);
            root = nextRoot;
        }
        insertNonFull(root, key);
    }

    private void insertNonFull(Node node, int key) {
        int i = node.keys.size() - 1;
        if (node.leaf) {
            while (i >= 0 && key < node.keys.get(i)) i--;
            node.keys.add(i + 1, key);
            return;
        }
        while (i >= 0 && key < node.keys.get(i)) i--;
        i++;
        if (node.children.get(i).keys.size() == 2 * t - 1) {
            splitChild(node, i);
            if (key > node.keys.get(i)) i++;
        }
        insertNonFull(node.children.get(i), key);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

struct BTreeNode {
    bool leaf;
    std::vector<int> keys;
    std::vector<BTreeNode*> children;
    explicit BTreeNode(bool isLeaf = true) : leaf(isLeaf) {}
};

class BTree {
    int t;
    BTreeNode* root;

    void splitChild(BTreeNode* parent, int idx) {
        BTreeNode* full = parent->children[idx];
        auto* right = new BTreeNode(full->leaf);
        int median = full->keys[t - 1];
        right->keys.assign(full->keys.begin() + t, full->keys.end());
        full->keys.resize(t - 1);
        if (!full->leaf) {
            right->children.assign(full->children.begin() + t, full->children.end());
            full->children.resize(t);
        }
        parent->children.insert(parent->children.begin() + idx + 1, right);
        parent->keys.insert(parent->keys.begin() + idx, median);
    }

    void insertNonFull(BTreeNode* node, int key) {
        int i = (int)node->keys.size() - 1;
        if (node->leaf) {
            while (i >= 0 && key < node->keys[i]) --i;
            node->keys.insert(node->keys.begin() + i + 1, key);
            return;
        }
        while (i >= 0 && key < node->keys[i]) --i;
        ++i;
        if ((int)node->children[i]->keys.size() == 2 * t - 1) {
            splitChild(node, i);
            if (key > node->keys[i]) ++i;
        }
        insertNonFull(node->children[i], key);
    }

public:
    explicit BTree(int minDegree = 2) : t(minDegree), root(new BTreeNode(true)) {}

    bool search(int key, BTreeNode* node = nullptr) const {
        if (!node) node = root;
        int i = 0;
        while (i < (int)node->keys.size() && key > node->keys[i]) ++i;
        if (i < (int)node->keys.size() && node->keys[i] == key) return true;
        return !node->leaf && search(key, node->children[i]);
    }

    void insert(int key) {
        if ((int)root->keys.size() == 2 * t - 1) {
            auto* nextRoot = new BTreeNode(false);
            nextRoot->children.push_back(root);
            splitChild(nextRoot, 0);
            root = nextRoot;
        }
        insertNonFull(root, key);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type BTreeNode struct {
	leaf     bool
	keys     []int
	children []*BTreeNode
}

type BTree struct {
	t    int
	root *BTreeNode
}

func NewBTree(t int) *BTree {
	return &BTree{t: t, root: &BTreeNode{leaf: true}}
}

func (bt *BTree) Search(key int) bool {
	return searchNode(bt.root, key)
}

func searchNode(node *BTreeNode, key int) bool {
	i := 0
	for i < len(node.keys) && key > node.keys[i] {
		i++
	}
	if i < len(node.keys) && node.keys[i] == key {
		return true
	}
	if node.leaf {
		return false
	}
	return searchNode(node.children[i], key)
}

func (bt *BTree) splitChild(parent *BTreeNode, idx int) {
	t := bt.t
	full := parent.children[idx]
	right := &BTreeNode{leaf: full.leaf}
	median := full.keys[t-1]
	right.keys = append([]int(nil), full.keys[t:]...)
	full.keys = full.keys[:t-1]
	if !full.leaf {
		right.children = append([]*BTreeNode(nil), full.children[t:]...)
		full.children = full.children[:t]
	}
	parent.children = append(parent.children, nil)
	copy(parent.children[idx+2:], parent.children[idx+1:])
	parent.children[idx+1] = right
	parent.keys = append(parent.keys, 0)
	copy(parent.keys[idx+1:], parent.keys[idx:])
	parent.keys[idx] = median
}

func (bt *BTree) Insert(key int) {
	if len(bt.root.keys) == 2*bt.t-1 {
		nextRoot := &BTreeNode{leaf: false, children: []*BTreeNode{bt.root}}
		bt.splitChild(nextRoot, 0)
		bt.root = nextRoot
	}
	bt.insertNonFull(bt.root, key)
}

func (bt *BTree) insertNonFull(node *BTreeNode, key int) {
	i := len(node.keys) - 1
	if node.leaf {
		for i >= 0 && key < node.keys[i] {
			i--
		}
		node.keys = append(node.keys, 0)
		copy(node.keys[i+2:], node.keys[i+1:])
		node.keys[i+1] = key
		return
	}
	for i >= 0 && key < node.keys[i] {
		i--
	}
	i++
	if len(node.children[i].keys) == 2*bt.t-1 {
		bt.splitChild(node, i)
		if key > node.keys[i] {
			i++
		}
	}
	bt.insertNonFull(node.children[i], key)
}
```

</details>


## 常见变种与下一步路线

从经典 B 树出发，存储工程界演化出了几款名声响亮的衍生家族。除了马上要学的 B+ 树，还有在满容时不急着一分为二、而是先分流给兄弟节点、等兄弟也满再把两个节点拆成三个的 **B* 树**（把磁盘页平均利用率从 50% 提到 66%）；还有在 Btrfs 和 LMDB 里用来实现无锁并发快照的 **写时复制（Copy-on-Write）B 树**。

趁着现在对磁盘页和节点分裂的画面感最清晰，下一步马上进入 [B+ 树（MySQL 索引）](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 看清 InnoDB 是如何靠两处改动让范围查询性能翻倍的，顺手翻一遍 [B 树 vs B+ 树深度对比](https://algo.codefather.cn/compare/b-tree-vs-b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，也可以结合 [验证二叉搜索树](https://algo.codefather.cn/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [二叉搜索树中第 K 小的元素](https://algo.codefather.cn/problems/230-kth-smallest-element-in-a-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固有序树搜索的编码手感。

## 配套 LeetCode 真题

- [#98 验证二叉搜索树](https://leetcode.cn/problems/validate-binary-search-tree/) (Medium)
- [#230 二叉搜索树中第 K 小的元素](https://leetcode.cn/problems/kth-smallest-element-in-a-bst/) (Medium)
- [#35 搜索插入位置](https://leetcode.cn/problems/search-insert-position/) (Easy)
- [#146 LRU 缓存](https://leetcode.cn/problems/lru-cache/) (Medium)

## 常见问题 (FAQ)

**Q: B 树的「B」到底是什么意思，网上有人说 Balanced，有人说 Bayer，哪个对？**

B 树由 Rudolf Bayer 和 Edward McCreight 在 1972 年发明，他们当年并未正式指定缩写含义，业界普遍将其理解为 Balanced（平衡多路树），也有人调侃是 Boeing（波音实验室）或 Bayer。唯一要避开的误区是千万别把它当成 Binary（二叉树）。

**Q: 既然 B 树可以在内部节点提前命中返回，为什么 MySQL 还是选了 B+ 树？**

因为内部节点一旦塞进整行数据，单页（16KB）能存的索引分支数会暴跌，整棵树反而容易多出一两层磁盘 I/O；再加上业务 SQL 里充斥着 BETWEEN 范围查询和 ORDER BY 排序，B+ 树把叶子用双向链表串成一排的顺序扫表优势，远超 B 树偶尔在高层提前命中的收益。

**Q: B 树节点内部查找某个键为什么快，不需要逐个从头扫吗？**

B 树节点里的所有键严格按升序紧密排列在连续内存页里。磁盘把这一整页搬进内存之后，CPU 直接对页内几百个有序键做二分查找，最多比较 8 到 10 次（微秒甚至纳秒级）就能锁定目标键或对应的下一层子指针，耗时相比毫秒级磁盘 I/O 几乎可以忽略。

**Q: 为什么工程里设定 B 树单个节点的大小时，总是对齐 4KB 或 16KB？**

操作系统虚拟内存页和 SSD/硬盘的底层读写块通常是 4KB（或其整数倍如 InnoDB 的 16KB）。把一个 B 树节点严丝合缝塞进 1 个磁盘页里，能保证一次物理磁盘 I/O 恰好读回一个完整节点，既不跨页多读一次，也不会读回一堆无用的空白字节。

**Q: B 树和 B* 树有什么区别？**

普通 B 树在节点插满时会立刻一分为二，分裂后的两个新节点最低只剩一半空间装了数据（空间利用率下限 50%）。B* 树在内部节点之间也加上了指向兄弟节点的指针，插满时先匀一部分键给未满的兄弟，等兄弟也满时再把两个节点合起来拆成三个，把空间利用率下限提升到三分之二（66%）。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

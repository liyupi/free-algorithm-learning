# B-Tree (B 树)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A B-Tree is a self-balancing multi-way search tree engineered specifically for disk and block storage. Each node aligns to a single disk page and packs multiple sorted keys alongside data pointers and child branches, flattening tree height dramatically to cut expensive disk I/O from dozens of seeks down to just three or four.

Modern filesystems (APFS, Btrfs, XFS, NTFS) and document database storage engines rely heavily on the B-Tree family for fast on-disk indexing.

The #1 beginner intuition for B-Trees is "wide and flat beats disk I/O." Once you picture each node as a full disk page and see how full nodes split by promoting their median key upward, B+ Trees in MySQL become effortless to understand.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

![B-Tree Whiteboard Diagram](../../../../assets/whiteboard/b-tree-en.jpg)

## Understanding B-Trees Through a Library Cart

In RAM, chasing pointers takes nanoseconds. Once your dataset outgrows memory and lands on SSD or spinning disks, the rules change overnight: reading a block from disk is orders of magnitude slower than touching RAM.

Think of RAM as a notepad right beside your keyboard, and disk storage as an archive across the street. If you store 1 million records on disk inside a [Red-Black Tree](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [AVL Tree](https://algo.codefather.cn/en/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), each node branches only 2 ways, pushing height to ~20 levels. Every hop down costs another round trip across the street—20 disk reads just to find one record.

A **B-Tree** ("B" stands for Balanced, not Binary) solves this hardware mismatch head-on. Since disks always transfer data in whole blocks (typically 4KB or 16KB pages) anyway, why haul back 1 key per trip when one cart can carry hundreds of sorted keys and child pointers in a single page read?

![Binary Search Tree vs Multi-Way Balanced B-Tree disk I/O comparison](../../../../assets/whiteboard/b-tree-disk-page-en.jpg)

Widening branching factor from 2 to hundreds crushes a 20-level tree down to just 3 flat levels for the exact same million keys, slashing disk I/O dramatically.

## Core Invariants of an Order-m B-Tree

To keep every page full enough and every branch balanced, an order-$m$ B-Tree enforces four strict rules:

1. **Keys and payloads live together in every node**: both internal and leaf nodes hold sorted keys alongside their data records (or record pointers), so searching for a key located in an internal node finishes early without descending all the way to a leaf.
2. **Multi-way interval routing**: an internal node with $k$ sorted keys partitions the key space into $k + 1$ child subtrees. In the hero root `[10 | 25]`, the left subtree holds `< 10`, middle holds `10..25`, and right holds `> 25`.
3. **At least half full**: every node except the root holds between $\lceil m/2 \rceil - 1$ and $m - 1$ keys, avoiding half-empty pages while leaving room for inserts.
4. **Uniform leaf depth**: every single leaf resides at the exact same level, guaranteeing balanced $O(\log_m n)$ height under any insertion order.

## Bottom-Up Growth via Node Overflow Splits

Ordinary binary search trees grow downward by attaching new leaves, which lets skewed paths stretch arbitrarily deep. A B-Tree stays perfectly level because it grows **bottom-up via splits**.

![B-Tree node overflow split promoting median key upward](../../../../assets/whiteboard/b-tree-node-split-en.jpg)

Suppose a node holding at most 3 keys already contains `[10 | 20 | 30]` and we insert `25`. Temporarily overflowing to `[10 | 20 | 25 | 30]`, the B-Tree promotes the median `20` upward into the parent and splits the remaining keys into two balanced siblings `[10]` and `[25 | 30]`. If the root itself overflows, promoting its median creates a brand-new root—increasing the depth of **all** leaves simultaneously by 1.

Deletion reverses the logic: if removing a key drops a node below its minimum occupancy, it first borrows a key from a rich sibling via parent rotation, or merges with a sibling plus the parent separator key if neither sibling has spare keys.

| Operation | Underlying Mechanics | Complexity (Disk I/Os) |
| --- | --- | --- |
| Point Search `search(k)` | Binary search inside each loaded page; may hit inside internal nodes | $O(\log_m n)$ page reads |
| Insert `insert(k)` | Insert sorted into leaf page; split and promote median on overflow | $O(\log_m n)$ |
| Delete `delete(k)` | Replace internal key with predecessor/successor; borrow or merge if underfull | $O(\log_m n)$ |
| Range Scan | Requires in-order traversal hopping up and down parent/child pages | $O(\log_m n + k)$ (more random jumps) |

**Once a page is in RAM, CPU [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) inside the page takes microseconds—tree height $\log_m n$ (disk page reads) dominates total latency.**

## Where B-Trees Power Production Systems

First, **modern filesystems** rely on the B-Tree family for directory entries, metadata, and free-space extent tracking—including macOS APFS, Linux Btrfs and XFS, and Windows NTFS.

Second, document engines like **MongoDB** favor fast single-document lookups by key; because B-Tree internal nodes store data pointers directly, hot keys near the root can resolve without descending all the way to the leaves.

Third, embedded key-value stores and disk-backed dictionaries use classic B-Trees whenever compact single-key lookups matter more than wide sequential scans.

## Comparing B-Trees With Neighboring Trees

Against a [Red-Black Tree](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), the split is purely RAM vs. Disk: Red-Black Trees shine in memory (Java `TreeMap`, Linux CFS) where node overhead stays small and rotations are $O(1)$, while B-Trees shine on disk where minimizing page fetches wins by orders of magnitude.

Against its successor the [B+ Tree](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), storing full payloads inside internal B-Tree nodes reduces keys per 16KB page (smaller fan-out), and lacking linked leaves forces range queries to bounce up and down internal nodes. Dive deeper in [B-Tree vs. B+ Tree](https://algo.codefather.cn/en/compare/b-tree-vs-b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On Implementation: Proactive-Split B-Tree

Implementing a B-Tree using minimum degree `t` (keys per non-root node in `[t - 1, 2t - 1]`) becomes surprisingly clean with **proactive single-pass splitting**: as `insert` walks down from the root, any full child (`2t - 1` keys) splits immediately before descending, eliminating messy upward backtracking.

#### 💻 Minimum-Degree B-Tree (Search + Proactive-Split Insert)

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


## Variants & What to Learn Next

Two notable relatives extend this blueprint: **B* Trees** redistribute keys to a sibling before performing a 2-to-3 split (raising minimum page fill from 50% to 66%), and **Copy-on-Write B-Trees** (used in Btrfs and LMDB) enable lock-free snapshots by allocating new path pages on write.

With disk pages and median splits fresh in mind, jump straight to [B+ Tree (Database Index)](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [B-Tree vs. B+ Tree](https://algo.codefather.cn/en/compare/b-tree-vs-b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how MySQL InnoDB supercharges range scans, and sharpen ordered-tree intuition on [Validate Binary Search Tree](https://algo.codefather.cn/en/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#98 Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) (Medium)
- [#230 Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) (Medium)
- [#35 Search Insert Position](https://leetcode.com/problems/search-insert-position/) (Easy)
- [#146 LRU Cache](https://leetcode.com/problems/lru-cache/) (Medium)

## Frequently Asked Questions

**Q: What does the 'B' in B-Tree actually stand for?**

Inventors Rudolf Bayer and Edward McCreight never officially fixed one meaning in 1972; industry convention interprets it as Balanced (multi-way). Just never mistake it for Binary.

**Q: If B-Trees can hit keys early inside internal nodes, why did MySQL choose B+ Trees instead?**

Storing full rows inside 16KB internal pages slashes fan-out and makes the tree taller, while real SQL workloads rely heavily on BETWEEN range scans and ORDER BY where a B+ Tree's linked leaf chain wins decisively.

**Q: How does a B-Tree locate a key inside a node with hundreds of keys?**

Keys inside each node stay sorted in contiguous page memory. Once loaded into RAM, the CPU runs binary search across those hundreds of keys in nanoseconds—negligible compared to a disk I/O.

**Q: Why are B-Tree node sizes aligned to 4KB or 16KB in real systems?**

OS memory pages and SSD/HDD blocks operate in 4KB multiples (like InnoDB's 16KB). Matching one node to one disk page ensures a single physical I/O fetches an entire node with zero wasted half-page reads.

**Q: What is the difference between a B-Tree and a B* Tree?**

A standard B-Tree splits a full node immediately into two half-full nodes (50% min occupancy). A B* Tree links sibling nodes and overflows keys to a neighbor first, splitting two full siblings into three nodes (66% min occupancy).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# B+ Tree (Database Index) (B+ 树（MySQL 索引）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A B+ Tree is the core indexing engine powering MySQL InnoDB and most relational databases. It refines the plain B-Tree with two decisive upgrades: internal pages store only routing keys and child page pointers (maximizing fan-out per 16KB disk page), while all full rows live exclusively in doubly linked leaf pages.

Production order range queries, paginated sorted feeds, primary key lookups, and composite covering indexes all depend on B+ Trees for millisecond latency.

Lock in two core intuitions first: featherweight internal directories keep the tree 3 levels flat (holding 20M+ rows), and linked leaves turn SQL range queries into fast sequential scans.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

![B+ Tree (Database Index) Whiteboard Diagram](../../../../assets/whiteboard/b-plus-tree-en.jpg)

## Understanding B+ Trees Through a Dictionary Index

Open a thick reference dictionary: the front index pages print only compact ranges and page numbers—never full definitions—so just three pages index the entire book. Once you flip to page 318, reading entries from page 318 through 325 means turning consecutive pages smoothly without ever flipping back to the front index.

MySQL InnoDB's **B+ Tree** applies that exact blueprint atop the classic [B-Tree](https://algo.codefather.cn/en/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with two targeted upgrades:

1. **Featherweight internal nodes**: internal pages store only routing keys and child page pointers—zero row payloads—dramatically increasing how many branches fit inside one 16KB disk page.
2. **Doubly linked leaves**: every complete row resides in the bottom leaf level, chained together in sorted order via `prev` / `next` pointers so range queries and `ORDER BY` scans glide sequentially.

## How a 3-Level B+ Tree Holds 20+ Million Rows

Let's verify the famous InnoDB back-of-the-envelope math directly.

![16KB internal page fan-out comparison: B-Tree vs MySQL InnoDB B+ Tree](../../../../assets/whiteboard/b-plus-tree-vs-btree-en.jpg)

InnoDB reads and writes disk in **16KB (16,384-byte)** pages. With an 8-byte `BIGINT` primary key and a 6-byte InnoDB child page pointer, each internal index entry takes just **14 bytes**—meaning one 16KB internal page packs roughly `16,384 / 14 ≈ 1,170` child pointers!

Compare that against a plain B-Tree carrying 1KB rows inside internal pages (~16 branches per page). Two internal B+ Tree levels already fan out to `1,170 × 1,170 ≈ 1.37 million` leaf pages. Assuming ~1KB per data row (16 rows per 16KB leaf page), a 3-level B+ Tree holds:

$$1170 \times 1170 \times 16 \approx 21.9 \text{ million rows}$$

**Better yet, InnoDB keeps the root and hot upper pages warm inside its memory Buffer Pool, so querying a 20-million-row table typically triggers only 1 to 2 physical disk I/Os.**

## Gliding Across Linked Leaves for Range Queries

Real SQL workloads rarely run equality lookups alone; they constantly run `BETWEEN`, pagination, and `ORDER BY`.

![B+ Tree range scan gliding horizontally across doubly linked leaf pages](../../../../assets/whiteboard/b-plus-tree-range-scan-en.jpg)

For `WHERE id BETWEEN 8 AND 25`, the engine descends once from the root to locate the starting leaf `[8, 10]`, then glides right along the leaf chain `[8, 10] -> [15, 20] -> [25, 30]` until seeing `30 > 25`—never climbing back into upper levels.

| SQL / Storage Operation | What Happens Inside B+ Tree | Complexity & I/O Profile |
| --- | --- | --- |
| Point lookup `WHERE id = k` | Always descends root to leaf; highly predictable latency | Steady $O(\log_B n)$ (1–3 I/Os) |
| Range scan `BETWEEN` | One descent to start key, then sequential leaf-chain scan | $O(\log_B n + k)$, sequential prefetch friendly |
| Sorting `ORDER BY id` | Leaves are already ordered by index key | Eliminates `Using filesort` |
| Auto-increment inserts | Appends smoothly to rightmost leaf page | Minimal page splits, high fill factor |
| Random UUID inserts | Splits full middle pages repeatedly | High write amplification & fragmentation |

Because every lookup terminates at the leaf level, B+ Tree point query latency stays remarkably uniform and predictable.

## Four Production MySQL Mechanics Driven by B+ Trees

1. **Clustered vs. Secondary Indexes (Back-to-Table & Covering Indexes)**: InnoDB's primary key B+ Tree is *clustered*—its leaves store full table rows. Secondary index leaves store only the indexed columns plus the primary key, requiring a second lookup ("back-to-table") into the clustered index unless every selected column is already covered inside the secondary index (a **Covering Index**).
2. **Leftmost Prefix Matching**: a composite index on `(a, b, c)` sorts globally by `a`, ties broken by `b`, then `c`. Skipping `a` in `WHERE b = 10` leaves `b` unsorted globally, preventing top-down B+ Tree binary search.
3. **Sequential vs. Random Primary Keys**: auto-increment integers or time-ordered Snowflake/UUIDv7 keys append cleanly to the rightmost leaf page, whereas random UUIDv4 keys force constant mid-page splits and random disk writes.
4. **Buffer Pool & Linear Read-Ahead**: InnoDB caches hot B+ Tree pages in RAM via a midpoint-insertion [LRU Cache](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and prefetches adjacent leaf pages automatically during sequential range scans.

## Comparing B+ Trees Against Key Alternatives

Against a plain [B-Tree](https://algo.codefather.cn/en/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), B+ Trees win decisively on fan-out and range queries—see [B-Tree vs. B+ Tree](https://algo.codefather.cn/en/compare/b-tree-vs-b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

Why does MySQL pick B+ Trees on disk while Redis ZSet picks a [Skip List](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) in RAM? In memory, pointer hops are cheap and Skip Lists avoid page-split locking complexity; on disk, 16KB block packing crushes pointer-per-element height. And for extreme write-heavy ingestion (RocksDB, Cassandra), **LSM-Trees** trade background compaction to convert random page splits into sequential append logs.

## Hands-On Implementation: Mini B+ Tree with Linked Leaves

Notice the signature difference during a leaf split compared to a plain B-Tree: instead of removing the median from the leaves, a B+ Tree **copies** the right leaf's first key upward as a router while keeping every key intact inside the linked leaf chain.

#### 💻 Mini B+ Tree with Linked Leaves (Insert, Split & Range Scan)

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


## What to Learn Next

Connect your storage-engine intuition by exploring [Skip List](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), comparing [Skip List vs. Red-Black Tree](https://algo.codefather.cn/en/compare/skip-list-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and mastering [LRU Cache](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (the engine behind database buffer pools) alongside [LeetCode 146: LRU Cache](https://algo.codefather.cn/en/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#146 LRU Cache](https://leetcode.com/problems/lru-cache/) (Medium)
- [#35 Search Insert Position](https://leetcode.com/problems/search-insert-position/) (Easy)
- [#98 Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) (Medium)
- [#230 Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) (Medium)

## Frequently Asked Questions

**Q: How can a 3-level B+ Tree hold 20+ million rows?**

Each 16KB internal page holds ~1,170 key+pointer entries (14 bytes each). Two internal levels point to 1,170² leaf pages; at 16 rows per 16KB leaf page, a 3-level tree stores ~21.9 million rows in at most 3 disk I/Os.

**Q: What is the difference between a Clustered Index and a Secondary Index?**

A clustered (primary) index stores complete rows in its leaves. Secondary index leaves store only the primary key, requiring a second lookup ('back-to-table') unless a covering index satisfies the query directly.

**Q: Why does MySQL use B+ Trees over Red-Black Trees or plain B-Trees?**

Red-Black Trees are binary and grow 20+ levels deep on disk, while plain B-Trees store payloads in internal nodes and lack leaf links. B+ Trees maximize fan-out per 16KB page and link all leaves sequentially for fast range scans.

**Q: Why are auto-increment integer primary keys faster than random UUIDs in B+ Trees?**

Sequential auto-increment keys append cleanly to the rightmost leaf page. Random UUIDs insert into full middle pages, triggering expensive page splits, random disk writes, and lower page fill factors.

**Q: Why does the leftmost prefix rule apply to composite B+ Tree indexes?**

Composite index keys (a, b, c) sort globally by a first, then by b within equal a values. Skipping a leaves b unsorted globally, preventing top-down binary navigation.

**Q: When does a B+ Tree index fail to apply or lose to a full table scan?**

Applying functions to indexed columns, leading wildcards (LIKE '%abc'), implicit type casts, or low selectivity (excessive random back-to-table reads) cause the optimizer to skip the index.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

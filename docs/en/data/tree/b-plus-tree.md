# B+ Tree (Database Index) (B+ 树（MySQL 索引）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

B+ Tree (Database Index) — MySQL InnoDB's index engine: key-only internal pages keep height ~3 while linked leaves fly through range scans. Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

![B+ Tree (Database Index) Whiteboard Diagram](../../../../assets/whiteboard/b-plus-tree-en.jpg)

## Why Querying Millions of Rows Is Slow

Disk I/O is roughly **100,000× slower** than RAM. A database index focuses first and foremost on minimizing **disk page reads**, not CPU comparisons.

## Why Not Red-Black Trees or Plain B-Trees

Red-Black and AVL trees branch only 2 ways. Storing 20 million rows creates a tree ~25 levels tall, potentially triggering 25 random disk reads per query.

Plain B-Trees store full row payloads inside internal nodes. Inside a fixed 16KB InnoDB page, bulky row payloads shrink keys per page and keep the tree taller, while range queries (`BETWEEN 100 AND 500`) bounce up and down internal levels.

## Two Core Design Choices of a B+ Tree

1. **Key-only internal nodes**: A single 16KB internal page packs ~1,170 key+pointer entries, letting a **3-level B+ Tree index 20+ million rows** in at most 1–3 disk I/Os.
2. **Doubly linked leaves**: All full rows live in the leaf level, chained side by side so range scans glide sequentially across leaves.

## Step-by-Step Range Scan Trace

Given four linked leaves `[3, 5] <-> [8, 10] <-> [15, 20] <-> [25, 30]`, querying `BETWEEN 8 AND 25` locates the starting leaf once and walks right:

| Step | Current leaf | Action | Collected keys |
| --- | --- | --- | --- |
| 1 | `[8, 10]` | Take `8, 10`, follow `next` | `[8, 10]` |
| 2 | `[15, 20]` | Take `15, 20`, follow `next` | `[8, 10, 15, 20]` |
| 3 | `[25, 30]` | Take `25`, stop at `30 > 25` | `[8, 10, 15, 20, 25]` |

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class BPlusLeaf:
    def __init__(self, keys, values, nxt=None):
        self.is_leaf = True
        self.keys = keys
        self.values = values
        self.next = nxt

def range_scan(leaf: BPlusLeaf, low: int, high: int):
    res = []
    cur = leaf
    while cur:
        for k, v in zip(cur.keys, cur.values):
            if k > high:
                return res
            if k >= low:
                res.append((k, v))
        cur = cur.next
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 极简内存版 B+ 树（核心：内部节点仅存分隔键，叶子节点链表串联）
class BPlusLeaf {
  constructor() { this.keys = []; this.values = []; this.next = null; }
}

class BPlusTree {
  constructor(order = 4) {
    this.order = order;
    this.root = new BPlusLeaf();
  }
  search(key) {
    let cur = this.root;
    while (cur.children) {
      let i = 0;
      while (i < cur.keys.length && key >= cur.keys[i]) i++;
      cur = cur.children[i];
    }
    const idx = cur.keys.indexOf(key);
    return idx === -1 ? null : cur.values[idx];
  }
  rangeScan(low, high) {
    let cur = this.root;
    while (cur.children) {
      let i = 0;
      while (i < cur.keys.length && low >= cur.keys[i]) i++;
      cur = cur.children[i];
    }
    const res = [];
    while (cur) {
      for (let i = 0; i < cur.keys.length; i++) {
        if (cur.keys[i] > high) return res;
        if (cur.keys[i] >= low) res.push([cur.keys[i], cur.values[i]]);
      }
      cur = cur.next;
    }
    return res;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface BPlusLeaf<V> {
  isLeaf: true;
  keys: number[];
  values: V[];
  next: BPlusLeaf<V> | null;
}

export interface BPlusInternal<V> {
  isLeaf: false;
  keys: number[];
  children: BPlusNode<V>[];
}

export type BPlusNode<V> = BPlusLeaf<V> | BPlusInternal<V>;

export function rangeQuery<V>(root: BPlusNode<V>, low: number, high: number): Array<[number, V]> {
  let node: BPlusNode<V> = root;
  while (!node.isLeaf) {
    let i = 0;
    while (i < node.keys.length && low >= node.keys[i]) i++;
    node = node.children[i];
  }
  const out: Array<[number, V]> = [];
  let leaf: BPlusLeaf<V> | null = node;
  while (leaf) {
    for (let i = 0; i < leaf.keys.length; i++) {
      if (leaf.keys[i] > high) return out;
      if (leaf.keys[i] >= low) out.push([leaf.keys[i], leaf.values[i]]);
    }
    leaf = leaf.next;
  }
  return out;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BPlusRangeScan {
    static class Leaf {
        int[] keys; String[] vals; Leaf next;
        Leaf(int[] k, String[] v) { keys = k; vals = v; }
    }
    public static List<String> scan(Leaf start, int low, int high) {
        List<String> out = new ArrayList<>();
        for (Leaf cur = start; cur != null; cur = cur.next) {
            for (int i = 0; i < cur.keys.length; i++) {
                if (cur.keys[i] > high) return out;
                if (cur.keys[i] >= low) out.add(cur.vals[i]);
            }
        }
        return out;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
struct BPlusLeaf {
    std::vector<int> keys;
    BPlusLeaf* next = nullptr;
};
std::vector<int> rangeScan(BPlusLeaf* leaf, int low, int high) {
    std::vector<int> out;
    for (auto* cur = leaf; cur; cur = cur->next) {
        for (int k : cur->keys) {
            if (k > high) return out;
            if (k >= low) out.push_back(k);
        }
    }
    return out;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package tree

type BPlusLeaf struct {
	Keys []int
	Next *BPlusLeaf
}

func RangeScan(leaf *BPlusLeaf, low, high int) []int {
	var out []int
	for cur := leaf; cur != nil; cur = cur.Next {
		for _, k := range cur.Keys {
			if k > high { return out }
			if k >= low { out = append(out, k) }
		}
	}
	return out
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
typedef struct BPlusLeaf {
    int keys[4];
    int count;
    struct BPlusLeaf *next;
} BPlusLeaf;
```

</details>

## Frequently Asked Questions

**Q: How can a 3-level B+ Tree hold 20+ million rows?**

Each 16KB internal page holds ~1,170 key+pointer entries (14 bytes each). Two internal levels point to 1,170² leaf pages; at 16 rows per 16KB leaf page, a 3-level tree stores ~21.9 million rows in at most 3 disk I/Os.

**Q: What is the difference between a Clustered Index and a Secondary Index?**

A clustered (primary) index stores complete rows in its leaves. Secondary index leaves store only the primary key, requiring a second lookup ('back-to-table') unless a covering index satisfies the query directly.

**Q: Why does MySQL use B+ Trees instead of Red-Black Trees or B-Trees?**

Red-Black Trees are binary and grow 20+ levels deep on disk, while B-Trees store payloads in internal nodes and lack leaf links. B+ Trees maximize fan-out per 16KB disk page and link all leaves sequentially for fast range scans.

**Q: Why are auto-increment integer primary keys faster than random UUIDs in B+ Trees?**

Sequential auto-increment keys always append to the rightmost leaf page cleanly. Random UUIDs insert into the middle of full pages, causing frequent expensive page splits, random disk writes, and lower page fill factors.

**Q: Why does the leftmost prefix rule apply to composite B+ Tree indexes?**

Composite index keys `(a, b, c)` are sorted first by `a`, then by `b` within equal `a` values. Skipping `a` leaves `b` unsorted globally, preventing top-down binary navigation through the B+ Tree.

**Q: When does a B+ Tree index become ineffective or slower than a full table scan?**

Applying functions to indexed columns, leading wildcards (`LIKE '%abc'`), implicit type casts, or low selectivity (matching a large fraction of rows with heavy random back-to-table lookups) cause the optimizer to skip the index.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

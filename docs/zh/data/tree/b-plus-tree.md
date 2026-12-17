# B+ 树（MySQL 索引） (B+ Tree (Database Index))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

B+ 树（MySQL 索引）（B+ Tree (Database Index)）是MySQL InnoDB 底层核心：内部节点只存键让树高稳控 3 层，叶子存全行并用双向链表串联，范围查询极快。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

![B+ 树（MySQL 索引） Whiteboard Diagram](../../../../assets/whiteboard/b-plus-tree-zh.jpg)

## 面试官必问：MySQL 为什么选 B+ 树，不选红黑树或 B 树？

数据库表动辄几千万行数据，数据全躺在磁盘上。内存读一次只要几十纳秒，磁盘读一次却要好几毫秒，慢了足足 **10 万倍**！所以数据库索引的第一目标不是少做几次 CPU 比较，而是 **尽量减少磁盘 I/O 次数**。

1. **为什么不用红黑树 / AVL 树？**
   二叉树每个节点最多 2 个分叉，存 2000 万行数据树高约 25 层，查一条记录可能要读 25 次磁盘，用户早等跑了。
2. **为什么不用普通 B 树？**
   B 树的每个节点既存索引键又塞整行数据。MySQL 一个数据页固定 16KB，装了大块行数据后，单个内部节点只能放十几个键，树还是矮不下来；而且做 `WHERE id BETWEEN 100 AND 500` 范围查询时，B 树要在树里上上下下中序回溯。
3. **B+ 树的两大绝杀设计**
   - **内部节点只存 Key + 页指针**：16KB 的一页能轻松塞下上千个索引键！**一棵 3 层高的 B+ 树就能稳稳装下 2000 万行数据**，任何查询最多 3 次磁盘 I/O（根节点常驻内存，实际往往只要 1 到 2 次）。
   - **所有数据全在叶子节点，且叶子用双向链表串成一排**：做范围查询或 `ORDER BY` 时，定位到起点叶子后，直接沿着链表往右顺序扫完，快到飞起！

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 为什么一棵 3 层 B+ 树就能存两千多万行数据？**

MySQL InnoDB 默认一页大小为 16KB。非叶子节点不存行数据，每条索引项只占约 14 字节（8 字节主键加上 6 字节页指针），一页就能放下约 1170 个指针；叶子页如果每行数据占 1KB，一页可存 16 行。三层树总共可容纳约 1170 × 1170 × 16 ≈ 2190 万行数据，因此查两千万表最多只需三次磁盘 IO。

**Q: 聚簇索引和二级索引（回表）有什么区别？**

InnoDB 的主键索引是聚簇索引，叶子节点直接存放完整的表行数据；而你在普通字段上创建的二级索引叶子节点只保存对应的主键值。通过二级索引查到主键后再去主键树查一次完整行记录的过程叫做「回表」，如果查询字段全部包含在联合索引里就能触发覆盖索引从而避免回表。

**Q: 为什么 MySQL 选择 B+ 树而不是红黑树或 B 树来做索引？**

红黑树是二叉树，千万级数据树高超过二十层，意味着单次查询可能触发二十多次磁盘随机 IO；而普通 B 树在非叶子节点也存整行数据导致单页分支数大减且叶子之间没有链表。B+ 树把数据全压在叶子层并用双向链表串起来，既让树极矮（三到四层），又让 BETWEEN 范围查询和 ORDER BY 变成高效的顺序扫描。

**Q: 为什么数据库主键通常推荐使用自增整数而不是随机 UUID？**

使用自增整数主键时，新记录总是顺序追加到当前最右侧的叶子页末尾，写满后再平滑开辟新页，几乎不会破坏现有结构；而无序的随机 UUID 会让新数据不断插到已满的中间叶子页里，频繁引发代价高昂的「页分裂」与大量数据搬运，还会留下大量内存碎片。

**Q: 为什么数据库联合索引要遵循「最左前缀匹配原则」？**

B+ 树对联合索引 `(a, b, c)` 排序时，是先按第一个字段 `a` 整体有序，只有当 `a` 相等时才按 `b` 局部有序，再按 `c` 排序。因此如果查询条件跳过 `a` 直接查 `b`，数据在全局上是无序的，索引树无法直接二分定位，只能退化为扫描。

**Q: 什么情况下 B+ 树索引会失效或不如全表扫描快？**

在索引列上套用函数运算、以通配符开头做模糊查询（如 `LIKE '%abc'`）、发生隐式类型转换，或者查询结果命中率过高（例如过滤掉不到一半数据导致海量随机回表）时，查询优化器都会放弃走索引或者直接回退为顺序全表扫描。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

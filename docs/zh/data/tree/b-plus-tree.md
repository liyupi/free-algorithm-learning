# B+ 树（MySQL 索引） (B+ Tree (Database Index))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

B+ 树（MySQL 索引）（B+ Tree (Database Index)），作为 MySQL InnoDB 的底层索引核心，内部节点只存键让树高稳控 3 层，叶子存全行并用双向链表串联，范围查询极快。它的典型操作复杂度为访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

![B+ 树（MySQL 索引） Whiteboard Diagram](../../../../assets/whiteboard/b-plus-tree-zh.jpg)

## 查千万数据为什么慢

鱼皮在后台查一道题目的记录，数据库表里塞了两千万行数据，全躺在硬盘上。CPU 读一次内存只要几十纳秒，从磁盘读一页数据却要好几毫秒，足足慢了 **10 万倍**！

**所以数据库索引最操心的事就是尽量减少磁盘 I/O 次数，少做几次 CPU 比较反倒排在后面。**

## 为什么不选红黑树和 B 树

先看红黑树或 AVL 树，二叉树每个节点最多只有 2 个分叉。存两千万条数据，树高差不多要飙到 25 层，查一条记录可能得读 25 次磁盘，用户早就等跑了。

再看普通多叉 B 树，它的每个节点既塞索引键，又塞整行记录数据。MySQL InnoDB 一个数据页固定只有 16KB，装进大块行数据后，一页只能放十几个索引键，树还是矮不下来。

碰到 `WHERE id BETWEEN 100 AND 500` 这种范围查询时，普通 B 树还得在树里上上下下来回回溯，效率很吃亏。

## B+ 树的两处核心巧思

B+ 树用两处改动把这两个痛点一次治好。

第一处改动是让非叶子节点**只存索引键和下一页的地址指针**，不存真实行数据。这样 16KB 的一页能轻松塞进 1100 多个指针，**一棵只有 3 层高的 B+ 树就能稳稳装下两千多万行数据**，查任何一条记录最多只要 1 到 3 次磁盘读取。

第二处改动是把所有完整数据全压在最底层的叶子节点里，再用一条双向链表把相邻叶子首尾串成一排。

## 范围查询怎么一步步跑

假设底层 4 个叶子页连成 `[3, 5] ↔ [8, 10] ↔ [15, 20] ↔ [25, 30]`，现在鱼皮要查 `8` 到 `25` 之间的所有记录。

| 步骤 | 当前叶子页 | 处理动作 | 已收集结果 |
| --- | --- | --- | --- |
| 第 1 步 | 树顶定位到 `[8, 10]` | 收下 `8`、`10`，沿链表右移 | `[8, 10]` |
| 第 2 步 | 滑到 `[15, 20]` | 收下 `15`、`20`，继续右移 | `[8, 10, 15, 20]` |
| 第 3 步 | 滑到 `[25, 30]` | 收下 `25`，见 `30 > 25` 立刻停下 | `[8, 10, 15, 20, 25]` |

整个范围扫描只在开头走了一趟树顶找起点，后面顺着叶子链表一路向右扫完，怪不得 MySQL 一直拿它当索引主力。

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

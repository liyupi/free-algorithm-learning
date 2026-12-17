# 线段树 (Segment Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

线段树（Segment Tree）是把区间递归二分建树，配懒惰标记（Lazy Propagation）以 O(log n) 动态支持任意区间修改与区间最值/求和。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(4n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(4n)` | `O(log n)` |

## 一句话建立直觉

**线段树**属于「树形结构」核心板块。用最通俗的话来说：把区间递归二分建树，配懒惰标记（Lazy Propagation）以 O(log n) 动态支持任意区间修改与区间最值/求和。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **线段树** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(4n)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「线段树、Segment Tree、segment-tree、区间查询」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **线段树** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class SegmentTree:
    def __init__(self, nums: list[int]):
        self.n = len(nums)
        self.tree = [0] * (4 * self.n)
        if self.n:
            self._build(nums, 1, 0, self.n - 1)

    def _build(self, a: list[int], u: int, l: int, r: int) -> None:
        if l == r:
            self.tree[u] = a[l]
            return
        m = (l + r) // 2
        self._build(a, u * 2, l, m)
        self._build(a, u * 2 + 1, m + 1, r)
        self.tree[u] = self.tree[u * 2] + self.tree[u * 2 + 1]

    def update(self, idx: int, val: int, u: int = 1, l: int = 0, r: int | None = None) -> None:
        if r is None: r = self.n - 1
        if l == r:
            self.tree[u] = val
            return
        m = (l + r) // 2
        if idx <= m: self.update(idx, val, u * 2, l, m)
        else: self.update(idx, val, u * 2 + 1, m + 1, r)
        self.tree[u] = self.tree[u * 2] + self.tree[u * 2 + 1]

    def query(self, ql: int, qr: int, u: int = 1, l: int = 0, r: int | None = None) -> int:
        if r is None: r = self.n - 1
        if ql <= l and r <= qr:
            return self.tree[u]
        m, s = (l + r) // 2, 0
        if ql <= m: s += self.query(ql, qr, u * 2, l, m)
        if qr > m: s += self.query(ql, qr, u * 2 + 1, m + 1, r)
        return s
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class SegmentTree {
  constructor(nums) {
    this.n = nums.length;
    this.tree = new Array(4 * this.n).fill(0);
    if (this.n > 0) this._build(nums, 1, 0, this.n - 1);
  }
  _build(nums, node, l, r) {
    if (l === r) { this.tree[node] = nums[l]; return; }
    const mid = (l + r) >> 1;
    this._build(nums, node * 2, l, mid);
    this._build(nums, node * 2 + 1, mid + 1, r);
    this.tree[node] = this.tree[node * 2] + this.tree[node * 2 + 1];
  }
  update(idx, val, node = 1, l = 0, r = this.n - 1) {
    if (l === r) { this.tree[node] = val; return; }
    const mid = (l + r) >> 1;
    if (idx <= mid) this.update(idx, val, node * 2, l, mid);
    else this.update(idx, val, node * 2 + 1, mid + 1, r);
    this.tree[node] = this.tree[node * 2] + this.tree[node * 2 + 1];
  }
  query(ql, qr, node = 1, l = 0, r = this.n - 1) {
    if (ql <= l && r <= qr) return this.tree[node];
    const mid = (l + r) >> 1;
    let sum = 0;
    if (ql <= mid) sum += this.query(ql, qr, node * 2, l, mid);
    if (qr > mid) sum += this.query(ql, qr, node * 2 + 1, mid + 1, r);
    return sum;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class SegmentTree {
  private n: number;
  private tree: number[];
  constructor(nums: number[]) {
    this.n = nums.length;
    this.tree = new Array(4 * this.n).fill(0);
    if (this.n > 0) this.build(nums, 1, 0, this.n - 1);
  }
  private build(a: number[], u: number, l: number, r: number): void {
    if (l === r) { this.tree[u] = a[l]; return; }
    const m = (l + r) >> 1;
    this.build(a, u * 2, l, m);
    this.build(a, u * 2 + 1, m + 1, r);
    this.tree[u] = this.tree[u * 2] + this.tree[u * 2 + 1];
  }
  update(idx: number, val: number, u = 1, l = 0, r = this.n - 1): void {
    if (l === r) { this.tree[u] = val; return; }
    const m = (l + r) >> 1;
    if (idx <= m) this.update(idx, val, u * 2, l, m);
    else this.update(idx, val, u * 2 + 1, m + 1, r);
    this.tree[u] = this.tree[u * 2] + this.tree[u * 2 + 1];
  }
  query(ql: number, qr: number, u = 1, l = 0, r = this.n - 1): number {
    if (ql <= l && r <= qr) return this.tree[u];
    const m = (l + r) >> 1;
    let sum = 0;
    if (ql <= m) sum += this.query(ql, qr, u * 2, l, m);
    if (qr > m) sum += this.query(ql, qr, u * 2 + 1, m + 1, r);
    return sum;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SegmentTree {
    private final int n;
    private final int[] tree;

    public SegmentTree(int[] nums) {
        n = nums.length;
        tree = new int[4 * n];
        if (n > 0) build(nums, 1, 0, n - 1);
    }
    private void build(int[] a, int u, int l, int r) {
        if (l == r) { tree[u] = a[l]; return; }
        int m = (l + r) >>> 1;
        build(a, u * 2, l, m);
        build(a, u * 2 + 1, m + 1, r);
        tree[u] = tree[u * 2] + tree[u * 2 + 1];
    }
    public void update(int idx, int val) { update(1, 0, n - 1, idx, val); }
    private void update(int u, int l, int r, int idx, int val) {
        if (l == r) { tree[u] = val; return; }
        int m = (l + r) >>> 1;
        if (idx <= m) update(u * 2, l, m, idx, val);
        else update(u * 2 + 1, m + 1, r, idx, val);
        tree[u] = tree[u * 2] + tree[u * 2 + 1];
    }
    public int query(int ql, int qr) { return query(1, 0, n - 1, ql, qr); }
    private int query(int u, int l, int r, int ql, int qr) {
        if (ql <= l && r <= qr) return tree[u];
        int m = (l + r) >>> 1, sum = 0;
        if (ql <= m) sum += query(u * 2, l, m, ql, qr);
        if (qr > m) sum += query(u * 2 + 1, m + 1, r, ql, qr);
        return sum;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class SegmentTree {
    int n;
    std::vector<int> tree;
    void build(const std::vector<int>& a, int u, int l, int r) {
        if (l == r) { tree[u] = a[l]; return; }
        int m = (l + r) / 2;
        build(a, u * 2, l, m);
        build(a, u * 2 + 1, m + 1, r);
        tree[u] = tree[u * 2] + tree[u * 2 + 1];
    }
    void upd(int u, int l, int r, int idx, int val) {
        if (l == r) { tree[u] = val; return; }
        int m = (l + r) / 2;
        if (idx <= m) upd(u * 2, l, m, idx, val);
        else upd(u * 2 + 1, m + 1, r, idx, val);
        tree[u] = tree[u * 2] + tree[u * 2 + 1];
    }
    int qry(int u, int l, int r, int ql, int qr) const {
        if (ql <= l && r <= qr) return tree[u];
        int m = (l + r) / 2, sum = 0;
        if (ql <= m) sum += qry(u * 2, l, m, ql, qr);
        if (qr > m) sum += qry(u * 2 + 1, m + 1, r, ql, qr);
        return sum;
    }
public:
    explicit SegmentTree(const std::vector<int>& a) : n((int)a.size()), tree(4 * n, 0) {
        if (n) build(a, 1, 0, n - 1);
    }
    void update(int idx, int val) { upd(1, 0, n - 1, idx, val); }
    int query(int ql, int qr) const { return qry(1, 0, n - 1, ql, qr); }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package tree

type SegmentTree struct {
	n    int
	tree []int
}

func NewSegmentTree(nums []int) *SegmentTree {
	st := &SegmentTree{n: len(nums), tree: make([]int, 4*len(nums))}
	var build func(u, l, r int)
	build = func(u, l, r int) {
		if l == r { st.tree[u] = nums[l]; return }
		m := (l + r) / 2
		build(u*2, l, m)
		build(u*2+1, m+1, r)
		st.tree[u] = st.tree[u*2] + st.tree[u*2+1]
	}
	if st.n > 0 { build(1, 0, st.n-1) }
	return st
}
```

</details>

## 配套 LeetCode 真题

- [#307 区域和检索 - 数组可修改](https://leetcode.cn/problems/range-sum-query-mutable/) (Medium)

## 常见问题 (FAQ)

**Q: 线段树 的时间和空间复杂度分别是多少？**

线段树 的核心时间复杂度为 O(log n)，空间复杂度为 O(4n)。

**Q: 零基础怎么最快掌握 线段树？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 线段树？**

把区间递归二分建树，配懒惰标记（Lazy Propagation）以 O(log n) 动态支持任意区间修改与区间最值/求和。 遇到 线段树、Segment Tree、segment-tree 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 线段树 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

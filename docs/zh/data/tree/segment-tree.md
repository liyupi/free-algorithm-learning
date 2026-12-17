# 线段树 (Segment Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

线段树（Segment Tree）是把区间递归二分建树，配懒惰标记（Lazy Propagation）以 O(log n) 动态支持任意区间修改与区间最值/求和。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(4n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(4n)` | `O(log n)` |

## 一句话建立直觉

**线段树** 属于「树形结构」核心板块。用最通俗的大白话来理解，把区间递归二分建树，配懒惰标记（Lazy Propagation）以 O(log n) 动态支持任意区间修改与区间最值/求和。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **线段树**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(4n)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「线段树、Segment Tree、segment-tree、区间查询」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **线段树** 来打破性能瓶颈。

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

线段树 的核心时间复杂度为 O(log n)，空间复杂度为 O(4n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 线段树？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 线段树？**

把区间递归二分建树，配懒惰标记（Lazy Propagation）以 O(log n) 动态支持任意区间修改与区间最值/求和。在树形结构相关的刷题或工程研发中，当你遇到与 线段树、Segment Tree、segment-tree 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，线段树 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 线段树 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 线段树 在真实后端或前端软件工程中有哪些应用？**

作为树形结构中的基础构建模块，线段树 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 线段树 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「树形结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

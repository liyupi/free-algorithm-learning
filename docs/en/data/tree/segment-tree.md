# Segment Tree (线段树)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Segment Tree — Recursive interval binary tree with lazy propagation for O(log n) dynamic range queries and range updates. Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(4n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(4n)` | `O(log n)` |

## Intuition First

**Segment Tree** is a foundational pillar of **Tree Data Structures**. In plain English: Recursive interval binary tree with lazy propagation for O(log n) dynamic range queries and range updates.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(log n)` | Read an element by position or key |
| Search | `O(log n)` | Check membership or locate a target |
| Insert | `O(log n)` | Add an item while preserving invariants |
| Delete | `O(log n)` | Remove an item and restore structure |
| Space | `O(4n)` | Total memory footprint |

## When to Reach for Segment Tree

Whenever a problem mentions cues like 线段树, Segment Tree, segment-tree, 区间查询, or your brute-force draft risks Time Limit Exceeded, check whether **Segment Tree** eliminates the bottleneck.

## Multi-Language Implementations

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

## Curated LeetCode Practice

- [#307 Range Sum Query - Mutable](https://leetcode.com/problems/range-sum-query-mutable/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Segment Tree?**

Segment Tree operates in O(log n) time and O(4n) space.

**Q: What is the fastest way for beginners to master Segment Tree?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Segment Tree over alternatives?**

Recursive interval binary tree with lazy propagation for O(log n) dynamic range queries and range updates. Inside Tree Data Structures workflows, reach for Segment Tree whenever you see 线段树, Segment Tree, segment-tree requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Segment Tree?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Segment Tree actually used in real-world software engineering?**

As a core building block of Tree Data Structures, Segment Tree powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Segment Tree?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Tree Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

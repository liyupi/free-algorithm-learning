# Segment Tree (线段树)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Segment Tree — Recursive interval binary tree with lazy propagation for O(log n) dynamic range queries and range updates. Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(4n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(4n)` | `O(log n)` |

## Fast Updates and Fast Range Queries

During a live sales event, Yupi tracks real-time revenue across 100,000 stores. Analysts keep querying the total revenue from store 100 through store 5,000 while individual store totals change every millisecond.

A plain array updates in `O(1)` but sums a range in `O(n)`. A prefix-sum array answers range sums in `O(1)` but updating the first store forces every entry after it to be rebuilt.

**A Segment Tree breaks this deadlock by handling both range queries and updates in `O(log n)` time.**

## Divide and Summarize

Think of cutting the array in half recursively. Each tree node stores the precomputed summary (sum, minimum, or maximum) of its assigned range. The root covers the whole array, its left child covers the first half, its right child covers the second half, and each leaf holds a single element.

Any range query breaks into at most a handful of precomputed tree nodes, and any point update only refreshes the single root-to-leaf path above that element.

## Step-by-Step Trace

Take the tiny array `[2, 5, 1, 4]` (indices 0 to 3).

1. **Build**: Leaves store `[0,0]=2`, `[1,1]=5`, `[2,2]=1`, `[3,3]=4`. Parents combine them into `[0,1]=7` and `[2,3]=5`. The root `[0,3]` holds `12`.
2. **Query `[1, 3]`**: Start at root `[0,3]`. On the left, `[0,1]` partially overlaps, so descend to leaf `[1,1]` and take `5`. On the right, `[2,3]` sits completely inside `[1,3]`, so return `5` right away without descending further. Sum them to get `10`.
3. **Update index `2` from `1` to `6`**: Update leaf `[2,2]` to `6`, then walk up to refresh `[2,3]` to `10` and root `[0,3]` to `17`. The entire left half remains untouched.

## Real-World Uses and Pitfalls

Segment Trees show up in real-time analytics dashboards, game collision queries, and time-series aggregation engines because they support any associative merge operation (sum, min, max, GCD).

Watch out for two classic bugs. When storing the tree in a flat array, allocate `4 * n` slots instead of `2 * n` to prevent out-of-bounds indexing on non-power-of-two lengths. Also, if you need range updates (like adding `+10` to every store in a range), attach Lazy Propagation so updates stay `O(log n)` instead of cascading down to every leaf.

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

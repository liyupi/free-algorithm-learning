# Segment Tree (线段树)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Segment Tree is a binary tree built by recursively bisecting an array interval so every node caches an aggregate (sum, min, max, or gcd) over its subrange [l, r]. Paired with Lazy Propagation, it handles both arbitrary range updates and arbitrary range queries on changing data in strict O(log n).

Real-time observability dashboards, hotel/flight inventory reservations, dynamic game leaderboards, and sweep-line computational geometry all rely on Segment Trees.

Start with two core intuitions: decomposing any query range into at most O(log n) pre-computed blocks, and sticking a lazy note on a parent range so bulk updates defer child work until needed.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(4n)` | `O(log n)` |

![Segment Tree Whiteboard Diagram](../../../../assets/whiteboard/segment-tree-en.jpg)

## Understanding Segment Trees Through Hierarchical Revenue Reports

If an array never changes, a [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) answers range sums in $O(1)$ and a [Sparse Table](https://algo.codefather.cn/en/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) answers range min/max in $O(1)$. Yet real dashboards constantly mutate: a single day's revenue gets corrected, or a promotion adds +50 across an entire two-week window. With a static prefix sum, changing one slot forces recomputing the entire suffix in $O(n)$.

A **Segment Tree** organizes the array like a company's hierarchical roll-up (Country -> Region -> Province -> City). It recursively splits `[0, n - 1]` in half until leaves represent single elements, caching each interval's aggregate (`sum`, `min`, `max`, or `gcd`) inside every internal node.

## Why Range Queries Finish in O(log n) — and Why We Allocate 4n

Querying any range `[L, R]` from the root follows three crisp rules for the current node covering `[l, r]`:

![Segment Tree query (1..4) combining minimal disjoint covered blocks in O(log n)](../../../../assets/whiteboard/segment-tree-query-split-en.jpg)

1. **Fully inside** (`L <= l && r <= R`): return the cached aggregate immediately without descending further.
2. **Disjoint** (`r < L || l > R`): return the identity value (`0` for sum, `-Infinity` for max).
3. **Partial overlap**: recurse into left `[l, mid]` and right `[mid + 1, r]` and merge their results.

At most two boundary nodes per level split further, so any query visits fewer than $4 \log_2 n$ nodes—strict **$O(\log n)$**.

Why allocate `4 * n` slots instead of `2 * n`? When $n$ is a power of 2, the tree is full and needs `2n - 1` slots. Whenever $n$ exceeds a power of 2 (e.g., $n = 9$), an extra sparse bottom level doubles index positions up toward `4n` under heap-style `2p` / `2p + 1` indexing. Allocating `4 * n` guarantees zero out-of-bounds bugs for every $n$.

## Lazy Propagation: Turning Range Updates Into O(log n)

Point updates simply adjust one leaf and bubble up (`pushUp`) in $O(\log n)$. Bulk range updates (like adding `+5` across 50,000 indices) would degrade to $O(n)$ if we touched every leaf right away.

![Lazy Propagation stamping +5 on (0..3) and pushing down on demand to (0..1) and (2..3)](../../../../assets/whiteboard/segment-tree-lazy-tag-en.jpg)

**Lazy Propagation** fixes this like putting a sticky note on a department manager's door: when `[l, r]` lies completely inside the update range, update that node's sum by `(r - l + 1) * delta`, add `delta` to `lazy[p]`, and return immediately without touching children. Later, whenever a query or update actually needs to split into those children, call `pushDown(p, l, r)` to apply the sticky note one level down and reset `lazy[p] = 0`.

| Operation | Underlying Mechanics | Complexity |
| --- | --- | --- |
| `build` | Post-order bottom-up merge | $O(n)$ |
| `pointUpdate` | Update leaf and pull aggregates up (`pushUp`) | $O(\log n)$ |
| `rangeAdd` | Stamp `lazy` on full overlap; `pushDown` on split | $O(\log n)$ |
| `rangeQuery` | Combine at most $O(\log n)$ disjoint covered blocks | $O(\log n)$ |
| Space | 1-indexed `tree` + `lazy` arrays | $O(4n)$ |

## Where Segment Trees Power Real-World Engineering

1. **Hotel & Flight Inventory Reservations**: Check whether the minimum remaining rooms over a 14-day stay is `>= 1`, then decrement the entire date range in $O(\log n)$.
2. **Real-Time Observability Dashboards**: Query arbitrary rolling window `max` latency or `sum` throughput while fresh metric buckets stream in continuously.
3. **Dynamic Game Leaderboards**: Count active players or peak scores inside arbitrary rating bands as scores mutate every second.
4. **Sweep-Line Geometry**: Maintain active vertical union coverage while sweeping across thousands of overlapping rectangles to compute total union area or skylines.

## Choosing Between Range-Query Structures

For static arrays, pick [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) ($O(1)$ sum) or [Sparse Table](https://algo.codefather.cn/en/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) ($O(1)$ min/max). For dynamic point updates + prefix/range sums, a [Fenwick Tree (BIT)](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) wins on code brevity (15 lines), memory ($O(n)$), and speed. Whenever you need dynamic range `min/max`, range assignment, or custom monoid merges, a Segment Tree is unmatched—see [Segment Tree vs. Fenwick Tree](https://algo.codefather.cn/en/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On Implementation: Lazy Segment Tree

Watch two critical details inside `pushDown`: multiply `tag` by each child's exact subrange length (`mid - l + 1` for left, `r - mid` for right), and always clear `lazy[p] = 0` right after pushing down so updates are never double-counted.

#### 💻 Lazy Propagation Segment Tree (Range Add & Range Sum)

<details open>
<summary><b>Python</b></summary>

```python
class LazySegmentTree:
    def __init__(self, nums):
        self.n = len(nums)
        self.tree = [0] * (4 * self.n)
        self.lazy = [0] * (4 * self.n)
        if self.n > 0:
            self._build(1, 0, self.n - 1, nums)

    def _build(self, p: int, l: int, r: int, nums):
        if l == r:
            self.tree[p] = nums[l]
            return
        mid = (l + r) // 2
        self._build(p * 2, l, mid, nums)
        self._build(p * 2 + 1, mid + 1, r, nums)
        self.tree[p] = self.tree[p * 2] + self.tree[p * 2 + 1]

    def _push_down(self, p: int, l: int, r: int):
        tag = self.lazy[p]
        if tag == 0:
            return
        mid = (l + r) // 2
        self.tree[p * 2] += (mid - l + 1) * tag
        self.lazy[p * 2] += tag
        self.tree[p * 2 + 1] += (r - mid) * tag
        self.lazy[p * 2 + 1] += tag
        self.lazy[p] = 0

    def range_add(self, L: int, R: int, delta: int, p: int = 1, l: int = 0, r: int = None):
        if r is None:
            r = self.n - 1
        if L <= l and r <= R:
            self.tree[p] += (r - l + 1) * delta
            self.lazy[p] += delta
            return
        self._push_down(p, l, r)
        mid = (l + r) // 2
        if L <= mid:
            self.range_add(L, R, delta, p * 2, l, mid)
        if R > mid:
            self.range_add(L, R, delta, p * 2 + 1, mid + 1, r)
        self.tree[p] = self.tree[p * 2] + self.tree[p * 2 + 1]

    def range_query(self, L: int, R: int, p: int = 1, l: int = 0, r: int = None) -> int:
        if r is None:
            r = self.n - 1
        if L <= l and r <= R:
            return self.tree[p]
        self._push_down(p, l, r)
        mid = (l + r) // 2
        total = 0
        if L <= mid:
            total += self.range_query(L, R, p * 2, l, mid)
        if R > mid:
            total += self.range_query(L, R, p * 2 + 1, mid + 1, r)
        return total
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class LazySegmentTree {
  constructor(nums) {
    this.n = nums.length;
    this.tree = new Array(4 * this.n).fill(0);
    this.lazy = new Array(4 * this.n).fill(0);
    if (this.n > 0) this._build(1, 0, this.n - 1, nums);
  }

  _build(p, l, r, nums) {
    if (l === r) {
      this.tree[p] = nums[l];
      return;
    }
    const mid = l + ((r - l) >> 1);
    this._build(p << 1, l, mid, nums);
    this._build((p << 1) | 1, mid + 1, r, nums);
    this.tree[p] = this.tree[p << 1] + this.tree[(p << 1) | 1];
  }

  // 把当前门上的懒惰便签下传一层给左右儿子，并清零自身标记
  _pushDown(p, l, r) {
    const tag = this.lazy[p];
    if (tag === 0) return;
    const mid = l + ((r - l) >> 1);
    const left = p << 1;
    const right = left | 1;
    this.tree[left] += (mid - l + 1) * tag;
    this.lazy[left] += tag;
    this.tree[right] += (r - mid) * tag;
    this.lazy[right] += tag;
    this.lazy[p] = 0;
  }

  // O(log n) 给闭区间 [L, R] 每个元素加上 delta
  rangeAdd(L, R, delta, p = 1, l = 0, r = this.n - 1) {
    if (L <= l && r <= R) {
      this.tree[p] += (r - l + 1) * delta;
      this.lazy[p] += delta;
      return;
    }
    this._pushDown(p, l, r);
    const mid = l + ((r - l) >> 1);
    if (L <= mid) this.rangeAdd(L, R, delta, p << 1, l, mid);
    if (R > mid) this.rangeAdd(L, R, delta, (p << 1) | 1, mid + 1, r);
    this.tree[p] = this.tree[p << 1] + this.tree[(p << 1) | 1];
  }

  // O(log n) 查询闭区间 [L, R] 总和
  rangeQuery(L, R, p = 1, l = 0, r = this.n - 1) {
    if (L <= l && r <= R) return this.tree[p];
    this._pushDown(p, l, r);
    const mid = l + ((r - l) >> 1);
    let sum = 0;
    if (L <= mid) sum += this.rangeQuery(L, R, p << 1, l, mid);
    if (R > mid) sum += this.rangeQuery(L, R, (p << 1) | 1, mid + 1, r);
    return sum;
  }
}

// 运行演示与自测
const st = new LazySegmentTree([2, 4, 5, 7, 1, 3]);
console.log("初始区间 [1, 4] 和:", st.rangeQuery(1, 4)); // 4+5+7+1 = 17
st.rangeAdd(0, 3, 5); // 数组逻辑上变为 [7, 9, 10, 12, 1, 3]
const q1 = st.rangeQuery(1, 4); // 9+10+12+1 = 32
const q2 = st.rangeQuery(0, 5); // 42
console.log("对 [0, 3] 批量加 5 后，查询 [1, 4] =", q1, "全局 [0, 5] =", q2);
console.log(q1 === 32 && q2 === 42 ? "✅ 懒惰标记线段树区间修改与查询全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class LazySegmentTree {
  private n: number;
  private tree: number[];
  private lazy: number[];

  constructor(nums: number[]) {
    this.n = nums.length;
    this.tree = new Array<number>(4 * this.n).fill(0);
    this.lazy = new Array<number>(4 * this.n).fill(0);
    if (this.n > 0) this.build(1, 0, this.n - 1, nums);
  }

  private build(p: number, l: number, r: number, nums: number[]): void {
    if (l === r) {
      this.tree[p] = nums[l];
      return;
    }
    const mid = l + ((r - l) >> 1);
    this.build(p << 1, l, mid, nums);
    this.build((p << 1) | 1, mid + 1, r, nums);
    this.tree[p] = this.tree[p << 1] + this.tree[(p << 1) | 1];
  }

  private pushDown(p: number, l: number, r: number): void {
    const tag = this.lazy[p];
    if (tag === 0) return;
    const mid = l + ((r - l) >> 1);
    this.tree[p << 1] += (mid - l + 1) * tag;
    this.lazy[p << 1] += tag;
    this.tree[(p << 1) | 1] += (r - mid) * tag;
    this.lazy[(p << 1) | 1] += tag;
    this.lazy[p] = 0;
  }

  rangeAdd(L: number, R: number, delta: number, p = 1, l = 0, r = this.n - 1): void {
    if (L <= l && r <= R) {
      this.tree[p] += (r - l + 1) * delta;
      this.lazy[p] += delta;
      return;
    }
    this.pushDown(p, l, r);
    const mid = l + ((r - l) >> 1);
    if (L <= mid) this.rangeAdd(L, R, delta, p << 1, l, mid);
    if (R > mid) this.rangeAdd(L, R, delta, (p << 1) | 1, mid + 1, r);
    this.tree[p] = this.tree[p << 1] + this.tree[(p << 1) | 1];
  }

  rangeQuery(L: number, R: number, p = 1, l = 0, r = this.n - 1): number {
    if (L <= l && r <= R) return this.tree[p];
    this.pushDown(p, l, r);
    const mid = l + ((r - l) >> 1);
    let sum = 0;
    if (L <= mid) sum += this.rangeQuery(L, R, p << 1, l, mid);
    if (R > mid) sum += this.rangeQuery(L, R, (p << 1) | 1, mid + 1, r);
    return sum;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LazySegmentTree {
    private final int n;
    private final long[] tree;
    private final long[] lazy;

    public LazySegmentTree(int[] nums) {
        this.n = nums.length;
        this.tree = new long[4 * n];
        this.lazy = new long[4 * n];
        if (n > 0) build(1, 0, n - 1, nums);
    }

    private void build(int p, int l, int r, int[] nums) {
        if (l == r) { tree[p] = nums[l]; return; }
        int mid = l + ((r - l) >> 1);
        build(p << 1, l, mid, nums);
        build((p << 1) | 1, mid + 1, r, nums);
        tree[p] = tree[p << 1] + tree[(p << 1) | 1];
    }

    private void pushDown(int p, int l, int r) {
        long tag = lazy[p];
        if (tag == 0) return;
        int mid = l + ((r - l) >> 1);
        tree[p << 1] += (mid - l + 1L) * tag;
        lazy[p << 1] += tag;
        tree[(p << 1) | 1] += (r - mid) * tag;
        lazy[(p << 1) | 1] += tag;
        lazy[p] = 0;
    }

    public void rangeAdd(int L, int R, long delta) {
        rangeAdd(L, R, delta, 1, 0, n - 1);
    }

    private void rangeAdd(int L, int R, long delta, int p, int l, int r) {
        if (L <= l && r <= R) {
            tree[p] += (r - l + 1L) * delta;
            lazy[p] += delta;
            return;
        }
        pushDown(p, l, r);
        int mid = l + ((r - l) >> 1);
        if (L <= mid) rangeAdd(L, R, delta, p << 1, l, mid);
        if (R > mid) rangeAdd(L, R, delta, (p << 1) | 1, mid + 1, r);
        tree[p] = tree[p << 1] + tree[(p << 1) | 1];
    }

    public long rangeQuery(int L, int R) {
        return rangeQuery(L, R, 1, 0, n - 1);
    }

    private long rangeQuery(int L, int R, int p, int l, int r) {
        if (L <= l && r <= R) return tree[p];
        pushDown(p, l, r);
        int mid = l + ((r - l) >> 1);
        long sum = 0;
        if (L <= mid) sum += rangeQuery(L, R, p << 1, l, mid);
        if (R > mid) sum += rangeQuery(L, R, (p << 1) | 1, mid + 1, r);
        return sum;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class LazySegmentTree {
    int n;
    std::vector<long long> tree, lazy;

    void build(int p, int l, int r, const std::vector<int>& nums) {
        if (l == r) { tree[p] = nums[l]; return; }
        int mid = l + ((r - l) >> 1);
        build(p << 1, l, mid, nums);
        build((p << 1) | 1, mid + 1, r, nums);
        tree[p] = tree[p << 1] + tree[(p << 1) | 1];
    }

    void pushDown(int p, int l, int r) {
        long long tag = lazy[p];
        if (!tag) return;
        int mid = l + ((r - l) >> 1);
        tree[p << 1] += 1LL * (mid - l + 1) * tag;
        lazy[p << 1] += tag;
        tree[(p << 1) | 1] += 1LL * (r - mid) * tag;
        lazy[(p << 1) | 1] += tag;
        lazy[p] = 0;
    }

    void rangeAdd(int L, int R, long long delta, int p, int l, int r) {
        if (L <= l && r <= R) {
            tree[p] += 1LL * (r - l + 1) * delta;
            lazy[p] += delta;
            return;
        }
        pushDown(p, l, r);
        int mid = l + ((r - l) >> 1);
        if (L <= mid) rangeAdd(L, R, delta, p << 1, l, mid);
        if (R > mid) rangeAdd(L, R, delta, (p << 1) | 1, mid + 1, r);
        tree[p] = tree[p << 1] + tree[(p << 1) | 1];
    }

    long long rangeQuery(int L, int R, int p, int l, int r) {
        if (L <= l && r <= R) return tree[p];
        pushDown(p, l, r);
        int mid = l + ((r - l) >> 1);
        long long sum = 0;
        if (L <= mid) sum += rangeQuery(L, R, p << 1, l, mid);
        if (R > mid) sum += rangeQuery(L, R, (p << 1) | 1, mid + 1, r);
        return sum;
    }

public:
    explicit LazySegmentTree(const std::vector<int>& nums)
        : n((int)nums.size()), tree(4 * n, 0), lazy(4 * n, 0) {
        if (n > 0) build(1, 0, n - 1, nums);
    }

    void rangeAdd(int L, int R, long long delta) { rangeAdd(L, R, delta, 1, 0, n - 1); }
    long long rangeQuery(int L, int R) { return rangeQuery(L, R, 1, 0, n - 1); }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type LazySegmentTree struct {
	n    int
	tree []int64
	lazy []int64
}

func NewLazySegmentTree(nums []int) *LazySegmentTree {
	n := len(nums)
	st := &LazySegmentTree{
		n:    n,
		tree: make([]int64, 4*n),
		lazy: make([]int64, 4*n),
	}
	if n > 0 {
		st.build(1, 0, n-1, nums)
	}
	return st
}

func (st *LazySegmentTree) build(p, l, r int, nums []int) {
	if l == r {
		st.tree[p] = int64(nums[l])
		return
	}
	mid := l + (r-l)>>1
	st.build(p<<1, l, mid, nums)
	st.build(p<<1|1, mid+1, r, nums)
	st.tree[p] = st.tree[p<<1] + st.tree[p<<1|1]
}

func (st *LazySegmentTree) pushDown(p, l, r int) {
	tag := st.lazy[p]
	if tag == 0 {
		return
	}
	mid := l + (r-l)>>1
	st.tree[p<<1] += int64(mid-l+1) * tag
	st.lazy[p<<1] += tag
	st.tree[p<<1|1] += int64(r-mid) * tag
	st.lazy[p<<1|1] += tag
	st.lazy[p] = 0
}

func (st *LazySegmentTree) RangeAdd(L, R int, delta int64) {
	st.rangeAdd(L, R, delta, 1, 0, st.n-1)
}

func (st *LazySegmentTree) rangeAdd(L, R int, delta int64, p, l, r int) {
	if L <= l && r <= R {
		st.tree[p] += int64(r-l+1) * delta
		st.lazy[p] += delta
		return
	}
	st.pushDown(p, l, r)
	mid := l + (r-l)>>1
	if L <= mid {
		st.rangeAdd(L, R, delta, p<<1, l, mid)
	}
	if R > mid {
		st.rangeAdd(L, R, delta, p<<1|1, mid+1, r)
	}
	st.tree[p] = st.tree[p<<1] + st.tree[p<<1|1]
}

func (st *LazySegmentTree) RangeQuery(L, R int) int64 {
	return st.rangeQuery(L, R, 1, 0, st.n-1)
}

func (st *LazySegmentTree) rangeQuery(L, R, p, l, r int) int64 {
	if L <= l && r <= R {
		return st.tree[p]
	}
	st.pushDown(p, l, r)
	mid := l + (r-l)>>1
	var sum int64
	if L <= mid {
		sum += st.rangeQuery(L, R, p<<1, l, mid)
	}
	if R > mid {
		sum += st.rangeQuery(L, R, p<<1|1, mid+1, r)
	}
	return sum
}
```

</details>


## Variants & What to Learn Next

Three powerful extensions appear in systems and competitive programming: **Dynamic Segment Trees** (allocate child pointers on demand for coordinate ranges up to $10^9$), **Order-Statistic (Weight) Segment Trees** (query Kth smallest dynamically), and **Persistent Segment Trees** (copy only $O(\log n)$ path nodes per update to query historical versions).

Next, study its leaner sibling [Fenwick Tree (BIT)](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), compare them side by side in [Segment Tree vs. Fenwick Tree](https://algo.codefather.cn/en/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and practice range intuition on [Subarray Sum Equals K](https://algo.codefather.cn/en/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Sliding Window Maximum](https://algo.codefather.cn/en/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#307 Range Sum Query - Mutable](https://leetcode.com/problems/range-sum-query-mutable/) (Medium)
- [#732 My Calendar III](https://leetcode.com/problems/my-calendar-iii/) (Hard)
- [#315 Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) (Hard)
- [#218 The Skyline Problem](https://leetcode.com/problems/the-skyline-problem/) (Hard)

## Frequently Asked Questions

**Q: How do Segment Trees and Fenwick Trees differ, and which should I code in an interview?**

For point updates + range sums or inversion counting, pick a Fenwick Tree—15 lines, half the memory, and nearly bug-proof. For dynamic range min/max, range assignment, or mixed range ops, go straight to a Segment Tree.

**Q: When should pushDown run in a Lazy Segment Tree, and can deferred updates ever be missed?**

Follow one invariant: call pushDown(p, l, r) immediately before descending into children during either rangeUpdate or rangeQuery. Every visited child is then guaranteed to have all pending ancestor updates applied.

**Q: What if index coordinates span 1 to 10^9 so a 4n array overflows RAM?**

Either coordinate-compress offline queries into dense 1..M indices, or switch to a pointer-based Dynamic Segment Tree that allocates nodes on demand—creating at most ~30 nodes per update even over [1, 10^9].

**Q: Why does building a Segment Tree take O(n) instead of O(n log n)?**

Bottom-up build visits each of the < 2n tree nodes exactly once and merges its two children in O(1), summing to strict O(n) total work.

**Q: Can a Segment Tree support both range multiplication and range addition lazily?**

Yes—maintain both mul (default 1) and add (default 0) lazy tags with a strict multiply-first convention: applying parent (m, a) transforms a child's state via sum = sum*m + len*a, mul *= m, and add = add*m + a.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

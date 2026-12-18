# Fenwick Tree (BIT) (树状数组（Fenwick Tree）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Binary Indexed Tree (BIT / Fenwick Tree) uses the classic bit trick lowbit(x) = x & -x to maintain dynamic prefix sums inside a plain O(n) array. With fewer than 15 lines of core code and zero recursion, it supports both point updates and range-sum queries in ultra-fast O(log n).

Fenwick Trees power real-time streaming financial totals, inversion counting ("Count of Smaller Numbers After Self"), and dynamic weighted random sampling.

Lock in two intuitions first: always use 1-based indexing (so lowbit never stalls at 0), and let lowbit(i) guide everything—subtract lowbit to sum prefixes leftward, add lowbit to update parent coverers rightward.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

![Fenwick Tree (BIT) Whiteboard Diagram](../../../../assets/whiteboard/binary-indexed-tree-en.jpg)

## Understanding Fenwick Trees Through Power-of-Two Cargo Bundles

Imagine weighing 8 boxes in a warehouse where box weights change dynamically. Weighing boxes 1..7 one by one takes 7 steps; setting up a full 4n [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) takes 4× the floor space and 80 lines of recursion.

Instead, pre-bundle boxes into power-of-two blocks of size 1, 2, 4, and 8: label `4` stores boxes `1..4`, label `6` stores `5..6`, and label `7` stores box `7`. Because `7 = (0111)₂ = 4 + 2 + 1`, finding the total weight of the first 7 boxes takes just 3 lookups: `tree[7] + tree[6] + tree[4]`.

A **Binary Indexed Tree (Fenwick Tree)** brings that exact binary decomposition into a flat `O(n)` array.

## One Bitwise Trick to Rule Them All: lowbit(x) = x & -x

Every Fenwick Tree index operation rests on a single [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) identity:

![Two's complement derivation of lowbit(6) = 6 & -6 = 2 mapped to coverage length](../../../../assets/whiteboard/bit-lowbit-coverage-en.jpg)

$$\text{lowbit}(x) = x \& (-x)$$

In two's complement arithmetic, `-x = ~x + 1` flips all bits above the lowest `1` while keeping the lowest `1` bit aligned. Thus `6 & -6 = (0110)₂ & (1010)₂ = (0010)₂ = 2`, and `4 & -4 = 4`.

**Fenwick Trees are strictly 1-indexed**, and each slot `tree[i]` stores the sum of the `lowbit(i)` elements ending at `i`: `[i - lowbit(i) + 1 .. i]`.

| Slot | Binary | `lowbit(i)` | Covered Range |
| --- | --- | --- | --- |
| `tree[1]` | `0001` | `1` | `a[1..1]` |
| `tree[2]` | `0010` | `2` | `a[1..2]` |
| `tree[3]` | `0011` | `1` | `a[3..3]` |
| `tree[4]` | `0100` | `4` | `a[1..4]` |
| `tree[6]` | `0110` | `2` | `a[5..6]` |
| `tree[7]` | `0111` | `1` | `a[7..7]` |
| `tree[8]` | `1000` | `8` | `a[1..8]` |

## Subtract lowbit to Query Left, Add lowbit to Update Right

Two 3-line loops handle every operation:

![Fenwick Tree leftward prefix-sum jumps (7->6->4->0) vs rightward ancestor update jumps (3->4->8)](../../../../assets/whiteboard/bit-jump-paths-en.jpg)

- **Prefix sum `prefixSum(i)`**: strip the lowest set bit repeatedly (`i -= i & -i`). For `i = 7`, you jump `7 -> 6 -> 4 -> 0`, summing `tree[7] + tree[6] + tree[4]` in $O(\log n)$. Any range sum `[L, R]` is simply `prefixSum(R) - prefixSum(L - 1)`.
- **Point update `add(i, delta)`**: climb to every ancestor covering `i` (`i += i & -i`). Updating index `3` jumps `3 -> 4 -> 8`, touching at most $O(\log n)$ slots.
- **Linear $O(n)$ build**: iterate `i = 1..n`, add `nums[i - 1]` into `tree[i]`, and forward `tree[i]` once to its immediate parent `p = i + (i & -i)` when `p <= n`.

| Operation | Core Loop | Complexity |
| --- | --- | --- |
| Linear build | Forward `tree[i]` once to `i + (i & -i)` | $O(n)$ time |
| Point update `add` | `for (; i <= n; i += i & -i) tree[i] += delta` | $O(\log n)$ time |
| Prefix / Range sum | `for (; i > 0; i -= i & -i) sum += tree[i]` | $O(\log n)$ time |
| Space | Single flat array of length `n + 1` | $O(n)$ space |

## Where Fenwick Trees Shine in Practice

1. **Streaming Financial & Ad Spend Totals**: Handle high-frequency per-bucket increments and arbitrary window sums in a single flat array with zero recursion overhead.
2. **Inversion Counting & Ranking Problems** (LeetCode 315 / 493): Coordinate-compress values into `1..m`, scan right-to-left, query `prefixSum(rank - 1)`, then `add(rank, 1)` to drop $O(n^2)$ brute force down to $O(n \log n)$.
3. **Dynamic Weighted Random Sampling**: Maintain live item weights and binary-lift across the BIT in $O(\log n)$ to draw weighted samples as weights change.

## Fenwick Tree vs. Segment Tree & Prefix Sum

Static [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) queries in $O(1)$ but updates in $O(n)$; Fenwick Tree balances both to $O(\log n)$. Compared to a [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), anything a Fenwick Tree can do a Segment Tree can do too—yet whenever you only need point updates plus invertible range sums (or XOR), a Fenwick Tree wins hands-down on code simplicity, RAM, and cache speed. Explore the complete breakdown in [Segment Tree vs. Fenwick Tree](https://algo.codefather.cn/en/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On Implementation: Fenwick Tree & Inversion Counter

Watch the 1-based indexing guardrail: passing `0` into `add` triggers an infinite loop because `0 + (0 & -0) === 0`. Always convert 0-based external indices with `index + 1`.

#### 💻 Fenwick Tree (O(n) Build, Range Sum & Inversion Count)

<details open>
<summary><b>Python</b></summary>

```python
class FenwickTree:
    def __init__(self, nums):
        self.n = len(nums)
        self.nums = list(nums)
        self.tree = [0] * (self.n + 1)
        # O(n) 线性建树
        for i in range(1, self.n + 1):
            self.tree[i] += nums[i - 1]
            parent = i + (i & -i)
            if parent <= self.n:
                self.tree[parent] += self.tree[i]

    def add(self, i: int, delta: int) -> None:
        while i <= self.n:
            self.tree[i] += delta
            i += i & -i

    def set(self, index0: int, new_val: int) -> None:
        delta = new_val - self.nums[index0]
        self.nums[index0] = new_val
        self.add(index0 + 1, delta)

    def prefix_sum(self, i: int) -> int:
        total = 0
        while i > 0:
            total += self.tree[i]
            i -= i & -i
        return total

    def range_sum(self, left0: int, right0: int) -> int:
        return self.prefix_sum(right0 + 1) - self.prefix_sum(left0)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class FenwickTree {
  constructor(numsOrSize) {
    if (Array.isArray(numsOrSize)) {
      this.n = numsOrSize.length;
      this.nums = numsOrSize.slice();
      this.tree = new Array(this.n + 1).fill(0);
      // O(n) 线性建树：每个位置累加自身并顺手交给直接父节点 i + lowbit(i)
      for (let i = 1; i <= this.n; i++) {
        this.tree[i] += numsOrSize[i - 1];
        const parent = i + (i & -i);
        if (parent <= this.n) this.tree[parent] += this.tree[i];
      }
    } else {
      this.n = numsOrSize;
      this.nums = new Array(this.n).fill(0);
      this.tree = new Array(this.n + 1).fill(0);
    }
  }

  // O(log n) 1 下标单点增加 delta：向右跳 i += lowbit(i)
  add(i, delta) {
    for (; i <= this.n; i += i & -i) {
      this.tree[i] += delta;
    }
  }

  // 0 下标单点覆写为新值（自动转差值 delta）
  set(index0, newVal) {
    const delta = newVal - this.nums[index0];
    this.nums[index0] = newVal;
    this.add(index0 + 1, delta);
  }

  // O(log n) 1 下标前缀和 [1..i]：向左跳 i -= lowbit(i)
  prefixSum(i) {
    let sum = 0;
    for (; i > 0; i -= i & -i) {
      sum += this.tree[i];
    }
    return sum;
  }

  // O(log n) 0 下标闭区间和 [left..right]
  rangeSum(left0, right0) {
    return this.prefixSum(right0 + 1) - this.prefixSum(left0);
  }
}

// 实战应用：离散化 + 树状数组 O(n log n) 计算数组逆序对总数
function countInversions(arr) {
  const sorted = [...new Set(arr)].sort((a, b) => a - b);
  const rank = new Map(sorted.map((v, idx) => [v, idx + 1]));
  const bit = new FenwickTree(sorted.length);
  let inversions = 0;
  for (let i = arr.length - 1; i >= 0; i--) {
    const r = rank.get(arr[i]);
    inversions += bit.prefixSum(r - 1);
    bit.add(r, 1);
  }
  return inversions;
}

// 运行演示与自测
const bit = new FenwickTree([3, 2, 5, 1, 4, 6]);
const before = bit.rangeSum(1, 4); // 2 + 5 + 1 + 4 = 12
bit.set(3, 10); // 把下标 3 的 1 改成 10 -> [3, 2, 5, 10, 4, 6]
const after = bit.rangeSum(1, 4); // 2 + 5 + 10 + 4 = 21
const inv = countInversions([5, 2, 6, 1]); // (5,2),(5,1),(2,1),(6,1) = 4
console.log("修改前 [1..4] 和:", before, "修改后 [1..4] 和:", after);
console.log("数组 [5, 2, 6, 1] 逆序对总数:", inv);
console.log(before === 12 && after === 21 && inv === 4 ? "✅ 树状数组区间和与逆序对统计全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class FenwickTree {
  private n: number;
  private nums: number[];
  private tree: number[];

  constructor(nums: number[]) {
    this.n = nums.length;
    this.nums = nums.slice();
    this.tree = new Array<number>(this.n + 1).fill(0);
    for (let i = 1; i <= this.n; i++) {
      this.tree[i] += nums[i - 1];
      const p = i + (i & -i);
      if (p <= this.n) this.tree[p] += this.tree[i];
    }
  }

  add(i: number, delta: number): void {
    for (; i <= this.n; i += i & -i) this.tree[i] += delta;
  }

  set(index0: number, newVal: number): void {
    const delta = newVal - this.nums[index0];
    this.nums[index0] = newVal;
    this.add(index0 + 1, delta);
  }

  prefixSum(i: number): number {
    let sum = 0;
    for (; i > 0; i -= i & -i) sum += this.tree[i];
    return sum;
  }

  rangeSum(left0: number, right0: number): number {
    return this.prefixSum(right0 + 1) - this.prefixSum(left0);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class FenwickTree {
    private final int n;
    private final int[] nums;
    private final long[] tree;

    public FenwickTree(int[] nums) {
        this.n = nums.length;
        this.nums = nums.clone();
        this.tree = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            tree[i] += nums[i - 1];
            int p = i + (i & -i);
            if (p <= n) tree[p] += tree[i];
        }
    }

    public void add(int i, long delta) {
        for (; i <= n; i += i & -i) tree[i] += delta;
    }

    public void set(int index0, int newVal) {
        int delta = newVal - nums[index0];
        nums[index0] = newVal;
        add(index0 + 1, delta);
    }

    public long prefixSum(int i) {
        long sum = 0;
        for (; i > 0; i -= i & -i) sum += tree[i];
        return sum;
    }

    public long rangeSum(int left0, int right0) {
        return prefixSum(right0 + 1) - prefixSum(left0);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class FenwickTree {
    int n;
    std::vector<int> nums;
    std::vector<long long> tree;

public:
    explicit FenwickTree(const std::vector<int>& arr)
        : n((int)arr.size()), nums(arr), tree(n + 1, 0) {
        for (int i = 1; i <= n; ++i) {
            tree[i] += arr[i - 1];
            int p = i + (i & -i);
            if (p <= n) tree[p] += tree[i];
        }
    }

    void add(int i, long long delta) {
        for (; i <= n; i += i & -i) tree[i] += delta;
    }

    void set(int index0, int newVal) {
        long long delta = (long long)newVal - nums[index0];
        nums[index0] = newVal;
        add(index0 + 1, delta);
    }

    long long prefixSum(int i) const {
        long long sum = 0;
        for (; i > 0; i -= i & -i) sum += tree[i];
        return sum;
    }

    long long rangeSum(int left0, int right0) const {
        return prefixSum(right0 + 1) - prefixSum(left0);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type FenwickTree struct {
	n    int
	nums []int
	tree []int64
}

func NewFenwickTree(arr []int) *FenwickTree {
	n := len(arr)
	ft := &FenwickTree{
		n:    n,
		nums: append([]int(nil), arr...),
		tree: make([]int64, n+1),
	}
	for i := 1; i <= n; i++ {
		ft.tree[i] += int64(arr[i-1])
		if p := i + (i & -i); p <= n {
			ft.tree[p] += ft.tree[i]
		}
	}
	return ft
}

func (ft *FenwickTree) Add(i int, delta int64) {
	for ; i <= ft.n; i += i & -i {
		ft.tree[i] += delta
	}
}

func (ft *FenwickTree) Set(index0, newVal int) {
	delta := int64(newVal - ft.nums[index0])
	ft.nums[index0] = newVal
	ft.Add(index0+1, delta)
}

func (ft *FenwickTree) PrefixSum(i int) int64 {
	var sum int64
	for ; i > 0; i -= i & -i {
		sum += ft.tree[i]
	}
	return sum
}

func (ft *FenwickTree) RangeSum(left0, right0 int) int64 {
	return ft.PrefixSum(right0+1) - ft.PrefixSum(left0)
}
```

</details>


## Variants & What to Learn Next

Pair a Fenwick Tree with a [Difference Array](https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to unlock range-add + point-query (or two BITs for range-add + range-sum), nest two loops for **2D Fenwick Trees** (dynamic submatrix sums), or use **binary lifting** on a BIT to find the Kth smallest element in $O(\log n)$.

Next, compare it side by side with [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) via [Segment Tree vs. Fenwick Tree](https://algo.codefather.cn/en/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), review [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and practice dynamic prefix thinking on [Longest Increasing Subsequence](https://algo.codefather.cn/en/problems/300-longest-increasing-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#307 Range Sum Query - Mutable](https://leetcode.com/problems/range-sum-query-mutable/) (Medium)
- [#315 Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) (Hard)
- [#493 Reverse Pairs](https://leetcode.com/problems/reverse-pairs/) (Hard)
- [#300 Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) (Medium)

## Frequently Asked Questions

**Q: Why does x & -x isolate the lowest set bit of a positive integer?**

In two's complement, -x = ~x + 1. Flipping trailing zeros to ones and adding 1 carries straight into the lowest 1-bit, matching x there while inverting every bit to its left—so x & -x cancels everything except that single lowest 1-bit.

**Q: Can a Fenwick Tree handle both range updates and range-sum queries?**

Yes! Maintain one BIT over the difference array for range-add + point-query, or two BITs storing d[i] and i * d[i] for both range-add and range-sum in O(log n).

**Q: A Fenwick Tree has no node pointers at all—why is it called a Tree?**

Even though it lives in a flat array, linking every index i to parent i + lowbit(i) forms an implicit multi-way tree—just like a binary heap encodes a tree inside an array without pointers.

**Q: Why is a Fenwick Tree usually avoided for dynamic Range Minimum/Maximum Queries (RMQ)?**

Standard BIT range queries rely on subtraction, which fails for min/max. While awkward workarounds achieve O(log² n) range max, a Segment Tree solves it cleanly in O(log n).

**Q: For inversion counting in interviews, should I use Merge Sort or a Fenwick Tree?**

Merge Sort is great when only one global total is needed. When you need per-element counts (like LC 315) or dynamic updates, coordinate compression plus a Fenwick Tree is cleaner and far easier to extend.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

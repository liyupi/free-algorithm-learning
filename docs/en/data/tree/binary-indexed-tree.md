# Fenwick Tree (BIT) (树状数组（Fenwick Tree）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Fenwick Tree (BIT) — Use `lowbit = x & -x` in 15 lines for O(log n) point updates and prefix sums with half a Segment Tree's memory. Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

## A Slimmer Alternative to Segment Trees

Segment Trees handle dynamic range queries well, yet they easily take 70 lines of code and require `4 * n` memory. When Yupi only needs point updates and range sums (or XOR), there is a far leaner structure that fits in 15 lines and uses just `1 * n` space.

**A Binary Indexed Tree (Fenwick Tree) delivers `O(log n)` updates and prefix sums with remarkably compact code.**

## The Lowbit Trick

Everything revolves around one tiny bitwise expression, `lowbit(x) = x & (-x)`, which extracts the value of the rightmost `1` bit in `x`. For `6` (`110` in binary), `lowbit(6) = 2`. For `4` (`100`), `lowbit(4) = 4`. For any odd number, `lowbit` is `1`.

Using 1-based indexing, each cell `tree[i]` stores the sum of the `lowbit(i)` elements ending at index `i`. So `tree[4]` covers indices 1 through 4, while `tree[6]` covers indices 5 and 6.

## Hand-Tracing Queries and Updates

Take the 1-indexed array `[3, 2, 5, 1, 4, 6]`, where `tree[4] = 11` (elements 1 to 4) and `tree[6] = 10` (elements 5 to 6).

1. **Prefix sum of first 6 items**: Start at `i = 6`, add `tree[6] = 10`, subtract `lowbit(6) = 2` to jump to `i = 4`, add `tree[4] = 11`, then subtract `lowbit(4) = 4` to hit `0` and stop. Total is `21` in just two hops! For any range `[L, R]`, simply compute `prefix(R) - prefix(L - 1)`.
2. **Add `+10` at index `3`**: Move upward by adding `lowbit` each step. Add `10` to `tree[3]`, jump to `3 + 1 = 4` and add `10` to `tree[4]`, then jump to `4 + 4 = 8` which exceeds length `6` and stops.

## Real-World Uses and Pitfalls

Fenwick Trees power dynamic frequency tables in arithmetic coding, streaming cumulative metrics, and classic interview problems like counting inversions.

Two traps catch beginners often. First, **always use 1-based indexing**, because passing `i = 0` gives `lowbit(0) = 0` and triggers an infinite loop. Second, because range queries rely on subtracting two prefixes, standard Fenwick Trees cannot answer arbitrary range min/max queries; stick with a Segment Tree for those.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class FenwickTree:
    def __init__(self, n: int):
        self.n = n
        self.bit = [0] * (n + 1)

    def add(self, idx: int, delta: int) -> None:
        while idx <= self.n:
            self.bit[idx] += delta
            idx += idx & -idx

    def prefix_sum(self, idx: int) -> int:
        s = 0
        while idx > 0:
            s += self.bit[idx]
            idx -= idx & -idx
        return s

    def range_sum(self, l: int, r: int) -> int:
        return self.prefix_sum(r) - self.prefix_sum(l - 1)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 树状数组（Fenwick Tree / BIT）：lowbit(x) = x & -x
class FenwickTree {
  constructor(n) {
    this.n = n;
    this.bit = new Array(n + 1).fill(0);
  }
  add(idx, delta) {
    for (let i = idx; i <= this.n; i += i & -i) this.bit[i] += delta;
  }
  prefixSum(idx) {
    let sum = 0;
    for (let i = idx; i > 0; i -= i & -i) sum += this.bit[i];
    return sum;
  }
  rangeSum(l, r) {
    return this.prefixSum(r) - this.prefixSum(l - 1);
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class FenwickTree {
  private bit: number[];
  constructor(private readonly n: number) {
    this.bit = new Array(n + 1).fill(0);
  }
  add(idx: number, delta: number): void {
    for (let i = idx; i <= this.n; i += i & -i) this.bit[i] += delta;
  }
  prefixSum(idx: number): number {
    let s = 0;
    for (let i = idx; i > 0; i -= i & -i) s += this.bit[i];
    return s;
  }
  rangeSum(l: number, r: number): number {
    return this.prefixSum(r) - this.prefixSum(l - 1);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class FenwickTree {
    private final int n;
    private final int[] bit;

    public FenwickTree(int n) {
        this.n = n;
        this.bit = new int[n + 1];
    }
    public void add(int idx, int delta) {
        for (int i = idx; i <= n; i += i & -i) bit[i] += delta;
    }
    public int prefixSum(int idx) {
        int s = 0;
        for (int i = idx; i > 0; i -= i & -i) s += bit[i];
        return s;
    }
    public int rangeSum(int l, int r) { return prefixSum(r) - prefixSum(l - 1); }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class FenwickTree {
    int n;
    std::vector<int> bit;
public:
    explicit FenwickTree(int n) : n(n), bit(n + 1, 0) {}
    void add(int i, int delta) {
        for (; i <= n; i += i & -i) bit[i] += delta;
    }
    int prefixSum(int i) const {
        int s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    }
    int rangeSum(int l, int r) const { return prefixSum(r) - prefixSum(l - 1); }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package tree

type FenwickTree struct {
	n   int
	bit []int
}

func NewFenwickTree(n int) *FenwickTree { return &FenwickTree{n: n, bit: make([]int, n+1)} }
func (f *FenwickTree) Add(i, delta int) {
	for ; i <= f.n; i += i & -i { f.bit[i] += delta }
}
func (f *FenwickTree) PrefixSum(i int) int {
	s := 0
	for ; i > 0; i -= i & -i { s += f.bit[i] }
	return s
}
```

</details>

## Curated LeetCode Practice

- [#307 Range Sum Query - Mutable](https://leetcode.com/problems/range-sum-query-mutable/) (Medium)
- [#315 Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Fenwick Tree (BIT)?**

Fenwick Tree (BIT) operates in O(log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Fenwick Tree (BIT)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Fenwick Tree (BIT) over alternatives?**

Use `lowbit = x & -x` in 15 lines for O(log n) point updates and prefix sums with half a Segment Tree's memory. Inside Tree Data Structures workflows, reach for Fenwick Tree (BIT) whenever you see 树状数组（Fenwick Tree）, Fenwick Tree (BIT), binary-indexed-tree requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Fenwick Tree (BIT)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Fenwick Tree (BIT) actually used in real-world software engineering?**

As a core building block of Tree Data Structures, Fenwick Tree (BIT) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Fenwick Tree (BIT)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Tree Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

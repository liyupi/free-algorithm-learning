# Sparse Table (RMQ) (稀疏表（ST 表 / RMQ）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Sparse Table (ST Table) is a binary-lifting preprocessing structure built for static Range Minimum/Maximum Queries (RMQ). After one $O(n \log n)$ build over power-of-two interval lengths, it answers any range `max`, `min`, or `gcd` query in strict $O(1)$ time.

Sparse Tables power immutable time-series peak queries, suffix-array LCP lookups in bioinformatics and search engines, and Euler-tour $O(1)$ Lowest Common Ancestor (LCA) queries on trees.

Lock in one core intuition first: idempotent operations do not care about overlap—covering any interval `[L, R]` with just two overlapping blocks of length $2^k$ yields the exact answer in two array reads.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Advanced Structures | `O(1)` | `O(n log n)` | `O(1)` |

![Sparse Table (RMQ) Whiteboard Diagram](../../../../assets/whiteboard/sparseTable-en.jpg)

## Understanding Sparse Tables Through Stock Peaks

Imagine a historical stock dashboard storing 100,000 frozen daily closing prices. The prices never change, yet users scrub a range slider firing hundreds of thousands of queries per second: "what was the highest price between day `L` and day `R`?"

This static **Range Minimum/Maximum Query (RMQ)** exposes the gaps in common tools. Scanning `[L, R]` linearly costs $O(n)$ per query. [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) answers sums in $O(1)$, yet fails on `max` because `max` has no inverse like subtraction. Precomputing every `[L, R]` pair explodes to $O(n^2)$ memory, and even a [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) still descends $O(\log n)$ levels per query.

**A Sparse Table (ST Table) uses binary lifting to build an $O(n \log n)$ cheat sheet once, unlocking strict $O(1)$ queries for any static range.**

## Binary-Lifting Build and Overlapping O(1) Query

Instead of storing all interval lengths, a Sparse Table stores only power-of-two lengths `1, 2, 4, 8...` starting at each index `i`. Define `st[k][i]` as the maximum over the closed interval `[i, i + 2^k - 1]` of length $2^k$.

![Two overlapping length-4 blocks cover (1, 5) completely; idempotent max ignores the overlap](../../../../assets/whiteboard/sparseTable-overlap-query-en.jpg)

Level `k = 0` simply copies the input array. Every higher level splits a length-$2^k$ block cleanly into two adjacent length-$2^{k - 1}$ halves:

$$st[k][i] = \max\bigl(st[k - 1][i],\; st[k - 1][i + 2^{k - 1}]\bigr)$$

Because $k$ reaches at most $\lfloor \log_2 n \rfloor$, the entire table holds $O(n \log n)$ cells and builds in $O(n \log n)$ time.

Here is the completed table for `[4, 2, 9, 1, 7, 5]` (indices `0..5`):

| Level `k` & Block Length | `i = 0` | `i = 1` | `i = 2` | `i = 3` | `i = 4` | `i = 5` |
| --- | --- | --- | --- | --- | --- | --- |
| `k = 0` (len `1`) | `4` | `2` | `9` | `1` | `7` | `5` |
| `k = 1` (len `2`) | `4` (`[0,1]`) | `9` (`[1,2]`) | `9` (`[2,3]`) | `7` (`[3,4]`) | `7` (`[4,5]`) | — |
| `k = 2` (len `4`) | `9` (`[0,3]`) | `9` (`[1,4]`) | `9` (`[2,5]`) | — | — | — |

Now watch how any query `[L, R]` finishes in strict $O(1)$ without a loop. Operations like `max` and `min` are **idempotent**: overlapping elements counted twice never distort the answer (`max(9, 9) = 9`).

Given `len = R - L + 1`, let `k = floor(log2(len))`, so $2^k$ exceeds half of `len`. Place one length-$2^k$ block flush against `L` (`[L, L + 2^k - 1]`) and a second flush against `R` (`[R - 2^k + 1, R]`). Together they cover `[L, R]` completely with zero overshoot:

$$\text{query}(L, R) = \max\bigl(st[k][L],\; st[k][R - 2^k + 1]\bigr)$$

Querying `[1, 5]` (`len = 5`, `k = 2`): combine `st[2][1]` (`[1, 4] = 9`) and `st[2][2]` (`[2, 5] = 9`) to return `max(9, 9) = 9` in two array reads. The exact same $O(1)$ template works for any associative, idempotent operation: `min`, `max`, [GCD](https://algo.codefather.cn/en/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), bitwise AND `&`, and bitwise OR `|`.

| Operation | Time Complexity | Space | Key Requirement |
| --- | --- | --- | --- |
| Build Table | $O(n \log n)$ | $O(n \log n)$ | One-time binary-lifting DP |
| Idempotent Query `[L, R]` | Strict $O(1)$ | $O(1)$ | Two lookups + one merge |
| Point / Range Update | Unsupported ($O(n \log n)$ rebuild) | $O(n \log n)$ | Static read-only data only |

## Where Sparse Tables Shine in Engineering

In **immutable time-series analytics and financial backtesting**, sealed historical blocks never mutate. Building a Sparse Table per read-only shard lets zooming charts and backtest scanners retrieve exact window highs and lows in nanoseconds.

For **tree hierarchies and $O(1)$ [Lowest Common Ancestor (LCA)](https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**, flattening a static tree via an Euler tour turns `LCA(u, v)` into finding the minimum-depth node between the first occurrences of `u` and `v`. Backing that depth array with a Sparse Table answers millions of LCA queries in $O(1)$ each.

In **bioinformatics and search-engine string indexing**, pairing a Suffix Array's `height` (LCP) array with a Sparse Table computes the Longest Common Prefix of any two suffixes in $O(1)$.

In **algorithmic optimization**, combining [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with an $O(1)$ Sparse Table for range `GCD` or bitwise `OR` collapses naive $O(n^2)$ subarray scans down to $O(n \log n)$.

## Sparse Table vs. Segment Tree, Fenwick, and Prefix Sum

Split range-query data structures along two axes—mutability and invertibility/idempotence—and the right tool jumps out immediately:

| Data Structure | Dynamic Updates | Range `max / min` | Range `sum` | Build | Query | Space |
| --- | --- | --- | --- | --- | --- | --- |
| [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Static only | Unsupported | $O(1)$ | $O(n)$ | $O(1)$ | $O(n)$ |
| Sparse Table | Static only | $O(1)$ | No (overlap double-counts) | $O(n \log n)$ | $O(1)$ | $O(n \log n)$ |
| [Fenwick Tree](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Point $O(\log n)$ | Unsupported | $O(\log n)$ | $O(n)$ | $O(\log n)$ | $O(n)$ |
| [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Point / Range $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | $O(n)$ | $O(\log n)$ | $O(4n)$ |

See [Segment Tree vs. Fenwick Tree](https://algo.codefather.cn/en/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Prefix Sum vs. Difference Array](https://algo.codefather.cn/en/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to complete the picture.

## Build a Basic and Cache-Friendly Sparse Table

A Sparse Table takes fewer than 30 lines of core logic. Let's build a clear baseline first, then apply two high-impact systems optimizations.

![Sequential CPU cache hits with st(k)(i) vs. strided cache misses with st(i)(k) during build](../../../../assets/whiteboard/sparseTable-cache-layout-en.jpg)

### 1. Start With a Basic Range-Max Sparse Table

Watch the right-block start index `r - (1 << k) + 1` closely—that `+ 1` ensures the right block terminates cleanly on `r`. Run the JavaScript tab to cross-check every single subarray against brute force:

#### 💻 Basic Range-Max Sparse Table (BasicSparseTable)

<details open>
<summary><b>Python</b></summary>

```python
import math
from typing import List


class BasicSparseTable:
    def __init__(self, arr: List[int]):
        self.n = len(arr)
        max_k = int(math.log2(max(1, self.n))) + 1
        self.st = [[0] * self.n for _ in range(max_k)]
        self.st[0] = list(arr)

        for k in range(1, max_k):
            half = 1 << (k - 1)
            length = 1 << k
            for i in range(self.n - length + 1):
                self.st[k][i] = max(self.st[k - 1][i], self.st[k - 1][i + half])

    def query_max(self, l: int, r: int) -> int:
        if l < 0 or r >= self.n or l > r:
            raise ValueError("Invalid range")
        k = (r - l + 1).bit_length() - 1
        return max(self.st[k][l], self.st[k][r - (1 << k) + 1])


if __name__ == "__main__":
    nums = [4, 2, 9, 1, 7, 5]
    st = BasicSparseTable(nums)
    assert st.query_max(1, 5) == 9 and st.query_max(3, 5) == 7
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BasicSparseTable {
  constructor(arr) {
    this.n = arr.length;
    const maxK = Math.floor(Math.log2(Math.max(1, this.n))) + 1;
    // st[k][i] 表示区间 [i, i + 2^k - 1] 的最大值
    this.st = Array.from({ length: maxK }, () => new Array(this.n));

    for (let i = 0; i < this.n; i++) {
      this.st[0][i] = arr[i];
    }
    for (let k = 1; k < maxK; k++) {
      const half = 1 << (k - 1);
      const len = 1 << k;
      for (let i = 0; i + len <= this.n; i++) {
        this.st[k][i] = Math.max(this.st[k - 1][i], this.st[k - 1][i + half]);
      }
    }
  }

  // O(1) 查询闭区间 [l, r] 的最大值
  queryMax(l, r) {
    if (l < 0 || r >= this.n || l > r) throw new RangeError("查询区间越界");
    const k = Math.floor(Math.log2(r - l + 1));
    const rightStart = r - (1 << k) + 1;
    return Math.max(this.st[k][l], this.st[k][rightStart]);
  }
}

// 穷举全部子区间，和暴力扫描逐一对拍
const nums = [4, 2, 9, 1, 7, 5, 8, 3, 6];
const st = new BasicSparseTable(nums);
let allMatch = true;
for (let l = 0; l < nums.length; l++) {
  let bruteMax = -Infinity;
  for (let r = l; r < nums.length; r++) {
    bruteMax = Math.max(bruteMax, nums[r]);
    if (st.queryMax(l, r) !== bruteMax) allMatch = false;
  }
}
console.log("区间 [1, 5] 最大值:", st.queryMax(1, 5), "区间 [3, 8] 最大值:", st.queryMax(3, 8));
console.log(allMatch ? "✅ 基础稀疏表全区间穷举对拍全部通过" : "❌ 检查建表或查询边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class BasicSparseTable {
  private readonly n: number;
  private readonly st: number[][];

  constructor(arr: number[]) {
    this.n = arr.length;
    const maxK = Math.floor(Math.log2(Math.max(1, this.n))) + 1;
    this.st = Array.from({ length: maxK }, () => new Array<number>(this.n));

    for (let i = 0; i < this.n; i++) {
      this.st[0][i] = arr[i];
    }
    for (let k = 1; k < maxK; k++) {
      const half = 1 << (k - 1);
      const len = 1 << k;
      for (let i = 0; i + len <= this.n; i++) {
        this.st[k][i] = Math.max(this.st[k - 1][i], this.st[k - 1][i + half]);
      }
    }
  }

  queryMax(l: number, r: number): number {
    if (l < 0 || r >= this.n || l > r) throw new RangeError("Invalid query range");
    const k = Math.floor(Math.log2(r - l + 1));
    return Math.max(this.st[k][l], this.st[k][r - (1 << k) + 1]);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BasicSparseTable {
    private final int n;
    private final int[][] st;

    public BasicSparseTable(int[] arr) {
        this.n = arr.length;
        int maxK = 32 - Integer.numberOfLeadingZeros(Math.max(1, n));
        this.st = new int[maxK][n];
        System.arraycopy(arr, 0, st[0], 0, n);

        for (int k = 1; k < maxK; k++) {
            int half = 1 << (k - 1);
            int len = 1 << k;
            for (int i = 0; i + len <= n; i++) {
                st[k][i] = Math.max(st[k - 1][i], st[k - 1][i + half]);
            }
        }
    }

    public int queryMax(int l, int r) {
        if (l < 0 || r >= n || l > r) throw new IllegalArgumentException("Invalid range");
        int k = 31 - Integer.numberOfLeadingZeros(r - l + 1);
        return Math.max(st[k][l], st[k][r - (1 << k) + 1]);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <bit>
#include <stdexcept>
#include <vector>

class BasicSparseTable {
    int n;
    std::vector<std::vector<int>> st;

public:
    explicit BasicSparseTable(const std::vector<int>& arr) : n(static_cast<int>(arr.size())) {
        int maxK = n > 0 ? static_cast<int>(std::bit_width(static_cast<unsigned>(n))) : 1;
        st.assign(maxK, std::vector<int>(n));
        if (n > 0) st[0] = arr;

        for (int k = 1; k < maxK; ++k) {
            int half = 1 << (k - 1);
            int len = 1 << k;
            for (int i = 0; i + len <= n; ++i) {
                st[k][i] = std::max(st[k - 1][i], st[k - 1][i + half]);
            }
        }
    }

    int queryMax(int l, int r) const {
        if (l < 0 || r >= n || l > r) throw std::out_of_range("Invalid range");
        int k = static_cast<int>(std::bit_width(static_cast<unsigned>(r - l + 1))) - 1;
        return std::max(st[k][l], st[k][r - (1 << k) + 1]);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math/bits"

type BasicSparseTable struct {
	n  int
	st [][]int
}

func NewBasicSparseTable(arr []int) *BasicSparseTable {
	n := len(arr)
	maxK := 1
	if n > 0 {
		maxK = bits.Len(uint(n))
	}
	st := make([][]int, maxK)
	for k := 0; k < maxK; k++ {
		st[k] = make([]int, n)
	}
	copy(st[0], arr)

	for k := 1; k < maxK; k++ {
		half := 1 << (k - 1)
		length := 1 << k
		for i := 0; i+length <= n; i++ {
			a, b := st[k-1][i], st[k-1][i+half]
			if a >= b {
				st[k][i] = a
			} else {
				st[k][i] = b
			}
		}
	}
	return &BasicSparseTable{n: n, st: st}
}

func (t *BasicSparseTable) QueryMax(l, r int) int {
	k := bits.Len(uint(r-l+1)) - 1
	a, b := t.st[k][l], t.st[k][r-(1<<k)+1]
	if a >= b {
		return a
	}
	return b
}
```

</details>


### 2. Upgrade to a Cache-Friendly Generic Sparse Table

Three upgrades turn the baseline into production quality:
1. **Store `st[k][i]` instead of `st[i][k]`**: since the inner build loop sweeps `i` sequentially, placing `i` innermost keeps memory reads and writes contiguous along CPU cache lines (often 2× faster in practice).
2. **Precompute an integer `log2[]` lookup table** (`log2[i] = log2[i >> 1] + 1`) in $O(n)$, eliminating floating-point `Math.log2` calls on every query.
3. **Accept a generic idempotent combiner `fn`**, reusing one clean class for `max`, `min`, `gcd`, and bitwise queries:

#### 💻 Production Generic Sparse Table (Precomputed log2 + Cache-Friendly Layout)

<details open>
<summary><b>Python</b></summary>

```python
import math
from typing import Callable, Generic, List, TypeVar

T = TypeVar("T")


class SparseTable(Generic[T]):
    def __init__(self, arr: List[T], combiner: Callable[[T, T], T]):
        self.n = len(arr)
        self.combiner = combiner
        self.log2 = [0] * (self.n + 1)
        for i in range(2, self.n + 1):
            self.log2[i] = self.log2[i >> 1] + 1

        max_k = self.log2[self.n] + 1 if self.n > 0 else 1
        self.st: List[List[T]] = [list(arr)]
        for k in range(1, max_k):
            half = 1 << (k - 1)
            length = 1 << k
            prev = self.st[k - 1]
            curr = [combiner(prev[i], prev[i + half]) for i in range(self.n - length + 1)]
            self.st.append(curr)

    def query(self, l: int, r: int) -> T:
        if l < 0 or r >= self.n or l > r:
            raise ValueError("Invalid query range")
        k = self.log2[r - l + 1]
        return self.combiner(self.st[k][l], self.st[k][r - (1 << k) + 1])


if __name__ == "__main__":
    data = [12, 18, 24, 6, 30, 15, 45, 9]
    gcd_st = SparseTable(data, math.gcd)
    min_st = SparseTable(data, min)
    assert gcd_st.query(0, 3) == 6 and gcd_st.query(4, 7) == 3 and min_st.query(0, 7) == 6
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class SparseTable {
  // combiner 必须是满足幂等律与结合律的运算，如 Math.max / Math.min / gcd / bitwise & |
  constructor(arr, combiner = Math.max) {
    this.n = arr.length;
    this.combiner = combiner;

    // 1. O(n) 预处理整数对数表，彻底摆脱查询期 Math.log2 浮点开销
    this.log2 = new Int32Array(this.n + 1);
    for (let i = 2; i <= this.n; i++) {
      this.log2[i] = this.log2[i >> 1] + 1;
    }

    // 2. 采用缓存友好的 st[k][i] 布局，建表内层严格连续读写
    const maxK = this.n > 0 ? this.log2[this.n] + 1 : 1;
    this.st = Array.from({ length: maxK }, () => new Array(this.n));
    for (let i = 0; i < this.n; i++) {
      this.st[0][i] = arr[i];
    }

    for (let k = 1; k < maxK; k++) {
      const half = 1 << (k - 1);
      const len = 1 << k;
      const prev = this.st[k - 1];
      const curr = this.st[k];
      for (let i = 0; i + len <= this.n; i++) {
        curr[i] = combiner(prev[i], prev[i + half]);
      }
    }
  }

  // 严格 O(1) 整数查表 + 两次内存读取
  query(l, r) {
    if (l < 0 || r >= this.n || l > r) throw new RangeError("查询区间越界");
    const k = this.log2[r - l + 1];
    return this.combiner(this.st[k][l], this.st[k][r - (1 << k) + 1]);
  }
}

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

// 同时验证 max、min、gcd 三种幂等运算的全区间对拍
const data = [12, 18, 24, 6, 30, 15, 45, 9];
const maxST = new SparseTable(data, Math.max);
const minST = new SparseTable(data, Math.min);
const gcdST = new SparseTable(data, gcd);

let allPass = true;
for (let l = 0; l < data.length; l++) {
  let bMax = data[l], bMin = data[l], bGcd = data[l];
  for (let r = l; r < data.length; r++) {
    bMax = Math.max(bMax, data[r]);
    bMin = Math.min(bMin, data[r]);
    bGcd = gcd(bGcd, data[r]);
    if (maxST.query(l, r) !== bMax || minST.query(l, r) !== bMin || gcdST.query(l, r) !== bGcd) {
      allPass = false;
    }
  }
}
console.log("[0, 3] 最大值:", maxST.query(0, 3), "最小值:", minST.query(0, 3), "最大公约数:", gcdST.query(0, 3));
console.log("[4, 7] 最大公约数:", gcdST.query(4, 7));
console.log(allPass ? "✅ 工程优化版泛型稀疏表（max / min / gcd）全区间对拍通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class SparseTable<T> {
  private readonly n: number;
  private readonly log2: Int32Array;
  private readonly st: T[][];

  constructor(arr: readonly T[], private readonly combiner: (a: T, b: T) => T) {
    this.n = arr.length;
    this.log2 = new Int32Array(this.n + 1);
    for (let i = 2; i <= this.n; i++) {
      this.log2[i] = this.log2[i >> 1] + 1;
    }

    const maxK = this.n > 0 ? this.log2[this.n] + 1 : 1;
    this.st = Array.from({ length: maxK }, () => new Array<T>(this.n));
    for (let i = 0; i < this.n; i++) this.st[0][i] = arr[i];

    for (let k = 1; k < maxK; k++) {
      const half = 1 << (k - 1);
      const len = 1 << k;
      const prev = this.st[k - 1];
      const curr = this.st[k];
      for (let i = 0; i + len <= this.n; i++) {
        curr[i] = combiner(prev[i], prev[i + half]);
      }
    }
  }

  query(l: number, r: number): T {
    if (l < 0 || r >= this.n || l > r) throw new RangeError("Invalid query range");
    const k = this.log2[r - l + 1];
    return this.combiner(this.st[k][l], this.st[k][r - (1 << k) + 1]);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.function.IntBinaryOperator;

public class SparseTable {
    private final int n;
    private final int[] log2;
    private final int[][] st;
    private final IntBinaryOperator combiner;

    public SparseTable(int[] arr, IntBinaryOperator combiner) {
        this.n = arr.length;
        this.combiner = combiner;
        this.log2 = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            log2[i] = log2[i >> 1] + 1;
        }

        int maxK = n > 0 ? log2[n] + 1 : 1;
        this.st = new int[maxK][n];
        System.arraycopy(arr, 0, st[0], 0, n);

        for (int k = 1; k < maxK; k++) {
            int half = 1 << (k - 1);
            int len = 1 << k;
            int[] prev = st[k - 1];
            int[] curr = st[k];
            for (int i = 0; i + len <= n; i++) {
                curr[i] = combiner.applyAsInt(prev[i], prev[i + half]);
            }
        }
    }

    public int query(int l, int r) {
        if (l < 0 || r >= n || l > r) throw new IllegalArgumentException("Invalid query range");
        int k = log2[r - l + 1];
        return combiner.applyAsInt(st[k][l], st[k][r - (1 << k) + 1]);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <functional>
#include <stdexcept>
#include <vector>

template <typename T, typename Combiner>
class SparseTable {
    int n;
    std::vector<int> log2Table;
    std::vector<std::vector<T>> st;
    Combiner combine;

public:
    SparseTable(const std::vector<T>& arr, Combiner fn)
        : n(static_cast<int>(arr.size())), log2Table(n + 1, 0), combine(fn) {
        for (int i = 2; i <= n; ++i) {
            log2Table[i] = log2Table[i >> 1] + 1;
        }
        int maxK = n > 0 ? log2Table[n] + 1 : 1;
        st.assign(maxK, std::vector<T>(n));
        if (n > 0) st[0] = arr;

        for (int k = 1; k < maxK; ++k) {
            int half = 1 << (k - 1);
            int len = 1 << k;
            const auto& prev = st[k - 1];
            auto& curr = st[k];
            for (int i = 0; i + len <= n; ++i) {
                curr[i] = combine(prev[i], prev[i + half]);
            }
        }
    }

    T query(int l, int r) const {
        if (l < 0 || r >= n || l > r) throw std::out_of_range("Invalid query range");
        int k = log2Table[r - l + 1];
        return combine(st[k][l], st[k][r - (1 << k) + 1]);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type SparseTable[T any] struct {
	n        int
	log2     []int
	st       [][]T
	combiner func(T, T) T
}

func NewSparseTable[T any](arr []T, combiner func(T, T) T) *SparseTable[T] {
	n := len(arr)
	log2 := make([]int, n+1)
	for i := 2; i <= n; i++ {
		log2[i] = log2[i>>1] + 1
	}

	maxK := 1
	if n > 0 {
		maxK = log2[n] + 1
	}
	st := make([][]T, maxK)
	st[0] = append([]T(nil), arr...)

	for k := 1; k < maxK; k++ {
		half := 1 << (k - 1)
		length := 1 << k
		prev := st[k-1]
		curr := make([]T, n-length+1)
		for i := 0; i+length <= n; i++ {
			curr[i] = combiner(prev[i], prev[i+half])
		}
		st[k] = curr
	}
	return &SparseTable[T]{n: n, log2: log2, st: st, combiner: combiner}
}

func (t *SparseTable[T]) Query(l, r int) T {
	k := t.log2[r-l+1]
	return t.combiner(t.st[k][l], t.st[k][r-(1<<k)+1])
}
```

</details>


## Common Variants and Next Steps

Three powerful extensions build directly on 1D Sparse Tables:
- **ArgMin / ArgMax Sparse Table** stores the winning index rather than value—the exact variant used by $O(1)$ Euler-tour LCA.
- **2D Sparse Table** precomputes power-of-two rectangles ($2^{k_r} \times 2^{k_c}$) in $O(R C \log R \log C)$ and merges 4 overlapping corners for $O(1)$ submatrix extrema.
- **Disjoint Sparse Table** precomputes left/right products from divide-and-conquer midpoints to answer non-idempotent associative range queries (like modular products or matrix multiplications) in $O(1)$ with zero overlap.

Keep sharpening your range-query arsenal next:
1. Study [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Fenwick Tree](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Lowest Common Ancestor (LCA)](https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Solve [Sliding Window Maximum](https://algo.codefather.cn/en/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) using a Sparse Table (then compare with [Monotonic Queue](https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)) and tackle [Lowest Common Ancestor of a Binary Tree](https://algo.codefather.cn/en/problems/236-lowest-common-ancestor-of-a-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#239 Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) (Hard)
- [#1438 Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/) (Medium)
- [#1521 Find a Value of a Mysterious Function Closest to Target](https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/) (Hard)
- [#307 Range Sum Query - Mutable](https://leetcode.com/problems/range-sum-query-mutable/) (Medium)

## Frequently Asked Questions

**Q: Why can't a Sparse Table answer range sums in O(1) using its two-block overlap trick?**

The O(1) query overlaps two length-2^k blocks across the middle of [L, R]. Idempotent operations ignore duplicates, whereas sums double-count the overlap. For static range sums, a simpler O(n) Prefix Sum array already answers in O(1).

**Q: Segment Trees also answer range min/max—when should I choose a Sparse Table instead?**

Whenever data is static and queries are heavy (hundreds of thousands or millions of RMQs), Sparse Tables win with a third of the code and loop-free O(1) lookups. Switch back to a Segment Tree the moment updates are required.

**Q: Where does the `+ 1` come from in the Sparse Table right-block formula `r - (1 << k) + 1`?**

A closed interval of length L starting at `start` ends at `start + L - 1`. Setting `start + 2^k - 1 = r` solves directly to `start = r - 2^k + 1` (sanity check: when L = R, k = 0 gives `r - 1 + 1 = r`).

**Q: Why precompute a `log2[]` table instead of calling `Math.log2` during every query?**

Floating-point `log2` calls add latency and potential rounding pitfalls on large integers. Precomputing `log2[i] = log2[i >> 1] + 1` in O(n) keeps every query purely integer-based and blazingly fast.

**Q: Can Sparse Tables extend to 2D matrices for O(1) submatrix min/max queries?**

Yes. A 2D Sparse Table lifts both rows and columns in O(R * C * log R * log C) time and space, answering any submatrix min/max in O(1) by merging 4 overlapping corner blocks—best suited for static grids up to ~1000 x 1000 due to memory.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

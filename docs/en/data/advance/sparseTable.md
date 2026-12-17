# Sparse Table (RMQ) (稀疏表（ST 表 / RMQ）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Sparse Table (RMQ) — Precompute overlapping power-of-two ranges in O(n log n) for strict O(1) static Range Min/Max Queries. Typical complexities: Access O(1), Search O(1), Insert 静态, Delete 静态, Space O(n log n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Advanced Structures | `O(1)` | `O(n log n)` | `O(1)` |

## Instant Static Range Maximums

Suppose Yupi builds a historical stock chart where past closing prices are frozen forever, yet users drag a range slider firing hundreds of thousands of queries per second for the highest price between day `L` and day `R`.

A Segment Tree answers each query in `O(log n)`, descending down a tree every time. Since the data never changes, a **Sparse Table** precomputes a compact cheat sheet so every range min or max query returns in **strict `O(1)` time**.

## Why Overlap Does Not Hurt Max

Taking a maximum or minimum is **idempotent**, meaning overlapping regions never distort the answer. Splitting `[1, 5]` into `[1, 4]` and `[2, 5]` double-counts `[2, 4]`, which ruins a sum, yet `max(max([1, 4]), max([2, 5]))` stays 100% exact.

Exploiting this trick, a Sparse Table stores `st[i][k]`, the maximum of the interval starting at `i` with power-of-two length `2^k`. Building the whole table takes `O(n log n)` time and space.

## Hand-Tracing Build and Query

Take `[4, 2, 9, 1, 7, 5]` (indices 0 to 5).

1. **`k = 0` (length 1)**: copies the array directly.
2. **`k = 1` (length 2)**: combines adjacent pairs to get `st[0][1]=4`, `st[1][1]=9`, `st[2][1]=9`, `st[3][1]=7`, `st[4][1]=7`.
3. **`k = 2` (length 4)**: combines two length-2 blocks, so `st[1][2] = max(st[1][1], st[3][1]) = 9` and `st[2][2] = max(st[2][1], st[4][1]) = 9`.

Now query `[1, 5]` (length `5`). The largest power of two not exceeding `5` is `4` (`k = 2`). Cover `[1, 5]` with two overlapping length-4 blocks: `[1, 4]` (`st[1][2] = 9`) and `[2, 5]` (`st[2][2] = 9`). Return `max(9, 9) = 9` in one `O(1)` operation!

## Real-World Uses and Pitfalls

Sparse Tables power static Range Minimum Queries (RMQ), `O(1)` Lowest Common Ancestor lookups via Euler tours, and longest common prefix queries over suffix arrays.

Never cross two strict boundaries. First, **do not use Sparse Tables for `O(1)` range sums**, since overlapping intervals double-count values; stick strictly to idempotent operations like `min`, `max`, `gcd`, bitwise AND, and bitwise OR. Second, updating even one element invalidates the precomputed table, so switch to a Segment Tree whenever data changes dynamically.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
import math

class SparseTable:
    def __init__(self, arr: list[int]):
        n = len(arr)
        K = int(math.log2(n)) + 1
        self.st = [arr[:]] + [[0] * n for _ in range(K - 1)]
        for k in range(1, K):
            for i in range(n - (1 << k) + 1):
                self.st[k][i] = min(self.st[k - 1][i], self.st[k - 1][i + (1 << (k - 1))])

    def query_min(self, l: int, r: int) -> int:
        k = int(math.log2(r - l + 1))
        return min(self.st[k][l], self.st[k][r - (1 << k) + 1])
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// Sparse Table (ST 表): O(n log n) 预处理，O(1) 静态区间最小值查询 (RMQ)
class SparseTable {
  constructor(arr) {
    const n = arr.length;
    const K = Math.floor(Math.log2(n)) + 1;
    this.st = Array.from({ length: K }, () => new Array(n));
    this.st[0] = [...arr];
    for (let k = 1; k < K; k++) {
      for (let i = 0; i + (1 << k) <= n; i++) {
        this.st[k][i] = Math.min(this.st[k - 1][i], this.st[k - 1][i + (1 << (k - 1))]);
      }
    }
  }
  queryMin(l, r) {
    const k = Math.floor(Math.log2(r - l + 1));
    return Math.min(this.st[k][l], this.st[k][r - (1 << k) + 1]);
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Sparse Table (RMQ)
// Sparse Table (ST 表): O(n log n) 预处理，O(1) 静态区间最小值查询 (RMQ)
class SparseTable {
  constructor(arr) {
    const n = arr.length;
    const K = Math.floor(Math.log2(n)) + 1;
    this.st = Array.from({ length: K }, () => new Array(n));
    this.st[0] = [...arr];
    for (let k = 1; k < K; k++) {
      for (let i = 0; i + (1 << k) <= n; i++) {
        this.st[k][i] = Math.min(this.st[k - 1][i], this.st[k - 1][i + (1 << (k - 1))]);
      }
    }
  }
  queryMin(l, r) {
    const k = Math.floor(Math.log2(r - l + 1));
    return Math.min(this.st[k][l], this.st[k][r - (1 << k) + 1]);
  }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Sparse Table (RMQ)?**

Sparse Table (RMQ) operates in O(1) time and O(n log n) space.

**Q: What is the fastest way for beginners to master Sparse Table (RMQ)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Sparse Table (RMQ) over alternatives?**

Precompute overlapping power-of-two ranges in O(n log n) for strict O(1) static Range Min/Max Queries. Inside Advanced Structures workflows, reach for Sparse Table (RMQ) whenever you see 稀疏表（ST 表 / RMQ）, Sparse Table (RMQ), sparseTable requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Sparse Table (RMQ)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Sparse Table (RMQ) actually used in real-world software engineering?**

As a core building block of Advanced Structures, Sparse Table (RMQ) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Sparse Table (RMQ)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Advanced Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

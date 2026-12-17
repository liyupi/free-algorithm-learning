# Sparse Table (RMQ) (稀疏表（ST 表 / RMQ）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Sparse Table (RMQ) — Precompute overlapping power-of-two ranges in O(n log n) for strict O(1) static Range Min/Max Queries. Typical complexities: Access O(1), Search O(1), Insert 静态, Delete 静态, Space O(n log n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Advanced Structures | `O(1)` | `O(n log n)` | `O(1)` |

## Intuition First

**Sparse Table (RMQ)** is a foundational pillar of **Advanced Structures**. In plain English: Precompute overlapping power-of-two ranges in O(n log n) for strict O(1) static Range Min/Max Queries.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(1)` | Read an element by position or key |
| Search | `O(1)` | Check membership or locate a target |
| Insert | `静态` | Add an item while preserving invariants |
| Delete | `静态` | Remove an item and restore structure |
| Space | `O(n log n)` | Total memory footprint |

## When to Reach for Sparse Table (RMQ)

Whenever a problem mentions cues like 稀疏表（ST 表 / RMQ）, Sparse Table (RMQ), sparseTable, RMQ, or your brute-force draft risks Time Limit Exceeded, check whether **Sparse Table (RMQ)** eliminates the bottleneck.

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

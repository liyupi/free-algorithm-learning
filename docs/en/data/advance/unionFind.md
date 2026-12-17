# Union-Find (Disjoint Set) (并查集（DSU）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Union-Find (Disjoint Set) — Path compression + union by rank deliver near-O(1) α(n) connectivity checks and set merges. Typical complexities: Access O(α(n)), Search O(α(n)), Insert O(α(n)), Delete —, Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Advanced Structures | `O(α(n))` | `O(n)` | `O(α(n))` |

## Tracking Dynamic Friend Circles

Union-Find (Disjoint Set Union) answers dynamic connectivity queries—such as "are `0` and `2` in the same group?" or "how many separate groups exist?"—far faster than re-running DFS every time.

Each group elects a root leader via a `parent` array. `find(x)` climbs upward to locate `x`'s leader, and `union(a, b)` connects one leader under the other.

## Step-by-Step Trace on 5 People

Start with `parent = [0, 1, 2, 3, 4]` and `components = 5`:

| Operation | Roots found | Merge action | Updated `parent` | Groups left |
| --- | --- | --- | --- | --- |
| `union(0, 1)` | `0` & `1` | `parent[1] = 0` | `[0, 0, 2, 3, 4]` | `4` |
| `union(1, 2)` | `0` & `2` | `parent[2] = 0` | `[0, 0, 0, 3, 4]` | `3` |
| `union(3, 4)` | `3` & `4` | `parent[4] = 3` | `[0, 0, 0, 3, 3]` | `2` |

Now `find(0) === find(2)` returns `true` immediately, with `2` total groups remaining.

## Two 3-Line Optimizations for Near-$O(1)$ Speed

1. **Path Compression**: During `find(x)`, point every visited node directly to the root.
2. **Union by Size / Rank**: Always attach the smaller tree underneath the larger tree's root.

Together they achieve amortized $O(\alpha(n)) \le 4$ per operation—effectively constant time for any real-world input.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.size = [1] * n
        self.components = n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        self.components -= 1
        return True
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array(n).fill(1);
    this.components = n;
  }
  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]); // 路径压缩
    }
    return this.parent[x];
  }
  union(a, b) {
    let ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra]; // 按大小合并
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    this.components--;
    return true;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class UnionFind {
  parent: number[];
  size: number[];
  components: number;

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array(n).fill(1);
    this.components = n;
  }
  find(x: number): number {
    return this.parent[x] === x ? x : (this.parent[x] = this.find(this.parent[x]));
  }
  union(a: number, b: number): boolean {
    let ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    this.components--;
    return true;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class UnionFind {
    private final int[] parent, size;
    public int components;

    public UnionFind(int n) {
        parent = new int[n]; size = new int[n]; components = n;
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    }
    public int find(int x) {
        return parent[x] == x ? x : (parent[x] = find(parent[x]));
    }
    public boolean union(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (size[ra] < size[rb]) { int t = ra; ra = rb; rb = t; }
        parent[rb] = ra; size[ra] += size[rb]; components--;
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <numeric>

struct UnionFind {
    std::vector<int> p, sz;
    int components;
    explicit UnionFind(int n) : p(n), sz(n, 1), components(n) {
        std::iota(p.begin(), p.end(), 0);
    }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) std::swap(a, b);
        p[b] = a; sz[a] += sz[b]; components--;
        return true;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dsu

type UnionFind struct {
	parent, size []int
	Components   int
}

func NewUF(n int) *UnionFind {
	p, sz := make([]int, n), make([]int, n)
	for i := 0; i < n; i++ { p[i], sz[i] = i, 1 }
	return &UnionFind{parent: p, size: sz, Components: n}
}

func (u *UnionFind) Find(x int) int {
	if u.parent[x] != x { u.parent[x] = u.Find(u.parent[x]) }
	return u.parent[x]
}

func (u *UnionFind) Union(a, b int) bool {
	ra, rb := u.Find(a), u.Find(b)
	if ra == rb { return false }
	if u.size[ra] < u.size[rb] { ra, rb = rb, ra }
	u.parent[rb] = ra
	u.size[ra] += u.size[rb]
	u.Components--
	return true
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
int find(int p[], int x) { return p[x] == x ? x : (p[x] = find(p, p[x])); }
```

</details>

## Curated LeetCode Practice

- [#547 Number of Provinces](https://leetcode.com/problems/number-of-provinces/) (Medium)
- [#684 Redundant Connection](https://leetcode.com/problems/redundant-connection/) (Medium)
- [#721 Accounts Merge](https://leetcode.com/problems/accounts-merge/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Union-Find (Disjoint Set)?**

Union-Find (Disjoint Set) operates in O(α(n)) time and O(n) space.

**Q: What is the fastest way for beginners to master Union-Find (Disjoint Set)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Union-Find (Disjoint Set) over alternatives?**

Path compression + union by rank deliver near-O(1) α(n) connectivity checks and set merges. Inside Advanced Structures workflows, reach for Union-Find (Disjoint Set) whenever you see 并查集（DSU）, Union-Find (Disjoint Set), unionFind requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Union-Find (Disjoint Set)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Union-Find (Disjoint Set) actually used in real-world software engineering?**

As a core building block of Advanced Structures, Union-Find (Disjoint Set) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Union-Find (Disjoint Set)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Advanced Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

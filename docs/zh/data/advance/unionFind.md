# 并查集（DSU） (Union-Find (Disjoint Set))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

并查集（DSU）（Union-Find (Disjoint Set)）是靠「路径压缩 + 按秩合并」把动态连通性判断与集合合并压到近乎 O(1) 的 α(n)，图论必备神器。典型操作复杂度：访问 O(α(n))、查找 O(α(n))、插入 O(α(n))、删除 —，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高级数据结构 | `O(α(n))` | `O(n)` | `O(α(n))` |

## 一句话听懂并查集（Union-Find）

朋友圈里不断有人互相加好友，随时问你：「小明和小红在不在同一个社交圈？」或者「现在一共有几个互不相通的圈子？」

用 DFS 每次全图搜一遍太慢了，并查集专治这种**动态连通性**问题！

每个圈子选一位「老大（根节点）」，每个人只记自己的上级 `parent[x]`：
- **查（Find）**：顺着上级一路往上找，看两人的终极老大是不是同一个人。
- **并（Union）**：让一个圈子的老大认另一个圈子的老大当大哥。

## 两个 3 行优化，把复杂度压到几乎 $O(1)$

1. **路径压缩**：找老大途中，顺手把沿路所有人的上级直接改成老大，下次一步直达！
2. **按秩合并（按大小合并）**：永远把小树挂到大树下面，避免树长成一条长链。

两者合体后，单次操作均摊复杂度是 $O(\alpha(n))$（反阿克曼函数，宇宙原子数级别下也 $\le 4$，实战直接视为 $O(1)$）！

## 多语言参考实现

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

## 配套 LeetCode 真题

- [#547 省份数量](https://leetcode.cn/problems/number-of-provinces/) (Medium)
- [#684 冗余连接](https://leetcode.cn/problems/redundant-connection/) (Medium)
- [#721 账户合并](https://leetcode.cn/problems/accounts-merge/) (Medium)

## 常见问题 (FAQ)

**Q: 并查集（DSU） 的时间和空间复杂度分别是多少？**

并查集（DSU） 的核心时间复杂度为 O(α(n))，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 并查集（DSU）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 并查集（DSU）？**

靠「路径压缩 + 按秩合并」把动态连通性判断与集合合并压到近乎 O(1) 的 α(n)，图论必备神器。在高级数据结构相关的刷题或工程研发中，当你遇到与 并查集（DSU）、Union-Find (Disjoint Set)、unionFind 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，并查集（DSU） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 并查集（DSU） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 并查集（DSU） 在真实后端或前端软件工程中有哪些应用？**

作为高级数据结构中的基础构建模块，并查集（DSU） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 并查集（DSU） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「高级数据结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

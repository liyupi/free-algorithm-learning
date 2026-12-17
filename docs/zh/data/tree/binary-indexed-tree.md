# 树状数组（Fenwick Tree） (Fenwick Tree (BIT))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

树状数组（Fenwick Tree）（Fenwick Tree (BIT)）是巧用 `lowbit = x & -x` 位运算在 15 行代码内实现 O(log n) 单点修改与前缀和查询，省内存又快。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 线段树的极简平替

「单点修改 + 区间求和」用线段树确实稳，可鱼皮写完发现代码动辄七八十行，内存还得开 4 倍数组。如果只需要做加法或异或这类能用前缀相减算出区间的统计，有没有 15 行代码、1 倍空间的轻量方案？

**树状数组（Fenwick Tree）就是专门为这种场景打造的极简神器，写起来顺手到让你怀疑人生。**

## 神奇的最低位二进制

它的全部魔法全压在一个位运算函数 `lowbit(x) = x & (-x)` 上，作用是揪出正整数二进制里「最右边那个 1 所代表的数值」。

比如 `6` 的二进制是 `110`，`lowbit(6) = 2`；`4` 的二进制是 `100`，`lowbit(4) = 4`；所有奇数的 `lowbit` 全是 `1`。

树状数组开一个下标从 `1` 开始的数组 `tree`，每个格子 `tree[i]` 存的是「以 `i` 结尾、往前数 `lowbit(i)` 个元素的总和」。于是 `tree[4]` 打包下标 1 到 4，`tree[6]` 打包下标 5 和 6，`tree[5]` 只管下标 5。

## 跟着手算加减跳跃

拿 1 起始的数组 `[3, 2, 5, 1, 4, 6]` 跑一遍，按规则 `tree[4] = 11`，`tree[6] = 10`，`tree[3] = 5`。

鱼皮要算前 6 个数的和 `prefixSum(6)`，顺着不断减去 `lowbit` 往前跳就行。先加 `tree[6] = 10`，`6 - 2 = 4` 跳到下标 `4` 加上 `tree[4] = 11`，再 `4 - 4 = 0` 停止，两步得出 `21`！查询区间 `[3, 6]` 直接算 `prefixSum(6) - prefixSum(2)`。

如果下标 `3` 增加了 `10`，反过来每次加上 `lowbit` 往上跳。给 `tree[3]` 加 `10`，跳到 `3 + 1 = 4` 给 `tree[4]` 加 `10`，再跳到 `4 + 4 = 8` 越界结束。查询和修改都只要 `O(log n)`，两个核心函数加起来连 10 行代码都不到！

## 适用场景和踩坑提示

算术编码动态频率表、实时流量累计报表，以及面试高频的「求逆序对」和「动态第 K 小」，用树状数组写又快又稳。

新手最容易踩死一个坑，就是习惯性从下标 `0` 开始传参。`lowbit(0)` 永远等于 `0`，循环会原地卡死，所以**内部下标必须严格从 `1` 开始**。

另外它靠「前缀相减」反推区间，只能处理加法、异或这类可逆运算；要查询动态区间最值，还得老老实实请线段树出马。

## 多语言参考实现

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

## 配套 LeetCode 真题

- [#307 区域和检索 - 数组可修改](https://leetcode.cn/problems/range-sum-query-mutable/) (Medium)
- [#315 计算右侧小于当前元素的个数](https://leetcode.cn/problems/count-of-smaller-numbers-after-self/) (Hard)

## 常见问题 (FAQ)

**Q: 树状数组（Fenwick Tree） 的时间和空间复杂度分别是多少？**

树状数组（Fenwick Tree） 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 树状数组（Fenwick Tree）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 树状数组（Fenwick Tree）？**

巧用 `lowbit = x & -x` 位运算在 15 行代码内实现 O(log n) 单点修改与前缀和查询，省内存又快。在树形结构相关的刷题或工程研发中，当你遇到与 树状数组（Fenwick Tree）、Fenwick Tree (BIT)、binary-indexed-tree 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，树状数组（Fenwick Tree） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 树状数组（Fenwick Tree） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 树状数组（Fenwick Tree） 在真实后端或前端软件工程中有哪些应用？**

作为树形结构中的基础构建模块，树状数组（Fenwick Tree） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 树状数组（Fenwick Tree） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「树形结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

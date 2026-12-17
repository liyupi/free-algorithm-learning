# 树状数组（Fenwick Tree） (Fenwick Tree (BIT))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

树状数组（Fenwick Tree）（Fenwick Tree (BIT)）是巧用 `lowbit = x & -x` 位运算在 15 行代码内实现 O(log n) 单点修改与前缀和查询，省内存又快。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**树状数组（Fenwick Tree）** 属于「树形结构」核心板块。用最通俗的大白话来理解，巧用 `lowbit = x & -x` 位运算在 15 行代码内实现 O(log n) 单点修改与前缀和查询，省内存又快。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **树状数组（Fenwick Tree）**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「树状数组（Fenwick Tree）、Fenwick Tree (BIT)、binary-indexed-tree、Fenwick」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **树状数组（Fenwick Tree）** 来打破性能瓶颈。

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

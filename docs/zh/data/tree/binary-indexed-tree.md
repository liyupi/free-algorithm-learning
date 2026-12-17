# 树状数组（Fenwick Tree） (Fenwick Tree (BIT))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

树状数组（Fenwick Tree）（Fenwick Tree (BIT)）是巧用 `lowbit = x & -x` 位运算在 15 行代码内实现 O(log n) 单点修改与前缀和查询，省内存又快。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**树状数组（Fenwick Tree）**属于「树形结构」核心板块。用最通俗的话来说：巧用 `lowbit = x & -x` 位运算在 15 行代码内实现 O(log n) 单点修改与前缀和查询，省内存又快。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **树状数组（Fenwick Tree）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「树状数组（Fenwick Tree）、Fenwick Tree (BIT)、binary-indexed-tree、Fenwick」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **树状数组（Fenwick Tree）** 能否把瓶颈降维打击。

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

树状数组（Fenwick Tree） 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 树状数组（Fenwick Tree）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 树状数组（Fenwick Tree）？**

巧用 `lowbit = x & -x` 位运算在 15 行代码内实现 O(log n) 单点修改与前缀和查询，省内存又快。 遇到 树状数组（Fenwick Tree）、Fenwick Tree (BIT)、binary-indexed-tree 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 树状数组（Fenwick Tree） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

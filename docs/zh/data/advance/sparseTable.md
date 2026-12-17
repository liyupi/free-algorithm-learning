# 稀疏表（ST 表 / RMQ） (Sparse Table (RMQ))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

稀疏表（ST 表 / RMQ）（Sparse Table (RMQ)）是O(n log n) 倍增预处理区间极值，实现静态数组任意区间最大/最小值的严格 O(1) 秒查。典型操作复杂度：访问 O(1)、查找 O(1)、插入 静态、删除 静态，空间复杂度 O(n log n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高级数据结构 | `O(1)` | `O(n log n)` | `O(1)` |

## 一句话建立直觉

**稀疏表（ST 表 / RMQ）**属于「高级数据结构」核心板块。用最通俗的话来说：O(n log n) 倍增预处理区间极值，实现静态数组任意区间最大/最小值的严格 O(1) 秒查。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **稀疏表（ST 表 / RMQ）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(1)` | 按位置或键读取元素 |
| 查找（Search） | `O(1)` | 定位目标元素是否存在 |
| 插入（Insert） | `静态` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `静态` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n log n)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「稀疏表（ST 表 / RMQ）、Sparse Table (RMQ)、sparseTable、RMQ」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **稀疏表（ST 表 / RMQ）** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 稀疏表（ST 表 / RMQ） 的时间和空间复杂度分别是多少？**

稀疏表（ST 表 / RMQ） 的核心时间复杂度为 O(1)，空间复杂度为 O(n log n)。

**Q: 零基础怎么最快掌握 稀疏表（ST 表 / RMQ）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 稀疏表（ST 表 / RMQ）？**

O(n log n) 倍增预处理区间极值，实现静态数组任意区间最大/最小值的严格 O(1) 秒查。 遇到 稀疏表（ST 表 / RMQ）、Sparse Table (RMQ)、sparseTable 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 稀疏表（ST 表 / RMQ） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 稀疏表（ST 表 / RMQ） (Sparse Table (RMQ))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

稀疏表（ST 表 / RMQ）（Sparse Table (RMQ)），O(n log n) 倍增预处理区间极值，实现静态数组任意区间最大/最小值的严格 O(1) 秒查。它的典型操作复杂度为访问 O(1)、查找 O(1)、插入 静态、删除 静态，空间复杂度为 O(n log n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高级数据结构 | `O(1)` | `O(n log n)` | `O(1)` |

## 静态最值秒杀利器

鱼皮给股票复盘工具做了个历史行情页，过去收盘价已经彻底定格不再修改。可用户疯狂拖动时间轴，一秒钟发出几十万次查询，全在问「第 `L` 天到第 `R` 天的最高收盘价是多少」。

用线段树每次查询还要 `O(log n)` 往下拆区间。既然数据根本不变，能不能提前算好一份小抄，之后每次区间最值查询直接 **`O(1)` 一步出答案**？

**稀疏表（Sparse Table，简称 ST 表）就是专为静态区间最值查询（RMQ）定制的 `O(1)` 利器。**

## 重叠不会搞坏最大值

想看懂 ST 表，先抓住最大值和最小值的「幂等性」。把区间 `[1, 5]` 拆成 `[1, 4]` 和 `[2, 5]` 两截，中间 `[2, 4]` 虽然被算了两遍，可 **`max(max([1, 4]), max([2, 5]))` 结果照样分毫不差！**

利用这个特性，ST 表按「倍增」思路，只给每个起点 `i` 提前算好长度为 `1、2、4、8...`（即 `2^k`）的区间最大值，存进 `st[i][k]`。预处理耗时 `O(n log n)`，换来后续每次查询严格 `O(1)`！

## 亲手演练建表查询

拿 6 个数字 `[4, 2, 9, 1, 7, 5]`（下标 0 到 5）亲手建一张小抄。

1. `k = 0`（长度 `1`），就是原数组本身。
2. `k = 1`（长度 `2`），合并相邻两项取大值，`st[0][1] = 4`、`st[1][1] = 9`、`st[2][1] = 9`、`st[3][1] = 7`、`st[4][1] = 7`。
3. `k = 2`（长度 `4`），拼接两段长度 2，算出 `st[0][2] = 9`、`st[1][2] = 9`、`st[2][2] = 9`。

现在查询区间 `[1, 5]`（长度 `5`）的最大值。找到不超过 `5` 的最大 2 次幂 `4`（`k = 2`），从左端取 `[1, 4]`（`st[1][2] = 9`），从右端倒推取 `[2, 5]`（`st[2][2] = 9`）。

两段完美盖住整个区间，取 `max(9, 9) = 9`，零循环 `O(1)` 秒出答案！

## 适用场景与踩坑红线

离线峰值检索、后缀数组求最长公共前缀（LCP），以及树上最近公共祖先（欧拉序转 RMQ 实现 `O(1)` 秒级查询 LCA），全靠稀疏表发力。

用它有两条红线不能碰。第一，**绝对别拿稀疏表做区间求和**，重叠区间会把中间元素多加一遍，只有 `max`、`min`、`gcd`、按位与和按位或这类重叠不干扰的运算才行。

第二，它只伺候静态数据，原数组只要修改一个数字，整张表就得 `O(n log n)` 重建，动态修改请乖乖换回线段树。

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

稀疏表（ST 表 / RMQ） 的核心时间复杂度为 O(1)，空间复杂度为 O(n log n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 稀疏表（ST 表 / RMQ）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 稀疏表（ST 表 / RMQ）？**

O(n log n) 倍增预处理区间极值，实现静态数组任意区间最大/最小值的严格 O(1) 秒查。在高级数据结构相关的刷题或工程研发中，当你遇到与 稀疏表（ST 表 / RMQ）、Sparse Table (RMQ)、sparseTable 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，稀疏表（ST 表 / RMQ） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 稀疏表（ST 表 / RMQ） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 稀疏表（ST 表 / RMQ） 在真实后端或前端软件工程中有哪些应用？**

作为高级数据结构中的基础构建模块，稀疏表（ST 表 / RMQ） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 稀疏表（ST 表 / RMQ） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「高级数据结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

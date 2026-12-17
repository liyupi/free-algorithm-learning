# 最小生成树贪心策略 (Minimum Spanning Tree (Greedy))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最小生成树贪心策略（Minimum Spanning Tree (Greedy)）是彻底讲透安全边切分定理（Cut Property），串联对比 Prim 与 Kruskal 两种贪心实现。时间复杂度为 O(E log E)，空间复杂度为 O(V + E)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(E log E)` | `O(V + E)` | `O(E log E)` |

## 一句话建立直觉

**最小生成树贪心策略**属于「贪心算法」核心板块。用最通俗的话来说：彻底讲透安全边切分定理（Cut Property），串联对比 Prim 与 Kruskal 两种贪心实现。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **最小生成树贪心策略** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(E log E)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V + E)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「最小生成树贪心策略、Minimum Spanning Tree (Greedy)、minimumSpanningTree、MST」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **最小生成树贪心策略** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def kruskal_mst(n: int, edges: list[tuple[int, int, int]]) -> int:
    edges.sort(key=lambda e: e[2])
    p = list(range(n))
    def find(x: int) -> int:
        while p[x] != x: p[x] = p[p[x]]; x = p[x]
        return x
    total = used = 0
    for u, v, w in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            p[ru] = rv; total += w; used += 1
            if used == n - 1: break
    return total if used == n - 1 else -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// Kruskal 最小生成树（按边权排序 + 并查集判环）O(E log E)
function kruskalMST(n, edges) {
  edges.sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  let totalWeight = 0, used = 0;
  for (const [u, v, w] of edges) {
    const ru = find(u), rv = find(v);
    if (ru !== rv) {
      parent[ru] = rv;
      totalWeight += w;
      if (++used === n - 1) break;
    }
  }
  return used === n - 1 ? totalWeight : -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Minimum Spanning Tree (Greedy)
// Kruskal 最小生成树（按边权排序 + 并查集判环）O(E log E)
function kruskalMST(n, edges) {
  edges.sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  let totalWeight = 0, used = 0;
  for (const [u, v, w] of edges) {
    const ru = find(u), rv = find(v);
    if (ru !== rv) {
      parent[ru] = rv;
      totalWeight += w;
      if (++used === n - 1) break;
    }
  }
  return used === n - 1 ? totalWeight : -1;
}
```

</details>

## 配套 LeetCode 真题

- [#1584 连接所有点的最小费用](https://leetcode.cn/problems/min-cost-to-connect-all-points/) (Medium)

## 常见问题 (FAQ)

**Q: 最小生成树贪心策略 的时间和空间复杂度分别是多少？**

最小生成树贪心策略 的核心时间复杂度为 O(E log E)，空间复杂度为 O(V + E)。

**Q: 零基础怎么最快掌握 最小生成树贪心策略？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 最小生成树贪心策略？**

彻底讲透安全边切分定理（Cut Property），串联对比 Prim 与 Kruskal 两种贪心实现。 遇到 最小生成树贪心策略、Minimum Spanning Tree (Greedy)、minimumSpanningTree 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 最小生成树贪心策略 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

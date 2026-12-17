# 二分图判定与匹配 (Bipartite Graph & Matching)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二分图判定与匹配（Bipartite Graph & Matching）是用红蓝双色染色 10 行判断图能否分成互不冲突的两组，并延伸到匈牙利算法最大匹配。时间复杂度为 O(V + E)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

## 一句话建立直觉

**二分图判定与匹配**属于「图论算法」核心板块。用最通俗的话来说：用红蓝双色染色 10 行判断图能否分成互不冲突的两组，并延伸到匈牙利算法最大匹配。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **二分图判定与匹配** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(V + E)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「二分图判定与匹配、Bipartite Graph & Matching、bipartiteGraph、二分图」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **二分图判定与匹配** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def is_bipartite(graph: list[list[int]]) -> bool:
    color = [0] * len(graph)
    for i in range(len(graph)):
        if color[i]: continue
        color[i], q = 1, deque([i])
        while q:
            u = q.popleft()
            for v in graph[u]:
                if not color[v]: color[v] = -color[u]; q.append(v)
                elif color[v] == color[u]: return False
    return True
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 785: 判断二分图 — BFS 红蓝双色染色
function isBipartite(graph) {
  const color = new Array(graph.length).fill(0); // 0未染, 1红, -1蓝
  for (let i = 0; i < graph.length; i++) {
    if (color[i] !== 0) continue;
    color[i] = 1;
    const q = [i];
    for (let h = 0; h < q.length; h++) {
      const u = q[h];
      for (const v of graph[u]) {
        if (color[v] === 0) { color[v] = -color[u]; q.push(v); }
        else if (color[v] === color[u]) return false;
      }
    }
  }
  return true;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Bipartite Graph & Matching
// LC 785: 判断二分图 — BFS 红蓝双色染色
function isBipartite(graph) {
  const color = new Array(graph.length).fill(0); // 0未染, 1红, -1蓝
  for (let i = 0; i < graph.length; i++) {
    if (color[i] !== 0) continue;
    color[i] = 1;
    const q = [i];
    for (let h = 0; h < q.length; h++) {
      const u = q[h];
      for (const v of graph[u]) {
        if (color[v] === 0) { color[v] = -color[u]; q.push(v); }
        else if (color[v] === color[u]) return false;
      }
    }
  }
  return true;
}
```

</details>

## 配套 LeetCode 真题

- [#785 判断二分图](https://leetcode.cn/problems/is-graph-bipartite/) (Medium)
- [#886 可能的二分法](https://leetcode.cn/problems/possible-bipartition/) (Medium)

## 常见问题 (FAQ)

**Q: 二分图判定与匹配 的时间和空间复杂度分别是多少？**

二分图判定与匹配 的核心时间复杂度为 O(V + E)，空间复杂度为 O(V)。

**Q: 零基础怎么最快掌握 二分图判定与匹配？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 二分图判定与匹配？**

用红蓝双色染色 10 行判断图能否分成互不冲突的两组，并延伸到匈牙利算法最大匹配。 遇到 二分图判定与匹配、Bipartite Graph & Matching、bipartiteGraph 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 二分图判定与匹配 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

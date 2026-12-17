# Tarjan 割点、桥与强连通 (Tarjan's Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Tarjan 割点、桥与强连通（Tarjan's Algorithm）是一次 DFS 维护时间戳 dfn 与追溯值 low，O(V+E) 定位网络关键连接（桥）、割点与强连通分量。时间复杂度为 O(V + E)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

## 一句话建立直觉

**Tarjan 割点、桥与强连通**属于「图论算法」核心板块。用最通俗的话来说：一次 DFS 维护时间戳 dfn 与追溯值 low，O(V+E) 定位网络关键连接（桥）、割点与强连通分量。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **Tarjan 割点、桥与强连通** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(V + E)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「Tarjan 割点、桥与强连通、Tarjan's Algorithm、tarjan、关键连接」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **Tarjan 割点、桥与强连通** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def critical_connections(n: int, connections: list[list[int]]) -> list[list[int]]:
    adj = [[] for _ in range(n)]
    for u, v in connections:
        adj[u].append(v); adj[v].append(u)
    disc, low, bridges, timer = [0] * n, [0] * n, [], [0]
    def dfs(u: int, parent: int):
        timer[0] += 1
        disc[u] = low[u] = timer[0]
        for v in adj[u]:
            if v == parent: continue
            if not disc[v]:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]: bridges.append([u, v])
            else:
                low[u] = min(low[u], disc[v])
    dfs(0, -1)
    return bridges
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 1192: 查找集群内的关键连接（Tarjan 求桥）
function criticalConnections(n, connections) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of connections) { adj[u].push(v); adj[v].push(u); }
  const disc = new Array(n).fill(0), low = new Array(n).fill(0);
  let timer = 0;
  const bridges = [];
  function dfs(u, parent) {
    disc[u] = low[u] = ++timer;
    for (const v of adj[u]) {
      if (v === parent) continue;
      if (!disc[v]) {
        dfs(v, u);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > disc[u]) bridges.push([u, v]);
      } else {
        low[u] = Math.min(low[u], disc[v]);
      }
    }
  }
  dfs(0, -1);
  return bridges;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Tarjan's Algorithm
// LC 1192: 查找集群内的关键连接（Tarjan 求桥）
function criticalConnections(n, connections) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of connections) { adj[u].push(v); adj[v].push(u); }
  const disc = new Array(n).fill(0), low = new Array(n).fill(0);
  let timer = 0;
  const bridges = [];
  function dfs(u, parent) {
    disc[u] = low[u] = ++timer;
    for (const v of adj[u]) {
      if (v === parent) continue;
      if (!disc[v]) {
        dfs(v, u);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > disc[u]) bridges.push([u, v]);
      } else {
        low[u] = Math.min(low[u], disc[v]);
      }
    }
  }
  dfs(0, -1);
  return bridges;
}
```

</details>

## 配套 LeetCode 真题

- [#1192 查找集群内的关键连接](https://leetcode.cn/problems/critical-connections-in-a-network/) (Hard)

## 常见问题 (FAQ)

**Q: Tarjan 割点、桥与强连通 的时间和空间复杂度分别是多少？**

Tarjan 割点、桥与强连通 的核心时间复杂度为 O(V + E)，空间复杂度为 O(V)。

**Q: 零基础怎么最快掌握 Tarjan 割点、桥与强连通？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 Tarjan 割点、桥与强连通？**

一次 DFS 维护时间戳 dfn 与追溯值 low，O(V+E) 定位网络关键连接（桥）、割点与强连通分量。 遇到 Tarjan 割点、桥与强连通、Tarjan's Algorithm、tarjan 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: Tarjan 割点、桥与强连通 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

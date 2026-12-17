# 状态压缩 DP (Bitmask DP)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

状态压缩 DP（Bitmask DP）是当集合规模 n ≤ 20 时，用一个整数二进制位表示已访问集合，解决旅行商（TSP）与任务分配。时间复杂度为 O(n² · 2ⁿ)，空间复杂度为 O(n · 2ⁿ)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n² · 2ⁿ)` | `O(n · 2ⁿ)` | `O(n² · 2ⁿ)` |

## 一句话建立直觉

**状态压缩 DP**属于「动态规划」核心板块。用最通俗的话来说：当集合规模 n ≤ 20 时，用一个整数二进制位表示已访问集合，解决旅行商（TSP）与任务分配。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **状态压缩 DP** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n² · 2ⁿ)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n · 2ⁿ)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「状态压缩 DP、Bitmask DP、bitmaskDp、状压DP」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **状态压缩 DP** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def tsp(dist: list[list[int]]) -> int:
    n = len(dist)
    dp = [[float("inf")] * n for _ in range(1 << n)]
    dp[1][0] = 0
    for mask in range(1, 1 << n):
        for u in range(n):
            if not (mask & (1 << u)) or dp[mask][u] == float("inf"):
                continue
            for v in range(n):
                if not (mask & (1 << v)):
                    nxt = mask | (1 << v)
                    dp[nxt][v] = min(dp[nxt][v], dp[mask][u] + dist[u][v])
    return min(dp[(1 << n) - 1][u] + dist[u][0] for u in range(1, n))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 旅行商问题 (TSP) 状态压缩 DP
function tsp(dist) {
  const n = dist.length, FULL = (1 << n) - 1;
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(Infinity));
  dp[1][0] = 0;
  for (let mask = 1; mask <= FULL; mask++) {
    for (let u = 0; u < n; u++) {
      if (!(mask & (1 << u)) || dp[mask][u] === Infinity) continue;
      for (let v = 0; v < n; v++) {
        if (mask & (1 << v)) continue;
        const next = mask | (1 << v);
        dp[next][v] = Math.min(dp[next][v], dp[mask][u] + dist[u][v]);
      }
    }
  }
  let ans = Infinity;
  for (let u = 1; u < n; u++) ans = Math.min(ans, dp[FULL][u] + dist[u][0]);
  return ans;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Bitmask DP
// 旅行商问题 (TSP) 状态压缩 DP
function tsp(dist) {
  const n = dist.length, FULL = (1 << n) - 1;
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(Infinity));
  dp[1][0] = 0;
  for (let mask = 1; mask <= FULL; mask++) {
    for (let u = 0; u < n; u++) {
      if (!(mask & (1 << u)) || dp[mask][u] === Infinity) continue;
      for (let v = 0; v < n; v++) {
        if (mask & (1 << v)) continue;
        const next = mask | (1 << v);
        dp[next][v] = Math.min(dp[next][v], dp[mask][u] + dist[u][v]);
      }
    }
  }
  let ans = Infinity;
  for (let u = 1; u < n; u++) ans = Math.min(ans, dp[FULL][u] + dist[u][0]);
  return ans;
}
```

</details>

## 配套 LeetCode 真题

- [#847 访问所有节点的最短路径](https://leetcode.cn/problems/shortest-path-visiting-all-nodes/) (Hard)

## 常见问题 (FAQ)

**Q: 状态压缩 DP 的时间和空间复杂度分别是多少？**

状态压缩 DP 的核心时间复杂度为 O(n² · 2ⁿ)，空间复杂度为 O(n · 2ⁿ)。

**Q: 零基础怎么最快掌握 状态压缩 DP？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 状态压缩 DP？**

当集合规模 n ≤ 20 时，用一个整数二进制位表示已访问集合，解决旅行商（TSP）与任务分配。 遇到 状态压缩 DP、Bitmask DP、bitmaskDp 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 状态压缩 DP 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

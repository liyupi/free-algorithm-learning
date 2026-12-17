# 区间 DP (Interval DP)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

区间 DP（Interval DP）是按区间长度从小到大枚举分割点，解决石子合并、戳气球与最长回文子序列问题。时间复杂度为 O(n³)，空间复杂度为 O(n²)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n³)` | `O(n²)` | `O(n³)` |

## 一句话建立直觉

**区间 DP**属于「动态规划」核心板块。用最通俗的话来说：按区间长度从小到大枚举分割点，解决石子合并、戳气球与最长回文子序列问题。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **区间 DP** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n³)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n²)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「区间 DP、Interval DP、intervalDp、戳气球」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **区间 DP** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def longest_palindrome_subseq(s: str) -> int:
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        for j in range(i + 1, n):
            dp[i][j] = dp[i + 1][j - 1] + 2 if s[i] == s[j] else max(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 516: 最长回文子序列 — 经典区间 DP
function longestPalindromeSubseq(s) {
  const n = s.length;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    dp[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      if (s[i] === s[j]) dp[i][j] = dp[i + 1][j - 1] + 2;
      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
    }
  }
  return dp[0][n - 1];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Interval DP
// LC 516: 最长回文子序列 — 经典区间 DP
function longestPalindromeSubseq(s) {
  const n = s.length;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    dp[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      if (s[i] === s[j]) dp[i][j] = dp[i + 1][j - 1] + 2;
      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
    }
  }
  return dp[0][n - 1];
}
```

</details>

## 配套 LeetCode 真题

- [#516 最长回文子序列](https://leetcode.cn/problems/longest-palindromic-subsequence/) (Medium)
- [#312 戳气球](https://leetcode.cn/problems/burst-balloons/) (Hard)

## 常见问题 (FAQ)

**Q: 区间 DP 的时间和空间复杂度分别是多少？**

区间 DP 的核心时间复杂度为 O(n³)，空间复杂度为 O(n²)。

**Q: 零基础怎么最快掌握 区间 DP？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 区间 DP？**

按区间长度从小到大枚举分割点，解决石子合并、戳气球与最长回文子序列问题。 遇到 区间 DP、Interval DP、intervalDp 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 区间 DP 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 差分数组 (Difference Array)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

差分数组（Difference Array）是前缀和的逆运算：把频繁的「给区间 [L, R] 统一加减 v」从 O(n) 优化为 O(1) 端点打标。时间复杂度为 O(1) / O(n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## 一句话建立直觉

**差分数组**属于「高频面试模式」核心板块。用最通俗的话来说：前缀和的逆运算：把频繁的「给区间 [L, R] 统一加减 v」从 O(n) 优化为 O(1) 端点打标。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **差分数组** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(1) / O(n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「差分数组、Difference Array、differenceArray、区间增减」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **差分数组** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def corp_flight_bookings(bookings: list[list[int]], n: int) -> list[int]:
    diff = [0] * (n + 1)
    for first, last, seats in bookings:
        diff[first - 1] += seats
        diff[last] -= seats
    ans, cur = [], 0
    for i in range(n):
        cur += diff[i]
        ans.append(cur)
    return ans
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 1109: 航班预订统计 — 差分数组 O(1) 区间修改
function corpFlightBookings(bookings, n) {
  const diff = new Array(n + 1).fill(0);
  for (const [first, last, seats] of bookings) {
    diff[first - 1] += seats;
    diff[last] -= seats;
  }
  const ans = new Array(n);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    cur += diff[i];
    ans[i] = cur;
  }
  return ans;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Difference Array
// LC 1109: 航班预订统计 — 差分数组 O(1) 区间修改
function corpFlightBookings(bookings, n) {
  const diff = new Array(n + 1).fill(0);
  for (const [first, last, seats] of bookings) {
    diff[first - 1] += seats;
    diff[last] -= seats;
  }
  const ans = new Array(n);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    cur += diff[i];
    ans[i] = cur;
  }
  return ans;
}
```

</details>

## 配套 LeetCode 真题

- [#1109 航班预订统计](https://leetcode.cn/problems/corporate-flight-bookings/) (Medium)
- [#1094 拼车](https://leetcode.cn/problems/car-pooling/) (Medium)

## 常见问题 (FAQ)

**Q: 差分数组 的时间和空间复杂度分别是多少？**

差分数组 的核心时间复杂度为 O(1) / O(n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 差分数组？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 差分数组？**

前缀和的逆运算：把频繁的「给区间 [L, R] 统一加减 v」从 O(n) 优化为 O(1) 端点打标。 遇到 差分数组、Difference Array、differenceArray 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 差分数组 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

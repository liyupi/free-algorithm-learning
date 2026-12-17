# 快速选择（Top-K） (Quickselect (Top-K))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

快速选择（Top-K）（Quickselect (Top-K)）是借快排分区思想每次只进目标那一侧，平均 O(n) 线性时间找出数组第 K 大元素。时间复杂度为 O(n)，空间复杂度为 O(1)，属于不稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n)` | `O(1)` | `O(n²)` |

## 一句话建立直觉

**快速选择（Top-K）**属于「排序算法」核心板块。用最通俗的话来说：借快排分区思想每次只进目标那一侧，平均 O(n) 线性时间找出数组第 K 大元素。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **快速选择（Top-K）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n)` | 最好 O(n)，最坏 O(n²) |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |
| 稳定性 | 不稳定 | 相等元素在排序后是否保持原有相对顺序 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「快速选择（Top-K）、Quickselect (Top-K)、quickSelect、第K大元素」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **快速选择（Top-K）** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
import random

def find_kth_largest(nums: list[int], k: int) -> int:
    target = len(nums) - k
    l, r = 0, len(nums) - 1
    while l <= r:
        ri = random.randint(l, r)
        nums[ri], nums[r] = nums[r], nums[ri]
        pivot, i = nums[r], l
        for j in range(l, r):
            if nums[j] <= pivot:
                nums[i], nums[j] = nums[j], nums[i]
                i += 1
        nums[i], nums[r] = nums[r], nums[i]
        if i == target: return nums[i]
        if i < target: l = i + 1
        else: r = i - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 215: 数组中的第 K 个最大元素 — 平均 O(n) 快速选择
function findKthLargest(nums, k) {
  const target = nums.length - k;
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const rand = l + Math.floor(Math.random() * (r - l + 1));
    [nums[rand], nums[r]] = [nums[r], nums[rand]];
    const pivot = nums[r];
    let i = l;
    for (let j = l; j < r; j++) {
      if (nums[j] <= pivot) { [nums[i], nums[j]] = [nums[j], nums[i]]; i++; }
    }
    [nums[i], nums[r]] = [nums[r], nums[i]];
    if (i === target) return nums[i];
    if (i < target) l = i + 1;
    else r = i - 1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Quickselect (Top-K)
// LC 215: 数组中的第 K 个最大元素 — 平均 O(n) 快速选择
function findKthLargest(nums, k) {
  const target = nums.length - k;
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const rand = l + Math.floor(Math.random() * (r - l + 1));
    [nums[rand], nums[r]] = [nums[r], nums[rand]];
    const pivot = nums[r];
    let i = l;
    for (let j = l; j < r; j++) {
      if (nums[j] <= pivot) { [nums[i], nums[j]] = [nums[j], nums[i]]; i++; }
    }
    [nums[i], nums[r]] = [nums[r], nums[i]];
    if (i === target) return nums[i];
    if (i < target) l = i + 1;
    else r = i - 1;
  }
  return -1;
}
```

</details>

## 配套 LeetCode 真题

- [#215 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)
- [#973 最接近原点的 K 个点](https://leetcode.cn/problems/k-closest-points-to-origin/) (Medium)

## 常见问题 (FAQ)

**Q: 快速选择（Top-K） 的时间和空间复杂度分别是多少？**

快速选择（Top-K） 的核心时间复杂度为 O(n)，空间复杂度为 O(1)。在最坏输入下时间可能达到 O(n²)。

**Q: 零基础怎么最快掌握 快速选择（Top-K）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 快速选择（Top-K）？**

借快排分区思想每次只进目标那一侧，平均 O(n) 线性时间找出数组第 K 大元素。 遇到 快速选择（Top-K）、Quickselect (Top-K)、quickSelect 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 快速选择（Top-K） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

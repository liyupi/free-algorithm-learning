# 单调队列 (Monotonic Queue)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

单调队列（Monotonic Queue）是基于双端队列维护窗口极值，O(n) 解决滑动窗口最大值与单调队列优化 DP。时间复杂度为 O(n)，空间复杂度为 O(k)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(k)` | `O(n)` |

## 一句话建立直觉

**单调队列**属于「高频面试模式」核心板块。用最通俗的话来说：基于双端队列维护窗口极值，O(n) 解决滑动窗口最大值与单调队列优化 DP。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **单调队列** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(k)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「单调队列、Monotonic Queue、monotonicQueue、滑动窗口最大值」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **单调队列** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def max_sliding_window(nums: list[int], k: int) -> list[int]:
    dq, res = deque(), []
    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            res.append(nums[dq[0]])
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 239: 滑动窗口最大值 — 单调递减双端队列 O(n)
function maxSlidingWindow(nums, k) {
  const dq = []; // 存下标，对应值从队头到队尾单调递减
  let head = 0;
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (dq[head] <= i - k) head++; // 队头滑出窗口
    if (i >= k - 1) res.push(nums[dq[head]]);
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Monotonic Queue
// LC 239: 滑动窗口最大值 — 单调递减双端队列 O(n)
function maxSlidingWindow(nums, k) {
  const dq = []; // 存下标，对应值从队头到队尾单调递减
  let head = 0;
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (dq[head] <= i - k) head++; // 队头滑出窗口
    if (i >= k - 1) res.push(nums[dq[head]]);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class MonotonicQueue {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> dq = new ArrayDeque<>();
        int[] res = new int[nums.length - k + 1];
        for (int i = 0; i < nums.length; i++) {
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (dq.peekFirst() <= i - k) dq.pollFirst();
            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MaxSlidingWindow(nums []int, k int) []int {
	dq := make([]int, 0, len(nums))
	res := make([]int, 0, len(nums)-k+1)
	for i, x := range nums {
		for len(dq) > 0 && nums[dq[len(dq)-1]] <= x { dq = dq[:len(dq)-1] }
		dq = append(dq, i)
		if dq[0] <= i-k { dq = dq[1:] }
		if i >= k-1 { res = append(res, nums[dq[0]]) }
	}
	return res
}
```

</details>

## 配套 LeetCode 真题

- [#239 滑动窗口最大值](https://leetcode.cn/problems/sliding-window-maximum/) (Hard)
- [#862 和至少为 K 的最短子数组](https://leetcode.cn/problems/shortest-subarray-with-sum-at-least-k/) (Hard)

## 常见问题 (FAQ)

**Q: 单调队列 的时间和空间复杂度分别是多少？**

单调队列 的核心时间复杂度为 O(n)，空间复杂度为 O(k)。

**Q: 零基础怎么最快掌握 单调队列？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 单调队列？**

基于双端队列维护窗口极值，O(n) 解决滑动窗口最大值与单调队列优化 DP。 遇到 单调队列、Monotonic Queue、monotonicQueue 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 单调队列 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

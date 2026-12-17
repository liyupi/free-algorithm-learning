# 单调队列 (Monotonic Queue)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

单调队列（Monotonic Queue），基于双端队列维护窗口极值，O(n) 解决滑动窗口最大值与单调队列优化 DP。它的典型时间复杂度为 O(n)，空间复杂度为 O(k)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(k)` | `O(n)` |

## 从监控大屏说起

假设鱼皮正在盯「编程导航」服务器的实时监控面板，最近 6 分钟的在线人数依次是 `[3, 1, 5, 2, 4, 2]`（单位是千人）。

运维需求很简单，每过 1 分钟，大屏都要立刻算出「最近 3 分钟里的最高在线人数」，也就是在数组上套一个长度固定为 3 的滑动窗口，不停问当前窗口里的最大值是多少。

## 暴力做法为什么会卡住

最直觉的做法就是每当窗口往右挪动 1 格，就从头到尾遍历窗口里的 3 个数字找出老大。

窗口只有 3 格时当然无所谓，可如果监控要看「最近 10000 分钟里的峰值」，数据总共有 10 万条，每次挪动都要重复比较 1 万次，总耗时直接飙升到 $O(nk)$，页面很快就会卡死。

问题出在哪呢？每当窗口右滑 1 步，其实只少了最左边 1 个旧数、多了最右边 1 个新数，中间那一大堆元素刚才已经比过一遍了，重头再比实在太冤枉。

## 单调队列到底聪明在哪

单调队列的核心规矩其实特别现实，听一遍就能记住。

**如果一个老元素既比新来的元素小，又比新来的元素更早滑出窗口，那它这辈子都不可能成为窗口最大值，直接踢掉就行。**

为了同时支持「从队尾踢掉弱者」和「从队头踢掉过期成员」，我们用双端队列（Deque）来存候选项，并且始终保持队列里的数值从队头到队尾严格递减。

这样一来，只要窗口一滑动，队头站着的那个人，永远就是当前窗口的最大值！

## 一步步手算演示

我们拿刚才的 `[3, 1, 5, 2, 4, 2]` 和窗口大小 `k = 3` 亲手推一遍。注意队列里存的是**下标**，括号里标出对应数值方便你看清大小。

| 当前下标与新值 | 队头是否过期 | 队尾淘汰动作 | 队列状态（下标与值） | 当前窗口最大值 |
| --- | --- | --- | --- | --- |
| `0`（值 `3`） | 未满窗口 | 队列为空直接入队 | `[0(3)]` | 窗口未满 |
| `1`（值 `1`） | 未满窗口 | `3 > 1` 保留，入队 | `[0(3), 1(1)]` | 窗口未满 |
| `2`（值 `5`） | 未满窗口 | `1` 和 `3` 都小于 `5` 全踢掉，入队 | `[2(5)]` | `5` |
| `3`（值 `2`） | `2 >= 1` 未过期 | `5 > 2` 保留，入队 | `[2(5), 3(2)]` | `5` |
| `4`（值 `4`） | `2 >= 2` 未过期 | `2 < 4` 踢掉，入队 | `[2(5), 4(4)]` | `5` |
| `5`（值 `2`） | `2 < 3` 已过期踢出队头 | `4 > 2` 保留，入队 | `[4(4), 5(2)]` | `4` |

你看第 3 步，`5` 一进来，前面比它小的 `3` 和 `1` 瞬间被清空。等到第 6 步下标 `2` 滑出窗口时，队头顺位递补的正好是之前留下的 `4`，连一次回头遍历都没有！

整趟流程里，每个元素最多只会入队 1 次、出队 1 次，所以总时间复杂度直接压到 $O(n)$，空间复杂度最多只占 $O(k)$。

## 什么时候该用它

只要你碰到「固定长度滑动窗口求最大值或最小值」「连续区间极值差限制」这类题目，或者动态规划转移时需要在一个滑动区间里反复取最值，都可以第一时间考虑单调队列。

## 写代码容易踩的坑

新手最容易犯的第一个错，是直接往队列里存数值。一旦只存数值，等到队头滑出窗口时你根本没法判断它过期了没有，所以队列里务必存下标。

第二个高频坑点，是淘汰队尾弱者时把 `while` 循环手滑写成了 `if`，那样一次只能踢掉 1 个数，队列的单调性立马就坏了。

最后别忘了核对窗口形成时机，只有遍历到 `i >= k - 1` 时，第一个完整窗口才算凑齐，这时候才能开始收集答案。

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

单调队列 的核心时间复杂度为 O(n)，空间复杂度为 O(k)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 单调队列？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 单调队列？**

基于双端队列维护窗口极值，O(n) 解决滑动窗口最大值与单调队列优化 DP。在高频面试模式相关的刷题或工程研发中，当你遇到与 单调队列、Monotonic Queue、monotonicQueue 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，单调队列 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 单调队列 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 单调队列 在真实后端或前端软件工程中有哪些应用？**

作为高频面试模式中的基础构建模块，单调队列 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 单调队列 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「高频面试模式」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

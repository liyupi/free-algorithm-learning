# 状态压缩 DP (Bitmask DP)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

状态压缩 DP（Bitmask DP），当集合规模 n ≤ 20 时，用一个整数二进制位表示已访问集合，解决旅行商（TSP）与任务分配。它的典型时间复杂度为 O(n² · 2ⁿ)，空间复杂度为 O(n · 2ⁿ)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n² · 2ⁿ)` | `O(n · 2ⁿ)` | `O(n² · 2ⁿ)` |

## 跑四个地方怎么最近

鱼皮周末要办 3 件杂事，准备从 0 号「家」出发，把 1 号「超市」、2 号「快递站」、3 号「理发店」全部跑完，怎么排顺序总路程最短？

假设这 4 个地点之间的直达路程分别是 `0-1 = 2`、`0-2 = 3`、`1-2 = 2`、`1-3 = 1`，另外 `0-3` 和 `2-3` 绕远路都要 `10`。

如果鱼皮偷懒用贪心，每次挑眼前最近的没去过的地方，就会走出 `0 -> 1 (2) -> 3 (1) -> 2 (10)`，总路程高达 **13**。其实先去快递站走 `0 -> 2 (3) -> 1 (2) -> 3 (1)`，总路程只要 **6**！

## 把集合塞进一个整数

如果把所有路线全排列暴力算一遍，有 $n$ 个地点就有 $n!$ 种排法。当 $n = 18$ 时，$18!$ 已经超过 6000 万亿，早就跑不动了。

想用动态规划记住「已经去过哪些地方，以及我现在停在哪」，难题在于「去过的地点集合」不好直接当数组下标。

状态压缩 DP 想出了一个特别巧妙的办法，**用二进制的每一位当开关**！

4 个地点刚好对应 4 个二进制位，`0` 代表没去过，`1` 代表去过了。比如只去过 0 号和 2 号，二进制就是 `0101`（十进制的 5）；4 个地方全去过就是 `1111`（十进制的 15）。整张集合信息一下子压缩成了一个普通整数 `mask`，直接就能当 DP 数组下标。

日常写代码只要记熟 3 个位运算小动作就行。判断第 `i` 个地方去没去过用 `(mask >> i) & 1`；把第 `i` 个地方标记为去过用 `mask | (1 << i)`；把那一位清零用 `mask ^ (1 << i)`。

## 手算四点最短路线

我们定义 `dp[mask][u]` 表示「已经逛完集合 `mask`，目前停在地点 `u` 的最短路程」。起点从家出发，所以 `dp[0001][0] = 0`，其余全设为无穷大。

按去过地点的数量一步步往后推。

1. 去过 2 个地点时，从家直奔各处，得到 `dp[0011][1] = 2`、`dp[0101][2] = 3`、`dp[1001][3] = 10`。
2. 去过 3 个地点时，挑关键状态来看。集合 `0111`（家、超市、快递站），如果停在 1 号，是从 `0101`（停在 2 号）走 `2 -> 1` 过来的，得到 `dp[0111][1] = 3 + 2 = 5`；如果停在 2 号，是从 `0011`（停在 1 号）走 `1 -> 2` 过来的，得到 `dp[0111][2] = 2 + 2 = 4`。同理 `dp[1011][3] = 2 + 1 = 3`。
3. 4 个地点全去过（`mask = 1111`）时，算停在 3 号的最短距离，比较 `dp[0111][1] + dist(1, 3) = 5 + 1 = 6` 和 `dp[0111][2] + dist(2, 3) = 4 + 10 = 14`，拿到 **6**！再算停在 2 号至少要 13，停在 1 号至少要 14。

全局最小值就是 6，精准命中路线 `0 -> 2 -> 1 -> 3`。算法把原本 $O(n!)$ 的全排列压缩到了 $O(n^2 \cdot 2^n)$，当 $n = 18$ 时计算量从天文数字骤降到几千万次，瞬间出结果。

## 什么时候该想到它

看到题目数据范围里写着 **$n \le 20$**，同时又需要记录每个元素「选没选过」「去没去过」（像旅行商问题 TSP、任务分配、棋盘逐行铺砖），基本就是在明示你用状态压缩 DP 了。

## 几个容易踩的坑

第一条红线就是看清数据规模。如果 $n$ 达到 30，$2^{30}$ 超过 10 亿，内存直接炸掉，这时说明题目根本不是状压 DP，别硬套。

第二个高频 Bug 是位运算优先级。在 C++、Java、JavaScript 里，加减号 `+` 和比较符 `==` 的优先级都比位运算 `&`、`|`、`<<` 高，写判断时务必把括号套满，写成 `(mask & (1 << i)) === 0`，少一对括号就会静默算出离谱结果。

第三个小技巧是循环顺序。直接把 `mask` 从 `0` 遍历到 `(1 << n) - 1`，因为往集合里加新元素一定会让整数 `mask` 变大，天然满足小状态先算完、大状态后更新的依赖顺序。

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

状态压缩 DP 的核心时间复杂度为 O(n² · 2ⁿ)，空间复杂度为 O(n · 2ⁿ)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 状态压缩 DP？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 状态压缩 DP？**

当集合规模 n ≤ 20 时，用一个整数二进制位表示已访问集合，解决旅行商（TSP）与任务分配。在动态规划相关的刷题或工程研发中，当你遇到与 状态压缩 DP、Bitmask DP、bitmaskDp 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，状态压缩 DP 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 状态压缩 DP 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 状态压缩 DP 在真实后端或前端软件工程中有哪些应用？**

作为动态规划中的基础构建模块，状态压缩 DP 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 状态压缩 DP 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「动态规划」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

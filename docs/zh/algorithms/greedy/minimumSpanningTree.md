# 最小生成树贪心策略 (Minimum Spanning Tree (Greedy))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最小生成树贪心策略（Minimum Spanning Tree (Greedy)），彻底讲透安全边切分定理（Cut Property），串联对比 Prim 与 Kruskal 两种贪心实现。它的典型时间复杂度为 O(E log E)，空间复杂度为 O(V + E)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(E log E)` | `O(V + E)` | `O(E log E)` |

## 先看一个拉宽带的故事

鱼皮打算给老家山里的 4 个村子牵光纤通宽带。任意两个村子之间挖沟埋线的造价都不一样，走平地只要 1 万元，翻过山头就得花 5 万元。

需求非常实在，让所有 4 个村子都能互相连通上网，同时把总工程造价压到最低。

在图论里，用恰好 `V - 1` 条边把 `V` 个点全部连成一张没有多余环路的网，叫做「生成树」。而在所有生成树里边权总和最小的那一棵，就叫做「最小生成树（MST）」。

## 为什么贪心不会吃亏

大家一听要压低总造价，直觉肯定是「尽量挑便宜的路修」。可稍微多想一步心里又会打鼓，万一图眼前便宜选了一条小路，害得后面为了连通被迫买一条天价山路，总价反而变贵了怎么办？

最小生成树的贪心之所以百试百灵、绝对不会后悔，靠的是一条非常漂亮的数学撑腰定理，叫做「切分定理（Cut Property）」。

想象你拿一把剪刀，在地图上随便画一条线，把所有村子分成左、右两大堆（两边都至少有 1 个村子）。所有跨过这条分割线、一头连左边一头连右边的候选线路，都叫做「横切边」。

**切分定理断言，在所有横切边里造价最便宜的那一条，一定安全，放心修进最小生成树绝不吃亏！**

为什么呢？用反证法两句话就能想通。假如某个最优方案里没选这条最便宜的横切边，你把它强行画上去，整张网一定会出现一个闭环。

顺着这个环走一圈，肯定还能找到另一条跨越左右两边、但造价更贵的横切边。把贵的拆掉换成便宜的，所有村子照样连通，总造价却更低了，这就推翻了原来的假设！

## 两位经典落地派

切分定理就像总兵法，图论里最有名的两种最小生成树算法，只是运用这条定理的两种不同手法。

第一种是 **Kruskal 算法（加边法）**。把所有候选路线按造价从小到大排序，再逐条检查。只要两端村子还没连成一家（用并查集判断不形成环）就采纳；两端早就连通就直接丢掉。复杂度 `O(E log E)`，适合边较少的稀疏图。

第二种是 **Prim 算法（加点法）**。随便挑一个起点村子出发，把「已通网」和「未通网」当成切分两边。借助小根堆不断挑出最便宜的横切边拉进新村子，直到全员通网。复杂度 `O(E log V)`，适合边密集的稠密图。

## 连一遍四个村

假设 4 个村子 `A、B、C、D`，候选光纤造价有 5 条，`A-B(1)`、`B-C(2)`、`C-D(3)`、`A-C(4)`、`B-D(5)`。

按 Kruskal 顺序依次选 `A-B(1)`、`B-C(2)`、`C-D(3)`，此时已凑够 `4 - 1 = 3` 条边、总价 `6`，全员连通直接收工！后面的 `A-C(4)` 和 `B-D(5)` 会形成环全部跳过。换成 Prim 从 `A` 出发，挑出的同样是这 3 条切分定理认证的「安全边」。

## 实战里怎么用

现实里给园区铺光缆、设计自来水管网、或者聚类分析里按距离把相似样本串联成簇，核心都是最小生成树。算法面试里的 LC 1584（连接所有点的最小费用）和 LC 1135（最低成本连通所有城市）也是直接照搬这套模板。

## 写代码容易踩的坑

头号概念混淆是把**最小生成树**和**最短路径（Dijkstra）**当成一回事。最小生成树追求的是整张网所有边的「总造价最低」，它压根不保证某两个特定村子之间走过去的路径是最短的。

第二个坑是忘了处理「原图本身就不连通」的极端情况。如果村子分成完全隔绝的两座孤岛，算法跑到最后选中的边数会小于 `V - 1`，记得在结尾检查 `edgesUsed === V - 1`，不够就说明无解。

第三个坑在编码细节上，写 Prim 时构建无向图邻接表别忘了把每条边正反各存一次；写 Kruskal 时给并查集加上路径压缩，才能把判环操作稳稳压在近似 `O(1)`。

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

最小生成树贪心策略 的核心时间复杂度为 O(E log E)，空间复杂度为 O(V + E)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 最小生成树贪心策略？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 最小生成树贪心策略？**

彻底讲透安全边切分定理（Cut Property），串联对比 Prim 与 Kruskal 两种贪心实现。在贪心算法相关的刷题或工程研发中，当你遇到与 最小生成树贪心策略、Minimum Spanning Tree (Greedy)、minimumSpanningTree 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，最小生成树贪心策略 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 最小生成树贪心策略 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 最小生成树贪心策略 在真实后端或前端软件工程中有哪些应用？**

作为贪心算法中的基础构建模块，最小生成树贪心策略 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 最小生成树贪心策略 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「贪心算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

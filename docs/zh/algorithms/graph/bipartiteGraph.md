# 二分图判定与匹配 (Bipartite Graph & Matching)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二分图判定与匹配（Bipartite Graph & Matching），用红蓝双色染色 10 行判断图能否分成互不冲突的两组，并延伸到匈牙利算法最大匹配。它的典型时间复杂度为 O(V + E)，空间复杂度为 O(V)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

## 拆成互不冲突的两组

鱼皮打算组织一场编程辩论赛，提前收集了一张「互相熟悉关系网」。为了比赛公平，要求**互相认识的两个人绝对不能分在同一个阵营**，必须把所有人正好拆成红、蓝两队。

在图论里，如果能把一张图的所有顶点分成左右两个阵营，而且**每条边都只连接不同阵营的点、同阵营内部没有任何连线**，这张图就叫做「二分图」。

怎么快速判断给定的一群人能不能拆成功？如果拆成了「开发者」和「待认领项目」两大阵营，又怎么牵线才能凑出最多组配对？

## 红蓝双色染色判定法

判定二分图只需要短短十几行 BFS 或 DFS，策略特别形象，叫「红蓝染色法」。

随便挑一个没涂色的人涂成红色，那么跟他直接相连的所有邻居必须全部涂成蓝色；邻居的邻居又必须全部涂成红色。顺着边一路往外染，**只要中途发现某个人的邻居竟然跟自己撞了色，说明压根不可能拆成两组，直接判死刑**！

拿 4 个人举个直观对比。

- 如果连线是 `1 - 2`、`2 - 3`、`3 - 4`、`4 - 1`（一个 4 人偶数环），`1` 染红，`2` 和 `4` 染蓝，`3` 染红，检查 `4 - 3` 一蓝一红毫无冲突，成功拆成红队 `{1, 3}` 和蓝队 `{2, 4}`！
- 可一旦多加一条 `1 - 3`（围成 3 人奇数环 `1 - 2 - 3 - 1`），`1` 和 `3` 同为红色却互相连着，立刻撞色失败！

这就引出了二分图最核心的数学结论，**一张图是二分图，当且仅当图里不存在任何奇数长度的环**。时间复杂度 $O(V + E)$，空间复杂度 $O(V)$。

## 匈牙利算法手算匹配

成功分成左右两组后，紧接着就是另一个高频难题「最大匹配」。假设左边有 3 位开发者 `A`、`B`、`C`，右边有 3 个项目 `P1`、`P2`、`P3`，大家能胜任的项目分别是 `A` 会 `P1, P2`，`B` 只会 `P1`，`C` 会 `P2, P3`。怎么分配能让尽量多的人拿到项目？

匈牙利算法的哲学特别有人情味，叫**「先到先占坑，后来者商量着换搭档」**。

1. 先帮 `A` 找项目，看到 `P1` 空着，直接配成 `A - P1`。
2. 轮到 `B`，`B` 只会 `P1`，可 `P1` 已经被 `A` 占了！别急着放弃，算法去跟 `A` 商量，问问 `A` 能不能换一个别的项目？`A` 看看自己的备选列表，发现 `P2` 正空着呢！于是 `A` 爽快让出 `P1` 改接 `P2`，`B` 顺利拿下 `P1`，配对涨到 2 组（`B - P1`、`A - P2`）！
3. 轮到 `C`，先试 `P2`（被 `A` 占着，想让 `A` 退回 `P1`，但 `B` 没退路腾不开，协商失败），接着试下一个备选 `P3`，刚好空着，拿下 `C - P3`！

最终凑出满额 3 组完美匹配 `B - P1`、`A - P2`、`C - P3`！这个不断「试着商量腾位置」的过程在图论里叫寻找「增广路径」。总共 $V$ 个点，每次搜索最多走 $E$ 条边，时间复杂度 $O(VE)$。

## 实战容易踩的坑

做二分图染色判定时，最容易忽略的是**非连通图**。千万不能只从 0 号节点启动一次染色就完事，万一 0 号所在的连通块合法，但另一个孤立小岛里藏着一个 3 元奇数环呢？一定要写外层循环遍历每个未染色的节点。

写匈牙利算法时，有个经典的 `visited` 重置坑。为每一个新的左半边节点找匹配前，都必须**重新清空一次本轮的 `visited` 标记**，这样后来者才有权再次找之前的对象商量换位置；但在同一次递归协商内部必须保留 `visited`，防止两个人互相踢皮球陷入死循环。如果点数上万，记得从 $O(VE)$ 的匈牙利切换成更快的 Hopcroft-Karp 或 Dinic 最大流算法。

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

二分图判定与匹配 的核心时间复杂度为 O(V + E)，空间复杂度为 O(V)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 二分图判定与匹配？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 二分图判定与匹配？**

用红蓝双色染色 10 行判断图能否分成互不冲突的两组，并延伸到匈牙利算法最大匹配。在图论算法相关的刷题或工程研发中，当你遇到与 二分图判定与匹配、Bipartite Graph & Matching、bipartiteGraph 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，二分图判定与匹配 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 二分图判定与匹配 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 二分图判定与匹配 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，二分图判定与匹配 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 二分图判定与匹配 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

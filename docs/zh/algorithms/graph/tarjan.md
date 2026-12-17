# Tarjan 割点、桥与强连通 (Tarjan's Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Tarjan 割点、桥与强连通（Tarjan's Algorithm），一次 DFS 维护时间戳 dfn 与追溯值 low，O(V+E) 定位网络关键连接（桥）、割点与强连通分量。它的典型时间复杂度为 O(V + E)，空间复杂度为 O(V)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

## 找出机房里的单点隐患

鱼皮在帮团队检查机房的骨干网络拓扑图，想排查单点故障风险。

有两类隐患最要命。第一类是**桥（割边）**，也就是某根网线一旦被挖断，整张网就会裂成互不相通的两半；第二类是**割点**，也就是某台核心路由器一旦宕机，连在它周围的机器之间就会失联。

如果拿笨办法，每条边都假装剪断一次，再跑一遍全图 DFS 测连不连通，时间复杂度高达 $O(E(V + E))$，大网络根本跑不动。

大神 Tarjan 发明了一套只跑 **1 次 DFS** 的绝妙框架，给每个节点贴上 2 个数字标签 `dfn` 和 `low`，一口气就能把全图的桥、割点，甚至有向图的强连通分量全找出来！

## 两个标签彻底讲明白

别被课本里的符号吓住，用大白话理解这两个数组其实很简单。

- `dfn[u]` 是**出场时间戳**，记录节点 `u` 是第几个被 DFS 访问到的，一旦打上就永远不变。
- `low[u]` 是**最远能绕回的老祖宗编号**，记录从 `u`（或者 `u` 下面挂着的子树）出发，不走刚来的那条父边，靠图里的备用回路最多能爬回到时间戳多早的祖先那里。

直觉一下子就通了！如果子节点 `v` 连同它整个子树，怎么绕都爬不到父节点 `u` 以及更早的祖先，说明 `u - v` 这条边就是 `v` 唯一的救命稻草，一旦剪断 `v` 肯定失联！

## 四节点手算找桥和割点

假设机房有 4 台路由器，`A - B - C - A` 围成一个带冗余备份的三角环，`C` 另外单独拖出一条单线连着 `D`（`C - D`）。从 `A` 开始跑 DFS。

1. 访问 `A`，打上 `dfn[A] = 1, low[A] = 1`，走向 `B`。
2. 访问 `B`，打上 `dfn[B] = 2, low[B] = 2`，跳过父节点 `A`，走向 `C`。
3. 访问 `C`，打上 `dfn[C] = 3, low[C] = 3`。检查邻居先看到 `A`，`A` 早就访问过且不是 `C` 的父节点 `B`，说明发现了一条**备用返祖边**！立刻更新 `low[C] = min(3, dfn[A] = 1) = 1`。
4. `C` 继续往未访问的 `D` 走，访问 `D`，打上 `dfn[D] = 4, low[D] = 4`。`D` 除了父节点 `C` 没别的路可走了，原路退回 `C`。
5. 回到 `C`，先用 `low[D]` 尝试更新 `low[C]`（仍是 1），再判断关键条件 **`low[D] > dfn[C]`**，`4 > 3` 成立！证明 `D` 没有任何后路绕过 `C`，所以 **`C - D` 是一条桥**，同时非根节点 `C` 满足 `low[D] >= dfn[C]`，**`C` 是一个割点**！
6. 退回 `B`，用 `low[C] = 1` 更新 `low[B] = 1`。检查 `low[C] > dfn[B]`（`1 > 2` 不成立），因为 `C` 能通过 `A` 绕回来，所以 `B - C` 和 `A - B` 都不是桥。

只走 1 趟 DFS，时间复杂度 $O(V + E)$，空间复杂度 $O(V)$。

## 一套骨架通吃三种题型

掌握了 `dfn` 和 `low`，三种高频图论题只需要微调判定条件。

- 找无向图的**桥**，判断 `low[v] > dfn[u]`（严格大于，连父节点都绕不回去）。
- 找无向图的**割点**，非根节点判断 `low[v] >= dfn[u]`（大等于即可，因为删除 `u` 后即使能连到 `u` 也没用了）；**DFS 起点根单独看子树个数，只要它有至少 2 个独立 DFS 子树才是割点**。
- 找有向图的**强连通分量（Tarjan SCC）**，额外维护一个当前活跃栈 `inStack`，只有遇到「正在栈里」的节点才更新 `low`；回溯完所有邻居后如果 `low[u] === dfn[u]`，就把栈里一直到 `u` 的节点全部弹出来，组成 1 个完整 SCC，连 Kosaraju 建反图的步骤都省了！

## 写代码容易踩的坑

第一个坑是无向图里的**重边**（两台路由器之间拉了 2 根平行网线）。如果代码只靠判断 `v === parent` 跳过父边，第二根备用网线也会被当成父边误跳过，把安全双线错判成桥！严谨写法是给每条边编号，传 `parentEdgeId` 跳过刚走来的那一条边。

第二个坑出现在有向图 Tarjan SCC 里。遇到已经访问过、但**早就出栈归属别的 SCC 的节点**（横叉边），千万不能拿它的 `dfn` 更新 `low[u]`，必须加上 `if (inStack[v])` 校验，不然会把两个毫不相干的强连通分量粘到一起。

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

Tarjan 割点、桥与强连通 的核心时间复杂度为 O(V + E)，空间复杂度为 O(V)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Tarjan 割点、桥与强连通？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Tarjan 割点、桥与强连通？**

一次 DFS 维护时间戳 dfn 与追溯值 low，O(V+E) 定位网络关键连接（桥）、割点与强连通分量。在图论算法相关的刷题或工程研发中，当你遇到与 Tarjan 割点、桥与强连通、Tarjan's Algorithm、tarjan 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Tarjan 割点、桥与强连通 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Tarjan 割点、桥与强连通 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Tarjan 割点、桥与强连通 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，Tarjan 割点、桥与强连通 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Tarjan 割点、桥与强连通 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

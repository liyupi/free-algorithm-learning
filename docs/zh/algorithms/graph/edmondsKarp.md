# Edmonds-Karp 最大流 (Edmonds-Karp Max Flow)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Edmonds-Karp 算法是 Ford-Fulkerson 最大流框架最经典的强多项式实现，它只做了一处看似微小的改动，把残量网络里寻找增广路径的引擎从任意 DFS 换成了广度优先搜索（BFS），每轮始终优先挑经过边数最少（跳数最短）的路径推流。

正是这十几行队列代码，彻底堵死了朴素 DFS 在大边权配小横边时反复振荡上百万次的漏洞，把最大流的最坏时间复杂度牢牢锁定在 O(V E²)，完全不受管道容量到底是一百还是十亿的影响；它的不足之处是每推一条增广路都要重跑一遍完整 BFS，遇上万级节点超大图时通常需要进一步升级为 Dinic 分层图算法。

多地域数据中心专线吞吐测算、带限额的一对多面试或资源排班、多源多汇分布式集群同步限流以及供应链供需可行性验证，全都在用这套稳健模型。初学最大流的同学，最先要记牢的直觉就是「BFS 保证最短增广跳数单调不减，每条边最多当 V/2 次瓶颈，从而把总增广轮数永久压在 O(V E) 以内」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(VE²)` | `O(V + E)` | `O(VE²)` |

![Edmonds-Karp 最大流 Whiteboard Diagram](../../../../assets/whiteboard/edmondsKarp-zh.jpg)

## 把 DFS 换成 BFS 为什么瞬间治好百万次卡顿

上一节在 [Ford-Fulkerson 最大流](https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里，鱼皮被一张只有 4 个节点的菱形管网坑惨了。外圈四条主管道容量全高达 `1,000,000`，中间斜边 `A → B` 容量却只有 `1`。结果朴素 DFS 像没头苍蝇一样反复钻进中间那条细管子来回倒腾，硬生生循环了 **200 万趟**才算完。

![面对 100 万配 1 的钻石图，DFS 绕 3 跳细边卡死 200 万次，而 BFS 直取两条 2 跳大路 2 轮收工](../../../../assets/whiteboard/edmondsKarp-bfs-vs-dfs-trap-zh.jpg)

有没有一种改法，不用操心容量大小，只动寥寥十几行代码就能彻底治好这个顽疾？

1972 年，计算机科学家 Jack Edmonds 和 Richard Karp 给出了一个优雅到让人拍案叫绝的答案：**把寻找增广路径的引擎换成 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，每次专挑「经过边数最少（跳数最短）」的增广路径来推流！**

咱们立刻把刚才那个 `1,000,000` 对 `1` 的死亡菱形交给 Edmonds-Karp 跑一遍。BFS 从源点 `S` 像水波一样按跳数向外扩散，第 1 层摸到 `A` 和 `B`，第 2 层顺手就直接撞上汇点 `T`！

因此第 1 趟 BFS 找到的必然是只需 **2 跳** 的直达大路 `S → A → T`，一口气把 `1,000,000` 流量直接灌满；第 2 趟 BFS 紧接着选中另一条 **2 跳** 大路 `S → B → T`，再灌满 `1,000,000`；第 3 趟 BFS 发现无路可走直接收工！那个需要绕 **3 跳** 才能走到的细边陷阱 `S → A → B → T`，从头到尾连被看一眼的机会都没有，迭代次数从 **200 万次**暴降到了 **2 次**！

## 直觉证明复杂度为什么稳稳锁死在 $O(V E^2)$

很多同学背过 Edmonds-Karp 的复杂度是 $O(V E^2)$，但面试官只要顺嘴追问「为什么跟边权大小彻底无关了」，脑子里立刻发蒙。其实核心证明只要记住两条特别通俗的事实。

第一条事实是**最短跳数单调不减**。每当你沿着 BFS 找到的最短增广路径推完流，残量网络里从源点 `S` 到任意节点 `v` 的最少跳数距离 `dist(S, v)`，只会保持不变或者变大，**绝不会突然变短**。这是因为新增的反向边都是逆着原本的最短路径指回去的，抄反向边绝不可能让你抄出一条比原先更短的近路。

第二条事实是**每条边当「瓶颈边」的次数最多只有 $V / 2$ 回**。每次增广推流，路径上容量最小的那条瓶颈边（也叫**关键边 Critical Edge**）都会彻底饱和并从残量网络里暂时消失。

这条边 `(u, v)` 想要重新复活出现在残量网络里，唯一办法是未来某趟增广反着走了它的反向边 `(v, u)`。消失前它在最短路上满足 $\text{dist}(S, v) = \text{dist}(S, u) + 1$；等以后走反向边复活时，反而必须满足 $\text{dist}'(S, u) = \text{dist}'(S, v) + 1$。结合第一条「距离绝不缩小」，能轻松推出复活那一刻源点到 `u` 的最短跳数**至少暴涨了 2 跳**！

由于图里任意合法简单路径的跳数严格小于顶点数 $V$，同一条边顶多消失再复活 $V / 2$ 次就会被彻底榨干。整张图总共 $E$ 条边，于是全部增广轮数严格封顶在 $O(V \cdot E)$ 次以内！每一轮 BFS 扫描所有边耗时 $O(E)$，两者一乘，严格多项式时间复杂度 **$O(V E^2)$** 就此落地，管你边权是一百、十亿还是无理小数都稳如泰山。

**挑边数最少的最短增广路，把原本听天由命的流量迭代转化成了受图节点规模严格封顶的多项式算法。**

## 一步步手算 6 节点 CDN 带宽网络

为了看清每一轮 BFS 跳数是怎么单调拉长、反向边和残量是怎么同步刷新的，我们拿鱼皮搭的一套 6 节点跨地域 CDN 路由拓扑做完整手算。源点是中心机房 `0`，汇点是边缘节点 `5`，共有 9 条有向专线：`0→1 (12)`、`0→2 (10)`、`1→3 (8)`、`1→2 (4)`、`2→4 (9)`、`3→2 (3)`、`3→5 (10)`、`4→3 (5)`、`4→5 (7)`。

| BFS 轮次 | 寻获最短增广路 | 路径跳数 | 沿途瓶颈容量 | 关键边饱和与残量变化 | 累计最大流 |
| --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `0 → 1 → 3 → 5` | 3 跳 | `min(12, 8, 10) = 8` | `1→3` 饱和归 `0`；`0→1` 剩 `4`，`3→5` 剩 `2` | `8` |
| 第 2 轮 | `0 → 2 → 4 → 5` | 3 跳 | `min(10, 9, 7) = 7` | `4→5` 饱和归 `0`；`0→2` 剩 `3`，`2→4` 剩 `2` | `15` |
| 第 3 轮 | `0 → 2 → 4 → 3 → 5` | 4 跳 | `min(3, 2, 5, 2) = 2` | `2→4` 与 `3→5` 同时饱和归 `0`；`0→2` 剩 `1` | `17` |
| 第 4 轮 | 源点 `0` 仅可达 `{0, 1, 2}` | 无法抵达 `5` | `0`（终止） | 最小割为 `1→3 (8)` 与 `2→4 (9)`，总和正好 `17` | `17` |

留意「路径跳数」这一列，从 3 跳 → 3 跳 → 4 跳稳稳递增，绝不会倒退。而且停机时源点可达集 `{0, 1, 2}` 到不可达集 `{3, 4, 5}` 的两条满载割边 `1→3 (8)` 与 `2→4 (9)` 加起来正好是 `17`，再次印证了最大流最小割定理。

## 从 Edmonds-Karp 到 Dinic 分层图进化

Edmonds-Karp 在几百个顶点的面试和中型业务图里已经非常够用，可一旦面临数千顶点、数万条边的高并发网络流任务，你会发现它有一处小小的浪费：每费劲跑完一整趟 BFS，居然只顺着 `parent` 数组推了**孤零零一条**增广路径就把整棵 BFS 树扔掉了！

![挂载超级源点配额边与超级汇点，用 Dinic 分层图一口气求解带限额多对多面试排班](../../../../assets/whiteboard/edmondsKarp-dinic-level-matching-zh.jpg)

于是图论工程师在 Edmonds-Karp 基础上再进一步，诞生了今天工业界和竞赛圈最常用的 **Dinic 算法**。Dinic 每次只跑**一趟 BFS** 标记每个节点离源点的层级 `level[v]`（建出分层图），紧接着在分层图里用多路 DFS 一口气把所有同跳数长度的增广路径全部榨干（称为**阻塞流 Blocking Flow**），顺便给每个点配一个「当前弧指针 `ptr[u]`」跳过已经榨干的废边。

这个升级直接把一般图的复杂度从 $O(V E^2)$ 压到 **$O(V^2 E)$**，而在单位容量二分图匹配网络上，Dinic 更是能跑出惊人的 **$O(E \sqrt{V})$**！

| 算法名称 | 核心引擎 | 一般图最坏时间 | 二分图单位网络时间 | 工程与面试推荐度 |
| --- | --- | --- | --- | --- |
| Ford-Fulkerson（DFS） | 任意深度优先找路 | $O(E \cdot |f^*|)$ | $O(V \cdot E)$ | 教学理解反悔边必学 |
| Edmonds-Karp（BFS） | 每趟 BFS 推 1 条最短路 | $O(V E^2)$ | $O(V E^2)$ | 代码短小稳健，面试首选模板 |
| Dinic 算法 | BFS 分层 + 多路 DFS 阻塞流 | $O(V^2 E)$ | $O(E \sqrt{V})$ | 生产级大图与高频匹配主力 |

## 真实工程里 Edmonds-Karp 都在干什么

相比只能处理小整数容量的朴素 DFS，强多项式保证让 Edmonds-Karp 敢于直接接管真实线上系统的各类跨量级数值。

在**多地域云机房与边缘 CDN 带宽调度**里，不同链路规格跨度极大，有的窄带专线只有 10 Mbps，有的骨干光纤高达 100 Gbps。直接跑 Edmonds-Karp 压根儿不惧怕十万倍的带宽倍率差，总能稳定算出聚合峰值吞吐和容灾割边。

在**带限额的多对多资源与面试排班**（比如面试鸭大厂模拟面试排期或在线教育分组）里，如果每位导师每天最多接待 `k` 位同学、每个学生最多报名 `m` 门实训课，单纯的一对一匈牙利算法就不好直接套了。套上 Edmonds-Karp，只需要把超级源点连向导师的边容量设为 `k`、同学连向超级汇点的边容量设为 `m`，一套代码无缝搞定任意配额组合。

在**分布式数据库多源多汇数据同步**场景中，运维经常评估「从华东、华北 2 个主集群同时往 4 个海外只读节点同步增量日志」的最大带宽天花板。接上超级源汇点跑完 Edmonds-Karp，还能顺手看出每条中继转发链路的实际流量分配。

在**工业制造排产、矩阵行列和构造与航空运力平衡**系统里，很多「给定每个工厂产能上限与每个仓库需求下限，判断是否存在合法调度方案」的可行性校验，转化成 Edmonds-Karp 只需验证算出的最大流是否严格等于总需求量即可一锤定音。

## Edmonds-Karp、Ford-Fulkerson 和匈牙利算法怎么分清

第一组对比是 Edmonds-Karp 与 [Ford-Fulkerson 最大流](https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。它们使用完全一致的残量网络和成对反向边数据结构，唯一差别在于寻找增广路的方式。如果你只是讲清楚原理、或者手头边权极小，两者差异不大；只要面临真实业务的大数值容量或需要严格多项式复杂度承诺，一律毫不犹豫选择 Edmonds-Karp 或 Dinic。

第二组对比是 Edmonds-Karp 与 [二分图判定与匹配](https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里的匈牙利算法。如果需求是纯一对一无权匹配且代码越短越好，20 行匈牙利 DFS 非常顺手；一旦需求冒出「每个岗位招 3 人」「每个服务器可部署 8 个容器」这种**带配额容量约束**，或者需要顺便提取最小割，直接切到 Edmonds-Karp / Dinic 建模效率高出一大截。想彻底巩固 BFS 与 DFS 各自的性能脾气，也可以顺手复盘 [BFS vs DFS 深度对比](https://algo.codefather.cn/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现 Edmonds-Karp 与 Dinic 分层图配额匹配

下面用两段递进的代码工坊把最大流工程实战彻底打通。第一段写出极其干脆的 BFS 早退版 Edmonds-Karp，亲手跑通 6 节点 CDN 网络和百万陷阱验证；第二段无缝升级为 **Dinic 分层图算法**，并用它现场演示如何靠超级源点与配额容量解决「多对多面试官排班匹配」。

### 1、标准 BFS 最短增广路 Edmonds-Karp（含汇点早退优化）

写 Edmonds-Karp 有两个很提速的细节。第一，用游标 `head` 推进队列代替 `queue.shift()` 避开 $O(V)$ 数组左移；第二，BFS 扫描邻居一旦发现 `e.to === sink` 就立刻 `break` 结束本趟搜索，不必白白扫完剩下的高层节点。

#### 💻 Edmonds-Karp 最短增广路最大流（BFS 早退版）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


class EdmondsKarp:
    def __init__(self, n: int) -> None:
        self.n = n
        self.adj: list[list[list[int]]] = [[] for _ in range(n)]

    def add_edge(self, u: int, v: int, cap: int) -> None:
        self.adj[u].append([v, cap, len(self.adj[v])])
        self.adj[v].append([u, 0, len(self.adj[u]) - 1])

    def max_flow(self, source: int, sink: int) -> tuple[int, int]:
        total = 0
        passes = 0
        while True:
            parent_node = [-1] * self.n
            parent_edge = [-1] * self.n
            parent_node[source] = source
            q = deque([source])

            while q and parent_node[sink] == -1:
                u = q.popleft()
                for idx, (to, cap, _) in enumerate(self.adj[u]):
                    if cap > 0 and parent_node[to] == -1:
                        parent_node[to] = u
                        parent_edge[to] = idx
                        if to == sink:
                            break
                        q.append(to)

            if parent_node[sink] == -1:
                break
            passes += 1

            push = 10**18
            v = sink
            while v != source:
                u = parent_node[v]
                push = min(push, self.adj[u][parent_edge[v]][1])
                v = u

            v = sink
            while v != source:
                u = parent_node[v]
                e = self.adj[u][parent_edge[v]]
                e[1] -= push
                self.adj[v][e[2]][1] += push
                v = u

            total += push
        return total, passes


if __name__ == "__main__":
    cdn = EdmondsKarp(6)
    for u, v, c in [
        (0, 1, 12), (0, 2, 10), (1, 3, 8), (1, 2, 4),
        (2, 4, 9), (3, 2, 3), (3, 5, 10), (4, 3, 5), (4, 5, 7),
    ]:
        cdn.add_edge(u, v, c)
    f1, p1 = cdn.max_flow(0, 5)
    assert f1 == 17 and p1 == 3

    trap = EdmondsKarp(4)
    for u, v, c in [(0,1,1000000),(1,2,1),(2,3,1000000),(0,2,1000000),(1,3,1000000)]:
        trap.add_edge(u, v, c)
    f2, p2 = trap.max_flow(0, 3)
    assert f2 == 2000000 and p2 == 2
    print("✅ Edmonds-Karp BFS max flow passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class EdmondsKarp {
  constructor(n) {
    this.n = n;
    this.adj = Array.from({ length: n }, () => []);
  }

  addEdge(u, v, cap) {
    const fwd = { to: v, cap, rev: this.adj[v].length };
    const rev = { to: u, cap: 0, rev: this.adj[u].length };
    this.adj[u].push(fwd);
    this.adj[v].push(rev);
  }

  maxFlow(source, sink) {
    let totalFlow = 0;
    let bfsPasses = 0;
    const parentNode = new Int32Array(this.n);
    const parentEdge = new Int32Array(this.n);

    while (true) {
      parentNode.fill(-1);
      parentNode[source] = source;
      const queue = [source];
      let head = 0;

      // 1. BFS 寻找跳数最少的残量增广路，碰到汇点立刻早退
      while (head < queue.length && parentNode[sink] === -1) {
        const u = queue[head++];
        const edges = this.adj[u];
        for (let i = 0; i < edges.length; i++) {
          const e = edges[i];
          if (e.cap > 0 && parentNode[e.to] === -1) {
            parentNode[e.to] = u;
            parentEdge[e.to] = i;
            if (e.to === sink) break;
            queue.push(e.to);
          }
        }
      }

      if (parentNode[sink] === -1) break;
      bfsPasses++;

      // 2. 从汇点回溯计算路径瓶颈流量
      let push = Infinity;
      for (let v = sink; v !== source; v = parentNode[v]) {
        const u = parentNode[v];
        push = Math.min(push, this.adj[u][parentEdge[v]].cap);
      }

      // 3. 同步扣减正向边残量、增加反向边反悔额度
      for (let v = sink; v !== source; v = parentNode[v]) {
        const u = parentNode[v];
        const e = this.adj[u][parentEdge[v]];
        e.cap -= push;
        this.adj[v][e.rev].cap += push;
      }
      totalFlow += push;
    }

    return { totalFlow, bfsPasses };
  }
}

// 案例 1：6 节点跨地域 CDN 路由拓扑（手算结果应为 17，共 3 趟 BFS）
const cdn = new EdmondsKarp(6);
const cdnEdges = [
  [0, 1, 12], [0, 2, 10], [1, 3, 8], [1, 2, 4],
  [2, 4, 9], [3, 2, 3], [3, 5, 10], [4, 3, 5], [4, 5, 7],
];
for (const [u, v, c] of cdnEdges) cdn.addEdge(u, v, c);
const r1 = cdn.maxFlow(0, 5);

// 案例 2：抗 DFS 百万次陷阱（BFS 严格 2 趟结束）
const trap = new EdmondsKarp(4);
trap.addEdge(0, 1, 1000000);
trap.addEdge(1, 2, 1);
trap.addEdge(2, 3, 1000000);
trap.addEdge(0, 2, 1000000);
trap.addEdge(1, 3, 1000000);
const r2 = trap.maxFlow(0, 3);

console.log("6 节点 CDN 最大流:", r1.totalFlow, "BFS 轮次:", r1.bfsPasses);
console.log("百万陷阱最大流:", r2.totalFlow, "BFS 轮次:", r2.bfsPasses);

const ok =
  r1.totalFlow === 17 &&
  r1.bfsPasses === 3 &&
  r2.totalFlow === 2000000 &&
  r2.bfsPasses === 2;
console.log(ok ? "✅ Edmonds-Karp BFS 最大流自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface EkEdge {
  to: number;
  cap: number;
  rev: number;
}

export class EdmondsKarp {
  private adj: EkEdge[][];

  constructor(private readonly n: number) {
    this.adj = Array.from({ length: n }, () => []);
  }

  addEdge(u: number, v: number, cap: number): void {
    this.adj[u].push({ to: v, cap, rev: this.adj[v].length });
    this.adj[v].push({ to: u, cap: 0, rev: this.adj[u].length - 1 });
  }

  maxFlow(source: number, sink: number): number {
    let total = 0;
    const parentNode = new Int32Array(this.n);
    const parentEdge = new Int32Array(this.n);

    while (true) {
      parentNode.fill(-1);
      parentNode[source] = source;
      const queue: number[] = [source];
      let head = 0;

      while (head < queue.length && parentNode[sink] === -1) {
        const u = queue[head++];
        const edges = this.adj[u];
        for (let i = 0; i < edges.length; i++) {
          const e = edges[i];
          if (e.cap > 0 && parentNode[e.to] === -1) {
            parentNode[e.to] = u;
            parentEdge[e.to] = i;
            if (e.to === sink) break;
            queue.push(e.to);
          }
        }
      }

      if (parentNode[sink] === -1) break;
      let push = Number.MAX_SAFE_INTEGER;
      for (let v = sink; v !== source; v = parentNode[v]) {
        const u = parentNode[v];
        push = Math.min(push, this.adj[u][parentEdge[v]].cap);
      }
      for (let v = sink; v !== source; v = parentNode[v]) {
        const u = parentNode[v];
        const e = this.adj[u][parentEdge[v]];
        e.cap -= push;
        this.adj[v][e.rev].cap += push;
      }
      total += push;
    }
    return total;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class EdmondsKarp {
    static class Edge {
        int to, cap, rev;
        Edge(int to, int cap, int rev) { this.to = to; this.cap = cap; this.rev = rev; }
    }

    private final List<Edge>[] adj;

    @SuppressWarnings("unchecked")
    public EdmondsKarp(int n) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
    }

    public void addEdge(int u, int v, int cap) {
        adj[u].add(new Edge(v, cap, adj[v].size()));
        adj[v].add(new Edge(u, 0, adj[u].size() - 1));
    }

    public long maxFlow(int source, int sink) {
        int n = adj.length;
        long total = 0;
        int[] parentNode = new int[n];
        int[] parentEdge = new int[n];

        while (true) {
            Arrays.fill(parentNode, -1);
            parentNode[source] = source;
            ArrayDeque<Integer> q = new ArrayDeque<>();
            q.offer(source);

            while (!q.isEmpty() && parentNode[sink] == -1) {
                int u = q.poll();
                for (int i = 0; i < adj[u].size(); i++) {
                    Edge e = adj[u].get(i);
                    if (e.cap > 0 && parentNode[e.to] == -1) {
                        parentNode[e.to] = u;
                        parentEdge[e.to] = i;
                        if (e.to == sink) break;
                        q.offer(e.to);
                    }
                }
            }
            if (parentNode[sink] == -1) break;

            int push = Integer.MAX_VALUE;
            for (int v = sink; v != source; v = parentNode[v]) {
                push = Math.min(push, adj[parentNode[v]].get(parentEdge[v]).cap);
            }
            for (int v = sink; v != source; v = parentNode[v]) {
                Edge e = adj[parentNode[v]].get(parentEdge[v]);
                e.cap -= push;
                adj[v].get(e.rev).cap += push;
            }
            total += push;
        }
        return total;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <climits>
#include <queue>
#include <vector>

struct EdmondsKarp {
    struct Edge { int to, cap, rev; };
    std::vector<std::vector<Edge>> adj;

    explicit EdmondsKarp(int n) : adj(n) {}

    void addEdge(int u, int v, int cap) {
        adj[u].push_back({v, cap, (int)adj[v].size()});
        adj[v].push_back({u, 0, (int)adj[u].size() - 1});
    }

    long long maxFlow(int source, int sink) {
        int n = (int)adj.size();
        long long total = 0;
        std::vector<int> parentNode(n), parentEdge(n);

        while (true) {
            std::fill(parentNode.begin(), parentNode.end(), -1);
            parentNode[source] = source;
            std::queue<int> q;
            q.push(source);

            while (!q.empty() && parentNode[sink] == -1) {
                int u = q.front();
                q.pop();
                for (int i = 0; i < (int)adj[u].size(); i++) {
                    const Edge& e = adj[u][i];
                    if (e.cap > 0 && parentNode[e.to] == -1) {
                        parentNode[e.to] = u;
                        parentEdge[e.to] = i;
                        if (e.to == sink) break;
                        q.push(e.to);
                    }
                }
            }
            if (parentNode[sink] == -1) break;

            int push = INT_MAX;
            for (int v = sink; v != source; v = parentNode[v]) {
                push = std::min(push, adj[parentNode[v]][parentEdge[v]].cap);
            }
            for (int v = sink; v != source; v = parentNode[v]) {
                Edge& e = adj[parentNode[v]][parentEdge[v]];
                e.cap -= push;
                adj[v][e.rev].cap += push;
            }
            total += push;
        }
        return total;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type ekEdge struct{ to, cap, rev int }

type EdmondsKarp struct {
	adj [][]ekEdge
}

func NewEdmondsKarp(n int) *EdmondsKarp {
	return &EdmondsKarp{adj: make([][]ekEdge, n)}
}

func (ek *EdmondsKarp) AddEdge(u, v, cap int) {
	ek.adj[u] = append(ek.adj[u], ekEdge{v, cap, len(ek.adj[v])})
	ek.adj[v] = append(ek.adj[v], ekEdge{u, 0, len(ek.adj[u]) - 1})
}

func (ek *EdmondsKarp) MaxFlow(source, sink int) int {
	n := len(ek.adj)
	parentNode := make([]int, n)
	parentEdge := make([]int, n)
	total := 0

	for {
		for i := range parentNode {
			parentNode[i] = -1
		}
		parentNode[source] = source
		queue := []int{source}

		for len(queue) > 0 && parentNode[sink] == -1 {
			u := queue[0]
			queue = queue[1:]
			for i, e := range ek.adj[u] {
				if e.cap > 0 && parentNode[e.to] == -1 {
					parentNode[e.to] = u
					parentEdge[e.to] = i
					if e.to == sink {
						break
					}
					queue = append(queue, e.to)
				}
			}
		}
		if parentNode[sink] == -1 {
			break
		}

		push := 1 << 30
		for v := sink; v != source; v = parentNode[v] {
			if c := ek.adj[parentNode[v]][parentEdge[v]].cap; c < push {
				push = c
			}
		}
		for v := sink; v != source; v = parentNode[v] {
			e := &ek.adj[parentNode[v]][parentEdge[v]]
			e.cap -= push
			ek.adj[v][e.rev].cap += push
		}
		total += push
	}
	return total
}
```

</details>


### 2、Dinic 分层图升级与带限额二分图匹配实战

保留完全相同的 `addEdge` 成对反向边结构，只把循环里的单次 BFS 升级成「BFS 建分层图 + 带当前弧指针 `ptr` 的多路 DFS 阻塞流」，就得到了速度飞跃的 Dinic 算法。我们在下方自测里直接用它求解了一个「2 位面试官各带不同面试配额（2 场与 1 场）匹配 4 位候选人」的真实排班模型，并从反向边残量 `rev.cap > 0` 反推出最终精确的配对名单！

#### 💻 Dinic 分层图升级与带配额二分图匹配实战

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


class Dinic:
    def __init__(self, n: int) -> None:
        self.n = n
        self.adj: list[list[list[int]]] = [[] for _ in range(n)]
        self.level = [-1] * n
        self.ptr = [0] * n

    def add_edge(self, u: int, v: int, cap: int) -> None:
        self.adj[u].append([v, cap, len(self.adj[v])])
        self.adj[v].append([u, 0, len(self.adj[u]) - 1])

    def _bfs(self, source: int, sink: int) -> bool:
        self.level = [-1] * self.n
        self.level[source] = 0
        q = deque([source])
        while q:
            u = q.popleft()
            for to, cap, _ in self.adj[u]:
                if cap > 0 and self.level[to] == -1:
                    self.level[to] = self.level[u] + 1
                    q.append(to)
        return self.level[sink] != -1

    def _dfs(self, u: int, sink: int, pushed: int) -> int:
        if u == sink or pushed == 0:
            return pushed
        while self.ptr[u] < len(self.adj[u]):
            e = self.adj[u][self.ptr[u]]
            to, cap, rev = e
            if cap > 0 and self.level[to] == self.level[u] + 1:
                got = self._dfs(to, sink, min(pushed, cap))
                if got > 0:
                    e[1] -= got
                    self.adj[to][rev][1] += got
                    return got
            self.ptr[u] += 1
        return 0

    def max_flow(self, source: int, sink: int) -> int:
        total = 0
        while self._bfs(source, sink):
            self.ptr = [0] * self.n
            while True:
                got = self._dfs(source, sink, 10**18)
                if got == 0:
                    break
                total += got
        return total


if __name__ == "__main__":
    d = Dinic(8)
    d.add_edge(0, 1, 2)
    d.add_edge(0, 2, 1)
    for c in [0, 1, 2]:
        d.add_edge(1, 3 + c, 1)
    for c in [0, 3]:
        d.add_edge(2, 3 + c, 1)
    for c in range(4):
        d.add_edge(3 + c, 7, 1)
    assert d.max_flow(0, 7) == 3
    print("✅ Dinic level-graph & capacitated matching passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class Dinic {
  constructor(n) {
    this.n = n;
    this.adj = Array.from({ length: n }, () => []);
    this.level = new Int32Array(n);
    this.ptr = new Int32Array(n);
  }

  addEdge(u, v, cap) {
    this.adj[u].push({ to: v, cap, rev: this.adj[v].length });
    this.adj[v].push({ to: u, cap: 0, rev: this.adj[u].length - 1 });
  }

  bfsLevel(source, sink) {
    this.level.fill(-1);
    this.level[source] = 0;
    const queue = [source];
    let head = 0;
    while (head < queue.length) {
      const u = queue[head++];
      for (const e of this.adj[u]) {
        if (e.cap > 0 && this.level[e.to] === -1) {
          this.level[e.to] = this.level[u] + 1;
          queue.push(e.to);
        }
      }
    }
    return this.level[sink] !== -1;
  }

  dfsBlock(u, sink, pushed) {
    if (u === sink || pushed === 0) return pushed;
    const edges = this.adj[u];
    // 当前弧优化：跳过本阶段已榨干的边
    for (; this.ptr[u] < edges.length; this.ptr[u]++) {
      const e = edges[this.ptr[u]];
      if (e.cap > 0 && this.level[e.to] === this.level[u] + 1) {
        const got = this.dfsBlock(e.to, sink, Math.min(pushed, e.cap));
        if (got > 0) {
          e.cap -= got;
          this.adj[e.to][e.rev].cap += got;
          return got;
        }
      }
    }
    return 0;
  }

  maxFlow(source, sink) {
    let total = 0;
    while (this.bfsLevel(source, sink)) {
      this.ptr.fill(0);
      while (true) {
        const pushed = this.dfsBlock(source, sink, Infinity);
        if (pushed === 0) break;
        total += pushed;
      }
    }
    return total;
  }
}

// 实战建模：2 位面试官（配额分别为 2 场、1 场）匹配 4 位候选人
// 节点布局：S=0, 面试官=[1, 2], 候选人=[3, 4, 5, 6], T=7
function assignWithQuotas(quotas, compat) {
  const m = quotas.length;
  const cCount = 4;
  const S = 0;
  const T = 1 + m + cCount;
  const dinic = new Dinic(T + 1);

  for (let i = 0; i < m; i++) dinic.addEdge(S, 1 + i, quotas[i]);
  for (let i = 0; i < m; i++) {
    for (const c of compat[i]) dinic.addEdge(1 + i, 1 + m + c, 1);
  }
  for (let c = 0; c < cCount; c++) dinic.addEdge(1 + m + c, T, 1);

  const totalAssigned = dinic.maxFlow(S, T);
  const assignments = [];
  for (let i = 0; i < m; i++) {
    const u = 1 + i;
    for (const e of dinic.adj[u]) {
      // 指向候选人且配对反向边残量 > 0，说明该匹配被选中
      if (e.to >= 1 + m && e.to < T && dinic.adj[e.to][e.rev].cap > 0) {
        assignments.push(["面试官" + i, "候选人" + (e.to - 1 - m)]);
      }
    }
  }
  return { totalAssigned, assignments };
}

const rMatch = assignWithQuotas([2, 1], [[0, 1, 2], [0, 3]]);
// 同步校验 6 节点 CDN 拓扑结果完全一致（17）
const cdn = new Dinic(6);
for (const [u, v, c] of [
  [0, 1, 12], [0, 2, 10], [1, 3, 8], [1, 2, 4],
  [2, 4, 9], [3, 2, 3], [3, 5, 10], [4, 3, 5], [4, 5, 7],
]) cdn.addEdge(u, v, c);
const cdnFlow = cdn.maxFlow(0, 5);

console.log("带配额面试排班总数:", rMatch.totalAssigned, "方案:", JSON.stringify(rMatch.assignments));
console.log("Dinic 校验 CDN 最大流:", cdnFlow);

const ok = rMatch.totalAssigned === 3 && rMatch.assignments.length === 3 && cdnFlow === 17;
console.log(ok ? "✅ Dinic 分层图与带配额二分图匹配自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface DinicEdge {
  to: number;
  cap: number;
  rev: number;
}

export class Dinic {
  public adj: DinicEdge[][];
  private level: Int32Array;
  private ptr: Int32Array;

  constructor(private readonly n: number) {
    this.adj = Array.from({ length: n }, () => []);
    this.level = new Int32Array(n);
    this.ptr = new Int32Array(n);
  }

  addEdge(u: number, v: number, cap: number): void {
    this.adj[u].push({ to: v, cap, rev: this.adj[v].length });
    this.adj[v].push({ to: u, cap: 0, rev: this.adj[u].length - 1 });
  }

  private bfsLevel(source: number, sink: number): boolean {
    this.level.fill(-1);
    this.level[source] = 0;
    const q: number[] = [source];
    let head = 0;
    while (head < q.length) {
      const u = q[head++];
      for (const e of this.adj[u]) {
        if (e.cap > 0 && this.level[e.to] === -1) {
          this.level[e.to] = this.level[u] + 1;
          q.push(e.to);
        }
      }
    }
    return this.level[sink] !== -1;
  }

  private dfsBlock(u: number, sink: number, pushed: number): number {
    if (u === sink || pushed === 0) return pushed;
    const edges = this.adj[u];
    for (; this.ptr[u] < edges.length; this.ptr[u]++) {
      const e = edges[this.ptr[u]];
      if (e.cap > 0 && this.level[e.to] === this.level[u] + 1) {
        const got = this.dfsBlock(e.to, sink, Math.min(pushed, e.cap));
        if (got > 0) {
          e.cap -= got;
          this.adj[e.to][e.rev].cap += got;
          return got;
        }
      }
    }
    return 0;
  }

  maxFlow(source: number, sink: number): number {
    let total = 0;
    while (this.bfsLevel(source, sink)) {
      this.ptr.fill(0);
      while (true) {
        const pushed = this.dfsBlock(source, sink, Number.MAX_SAFE_INTEGER);
        if (pushed === 0) break;
        total += pushed;
      }
    }
    return total;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DinicMaxFlow {
    static class Edge {
        int to, cap, rev;
        Edge(int to, int cap, int rev) { this.to = to; this.cap = cap; this.rev = rev; }
    }

    private final List<Edge>[] adj;
    private final int[] level, ptr;

    @SuppressWarnings("unchecked")
    public DinicMaxFlow(int n) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        level = new int[n];
        ptr = new int[n];
    }

    public void addEdge(int u, int v, int cap) {
        adj[u].add(new Edge(v, cap, adj[v].size()));
        adj[v].add(new Edge(u, 0, adj[u].size() - 1));
    }

    private boolean bfs(int source, int sink) {
        Arrays.fill(level, -1);
        level[source] = 0;
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.offer(source);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (Edge e : adj[u]) {
                if (e.cap > 0 && level[e.to] == -1) {
                    level[e.to] = level[u] + 1;
                    q.offer(e.to);
                }
            }
        }
        return level[sink] != -1;
    }

    private int dfs(int u, int sink, int pushed) {
        if (u == sink || pushed == 0) return pushed;
        for (; ptr[u] < adj[u].size(); ptr[u]++) {
            Edge e = adj[u].get(ptr[u]);
            if (e.cap > 0 && level[e.to] == level[u] + 1) {
                int got = dfs(e.to, sink, Math.min(pushed, e.cap));
                if (got > 0) {
                    e.cap -= got;
                    adj[e.to].get(e.rev).cap += got;
                    return got;
                }
            }
        }
        return 0;
    }

    public long maxFlow(int source, int sink) {
        long total = 0;
        while (bfs(source, sink)) {
            Arrays.fill(ptr, 0);
            int got;
            while ((got = dfs(source, sink, Integer.MAX_VALUE)) > 0) total += got;
        }
        return total;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <climits>
#include <queue>
#include <vector>

struct Dinic {
    struct Edge { int to, cap, rev; };
    std::vector<std::vector<Edge>> adj;
    std::vector<int> level, ptr;

    explicit Dinic(int n) : adj(n), level(n), ptr(n) {}

    void addEdge(int u, int v, int cap) {
        adj[u].push_back({v, cap, (int)adj[v].size()});
        adj[v].push_back({u, 0, (int)adj[u].size() - 1});
    }

    bool bfs(int source, int sink) {
        std::fill(level.begin(), level.end(), -1);
        level[source] = 0;
        std::queue<int> q;
        q.push(source);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (const Edge& e : adj[u]) {
                if (e.cap > 0 && level[e.to] == -1) {
                    level[e.to] = level[u] + 1;
                    q.push(e.to);
                }
            }
        }
        return level[sink] != -1;
    }

    int dfs(int u, int sink, int pushed) {
        if (u == sink || pushed == 0) return pushed;
        for (int& i = ptr[u]; i < (int)adj[u].size(); i++) {
            Edge& e = adj[u][i];
            if (e.cap > 0 && level[e.to] == level[u] + 1) {
                int got = dfs(e.to, sink, std::min(pushed, e.cap));
                if (got > 0) {
                    e.cap -= got;
                    adj[e.to][e.rev].cap += got;
                    return got;
                }
            }
        }
        return 0;
    }

    long long maxFlow(int source, int sink) {
        long long total = 0;
        while (bfs(source, sink)) {
            std::fill(ptr.begin(), ptr.end(), 0);
            while (int got = dfs(source, sink, INT_MAX)) total += got;
        }
        return total;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type dinicEdge struct{ to, cap, rev int }

type Dinic struct {
	adj   [][]dinicEdge
	level []int
	ptr   []int
}

func NewDinic(n int) *Dinic {
	return &Dinic{adj: make([][]dinicEdge, n), level: make([]int, n), ptr: make([]int, n)}
}

func (d *Dinic) AddEdge(u, v, cap int) {
	d.adj[u] = append(d.adj[u], dinicEdge{v, cap, len(d.adj[v])})
	d.adj[v] = append(d.adj[v], dinicEdge{u, 0, len(d.adj[u]) - 1})
}

func (d *Dinic) bfs(source, sink int) bool {
	for i := range d.level {
		d.level[i] = -1
	}
	d.level[source] = 0
	q := []int{source}
	for len(q) > 0 {
		u := q[0]
		q = q[1:]
		for _, e := range d.adj[u] {
			if e.cap > 0 && d.level[e.to] == -1 {
				d.level[e.to] = d.level[u] + 1
				q = append(q, e.to)
			}
		}
	}
	return d.level[sink] != -1
}

func (d *Dinic) dfs(u, sink, pushed int) int {
	if u == sink || pushed == 0 {
		return pushed
	}
	for ; d.ptr[u] < len(d.adj[u]); d.ptr[u]++ {
		e := &d.adj[u][d.ptr[u]]
		if e.cap > 0 && d.level[e.to] == d.level[u]+1 {
			nextPush := pushed
			if e.cap < nextPush {
				nextPush = e.cap
			}
			if got := d.dfs(e.to, sink, nextPush); got > 0 {
				e.cap -= got
				d.adj[e.to][e.rev].cap += got
				return got
			}
		}
	}
	return 0
}

func (d *Dinic) MaxFlow(source, sink int) int {
	total := 0
	for d.bfs(source, sink) {
		for i := range d.ptr {
			d.ptr[i] = 0
		}
		for {
			got := d.dfs(source, sink, 1<<30)
			if got == 0 {
				break
			}
			total += got
		}
	}
	return total
}
```

</details>


点开运行就能看到，面试官 0 成功分到 2 位候选人、面试官 1 分到 1 位候选人，最大总场次达到理论上限 `3`，而且同一套 Dinic 引擎在 6 节点 CDN 拓扑上同样精准输出 `17`。

## 网络流高阶变种与下一步学习路线

走到这一步，你已经把图论里最硬核的连通性、二分图、一笔画与最大流整套高阶谱系全部打通了。想在系统设计或算法竞赛里再进一步，可以顺着三个方向延伸。

第一个方向是**上下界可行流与有源汇上下界最大流**。当每条管道不仅有容量上限，还规定了「每天至少流过下限 `lower` 吨水」时，先让每条边强制流过 `lower`，再用虚拟源汇点平衡各节点的盈亏差额，就能无缝归约回今天写的 Edmonds-Karp 或 Dinic。

第二个方向是**最小费用最大流（MCMF）**。给每条边再挂一个单位流量费用 `cost`，把 BFS 换成带势能修正的 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [SPFA](https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，就能解决「在送满最大流的同时总运费最低」的物流与派单难题。

第三个方向是**点不相交路径与最小路径覆盖**。把每个中间点拆成入点和出点并连一条容量为 `1` 的限流边，就能求一张有向图里最多能同时找出多少条互不经过相同中转站的独立安全通道。

接下来推荐沿着这条巩固路线完成收官串联。

第一步对照重温 [Ford-Fulkerson 最大流](https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [二分图判定与匹配](https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把「残量反悔边」「最大流最小割」「超级源汇点配额建模」三条主线彻底融会贯通。

第二步顺手刷一遍站内的 [腐烂的橘子](https://algo.codefather.cn/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固多源 BFS 层序扩散手感，再挑战下方关联的 LeetCode 1820、1349 和 2123，亲手用网络流或匹配思维拿下高阶图论难题。

## 配套 LeetCode 真题

- [#1820 最多邀请的个数](https://leetcode.cn/problems/maximum-number-of-accepted-invitations/) (Medium)
- [#1349 参加考试的最大学生数](https://leetcode.cn/problems/maximum-students-taking-exam/) (Hard)
- [#2123 使矩阵中的 1 互不相邻的最小操作数](https://leetcode.cn/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/) (Hard)
- [#2850 将石头分散到网格图的最少移动次数](https://leetcode.cn/problems/minimum-moves-to-spread-stones-over-grid/) (Medium)

## 常见问题 (FAQ)

**Q: 面试手写最大流时，应该写 Edmonds-Karp 还是 Dinic？**

绝大多数面试和中小规模工程问题（顶点数 V 在几百以内）直接写 Edmonds-Karp 最稳妥，BFS 加反向边更新不到 40 行，现场极难出 Bug；如果面试官进一步追问高并发大图如何优化，或者你正在打算法竞赛面对数千节点网络，再顺势升级到 Dinic 分层图配当前弧优化。

**Q: Edmonds-Karp 每次选的是「跳数最少」的路，为什么不选「瓶颈容量最大」的路？**

其实「每次选瓶颈容量最大的路（Fattest Path / 类似 Dijkstra 优先队列）」也是一条合法路线，时间复杂度是 O(E² log C_max · log V)，属于弱多项式；而 Edmonds-Karp 用极简的无权 BFS 选最少跳数，连优先队列都不需要，还能拿到与容量数值完全无关的强多项式 O(V E²) 保证。

**Q: 跑完 Edmonds-Karp 之后，怎么还原出每条原始边实际流过了多少流量，或者二分图里具体谁匹配了谁？**

正向边最初的搭档反向边容量是 0，每往正向边推送 1 单位流，反向边残量就加 1；每退回 1 单位流，反向边残量就减 1。因此停机后，每条正向边的「净实际流量」正好等于它配对反向边当前的残量 adj[e.to][e.rev].cap（或者 origCap - e.cap）！在二分图里，只要看到左到右的边对应反向边残量等于 1，就说明这一对成功匹配了。

**Q: 如果图里存在原本就双向通行的无向边，在 Edmonds-Karp 里需要拆成两条边吗？**

不需要建四条边，只需在 addUndirectedEdge(u, v, cap) 里把正向边 u→v 和搭档反向边 v→u 的初始容量**同时设为 cap** 即可。无论水流从哪边流向哪边，都会自动扣减当方向余量并增加反方向退流额度，完美符合无向管网物理规律。

**Q: Dinic 算法里的「当前弧优化（ptr 数组）」到底省掉了什么重复计算？**

在同一个分层图阶段里，如果从顶点 u 出发的第 k 条边已经被某次 DFS 彻底榨干或确认通向死胡同，在本阶段剩余 DFS 中它绝不可能再流出任何正流量。用 ptr[u] 记住当前扫描进度，下次再回到 u 时直接从 ptr[u] 接着往后扫，保证单阶段内每条废边只被跳过一次，把单阶段阻塞流复杂度锁死在 O(V E)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

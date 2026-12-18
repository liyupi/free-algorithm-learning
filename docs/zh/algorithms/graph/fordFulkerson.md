# Ford-Fulkerson 最大流 (Ford-Fulkerson Max Flow)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Ford-Fulkerson 方法是求解网络最大流问题的奠基框架，目标是在每条有向边都带有容量上限的管网里，算出从源点 S 到汇点 T 最多能同时输送多少流量。它通过在残量网络里反复寻找增广路径并推送瓶颈流量，同时给每条正向边配对一条反向「反悔边」，确保早期选错的贪心路径随时能被后续流量自动撤回重排。

它最核心的价值在于建立了「残量网络 + 增广路径 + 最大流最小割定理」这套网络流底层世界观；明显短板在于它只规定了框架却没限制寻路策略，如果直接用普通 DFS 找路，在极端容量比例下时间复杂度会退化到依赖最大流数值的 O(E · |f*|)。

跨机房 CDN 带宽规划、计算机视觉图像前景背景分割（Graph Cut）、最大权闭合子图收益筛选以及多仓供应链调拨，底层都离不开网络流与最小割建模。初学者最先要记牢的直觉就是「反向边并不代表现实里多修了一根倒流水管，它本质上是给算法准备的一张随时撤回正向旧流量的反悔券」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E · |f*|)` | `O(V + E)` | `O(E · |f*|)` |

![Ford-Fulkerson 最大流 Whiteboard Diagram](../../../../assets/whiteboard/fordFulkerson-zh.jpg)

## 给农田供水管网算最大流量

夏天抗旱，鱼皮老家要把水库（源点 `S`）里的水通过一套单向供水管网抽到山脚的蓄水池（汇点 `T`）。管网里每段水管粗细不同，各有每秒最大过水量，也就是**容量（Capacity）**。

水在管网里流动必须守住两条物理底线。一条是**容量限制**，任何一段管子里的实际流量都不能超过它的管径上限；另一条是**流量守恒**，除了发水的源点 `S` 和收水的汇点 `T` 之外，中间任意一个三通接头每秒流进去多少水，就必须一滴不差地流出去多少水，既不能凭空造水也不能原地漏水。

问题是，这套管网每秒最多能往蓄水池 `T` 送进多少吨水？这就是图论里大名鼎鼎的**最大流问题（Maximum Flow）**。

## 为什么朴素贪心会卡死，反向「反悔边」有多天才

新手碰到最大流，第一反应往往非常直白，随便找一条从 `S` 到 `T` 还没灌满的路，按沿途最细那根管子（瓶颈容量）灌水进去，反复找路直到找不到为止。

![无反向边时走错斜边直接卡死在 10，引入反向反悔边后自动抵消斜边重排得满分 20](../../../../assets/whiteboard/fordFulkerson-reverse-regret-zh.jpg)

咱们立刻拿一张 4 节点的菱形管网来试试这招，看看它怎么当场翻车。假设源点 `S(0)` 连向 `A(1)` 和 `B(2)`，`A` 和 `B` 各自连向汇点 `T(3)`，另外 `A` 到 `B` 之间还斜着架了一根连接管，5 条水管的容量全都是 `10`。

明眼人扫一眼就知道，上面走 `S → A → T` 送 `10` 吨、下面走 `S → B → T` 送 `10` 吨，整套管网的真实最大流稳稳是 `20`。

可坏就坏在第一趟找路运气不好！假如朴素贪心第一趟误选了斜穿中间的 Z 字路 `S → A → B → T`，一口气灌了 `10` 吨水进去。这一灌完，`S → A`、`A → B`、`B → T` 三条管子全塞满了（剩余容量归 `0`）。现在回头看剩下的半截空管子，`S → B` 还空着 `10`，`A → T` 也空着 `10`，偏偏中间没有正向边能把 `B` 连回 `A`，朴素贪心原地傻眼，错把 `10` 当成了最终答案！

1956 年 Ford 和 Fulkerson 给出了堪称算法史上最精妙的破局设计，叫做**残量网络（Residual Graph）与反向边（Reverse Edge）**。

规矩只有两句话。在残量网络里，每当我们顺着正向边 `u → v` 推送了 `flow` 单位流量时，一方面把正向剩余容量减去 `flow`，另一方面**同步给一条虚拟的反向边 `v → u` 加上 `flow` 的剩余容量**！

这条反向边压根儿不是在现实里新修了一根倒流的水管，它本质上是一张**「反悔券」**，代表你之前往 `u → v` 多送了 `flow` 吨水，待会儿要是后悔了，可以沿着 `v → u` 把这股水流顶回去退单！

回到刚才卡死在 `10` 吨的菱形管网，因为我们刚刚沿 `A → B` 灌了 `10` 吨，反向反悔边 `B → A` 自动攒出了 `10` 吨额度！第二趟找路时，算法顺着 `S → B → A → T` 惊喜地摸到了一条剩余容量全是 `10` 的**增广路径（Augmenting Path）**！沿着这条路再推 `10` 吨进去，`B → A` 这股反向流量刚好把之前误灌在 `A → B` 上的 `10` 吨正向水流彻底抵消归零，等效于把水流自动重排成了 `S → A → T (10)` 和 `S → B → T (10)`，总流量稳稳从 `10` 跃升到全局最优 `20`！

**残量网络里的反向边赋予了贪心算法「反悔重来」的超能力，不管第一趟路选得多歪，只要不断找增广路就能稳稳修正到全局最大流。**

## 一步步手算残量网络与最大流最小割

我们把上面 4 节点菱形管网 `S(0), A(1), B(2), T(3)` 的完整推演摆进表格，盯紧正向边与反向边是怎么一减一加互相抵消的。

| 轮次 | 寻找到的增广路径 | 路径瓶颈流量 | 残量网络边更新（正边减 / 反边加） | 累计最大流 |
| --- | --- | --- | --- | --- |
| 初始 | — | — | `0→1, 0→2, 1→2, 1→3, 2→3` 均为 `10`，反边均为 `0` | `0` |
| 第 1 趟 | `0 → 1 → 2 → 3` | `10` | `0→1, 1→2, 2→3` 归 `0`；反边 `1→0, 2→1, 3→2` 增至 `10` | `10` |
| 第 2 趟 | `0 → 2 → 1 → 3`（走反边 `2→1`！） | `10` | `0→2, 2→1, 1→3` 归 `0`；`1→2` 恢复回 `10`，`2→0, 3→1` 增至 `10` | `20` |
| 第 3 趟 | 残量网络里 `0` 无法抵达 `3` | `0`（终止） | 从 `0` 出发仅能到达 `{0}`，割边为 `(0,1)` 与 `(0,2)` | `20` |

顺着第 3 趟终止状态，我们还能一眼悟透网络流最核心的基石，**最大流最小割定理（Max-Flow Min-Cut Theorem）**。

当残量网络里彻底找不到从 `S` 到 `T` 的增广路径时，咱们从 `S` 出发只沿着「剩余容量大于 `0` 的边」跑一次遍历，能碰到的所有点收进集合 $A$，碰不到的剩下全部点收进集合 $B$。那么 $A$ 和 $B$ 之间所有从 $A$ 指向 $B$ 的原图正向边，此刻必然全部**彻底灌满（残量归 0）**，而且总容量之和**严格等于当前算出来的最大流**！

这一下子办成了两件大事。第一，它用铁证说明绝不可能再挤出比 `20` 更大的流量，证明了 Ford-Fulkerson 只要停下来就一定拿到全局最优解；第二，它白送给我们一套提取**最小割（拆断整张网络代价最小的瓶颈边集合）**的现成算法。

## 为什么普通 DFS 版会掉进百万次迭代陷阱

理解了反悔边和最小割之后，有一处关键边界必须牢记。Ford-Fulkerson 严格来说是一种**方法框架（Method）**，它只规定了「在残量网络上找增广路并推流」，并没有限定你必须用什么算法去找路。

![外边 100 万配中边 1 引发朴素 DFS 两百万次振荡，停机时的最小割清晰切分可达集与不可达集](../../../../assets/whiteboard/fordFulkerson-dfs-trap-mincut-zh.jpg)

如果你直接套用朴素 [DFS](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 找路，在整数容量下每趟至少能推 `1` 单位流，总轮数最多 $|f^*|$ 次，每次 DFS 扫边 $O(E)$，总时间复杂度是 $O(E \cdot |f^*|)$。

听起来好像还行？咱们把刚才菱形管网的容量稍微改一下就能把它整崩溃！把四周 `S→A`、`S→B`、`A→T`、`B→T` 的容量改成 `1,000,000`，唯独把中间斜边 `A→B` 的容量改成可怜的 `1`。

要是倒霉的 DFS 每次偏偏走中间那条容量为 `1` 的细管子，第一趟走 `S → A → B → T` 推流 `1`，第二趟走反向边 `S → B → A → T` 推流 `1`，接下来就在 `A ↔ B` 这根细管子上像钟摆一样反复横跳整整 **200 万趟**才算完！如果容量是无理实数，任意顺序 DFS 甚至可能永远停不下来。

怎么破解这个大坑？业界有两条经典升级路。第一条是在 Ford-Fulkerson 框架里引入**容量缩放（Capacity Scaling）**，先只走剩余容量 $\ge \Delta$ 的粗水管，把 `1,000,000` 级的大流一口气推完，再逐次把阈值 $\Delta$ 减半，时间立刻压成 $O(E^2 \log C_{\max})$；第二条则更干脆，直接把 DFS 换成 [Edmonds-Karp 最大流](https://algo.codefather.cn/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的 BFS 最短增广路，把时间彻底锁死在跟容量大小毫无关系的 $O(V E^2)$！

| 最大流实现路线 | 增广路选择策略 | 时间复杂度 | 是否惧怕超大边权 |
| --- | --- | --- | --- |
| 朴素 Ford-Fulkerson（DFS） | 任意深度优先可行路 | $O(E \cdot |f^*|)$ | 极怕（`10^6` 对 `1` 会卡死） |
| 容量缩放 Ford-Fulkerson | 只走残量 $\ge \Delta$ 的宽管 | $O(E^2 \log C_{\max})$ | 不怕（按位缩放，2 步秒杀） |
| Edmonds-Karp（BFS） | 边数最少的短增广路 | $O(V E^2)$ | 完全不怕（强多项式保证） |
| Dinic 算法 | BFS 分层图 + 多路阻塞流 | $O(V^2 E)$ | 完全不怕（竞赛与工程主力） |

## 真实工程里最大流与最小割都在干什么

网络流之所以被称为图论算法里的「瑞士军刀」，是因为大量表面上跟水管毫不相干的决策难题，转成最大流或最小割后竟然都能迎刃而解。

在大型互联网基础设施的**CDN 跨机房带宽调度与容灾评估**里，运维把各机房专线带宽建成容量网络，跑一遍最大流即可测出跨地域传输的极限吞吐峰值，而随手提取出来的「最小割边集」正好对应整张骨干网最先打满的瓶颈光纤，精准指导下一季度该给哪段专线扩容。

在计算机视觉与图像编辑软件的**前景/背景自动抠图（Graph Cut / GrabCut）**里，算法把整张照片的每个像素建成节点，像素归属前景的概率连向源点 `S`，归属背景的概率连向汇点 `T`，相邻像素颜色越相近连边容量越大（表示尽量别把同色块切开）。跑完最大流取最小割，割线会精准沿着物体轮廓游走，一键把主体和背景切得干干净净。

在企业项目组合筛选与研发排期里的**最大权闭合子图（Project Selection）**问题上，比如一批能赚钱的业务功能各自依赖若干项要花钱投入的底层基建模块，到底挑哪几项功能上线净赚最多？把正收益功能连源点、成本基建连汇点、依赖关系连无穷大容量边，净收益上限直接等于「全部正收益之和减去最小割」！

在供应链物流调拨、航空机组排班与体育赛事晋级判定（Baseball Elimination）里，工程师也频繁通过增加超级源点和超级汇点，瞬间算出多个工厂产能能否在各条公路运力限制下满足全部区域门店的供货缺口。

## 最大流和最短路径、Edmonds-Karp 怎么分清

新手常把两个概念放一起对比，先搞清 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和最大流的差别。最短路径是在乎「只派一辆车从起点开到终点，挑哪条单线花费最少」，每条边衡量的是距离或时间；最大流是在乎「把所有平行道路同时塞满车，整张路网单位时间总共能送走多少辆车」，每条边衡量的是通行容量上限。

再理清 Ford-Fulkerson 与 [Edmonds-Karp 最大流](https://algo.codefather.cn/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的关系。两者共享同一套残量网络与反向反悔边骨架，Ford-Fulkerson 是上位通用方法论（常以 DFS 教学展示），而 Edmonds-Karp 是规定必须用 BFS 找最少跳数增广路的强多项式特化版本。

## 动手实现 DFS 残量网络与容量缩放加最小割提取

下面分两步亲手写透最大流核心代码。第一段用优雅的「邻接表成对反向边索引」实现标准 DFS Ford-Fulkerson，并把菱形管网的反悔重排过程清晰打印出来；第二段升级为**容量缩放版 + 最小割提取**，现场验证它两步秒杀 `1,000,000` 对 `1` 的经典陷阱并核对最大流等于最小割。

### 1、基础 DFS 版 Ford-Fulkerson（邻接表成对反向边写法）

工业和竞赛代码里极少用 $V \times V$ 邻接矩阵存网络流，因为稀疏图太占空间且难以处理两点间多条平行边。推荐在邻接表里给每条正向边存一个指向搭档反向边的下标 `rev`，添加有向边 `u → v (cap)` 时，同步往 `adj[v]` 里插一条初始容量为 `0` 的反向边 `v → u`，修改流量的两行代码干净利落。

#### 💻 Ford-Fulkerson 残量网络 DFS 基础版（成对反向边）

<details open>
<summary><b>Python</b></summary>

```python
class FordFulkerson:
    def __init__(self, n: int) -> None:
        self.n = n
        self.adj: list[list[list[int]]] = [[] for _ in range(n)]

    def add_edge(self, u: int, v: int, cap: int) -> None:
        fwd = [v, cap, len(self.adj[v])]
        rev = [u, 0, len(self.adj[u])]
        self.adj[u].append(fwd)
        self.adj[v].append(rev)

    def max_flow(self, source: int, sink: int) -> int:
        total = 0
        seen = [0] * self.n
        stamp = 0

        def dfs(u: int, pushed: int) -> int:
            if u == sink:
                return pushed
            seen[u] = stamp
            for e in self.adj[u]:
                to, cap, rev = e
                if cap > 0 and seen[to] != stamp:
                    got = dfs(to, min(pushed, cap))
                    if got > 0:
                        e[1] -= got
                        self.adj[to][rev][1] += got
                        return got
            return 0

        while True:
            stamp += 1
            pushed = dfs(source, 10**18)
            if pushed == 0:
                break
            total += pushed
        return total


if __name__ == "__main__":
    g = FordFulkerson(4)
    for u, v, c in [(0, 1, 10), (1, 2, 10), (2, 3, 10), (0, 2, 10), (1, 3, 10)]:
        g.add_edge(u, v, c)
    assert g.max_flow(0, 3) == 20
    print("✅ Ford-Fulkerson DFS max flow passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class FordFulkersonNetwork {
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
    const seen = new Array(this.n).fill(0);
    let stamp = 0;

    const dfs = (u, pushed, path) => {
      if (u === sink) return pushed;
      seen[u] = stamp;
      for (const e of this.adj[u]) {
        if (e.cap > 0 && seen[e.to] !== stamp) {
          path.push(e.to);
          const got = dfs(e.to, Math.min(pushed, e.cap), path);
          if (got > 0) {
            e.cap -= got;
            this.adj[e.to][e.rev].cap += got;
            return got;
          }
          path.pop();
        }
      }
      return 0;
    };

    const logs = [];
    while (true) {
      stamp++;
      const path = [source];
      const pushed = dfs(source, Infinity, path);
      if (pushed === 0) break;
      totalFlow += pushed;
      logs.push(path.join("->") + " (+" + pushed + ")");
    }
    return { totalFlow, logs };
  }
}

// 经典菱形反悔测试：故意先加斜边 1->2，迫使 DFS 第一趟走弯路 0->1->2->3
const g = new FordFulkersonNetwork(4);
g.addEdge(0, 1, 10);
g.addEdge(1, 2, 10);
g.addEdge(2, 3, 10);
g.addEdge(0, 2, 10);
g.addEdge(1, 3, 10);

const res = g.maxFlow(0, 3);
console.log("增广轨迹:", JSON.stringify(res.logs));
console.log("菱形管网最大流:", res.totalFlow);

const ok = res.totalFlow === 20 && res.logs.length === 2;
console.log(ok ? "✅ Ford-Fulkerson 反向反悔边最大流自测通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface FlowEdge {
  to: number;
  cap: number;
  rev: number;
}

export class FordFulkersonNetwork {
  private adj: FlowEdge[][];

  constructor(private readonly n: number) {
    this.adj = Array.from({ length: n }, () => []);
  }

  addEdge(u: number, v: number, cap: number): void {
    const fwd: FlowEdge = { to: v, cap, rev: this.adj[v].length };
    const rev: FlowEdge = { to: u, cap: 0, rev: this.adj[u].length };
    this.adj[u].push(fwd);
    this.adj[v].push(rev);
  }

  maxFlow(source: number, sink: number): number {
    let total = 0;
    const seen = new Int32Array(this.n);
    let stamp = 0;

    const dfs = (u: number, pushed: number): number => {
      if (u === sink) return pushed;
      seen[u] = stamp;
      for (const e of this.adj[u]) {
        if (e.cap > 0 && seen[e.to] !== stamp) {
          const got = dfs(e.to, Math.min(pushed, e.cap));
          if (got > 0) {
            e.cap -= got;
            this.adj[e.to][e.rev].cap += got;
            return got;
          }
        }
      }
      return 0;
    };

    while (true) {
      stamp++;
      const pushed = dfs(source, Number.MAX_SAFE_INTEGER);
      if (pushed === 0) break;
      total += pushed;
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

public class FordFulkerson {
    static class Edge {
        int to, cap, rev;
        Edge(int to, int cap, int rev) { this.to = to; this.cap = cap; this.rev = rev; }
    }

    private final List<Edge>[] adj;
    private final int[] seen;
    private int stamp = 0;

    @SuppressWarnings("unchecked")
    public FordFulkerson(int n) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        seen = new int[n];
    }

    public void addEdge(int u, int v, int cap) {
        Edge fwd = new Edge(v, cap, adj[v].size());
        Edge rev = new Edge(u, 0, adj[u].size());
        adj[u].add(fwd);
        adj[v].add(rev);
    }

    public int maxFlow(int source, int sink) {
        int total = 0;
        while (true) {
            stamp++;
            int pushed = dfs(source, sink, Integer.MAX_VALUE);
            if (pushed == 0) break;
            total += pushed;
        }
        return total;
    }

    private int dfs(int u, int sink, int pushed) {
        if (u == sink) return pushed;
        seen[u] = stamp;
        for (Edge e : adj[u]) {
            if (e.cap > 0 && seen[e.to] != stamp) {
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
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <climits>
#include <vector>

struct FordFulkerson {
    struct Edge { int to, cap, rev; };
    std::vector<std::vector<Edge>> adj;
    std::vector<int> seen;
    int stamp = 0;

    explicit FordFulkerson(int n) : adj(n), seen(n, 0) {}

    void addEdge(int u, int v, int cap) {
        adj[u].push_back({v, cap, (int)adj[v].size()});
        adj[v].push_back({u, 0, (int)adj[u].size() - 1});
    }

    int dfs(int u, int sink, int pushed) {
        if (u == sink) return pushed;
        seen[u] = stamp;
        for (auto& e : adj[u]) {
            if (e.cap > 0 && seen[e.to] != stamp) {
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

    int maxFlow(int source, int sink) {
        int total = 0;
        while (true) {
            stamp++;
            int pushed = dfs(source, sink, INT_MAX);
            if (pushed == 0) break;
            total += pushed;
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

type flowEdge struct{ to, cap, rev int }

type FordFulkerson struct {
	adj   [][]flowEdge
	seen  []int
	stamp int
}

func NewFordFulkerson(n int) *FordFulkerson {
	return &FordFulkerson{adj: make([][]flowEdge, n), seen: make([]int, n)}
}

func (f *FordFulkerson) AddEdge(u, v, cap int) {
	f.adj[u] = append(f.adj[u], flowEdge{v, cap, len(f.adj[v])})
	f.adj[v] = append(f.adj[v], flowEdge{u, 0, len(f.adj[u]) - 1})
}

func (f *FordFulkerson) dfs(u, sink, pushed int) int {
	if u == sink {
		return pushed
	}
	f.seen[u] = f.stamp
	for i := range f.adj[u] {
		e := &f.adj[u][i]
		if e.cap > 0 && f.seen[e.to] != f.stamp {
			nextPush := pushed
			if e.cap < nextPush {
				nextPush = e.cap
			}
			if got := f.dfs(e.to, sink, nextPush); got > 0 {
				e.cap -= got
				f.adj[e.to][e.rev].cap += got
				return got
			}
		}
	}
	return 0
}

func (f *FordFulkerson) MaxFlow(source, sink int) int {
	total := 0
	for {
		f.stamp++
		pushed := f.dfs(source, sink, 1<<30)
		if pushed == 0 {
			break
		}
		total += pushed
	}
	return total
}
```

</details>


### 2、容量缩放破解陷阱与最小割集合提取

为了同时治好 DFS 的超大边权摆动陷阱并把最大流最小割定理落地成可用工具，我们给增广 DFS 加上一个当前流量下限 `minCap`，让 `delta` 从不大于最大边权的 2 的幂开始逐轮折半；跑完最大流后再从源点沿正残量边做一遍遍历，自动吐出精确的最小割点集与割边列表。

#### 💻 容量缩放 Ford-Fulkerson（防卡死）与最小割提取

<details open>
<summary><b>Python</b></summary>

```python
class ScalingMaxFlow:
    def __init__(self, n: int) -> None:
        self.n = n
        self.adj: list[list[list[int]]] = [[] for _ in range(n)]
        self.max_cap = 0

    def add_edge(self, u: int, v: int, cap: int) -> None:
        self.max_cap = max(self.max_cap, cap)
        self.adj[u].append([v, cap, cap, len(self.adj[v])])
        self.adj[v].append([u, 0, 0, len(self.adj[u]) - 1])

    def solve_with_min_cut(self, source: int, sink: int):
        total = 0
        augments = 0
        seen = [0] * self.n
        stamp = 0
        delta = 1
        while delta * 2 <= self.max_cap:
            delta *= 2

        def dfs(u: int, pushed: int, min_cap: int) -> int:
            if u == sink:
                return pushed
            seen[u] = stamp
            for e in self.adj[u]:
                to, cap, _, rev = e
                if cap >= min_cap and seen[to] != stamp:
                    got = dfs(to, min(pushed, cap), min_cap)
                    if got > 0:
                        e[1] -= got
                        self.adj[to][rev][1] += got
                        return got
            return 0

        while delta >= 1:
            while True:
                stamp += 1
                got = dfs(source, 10**18, delta)
                if got == 0:
                    break
                total += got
                augments += 1
            delta //= 2

        reach = [False] * self.n
        stack = [source]
        reach[source] = True
        while stack:
            u = stack.pop()
            for to, cap, _, _ in self.adj[u]:
                if cap > 0 and not reach[to]:
                    reach[to] = True
                    stack.append(to)

        cut_edges = [
            (u, to, orig)
            for u in range(self.n)
            if reach[u]
            for to, _, orig, _ in self.adj[u]
            if orig > 0 and not reach[to]
        ]
        return total, augments, cut_edges


if __name__ == "__main__":
    g = ScalingMaxFlow(4)
    for u, v, c in [(0,1,1000000),(1,2,1),(2,3,1000000),(0,2,1000000),(1,3,1000000)]:
        g.add_edge(u, v, c)
    flow, cnt, cuts = g.solve_with_min_cut(0, 3)
    assert flow == 2000000 and cnt == 2 and sum(c for _, _, c in cuts) == flow
    print("✅ Capacity-scaling Ford-Fulkerson & Min-Cut passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ScalingMaxFlow {
  constructor(n) {
    this.n = n;
    this.adj = Array.from({ length: n }, () => []);
    this.maxCap = 0;
  }

  addEdge(u, v, cap) {
    this.maxCap = Math.max(this.maxCap, cap);
    const fwd = { to: v, cap, origCap: cap, rev: this.adj[v].length };
    const rev = { to: u, cap: 0, origCap: 0, rev: this.adj[u].length };
    this.adj[u].push(fwd);
    this.adj[v].push(rev);
  }

  solveWithMinCut(source, sink) {
    let totalFlow = 0;
    let augmentCount = 0;
    const seen = new Array(this.n).fill(0);
    let stamp = 0;

    // 找不超过 maxCap 的最大 2 的幂作为初始流量门槛 delta
    let delta = 1;
    while (delta * 2 <= this.maxCap) delta *= 2;

    const dfs = (u, pushed, minCap) => {
      if (u === sink) return pushed;
      seen[u] = stamp;
      for (const e of this.adj[u]) {
        if (e.cap >= minCap && seen[e.to] !== stamp) {
          const got = dfs(e.to, Math.min(pushed, e.cap), minCap);
          if (got > 0) {
            e.cap -= got;
            this.adj[e.to][e.rev].cap += got;
            return got;
          }
        }
      }
      return 0;
    };

    while (delta >= 1) {
      while (true) {
        stamp++;
        const pushed = dfs(source, Infinity, delta);
        if (pushed === 0) break;
        totalFlow += pushed;
        augmentCount++;
      }
      delta = Math.floor(delta / 2);
    }

    // 残量网络从源点遍历，找出可达集 A 与精确最小割边
    const reachable = new Array(this.n).fill(false);
    const stack = [source];
    reachable[source] = true;
    while (stack.length > 0) {
      const u = stack.pop();
      for (const e of this.adj[u]) {
        if (e.cap > 0 && !reachable[e.to]) {
          reachable[e.to] = true;
          stack.push(e.to);
        }
      }
    }

    const cutEdges = [];
    let cutCapacity = 0;
    for (let u = 0; u < this.n; u++) {
      if (!reachable[u]) continue;
      for (const e of this.adj[u]) {
        if (e.origCap > 0 && !reachable[e.to]) {
          cutEdges.push([u, e.to, e.origCap]);
          cutCapacity += e.origCap;
        }
      }
    }
    return { totalFlow, augmentCount, cutEdges, cutCapacity };
  }
}

// 经典抗 DFS 陷阱：外边 1,000,000，中间细边 1
const trap = new ScalingMaxFlow(4);
trap.addEdge(0, 1, 1000000);
trap.addEdge(1, 2, 1);
trap.addEdge(2, 3, 1000000);
trap.addEdge(0, 2, 1000000);
trap.addEdge(1, 3, 1000000);

const res = trap.solveWithMinCut(0, 3);
console.log("最大流:", res.totalFlow, "增广次数:", res.augmentCount);
console.log("最小割边:", JSON.stringify(res.cutEdges), "割容量:", res.cutCapacity);

const ok =
  res.totalFlow === 2000000 &&
  res.augmentCount === 2 &&
  res.cutCapacity === res.totalFlow;
console.log(ok ? "✅ 容量缩放防卡死与最小割校验全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface CapEdge {
  to: number;
  cap: number;
  origCap: number;
  rev: number;
}

export class ScalingMaxFlow {
  private adj: CapEdge[][];
  private maxCap = 0;

  constructor(private readonly n: number) {
    this.adj = Array.from({ length: n }, () => []);
  }

  addEdge(u: number, v: number, cap: number): void {
    if (cap > this.maxCap) this.maxCap = cap;
    this.adj[u].push({ to: v, cap, origCap: cap, rev: this.adj[v].length });
    this.adj[v].push({ to: u, cap: 0, origCap: 0, rev: this.adj[u].length - 1 });
  }

  solveWithMinCut(source: number, sink: number) {
    let totalFlow = 0;
    const seen = new Int32Array(this.n);
    let stamp = 0;
    let delta = 1;
    while (delta * 2 <= this.maxCap) delta *= 2;

    const dfs = (u: number, pushed: number, minCap: number): number => {
      if (u === sink) return pushed;
      seen[u] = stamp;
      for (const e of this.adj[u]) {
        if (e.cap >= minCap && seen[e.to] !== stamp) {
          const got = dfs(e.to, Math.min(pushed, e.cap), minCap);
          if (got > 0) {
            e.cap -= got;
            this.adj[e.to][e.rev].cap += got;
            return got;
          }
        }
      }
      return 0;
    };

    while (delta >= 1) {
      while (true) {
        stamp++;
        const pushed = dfs(source, Number.MAX_SAFE_INTEGER, delta);
        if (pushed === 0) break;
        totalFlow += pushed;
      }
      delta >>= 1;
    }

    const reach = new Uint8Array(this.n);
    const st: number[] = [source];
    reach[source] = 1;
    while (st.length > 0) {
      const u = st.pop()!;
      for (const e of this.adj[u]) {
        if (e.cap > 0 && !reach[e.to]) {
          reach[e.to] = 1;
          st.push(e.to);
        }
      }
    }

    const cutEdges: [number, number, number][] = [];
    for (let u = 0; u < this.n; u++) {
      if (!reach[u]) continue;
      for (const e of this.adj[u]) {
        if (e.origCap > 0 && !reach[e.to]) cutEdges.push([u, e.to, e.origCap]);
      }
    }
    return { totalFlow, cutEdges };
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class ScalingMaxFlow {
    static class Edge {
        int to, cap, origCap, rev;
        Edge(int to, int cap, int origCap, int rev) {
            this.to = to; this.cap = cap; this.origCap = origCap; this.rev = rev;
        }
    }

    private final List<Edge>[] adj;
    private final int[] seen;
    private int stamp = 0, maxCap = 0;

    @SuppressWarnings("unchecked")
    public ScalingMaxFlow(int n) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        seen = new int[n];
    }

    public void addEdge(int u, int v, int cap) {
        maxCap = Math.max(maxCap, cap);
        adj[u].add(new Edge(v, cap, cap, adj[v].size()));
        adj[v].add(new Edge(u, 0, 0, adj[u].size() - 1));
    }

    public int maxFlow(int source, int sink) {
        int total = 0, delta = 1;
        while (delta <= maxCap / 2) delta <<= 1;
        while (delta >= 1) {
            while (true) {
                stamp++;
                int got = dfs(source, sink, Integer.MAX_VALUE, delta);
                if (got == 0) break;
                total += got;
            }
            delta >>= 1;
        }
        return total;
    }

    private int dfs(int u, int sink, int pushed, int minCap) {
        if (u == sink) return pushed;
        seen[u] = stamp;
        for (Edge e : adj[u]) {
            if (e.cap >= minCap && seen[e.to] != stamp) {
                int got = dfs(e.to, sink, Math.min(pushed, e.cap), minCap);
                if (got > 0) {
                    e.cap -= got;
                    adj[e.to].get(e.rev).cap += got;
                    return got;
                }
            }
        }
        return 0;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <climits>
#include <vector>

struct ScalingMaxFlow {
    struct Edge { int to, cap, origCap, rev; };
    std::vector<std::vector<Edge>> adj;
    std::vector<int> seen;
    int stamp = 0, maxCap = 0;

    explicit ScalingMaxFlow(int n) : adj(n), seen(n, 0) {}

    void addEdge(int u, int v, int cap) {
        maxCap = std::max(maxCap, cap);
        adj[u].push_back({v, cap, cap, (int)adj[v].size()});
        adj[v].push_back({u, 0, 0, (int)adj[u].size() - 1});
    }

    int dfs(int u, int sink, int pushed, int minCap) {
        if (u == sink) return pushed;
        seen[u] = stamp;
        for (auto& e : adj[u]) {
            if (e.cap >= minCap && seen[e.to] != stamp) {
                int got = dfs(e.to, sink, std::min(pushed, e.cap), minCap);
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
        int delta = 1;
        while (delta <= maxCap / 2) delta <<= 1;
        while (delta >= 1) {
            while (true) {
                stamp++;
                int got = dfs(source, sink, INT_MAX, delta);
                if (got == 0) break;
                total += got;
            }
            delta >>= 1;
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

type capEdge struct{ to, cap, origCap, rev int }

type ScalingMaxFlow struct {
	adj    [][]capEdge
	seen   []int
	stamp  int
	maxCap int
}

func NewScalingMaxFlow(n int) *ScalingMaxFlow {
	return &ScalingMaxFlow{adj: make([][]capEdge, n), seen: make([]int, n)}
}

func (f *ScalingMaxFlow) AddEdge(u, v, cap int) {
	if cap > f.maxCap {
		f.maxCap = cap
	}
	f.adj[u] = append(f.adj[u], capEdge{v, cap, cap, len(f.adj[v])})
	f.adj[v] = append(f.adj[v], capEdge{u, 0, 0, len(f.adj[u]) - 1})
}

func (f *ScalingMaxFlow) dfs(u, sink, pushed, minCap int) int {
	if u == sink {
		return pushed
	}
	f.seen[u] = f.stamp
	for i := range f.adj[u] {
		e := &f.adj[u][i]
		if e.cap >= minCap && f.seen[e.to] != f.stamp {
			nextPush := pushed
			if e.cap < nextPush {
				nextPush = e.cap
			}
			if got := f.dfs(e.to, sink, nextPush, minCap); got > 0 {
				e.cap -= got
				f.adj[e.to][e.rev].cap += got
				return got
			}
		}
	}
	return 0
}

func (f *ScalingMaxFlow) MaxFlow(source, sink int) int {
	total := 0
	delta := 1
	for delta*2 <= f.maxCap {
		delta *= 2
	}
	for delta >= 1 {
		for {
			f.stamp++
			got := f.dfs(source, sink, 1<<30, delta)
			if got == 0 {
				break
			}
			total += got
		}
		delta /= 2
	}
	return total
}
```

</details>


运行代码就能直观看到，面对 `1,000,000` 对 `1` 的致命陷阱，容量缩放版压根儿不理会容量为 `1` 的细边，仅仅 **2 趟**就把 200 万流量推送完毕，且提取出的最小割边容量总和分毫不差等于最大流！

## 最大流的建模变种与下一步学习路线

吃透残量网络和最小割之后，四个经典建图变形能帮你把 80% 的网络流应用题全部化繁为简。

第一种是**多源点与多汇点归约**。如果有 3 座水库同时供水、4 座蓄水池同时收水，只需在图外新建一个超级源点 `SS` 以 $\infty$ 容量连向 3 座水库，再建一个超级汇点 `TT` 让 4 座蓄水池以 $\infty$ 容量连向它，瞬间还原成单源单汇标准问题。

第二种是**带顶点容量限制的拆点法**。如果某个中转站节点 `v` 本身也有最大吞吐上限 `limit`，把 `v` 拆成入点 `v_in` 和出点 `v_out`，所有入边接 `v_in`、所有出边从 `v_out` 发出，中间连一条容量为 `limit` 的有向边 `v_in → v_out` 即可。

第三种是**无向图最大流**。把一条容量为 `c` 的无向边建成正向容量 `c` 和反向容量同样为 `c` 的对称边对（双向互为搭档），完全无需拆点就能直接跑残量网络。

第四种是**最小费用最大流（MCMF）**。当每条管子不仅有流量上限，每送 1 吨水还要付单价运费时，把寻找增广路换成 [Bellman-Ford](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) / [SPFA](https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或势能优化 Dijkstra 找最便宜的增广路即可。

接下来趁热打铁继续沿着网络流主线推进。

第一步立刻进入下一节 [Edmonds-Karp 最大流](https://algo.codefather.cn/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看把寻路引擎换成 BFS 后，如何在不依赖边权大小的情况下严格证明 $O(V E^2)$ 多项式上界，并进一步认识 Dinic 分层图算法。

第二步回头联动 [二分图判定与匹配](https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲自对照一下匈牙利协商让位和最大流反向边退流在底层逻辑上的高度统一。

第三步如果想先夯实图遍历基础，可以在站内刷一遍 [岛屿数量](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [腐烂的橘子](https://algo.codefather.cn/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再去挑战下方关联的 LeetCode 1820、1349 等匹配与网络流高阶实战题。

## 配套 LeetCode 真题

- [#1820 最多邀请的个数](https://leetcode.cn/problems/maximum-number-of-accepted-invitations/) (Medium)
- [#1349 参加考试的最大学生数](https://leetcode.cn/problems/maximum-students-taking-exam/) (Hard)
- [#2123 使矩阵中的 1 互不相邻的最小操作数](https://leetcode.cn/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/) (Hard)

## 常见问题 (FAQ)

**Q: Ford-Fulkerson 算法和 Edmonds-Karp 算法到底是什么关系？**

Ford-Fulkerson 是上位通用方法框架，核心是「残量网络 + 增广路径 + 反向边」，但不规定怎么找增广路；Edmonds-Karp 是它的具体实现，规定必须用 BFS 找经过边数最少的增广路，从而把复杂度从看运气的 O(E · |f*|) 锁定为强多项式 O(V E²)。

**Q: 如果管网的容量是小数或者无理数，Ford-Fulkerson 还能保证一定终止吗？**

当容量全为整数或有理数时，每次增广至少增加一个固定最小单位，Ford-Fulkerson 必然在有限步内停机。但如果允许无理数容量且使用任意 DFS 选路，数学上已构造出永远不终止、甚至收敛到错误值的病态反例；而改用 BFS（Edmonds-Karp）后即使遇到实数容量也能严格在 O(V E²) 内停机。

**Q: 如果题目给了多个源点和多个汇点，怎么套用单源单汇的最大流模板？**

只需在图外虚拟一个超级源点 SS 和一个超级汇点 TT，从 SS 向每个真实源点连一条容量无穷大的有向边（若某源点有总产能上限则设为该上限），再让每个真实汇点向 TT 连一条容量无穷大的边，随后对 (SS, TT) 直接跑标准最大流即可。

**Q: 为什么网络流代码里常把边存成邻接表里的 { to, cap, rev } 对象，不太推荐用二维矩阵？**

二维矩阵空间固定占 O(V²)，当顶点数上千、边数稀疏时内存和遍历扫描都极慢，而且无法原生区分两点之间的多条平行边。用邻接表存成对边并记录反向边在对方数组里的下标 rev，空间只有 O(V + E)，支持任意重边，增广修改反向边也只要 O(1) 下标定位。

**Q: 容量缩放版 Ford-Fulkerson 相比朴素 DFS 快在哪，实际工程好用吗？**

容量缩放每次只沿着剩余容量不小于阈值 delta 的粗管子推流，每趟把能推送的大块流量先一口气送完，再把 delta 减半，彻底屏蔽了小容量细边来回振荡的陷阱，总复杂度为 O(E² log C_max)。代码只比朴素 DFS 多 6 行，在稀疏大图且边权范围合理时实测速度非常亮眼。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

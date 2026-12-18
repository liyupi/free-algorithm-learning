# Floyd-Warshall 全源最短路 (Floyd-Warshall)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Floyd-Warshall 算法是一套用短短 5 行三重循环动态规划，一次性算出加权图中任意两个顶点之间最短路径的经典算法。它直接建立在二维距离矩阵之上，天然兼容负权边，也能顺手揪出破坏最短路定义的负权环。

它的最大魅力在于代码短得惊人、查询任意两点最短距离都是 $O(1)$ 查表，而代价则是 $O(V^3)$ 时间复杂度和 $O(V^2)$ 空间占用，更适合节点规模在几百以内的稠密核心网络。

云厂商多地域机房延迟探测表、物流干线城市互达运费表、权限依赖传递闭包计算以及外汇套利环检测，底层经常直接请出 Floyd-Warshall。

刚开始接触多源最短路的同学，最先要牢牢刻在脑子里的直觉只有一句，也就是「中转点 $k$ 必须放在最外层循环」。只要想通每轮开放一个新中转站怎么层层放宽路径权限，五重变化都能顺理成章写出来。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V³)` | `O(V²)` | `O(V³)` |

![Floyd-Warshall 全源最短路 Whiteboard Diagram](../../../../assets/whiteboard/floydWarshall-zh.jpg)

## 一张城市高铁换乘表引出的算法

鱼皮最近在给鱼厂十几位小伙伴筹划团建，大家分散在 `4` 座城市，分别是 `0` 号上海、`1` 号南京、`2` 号武汉和 `3` 号广州。如果只看城市之间的直达线路，有些航段票价贵得离谱，甚至根本没有直达车。

可只要允许大家中途在某个城市停下来换乘一趟，情况就完全不一样了。比如从 `0` 号直接去 `3` 号要花 `12` 块钱，但如果先花 `3` 块到 `1` 号，再花 `2` 块到 `2` 号，再花 `4` 块到 `3` 号，整趟绕下来总共只要 `9` 块钱。

现在鱼皮想拿出一张 `4 × 4` 的全员最低票价速查表，让任意两个城市的同事一眼查出彼此之间最省钱的走法。像这种一次算齐**图中任意两点之间最短距离**的问题，在图论里叫做**全源最短路（All-Pairs Shortest Paths）**，而最出名的解法就是 **Floyd-Warshall 算法**。

## 为什么中转点 k 必须放在最外层

很多同学第一次看 Floyd-Warshall 的代码都会愣一下，核心逻辑就三层嵌套循环加一行 `min` 比较，看着怎么这么像随便瞎蒙的暴力枚举？

![中转点 k 放外层按阶段更新子路径成功找到 9，放内层因 dist(0)(2) 尚未算出永久错过](../../../../assets/whiteboard/floydWarshall-k-outer-loop-zh.jpg)

其实它是一套极其严密的动态规划。我们给状态下一个精准定义，记 $dp[k][i][j]$ 表示「从顶点 `i` 出发到顶点 `j`，中途**只允许经过编号在 `0` 到 `k` 范围内的顶点作为中转站**时，能够拿到的最短距离」。

顺着这个定义往下推，当我们把新中转站 `k` 开放给所有路线时，从 `i` 到 `j` 的最优路线只有两种可能。一种是压根不经过 `k`，答案维持上一阶段的结果 $dp[k - 1][i][j]$。另一种是先从 `i` 走到 `k`，再从 `k` 走到 `j`，两段路程都不需要再二次绕经 `k`，总长度就是 $dp[k - 1][i][k] + dp[k - 1][k][j]$。

$$dp[k][i][j] = \min\Big(dp[k - 1][i][j],\; dp[k - 1][i][k] + dp[k - 1][k][j]\Big)$$

更妙的是，只要图里不存在总权值小于 `0` 的负权环，从 `i` 到 `k` 的最短路绝对不会自己兜一圈再回到 `k`，所以第 `k` 阶段计算出来的 `dist[i][k]` 和 `dist[k][j]` 跟第 `k - 1` 阶段完全相等。因此我们可以直接省掉第一维 `k`，把三维数组原地压成一张二维矩阵 `dist[i][j]`，空间复杂度从 $O(V^3)$ 一下子降成 $O(V^2)$。

说到这里，就引出了面试里最爱追问的灵魂拷问，**为什么三重循环必须把中转点 `k` 放在最外层，写成 `i → j → k` 会出什么事？**

咱们别光靠背口诀，直接拿上面那条 `0 → 1 → 2 → 3` 的三跳路线做实验！假设有向边权分别是 `0 → 1` 为 `3`、`1 → 2` 为 `2`、`2 → 3` 为 `4`、直达 `0 → 3` 为 `12`。

如果你不小心写成了 `for i → for j → for k`，程序刚进入 `i = 0, j = 3` 时，会依次拿 `k = 0, 1, 2, 3` 去松弛 `dist[0][3]`。当它试到 `k = 2` 时，程序满怀期待地计算 `dist[0][2] + dist[2][3]`。结果惨案发生了，此时程序压根还没轮到 `i = 0, j = 2` 这一对，`dist[0][2]` 依然还是初始的无穷大 $\infty$！于是 `dist[0][3]` 错失了通过 `2` 中转的唯一机会，直到整个三重循环跑完，它手里攥着的依然是错误的直达价 `12`，压根没发现 `3 + 2 + 4 = 9` 这条多跳捷径。

**把 `k` 放在最外层，本质上是按阶段推进动态规划。只有等允许经过 `{0..k-1}` 的所有子路径全部算准之后，才能用它们安全拼接出经过 `k` 的更长捷径。**

## 手算四城图的三轮松弛变化

光听理论还不够有画面感，我们拿一张带负权边（但没有负权环）的 `4` 节点有向图，亲手跟着 `k = 0, 1, 2, 3` 走一遍二维矩阵的刷新过程。图中的有向边包括 `0 → 1 (3)`、`0 → 3 (12)`、`1 → 2 (2)`、`2 → 3 (4)`、`3 → 1 (-3)`。

| 当前阶段 | 新开放中转点 | 发生松弛的起点与终点 | 松弛前距离 | 松弛后新距离与完整路线 |
| --- | --- | --- | --- | --- |
| 初始矩阵 | 仅直达边 | 主对角线为 `0`，其余无直达边记 $\infty$ | 原始直达边 | `0→3` 暂为 `12`，`0→2` 暂为 $\infty$ |
| `k = 0` | 允许经 `0` | 无入边指向 `0`，矩阵无变化 | 无更新 | 保持原状 |
| `k = 1` | 允许经 `1` | `0→2` 经 `1`；`3→2` 经 `1` | $\infty$ / $\infty$ | `dist[0][2] = 3 + 2 = 5`；`dist[3][2] = -3 + 2 = -1` |
| `k = 2` | 允许经 `2` | `0→3` 经 `2`；`1→3` 经 `2` | `12` / $\infty$ | `dist[0][3] = 5 + 4 = 9`；`dist[1][3] = 2 + 4 = 6` |
| `k = 3` | 允许经 `3` | 检查所有经 `3` 路线 | 均未更短 | `dist[3][3] = 0`，确认无负权环 |

盯着 `k = 1` 和 `k = 2` 这两行看，一切就豁然开朗了。正是因为在 `k = 1` 阶段提前把 `dist[0][2]` 从 $\infty$ 刷成了 `5`，到了 `k = 2` 阶段，`dist[0][3]` 才能立刻借助 `dist[0][2] + dist[2][3] = 5 + 4 = 9` 刷新出正确答案。

顺带也能看出 **Floyd-Warshall 检测负权环的绝招**。如果把上面 `3 → 1` 的权值改成 `-7`，那么走一圈 `1 → 2 → 3 → 1` 总权值是 `2 + 4 - 7 = -1`。算法跑完后，对角线元素 `dist[1][1]` 会从 `0` 跌成负数。只要检查一遍所有 `dist[i][i] < 0`，就能立刻确认图中存在负权环。

## 如何还原路径以及时间空间算账

只算出最短距离数字有时不够，地图导航或者路由表通常还要求你把具体经过了哪些中转城市一步步打印出来。

![借助 next(i)(j) 下一跳路由表链式还原最短路径，并扫主对角线 dist(i)(i) < 0 揪出负权环](../../../../assets/whiteboard/floydWarshall-next-hop-zh.jpg)

在 Floyd-Warshall 里还原路径其实特别顺滑，只要多维护一张同样大小的二维「下一跳路由表」`next[i][j]`。初始化时，凡是 `i` 到 `j` 有直达边，就把 `next[i][j]` 记成 `j`。以后每当发现经由 `k` 绕路更短（`dist[i][k] + dist[k][j] < dist[i][j]`）时，说明从 `i` 去 `j` 应该先跟着去 `k` 的路线迈出第一步，于是顺手执行一句 `next[i][j] = next[i][k]`。

等算法全部跑完，想查从 `u` 到 `v` 的完整路线，只要让指针 `cur = u` 一路顺着 `cur = next[cur][v]` 往前跳，直到跳到 `v` 就把整条路径串齐了，和路由器查下一跳转发表如出一辙。

接下来我们把常见最短路方案放到一张表里，帮你在面试和工程选型时快速拍板。

| 算法方案 | 求解范围 | 能否含负权边 | 时间复杂度 | 空间复杂度 | 最佳适用规模与特征 |
| --- | --- | --- | --- | --- | --- |
| Floyd-Warshall | 全源（任意两点） | 可以（可判负环） | $O(V^3)$ | $O(V^2)$ | `V ≤ 400` 的稠密图、多点高频查表、传递闭包 |
| 跑 `V` 次 Dijkstra | 全源（非负权） | 不行 | $O(V E \log V)$ | $O(V^2)$ | 边权非负的中大型稀疏图 |
| 跑 `V` 次 Bellman-Ford | 全源（可负权） | 可以 | $O(V^2 E)$ | $O(V^2)$ | 边极少但含负权边的小图 |
| Johnson 重赋权算法 | 全源（可负权） | 可以 | $O(V^2 \log V + VE)$ | $O(V^2)$ | 节点上千且带负权边的大型稀疏图 |

算一下量级心里就有底了。当顶点数 `V = 300` 时，$V^3$ 是 `2700` 万次纯整数加减与比较，而且内层循环顺着二维连续数组按行扫描，CPU 缓存命中率极高，在 C++ 或 Go 里几十毫秒就能跑完。可一旦 `V` 涨到 `5000`，$V^3$ 会飙升到 `1.25 × 10^{11}`，再好的缓存也扛不住，必须果断切换成稀疏图方案。

## 真实工程里 Floyd-Warshall 都在干什么

别看 $O(V^3)$ 听起来吓人，在实际互联网架构和底层系统里，核心节点总数维持在几十到两三百的场景比比皆是，Floyd-Warshall 在这些地方反而是最省心、最稳健的工程方案。

第一个高频场景是**多地域云机房与 CDN 骨干节点路由探测表**。一家云服务商在全球核心大区可能布局 `80` 到 `200` 个骨干机房（POP 点），监控探针每隔几秒收集一次两两直连的 RTT 延迟。由于跨海光缆偶尔抽风，A 到 C 直连可能延迟 `240ms`，但经由 B 中转反而只要 `110ms`。路由控制面直接跑一遍 Floyd-Warshall 就能刷新全网任意两机房的最低延迟表与 `next` 下一跳表，转发网关查表直接 $O(1)$ 命中。

第二个场景是**物流分拨中心与网约车热点区域距离矩阵**。大型物流企业全国一级转运中心通常只有一百多个，提前算好任意两个转运仓之间的最优干线运费与时效矩阵，调度引擎做拼单派车和动态调拨时就不用每次临时搜图了。

第三个场景是**微服务依赖图与 RBAC 权限继承的传递闭包**。在鱼厂内部搭建管理后台和 [编程导航](https://www.codefather.cn) 的权限检查工具时，如果把距离加法和取最小值分别换成布尔逻辑的「与（`&&`）」和「或（`||`）」，Floyd-Warshall 立刻摇身一变成 **Warshall 传递闭包算法**。几行代码就能一次性回答「服务 A 能否间接调到数据库 D」「角色 X 是否存在间接提权或循环继承」这类安全审计问题。

第四个场景是**跨币种外汇套利检测**。外币兑换是连乘关系，如果我们把汇率 `r` 取负对数 `-log(r)` 当成有向边权，乘法就被转化成了加法。跑完一遍几十种主流货币的 Floyd-Warshall 后，只要发现某个币种的 `dist[i][i] < 0`，就说明存在一条兜一圈回来钱反而变多的套利环路。

## Floyd 和 Dijkstra、Bellman-Ford 怎么分清

学到图论中后期，很多同学会在几个最短路算法之间拿捏不准。其实只要抓住「算一个起点还是算所有点」「有没有负权边」「图稠不稠密」这三把尺子，选型完全不会迷糊。

先看它和 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的区别。Dijkstra 是单源贪心算法，每次从起点往外扩散，要求所有边权必须非负；哪怕你循环调用 `V` 次 Dijkstra 去求全源最短路，在稠密图（$E \approx V^2$）里堆操作的总耗时也会逼近 $O(V^3 \log V)$，常数和代码量都输给 Floyd-Warshall。但在几万个节点的稀疏地图里，Dijkstra 就能把 Floyd 甩开几个数量级。想看更细致的面试对比维度，可以直接读 [Floyd vs Dijkstra 深度对比](https://algo.codefather.cn/compare/floyd-vs-dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

再看它和 [Bellman-Ford 算法](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的关系。两者都能妥善处理负权边并检测负权环，但 Bellman-Ford 面向的是单源最短路，按边做 `V - 1` 轮松弛，天然适合边列表结构；而 Floyd-Warshall 面向全源最短路，直接操作 [邻接矩阵](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，如果业务只需要查单一起点到各点的距离，用 Bellman-Ford 或队列优化版 [SPFA](https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 会省事得多。

## 动手实现核心五行情景与路由还原版

下面我们分两步把 Floyd-Warshall 彻底写透。先写干净利落的核心测距与负权环检测版，再升级成带 `next` 下一跳路径还原与布尔传递闭包的完整工程版本。

### 1、核心五行的全源最短路与负环检测

写代码时要盯紧一个新手高频踩坑点，那就是**无穷大相加溢出**。像 Java、C++、Go 这类强类型语言里，千万别把 `INF` 设成 `INT_MAX`，否则做 `dist[i][k] + dist[k][j]` 时会直接整数溢出变成大负数，把整张表污染掉。正确做法是先判断 `dist[i][k] < INF && dist[k][j] < INF`，并且把 `INF` 设成一个足够大又离上限很远的值（比如 `1e9`）。

你可以在下方六种语言标签之间随意切换，点开 JavaScript 页签点击「运行代码」立刻跑通带正权、负权和负环三条用例的自测校验。

#### 💻 核心 5 行全源最短路与负权环检测

<details open>
<summary><b>Python</b></summary>

```python
INF = 10**9

def floyd_warshall(n: int, edges: list[tuple[int, int, int]]) -> tuple[list[list[int]], bool]:
    dist = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    for u, v, w in edges:
        if w < dist[u][v]:
            dist[u][v] = w

    # Intermediate vertex k must be the outermost loop
    for k in range(n):
        for i in range(n):
            if dist[i][k] == INF:
                continue
            dik = dist[i][k]
            for j in range(n):
                if dist[k][j] == INF:
                    continue
                cand = dik + dist[k][j]
                if cand < dist[i][j]:
                    dist[i][j] = cand

    has_neg_cycle = any(dist[i][i] < 0 for i in range(n))
    return dist, has_neg_cycle


if __name__ == "__main__":
    d1, neg1 = floyd_warshall(4, [(0, 1, 3), (0, 3, 12), (1, 2, 2), (2, 3, 4), (3, 1, -3)])
    assert not neg1 and d1[0][3] == 9 and d1[3][2] == -1
    _, neg2 = floyd_warshall(4, [(0, 1, 3), (1, 2, 2), (2, 3, 4), (3, 1, -7)])
    assert neg2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function floydWarshall(n, edges) {
  const INF = 1e9;
  const dist = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF))
  );

  for (const [u, v, w] of edges) {
    if (w < dist[u][v]) dist[u][v] = w;
  }

  // 中转点 k 必须在最外层循环
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === INF) continue;
      for (let j = 0; j < n; j++) {
        if (dist[k][j] === INF) continue;
        const cand = dist[i][k] + dist[k][j];
        if (cand < dist[i][j]) dist[i][j] = cand;
      }
    }
  }

  let hasNegativeCycle = false;
  for (let i = 0; i < n; i++) {
    if (dist[i][i] < 0) {
      hasNegativeCycle = true;
      break;
    }
  }
  return { dist, hasNegativeCycle };
}

// 1. 含负权边但无负环的 4 城图
const res1 = floydWarshall(4, [
  [0, 1, 3],
  [0, 3, 12],
  [1, 2, 2],
  [2, 3, 4],
  [3, 1, -3],
]);
if (res1.hasNegativeCycle) throw new Error("Unexpected negative cycle");
if (res1.dist[0][3] !== 9 || res1.dist[3][2] !== -1) {
  throw new Error("Wrong shortest distance");
}

// 2. 含负权环（1 -> 2 -> 3 -> 1 权值和为 -1）
const res2 = floydWarshall(4, [
  [0, 1, 3],
  [1, 2, 2],
  [2, 3, 4],
  [3, 1, -7],
]);
if (!res2.hasNegativeCycle) throw new Error("Failed to detect negative cycle");

console.log("0->3 最短距离:", res1.dist[0][3], "| 3->2 最短距离:", res1.dist[3][2]);
console.log("负环检测通过:", res2.hasNegativeCycle);
console.log("✅ floyd-core self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface FloydResult {
  dist: number[][];
  hasNegativeCycle: boolean;
}

export function floydWarshall(
  n: number,
  edges: Array<[number, number, number]>
): FloydResult {
  const INF = 1e9;
  const dist: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF))
  );

  for (const [u, v, w] of edges) {
    if (w < dist[u][v]) dist[u][v] = w;
  }

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === INF) continue;
      for (let j = 0; j < n; j++) {
        if (dist[k][j] === INF) continue;
        const cand = dist[i][k] + dist[k][j];
        if (cand < dist[i][j]) dist[i][j] = cand;
      }
    }
  }

  let hasNegativeCycle = false;
  for (let i = 0; i < n; i++) {
    if (dist[i][i] < 0) {
      hasNegativeCycle = true;
      break;
    }
  }
  return { dist, hasNegativeCycle };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class FloydWarshallCore {
    static final int INF = 1_000_000_000;

    public static int[][] solve(int n, int[][] edges) {
        int[][] dist = new int[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(dist[i], INF);
            dist[i][i] = 0;
        }
        for (int[] e : edges) {
            dist[e[0]][e[1]] = Math.min(dist[e[0]][e[1]], e[2]);
        }

        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                if (dist[i][k] == INF) continue;
                for (int j = 0; j < n; j++) {
                    if (dist[k][j] == INF) continue;
                    int cand = dist[i][k] + dist[k][j];
                    if (cand < dist[i][j]) dist[i][j] = cand;
                }
            }
        }
        return dist;
    }

    public static boolean hasNegativeCycle(int[][] dist) {
        for (int i = 0; i < dist.length; i++) {
            if (dist[i][i] < 0) return true;
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
#include <tuple>

struct FloydResult {
    std::vector<std::vector<int>> dist;
    bool hasNegativeCycle;
};

FloydResult floydWarshall(int n, const std::vector<std::tuple<int, int, int>>& edges) {
    const int INF = 1e9;
    std::vector<std::vector<int>> dist(n, std::vector<int>(n, INF));
    for (int i = 0; i < n; ++i) dist[i][i] = 0;
    for (auto [u, v, w] : edges) {
        dist[u][v] = std::min(dist[u][v], w);
    }

    for (int k = 0; k < n; ++k) {
        for (int i = 0; i < n; ++i) {
            if (dist[i][k] == INF) continue;
            for (int j = 0; j < n; ++j) {
                if (dist[k][j] == INF) continue;
                dist[i][j] = std::min(dist[i][j], dist[i][k] + dist[k][j]);
            }
        }
    }

    bool neg = false;
    for (int i = 0; i < n; ++i) {
        if (dist[i][i] < 0) {
            neg = true;
            break;
        }
    }
    return {dist, neg};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

const inf = 1_000_000_000

func FloydWarshall(n int, edges [][3]int) ([][]int, bool) {
	dist := make([][]int, n)
	for i := 0; i < n; i++ {
		dist[i] = make([]int, n)
		for j := 0; j < n; j++ {
			if i != j {
				dist[i][j] = inf
			}
		}
	}
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		if w < dist[u][v] {
			dist[u][v] = w
		}
	}

	for k := 0; k < n; k++ {
		for i := 0; i < n; i++ {
			if dist[i][k] == inf {
				continue
			}
			for j := 0; j < n; j++ {
				if dist[k][j] == inf {
					continue
				}
				if cand := dist[i][k] + dist[k][j]; cand < dist[i][j] {
					dist[i][j] = cand
				}
			}
		}
	}

	for i := 0; i < n; i++ {
		if dist[i][i] < 0 {
			return dist, true
		}
	}
	return dist, false
}
```

</details>


### 2、升级支持下一跳路径还原与传递闭包

掌握核心测距后，加上一张 `next[i][j]` 矩阵就能随时还原任意两点之间的完整中转路线，再附带一个同样是三重循环的 Warshall 传递闭包函数，一次性把两套大厂高频变体全都装进工具箱。

#### 💻 带下一跳路径还原与 Warshall 传递闭包

<details open>
<summary><b>Python</b></summary>

```python
INF = 10**9

def floyd_with_paths(n: int, edges: list[tuple[int, int, int]]):
    dist = [[0 if i == j else INF for j in range(n)] for i in range(n)]
    nxt = [[i if i == j else -1 for j in range(n)] for i in range(n)]

    for u, v, w in edges:
        if w < dist[u][v]:
            dist[u][v] = w
            nxt[u][v] = v

    for k in range(n):
        for i in range(n):
            if dist[i][k] == INF:
                continue
            for j in range(n):
                if dist[k][j] == INF:
                    continue
                cand = dist[i][k] + dist[k][j]
                if cand < dist[i][j]:
                    dist[i][j] = cand
                    nxt[i][j] = nxt[i][k]

    def reconstruct(u: int, v: int) -> list[int]:
        if nxt[u][v] == -1:
            return []
        path = [u]
        cur = u
        while cur != v:
            cur = nxt[cur][v]
            path.append(cur)
        return path

    return dist, reconstruct


def transitive_closure(n: int, edges: list[tuple[int, int]]) -> list[list[bool]]:
    reach = [[i == j for j in range(n)] for i in range(n)]
    for u, v in edges:
        reach[u][v] = True
    for k in range(n):
        for i in range(n):
            if not reach[i][k]:
                continue
            for j in range(n):
                if reach[k][j]:
                    reach[i][j] = True
    return reach


if __name__ == "__main__":
    dist, recon = floyd_with_paths(4, [(0, 1, 3), (0, 3, 12), (1, 2, 2), (2, 3, 4)])
    assert dist[0][3] == 9 and recon(0, 3) == [0, 1, 2, 3]
    tc = transitive_closure(4, [(0, 1), (1, 2), (2, 3)])
    assert tc[0][3] and not tc[3][0]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function floydWithPaths(n, edges) {
  const INF = 1e9;
  const dist = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF))
  );
  const next = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? i : -1))
  );

  for (const [u, v, w] of edges) {
    if (w < dist[u][v]) {
      dist[u][v] = w;
      next[u][v] = v;
    }
  }

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === INF) continue;
      for (let j = 0; j < n; j++) {
        if (dist[k][j] === INF) continue;
        const cand = dist[i][k] + dist[k][j];
        if (cand < dist[i][j]) {
          dist[i][j] = cand;
          next[i][j] = next[i][k];
        }
      }
    }
  }

  function reconstructPath(u, v) {
    if (next[u][v] === -1) return [];
    const path = [u];
    let cur = u;
    while (cur !== v) {
      cur = next[cur][v];
      path.push(cur);
    }
    return path;
  }

  return { dist, reconstructPath };
}

function transitiveClosure(n, edges) {
  const reach = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => i === j)
  );
  for (const [u, v] of edges) reach[u][v] = true;
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (!reach[i][k]) continue;
      for (let j = 0; j < n; j++) {
        if (reach[k][j]) reach[i][j] = true;
      }
    }
  }
  return reach;
}

const edges = [
  [0, 1, 3],
  [0, 3, 12],
  [1, 2, 2],
  [2, 3, 4],
];
const { dist, reconstructPath } = floydWithPaths(4, edges);
const route = reconstructPath(0, 3);
if (dist[0][3] !== 9 || route.join("->") !== "0->1->2->3") {
  throw new Error("Path reconstruction mismatch");
}

const reach = transitiveClosure(4, [[0, 1], [1, 2], [2, 3]]);
if (!reach[0][3] || reach[3][0]) throw new Error("Transitive closure mismatch");

console.log("最优路径:", route.join(" -> "), "| 总费用:", dist[0][3]);
console.log("0 能否间接到达 3:", reach[0][3], "| 3 能否到达 0:", reach[3][0]);
console.log("✅ floyd-path-closure self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function floydWithPaths(
  n: number,
  edges: Array<[number, number, number]>
) {
  const INF = 1e9;
  const dist: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF))
  );
  const next: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? i : -1))
  );

  for (const [u, v, w] of edges) {
    if (w < dist[u][v]) {
      dist[u][v] = w;
      next[u][v] = v;
    }
  }

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === INF) continue;
      for (let j = 0; j < n; j++) {
        if (dist[k][j] === INF) continue;
        const cand = dist[i][k] + dist[k][j];
        if (cand < dist[i][j]) {
          dist[i][j] = cand;
          next[i][j] = next[i][k];
        }
      }
    }
  }

  const reconstructPath = (u: number, v: number): number[] => {
    if (next[u][v] === -1) return [];
    const path = [u];
    let cur = u;
    while (cur !== v) {
      cur = next[cur][v];
      path.push(cur);
    }
    return path;
  };

  return { dist, reconstructPath };
}

export function transitiveClosure(n: number, edges: Array<[number, number]>): boolean[][] {
  const reach: boolean[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => i === j)
  );
  for (const [u, v] of edges) reach[u][v] = true;
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (!reach[i][k]) continue;
      for (let j = 0; j < n; j++) {
        if (reach[k][j]) reach[i][j] = true;
      }
    }
  }
  return reach;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class FloydPathAndClosure {
    static final int INF = 1_000_000_000;

    public static List<Integer> shortestPath(int n, int[][] edges, int start, int target) {
        int[][] dist = new int[n][n];
        int[][] next = new int[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(dist[i], INF);
            Arrays.fill(next[i], -1);
            dist[i][i] = 0;
            next[i][i] = i;
        }
        for (int[] e : edges) {
            if (e[2] < dist[e[0]][e[1]]) {
                dist[e[0]][e[1]] = e[2];
                next[e[0]][e[1]] = e[1];
            }
        }
        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                if (dist[i][k] == INF) continue;
                for (int j = 0; j < n; j++) {
                    if (dist[k][j] == INF) continue;
                    int cand = dist[i][k] + dist[k][j];
                    if (cand < dist[i][j]) {
                        dist[i][j] = cand;
                        next[i][j] = next[i][k];
                    }
                }
            }
        }
        List<Integer> path = new ArrayList<>();
        if (next[start][target] == -1) return path;
        for (int cur = start; cur != target; cur = next[cur][target]) {
            path.add(cur);
        }
        path.add(target);
        return path;
    }

    public static boolean[][] transitiveClosure(int n, int[][] edges) {
        boolean[][] reach = new boolean[n][n];
        for (int i = 0; i < n; i++) reach[i][i] = true;
        for (int[] e : edges) reach[e[0]][e[1]] = true;
        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                if (!reach[i][k]) continue;
                for (int j = 0; j < n; j++) {
                    if (reach[k][j]) reach[i][j] = true;
                }
            }
        }
        return reach;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <tuple>

struct FloydRouter {
    static constexpr int INF = 1e9;
    std::vector<std::vector<int>> dist, next;

    FloydRouter(int n, const std::vector<std::tuple<int, int, int>>& edges)
        : dist(n, std::vector<int>(n, INF)), next(n, std::vector<int>(n, -1)) {
        for (int i = 0; i < n; ++i) {
            dist[i][i] = 0;
            next[i][i] = i;
        }
        for (auto [u, v, w] : edges) {
            if (w < dist[u][v]) {
                dist[u][v] = w;
                next[u][v] = v;
            }
        }
        for (int k = 0; k < n; ++k) {
            for (int i = 0; i < n; ++i) {
                if (dist[i][k] == INF) continue;
                for (int j = 0; j < n; ++j) {
                    if (dist[k][j] == INF) continue;
                    int cand = dist[i][k] + dist[k][j];
                    if (cand < dist[i][j]) {
                        dist[i][j] = cand;
                        next[i][j] = next[i][k];
                    }
                }
            }
        }
    }

    std::vector<int> path(int u, int v) const {
        if (next[u][v] == -1) return {};
        std::vector<int> res{u};
        while (u != v) {
            u = next[u][v];
            res.push_back(u);
        }
        return res;
    }
};

std::vector<std::vector<bool>> transitiveClosure(
    int n, const std::vector<std::pair<int, int>>& edges
) {
    std::vector<std::vector<bool>> reach(n, std::vector<bool>(n, false));
    for (int i = 0; i < n; ++i) reach[i][i] = true;
    for (auto [u, v] : edges) reach[u][v] = true;
    for (int k = 0; k < n; ++k) {
        for (int i = 0; i < n; ++i) {
            if (!reach[i][k]) continue;
            for (int j = 0; j < n; ++j) {
                if (reach[k][j]) reach[i][j] = true;
            }
        }
    }
    return reach;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func FloydWithPaths(n int, edges [][3]int) ([][]int, [][]int) {
	const inf = 1_000_000_000
	dist := make([][]int, n)
	next := make([][]int, n)
	for i := 0; i < n; i++ {
		dist[i] = make([]int, n)
		next[i] = make([]int, n)
		for j := 0; j < n; j++ {
			if i == j {
				next[i][j] = i
			} else {
				dist[i][j] = inf
				next[i][j] = -1
			}
		}
	}
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		if w < dist[u][v] {
			dist[u][v] = w
			next[u][v] = v
		}
	}
	for k := 0; k < n; k++ {
		for i := 0; i < n; i++ {
			if dist[i][k] == inf {
				continue
			}
			for j := 0; j < n; j++ {
				if dist[k][j] == inf {
					continue
				}
				if cand := dist[i][k] + dist[k][j]; cand < dist[i][j] {
					dist[i][j] = cand
					next[i][j] = next[i][k]
				}
			}
		}
	}
	return dist, next
}

func ReconstructPath(next [][]int, u, v int) []int {
	if next[u][v] == -1 {
		return nil
	}
	path := []int{u}
	for u != v {
		u = next[u][v]
		path = append(path, u)
	}
	return path
}

func TransitiveClosure(n int, edges [][2]int) [][]bool {
	reach := make([][]bool, n)
	for i := 0; i < n; i++ {
		reach[i] = make([]bool, n)
		reach[i][i] = true
	}
	for _, e := range edges {
		reach[e[0]][e[1]] = true
	}
	for k := 0; k < n; k++ {
		for i := 0; i < n; i++ {
			if !reach[i][k] {
				continue
			}
			for j := 0; j < n; j++ {
				if reach[k][j] {
					reach[i][j] = true
				}
			}
		}
	}
	return reach
}
```

</details>


## 常见变形题与下一步学习路线

Floyd-Warshall 的核心框架非常百搭，只要把内层的「加法」和「取最小」替换成其他满足结合律的运算，就能瞬间解锁一大批高频变形。

第一种变形是刚刚写过的**传递闭包**，用 `reach[i][j] = reach[i][j] || (reach[i][k] && reach[k][j])` 判断任意两点是否连通。第二种变形是**最小瓶颈路（Minimax Path）**，比如货车过桥要找「整条路线中最高限重门槛尽可能小」的路径，把转移方程改成 `dist[i][j] = min(dist[i][j], max(dist[i][k], dist[k][j]))` 就能一步搞定。

第三种变形是**有向或无向图的最小权值环**。在无向图里，每当外层循环刚要解锁中转点 `k` 之前，`dist[i][j]` 里存的恰好是不经过 `k` 的最短路，此时拿 `dist[i][j] + graph[i][k] + graph[k][j]` 尝试更新答案，就能在 $O(V^3)$ 内精准捞出全局最小环。第四种是**动态新增单条边后的增量更新**，如果已经跑完 Floyd，线上突然新加一条权值为 `w` 的边 `(u, v)`，不需要重跑 $O(V^3)$，只要两层循环对所有 `(i, j)` 检查 `dist[i][u] + w + dist[v][j]`，耗时只要 $O(V^2)$！

趁着热乎劲，推荐你沿着这条顺滑路径继续推进图论闯关。

1. 如果还想彻底厘清稠密图表格存取的底层代价，顺手回顾一遍 [邻接矩阵](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。
2. 接着对比学习带方向直觉的启发式寻路 [A* 启发式寻路](https://algo.codefather.cn/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看地图导航在百万级节点上怎么秒出路径。
3. 动手拿下下方关联的几道 LeetCode 真题，尤其是经典模板题 **LeetCode 1334（阈值距离内邻居最少的城市）** 和 **LeetCode 2976（转换字符串的最小成本 I）**，亲手敲一遍 `k` 在最外层的五行情景，这套算法就算真正落袋为安了。

## 配套 LeetCode 真题

- [#1334 阈值距离内邻居最少的城市](https://leetcode.cn/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) (Medium)
- [#2976 转换字符串的最小成本 I](https://leetcode.cn/problems/minimum-cost-to-convert-string-i/) (Medium)
- [#1462 课程表 IV](https://leetcode.cn/problems/course-schedule-iv/) (Medium)
- [#399 除法求值](https://leetcode.cn/problems/evaluate-division/) (Medium)

## 常见问题 (FAQ)

**Q: Floyd-Warshall 能处理负权边吗？碰到负权环会怎么样？**

完全可以处理普通的负权边，只要图里没有总权值为负的环路，算法就能给出所有点对的精确最短路。如果存在负权环，最短路本身没有下界，Floyd-Warshall 跑完后环上所有顶点的对角线值 dist[i][i] 都会变成负数，你可以直接借此报错退出。

**Q: 把三维 DP 压成二维矩阵 dist[i][j] 原地覆盖，不会把本轮还需要读取的旧值破坏掉吗？**

在无负权环的前提下绝不会破坏。因为第 k 轮更新 dist[i][j] 读取的是 dist[i][k] 和 dist[k][j]，而一条不含负环的最短路从 i 到 k 时不会自己绕一圈经过 k，所以第 k 轮前后 dist[i][k] 和 dist[k][j] 的数值保持完全不变，原地更新绝对安全。

**Q: 顶点数大概多大以内，可以放心选用 Floyd-Warshall 算法？**

一般建议顶点数 V 不超过 400 到 500。在 V = 400 时，V³ 约为 6400 万次极简整数运算，且矩阵连续访问缓存友好，在主流语言里通常几十到几百毫秒内就能算完；一旦 V 突破 1000，十亿级运算就会明显变慢，应该改用多次 Dijkstra 或 Johnson 算法。

**Q: 怎么用 Floyd-Warshall 同时算出任意两点之间最短路的条数？**

额外维护一张计数矩阵 ways[i][j]，有直达边时初始化为 1。在松弛判断里分两种情况处理，如果 dist[i][k] + dist[k][j] < dist[i][j]，更新距离并令 ways[i][j] = ways[i][k] * ways[k][j]；如果两者恰好相等（且 k ≠ i、k ≠ j），就把 ways[i][k] * ways[k][j] 累加到 ways[i][j] 上。

**Q: Floyd-Warshall 遇到无向图和有向图时，代码写法有什么区别？**

核心三重循环一行都不用改，唯一区别在初始化矩阵阶段。有向图一条边 (u, v, w) 只填 dist[u][v] = min(dist[u][v], w)；无向图则要对称地把 dist[u][v] 和 dist[v][u] 同时赋成 min(原值, w)。

**Q: 为什么刷 LeetCode 2976 这类 26 个英文字母转换题，Floyd-Warshall 是绝对首选？**

因为英文字母总共只有 26 个固定顶点，V³ = 26³ = 17576 次循环不到一毫秒就跑完了！随后不管原字符串长达十万还是百万字符，每个位置查询字符 a 变成字符 b 的最低转换成本都是 O(1) 查表，省时又极难写错。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

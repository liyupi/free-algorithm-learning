# Prim 最小生成树 (Prim's MST)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Prim 算法是一套「以顶点为中心」向外滚雪球扩张的最小生成树（MST）贪心算法。它从任意一个起点出发，每轮都挑出「距离当前已通网集合最近」的那座外部顶点拉进领地，并顺手用新顶点的邻居边刷新剩余未入网顶点的最低接入代价，重复 $V - 1$ 轮就覆盖整张连通图。

它最大的工程价值在于拥有两套各擅胜场的版本。面对稠密图甚至完全图时，朴素数组扫描版只需 $O(V^2)$ 时间与 $O(V)$ 额外空间，完全免去了把上百万条边造出来再排序的开销；面对稀疏图时，配合二叉最小堆就能跑出 $O(E \log V)$。

电路板（PCB）稠密焊盘布线、点云几何完全图互联、流媒体源站分发树搭建以及物联网传感器自组网，背后经常首选 Prim 算法。

初学者最先记住的核心直觉是「别把 Prim 和 Dijkstra 混成一回事」。Dijkstra 记的是每个点到「单一起点」的累计总路程，而 Prim 记的是每个点到「整片已选树领地」的最短单条桥边，改一行更新公式就决定了一棵树是求最短路还是求总造价最小。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E log V)` | `O(V)` | `O(E log V)` |

![Prim 最小生成树 Whiteboard Diagram](../../../../assets/whiteboard/prim-zh.jpg)

## 从总部机房往外滚雪球式通网

还是鱼厂给园区 `5` 栋办公楼（`0` 到 `4` 号）拉光纤省总造价的老任务。前面学过的 [Kruskal 最小生成树](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 喜欢先把全园区的报价单统一排序、到处开花拼接成森林，最终合龙成一棵树。

**Prim 算法**换了一种截然不同、极其有领地感的施工方式。它先拍板选 `0` 号总部机房当起点，把 `0` 号放进「已通网领地」$S$，其余 `4` 栋楼留在「待通网区」$V \setminus S$。

接下来每一轮只干两件事。第一件，站在已通网领地 $S$ 的边界往外看，找出哪栋未通网的大楼能用**最便宜的一根单条光纤**连进领地，直接把这栋楼拉进 $S$。第二件，顺手看一眼刚入伙的这栋新楼附近有哪些更近的邻居，刷新其他未通网大楼接入整片领地的最低报价 `minEdge[v]`。

就这么像滚雪球一样一轮吞进一栋楼，滚满 `V` 轮后，一棵严丝合缝、总造价全局最小的生成树就铺设完毕了。

同样靠**割性质（Cut Property）**撑腰，每一轮把全图划分成「已入网领地 $S$」和「未入网区 $V \setminus S$」，挑出来的恰恰是横跨这个割的最轻边，所以每一步选中的桥边在数学上都铁定属于某棵全局最小生成树。

## 一行代码分清 Prim 和 Dijkstra

很多同学学完 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 再看 Prim，直呼两份代码长得几乎一模一样，一不小心就在面试白板上写混了。

![三节点三角图对照：Dijkstra 累加起点路程得总权 10，Prim 仅比单条桥边得总权 7](../../../../assets/whiteboard/prim-vs-dijkstra-relax-zh.jpg)

其实两者的核心差别精准浓缩在**松弛更新那一行代码**上。

- **Dijkstra** 维护的是 `dist[v]`（从固定起点 `start` 一路走到 `v` 的**累计路径总和**），所以松弛公式是 `if (dist[u] + w < dist[v]) dist[v] = dist[u] + w`。
- **Prim** 维护的是 `minEdge[v]`（顶点 `v` 连向**当前整棵已选树任意顶点**的最短**单条边权**），所以松弛公式直接是 `if (w < minEdge[v]) minEdge[v] = w`，根本不累加 `minEdge[u]`！

咱们用一张最迷你、只有 `3` 个顶点的三角形图彻底把这层窗户纸捅破。假设无向边为 `0-1` 权值 `5`、`0-2` 权值 `5`、`1-2` 权值 `2`，都从 `0` 号点出发。

如果跑 **Dijkstra** 求单源最短路树，`0` 到 `1` 最短是 `5`，`0` 到 `2` 直达是 `5`（经 `1` 绕路要 `5 + 2 = 7` 更远），所以 Dijkstra 会选 `0-1` 和 `0-2`，整棵树边权之和高达 `10`。

如果跑 **Prim** 求最小生成树，先收下 `0-1 (5)` 后，领地扩大成 `{0, 1}`；此时 `2` 号点连进领地有两条路可选，连 `0` 要花 `5`，连 `1` 只需要花 `2`！Prim 毫不犹豫用 `2` 刷新了 `minEdge[2]`，收下 `1-2 (2)`，整棵树总造价只要 `5 + 2 = 7`！你看，最短路树只管每个点离起点近，最小生成树只管全网总花销省，两者本质南辕北辙。

## 手算五栋办公楼的滚雪球扩张过程

我们拿和 Kruskal 同一张 `5` 节点图从 `0` 号楼出发走一遍 Prim，边为 `(0,1,2)`、`(0,2,5)`、`(0,3,8)`、`(1,2,4)`、`(1,4,6)`、`(2,3,3)`、`(3,4,7)`。记录每个未访问节点的最低接入价 `minEdge[v]` 与对应对接楼号 `parent[v]`。

| 轮次 | 选入领地的新楼 | 接入桥边与费用 | 新楼刷新后的 `minEdge[0..4]` | 当前领地集合 $S$ | 累计造价 |
| --- | --- | --- | --- | --- | --- |
| 初始 | 无 | 令 `minEdge[0] = 0` | `[0, ∞, ∞, ∞, ∞]` | `∅` | `0` |
| 第 1 轮 | `0` | 起点无桥边（`0`） | `[✓, 2(0), 5(0), 8(0), ∞]` | `{0}` | `0` |
| 第 2 轮 | `1` | 桥 `0-1`（`2`） | `[✓, ✓, 4(1), 8(0), 6(1)]` | `{0, 1}` | `2` |
| 第 3 轮 | `2` | 桥 `1-2`（`4`） | `[✓, ✓, ✓, 3(2), 6(1)]` | `{0, 1, 2}` | `6` |
| 第 4 轮 | `3` | 桥 `2-3`（`3`） | `[✓, ✓, ✓, ✓, 6(1)]` | `{0, 1, 2, 3}` | `9` |
| 第 5 轮 | `4` | 桥 `1-4`（`6`） | `[✓, ✓, ✓, ✓, ✓]` | `{0, 1, 2, 3, 4}` | `15` |

盯紧第 `2` 轮和第 `3` 轮的报价刷新。`0` 号刚把 `2` 号的接入价报成 `5`，下一轮 `1` 号一入伙立刻把 `2` 号报价压低到 `4`；`2` 号一入伙又把 `3` 号的接入价从 `8` 狠狠砍到 `3`。整趟滚完总造价照样精准锁定 `15`，跟 Kruskal 殊途同归！

## 稠密图数组版 $O(V^2)$ 与稀疏图堆优化版 $O(E \log V)$ 怎么选

Prim 有一项极其关键、却经常被教材一笔带过的工程分岔路口，也就是**什么时候直接用裸循环 $O(V^2)$，什么时候才值得上二叉最小堆 $O(E \log V)$**？

![稠密完全图用数组扫描免建边 O(V²) 领先 vs 稀疏大图用邻接表加最小堆 O(E log V) 领先](../../../../assets/whiteboard/prim-dense-vs-heap-zh.jpg)

我们先看**稠密图（甚至完全图）**，比如 LeetCode 1584 给你 `1000` 个平面坐标点，要求任意两点间都能连线，总边数高达 $E \approx 50$ 万条。

- 如果硬套 Kruskal 或堆版 Prim，你得先把 `50` 万条边全塞进数组或堆里，排序或堆维护耗时高达 $O(V^2 \log V)$，还要额外吞掉几十兆内存存边。
- 如果改写**数组扫描版 Prim**，每轮只扫一遍长度为 `V = 1000` 的 `minEdge` 数组挑最小值，再用新入网节点实时算一遍到其余 `V` 个点的曼哈顿距离更新 `minEdge`。总操作数精准压在 $V^2 = 100$ 万次纯数组访问，**完全不用建邻接表、不用建边列表、不用堆，空间只要区区 $O(V)$**，实测速度能把 Kruskal 甩出好几条街！

反过来，如果面对的是 `10` 万个城市、`30` 万条公路的**稀疏图**，$V^2$ 会飙到百亿直接超时，这时改用[邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)搭配[优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)的堆优化 Prim，就能把时间复杂度稳稳按在 $O((V + E) \log V)$。

| 最小生成树实现方案 | 时间复杂度 | 辅助空间（不含图） | 最佳发力场景 |
| --- | --- | --- | --- |
| Prim 数组版（隐式/邻接矩阵） | $O(V^2)$ | $O(V)$ | 稠密图、完全图、平面坐标点全连通（$E \approx V^2$） |
| Prim 二叉堆版（邻接表） | $O(E \log V)$ | $O(V + E)$ | 中大型稀疏图、按顶点流式展开领地 |
| Prim 斐波那契堆（理论界） | $O(E + V \log V)$ | $O(V)$ | 学术理论下界（因指针常数极大，工程极少采用） |
| [Kruskal 并查集版](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(E \log E)$ | $O(V)$ | 稀疏图、直接输入边列表、需要 K 聚类或森林支持 |

## 真实工程里 Prim 都在干什么

因为天生具备「从单根领地向外扩张」和「稠密全图免建边 $O(V^2)$」两项绝技，Prim 在不少硬核工业场景里比 Kruskal 更顺手。

第一个典型阵地是**电子设计自动化（EDA）与印刷电路板（PCB）稠密引脚布线**。一块芯片模组上同网络编号的几百个焊盘在二维平面上两两皆可拉线，构成隐式完全图。布线器在生成初步曼哈顿最小生成树（Rectilinear MST）估算走线长度时，用 $O(V^2)$ 隐式数组版 Prim 连边对象都不用分配，直接用 $O(V)$ 内存微秒级算出最优线长。

第二个大厂落地是**音视频直播与分布式缓存的源站组播分发树**。当一套内容分发网络需要从核心推流源站出发，动态拉起一棵覆盖所有边缘节点的低延迟转发树时，Prim 从源站顶点启动、逐个吸收距离当前分发树最近的边缘节点，整个生长顺序和真实业务拓扑的上线过程完全一致。

第三个场景是**物联网无线传感器网络（WSN）自组网**。野外布设的温湿度或安防传感器依赖有限电池供电，它们以基站网关为起点，每次优先吸收信号衰减最小（传输能耗最低）的周边节点加入主干网，以此最大限度延长整片传感器集群的续航寿命。

第四个有趣的应用在**游戏随机地牢与地形渐进扩张**。当开放世界游戏希望从玩家出生点出发，像树根蔓延一样向外逐格打通连通的走廊房间（Randomized Prim 迷宫），算法维护出生点边界上的候选墙列表并随机抽墙破壁，能营造出比 Kruskal 更有「由中心辐射」感的岔路结构。

## Prim 和 Kruskal 实战对比怎么拿捏

写项目或面试遇到最小生成树题，先瞄一眼顶点数 $V$ 和边数 $E$ 的比例，再看题目给的数据结构，三秒就能拍板。输入是二维点坐标或者邻接矩阵、图很稠密，闭眼写 `25` 行的数组版 Prim，不排序、不建边、零 GC 压力；输入是稀疏的 `edges = [[u, v, w], ...]` 边列表，直接写并查集 Kruskal 最清爽。更详尽的差异与面试追问清单，欢迎对照阅读 [Prim vs Kruskal 深度对比](https://algo.codefather.cn/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现稠密图数组版与稀疏图二叉堆版

下面两段递进式六语言代码工坊把 Prim 最值钱的两个版本一次配齐。第一段写超短超快的稠密图 $O(V^2)$ 数组版（顺带演示直接在坐标点上零边数组求解的隐式技巧）；第二段升级成带自建二叉最小堆与懒删除的稀疏图 $O(E \log V)$ 工程版。

### 1、稠密图 $O(V^2)$ 数组版 Prim（还原准确树边并检测断连）

写数组版 Prim 时盯紧一处边界判断，如果某轮扫描完所有未访问节点，发现最小的 `minEdge[u]` 依然等于无穷大 `INF`，说明剩下的节点和当前树彻底断开了，原图不连通，立刻提前返回不连通标记即可。

#### 💻 稠密图 O(V²) 数组扫描版 Prim（含隐式全图零建边验证）

<details open>
<summary><b>Python</b></summary>

```python
INF = 10**9

def prim_dense(n: int, matrix: list[list[int]]) -> tuple[bool, int, list[tuple[int, int, int]]]:
    min_edge = [INF] * n
    parent = [-1] * n
    visited = [False] * n
    min_edge[0] = 0
    total = 0
    mst: list[tuple[int, int, int]] = []

    for _ in range(n):
        u = -1
        for i in range(n):
            if not visited[i] and (u == -1 or min_edge[i] < min_edge[u]):
                u = i
        if u == -1 or min_edge[u] == INF:
            return False, -1, []
        visited[u] = True
        total += min_edge[u]
        if parent[u] != -1:
            mst.append((parent[u], u, min_edge[u]))
        for v in range(n):
            if not visited[v] and matrix[u][v] < min_edge[v]:
                min_edge[v] = matrix[u][v]
                parent[v] = u
    return True, total, mst


def min_cost_connect_points(points: list[tuple[int, int]]) -> int:
    n = len(points)
    min_edge = [INF] * n
    visited = [False] * n
    min_edge[0] = 0
    total = 0
    for _ in range(n):
        u = min((i for i in range(n) if not visited[i]), key=lambda i: min_edge[i])
        visited[u] = True
        total += min_edge[u]
        ux, uy = points[u]
        for v in range(n):
            if not visited[v]:
                d = abs(ux - points[v][0]) + abs(uy - points[v][1])
                if d < min_edge[v]:
                    min_edge[v] = d
    return total


if __name__ == "__main__":
    mat = [
        [0, 2, 5, 8, INF],
        [2, 0, 4, INF, 6],
        [5, 4, 0, 3, INF],
        [8, INF, 3, 0, 7],
        [INF, 6, INF, 7, 0],
    ]
    ok, cost, edges = prim_dense(5, mat)
    assert ok and cost == 15 and len(edges) == 4
    assert min_cost_connect_points([(0, 0), (2, 2), (3, 10), (5, 2), (7, 0)]) == 20
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function primDense(n, matrix) {
  const INF = 1e9;
  const minEdge = new Array(n).fill(INF);
  const parent = new Array(n).fill(-1);
  const visited = new Array(n).fill(false);

  minEdge[0] = 0;
  let totalCost = 0;
  const mstEdges = [];

  for (let round = 0; round < n; round++) {
    // 1. 线性扫描找到距离当前树最近的未访问顶点
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!visited[i] && (u === -1 || minEdge[i] < minEdge[u])) {
        u = i;
      }
    }
    if (u === -1 || minEdge[u] === INF) {
      return { connected: false, totalCost: -1, mstEdges: [] };
    }

    visited[u] = true;
    totalCost += minEdge[u];
    if (parent[u] !== -1) mstEdges.push([parent[u], u, minEdge[u]]);

    // 2. 用新入网顶点 u 刷新所有外部顶点的最低接入桥价
    for (let v = 0; v < n; v++) {
      const w = matrix[u][v];
      if (!visited[v] && w < minEdge[v]) {
        minEdge[v] = w;
        parent[v] = u;
      }
    }
  }
  return { connected: true, totalCost, mstEdges };
}

// 隐式完全图 Prim（如 LC 1584）：不建边、不建矩阵，O(V) 空间解决平面点连通
function minCostConnectPoints(points) {
  const n = points.length;
  const minEdge = new Array(n).fill(Infinity);
  const visited = new Array(n).fill(false);
  minEdge[0] = 0;
  let total = 0;

  for (let round = 0; round < n; round++) {
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!visited[i] && (u === -1 || minEdge[i] < minEdge[u])) u = i;
    }
    visited[u] = true;
    total += minEdge[u];
    const [ux, uy] = points[u];
    for (let v = 0; v < n; v++) {
      if (!visited[v]) {
        const d = Math.abs(ux - points[v][0]) + Math.abs(uy - points[v][1]);
        if (d < minEdge[v]) minEdge[v] = d;
      }
    }
  }
  return total;
}

const INF = 1e9;
const mat = [
  [0, 2, 5, 8, INF],
  [2, 0, 4, INF, 6],
  [5, 4, 0, 3, INF],
  [8, INF, 3, 0, 7],
  [INF, 6, INF, 7, 0],
];
const res = primDense(5, mat);
if (!res.connected || res.totalCost !== 15 || res.mstEdges.length !== 4) {
  throw new Error("Dense Prim mismatch");
}

const ptsCost = minCostConnectPoints([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]);
if (ptsCost !== 20) throw new Error("Expected LC 1584 sample cost 20, got " + ptsCost);

console.log("稠密图 Prim 总造价:", res.totalCost, "| 树边:", JSON.stringify(res.mstEdges));
console.log("平面坐标点隐式 Prim 最小连接费用:", ptsCost);
console.log("✅ prim-dense self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function primDense(
  n: number,
  matrix: number[][]
): { connected: boolean; totalCost: number; mstEdges: Array<[number, number, number]> } {
  const INF = 1e9;
  const minEdge = new Array<number>(n).fill(INF);
  const parent = new Array<number>(n).fill(-1);
  const visited = new Array<boolean>(n).fill(false);

  minEdge[0] = 0;
  let totalCost = 0;
  const mstEdges: Array<[number, number, number]> = [];

  for (let round = 0; round < n; round++) {
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!visited[i] && (u === -1 || minEdge[i] < minEdge[u])) u = i;
    }
    if (u === -1 || minEdge[u] === INF) {
      return { connected: false, totalCost: -1, mstEdges: [] };
    }
    visited[u] = true;
    totalCost += minEdge[u];
    if (parent[u] !== -1) mstEdges.push([parent[u], u, minEdge[u]]);

    for (let v = 0; v < n; v++) {
      if (!visited[v] && matrix[u][v] < minEdge[v]) {
        minEdge[v] = matrix[u][v];
        parent[v] = u;
      }
    }
  }
  return { connected: true, totalCost, mstEdges };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class PrimDense {
    static final int INF = 1_000_000_000;

    public static int mstCost(int n, int[][] matrix) {
        int[] minEdge = new int[n];
        boolean[] visited = new boolean[n];
        Arrays.fill(minEdge, INF);
        minEdge[0] = 0;
        int total = 0;

        for (int round = 0; round < n; round++) {
            int u = -1;
            for (int i = 0; i < n; i++) {
                if (!visited[i] && (u == -1 || minEdge[i] < minEdge[u])) u = i;
            }
            if (u == -1 || minEdge[u] == INF) return -1;
            visited[u] = true;
            total += minEdge[u];
            for (int v = 0; v < n; v++) {
                if (!visited[v] && matrix[u][v] < minEdge[v]) {
                    minEdge[v] = matrix[u][v];
                }
            }
        }
        return total;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <cmath>

int primDense(int n, const std::vector<std::vector<int>>& matrix) {
    const int INF = 1e9;
    std::vector<int> minEdge(n, INF);
    std::vector<bool> visited(n, false);
    minEdge[0] = 0;
    int total = 0;

    for (int round = 0; round < n; ++round) {
        int u = -1;
        for (int i = 0; i < n; ++i) {
            if (!visited[i] && (u == -1 || minEdge[i] < minEdge[u])) u = i;
        }
        if (u == -1 || minEdge[u] == INF) return -1;
        visited[u] = true;
        total += minEdge[u];
        for (int v = 0; v < n; ++v) {
            if (!visited[v] && matrix[u][v] < minEdge[v]) {
                minEdge[v] = matrix[u][v];
            }
        }
    }
    return total;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func PrimDense(n int, matrix [][]int) (int, bool) {
	const inf = 1_000_000_000
	minEdge := make([]int, n)
	visited := make([]bool, n)
	for i := range minEdge {
		minEdge[i] = inf
	}
	minEdge[0] = 0
	total := 0

	for round := 0; round < n; round++ {
		u := -1
		for i := 0; i < n; i++ {
			if !visited[i] && (u == -1 || minEdge[i] < minEdge[u]) {
				u = i
			}
		}
		if u == -1 || minEdge[u] == inf {
			return -1, false
		}
		visited[u] = true
		total += minEdge[u]
		for v := 0; v < n; v++ {
			if !visited[v] && matrix[u][v] < minEdge[v] {
				minEdge[v] = matrix[u][v]
			}
		}
	}
	return total, true
}
```

</details>


### 2、稀疏图 $O(E \log V)$ 二叉最小堆版 Prim（邻接表 + 懒删除）

写堆优化 Prim 时切记**千万不要在入堆时就把邻居标成 `visited`**，因为同一个未入网节点后面可能被另一条更便宜的桥边抢先拉进树里！正确姿势是**只有当顶点从堆顶弹出时**，先检查 `if (visited[u]) continue`，确认没入过网再正式标记 `visited[u] = true` 并累加桥边权值。

#### 💻 稀疏图 O(E log V) 二叉最小堆版 Prim（邻接表 + 懒删除）

<details open>
<summary><b>Python</b></summary>

```python
import heapq

def prim_heap(n: int, edges: list[tuple[int, int, int]]) -> tuple[bool, int, list[tuple[int, int, int]]]:
    adj: list[list[tuple[int, int]]] = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))

    visited = [False] * n
    best = [10**9] * n
    best[0] = 0
    pq: list[tuple[int, int, int]] = [(0, 0, -1)]
    total = 0
    picked = 0
    mst: list[tuple[int, int, int]] = []

    while pq and picked < n:
        w, u, frm = heapq.heappop(pq)
        if visited[u]:
            continue
        visited[u] = True
        picked += 1
        total += w
        if frm != -1:
            mst.append((frm, u, w))
        for v, nw in adj[u]:
            if not visited[v] and nw < best[v]:
                best[v] = nw
                heapq.heappush(pq, (nw, v, u))

    connected = picked == n
    return connected, (total if connected else -1), mst


if __name__ == "__main__":
    ok, cost, _ = prim_heap(3, [(0, 1, 5), (0, 2, 5), (1, 2, 2)])
    assert ok and cost == 7
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function primHeap(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  const heap = [];
  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[i][0] < heap[p][0]) {
        [heap[i], heap[p]] = [heap[p], heap[i]];
        i = p;
      } else break;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let s = i;
        const l = i * 2 + 1;
        const r = i * 2 + 2;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };

  const visited = new Array(n).fill(false);
  const bestBridge = new Array(n).fill(Infinity);
  bestBridge[0] = 0;
  // 堆元素格式: [边权 w, 当前顶点 u, 来源父节点 from]
  push([0, 0, -1]);

  let totalCost = 0;
  let pickedNodes = 0;
  const mstEdges = [];

  while (heap.length > 0 && pickedNodes < n) {
    const [w, u, from] = pop();
    if (visited[u]) continue; // 懒删除：出堆时才标记并跳过已入树顶点

    visited[u] = true;
    pickedNodes++;
    totalCost += w;
    if (from !== -1) mstEdges.push([from, u, w]);

    for (const [v, nw] of adj[u]) {
      if (!visited[v] && nw < bestBridge[v]) {
        bestBridge[v] = nw;
        push([nw, v, u]);
      }
    }
  }

  const connected = pickedNodes === n;
  return { connected, totalCost: connected ? totalCost : -1, mstEdges };
}

// 对比三角形图：0-1(5), 0-2(5), 1-2(2) -> MST 必须选 0-1(5) + 1-2(2) = 7（而非 Dijkstra 的 10）
const tri = primHeap(3, [[0, 1, 5], [0, 2, 5], [1, 2, 2]]);
if (!tri.connected || tri.totalCost !== 7) throw new Error("Triangle MST should be 7");

const campus = primHeap(5, [
  [0, 1, 2], [0, 2, 5], [0, 3, 8],
  [1, 2, 4], [1, 4, 6], [2, 3, 3], [3, 4, 7],
]);
if (!campus.connected || campus.totalCost !== 15) throw new Error("Campus MST should be 15");

console.log("三角形图 Prim MST 造价:", tri.totalCost, "| 边:", JSON.stringify(tri.mstEdges));
console.log("五栋楼堆优化 Prim 总造价:", campus.totalCost, "| 边:", JSON.stringify(campus.mstEdges));
console.log("✅ prim-heap self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function primHeap(
  n: number,
  edges: Array<[number, number, number]>
): { connected: boolean; totalCost: number; mstEdges: Array<[number, number, number]> } {
  const adj: Array<Array<[number, number]>> = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  const pq: Array<[number, number, number]> = [];
  const push = (item: [number, number, number]) => {
    pq.push(item);
    let i = pq.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (pq[i][0] < pq[p][0]) { [pq[i], pq[p]] = [pq[p], pq[i]]; i = p; }
      else break;
    }
  };
  const pop = (): [number, number, number] => {
    const top = pq[0];
    const last = pq.pop()!;
    if (pq.length) {
      pq[0] = last;
      let i = 0;
      while (true) {
        let s = i;
        const l = i * 2 + 1, r = i * 2 + 2;
        if (l < pq.length && pq[l][0] < pq[s][0]) s = l;
        if (r < pq.length && pq[r][0] < pq[s][0]) s = r;
        if (s === i) break;
        [pq[i], pq[s]] = [pq[s], pq[i]];
        i = s;
      }
    }
    return top;
  };

  const visited = new Array<boolean>(n).fill(false);
  const best = new Array<number>(n).fill(Infinity);
  best[0] = 0;
  push([0, 0, -1]);

  let totalCost = 0, picked = 0;
  const mstEdges: Array<[number, number, number]> = [];
  while (pq.length > 0 && picked < n) {
    const [w, u, from] = pop();
    if (visited[u]) continue;
    visited[u] = true;
    picked++;
    totalCost += w;
    if (from !== -1) mstEdges.push([from, u, w]);
    for (const [v, nw] of adj[u]) {
      if (!visited[v] && nw < best[v]) {
        best[v] = nw;
        push([nw, v, u]);
      }
    }
  }
  const connected = picked === n;
  return { connected, totalCost: connected ? totalCost : -1, mstEdges };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PrimHeap {
    public static int mstCost(int n, int[][] edges) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(new int[]{e[1], e[2]});
            adj.get(e[1]).add(new int[]{e[0], e[2]});
        }

        boolean[] visited = new boolean[n];
        int[] best = new int[n];
        Arrays.fill(best, Integer.MAX_VALUE);
        best[0] = 0;

        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.offer(new int[]{0, 0});

        int total = 0, picked = 0;
        while (!pq.isEmpty() && picked < n) {
            int[] top = pq.poll();
            int w = top[0], u = top[1];
            if (visited[u]) continue;
            visited[u] = true;
            picked++;
            total += w;
            for (int[] nb : adj.get(u)) {
                int v = nb[0], nw = nb[1];
                if (!visited[v] && nw < best[v]) {
                    best[v] = nw;
                    pq.offer(new int[]{nw, v});
                }
            }
        }
        return picked == n ? total : -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <queue>
#include <tuple>
#include <limits>

int primHeap(int n, const std::vector<std::tuple<int, int, int>>& edges) {
    std::vector<std::vector<std::pair<int, int>>> adj(n);
    for (auto [u, v, w] : edges) {
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }

    const int INF = std::numeric_limits<int>::max();
    std::vector<bool> visited(n, false);
    std::vector<int> best(n, INF);
    std::priority_queue<std::pair<int, int>, std::vector<std::pair<int, int>>, std::greater<>> pq;

    best[0] = 0;
    pq.push({0, 0});
    int total = 0, picked = 0;
    while (!pq.empty() && picked < n) {
        auto [w, u] = pq.top(); pq.pop();
        if (visited[u]) continue;
        visited[u] = true;
        picked++;
        total += w;
        for (auto [v, nw] : adj[u]) {
            if (!visited[v] && nw < best[v]) {
                best[v] = nw;
                pq.push({nw, v});
            }
        }
    }
    return picked == n ? total : -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "container/heap"

type pEdge struct{ w, v int }
type pHeap []pEdge

func (h pHeap) Len() int           { return len(h) }
func (h pHeap) Less(i, j int) bool { return h[i].w < h[j].w }
func (h pHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *pHeap) Push(x any)        { *h = append(*h, x.(pEdge)) }
func (h *pHeap) Pop() any {
	old := *h
	item := old[len(old)-1]
	*h = old[:len(old)-1]
	return item
}

func PrimHeap(n int, edges [][3]int) (int, bool) {
	adj := make([][]pEdge, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], pEdge{e[2], e[1]})
		adj[e[1]] = append(adj[e[1]], pEdge{e[2], e[0]})
	}

	const inf = 1 << 30
	visited := make([]bool, n)
	best := make([]int, n)
	for i := range best {
		best[i] = inf
	}
	best[0] = 0
	pq := &pHeap{{0, 0}}
	heap.Init(pq)

	total, picked := 0, 0
	for pq.Len() > 0 && picked < n {
		cur := heap.Pop(pq).(pEdge)
		if visited[cur.v] {
			continue
		}
		visited[cur.v] = true
		picked++
		total += cur.w
		for _, nb := range adj[cur.v] {
			if !visited[nb.v] && nb.w < best[nb.v] {
				best[nb.v] = nb.w
				heap.Push(pq, pEdge{nb.w, nb.v})
			}
		}
	}
	if picked != n {
		return -1, false
	}
	return total, true
}
```

</details>


## 常见变形题与下一步学习路线

吃透 Prim 的两个核心版本后，几个常见衍生套路瞬间就能融会贯通。

第一种是**隐式完全图零建边 Prim**，正如 LeetCode 1584 所示，面对坐标点数组 `points`，压根不要开 `n × n` 矩阵，每次新节点 `u` 入网后直接拿 `Math.abs(x1 - x2) + Math.abs(y1 - y2)` 现算现更新 `minEdge[v]`，把空间复杂度彻底压成 $O(V)$！

第二种是**最大生成树 Prim**，把找最小 `minEdge` 改成找最大 `maxEdge`（或最大堆），同样能在 $O(V^2)$ 或 $O(E \log V)$ 内求得总权重最大的生成树。第三种是**随机化 Prim 迷宫生成**，把「挑权值最小的边界边」改成「随机挑一条跨越已打通区域与未打通区域的墙体」，瞬间产出自然多分支的游戏地牢。

趁热推荐你按这条路径把图论专题彻底串联起来。

1. 回头对比 [Kruskal 最小生成树](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [Prim vs Kruskal 深度对比](https://algo.codefather.cn/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，建立根据稀疏度一眼选算法的条件反射。
2. 再和 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 对照那一行松弛公式，保证面试手撕绝不串台。
3. 动手用刚学会的 $O(V^2)$ 隐式 Prim 刷一遍下方关联的 **LeetCode 1584（连接所有点的最小费用）**，亲眼看看跑分如何轻松超过绝大多数建边排序提交！

## 配套 LeetCode 真题

- [#1584 连接所有点的最小费用](https://leetcode.cn/problems/min-cost-to-connect-all-points/) (Medium)
- [#1135 最低成本联通所有城市](https://leetcode.cn/problems/connecting-cities-with-minimum-cost/) (Medium)
- [#1168 水资源分配优化](https://leetcode.cn/problems/optimize-water-distribution-in-a-village/) (Hard)
- [#1489 找到最小生成树里的关键边和伪关键边](https://leetcode.cn/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) (Hard)

## 常见问题 (FAQ)

**Q: Prim 算法和 Dijkstra 算法代码长得那么像，为什么 Dijkstra 不能处理负权边，Prim 却可以？**

核心原因在于是否「累加路径长度」。Dijkstra 一旦确认了顶点 u 的最短路，后续如果出现负权边，可能通过绕远路让已确定的距离继续变小，打破贪心前提；而 Prim 找的是覆盖全部 V 个顶点的树，树绝不允许成环，且每次都在全部横跨 (S, V\S) 的边里挑权值最小的一条，即便边权是负数，最负（最小）的那条横跨边依然严格满足割性质，所以 Prim 完全兼容负权边。

**Q: 用 Prim 算法怎么判断一张图是不是连通图？如果不连通怎么求最小生成森林？**

从单一顶点跑 Prim 时，只要统计拉入树的顶点数 count 是否等于 V（或在数组版里发现本轮最小的 minEdge 还是 INF）就能立刻确认图不连通。如果想给不连通的图求最小生成森林，只需要在外层套一个循环，对所有尚未 visited 的顶点分别启动一次 Prim，把每个连通块各自的 MST 合并起来即可。

**Q: 堆优化版 Prim 在稀疏图上比 Kruskal 更快吗？两者在工程上怎么取舍？**

两者渐进复杂度相近（O(E log V) 对比 O(E log E)），但在稀疏图且原始输入是边列表时，Kruskal 往往跑得略快一点，因为连续数组快排的 CPU 缓存局部性远好于邻接表加二叉堆的随机跳转；而如果图本身已经以邻接表形式常驻内存，或者只需要在局部连通块里从某个起点展开，堆优化 Prim 可以省去重新提取和排序全部边表的步骤。

**Q: 为什么堆优化版 Prim 配合懒删除，最坏情况下堆里的元素个数可能超过 V？**

因为同一个未访问顶点 v 在被弹出前，可能会通过多条不同邻边发现越来越便宜的接入价，每刷新一次就往堆里压一条新记录，最多每条边触发一次入堆，因此堆大小上限是 O(E)。由于 E <= V² 且 log(E) = O(log V)，单次堆操作依然严格保持 O(log V)，总时间复杂度不受影响。

**Q: Prim 算法可以用在有向图上求「最小树形图」吗？**

不能！无向图的割性质依赖每条边都可以双向通行，而在有向图里，贪心选一条局部最轻的入边可能会堵死下游节点或者形成有向环，导致全局次优甚至无解。有向图的最小生成树（学名最小树形图）需要使用专门的朱-刘算法（Edmonds / Chu-Liu Algorithm）来破环重赋权求解。

**Q: 斐波那契堆能把 Prim 的理论复杂度降到 O(E + V log V)，为什么面试和工程几乎没人写？**

斐波那契堆依赖大量双向循环链表和父子指针维护级联剪枝，代码长达数百行且内存碎片极严重，频繁触发 CPU 缓存未命中。在真实硬件上，除非图极其庞大且极其稠密，否则普通数组版 O(V²) 或紧凑二叉堆/四叉堆版的实际运行速度常常吊打斐波那契堆。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

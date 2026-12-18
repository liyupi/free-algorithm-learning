# 加权图 (Weighted Graph)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/graph/weighted?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/weighted?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

加权图是给图里的每一条边都附加上一个数值「权重（Weight）」的图结构，权重可以表示公路里程、导航耗时、机票票价、网络延迟或者带宽容量。它的最大特点是把「最少步数」升级成了「最低总代价」，也直接决定了你必须根据边权的正负号与分布来挑选对应的最短路或最小生成树算法。

高德百度实时导航、互联网路由协议 OSPF、跨国机票比价、外汇汇率套利检测以及游戏地图地形寻路，底层模型几乎清一色都是加权图。

刚开始学加权图的同学，最先需要记住的核心直觉就是「转弯少不等于代价低，正负边权分高下」。只要分清无权 BFS 为什么会算错，以及正权图和负权图各自该配哪套算法，图论最核心的最短路板块就彻底通透了。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

![加权图 Whiteboard Diagram](../../../../assets/whiteboard/weighted-zh.jpg)

## 从打车去机场认清加权图

鱼皮周末从公司打车赶去机场，手机地图一下子给出三条备选路线。第一条路看着最直，中间只拐 2 个路口，可屏幕上红得发紫，堵车要足足开 55 分钟。第二条路绕了 4 个路口，但一路高架畅通，算下来只要 28 分钟。第三条路走机场高速，22 分钟就能到，但要多付 25 块钱过路费。

如果你只拿普通无权图去算「最少经过几个路口」，导航就会傻乎乎地把你送进那条堵车 55 分钟的大直路。

现实世界里，节点之间的连线很少是完全等价的，每条边往往带着距离、时间、金钱、延迟或者失败概率这样的量化数字。把这份数值标签贴到图的每一条边上，就构成了**加权图（Weighted Graph）**。

在代码表示上，加权图可以无缝叠加到有向图和无向图身上，和三大存图方式也都能轻松配对。

用 [邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 存加权图时，原本只存邻居编号的列表改成存二元组 `{ to, weight }`（或数组 `[v, w]`）。用 [邻接矩阵](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 存储时，格子 `matrix[u][v]` 直接填入边权 `w`，没有边则填 `Infinity`。用 [边列表](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 存储时，每条边直接写成三元组 `[u, v, w]`。

**在加权图里，普通 BFS 彻底失去了「首次到达即最短」的魔力，因为走 1 步花 10 分钟，完全可能输给走 3 步每步只花 2 分钟（总计 6 分钟）的绕行路线。**

## 边权特征决定算法选型（一张表全打通）

加权图最迷人也最考功底的地方，在于「边权长什么样，直接决定你该请哪位算法大神出场」。很多同学刷最短路题老是拿不准该写 BFS、Dijkstra 还是 Bellman-Ford，把下面这张选型地图印在脑子里，以后拿到题目三秒钟就能锁定最优解。

![仅凭一条负权边就能击穿 Dijkstra 的贪心锁定前提](../../../../assets/whiteboard/weighted-negative-trap-zh.jpg)

| 边权与图特征 | 最优算法武器 | 核心时间复杂度 | 背后原因 |
| --- | --- | --- | --- |
| 所有边权完全相等（无权图） | [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(V + E)$ | 步数与总代价严格成正比，普通队列即最优 |
| 边权只取 `0` 或 `1` | 0-1 BFS（[双端队列](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)） | $O(V + E)$ | `0` 权边插队头、`1` 权边插队尾，省掉堆排序 $\log V$ |
| 边权全部非负（$w \ge 0$） | 堆优化 [Dijkstra](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O((V + E) \log V)$ | 贪心扩展当前最近点，小根堆保证已锁定点不会再变短 |
| 存在负权边或限制最多 $K$ 条边 | [Bellman-Ford](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(V \cdot E)$ | 多轮全局边松弛，支持负权边并在第 $V$ 轮抓出负权环 |
| 小规模稠密全源最短路（$V \le 400$） | [Floyd-Warshall](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(V^3)$ | 三重循环 DP，一次性算出任意两点最优解（容忍无负环负边） |
| 有向无环加权图（含负权也行） | 拓扑序动态规划 | $O(V + E)$ | 顺着 [DAG](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 拓扑顺序松弛，无需堆也无惧负权边 |
| 无向带权连通最低总造价 | [Kruskal](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) / [Prim](https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(E \log E)$ | 目标不是单点到单点，而是用 $V - 1$ 条边连起全图 |

仔细品一下这张表里的核心分水岭，那就是**非负边权 vs 负权边**。

为什么仅仅多出一条负权边，大名鼎鼎的 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 就会翻车呢？因为 Dijkstra 的核心贪心假设是「既然从堆顶弹出的顶点 `u` 已经是目前离起点最近的未锁定点，那绕远路经过其他更远的点再回到 `u`，总距离只会越来越大，所以 `u` 的最短距离可以永久敲定」。一旦图里出现负数权重，先绕一条长路再走一条 `-100` 的超级负权边，总代价竟然反超变小了，原本敲定的答案瞬间失效！

如果图里更狠一点，出现了一个总权重加起来小于 0 的闭合环路（**负权环**），那你每顺着这个环多兜一圈，总代价就再少一截，最短路径会一路跌到负无穷根本无解。此时必须交给 [Bellman-Ford 算法](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 在第 $V$ 轮松弛把负权环抓出来。想看两者更细致的对比，可以顺手读一遍 [Dijkstra vs Bellman-Ford 深度对比](https://algo.codefather.cn/compare/dijkstra-vs-bellman-ford?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 企业级系统里的加权图实战

加权图是整个算法世界里和商业变现、物理世界贴得最紧的数据结构之一。

在线地图与网约车调度系统是加权图的超级舞台。道路网的边权绝不只是固定的公里数，系统会根据数百万辆在途车辆回传的 GPS 速度，每隔几分钟动态刷新每条路段的「预计通行秒数」，用户选择「时间最短」「少收费」还是「省油路线」，本质上就是给同一张城市路网切换了不同的边权函数，再交给 [Dijkstra](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [A* 启发式寻路](https://algo.codefather.cn/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 算出路线。

互联网底层路由器使用的 OSPF（开放最短路径优先）协议同样运行在加权图上。每台路由器把链路带宽倒数、光纤延迟和丢包代价算成边权广播给邻居，各自维护全网带权拓扑，并在某条海底光缆中断时毫秒级重新计算最优转发路径。

到了金融交易领域，加权图甚至能帮你做**外汇跨币种套利检测**。把美元、欧元、日元、人民币看成顶点，币种 A 换币种 B 的汇率 $r$ 原本是连乘关系（换一圈乘积大于 1 就能无风险赚钱）。量化工程师施展一个巧妙的数学变换，把每条边的权重设成 $-\ln(r)$，乘法立刻变成加法，寻找「连乘积大于 1 的套利环」瞬间等价于「在加权图里寻找总和小于 0 的负权环」！

在开放世界游戏开发里，NPC 寻路网格也离不开加权图。平地移动代价是 `1`、涉水是 `4`、爬泥泞山坡是 `10`，有了这套地形边权，角色才会聪明地贴着大路绕开沼泽，不会直愣愣冲进泥潭里慢吞吞挪步。

## 容易踩混的三个加权图概念

写加权图代码前，有三个极易混淆的细节值得单独拎出来说透。

第一组是**边权和点权的转换**。有些场景的代价不在路上，而是挂在顶点上，比如「经过某个收费站固定排队 5 分钟」或「进入某个微服务网关处理耗时 20 毫秒」。其实不需要重新发明算法，只要把到达顶点 `v` 的所有入边权重都统一加上 `vertexCost[v]`（或者把每个点拆成入点和出点连一条权为点权的边），点权图立刻就变回了标准边权图。

第二组是**最小生成树和单源最短路的区别**。新手常常把这两个建立在无向加权图上的概念搞混。单源最短路关心的是「从起点 S 到**每一个**目标点的独立路径都要最短」，而最小生成树关心的是「整张图选出来的 $V - 1$ 条边**总造价加起来**最省钱」。总造价最低的树里，某两点之间沿着树走的路径未必是最短路。

第三组是**平行重边与自环处理**。两座城市之间可能有高铁和普铁两条不同票价的平行边，邻接表天然支持同时存放多条重边，Dijkstra 跑的时候会自动挑便宜那条；如果换用邻接矩阵，插入重边时记得写成 `mat[u][v] = Math.min(mat[u][v], w)`，千万别让后输入的贵边把早先的便宜边给覆盖了。

## 动手实现带权邻接表与堆优化 Dijkstra

下面我们用两段递进代码把加权图的存储与核心寻路能力全部亲手跑通。第一段封装通用 `WeightedGraph`；第二段内置一个轻量小根堆，手撕完整的堆优化 Dijkstra 单源最短路与路径还原，全程零外部依赖、点运行立刻见真章。

![小根堆弹出最近点松弛邻居，并靠 d > dist(u) 自动丢弃堆中过期旧记录](../../../../assets/whiteboard/weighted-dijkstra-relax-zh.jpg)

### 1、通用带权图容器（支持有向与无向）

这份 `WeightedGraph` 清晰演示了带权邻接表如何同时存目标节点和数值边权，并支持查询任意两点的最小直连边权和全图总边权。

#### 💻 通用带权图容器（WeightedGraph）

<details open>
<summary><b>Python</b></summary>

```python
import math


class WeightedGraph:
    def __init__(self, vertex_count: int, directed: bool = True):
        self.v = vertex_count
        self.directed = directed
        self.adj: list[list[tuple[int, float]]] = [[] for _ in range(vertex_count)]

    def add_edge(self, u: int, v: int, weight: float) -> None:
        self.adj[u].append((v, weight))
        if not self.directed:
            self.adj[v].append((u, weight))

    def min_direct_weight(self, u: int, v: int) -> float:
        best = math.inf
        for to, w in self.adj[u]:
            if to == v and w < best:
                best = w
        return best

    def total_weight(self) -> float:
        total = sum(w for edges in self.adj for _, w in edges)
        return total if self.directed else total / 2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class WeightedGraph {
  constructor(vertexCount, directed = true) {
    this.v = vertexCount;
    this.directed = directed;
    this.adj = Array.from({ length: vertexCount }, () => []);
  }

  // 添加带权边 (u, v, weight)
  addEdge(u, v, weight) {
    this.adj[u].push({ to: v, weight });
    if (!this.directed) {
      this.adj[v].push({ to: u, weight });
    }
  }

  // 查询从 u 到 v 的最小直连边权（支持平行重边），不通返回 Infinity
  minDirectWeight(u, v) {
    let best = Infinity;
    for (const edge of this.adj[u]) {
      if (edge.to === v && edge.weight < best) best = edge.weight;
    }
    return best;
  }

  // 计算全图所有边权总和（无向图需除以 2 避免重复统计）
  totalWeight() {
    let sum = 0;
    for (let u = 0; u < this.v; u++) {
      for (const edge of this.adj[u]) sum += edge.weight;
    }
    return this.directed ? sum : sum / 2;
  }
}

// 运行演示与自测
const wg = new WeightedGraph(4, false);
wg.addEdge(0, 1, 15);
wg.addEdge(0, 1, 8); // 平行重边：更便宜的路线
wg.addEdge(1, 2, 5);
wg.addEdge(2, 3, 7);
console.log("0->1 最优直连代价:", wg.minDirectWeight(0, 1), "全图总权:", wg.totalWeight());
const ok = wg.minDirectWeight(0, 1) === 8 && wg.minDirectWeight(0, 3) === Infinity && wg.totalWeight() === 35;
console.log(ok ? "✅ 带权图构建、平行边查最小权与总权统计通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface WeightedEdge {
  to: number;
  weight: number;
}

class WeightedGraph {
  public readonly adj: WeightedEdge[][];

  constructor(
    public readonly v: number,
    public readonly directed: boolean = true
  ) {
    this.adj = Array.from({ length: v }, () => []);
  }

  addEdge(u: number, v: number, weight: number): void {
    this.adj[u].push({ to: v, weight });
    if (!this.directed) this.adj[v].push({ to: u, weight });
  }

  minDirectWeight(u: number, v: number): number {
    let best = Infinity;
    for (const e of this.adj[u]) {
      if (e.to === v && e.weight < best) best = e.weight;
    }
    return best;
  }

  totalWeight(): number {
    let sum = 0;
    for (let u = 0; u < this.v; u++) {
      for (const e of this.adj[u]) sum += e.weight;
    }
    return this.directed ? sum : sum / 2;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class WeightedGraph {
    public record Edge(int to, int weight) {}

    private final List<List<Edge>> adj;
    private final boolean directed;

    public WeightedGraph(int v, boolean directed) {
        this.directed = directed;
        this.adj = new ArrayList<>(v);
        for (int i = 0; i < v; i++) adj.add(new ArrayList<>());
    }

    public void addEdge(int u, int v, int weight) {
        adj.get(u).add(new Edge(v, weight));
        if (!directed) adj.get(v).add(new Edge(u, weight));
    }

    public List<Edge> neighbors(int u) {
        return adj.get(u);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <limits>
#include <utility>
#include <vector>

class WeightedGraph {
    std::vector<std::vector<std::pair<int, int>>> adj;
    bool directed;

public:
    explicit WeightedGraph(int v, bool isDirected = true)
        : adj(v), directed(isDirected) {}

    void addEdge(int u, int v, int weight) {
        adj[u].emplace_back(v, weight);
        if (!directed) adj[v].emplace_back(u, weight);
    }

    int minDirectWeight(int u, int v) const {
        int best = std::numeric_limits<int>::max();
        for (auto [to, w] : adj[u]) {
            if (to == v && w < best) best = w;
        }
        return best;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

type WEdge struct{ To, Weight int }

type WeightedGraph struct {
	adj      [][]WEdge
	directed bool
}

func NewWeightedGraph(v int, directed bool) *WeightedGraph {
	return &WeightedGraph{adj: make([][]WEdge, v), directed: directed}
}

func (g *WeightedGraph) AddEdge(u, v, w int) {
	g.adj[u] = append(g.adj[u], WEdge{v, w})
	if !g.directed {
		g.adj[v] = append(g.adj[v], WEdge{u, w})
	}
}

func (g *WeightedGraph) MinDirectWeight(u, v int) int {
	best := math.MaxInt
	for _, e := range g.adj[u] {
		if e.To == v && e.Weight < best {
			best = e.Weight
		}
	}
	return best
}
```

</details>


### 2、进阶实战手写小根堆驱动加权图最短路

写堆优化 Dijkstra 时有一个极关键的优化习惯一定要看清。由于标准二叉堆不支持高效原地修改堆内元素优先级，当同一个顶点被发现更短距离时，我们直接把新的 `[newDist, v]` 塞进堆里，然后在弹出堆顶时加上一行「过期记录跳过」判断 `if (d > dist[u]) continue;`。这样既省掉了手写索引堆的麻烦，又牢牢保住了 $O((V + E) \log V)$ 复杂度。

#### 💻 非负加权图最短路与路径还原（堆优化 Dijkstra）

<details open>
<summary><b>Python</b></summary>

```python
import heapq
import math


def dijkstra_path(
    vertex_count: int, edges: list[tuple[int, int, int]], start: int, target: int
) -> tuple[float, list[int]]:
    adj: list[list[tuple[int, int]]] = [[] for _ in range(vertex_count)]
    for u, v, w in edges:
        adj[u].append((v, w))

    dist = [math.inf] * vertex_count
    prev = [-1] * vertex_count
    dist[start] = 0
    pq: list[tuple[float, int]] = [(0, start)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                prev[v] = u
                heapq.heappush(pq, (dist[v], v))

    if dist[target] == math.inf:
        return math.inf, []
    path = []
    cur = target
    while cur != -1:
        path.append(cur)
        cur = prev[cur]
    path.reverse()
    return dist[target], path
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MinHeap {
  constructor() {
    this.a = [];
  }
  push(item) {
    this.a.push(item);
    let i = this.a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.a[p][0] <= this.a[i][0]) break;
      [this.a[p], this.a[i]] = [this.a[i], this.a[p]];
      i = p;
    }
  }
  pop() {
    const top = this.a[0];
    const last = this.a.pop();
    if (this.a.length > 0) {
      this.a[0] = last;
      let i = 0;
      const n = this.a.length;
      while (true) {
        let s = i;
        const l = i * 2 + 1, r = i * 2 + 2;
        if (l < n && this.a[l][0] < this.a[s][0]) s = l;
        if (r < n && this.a[r][0] < this.a[s][0]) s = r;
        if (s === i) break;
        [this.a[i], this.a[s]] = [this.a[s], this.a[i]];
        i = s;
      }
    }
    return top;
  }
  get size() { return this.a.length; }
}

function dijkstraPath(vertexCount, edges, start, target) {
  const adj = Array.from({ length: vertexCount }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);

  const dist = new Array(vertexCount).fill(Infinity);
  const prev = new Array(vertexCount).fill(-1);
  dist[start] = 0;

  const pq = new MinHeap();
  pq.push([0, start]);

  while (pq.size > 0) {
    const [d, u] = pq.pop();
    if (d > dist[u]) continue; // 跳过堆中过期记录
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        prev[v] = u;
        pq.push([dist[v], v]);
      }
    }
  }

  if (dist[target] === Infinity) return { cost: Infinity, path: [] };
  const path = [];
  for (let cur = target; cur !== -1; cur = prev[cur]) path.push(cur);
  path.reverse();
  return { cost: dist[target], path };
}

// 运行演示与自测：直连 0->4 花 10，多跳 0->1->2->4 只花 6
const routes = [
  [0, 4, 10],
  [0, 1, 2],
  [1, 2, 1],
  [2, 4, 3],
  [0, 3, 5],
  [3, 4, 4],
];
const ans = dijkstraPath(5, routes, 0, 4);
console.log("最优总耗时:", ans.cost, "完整路线:", ans.path.join(" -> "));
const ok = ans.cost === 6 && ans.path.join(",") === "0,1,2,4";
console.log(ok ? "✅ 加权图堆优化 Dijkstra 与路径还原通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function dijkstra(
  vertexCount: number,
  edges: Array<[number, number, number]>,
  start: number
): { dist: number[]; prev: number[] } {
  const adj: Array<Array<[number, number]>> = Array.from({ length: vertexCount }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);

  const dist = new Array<number>(vertexCount).fill(Infinity);
  const prev = new Array<number>(vertexCount).fill(-1);
  dist[start] = 0;

  // 最小堆（使用二元组 [距离, 顶点]）
  const heap: Array<[number, number]> = [[0, start]];
  const push = (item: [number, number]) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = (): [number, number] => {
    const top = heap[0];
    const tail = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = tail;
      let i = 0;
      while (true) {
        let s = i;
        const l = i * 2 + 1, r = i * 2 + 2;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };

  while (heap.length > 0) {
    const [d, u] = pop();
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        prev[v] = u;
        push([dist[v], v]);
      }
    }
  }
  return { dist, prev };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class WeightedDijkstra {
    public static long[] dijkstra(int n, int[][] edges, int start) {
        List<List<int[]>> adj = new ArrayList<>(n);
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});

        long[] dist = new long[n];
        Arrays.fill(dist, Long.MAX_VALUE);
        dist[start] = 0;

        PriorityQueue<long[]> pq = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        pq.offer(new long[]{0, start});

        while (!pq.isEmpty()) {
            long[] cur = pq.poll();
            long d = cur[0];
            int u = (int) cur[1];
            if (d > dist[u]) continue;
            for (int[] edge : adj.get(u)) {
                int v = edge[0], w = edge[1];
                if (d + w < dist[v]) {
                    dist[v] = d + w;
                    pq.offer(new long[]{dist[v], v});
                }
            }
        }
        return dist;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <limits>
#include <queue>
#include <utility>
#include <vector>

std::vector<long long> dijkstra(
    int n, const std::vector<std::tuple<int, int, int>>& edges, int start) {
    std::vector<std::vector<std::pair<int, int>>> adj(n);
    for (auto [u, v, w] : edges) adj[u].emplace_back(v, w);

    const long long INF = std::numeric_limits<long long>::max();
    std::vector<long long> dist(n, INF);
    dist[start] = 0;

    using P = std::pair<long long, int>;
    std::priority_queue<P, std::vector<P>, std::greater<P>> pq;
    pq.emplace(0, start);

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.emplace(dist[v], v);
            }
        }
    }
    return dist;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"container/heap"
	"math"
)

type item struct {
	dist int64
	node int
}
type minHeap []item

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x any)        { *h = append(*h, x.(item)) }
func (h *minHeap) Pop() any          { old := *h; x := old[len(old)-1]; *h = old[:len(old)-1]; return x }

func dijkstra(n int, edges [][3]int, start int) []int64 {
	type edge struct{ to, w int }
	adj := make([][]edge, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], edge{e[1], e[2]})
	}
	dist := make([]int64, n)
	for i := range dist {
		dist[i] = math.MaxInt64
	}
	dist[start] = 0
	h := &minHeap{{0, start}}
	heap.Init(h)
	for h.Len() > 0 {
		cur := heap.Pop(h).(item)
		if cur.dist > dist[cur.node] {
			continue
		}
		for _, e := range adj[cur.node] {
			nd := cur.dist + int64(e.w)
			if nd < dist[e.to] {
				dist[e.to] = nd
				heap.Push(h, item{nd, e.to})
			}
		}
	}
	return dist
}
```

</details>


点击运行看输出日志，起点 `0` 到终点 `4` 如果直飞要花 `10`，而算法沿着带权边顺藤摸瓜发现了 `0 -> 1 -> 2 -> 4` 总耗时仅 `6` 的最优路线，并且把完整路径 `[0, 1, 2, 4]` 精准还原了出来。

## 加权图的进阶建模技巧

在大厂高难度面试和工程优化里，加权图还有两种非常惊艳的建模变招。

第一种是**乘法概率 / 瓶颈路径改造**。有些题目边权代表的不是要相加的耗时，而是「链路通信成功率（相乘最大，如 LC 1514）」或者「整条路径上最陡那段坡的体力消耗（取最大值最小，如 LC 1631）」。只要路径代价随着走过更多边依然满足单调性（比如成功率 $p \in [0, 1]$ 越乘越小，最大坡度越走只会更大不会变小），Dijkstra 的堆贪心框架照样严丝合缝，只需把小根堆和加法松弛改成对应的大根堆或 `Math.max` 即可。

第二种是**分层加权图（状态拆点）**。假设题目突然加了一条业务规则「从家开车去机场，你手里有 1 张高速免费券，可以把任意一条边的耗时减半」。这时候普通的单个顶点编号装不下「还剩几张券」这个状态，你只要把每个路口 `u` 拆成 `(u, 剩余 1 张券)` 和 `(u, 剩余 0 张券)` 两个状态节点，再用半价权重的跨层边把两层图连起来，整道难题瞬间退化成一次标准 Dijkstra！

## 学完加权图后推荐继续学什么

到这里，图的「存储方式」和「方向与权重维度」你就全部掌握了。

第一步趁热深入最短路双雄 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [Bellman-Ford 算法](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲手把刚才提到的负权边和 K 站中转限制练透。

第二步顺路解锁图论里另一类极其重要的特殊图结构 [有向无环图（DAG）](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看没有环的加权有向图怎么用线性时间 $O(V + E)$ 秒杀最短路和最长关键路径。

第三步直接挑下方推荐的经典加权图真题开刷，先做「网络延迟时间（LC 743）」练稳堆优化 Dijkstra 模板，再做「最小体力消耗路径（LC 1631）」体会自定义边权松弛的威力。

## 配套 LeetCode 真题

- [#743 网络延迟时间](https://leetcode.cn/problems/network-delay-time/) (Medium)
- [#1631 最小体力消耗路径](https://leetcode.cn/problems/path-with-minimum-effort/) (Medium)
- [#1514 概率最大的路径](https://leetcode.cn/problems/path-with-maximum-probability/) (Medium)
- [#787 K 站中转内最便宜的航班](https://leetcode.cn/problems/cheapest-flights-within-k-stops/) (Medium)

## 常见问题 (FAQ)

**Q: 加权图可以是无向图，也可以是有向图吗？**

完全可以，「有无方向」和「有无权重」是两个互相正交的维度。无向加权图常见于公路里程和光纤铺设（最小生成树），有向加权图常见于单向交通耗时、航线票价和网络延迟（Dijkstra、Bellman-Ford）。

**Q: 加权图的边权可以是小数、0 或者负数吗？**

全都可以。小数权重（如公里数、概率）直接用浮点类型存储即可，注意判断相等时留意浮点精度；权重为 0（如免费换乘通道）在 Dijkstra 里完全合法；只有出现负数权重时才需要避开 Dijkstra，改用 Bellman-Ford 或拓扑序 DP（若无环）。

**Q: 如果题目要求找「最长路径」，把加权图边权全部取反就能直接跑 Dijkstra 吗？**

绝对不行！把正权边全部取反之后全图立刻变成负权边，Dijkstra 直接失效；而且如果一般图里存在环，最长简单路径甚至是 NP-Hard 难题。只有在「有向无环图（DAG）」里，才能把边权取反或直接在拓扑序上做动态规划，在 O(V + E) 线性时间内求出精确最长路径。

**Q: 加权图里如果存在「负权环」，最短路径会发生什么？**

只要从起点能够走到那个总权重小于 0 的环，每顺着环多绕一圈总距离就会再变小一次，无限绕圈能让路径总权跌向负无穷，因此从起点到环上及环下游所有可达节点的「最短路径」在数学上不存在。用 Bellman-Ford 跑完 V - 1 轮后再多扫第 V 轮，只要还能松弛就能立刻报警发现负环。

**Q: 在实际写代码时，加权图的最短路怎么顺带把「具体经过哪些节点」也打印出来？**

只需要多开一条长度为 V 的前驱数组 prev（初始化为 -1）。每当松弛边 u -> v 成功刷新了更短距离 dist[v] 时，顺手记下一句 prev[v] = u。算法结束后从终点 target 顺着 prev 一路倒推回起点，再把数组反转过来，就是完整的最优行进路线。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

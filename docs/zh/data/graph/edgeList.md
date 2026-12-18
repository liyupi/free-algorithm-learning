# 边列表 (Edge List)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

边列表是图论里结构最精简的存图方式，它不按顶点分组，也不画二维大表格，而是直接用一条平铺数组把图里的每一条边按 `(起点, 终点, 权重)` 依次存下来。它的最大特点是空间只花 $O(E)$、对全图所有边统一排序或顺序扫描非常丝滑，短板则是查询某个顶点的邻居或判断两点是否相连都需要从头扫完所有边，耗时 $O(E)$。

数据库里的关系边表、PyTorch 图神经网络的 COO 边索引、力扣图论题的原始输入参数，以及 Kruskal 最小生成树和 Bellman-Ford 松弛算法，都在直接围绕边列表运转。

刚开始学图论的同学，最先需要记住的核心直觉就是「以边为中心」。只要算法需要把全部边拿出来排个序或者一轮轮遍历，边列表就是最省代码、最顺手的原生结构。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(E)` | `O(E)` | `O(E)` |

![边列表 Whiteboard Diagram](../../../../assets/whiteboard/edgeList-zh.jpg)

## 从一叠光纤报价单认识边列表

鱼厂搬进了新办公园区，需要把几栋楼之间的高速光纤连通起来。工程队递过来一叠厚厚的施工报价单，每一行就记着三项信息，从哪栋楼出发、连到哪栋楼、拉这条线要花多少钱。

如果你拿到这叠报价单之后，任务是「花最少的钱把所有楼都连成一片」，你压根儿不需要急着把报价单按楼栋拆成几十个文件夹，也不需要画一张密密麻麻的楼栋二维矩阵。你最想干的事情其实特别直接，就是把这叠报价单直接按造价从便宜到贵排个序，再从最便宜的线路开始挨个挑，只要不连出多余的圈就签字施工。

边列表（Edge List）在计算机里的形态和这叠报价单完全一致。它只用一个一维动态 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把图里的 $E$ 条边逐条塞进去，每一项就是一个轻量二元组 `[u, v]`（无权图）或者三元组 `[u, v, weight]`（带权图）。

举个简单的例子，一张包含 4 条带权边的图，用边列表写出来就是 `[[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5]]`。既不用操心顶点编号连不连续，也不用维护嵌套数组，序列化成 CSV 或 JSON 传给网络接口更是天然兼容。

**邻接表和邻接矩阵都在围着「顶点」转，而边列表是唯一围着「边」本身组织的存图方式。**

## 边列表为什么既极简又挑场景

正因为边列表只管把边排成一条长队，没有建立任何「从顶点到边」的索引，它的快慢分工也就异常纯粹。

![一次 O(V + E) 线性扫描即可将边列表分组转换成邻接表并保留孤立顶点](../../../../assets/whiteboard/edgeList-to-adjlist-zh.jpg)

它最快、最省心的操作全和「边集合整体」有关。往图里追加一条新边，直接 `push` 到数组末尾就行，均摊 $O(1)$ 完成。如果要遍历全图所有边（比如每轮把所有边都松弛一遍），或者按边权大小对全图做一次全局排序，一条连续的边数组能让 CPU 顺着缓存行一口气扫完，排序只需要标准 $O(E \log E)$，常数小得惊人。

空间占用同样省到了骨子里。如果图里有很多孤立顶点或者边数极少，边列表甚至不花空间去存顶点槽位，总空间严格等于 $O(E)$。

反过来，一旦你的算法变成了「站在顶点 `u` 上，请把 `u` 的所有邻居找出来」，边列表立刻就抓瞎了。因为属于顶点 `u` 的边散落在数组各个角落，程序只能从第 `0` 条边一路查到第 `E - 1` 条边，耗时高达 $O(E)$。要是拿边列表直接硬跑 BFS 或 Dijkstra，原本 $O(V + E)$ 的搜索会惨烈退化成 $O(V \cdot E)$，数据量稍大就会直接超时。

| 常见操作 | 底层发生了什么 | 时间复杂度 |
| --- | --- | --- |
| 整体空间占用 | 一维数组依次存放 $E$ 条边记录 | $O(E)$ |
| 添加一条边 `(u, v, w)` | 直接追加到数组末尾 | 均摊 $O(1)$ |
| 遍历全图所有边 | 从下标 `0` 顺序扫描到 `E - 1`，缓存极佳 | $O(E)$ |
| 按权值全局排序 | 直接对边数组调用快速排序或归并排序 | $O(E \log E)$ |
| 查找顶点 `u` 的全部邻居 | 必须扫描全部 $E$ 条边过滤起点等于 `u` 的记录 | $O(E)$ |
| 查询边 `(u, v)` 是否存在 | 必须线性扫描全部 $E$ 条边逐条比对 | $O(E)$ |
| 转换为邻接表 | 扫描一遍全部边并依次挂入各顶点邻居列表 | $O(V + E)$ |

看到这张表，你就能瞬间理解为什么刷题网站上九成图论题目都会用边列表 `edges = [[u, v]]` 当输入参数，同时又要求你在函数开头花三行代码把它转成邻接表再去跑 BFS 或 DFS。因为边列表最适合「传输和存盘」，而邻接表才适合「按点搜索」。

## 真实工程里的边列表身影

在真实的大厂后台和数据平台里，边列表从来不是玩具结构，它反而是图数据在磁盘、数据库和网络之间流转的通用标准语言。

关系型数据库和数据仓库存图数据时，几乎清一色采用边表结构。比如社交社区的用户关注表 `user_follow(follower_id, followee_id, created_at)`，或者金融系统的转账流水表 `transfers(from_acct, to_acct, amount, ts)`，表里的每一行记录本质上就是边列表里的一条边。写数据时只需要不断往表里追加新行，极其契合日志和关系数据库的存储特性。

到了分布式图计算和 AI 图神经网络领域，边列表化身为著名的 **COO 坐标格式（Coordinate List）**。在 PyTorch Geometric 和 DGL 里，把一张百万节点的图喂进模型时，传入的核心张量 `edge_index` 就是一个两行 $E$ 列的边列表（第一行全是起点、第二行全是终点），显卡并行计算每一条边上的消息传递时，直接按边下标切分给成千上万个线程就行，完全不用担心不同顶点度数差异太大导致的负载不均。

在电信基站组网、电力管道铺设和云机房专线规划中，工程优化模块会把所有候选线路和预算存成边列表，按造价排完序后配合 [并查集（DSU）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 跑一遍 [Kruskal 最小生成树](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，几毫秒就能算出一张成本最低的全连通施工方案。

在机票比价和金融汇率套利检测里，[Bellman-Ford 算法](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 需要把所有航班或汇率兑换边反复松弛多轮，天然只需要顺着边列表跑循环，根本不需要额外建邻接表。

## 什么时候直接用边列表，什么时候必须转格式

很多新手做题时容易陷入惯性，一看到 `edges` 数组就盲目先建邻接表，结果多写了一堆无用代码；也有同学偷懒不转邻接表，拿边列表去跑 DFS 结果超时。其实选型规则非常清晰，看算法的主循环就够了。

如果你的核心算法是 [Kruskal 最小生成树](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（按边权排序后逐条尝试合并）、[Bellman-Ford 算法](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（每轮扫描全图所有边尝试松弛）或者纯粹用 [并查集（DSU）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 统计动态连通块与判环，请**直接拿边列表开工**，不需要任何转换。

反过来，只要你的算法需要反复问「当前点 `u` 接下来能走到哪些邻居」，也就是 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，就必须在第一步先花 $O(V + E)$ 时间把边列表转成 [邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（如果顶点数极小且要跑 Floyd，则转成 [邻接矩阵](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)）。关于按边扩张和按点扩张的经典选型，还可以对照看看 [Prim vs Kruskal 深度对比](https://algo.codefather.cn/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现边列表与 Kruskal 最小生成树

接下来我们分两步亲手体验边列表。第一步写好标准 `EdgeListGraph`，顺手把面试里写得最多的「边列表一键转邻接表」方法封装清楚；第二步直接站在边列表上配合并查集实现完整的 Kruskal 最小生成树，感受「不建邻接表也能优雅解决图论大题」的爽感。

![边列表按造价排序后逐条交给并查集判环，三步选出最低成本生成树](../../../../assets/whiteboard/edgeList-kruskal-flow-zh.jpg)

### 1、基础边列表与邻接表一键转换

这份代码演示了边列表的增边、按权值排序、按条件过滤以及 $O(V + E)$ 转邻接表。尤其要注意，转邻接表时如果图里存在没有任何连边的孤立顶点，外层列表必须严格按传入的 `vertexCount` 预分配，千万不能漏掉孤立点。

#### 💻 边列表与邻接表一键转换（EdgeListGraph）

<details open>
<summary><b>Python</b></summary>

```python
class EdgeListGraph:
    def __init__(self, vertex_count: int):
        self.v = vertex_count
        self.edges: list[tuple[int, int, int]] = []

    def add_edge(self, u: int, v: int, weight: int = 1) -> None:
        self.edges.append((u, v, weight))

    def sorted_by_weight(self) -> list[tuple[int, int, int]]:
        return sorted(self.edges, key=lambda e: e[2])

    def to_adjacency_list(self, directed: bool = False) -> list[list[tuple[int, int]]]:
        adj: list[list[tuple[int, int]]] = [[] for _ in range(self.v)]
        for u, v, w in self.edges:
            adj[u].append((v, w))
            if not directed:
                adj[v].append((u, w))
        return adj
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class EdgeListGraph {
  constructor(vertexCount) {
    this.v = vertexCount;
    this.edges = [];
  }

  // 均摊 O(1) 追加一条边
  addEdge(u, v, weight = 1) {
    this.edges.push({ u, v, weight });
  }

  // 返回按权重升序排列的新边列表（不破坏原始插入顺序）
  sortedByWeight() {
    return this.edges.slice().sort((a, b) => a.weight - b.weight);
  }

  // O(V + E) 一键转换为带权邻接表（保留所有孤立顶点）
  toAdjacencyList(directed = false) {
    const adj = Array.from({ length: this.v }, () => []);
    for (const { u, v, weight } of this.edges) {
      adj[u].push({ to: v, weight });
      if (!directed) adj[v].push({ to: u, weight });
    }
    return adj;
  }
}

// 运行演示与自测（包含孤立顶点 4）
const g = new EdgeListGraph(5);
g.addEdge(0, 1, 8);
g.addEdge(0, 2, 3);
g.addEdge(1, 3, 5);
g.addEdge(2, 3, 2);

const sorted = g.sortedByWeight();
const adj = g.toAdjacencyList(false);
console.log("按权排序首条最便宜边:", sorted[0]);
console.log("转邻接表后顶点 2 的邻居:", adj[2], "孤立点 4:", adj[4]);
const ok = sorted[0].weight === 2 && adj.length === 5 && adj[2].length === 2 && adj[4].length === 0;
console.log(ok ? "✅ 边列表排序与转邻接表测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface Edge {
  u: number;
  v: number;
  weight: number;
}

class EdgeListGraph {
  public readonly edges: Edge[] = [];

  constructor(public readonly v: number) {}

  addEdge(u: number, v: number, weight = 1): void {
    this.edges.push({ u, v, weight });
  }

  sortedByWeight(): Edge[] {
    return this.edges.slice().sort((a, b) => a.weight - b.weight);
  }

  toAdjacencyList(directed = false): Array<Array<{ to: number; weight: number }>> {
    const adj: Array<Array<{ to: number; weight: number }>> = Array.from(
      { length: this.v },
      () => []
    );
    for (const { u, v, weight } of this.edges) {
      adj[u].push({ to: v, weight });
      if (!directed) adj[v].push({ to: u, weight });
    }
    return adj;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class EdgeListGraph {
    public record Edge(int u, int v, int weight) {}

    private final int vertexCount;
    private final List<Edge> edges = new ArrayList<>();

    public EdgeListGraph(int vertexCount) {
        this.vertexCount = vertexCount;
    }

    public void addEdge(int u, int v, int weight) {
        edges.add(new Edge(u, v, weight));
    }

    public List<Edge> sortedByWeight() {
        List<Edge> copy = new ArrayList<>(edges);
        copy.sort(Comparator.comparingInt(Edge::weight));
        return copy;
    }

    public List<List<int[]>> toAdjacencyList(boolean directed) {
        List<List<int[]>> adj = new ArrayList<>(vertexCount);
        for (int i = 0; i < vertexCount; i++) adj.add(new ArrayList<>());
        for (Edge e : edges) {
            adj.get(e.u()).add(new int[]{e.v(), e.weight()});
            if (!directed) adj.get(e.v()).add(new int[]{e.u(), e.weight()});
        }
        return adj;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>
#include <vector>

struct Edge {
    int u, v, weight;
};

class EdgeListGraph {
    int vertexCount;
    std::vector<Edge> edges;

public:
    explicit EdgeListGraph(int v) : vertexCount(v) {}

    void addEdge(int u, int v, int weight = 1) {
        edges.push_back({u, v, weight});
    }

    std::vector<Edge> sortedByWeight() const {
        auto copy = edges;
        std::sort(copy.begin(), copy.end(),
                  [](const Edge& a, const Edge& b) { return a.weight < b.weight; });
        return copy;
    }

    std::vector<std::vector<std::pair<int, int>>> toAdjacencyList(bool directed = false) const {
        std::vector<std::vector<std::pair<int, int>>> adj(vertexCount);
        for (const auto& e : edges) {
            adj[e.u].emplace_back(e.v, e.weight);
            if (!directed) adj[e.v].emplace_back(e.u, e.weight);
        }
        return adj;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "sort"

type Edge struct{ U, V, Weight int }
type Neighbor struct{ To, Weight int }

type EdgeListGraph struct {
	v     int
	edges []Edge
}

func NewEdgeListGraph(v int) *EdgeListGraph {
	return &EdgeListGraph{v: v}
}

func (g *EdgeListGraph) AddEdge(u, v, w int) {
	g.edges = append(g.edges, Edge{u, v, w})
}

func (g *EdgeListGraph) SortedByWeight() []Edge {
	out := append([]Edge(nil), g.edges...)
	sort.Slice(out, func(i, j int) bool { return out[i].Weight < out[j].Weight })
	return out
}

func (g *EdgeListGraph) ToAdjacencyList(directed bool) [][]Neighbor {
	adj := make([][]Neighbor, g.v)
	for _, e := range g.edges {
		adj[e.U] = append(adj[e.U], Neighbor{e.V, e.Weight})
		if !directed {
			adj[e.V] = append(adj[e.V], Neighbor{e.U, e.Weight})
		}
	}
	return adj
}
```

</details>


### 2、进阶实战在边列表上直接跑 Kruskal 最小生成树

有了按权值排序的边列表之后，配合路径压缩并查集，只需要二十多行核心代码就能算出连通信道的最低总成本。排序把便宜的边排在前面，并查集负责 $O(\alpha(V))$ 判断这条边两端是不是已经连通，没连通就果断采纳，凑够 `V - 1` 条边立刻收工。

#### 💻 边列表直接驱动 Kruskal 最小生成树

<details open>
<summary><b>Python</b></summary>

```python
def kruskal_mst(vertex_count: int, edges: list[tuple[int, int, int]]):
    parent = list(range(vertex_count))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total_cost = 0
    chosen = []
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru == rv:
            continue
        parent[ru] = rv
        total_cost += w
        chosen.append((u, v, w))
        if len(chosen) == vertex_count - 1:
            break
    return (total_cost, chosen) if len(chosen) == vertex_count - 1 else None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function kruskalMST(vertexCount, edges) {
  // 拷贝并按边权从小到大排序：O(E log E)
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: vertexCount }, (_, i) => i);

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // 路径压缩
      x = parent[x];
    }
    return x;
  };

  let totalCost = 0;
  const chosen = [];
  for (const [u, v, w] of sorted) {
    const ru = find(u);
    const rv = find(v);
    if (ru === rv) continue; // 两端已连通，再连会成环
    parent[ru] = rv;
    totalCost += w;
    chosen.push([u, v, w]);
    if (chosen.length === vertexCount - 1) break;
  }
  return chosen.length === vertexCount - 1 ? { totalCost, chosen } : null;
}

// 运行演示与自测：4 栋楼的候选光纤报价边列表 [楼A, 楼B, 造价]
const quotes = [
  [0, 1, 10],
  [0, 2, 6],
  [0, 3, 5],
  [1, 3, 15],
  [2, 3, 4],
];
const res = kruskalMST(4, quotes);
console.log("最低布线总造价:", res.totalCost, "选中线路:", res.chosen);
const ok = res !== null && res.totalCost === 19 && res.chosen.length === 3;
console.log(ok ? "✅ 边列表 Kruskal 最小生成树验证通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function kruskalMST(
  vertexCount: number,
  edges: Array<[number, number, number]>
): { totalCost: number; chosen: Array<[number, number, number]> } | null {
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: vertexCount }, (_, i) => i);

  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  let totalCost = 0;
  const chosen: Array<[number, number, number]> = [];
  for (const edge of sorted) {
    const [u, v, w] = edge;
    const ru = find(u);
    const rv = find(v);
    if (ru === rv) continue;
    parent[ru] = rv;
    totalCost += w;
    chosen.push(edge);
    if (chosen.length === vertexCount - 1) break;
  }
  return chosen.length === vertexCount - 1 ? { totalCost, chosen } : null;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KruskalEdgeList {
    private static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public static int kruskalCost(int n, int[][] edges) {
        int[][] sorted = edges.clone();
        Arrays.sort(sorted, Comparator.comparingInt(e -> e[2]));
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;

        int total = 0, picked = 0;
        for (int[] e : sorted) {
            int ru = find(parent, e[0]), rv = find(parent, e[1]);
            if (ru == rv) continue;
            parent[ru] = rv;
            total += e[2];
            if (++picked == n - 1) return total;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <numeric>
#include <vector>

int kruskalCost(int n, std::vector<std::array<int, 3>> edges) {
    std::sort(edges.begin(), edges.end(),
              [](const auto& a, const auto& b) { return a[2] < b[2]; });
    std::vector<int> parent(n);
    std::iota(parent.begin(), parent.end(), 0);
    auto find = [&](int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    int total = 0, picked = 0;
    for (const auto& [u, v, w] : edges) {
        int ru = find(u), rv = find(v);
        if (ru == rv) continue;
        parent[ru] = rv;
        total += w;
        if (++picked == n - 1) return total;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "sort"

func kruskalCost(n int, edges [][3]int) int {
	sorted := append([][3]int(nil), edges...)
	sort.Slice(sorted, func(i, j int) bool { return sorted[i][2] < sorted[j][2] })
	parent := make([]int, n)
	for i := range parent {
		parent[i] = i
	}
	find := func(x int) int {
		for parent[x] != x {
			parent[x] = parent[parent[x]]
			x = parent[x]
		}
		return x
	}
	total, picked := 0, 0
	for _, e := range sorted {
		ru, rv := find(e[0]), find(e[1])
		if ru == rv {
			continue
		}
		parent[ru] = rv
		total += e[2]
		picked++
		if picked == n-1 {
			return total
		}
	}
	return -1
}
```

</details>


点击运行看看输出结果，整个过程从头到尾压根儿没有出现过邻接表和邻接矩阵，边列表的「以边为中心」哲学在这段代码里体现得淋漓尽致。

## 边列表的常见工程变种

除了最朴素的对象数组 `[{ u, v, w }]`，工业界围绕边列表演化出了两种非常高效的变形。

第一种是 **SoA 列式存储与 COO 稀疏格式**。普通写法把每条边包成一个对象塞进数组（AoS，结构体数组），在内存里会带来大量对象头和指针跳跃。高性能引擎与 PyTorch Geometric 会拆成三条并列的定长原生数组 `src[]`、`dst[]`、`weight[]`（列式存储），同一条边的三项信息靠相同下标对应，既节省一半以上内存，又完美适配 CPU 向量指令和 GPU 显存合并读取。

第二种是**时序事件边列表（Temporal Edge Stream）**。真实业务里的用户互动、支付转账和网络安全日志并不是静态不变的，每条边都会多挂一个 `timestamp` 字段形成按时间递增的事件流。分析系统可以直接顺着时间窗口滑动截取某一小时内的边列表，动态回放网络拓扑的演化过程。

## 学完边列表后推荐继续学什么

到这里，图论三大基石存图方式（[邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[邻接矩阵](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[边列表](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)）你就全部通关了。

第一步建议立刻去学边列表的最佳拍档，也就是 [并查集（DSU）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [Kruskal 最小生成树](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把刚才代码里看到的「排序加边 + 动态判环」套路彻底吃透。

第二步可以继续学习 [Bellman-Ford 算法](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会它在边列表上直接做多轮全局松弛来攻克负权边和 K 站中转限制题的妙处。

第三步建议马上去刷 [课程表](https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟「边列表转邻接表」标准起手式，再配合下方推荐的「连接所有点的最小费用（LC 1584）」和「K 站中转内最便宜的航班（LC 787）」把边列表两大主战场一起拿下。

## 配套 LeetCode 真题

- [#1584 连接所有点的最小费用](https://leetcode.cn/problems/min-cost-to-connect-all-points/) (Medium)
- [#787 K 站中转内最便宜的航班](https://leetcode.cn/problems/cheapest-flights-within-k-stops/) (Medium)
- [#1791 找出星型图的中心节点](https://leetcode.cn/problems/find-center-of-star-graph/) (Easy)
- [#684 冗余连接](https://leetcode.cn/problems/redundant-connection/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么力扣和面试题的图论输入几乎都给边列表 edges = [[u, v]]，而不直接给邻接表？**

因为边列表结构最通用、最紧凑，既能用统一格式表达无权图、带权图、有向图和无向图，也方便作为 JSON 测试用例存储和校验。把边列表按题目需要转成邻接表或者直接排序跑 Kruskal，本身也是面试考察图论基本功的一部分。

**Q: 边列表存无向图时，一条无向边需要存两条记录吗？**

在边列表里只需要存一条 [u, v, w] 即可，这样排序和 Kruskal 遍历时不会把同一条边重复处理两遍。只有当你把边列表转换成无向邻接表或者写无向 Bellman-Ford 时，才需要把 u -> v 和 v -> u 两个方向都考虑进去。

**Q: 如果图里有孤立顶点（度数为 0），边列表能表示出来吗？**

单纯一条边数组本身看不到孤立顶点，所以工程和算法题里使用边列表时，都会额外附带一个整数参数 vertexCount（顶点数 n）或一份独立的顶点列表，避免孤立点在统计连通块或建邻接表时遗漏。

**Q: 边列表可以表示多重边（两点间多条平行边）和自环吗？**

天然完全支持。两点之间有三条不同价格的航线，就在数组里连着放三条记录；顶点指向自己形成自环，直接存 [u, u, w] 即可，没有任何结构限制。

**Q: 图神经网络里常听说的 COO 格式和边列表是一回事吗？**

本质上完全是一回事。COO（Coordinate List）就是把稀疏矩阵里的非零项写成「行坐标数组 + 列坐标数组 + 值数组」，对应到图上恰好就是「起点数组 + 终点数组 + 边权数组」的列式边列表。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 邻接矩阵 (Adjacency Matrix)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

邻接矩阵是用一张 $V \times V$ 的二维表格来表示整张图的数据结构，行号代表起点、列号代表终点，交叉格子里存 0/1 表示是否连通，或者直接存边的权重。它的最大优势是查询、修改和删除任意两点之间的边全部只需 $O(1)$ 一步定位，短板则是无论图里有多少条边都必须占满 $O(V^2)$ 空间。

工程里的机房节点延迟矩阵、城市两两里程表、推荐系统相似度矩阵以及顶点数在几百以内的全源最短路算法，底层都在用邻接矩阵。

刚开始学图论的同学，最先需要记住的核心直觉就是「以空间换 $O(1)$ 秒查」。只要顶点数不大或者边非常稠密，二维数组带来的极简代码和连续内存缓存优势就会瞬间显现出来。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(1)` | `O(V²)` | `O(1)` |

![邻接矩阵 Whiteboard Diagram](../../../../assets/whiteboard/adjacencyMatrix-zh.jpg)

## 从城市票价对照表认清邻接矩阵

鱼厂准备组织年度团建，鱼皮要对比北京、上海、广州、成都四个城市之间的高铁直达票价。最快一目了然的展示方式，就是画一张 4 行 4 列的棋盘对照表，横着列出发城市，竖着列到达城市。

只要你想知道「上海到广州有没有直达车、票价多少钱」，眼睛往「上海」那一行和「广州」那一列的交叉格子一扫，瞬间就能读出数字，连一秒钟都不用耽误。

邻接矩阵（Adjacency Matrix）在计算机内存里的长相和这张票价对照表完全一样。对于一张有 $V$ 个顶点的图，我们直接开辟一个 $V \times V$ 的二维 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) `matrix`。

如果是无权图，约定 `matrix[u][v] = 1` 代表从 `u` 到 `v` 有一条边，`0` 代表没有边。如果是带权图，约定 `matrix[u][v] = w` 代表边权，没边的位置就填上 `Infinity`（无穷大），而主对角线 `matrix[i][i]` 自己到自己通常填 `0`。

你还能在矩阵的几何形状里一眼看出图的性质。无向图的邻接矩阵一定沿着主对角线完全**对称**，也就是 `matrix[u][v] === matrix[v][u]`；有向图则不必对称，第 `u` 行加起来是顶点 `u` 的出度，第 `v` 列加起来刚好是顶点 `v` 的入度。

**不管图里连了几条边，只要把起点 `u` 和终点 `v` 交给邻接矩阵，查边、改边、删边永远只需要一次二维数组寻址，严格 $O(1)$ 完成。**

## 固定 $O(V^2)$ 空间带来的甜头与代价

邻接矩阵的设计极其干脆，也因此带来了非常鲜明的优缺点。

![邻接矩阵单点查边只需一步交叉定位 O(1)，遍历邻居却要扫完整行 O(V)](../../../../assets/whiteboard/adjacencyMatrix-lookup-vs-scan-zh.jpg)

先说它最香的地方。因为底层就是规整的二维数组，访问 `matrix[u][v]` 直接走首地址偏移公式一步到位，判断两点是否有边、修改某条道路的最新通行耗时、或者断开一条连接，全部是严格 $O(1)$。写起来也只有一行赋值语句，压根儿不用担心去重、链表断链或者内存释放。

还有一项很多初学者容易忽略的隐藏大招，那就是**矩阵乘法**。如果把无权图的邻接矩阵 $A$ 拿来和自己做一次标准矩阵乘法得到 $A^2$，新矩阵里 `A²[u][v]` 格子的数值，竟然正好等于从 `u` 出发**恰好走 2 步**到达 `v` 的路径条数。推而广之，计算 $A^k$ 就能一口气求出全图任意两点之间恰好走 $k$ 步的路径数，而且可以顺手交给 GPU 硬件并行加速。

聊完甜头，再看它绕不开的代价。

第一个代价是空间消耗按顶点数的平方爆炸增长。如果顶点数 $V = 100$，矩阵只占 $100 \times 100 = 10{,}000$ 格，不到 40 KB 内存，轻得像根羽毛。可一旦顶点数涨到 $V = 50{,}000$，格子数瞬间飙到 25 亿个，存 4 字节整数就要直接吞掉 10 GB 内存，哪怕图里总共只有 10 条边也一分钱省不下来。

第二个代价是遍历单个顶点的邻居偏慢。即使顶点 `u` 实际上只连着 2 个邻居，程序也必须把第 `u` 行的全部 $V$ 列从 `0` 扫到 `V - 1`，才能确认哪些格子不是零。整张图做一次完整遍历，耗时也就从邻接表的 $O(V + E)$ 变成了 $O(V^2)$。

| 常见操作 | 底层发生了什么 | 时间复杂度 |
| --- | --- | --- |
| 整体空间占用 | 固定分配 $V \times V$ 二维数组，与边数 $E$ 无关 | $O(V^2)$ |
| 查询边 `(u, v)` 是否存在 | 直接读取 `matrix[u][v]` 判断是否为 0 或无穷大 | $O(1)$ |
| 添加或更新边 `(u, v, w)` | 直接向 `matrix[u][v]` 写入新值（无向图对称写两格） | $O(1)$ |
| 删除边 `(u, v)` | 直接把 `matrix[u][v]` 重置为 0 或 `Infinity` | $O(1)$ |
| 遍历顶点 `u` 全部邻居 | 必须扫描第 `u` 行全部 $V$ 个列格过滤出有效边 | $O(V)$ |
| 统计顶点 `u` 的度数 | 扫描整行求和（有向图扫行算出度、扫列算入度） | $O(V)$ |

## 生产系统里谁在用邻接矩阵

虽然很多教材总强调「大规模稀疏图别用邻接矩阵」，但在顶点数可控或者边极度稠密的真实工程场景里，邻接矩阵反而成了不可替代的利器。

在多地多活的云计算网络监控里，大厂通常在全球部署了几十到两百个核心数据中心或边缘节点，系统需要每分钟探测任意两个机房之间的往返延迟（RTT）。机房总数 $V$ 很小但两两之间全连通，后台直接把延迟表存成一块几十 KB 的邻接矩阵，做流量调度和跨机房容灾切换时查任意两地延迟只要纳秒级。

在航空排班与区域物流调度系统里，几十个枢纽机场或分拨中心之间几乎两两存在直飞航线和公路干线。运筹优化引擎把两两距离和运费装进二维矩阵里，直接送进 [Floyd-Warshall 全源最短路](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或旅行商状态压缩规划里计算最优配送环线。

到了推荐系统和自然语言处理领域，矩阵形态就更常见了。比如计算 500 个热门标签或 300 篇面试鸭高频题解之间的两两余弦相似度，结果天然就是一张稠密加权邻接矩阵，而且可以直接塞进 NumPy、PyTorch 或显卡张量核心里一行代码完成批量运算。

在图形学与小规模游戏地图里，棋盘格、有限状态机转移表（比如游戏角色「站立、奔跑、跳跃、攻击」几种状态能否互相切换）也会用邻接矩阵存储，规则清晰到策划人员看表格都能直接改配置。

## 邻接矩阵和邻接表怎么划清界限

拿 [邻接矩阵](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 放在一起对比，核心决策就看两个数字和一个问题。

第一个数字是**顶点数上限 $V$**。面试或写工程时只要看到 $V \le 500$（甚至 $V \le 1000$ 且内存充裕），邻接矩阵占用的空间通常在几 MB 以内，完全不用焦虑内存爆炸；一旦 $V$ 上了万级，除非你是存位图压缩的特殊稠密图，否则果断换邻接表。

第二个数字是**稠密程度**。如果边数 $E$ 已经接近 $V^2$（比如完全图或相似度网络），邻接矩阵非但不会浪费空间，反而因为省去了链表指针和动态数组对象头，实际占用的字节数比邻接表还要更小。

第三个问题看**算法本身需不需要矩阵形态**。像 [Floyd-Warshall 全源最短路](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、朴素版稠密图 [Prim 最小生成树](https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、传递闭包判断以及 $k$ 步路径计数，天生就是围着 `matrix[i][j]` 写的，用邻接矩阵几行代码就能一气呵成。想看最短路在稠密与稀疏图上的选型差异，可以顺手对照 [Floyd vs Dijkstra 深度对比](https://algo.codefather.cn/compare/floyd-vs-dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现邻接矩阵与全源最短路

下面我们分两步亲手把邻接矩阵写透。第一步搭好支持无权与带权的通用 `AdjacencyMatrixGraph`，第二步直接把邻接矩阵和经典的五循环核心算法结合起来，亲眼看看为什么邻接矩阵在全源路径计算上这么优雅。

![邻接矩阵配合中转点 k 松弛，把 0 到 3 的距离从直达 12 刷新为中转 9](../../../../assets/whiteboard/adjacencyMatrix-floyd-relax-zh.jpg)

### 1、基础邻接矩阵实现

写带权邻接矩阵时有一个新手极容易踩的坑，那就是「无边标记值」的选型。如果边权允许为 `0`（比如免费中转站）甚至负数，千万不能拿 `0` 表示「没有边」，必须用 `Infinity`（或语言里的哨兵大数 `INF`）把「零代价连通」和「根本不通」彻底区分开。

#### 💻 带权邻接矩阵（AdjacencyMatrixGraph）

<details open>
<summary><b>Python</b></summary>

```python
import math


class AdjacencyMatrixGraph:
    def __init__(self, vertex_count: int, directed: bool = False):
        self.v = vertex_count
        self.directed = directed
        self.mat = [
            [0.0 if i == j else math.inf for j in range(vertex_count)]
            for i in range(vertex_count)
        ]

    def add_edge(self, u: int, v: int, weight: float = 1.0) -> None:
        self.mat[u][v] = weight
        if not self.directed:
            self.mat[v][u] = weight

    def has_edge(self, u: int, v: int) -> bool:
        return u != v and self.mat[u][v] != math.inf

    def remove_edge(self, u: int, v: int) -> None:
        self.mat[u][v] = 0.0 if u == v else math.inf
        if not self.directed:
            self.mat[v][u] = 0.0 if u == v else math.inf

    def neighbors(self, u: int) -> list[tuple[int, float]]:
        return [
            (j, self.mat[u][j])
            for j in range(self.v)
            if j != u and self.mat[u][j] != math.inf
        ]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AdjacencyMatrixGraph {
  constructor(vertexCount, directed = false) {
    this.v = vertexCount;
    this.directed = directed;
    // 无边用 Infinity 表示，主对角线（自身到自身）为 0
    this.mat = Array.from({ length: vertexCount }, (_, i) =>
      Array.from({ length: vertexCount }, (_, j) => (i === j ? 0 : Infinity))
    );
  }

  // O(1) 加边或更新边权
  addEdge(u, v, weight = 1) {
    this.mat[u][v] = weight;
    if (!this.directed) this.mat[v][u] = weight;
  }

  // O(1) 判断是否存在直接连通边
  hasEdge(u, v) {
    return u !== v && this.mat[u][v] !== Infinity;
  }

  // O(1) 删边
  removeEdge(u, v) {
    this.mat[u][v] = u === v ? 0 : Infinity;
    if (!this.directed) this.mat[v][u] = u === v ? 0 : Infinity;
  }

  // O(V) 扫描整行找出全部邻居
  neighbors(u) {
    const res = [];
    for (let j = 0; j < this.v; j++) {
      if (j !== u && this.mat[u][j] !== Infinity) {
        res.push({ to: j, weight: this.mat[u][j] });
      }
    }
    return res;
  }
}

// 运行演示与自测
const g = new AdjacencyMatrixGraph(4, false);
g.addEdge(0, 1, 10);
g.addEdge(0, 2, 0); // 验证 0 权边不会被误判为无边
g.addEdge(1, 3, 5);
console.log("0 的邻居:", g.neighbors(0));
g.removeEdge(0, 1);
const ok = g.hasEdge(0, 2) && g.mat[0][2] === 0 && !g.hasEdge(0, 1) && !g.hasEdge(1, 0) && g.hasEdge(3, 1);
console.log(ok ? "✅ 带权邻接矩阵 O(1) 增删查与 0 权边测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class AdjacencyMatrixGraph {
  public readonly mat: number[][];

  constructor(
    public readonly v: number,
    public readonly directed: boolean = false
  ) {
    this.mat = Array.from({ length: v }, (_, i) =>
      Array.from({ length: v }, (_, j) => (i === j ? 0 : Infinity))
    );
  }

  addEdge(u: number, v: number, weight = 1): void {
    this.mat[u][v] = weight;
    if (!this.directed) this.mat[v][u] = weight;
  }

  hasEdge(u: number, v: number): boolean {
    return u !== v && this.mat[u][v] !== Infinity;
  }

  removeEdge(u: number, v: number): void {
    this.mat[u][v] = u === v ? 0 : Infinity;
    if (!this.directed) this.mat[v][u] = u === v ? 0 : Infinity;
  }

  neighbors(u: number): Array<{ to: number; weight: number }> {
    const res: Array<{ to: number; weight: number }> = [];
    for (let j = 0; j < this.v; j++) {
      if (j !== u && this.mat[u][j] !== Infinity) {
        res.push({ to: j, weight: this.mat[u][j] });
      }
    }
    return res;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AdjacencyMatrixGraph {
    public static final int INF = 1_000_000_000;
    private final int[][] mat;
    private final boolean directed;

    public AdjacencyMatrixGraph(int v, boolean directed) {
        this.directed = directed;
        this.mat = new int[v][v];
        for (int i = 0; i < v; i++) {
            Arrays.fill(mat[i], INF);
            mat[i][i] = 0;
        }
    }

    public void addEdge(int u, int v, int weight) {
        mat[u][v] = weight;
        if (!directed) mat[v][u] = weight;
    }

    public boolean hasEdge(int u, int v) {
        return u != v && mat[u][v] < INF;
    }

    public void removeEdge(int u, int v) {
        mat[u][v] = (u == v) ? 0 : INF;
        if (!directed) mat[v][u] = (u == v) ? 0 : INF;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class AdjacencyMatrixGraph {
    static constexpr int INF = 1e9;
    std::vector<std::vector<int>> mat;
    bool directed;

public:
    explicit AdjacencyMatrixGraph(int v, bool isDirected = false)
        : mat(v, std::vector<int>(v, INF)), directed(isDirected) {
        for (int i = 0; i < v; ++i) mat[i][i] = 0;
    }

    void addEdge(int u, int v, int weight = 1) {
        mat[u][v] = weight;
        if (!directed) mat[v][u] = weight;
    }

    bool hasEdge(int u, int v) const {
        return u != v && mat[u][v] < INF;
    }

    void removeEdge(int u, int v) {
        mat[u][v] = (u == v) ? 0 : INF;
        if (!directed) mat[v][u] = (u == v) ? 0 : INF;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

const INF = 1_000_000_000

type AdjacencyMatrixGraph struct {
	mat      [][]int
	directed bool
}

func NewAdjacencyMatrixGraph(v int, directed bool) *AdjacencyMatrixGraph {
	mat := make([][]int, v)
	for i := 0; i < v; i++ {
		mat[i] = make([]int, v)
		for j := 0; j < v; j++ {
			if i != j {
				mat[i][j] = INF
			}
		}
	}
	return &AdjacencyMatrixGraph{mat: mat, directed: directed}
}

func (g *AdjacencyMatrixGraph) AddEdge(u, v, w int) {
	g.mat[u][v] = w
	if !g.directed {
		g.mat[v][u] = w
	}
}

func (g *AdjacencyMatrixGraph) HasEdge(u, v int) bool {
	return u != v && g.mat[u][v] < INF
}

func (g *AdjacencyMatrixGraph) RemoveEdge(u, v int) {
	if u == v {
		g.mat[u][v] = 0
	} else {
		g.mat[u][v] = INF
		if !g.directed {
			g.mat[v][u] = INF
		}
	}
}
```

</details>


跑完上面的自测你会发现，加边、改权重、删边和查边全都干净得像操作普通二维表格，不需要任何搜索循环。

### 2、进阶实战用邻接矩阵秒算全源最短路

邻接矩阵真正的魅力，在于把图论问题直接翻译成紧凑的矩阵运算。拿上面的带权矩阵稍作拷贝，套上短短五行的三层循环（中转点 `k` 放在最外层），就能一口气算出任意两座城市之间的最短通行耗时。

#### 💻 邻接矩阵全源最短路（Floyd-Warshall）

<details open>
<summary><b>Python</b></summary>

```python
import math


def floyd_warshall(matrix: list[list[float]]) -> list[list[float]]:
    n = len(matrix)
    dist = [row[:] for row in matrix]
    for k in range(n):
        for i in range(n):
            if dist[i][k] == math.inf:
                continue
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    return dist
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function floydWarshall(matrix) {
  const n = matrix.length;
  // 深拷贝一份距离矩阵，避免修改原图
  const dist = matrix.map((row) => row.slice());

  // 关键：中转顶点 k 必须放在最外层循环
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === Infinity) continue;
      for (let j = 0; j < n; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
        }
      }
    }
  }
  return dist;
}

// 运行演示与自测：4 座城市的直达耗时矩阵
const INF = Infinity;
const cityMat = [
  [0, 3, INF, 12],
  [INF, 0, 2, INF],
  [INF, INF, 0, 4],
  [INF, INF, INF, 0],
];
const shortest = floydWarshall(cityMat);
console.log("0 -> 3 原本直达 12，经 1->2 中转后最短:", shortest[0][3]);
console.log("完整最短距离矩阵:", shortest);
const ok = shortest[0][3] === 9 && shortest[0][2] === 5 && shortest[1][3] === 6;
console.log(ok ? "✅ 邻接矩阵全源最短路计算通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function floydWarshall(matrix: number[][]): number[][] {
  const n = matrix.length;
  const dist = matrix.map((row) => row.slice());

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      if (dist[i][k] === Infinity) continue;
      for (let j = 0; j < n; j++) {
        const throughK = dist[i][k] + dist[k][j];
        if (throughK < dist[i][j]) dist[i][j] = throughK;
      }
    }
  }
  return dist;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MatrixFloyd {
    static final int INF = 1_000_000_000;

    public static int[][] floydWarshall(int[][] matrix) {
        int n = matrix.length;
        int[][] dist = new int[n][n];
        for (int i = 0; i < n; i++) {
            System.arraycopy(matrix[i], 0, dist[i], 0, n);
        }
        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                if (dist[i][k] >= INF) continue;
                for (int j = 0; j < n; j++) {
                    if (dist[k][j] < INF && dist[i][k] + dist[k][j] < dist[i][j]) {
                        dist[i][j] = dist[i][k] + dist[k][j];
                    }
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
#include <algorithm>
#include <vector>

std::vector<std::vector<int>> floydWarshall(std::vector<std::vector<int>> dist) {
    constexpr int INF = 1e9;
    int n = static_cast<int>(dist.size());
    for (int k = 0; k < n; ++k) {
        for (int i = 0; i < n; ++i) {
            if (dist[i][k] >= INF) continue;
            for (int j = 0; j < n; ++j) {
                if (dist[k][j] < INF) {
                    dist[i][j] = std::min(dist[i][j], dist[i][k] + dist[k][j]);
                }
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

func floydWarshall(matrix [][]int) [][]int {
	const INF = 1_000_000_000
	n := len(matrix)
	dist := make([][]int, n)
	for i := range matrix {
		dist[i] = append([]int(nil), matrix[i]...)
	}
	for k := 0; k < n; k++ {
		for i := 0; i < n; i++ {
			if dist[i][k] >= INF {
				continue
			}
			for j := 0; j < n; j++ {
				if dist[k][j] < INF && dist[i][k]+dist[k][j] < dist[i][j] {
					dist[i][j] = dist[i][k] + dist[k][j]
				}
			}
		}
	}
	return dist
}
```

</details>


你可以点开运行看看输出的距离矩阵，原本不直接相连的节点 `0` 到 `3`，自动发现了经由 `1` 和 `2` 中转的更短路线。换成邻接表去写同样的全源最短路，代码量会直接膨胀一大截。

## 邻接矩阵的常见优化与变种

在实际工程和算法竞赛里，大家还会对朴素邻接矩阵做三类巧妙瘦身。

第一种是**压缩对称半矩阵**。无向图的邻接矩阵关于主对角线左右完全一样，如果空间实在吃紧，只存上三角或下三角的一半格子，通过简单下标映射就能把内存直接砍半。

第二种是**位图压缩邻接矩阵（BitSet Matrix）**。如果存的是无权图，每个格子其实只装 `0` 或 `1` 两个状态，拿 4 字节 `int` 来存足足浪费了 31 个比特。用 C++ 的 `std::bitset` 或位运算把 64 个顶点的连通状态压进一个 64 位整数里，不仅内存直降 32 倍，连求「两个用户有多少个共同好友」都能变成一次硬件级按位与 `row[u] & row[v]` 加 `popcount`，速度飙升几十倍。

第三种是**矩阵快速幂求定长路径**。需要计算「从 A 点恰好走 1000 步到达 B 点有几种走法」时，把邻接矩阵做 $1000$ 次相乘太慢，配合整数快速幂的思想，只要做大约 $\log_2(1000) \approx 10$ 次矩阵乘法就能精准出答案。

## 学完邻接矩阵后推荐继续学什么

把邻接矩阵和刚才的 [邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 吃透之后，图论存图三剑客就只差第三块拼图了。

第一步建议紧接着看 [边列表](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看什么时候连按顶点分组都不需要，直接把边摊成一条平铺数组反而最高效。

第二步顺势体验最依赖邻接矩阵的两大经典算法，也就是 [Floyd-Warshall 全源最短路](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和稠密图版本的 [Prim 最小生成树](https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，你会立刻体会到矩阵结构写起来有多省心。

第三步可以刷两道直接拿二维矩阵当输入的经典题，比如 [岛屿数量](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和下方列表里的「省份数量（LC 547）」，把二维下标扫描和连通性判断彻底练熟。

## 配套 LeetCode 真题

- [#547 省份数量](https://leetcode.cn/problems/number-of-provinces/) (Medium)
- [#1334 阈值距离内邻居最少的城市](https://leetcode.cn/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) (Medium)
- [#1615 最大网络秩](https://leetcode.cn/problems/maximal-network-rank/) (Medium)

## 常见问题 (FAQ)

**Q: 邻接矩阵的主对角线 matrix[i][i] 应该初始化成 0 还是无穷大？**

大多数最短路和距离矩阵场景里，顶点到自身的距离是 0，所以主对角线初始化为 0，其余无边位置初始化为无穷大。如果是专门统计「是否包含自环边」的无权图，则把对角线初始化为 0，遇到自环 (i, i) 时再置为 1。

**Q: 无向图的邻接矩阵一定是沿着主对角线对称的吗？**

是的。因为无向边没有方向之分，u 能到 v 就意味着 v 也能以相同权重回到 u，所以必然满足 matrix[u][v] === matrix[v][u]。如果在写代码或检查数据时发现不对称，通常是加边或删边漏改了对称位置。

**Q: 邻接矩阵能表示两个顶点之间有多条平行边（重边）吗？**

单个数值格子的标准邻接矩阵无法直接存多条不同权重的平行边。如果是无权多重图，可以把格子里的数字改成「平行边的条数」；如果是求最短路的带权图，遇到重边时通常只需保留权重更小的那一条，用 Math.min(matrix[u][v], w) 覆盖即可。

**Q: 为什么说稠密图用邻接矩阵有时比邻接表还省内存？**

当边数 E 接近 V² 时，邻接表既要存所有邻居编号（带权图还要存权重），每个内层动态数组还要承担对象头、预留扩容冗余容量和指针开销；而邻接矩阵直接铺平成紧密连续的原生类型二维数组，零对象包装，单位边内存反而更低。

**Q: 在有向图的邻接矩阵里，怎么一眼区分入度和出度？**

约定 matrix[u][v] 表示从 u 指向 v 的边时，记住口诀「行出列入」。把第 u 整行的非零有效边数加起来，就是顶点 u 的出度；把第 u 整列的有效边数加起来，就是顶点 u 的入度。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

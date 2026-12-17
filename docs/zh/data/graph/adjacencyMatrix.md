# 邻接矩阵 (Adjacency Matrix)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

邻接矩阵（Adjacency Matrix），用 V×V 二维矩阵存边权，O(1) 瞬间查两点是否有边，但空间 O(V²) 仅适合点数较少的稠密图。它的典型操作复杂度为访问 O(1)、查找 O(1)、插入 O(1)、删除 O(1)，空间复杂度为 O(V²)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(1)` | `O(V²)` | `O(1)` |

## 航空直飞的极速查表

鱼皮写过一个国内主要城市的航班查询小工具，一共就 40 座机场，几乎任意两座大城市之间都有直飞航线。用户点进来最常问的问题只有一句，从深圳到成都到底有没有直飞，飞行时间是多久？

前面学的邻接表很省内存，可遇到这种边极其密集的场景，每次查询两点之间通不通都得去翻一长串邻居列表，多少有点拖泥带水。

有没有一种存法，不管问哪两个点有没有边，**一行下标读取就能在 `O(1)` 时间内瞬间报出答案**？这就是邻接矩阵的看家本领。

## 一张方格表装下全图

邻接矩阵本质上就是一张 `V × V` 的二维数组方格表，其中 `V` 是图里的顶点总数。

行号代表起点，列号代表终点。如果起点 `u` 到终点 `v` 之间有直接连边，就在格子 `matrix[u][v]` 里写上 `1`（如果是带权重的图，就直接填上具体的距离或耗时）；如果两点之间不通，就写上 `0`（加权图通常填无穷大 `Infinity`，防止和权重为 0 的真边搞混）。

## 亲手填一张小矩阵

咱们拿刚才一样的 4 个节点 `0、1、2、3` 和三条无向边 `(0, 1)`、`(0, 2)`、`(1, 3)`，亲手把 4×4 矩阵填出来。

```text
    0  1  2  3
0 [ 0, 1, 1, 0 ]
1 [ 1, 0, 0, 1 ]
2 [ 1, 0, 0, 0 ]
3 [ 0, 1, 0, 0 ]
```

盯着这张表看两秒，你能发现两个超直观的规律。

第一，因为是无向图，`0` 连着 `1` 就意味着 `1` 也连着 `0`，所以整张矩阵沿着左上到右下的主对角线**完全左右对称**，`matrix[u][v]` 永远等于 `matrix[v][u]`。如果换成有向图，这种对称性就会消失。

第二，查询速度非常痛快。想知道 `1` 和 `3` 通不通，直接读取 `matrix[1][3]` 等于 `1`，一步出结果！

想临时取消 `(0, 2)` 这条航线，把 `matrix[0][2]` 和 `matrix[2][0]` 改回 `0`，同样只要 `O(1)`。

## 什么时候该用和避坑

邻接矩阵最擅长伺候「顶点数不多、边却密密麻麻」的稠密图。比如多源最短路经典的 Floyd 算法，三层循环全靠 `dist[i][j]` 矩阵原地更新；在计算机图形学和图神经网络（GNN）里，把图写成邻接矩阵后，还能直接丢给 GPU 做高速矩阵乘法，连多步可达路径都能靠矩阵自乘算出来。

不过它的致命短板同样非常刺眼，千万别盲目乱用。

第一是内存呈平方级暴涨。顶点数 `V` 只有 500 时，矩阵才 25 万个格子，轻轻松松；一旦 `V` 涨到 10 万，矩阵格子瞬间飙到 100 亿个，普通机器直接内存溢出报错。

第二是找邻居效率偏低。就算 `2` 号节点全图只连着 `0` 号这 1 个孤零零的邻居，你想在邻接矩阵里找出 `2` 的所有邻居，也必须把第 2 行的全部 `V` 个格子从头到尾检查一遍，耗时 `O(V)`。所以工程里一般把「顶点数是否超过几千」当分水岭，点多边少果断换邻接表。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class AdjacencyMatrixGraph:
    def __init__(self, n: int):
        self.mat = [[0] * n for _ in range(n)]

    def add_edge(self, u: int, v: int, weight: int = 1, directed: bool = False) -> None:
        self.mat[u][v] = weight
        if not directed:
            self.mat[v][u] = weight

    def has_edge(self, u: int, v: int) -> bool:
        return self.mat[u][v] != 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AdjacencyMatrixGraph {
  constructor(n) {
    this.n = n;
    this.mat = Array.from({ length: n }, () => Array(n).fill(0));
  }
  addEdge(u, v, weight = 1, directed = false) {
    this.mat[u][v] = weight;
    if (!directed) this.mat[v][u] = weight;
  }
  hasEdge(u, v) { return this.mat[u][v] !== 0; }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class AdjacencyMatrixGraph {
  mat: number[][];
  constructor(public readonly n: number) {
    this.mat = Array.from({ length: n }, () => Array<number>(n).fill(0));
  }
  addEdge(u: number, v: number, weight = 1, directed = false): void {
    this.mat[u][v] = weight;
    if (!directed) this.mat[v][u] = weight;
  }
  hasEdge(u: number, v: number): boolean { return this.mat[u][v] !== 0; }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class AdjacencyMatrixGraph {
    private final int[][] mat;
    public AdjacencyMatrixGraph(int n) { mat = new int[n][n]; }
    public void addEdge(int u, int v, int w, boolean directed) {
        mat[u][v] = w;
        if (!directed) mat[v][u] = w;
    }
    public boolean hasEdge(int u, int v) { return mat[u][v] != 0; }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

struct AdjacencyMatrixGraph {
    std::vector<std::vector<int>> mat;
    explicit AdjacencyMatrixGraph(int n) : mat(n, std::vector<int>(n, 0)) {}
    void addEdge(int u, int v, int w = 1, bool directed = false) {
        mat[u][v] = w;
        if (!directed) mat[v][u] = w;
    }
    bool hasEdge(int u, int v) const { return mat[u][v] != 0; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type AdjacencyMatrixGraph struct{ Mat [][]int }

func NewAdjMatrix(n int) *AdjacencyMatrixGraph {
	m := make([][]int, n)
	for i := range m { m[i] = make([]int, n) }
	return &AdjacencyMatrixGraph{Mat: m}
}
func (g *AdjacencyMatrixGraph) AddEdge(u, v, w int, directed bool) {
	g.Mat[u][v] = w
	if !directed { g.Mat[v][u] = w }
}
```

</details>

## 配套 LeetCode 真题

- [#547 省份数量](https://leetcode.cn/problems/number-of-provinces/) (Medium)

## 常见问题 (FAQ)

**Q: 邻接矩阵 的时间和空间复杂度分别是多少？**

邻接矩阵 的核心时间复杂度为 O(1)，空间复杂度为 O(V²)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 邻接矩阵？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 邻接矩阵？**

用 V×V 二维矩阵存边权，O(1) 瞬间查两点是否有边，但空间 O(V²) 仅适合点数较少的稠密图。在图结构相关的刷题或工程研发中，当你遇到与 邻接矩阵、Adjacency Matrix、adjacencyMatrix 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，邻接矩阵 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 邻接矩阵 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 邻接矩阵 在真实后端或前端软件工程中有哪些应用？**

作为图结构中的基础构建模块，邻接矩阵 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 邻接矩阵 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

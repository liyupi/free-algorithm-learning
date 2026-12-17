# 邻接表 (Adjacency List)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

邻接表（Adjacency List），为每个顶点维护邻居列表，空间 O(V + E)，遍历所有邻居极快，95% 稀疏图题目的默认存图方式。它的典型操作复杂度为访问 O(deg)、查找 O(deg)、插入 O(1)、删除 O(deg)，空间复杂度为 O(V + E)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(deg)` | `O(V + E)` | `O(deg)` |

## 通讯录式存图法

鱼皮接了个需求，要做一个类似微博的用户关注系统。平台一共有 100 万注册用户，平均每个人只关注了大概 50 个博主。

如果拿一张 100 万乘 100 万的二维表格来登记「谁关注了谁」，哪怕一个格子只占 1 个字节，整张表也需要整整 1 TB 内存！更离谱的是，这张大表里 99.99% 的格子全是空白，纯属拿真金白银买空气。

想想自己的手机通讯录就明白了。你的手机里绝不会把全国 14 亿人的名字全抄下来再挨个打勾，你只记了真正跟你有联系的那几十个好友。

**邻接表干的正是这件事，只给每个顶点配一张小清单，专门写下跟它有直接连线的邻居。**

## 跟着手算存一张图

假设地图上有 4 座城市，编号分别是 `0、1、2、3`，它们之间修通了三条双向公路，分别是 `(0, 1)`、`(0, 2)` 和 `(1, 3)`。

用邻接表存起来清爽得像一张清单。

1. 城市 `0` 的邻居清单是 `[1, 2]`。
2. 城市 `1` 的邻居清单是 `[0, 3]`。
3. 城市 `2` 的邻居清单是 `[0]`。
4. 城市 `3` 的邻居清单是 `[1]`。

如果道路还带公里数（加权图），就把清单里的单个数字换成二元组，比如城市 `0` 存成 `[(1, 15), (2, 8)]`，表示去 1 号城市 15 公里，去 2 号城市 8 公里。

看看内存省了多少。整张图只需要为 `V` 个顶点建表头，再把 `E` 条边放进去（无向图每条边放两遍），总空间复杂度严格只有 `O(V + E)`。放到前面 100 万用户、每人 50 关注的微博场景里，内存从 1 TB 暴降到几百 MB，一台普通服务器轻轻松松吃下来。

而且当你想知道「城市 `0` 直达哪些地方」时，直接取出 `0` 的小清单 `[1, 2]` 遍历完事，一眼都不会多看无关城市。

## 工程场景与短板

现实世界里绝大多数真实网络都是「稀疏图」（点非常多，每个点连的边却很少），比如社交好友关系、高德地图的全国道路网、网页超链接拓扑、微服务之间的调用依赖图，几乎清一色拿邻接表当默认存储结构。咱们刷算法题写 BFS、DFS 或者 Dijkstra 最短路，十有八九也是先建邻接表。

当然它也不是全能冠军，有两个小缺点用的时候得心里有数。

第一，如果你高频追问「城市 `u` 和城市 `v` 之间有没有直达路」，邻接表没法一步出结果，最坏要把 `u` 的整条邻居清单遍历一遍，耗时 `O(degree(u))`。如果业务里既想省内存又想 `O(1)` 快速判断两点通不通，可以把每个点的邻居列表从数组升级成哈希集合（HashSet）。

第二，写代码建无向图的邻接表时，新手经常手一抖只写了 `graph[u].push(v)`，忘了补上对称的 `graph[v].push(u)`，结果好端端的双向公路被写成单行道，排查半天都找不出问题在哪。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class AdjacencyListGraph:
    def __init__(self, n: int):
        self.adj: list[list[tuple[int, int]]] = [[] for _ in range(n)]

    def add_edge(self, u: int, v: int, weight: int = 1, directed: bool = False) -> None:
        self.adj[u].append((v, weight))
        if not directed:
            self.adj[v].append((u, weight))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AdjacencyListGraph {
  constructor(n) {
    this.adj = Array.from({ length: n }, () => []);
  }
  addEdge(u, v, weight = 1, directed = false) {
    this.adj[u].push({ to: v, weight });
    if (!directed) this.adj[v].push({ to: u, weight });
  }
  neighbors(u) { return this.adj[u]; }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface Edge { to: number; weight: number; }
export class AdjacencyListGraph {
  adj: Edge[][];
  constructor(n: number) { this.adj = Array.from({ length: n }, () => []); }
  addEdge(u: number, v: number, weight = 1, directed = false): void {
    this.adj[u].push({ to: v, weight });
    if (!directed) this.adj[v].push({ to: u, weight });
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AdjacencyListGraph {
    private final List<List<int[]>> adj;
    public AdjacencyListGraph(int n) {
        adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    }
    public void addEdge(int u, int v, int w, boolean directed) {
        adj.get(u).add(new int[]{v, w});
        if (!directed) adj.get(v).add(new int[]{u, w});
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <utility>

struct AdjacencyListGraph {
    std::vector<std::vector<std::pair<int,int>>> adj;
    explicit AdjacencyListGraph(int n) : adj(n) {}
    void addEdge(int u, int v, int w = 1, bool directed = false) {
        adj[u].push_back({v, w});
        if (!directed) adj[v].push_back({u, w});
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type Edge struct{ To, Weight int }
type AdjacencyListGraph struct{ Adj [][]Edge }

func NewAdjList(n int) *AdjacencyListGraph { return &AdjacencyListGraph{Adj: make([][]Edge, n)} }
func (g *AdjacencyListGraph) AddEdge(u, v, w int, directed bool) {
	g.Adj[u] = append(g.Adj[u], Edge{v, w})
	if !directed { g.Adj[v] = append(g.Adj[v], Edge{u, w}) }
}
```

</details>

## 配套 LeetCode 真题

- [#133 克隆图](https://leetcode.cn/problems/clone-graph/) (Medium)

## 常见问题 (FAQ)

**Q: 邻接表 的时间和空间复杂度分别是多少？**

邻接表 的核心时间复杂度为 O(deg)，空间复杂度为 O(V + E)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 邻接表？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 邻接表？**

为每个顶点维护邻居列表，空间 O(V + E)，遍历所有邻居极快，95% 稀疏图题目的默认存图方式。在图结构相关的刷题或工程研发中，当你遇到与 邻接表、Adjacency List、adjacencyList 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，邻接表 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 邻接表 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 邻接表 在真实后端或前端软件工程中有哪些应用？**

作为图结构中的基础构建模块，邻接表 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 邻接表 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

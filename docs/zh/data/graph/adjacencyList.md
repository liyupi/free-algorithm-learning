# 邻接表 (Adjacency List)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

邻接表是图论里最常用的存图方式，核心做法是给每个顶点单独挂一张「邻居名单」，只记录和它直接相连的顶点和边权。它的最大特点是空间只花 $O(V + E)$，遍历某个顶点的全部邻居时不需要扫描无关节点，而判断任意两点之间有没有边则需要沿着其中一方的邻居列表查一遍。

日常开发的社交好友关系、电商商品推荐网络、地图路口连接以及力扣九成以上的图论题目，底层存图首选基本都是邻接表。

刚开始接触图论的同学，最先需要记住的核心直觉就是「按需记录邻居」。只要把这一点看透，你就能立刻明白为什么稀疏图用邻接表能省下成百上千倍内存，也能顺畅衔接后面的广度优先搜索、深度优先搜索和最短路径算法。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(deg)` | `O(V + E)` | `O(deg)` |

![邻接表 Whiteboard Diagram](../../../../assets/whiteboard/adjacencyList-zh.jpg)

## 从好友通讯录看懂邻接表

鱼皮做编程导航社区的时候，全站注册用户早就超过了十万人。假设我们要把用户之间的好友关系存进计算机内存里，最容易想到的土办法是画一张十万行、十万列的超大表格，谁和谁是好友就在交叉格子里打个勾。

![稀疏图用大表格全是浪费的零，而邻接表只存真实好友关系](../../../../assets/whiteboard/adjacencyList-contact-book-zh.jpg)

可稍微算笔账你就会倒吸一口凉气。普通用户的好友一般也就几十到几百人，那张十万乘以十万的表格里塞了整整一百亿个格子，里面超过百分之九十九点九全是空荡荡的零，光存这张表就得吃掉几十 GB 内存，服务器瞬间就扛不住了。

邻接表（Adjacency List）换了一种特别务实的思路。既然每个人只和一小撮人有联系，那我们干脆给每个顶点发一张专属的「通讯录」，只把真正和它直接相连的邻居写进名单里，没关系的陌生人压根儿不用占位。

落到计算机内存里，邻接表由两层结构拼装而成。外层通常是一个长度为顶点数 $V$ 的数组（如果顶点编号不是连续整数，比如用户名或城市名，外层就换成哈希表），数组的第 $u$ 格存着顶点 $u$ 对应的邻居容器。内层容器既可以是动态数组（像 Java 的 `ArrayList`、C++ 的 `std::vector`、JavaScript 的数组），也可以是链表或者哈希集合。

举个直观的小例子，假设我们有 4 个顶点 `0, 1, 2, 3`，存在三条无向边 `(0, 1)`、`(0, 2)` 和 `(1, 3)`。用邻接表存下来长这样，顶点 `0` 的名单里记着 `[1, 2]`，顶点 `1` 的名单里记着 `[0, 3]`，顶点 `2` 记着 `[0]`，顶点 `3` 记着 `[1]`。整张图一共 4 个槽位外加 6 个邻居记录，干净利落，没有任何一个浪费的空格。

**现实世界里绝大多数图都是「顶点极多、每人邻居很少」的稀疏图，邻接表把空间复杂度从 $O(V^2)$ 直接压到 $O(V + E)$，这就是它统治工程界和算法面试的根本原因。**

## 为什么遍历邻居特别快

看清内存排布之后，邻接表每一项操作的快慢就完全顺理成章了。

在图论算法里，最常干的活儿并不是反复问「顶点 A 和顶点 B 有没有连线」，而是站在当前顶点 `u` 上，把它的所有邻居一口气扫一遍，继续向外扩散。不管是 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 还是 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，主循环里写得最多的代码就是 `for (const v of adj[u])`。

因为邻接表把 `u` 的全部邻居紧紧收拢在同一个列表里，程序扫一遍正好只看 $\text{deg}(u)$ 个元素（也就是顶点 `u` 的度数，连着几条边就看几次）。整张图全部顶点扫完一圈，每条有向边只被看 1 次，每条无向边被看 2 次，总耗时稳稳锁在 $O(V + E)$。

新增一条边同样非常痛快。往 `adj[u]` 尾部追加一个邻居编号，借助动态数组的均摊特性，几乎每次都能在 $O(1)$ 内完成。

那邻接表的短板在哪儿呢？短板出现在「点名查边」和「删除指定边」这两个动作上。如果产品经理突然问你「用户 1024 和用户 8848 是不是好友」，程序拿到邻接表后没法一步直达，只能翻开 `adj[1024]` 从头往后逐个比对，耗时是 $O(\text{deg}(u))$。删边也一样，得先在名单里找到目标再摘掉。

我们可以把邻接表常见操作的复杂度汇总成一张速查表，方便你和底层动作一一对应。

| 常见操作 | 底层发生了什么 | 时间复杂度 |
| --- | --- | --- |
| 整体空间占用 | 外层 $V$ 个槽位，内层共存放 $E$ 条有向边或 $2E$ 条无向边记录 | $O(V + E)$ |
| 添加一条边 `(u, v)` | 直接向 `adj[u]` 尾部追加 `v`（无向图再追加 `adj[v]`） | 均摊 $O(1)$ |
| 遍历顶点 `u` 全部邻居 | 直接顺着 `adj[u]` 从头扫到尾，不碰任何无关顶点 | $O(\text{deg}(u))$ |
| 查询边 `(u, v)` 是否存在 | 顺序扫描 `adj[u]` 查找目标（换哈希集合可降至均摊 $O(1)$） | $O(\text{deg}(u))$ |
| 删除指定边 `(u, v)` | 在 `adj[u]` 中定位并移除 `v`，动态数组删中间需补位 | $O(\text{deg}(u))$ |
| 新增一个孤立顶点 | 向外层动态数组追加一个空列表，或向哈希表插入新键 | 均摊 $O(1)$ |

如果你在工程里既想要邻接表的省内存，又经常需要瞬间判断两点有没有连边，可以把内层列表换成哈希集合（`Set` / `HashSet`），或者把每个顶点的邻居排序后配合二分查找，这样就能在时间和内存之间拿到很舒服的平衡。

## 企业级项目里的邻接表实战

很多同学刷题时只把邻接表当成 `List<List<Integer>>` 模板，其实到了大厂生产系统里，邻接表的思想撑起了大批核心服务。

社交网络的好友推荐和关注图谱是最典型的例子。像微信好友、微博关注或者编程导航社区里的用户互关，注册账号动辄千万甚至上亿级，但平均每人只连着几百条边。后台图存储引擎会按用户 ID 分片保存各自的邻接列表，你在个人主页点开「可能认识的人」时，后端正是顺着你的一度邻接表再往外跳两步，用极小的内存开销算出共同好友数。

城市地图与导航路网同样离不开邻接表。一座特大城市可能有几十万个十字路口，但每个路口连接的道路通常只有 3 到 5 条，是一张极度稀疏的图。高德或百度地图在内存里把路口存成顶点、把相连路段及其通行耗时存成邻接表里的带权边，[Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [A* 启发式寻路](https://algo.codefather.cn/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 才能在几十毫秒内帮你规划出躲避拥堵的路线。

在现代微服务与云原生架构里，接口链路追踪系统（像 SkyWalking、Jaeger）每天要收集成百上千个微服务之间的调用关系。每个服务节点只维护自己直接调用的下游服务列表，系统就能在控制台快速画出整套服务拓扑图，并在某个核心接口超时的时候，顺着邻接表迅速定位波及范围。

甚至在面试鸭的知识点图谱推荐里，每一道算法题和前置知识点之间也会构成一张稀疏关联图。用邻接表把「学完 A 推荐先刷 B 和 C」的关系串起来，系统推荐关联题目的耗时几乎可以忽略不计。

## 邻接表和邻接矩阵怎么选

刚学图论时，大家最常纠结的就是 [邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [邻接矩阵](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 到底该挑哪一个，顺带还会和 [边列表](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 搞混。

判断标准其实特别简单，先看顶点数 $V$ 和边数 $E$ 的比例。假如一张图有 10 万个顶点、20 万条边，邻接表总共只占几十 MB 内存；要是硬上邻接矩阵，光开辟 $10^5 \times 10^5$ 的二维数组就会直接内存溢出崩掉。

反过来，如果题目一共就 200 个城市，而且城市之间几乎两两都有直飞航线（也就是边数接近 $V^2$ 的稠密图），或者你马上要写三重循环的 [Floyd-Warshall 全源最短路](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，那邻接矩阵写起来就顺手得多，不仅查边一步到位，连续二维数组还能吃满 CPU 缓存红利。

至于边列表，它压根儿不按顶点分组，只是把所有边一股脑儿塞进一条扁平数组里。当你不需要查「某个点的邻居」，而是要把全图所有边按权值排个序（比如跑 [Kruskal 最小生成树](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)）时，边列表才是最省事的拍档。

## 动手实现动态数组版与链式前向星

纸上谈兵总隔着一层，我们分两步把邻接表亲手写出来。第一步先写日常面试和业务开发用得最多的动态数组 / 哈希表版邻接表，第二步再带你认识竞赛和底层 C++ / 游戏引擎里追求极致零碎内存优化的「静态数组邻接表（链式前向星）」。

![链式前向星用三条静态数组 head / to / next 串起顶点全部出边](../../../../assets/whiteboard/adjacencyList-forward-star-zh.jpg)

### 1、先写一份通用清晰的邻接表

日常刷题时，如果顶点编号是 `0` 到 `n - 1` 的整数，用「数组套动态数组」性能最好、代码最短。下面的 `AdjacencyListGraph` 同时支持有向和无向开关，内置了加边、查边、删边、求度数和取邻居操作，并附带了自测校验。你可以切换六种语言对照阅读，在 JavaScript 标签页直接点击「运行代码」看看效果。

#### 💻 动态数组邻接表（AdjacencyListGraph）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


class AdjacencyListGraph:
    def __init__(self, vertex_count: int, directed: bool = False):
        self.v = vertex_count
        self.directed = directed
        self.adj = [[] for _ in range(vertex_count)]

    def add_edge(self, u: int, v: int) -> None:
        self.adj[u].append(v)
        if not self.directed:
            self.adj[v].append(u)

    def has_edge(self, u: int, v: int) -> bool:
        return v in self.adj[u]

    def remove_edge(self, u: int, v: int) -> None:
        self.adj[u] = [x for x in self.adj[u] if x != v]
        if not self.directed:
            self.adj[v] = [x for x in self.adj[v] if x != u]

    def bfs(self, start: int) -> list[int]:
        visited = [False] * self.v
        visited[start] = True
        queue = deque([start])
        order = []
        while queue:
            cur = queue.popleft()
            order.append(cur)
            for nxt in self.adj[cur]:
                if not visited[nxt]:
                    visited[nxt] = True
                    queue.append(nxt)
        return order
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AdjacencyListGraph {
  constructor(vertexCount, directed = false) {
    this.v = vertexCount;
    this.directed = directed;
    // 注意：不能写 new Array(v).fill([])，否则会共享同一个数组引用
    this.adj = Array.from({ length: vertexCount }, () => []);
  }

  // 均摊 O(1) 加边
  addEdge(u, v) {
    this.adj[u].push(v);
    if (!this.directed) {
      this.adj[v].push(u);
    }
  }

  // O(deg(u)) 查询两点是否直接相连
  hasEdge(u, v) {
    return this.adj[u].includes(v);
  }

  // O(deg(u)) 删边，无向图需对称删除两端
  removeEdge(u, v) {
    this.adj[u] = this.adj[u].filter((x) => x !== v);
    if (!this.directed) {
      this.adj[v] = this.adj[v].filter((x) => x !== u);
    }
  }

  neighbors(u) {
    return this.adj[u];
  }

  // O(V + E) 广度优先遍历，体验邻接表遍历邻居的流畅感
  bfs(start) {
    const visited = new Array(this.v).fill(false);
    const queue = [start];
    const order = [];
    visited[start] = true;
    for (let head = 0; head < queue.length; head++) {
      const cur = queue[head];
      order.push(cur);
      for (const nxt of this.adj[cur]) {
        if (!visited[nxt]) {
          visited[nxt] = true;
          queue.push(nxt);
        }
      }
    }
    return order;
  }
}

// 运行演示与自测
const g = new AdjacencyListGraph(5, false);
g.addEdge(0, 1);
g.addEdge(0, 2);
g.addEdge(1, 3);
g.addEdge(2, 4);
console.log("顶点 0 的邻居:", g.neighbors(0));
console.log("BFS 访问顺序:", g.bfs(0));
g.removeEdge(0, 2);
const ok = g.hasEdge(0, 1) && !g.hasEdge(0, 2) && !g.hasEdge(2, 0) && g.bfs(0).join(",") === "0,1,3";
console.log(ok ? "✅ 动态数组邻接表增删查与遍历全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class AdjacencyListGraph {
  private readonly adj: number[][];

  constructor(
    public readonly v: number,
    public readonly directed: boolean = false
  ) {
    this.adj = Array.from({ length: v }, () => []);
  }

  addEdge(u: number, v: number): void {
    this.adj[u].push(v);
    if (!this.directed) this.adj[v].push(u);
  }

  hasEdge(u: number, v: number): boolean {
    return this.adj[u].includes(v);
  }

  removeEdge(u: number, v: number): void {
    this.adj[u] = this.adj[u].filter((x) => x !== v);
    if (!this.directed) {
      this.adj[v] = this.adj[v].filter((x) => x !== u);
    }
  }

  neighbors(u: number): readonly number[] {
    return this.adj[u];
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AdjacencyListGraph {
    private final List<List<Integer>> adj;
    private final boolean directed;

    public AdjacencyListGraph(int vertexCount, boolean directed) {
        this.directed = directed;
        this.adj = new ArrayList<>(vertexCount);
        for (int i = 0; i < vertexCount; i++) {
            adj.add(new ArrayList<>());
        }
    }

    public void addEdge(int u, int v) {
        adj.get(u).add(v);
        if (!directed) adj.get(v).add(u);
    }

    public boolean hasEdge(int u, int v) {
        return adj.get(u).contains(v);
    }

    public void removeEdge(int u, int v) {
        adj.get(u).remove(Integer.valueOf(v));
        if (!directed) adj.get(v).remove(Integer.valueOf(u));
    }

    public List<Integer> neighbors(int u) {
        return adj.get(u);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

class AdjacencyListGraph {
    std::vector<std::vector<int>> adj;
    bool directed;

public:
    explicit AdjacencyListGraph(int v, bool isDirected = false)
        : adj(v), directed(isDirected) {}

    void addEdge(int u, int v) {
        adj[u].push_back(v);
        if (!directed) adj[v].push_back(u);
    }

    bool hasEdge(int u, int v) const {
        const auto& list = adj[u];
        return std::find(list.begin(), list.end(), v) != list.end();
    }

    void removeEdge(int u, int v) {
        auto eraseVal = [](std::vector<int>& vec, int target) {
            vec.erase(std::remove(vec.begin(), vec.end(), target), vec.end());
        };
        eraseVal(adj[u], v);
        if (!directed) eraseVal(adj[v], u);
    }

    const std::vector<int>& neighbors(int u) const { return adj[u]; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type AdjacencyListGraph struct {
	adj      [][]int
	directed bool
}

func NewAdjacencyListGraph(v int, directed bool) *AdjacencyListGraph {
	return &AdjacencyListGraph{adj: make([][]int, v), directed: directed}
}

func (g *AdjacencyListGraph) AddEdge(u, v int) {
	g.adj[u] = append(g.adj[u], v)
	if !g.directed {
		g.adj[v] = append(g.adj[v], u)
	}
}

func (g *AdjacencyListGraph) HasEdge(u, v int) bool {
	for _, x := range g.adj[u] {
		if x == v {
			return true
		}
	}
	return false
}

func (g *AdjacencyListGraph) RemoveEdge(u, v int) {
	filter := func(s []int, target int) []int {
		out := s[:0]
		for _, x := range s {
			if x != target {
				out = append(out, x)
			}
		}
		return out
	}
	g.adj[u] = filter(g.adj[u], v)
	if !g.directed {
		g.adj[v] = filter(g.adj[v], u)
	}
}
```

</details>


写完这份代码你会注意到一个非常经典的工程细节。删除无向边 `(u, v)` 时，千万记得同时把 `adj[u]` 里的 `v` 和 `adj[v]` 里的 `u` 都清理干净，漏删一边就会造出「单向幽灵边」，后面跑连通块和找环全都会出诡异结果。

### 2、进阶认识链式前向星（零碎片静态数组版）

写业务用上面的动态数组套列表已经足够优秀了，可在处理百万级顶点、千万级边的超大图引擎或者严苛的算法竞赛里，创建上百万个小 `ArrayList` 或 `std::vector` 对象会产生大量堆内存碎片和垃圾回收压力。

老手们会祭出一个叫「链式前向星（Forward Star）」或者压缩稀疏行（CSR）的技巧。核心思路很巧妙，它只开辟三条平铺的一维定长数组 `head`、`to` 和 `next`。`head[u]` 记住顶点 `u` 最新加入的那条边在数组里的编号，`to[idx]` 记这条边指向谁，`next[idx]` 像链表指针一样指向上一条从 `u` 出发的边编号，遇到 `-1` 说明扫完了。整张图没有任何对象包装，全在连续数组里飞奔。

#### 💻 静态数组邻接表 - 链式前向星（ForwardStarGraph）

<details open>
<summary><b>Python</b></summary>

```python
class ForwardStarGraph:
    def __init__(self, vertex_count: int, max_edges: int):
        self.head = [-1] * vertex_count
        self.to = [0] * max_edges
        self.weight = [0] * max_edges
        self.next = [-1] * max_edges
        self.edge_count = 0

    def add_edge(self, u: int, v: int, w: int = 1) -> None:
        idx = self.edge_count
        self.edge_count += 1
        self.to[idx] = v
        self.weight[idx] = w
        self.next[idx] = self.head[u]
        self.head[u] = idx

    def out_edges(self, u: int) -> list[tuple[int, int]]:
        res = []
        e = self.head[u]
        while e != -1:
            res.append((self.to[e], self.weight[e]))
            e = self.next[e]
        return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ForwardStarGraph {
  constructor(vertexCount, maxEdges) {
    // head[u] 指向顶点 u 最新加入的那条边下标，-1 代表空链
    this.head = new Int32Array(vertexCount).fill(-1);
    this.to = new Int32Array(maxEdges);
    this.weight = new Int32Array(maxEdges);
    this.next = new Int32Array(maxEdges);
    this.edgeCount = 0;
  }

  // O(1) 头插法添加有向带权边，零堆对象分配
  addEdge(u, v, w = 1) {
    const idx = this.edgeCount++;
    this.to[idx] = v;
    this.weight[idx] = w;
    this.next[idx] = this.head[u];
    this.head[u] = idx;
  }

  // 顺着 head[u] -> next[e] 遍历顶点 u 的全部出边
  getOutEdges(u) {
    const res = [];
    for (let e = this.head[u]; e !== -1; e = this.next[e]) {
      res.push({ to: this.to[e], weight: this.weight[e] });
    }
    return res;
  }
}

// 运行演示与自测
const fs = new ForwardStarGraph(4, 10);
fs.addEdge(0, 1, 5);
fs.addEdge(0, 2, 3);
fs.addEdge(0, 3, 8);
fs.addEdge(2, 3, 2);
const edgesFrom0 = fs.getOutEdges(0);
console.log("顶点 0 的出边（头插逆序）:", edgesFrom0);
const sumW = edgesFrom0.reduce((acc, e) => acc + e.weight, 0);
console.log(edgesFrom0.length === 3 && sumW === 16 ? "✅ 链式前向星静态数组邻接表通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class ForwardStarGraph {
  private head: Int32Array;
  private to: Int32Array;
  private weight: Int32Array;
  private next: Int32Array;
  private edgeCount = 0;

  constructor(vertexCount: number, maxEdges: number) {
    this.head = new Int32Array(vertexCount).fill(-1);
    this.to = new Int32Array(maxEdges);
    this.weight = new Int32Array(maxEdges);
    this.next = new Int32Array(maxEdges);
  }

  addEdge(u: number, v: number, w = 1): void {
    const idx = this.edgeCount++;
    this.to[idx] = v;
    this.weight[idx] = w;
    this.next[idx] = this.head[u];
    this.head[u] = idx;
  }

  getOutEdges(u: number): Array<{ to: number; weight: number }> {
    const res: Array<{ to: number; weight: number }> = [];
    for (let e = this.head[u]; e !== -1; e = this.next[e]) {
      res.push({ to: this.to[e], weight: this.weight[e] });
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

public class ForwardStarGraph {
    private final int[] head, to, weight, next;
    private int edgeCount = 0;

    public ForwardStarGraph(int vertexCount, int maxEdges) {
        head = new int[vertexCount];
        Arrays.fill(head, -1);
        to = new int[maxEdges];
        weight = new int[maxEdges];
        next = new int[maxEdges];
    }

    public void addEdge(int u, int v, int w) {
        int idx = edgeCount++;
        to[idx] = v;
        weight[idx] = w;
        next[idx] = head[u];
        head[u] = idx;
    }

    public List<int[]> outEdges(int u) {
        List<int[]> res = new ArrayList<>();
        for (int e = head[u]; e != -1; e = next[e]) {
            res.add(new int[]{to[e], weight[e]});
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

class ForwardStarGraph {
    std::vector<int> head, to, weight, next;
    int edgeCount = 0;

public:
    ForwardStarGraph(int v, int maxEdges)
        : head(v, -1), to(maxEdges), weight(maxEdges), next(maxEdges) {}

    void addEdge(int u, int v, int w = 1) {
        int idx = edgeCount++;
        to[idx] = v;
        weight[idx] = w;
        next[idx] = head[u];
        head[u] = idx;
    }

    std::vector<std::pair<int, int>> outEdges(int u) const {
        std::vector<std::pair<int, int>> res;
        for (int e = head[u]; e != -1; e = next[e]) {
            res.emplace_back(to[e], weight[e]);
        }
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type EdgeItem struct{ To, Weight int }

type ForwardStarGraph struct {
	head, to, weight, next []int
	edgeCount              int
}

func NewForwardStarGraph(v, maxEdges int) *ForwardStarGraph {
	head := make([]int, v)
	for i := range head {
		head[i] = -1
	}
	return &ForwardStarGraph{
		head:   head,
		to:     make([]int, maxEdges),
		weight: make([]int, maxEdges),
		next:   make([]int, maxEdges),
	}
}

func (g *ForwardStarGraph) AddEdge(u, v, w int) {
	idx := g.edgeCount
	g.edgeCount++
	g.to[idx] = v
	g.weight[idx] = w
	g.next[idx] = g.head[u]
	g.head[u] = idx
}

func (g *ForwardStarGraph) OutEdges(u int) []EdgeItem {
	var res []EdgeItem
	for e := g.head[u]; e != -1; e = g.next[e] {
		res = append(res, EdgeItem{g.to[e], g.weight[e]})
	}
	return res
}
```

</details>


点一下运行就能看到，用三条平铺整数数组就能丝滑完成整张带权图的存储和邻边遍历。你在以后阅读 Redis 图插件、图计算框架或者高频刷题题解时，再碰到 `head / to / next` 这三兄弟，一眼就能认出它本质上还是邻接表。

## 邻接表的常见工程变种

吃透基础邻接表之后，你在阅读开源代码或大厂系统设计文档时还会经常撞见三种进化形态。

第一种是**哈希表套哈希集合（Map of Sets）**。当图的顶点不是连续数字，而是字符串 ID（比如用户昵称、网页 URL、机场三字码 `PEK / SHA`），或者业务频繁要求「$O(1)$ 查边、自动防止重复加边」时，把外层换成哈希表、内层换成哈希集合是写起来最省心的方案。

第二种是**反向邻接表（逆邻接表）**。普通有向图的邻接表只方便顺着箭头找「我指向了谁（出边）」，可要是产品突然让你查「全站有哪些人关注了鱼皮（入边）」，在原邻接表里就得扫完整张图。工程上通常会同时维护一份边方向全部反转的逆邻接表，代价只是多一倍边空间，却能让反查上游依赖瞬间变成 $O(\text{inDegree})$。

第三种是**压缩稀疏行格式（CSR，Compressed Sparse Row）**。在 PyTorch Geometric、GraphX 和各大图数据库里，图结构一旦构建完成、主要做只读遍历或 GPU 并行计算时，会把所有顶点的邻居首尾拼成一条超长连续整数数组，再配一个偏移量数组 `rowPtr` 记录每个顶点的起止位置。这种排布把 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的 CPU 缓存行预取优势完美嫁接到了邻接表上。

## 学完邻接表后推荐继续学什么

趁着存图的手感刚热起来，接下来顺着这条路线推进会非常轻松。

第一步建议立刻对比学习 [邻接矩阵](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [边列表](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把图论三大存图方式放到同一张脑图里横向打通，以后拿到任何图题都能在一秒内选定容器。

第二步把存好的图真正「跑起来」，接着去学 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，如果对两者的取舍还拿不准，顺手看一眼 [BFS vs DFS 深度对比](https://algo.codefather.cn/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 就能彻底分清。

第三步直接去练两道站内精选图论真题巩固手感。先做 [课程表](https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 亲手用邻接表把依赖关系建出来，再做 [腐烂的橘子](https://algo.codefather.cn/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 感受图上多源扩散的节奏，邻接表这一关就算稳稳拿下了。

## 配套 LeetCode 真题

- [#133 克隆图](https://leetcode.cn/problems/clone-graph/) (Medium)
- [#841 钥匙和房间](https://leetcode.cn/problems/keys-and-rooms/) (Medium)
- [#785 判断二分图](https://leetcode.cn/problems/is-graph-bipartite/) (Medium)
- [#1971 寻找图中是否存在路径](https://leetcode.cn/problems/find-if-path-exists-in-graph/) (Easy)

## 常见问题 (FAQ)

**Q: 邻接表里的内层结构应该用动态数组、链表还是哈希集合？**

九成场景直接用动态数组（如 ArrayList、std::vector、Python list）体验最好，因为内存连续、CPU 缓存命中率高且代码极简。如果业务需要频繁 O(1) 判断两点是否有边或自动去重，就把内层换成哈希集合（HashSet）。传统链表除了写教学演示之外，在现代硬件上因为指针跳转缓存命中率低，工程里很少直接用来存邻居。

**Q: 邻接表和邻接矩阵到底什么时候该选邻接表？**

只要顶点数超过几千，或者边数 E 远小于 V²（稀疏图），就毫不犹豫选邻接表。比如社交网络、路网、依赖图以及绝大多数需要跑 BFS、DFS、Dijkstra 的题目，用邻接表既省内存，遍历所有邻居又快。只有当顶点数很少（通常几百以内）且边非常稠密，或者要写 Floyd 全源最短路时，邻接矩阵才更有优势。

**Q: 如果图的顶点是字符串（比如城市名或用户昵称），邻接表怎么存？**

有两种常用做法。第一种直接把外层容器换成哈希表（如 Map<String, List<String>>），写起来最直观。第二种在性能敏感场景里很常见，先用一张字典把每个字符串映射成连续整数 0 到 V - 1，图本体依然用紧凑的数组邻接表存储，跑完算法再把整数编号翻译回字符串。

**Q: 什么叫链式前向星（Forward Star），它和普通邻接表有什么区别？**

链式前向星本质上就是「用三条静态定长数组模拟链表」的邻接表。它不需要为每个顶点单独在堆上开辟小数组，所有边紧挨着存在 head、to、next 几条平铺数组里，彻底消除了对象头和扩容碎片，在算法竞赛和 C++ 高性能图引擎里非常常见。

**Q: 邻接表怎么存带权图（每条边有距离或费用）？**

只需要把内层列表里存放的单个邻居编号，升级成包含目标顶点和权重的二元组或轻量结构体即可，比如 JavaScript 存 [neighbor, weight]，Java 存 int[]{v, w} 或 Edge 对象，C++ 存 pair<int, int>。遍历时顺手就能一起拿出邻居和边权。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

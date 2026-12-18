# 有向图 (Directed Graph)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

有向图是每条边都带有明确单向箭头的图结构，记作 `u -> v`，表示从起点 `u` 可以走到终点 `v`，但反过来未必走得通。因为有了方向之分，每个顶点的度数自然拆成了「入度（有多少条边指进来）」和「出度（有多少条边指出去）」两项核心指标。

微博与社区关注系统、网页超链接权重、微服务 RPC 调用链、代码模块依赖以及 MySQL 事务锁等待死锁检测，底层建模用的全都是有向图。

刚开始学有向图的同学，最先需要记住的核心直觉就是「单行道与入出度」。只要分清箭头指向和单向不可逆，你就不会再犯「拿无向图并查集去给有向图判环」这种经典面试失误。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

![有向图 Whiteboard Diagram](../../../../assets/whiteboard/directed-zh.jpg)

## 从社区关注系统看懂有向图

在编程导航社区或者 B 站上，你点了「关注」鱼皮，后台就会在你和鱼皮之间建一条关系。可这条关系明显是不对称的，你关注了鱼皮，并不代表鱼皮自动回关了你；鱼皮发动态会推送到你的信息流里，你发动态却不会直接推到鱼皮首页。

如果把每个人画成一个圆圈，把「A 关注了 B」画成一支从 A 射向 B 的单向箭头，整张社区关注网就是一张标准的**有向图（Directed Graph，简称 Digraph）**。

在有向图里，每条有向边 `(u, v)` 都是一个有序对，顺序颠倒意义就完全变了。`u -> v` 存在，不代表 `v -> u` 存在；如果两个人互相关注，图里就需要分别画两条方向相反的箭头。

因为边有了箭头，原本笼统的「度数」就顺理成章劈成了两半。指向顶点 `v` 的箭头数量叫做**入度（In-Degree）**，对应你在社区里的「粉丝数」；从顶点 `v` 射出去的箭头数量叫做**出度（Out-Degree）**，对应你的「关注数」。

在任何一张有向图里，每一条箭头都必然一端连着起点的出度、另一端连着终点的入度，因此一定满足一条非常优雅的守恒定律，全图所有顶点的入度总和，精确等于所有顶点的出度总和，也精确等于总边数 $E$。

$$\sum_{v \in V} \text{inDeg}(v) = \sum_{v \in V} \text{outDeg}(v) = E$$

有两个特殊角色在刷题和工程里出镜率极高。入度为 `0` 的顶点叫做**源点（Source）**，代表没有前置依赖的起点任务；出度为 `0` 的顶点叫做**汇点（Sink）**，代表走进去就再也出不去的终点状态。

**一旦给边加上方向，图的「连通性」和「环路判定」都会发生质变，再也不能照搬无向图的直觉。**

## 有向图里的核心操作与关键概念

落到代码存储上，有向图依然优先采用 [邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，只不过添加边 `(u, v)` 时**只向 `adj[u]` 里写入 `v`**，绝对不能顺手把 `u` 塞进 `adj[v]`。

这就引出了一个实战中特别常见的设计细节。用普通邻接表存有向图，查顶点 `u` 的出度只要直接读 `adj[u].length`，严格 $O(1)$；可要是查顶点 `u` 的入度，或者想找出「究竟是谁指向了 `u`」，在单向邻接表里就必须把整张图所有顶点的出边全扫一遍，耗时 $O(V + E)$。

所以大厂工程和面试代码里，遇到需要频繁读写入度的场景（比如拓扑排序或社区粉丝数展示），都会额外维护一条 `inDeg[]` 数组，在每次 `addEdge(u, v)` 时顺手把 `inDeg[v]++`，或者干脆同时存一份箭头全部反转的**反向图（转置图）**。

| 常见操作（邻接表实现） | 底层发生了什么 | 时间复杂度 |
| --- | --- | --- |
| 整体空间占用 | $V$ 个槽位外加 $E$ 条单向边记录（比无向图省一半边空间） | $O(V + E)$ |
| 添加有向边 `u -> v` | 仅向 `adj[u]` 追加 `v`，并更新 `inDeg[v]++` | 均摊 $O(1)$ |
| 查询顶点 `u` 出度 | 直接读取 `adj[u].length` | $O(1)$ |
| 查询顶点 `u` 入度 | 维护 `inDeg` 数组为 $O(1)$，不维护需全图扫描 $O(V + E)$ | $O(1)$ / $O(V + E)$ |
| 构建反向图（转置图） | 扫描全部边 `u -> v`，在新图里插入 `v -> u` | $O(V + E)$ |
| 有向环检测（三色 DFS） | 用未访问、访问中、已完成三色标记追踪当前递归路径 | $O(V + E)$ |

除了入度和出度，有向图的连通性也细分成两个层次。如果把箭头方向全部抹掉后整张图连成一片，叫做**弱连通**；如果图中任意两点 `u` 和 `v` 不仅能顺着箭头从 `u` 走到 `v`，还能顺着箭头从 `v` 走回 `u`，才叫做**强连通**。互相可达的最大顶点集合就是大名鼎鼎的 [强连通分量（SCC）](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 互联网大厂里的有向图应用场景

现实世界里的绝大多数因果、依赖和流向关系都是单向的，有向图在工程架构中几乎随处可见。

搜索引擎的网页排序算法（PageRank）就是有向图的传世经典。互联网上几十亿个网页是顶点，网页 A 里的超链接指向网页 B 就是一条有向边 `A -> B`。高入度且被权威站点指向的网页会拿到更高的权重，再顺着自己的出边把投票权重分配给它推荐的下游页面。

数据库内核里的死锁检测同样靠有向图保驾护航。在 MySQL InnoDB 引擎里，如果事务 A 持有行锁 1 同时等待行锁 2，而事务 B 持有行锁 2 同时等待行锁 1，内核维护的「锁等待有向图（Wait-For Graph）」里立刻会出现一条闭合有向环 `A -> B -> A`。InnoDB 的死锁检测线程顺着有向图一查到环，就会果断回滚代价更小的那个事务，把系统从永久卡死中救出来。

在微服务网关与全链路监控中，订单服务调用库存服务、库存服务调用仓储服务，每一次 RPC 调用都是一条带方向的依赖边。架构师会定期扫描服务调用有向图，一旦发现两个业务域之间出现了循环调用（有向环），就必须马上重构拆解，防止发版和流量洪峰时发生级联雪崩。

在金融反洗钱和风控系统里，每一笔资金转账都是一条 `付款账户 -> 收款账户` 的有向边。风控引擎会在资金流向有向图里专门搜寻「资金绕了一大圈又流回原点」的短周期有向环，迅速揪出异常对倒和刷单团伙。

## 有向图和无向图最容易踩混的地方

很多同学学完 [有向图](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [无向图](https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，觉得代码也就差一行「要不要反向加边」，其实它们在**判环机制**上有着天壤之别。

![有向菱形汇合并不是环，并查集忽略方向会误报，真正的有向环必须能顺箭头绕回起点](../../../../assets/whiteboard/directed-diamond-vs-cycle-zh.jpg)

在无向图里，只要你发现一条边连接了两个已经连通的节点（且不是刚走过来的父节点），那肯定成环了，所以 [并查集（DSU）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 几行代码就能轻松搞定无向图判环。

可一旦换到有向图，并查集就会彻底失效！看一个最经典的反例，假设有三条有向边 `0 -> 1`、`0 -> 2` 和 `1 -> 2`。画在纸上你会发现它们只是在顶点 `2` 汇合而已，顺着箭头走根本绕不回起点，**压根儿没有有向环**。但如果把这三条边喂给并查集，并查集不认方向，合并 `(0, 1)` 和 `(0, 2)` 之后看到 `(1, 2)` 会立刻误报「发现环路」！想把两类工具的边界彻底分清，强烈推荐读一遍 [并查集 vs DFS 深度对比](https://algo.codefather.cn/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

另外还要分清一般有向图和 [有向无环图（DAG）](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。一般有向图允许存在有向环（比如微博互关、状态机循环跳转），而 DAG 是严禁出现任何有向环的特例，只有确认一张有向图无环，才能对它执行 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现有向图工具类与三色 DFS 判环

下面我们分两步把有向图最值钱的两个能力亲手写出来。第一步封装自带入度出度统计与一键反转（转置图）能力的 `DirectedGraph`；第二步写出大厂面试出镜率极高的「三色标记法有向图判环」，亲眼验证它如何精准分辨「菱形汇合（无环）」和「真正环路（有环）」。

![三色 DFS 状态转移：只有撞上当前递归栈里的黄色状态 1 节点才确认有向环](../../../../assets/whiteboard/directed-3color-dfs-zh.jpg)

### 1、支持出入度统计与反向转置的有向图

留意 `transpose()` 方法，在很多进阶图论题（比如求多终点到同一目的地的最短路，或者 Kosaraju 强连通分量、LeetCode 802 安全状态）里，把全图箭头一键反转过来，原本棘手的反查问题瞬间就变成了顺向普通搜索。

#### 💻 带出入度统计与转置的有向图（DirectedGraph）

<details open>
<summary><b>Python</b></summary>

```python
class DirectedGraph:
    def __init__(self, vertex_count: int):
        self.v = vertex_count
        self.adj: list[list[int]] = [[] for _ in range(vertex_count)]
        self.in_deg = [0] * vertex_count
        self.out_deg = [0] * vertex_count

    def add_edge(self, u: int, v: int) -> None:
        self.adj[u].append(v)
        self.out_deg[u] += 1
        self.in_deg[v] += 1

    def sources(self) -> list[int]:
        return [i for i, deg in enumerate(self.in_deg) if deg == 0]

    def transpose(self) -> "DirectedGraph":
        rev = DirectedGraph(self.v)
        for u in range(self.v):
            for v in self.adj[u]:
                rev.add_edge(v, u)
        return rev
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class DirectedGraph {
  constructor(vertexCount) {
    this.v = vertexCount;
    this.adj = Array.from({ length: vertexCount }, () => []);
    this.inDeg = new Array(vertexCount).fill(0);
    this.outDeg = new Array(vertexCount).fill(0);
  }

  // O(1) 添加单向边 u -> v 并同步维护入度与出度
  addEdge(u, v) {
    this.adj[u].push(v);
    this.outDeg[u]++;
    this.inDeg[v]++;
  }

  // 入度为 0 的源点列表
  sources() {
    const res = [];
    for (let i = 0; i < this.v; i++) {
      if (this.inDeg[i] === 0) res.push(i);
    }
    return res;
  }

  // O(V + E) 生成所有箭头反转的反向图（转置图）
  transpose() {
    const rev = new DirectedGraph(this.v);
    for (let u = 0; u < this.v; u++) {
      for (const v of this.adj[u]) {
        rev.addEdge(v, u);
      }
    }
    return rev;
  }
}

// 运行演示与自测：模拟社区关注关系 0->2, 1->2, 2->3
const dg = new DirectedGraph(4);
dg.addEdge(0, 2);
dg.addEdge(1, 2);
dg.addEdge(2, 3);
const rev = dg.transpose();
console.log("原图入度:", dg.inDeg, "出度:", dg.outDeg, "源点:", dg.sources());
console.log("反向图里顶点 2 的粉丝列表:", rev.adj[2]);
const ok =
  dg.inDeg[2] === 2 &&
  dg.outDeg[2] === 1 &&
  dg.sources().join(",") === "0,1" &&
  rev.adj[2].join(",") === "0,1";
console.log(ok ? "✅ 有向图出入度统计与反向转置全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class DirectedGraph {
  public readonly adj: number[][];
  public readonly inDeg: number[];
  public readonly outDeg: number[];

  constructor(public readonly v: number) {
    this.adj = Array.from({ length: v }, () => []);
    this.inDeg = new Array(v).fill(0);
    this.outDeg = new Array(v).fill(0);
  }

  addEdge(u: number, v: number): void {
    this.adj[u].push(v);
    this.outDeg[u]++;
    this.inDeg[v]++;
  }

  sources(): number[] {
    return this.inDeg
      .map((deg, idx) => (deg === 0 ? idx : -1))
      .filter((idx) => idx !== -1);
  }

  transpose(): DirectedGraph {
    const rev = new DirectedGraph(this.v);
    for (let u = 0; u < this.v; u++) {
      for (const v of this.adj[u]) rev.addEdge(v, u);
    }
    return rev;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DirectedGraph {
    private final int v;
    private final List<List<Integer>> adj;
    private final int[] inDeg;
    private final int[] outDeg;

    public DirectedGraph(int v) {
        this.v = v;
        this.adj = new ArrayList<>(v);
        this.inDeg = new int[v];
        this.outDeg = new int[v];
        for (int i = 0; i < v; i++) adj.add(new ArrayList<>());
    }

    public void addEdge(int u, int v) {
        adj.get(u).add(v);
        outDeg[u]++;
        inDeg[v]++;
    }

    public DirectedGraph transpose() {
        DirectedGraph rev = new DirectedGraph(v);
        for (int u = 0; u < v; u++) {
            for (int to : adj.get(u)) rev.addEdge(to, u);
        }
        return rev;
    }

    public int inDegree(int u) { return inDeg[u]; }
    public int outDegree(int u) { return outDeg[u]; }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class DirectedGraph {
    int v;
    std::vector<std::vector<int>> adj;
    std::vector<int> inDeg, outDeg;

public:
    explicit DirectedGraph(int vertexCount)
        : v(vertexCount), adj(vertexCount), inDeg(vertexCount, 0), outDeg(vertexCount, 0) {}

    void addEdge(int u, int to) {
        adj[u].push_back(to);
        ++outDeg[u];
        ++inDeg[to];
    }

    DirectedGraph transpose() const {
        DirectedGraph rev(v);
        for (int u = 0; u < v; ++u) {
            for (int to : adj[u]) rev.addEdge(to, u);
        }
        return rev;
    }

    int inDegree(int u) const { return inDeg[u]; }
    int outDegree(int u) const { return outDeg[u]; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type DirectedGraph struct {
	v      int
	adj    [][]int
	inDeg  []int
	outDeg []int
}

func NewDirectedGraph(v int) *DirectedGraph {
	return &DirectedGraph{
		v:      v,
		adj:    make([][]int, v),
		inDeg:  make([]int, v),
		outDeg: make([]int, v),
	}
}

func (g *DirectedGraph) AddEdge(u, v int) {
	g.adj[u] = append(g.adj[u], v)
	g.outDeg[u]++
	g.inDeg[v]++
}

func (g *DirectedGraph) Transpose() *DirectedGraph {
	rev := NewDirectedGraph(g.v)
	for u := 0; u < g.v; u++ {
		for _, to := range g.adj[u] {
			rev.AddEdge(to, u)
		}
	}
	return rev
}
```

</details>


### 2、进阶实战三色 DFS 精准检测有向环

写有向图判环时，光靠一个布尔数组 `visited` 是绝对不够的，因为遇到 `0 -> 1 -> 2` 和 `0 -> 2` 这种两条岔路在 `2` 汇合的情况，二次踩到已经安全走完的 `2` 并不算成环。

标准解法是给每个顶点准备三种颜色状态，`0` 代表从未访问过，`1` 代表**正在当前这条递归路径上尚未退出**，`2` 代表它和它的全部后代已经彻底检查完毕确认安全。只有当你顺着箭头撞上一个状态为 `1`（正在当前栈里）的祖先节点时，才真正抓到了实锤有向环！

#### 💻 三色 DFS 检测有向图环路

<details open>
<summary><b>Python</b></summary>

```python
def has_directed_cycle(vertex_count: int, edges: list[tuple[int, int]]) -> bool:
    adj: list[list[int]] = [[] for _ in range(vertex_count)]
    for u, v in edges:
        adj[u].append(v)

    state = [0] * vertex_count  # 0=unvisited, 1=visiting, 2=safe

    def dfs(u: int) -> bool:
        state[u] = 1
        for v in adj[u]:
            if state[v] == 1:
                return True
            if state[v] == 0 and dfs(v):
                return True
        state[u] = 2
        return False

    return any(state[i] == 0 and dfs(i) for i in range(vertex_count))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function hasDirectedCycle(vertexCount, edges) {
  const adj = Array.from({ length: vertexCount }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  // 0 = 未访问，1 = 正在当前递归路径上，2 = 已确认安全完成
  const state = new Uint8Array(vertexCount);

  function dfs(u) {
    state[u] = 1;
    for (const v of adj[u]) {
      if (state[v] === 1) return true; // 撞上当前调用栈里的祖先，实锤有环
      if (state[v] === 0 && dfs(v)) return true;
    }
    state[u] = 2; // 退出递归栈，标记为安全节点
    return false;
  }

  for (let i = 0; i < vertexCount; i++) {
    if (state[i] === 0 && dfs(i)) return true;
  }
  return false;
}

// 运行演示与自测
// 1) 菱形汇合图（0->1->3 且 0->2->3）：无环！
const diamond = [[0, 1], [0, 2], [1, 3], [2, 3]];
// 2) 加上一条回指边 3->0：立刻成环！
const cyclic = [...diamond, [3, 0]];
const c1 = hasDirectedCycle(4, diamond);
const c2 = hasDirectedCycle(4, cyclic);
console.log("菱形汇合图是否有环:", c1, "| 加边 3->0 后是否有环:", c2);
console.log(c1 === false && c2 === true ? "✅ 有向图三色 DFS 判环测试通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function hasDirectedCycle(vertexCount: number, edges: Array<[number, number]>): boolean {
  const adj: number[][] = Array.from({ length: vertexCount }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  const state = new Uint8Array(vertexCount); // 0: unvisited, 1: visiting, 2: safe
  const dfs = (u: number): boolean => {
    state[u] = 1;
    for (const v of adj[u]) {
      if (state[v] === 1) return true;
      if (state[v] === 0 && dfs(v)) return true;
    }
    state[u] = 2;
    return false;
  };

  for (let i = 0; i < vertexCount; i++) {
    if (state[i] === 0 && dfs(i)) return true;
  }
  return false;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DirectedCycleDetector {
    public static boolean hasCycle(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>(n);
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(e[1]);

        int[] state = new int[n]; // 0=unvisited, 1=visiting, 2=done
        for (int i = 0; i < n; i++) {
            if (state[i] == 0 && dfs(i, adj, state)) return true;
        }
        return false;
    }

    private static boolean dfs(int u, List<List<Integer>> adj, int[] state) {
        state[u] = 1;
        for (int v : adj.get(u)) {
            if (state[v] == 1) return true;
            if (state[v] == 0 && dfs(v, adj, state)) return true;
        }
        state[u] = 2;
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <functional>
#include <utility>
#include <vector>

bool hasDirectedCycle(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    for (auto [u, v] : edges) adj[u].push_back(v);

    std::vector<int> state(n, 0);
    std::function<bool(int)> dfs = [&](int u) {
        state[u] = 1;
        for (int v : adj[u]) {
            if (state[v] == 1) return true;
            if (state[v] == 0 && dfs(v)) return true;
        }
        state[u] = 2;
        return false;
    };

    for (int i = 0; i < n; ++i) {
        if (state[i] == 0 && dfs(i)) return true;
    }
    return false;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func hasDirectedCycle(n int, edges [][2]int) bool {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
	}
	state := make([]uint8, n)
	var dfs func(int) bool
	dfs = func(u int) bool {
		state[u] = 1
		for _, v := range adj[u] {
			if state[v] == 1 {
				return true
			}
			if state[v] == 0 && dfs(v) {
				return true
			}
		}
		state[u] = 2
		return false
	}
	for i := 0; i < n; i++ {
		if state[i] == 0 && dfs(i) {
			return true
		}
	}
	return false
}
```

</details>


点击运行看看两组测试用例对比，菱形汇合图返回 `false`（无环），一旦加了一条回指边 `3 -> 0` 立刻捕获 `true`（有环）。把这个三色模板刻进肌肉记忆里，面试遇到依赖检查和死锁检测题都能稳稳写对。

## 有向图的常见衍生概念

掌握基础有向图后，你会迅速在后续算法学习里碰到三个高频延伸方向。

第一种是**反向图（转置图）技巧**。当题目问「哪些节点无论怎么走都不会掉进环里」（例如 LeetCode 802），或者「多个快递站出发到同一个总仓库的最短耗时」，顺着原图算每个起点太慢，把所有有向边反向后从终点跑一次搜索就能一网打尽。

第二种是**强连通分量缩点（SCC Condensation）**。对于带有复杂环路的普通有向图，用 [Kosaraju 算法](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [Tarjan 算法](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把每个互相可达的圈子打包压缩成一个「超级大节点」之后，剩下的整张图必然蜕变成一张清爽的 [有向无环图（DAG）](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，从而解锁拓扑排序和动态规划。

第三种是**有向欧拉路径（一笔画）**。像 LeetCode「重新安排行程」那样要求顺着机票单向走完每一条边且不重复，判断条件正好依赖入度出度之差（起点出度比入度多 1、终点入度比出度多 1、其余点出入度相等），具体写法可以进一步看 [欧拉路径](https://algo.codefather.cn/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 学完有向图后推荐继续学什么

趁着对单向箭头和三色判环的理解正清晰，推荐按下面三步顺势推进。

第一步马上对照学习 [无向图](https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把对称边、无向判环与连通分量拉出来和有向图放一起对比，彻底消除混用风险。

第二步进阶到有向图最重要的工程特例 [有向无环图（DAG）](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及配套的 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看工程里的任务编排与依赖构建是如何运转的。

第三步直接动手攻克站内经典有向图真题 [课程表](https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，试着分别用刚才写的三色 DFS 判环和入度队列写一遍，顺便做一下下方的小镇法官（LC 997）练熟入度出度建模。

## 配套 LeetCode 真题

- [#997 找到小镇的法官](https://leetcode.cn/problems/find-the-town-judge/) (Easy)
- [#207 课程表](https://leetcode.cn/problems/course-schedule/) (Medium)
- [#802 找到最终的安全状态](https://leetcode.cn/problems/find-eventual-safe-states/) (Medium)
- [#1557 可以到达所有点的最少点数目](https://leetcode.cn/problems/minimum-number-of-vertices-to-reach-all-nodes/) (Medium)

## 常见问题 (FAQ)

**Q: 有向图里的入度和出度分别怎么记最不容易搞反？**

直接对应社交账号就行，「入度」是箭头射进你身上的条数，好比你的粉丝数（别人关注你）；「出度」是箭头从你身上射出去的条数，好比你的关注数（你关注别人）。入度为 0 就是没人依赖它的源头，出度为 0 就是走出去无路的终点。

**Q: 什么是反向图（转置图），在算法题里什么时候要用到它？**

反向图就是把原图里每一条有向边 u -> v 全部翻转成 v -> u 得到的新图，构建只需要 O(V + E)。当题目问「所有节点到同一个终点的最短路」「哪些节点可以安全逃离环路（LC 802）」或者写 Kosaraju 强连通分量时，建一份反向图能把多起点反查瞬间变成单起点正向搜索。

**Q: 强连通和弱连通有什么区别？**

弱连通要求很宽松，只要把所有箭头去掉当作无向图时大家连成一片就行。强连通要求严格得多，必须保证任意两个点 u 和 v 既能顺着箭头从 u 走到 v，也能顺着箭头从 v 走回 u。比如单向链条 A -> B -> C 是弱连通，但因为 C 回不到 A，它不是强连通的。

**Q: 有向图里两个点互相指向（A -> B 且 B -> A）算有向环吗？**

算！这是一条长度为 2 的最小双向环。在任务依赖调度或课程表里，课程 A 依赖课程 B 且课程 B 依赖课程 A 就会立刻陷入死循环无法排课，三色 DFS 和 Kahn 拓扑排序都能把它准确揪出来。

**Q: 如果既要快速查出度又要快速查入度，生产系统怎么存有向图？**

工程上最常用的方案是双邻接表（同时维护一份出边表 outAdj 和一份入边表 inAdj），或者在图数据库（如 Neo4j）里为每个节点同时挂载指向出边和入边的双向索引指针。代价仅仅是边内存翻倍，却换来了顺向和逆向查询的双重 O(deg) 极速体验。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

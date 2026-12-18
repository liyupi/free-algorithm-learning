# 无向图 (Undirected Graph)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

无向图是每条边都没有方向限制、两端完全双向互通的图结构，边 `(u, v)` 和 `(v, u)` 表示同一条连接。它不区分入度和出度，每个顶点只用一个「度数」衡量连着几条边，而且在邻接表里存边时必须在两端对称写入，在邻接矩阵里则严格关于主对角线对称。

微信双向好友关系、城市双车道公路网、机房物理网线拓扑以及地图网格里的连通区域分析，底层都在用无向图建模。

刚开始学无向图的同学，最先需要记住的核心直觉就是「双向对称与连通块」。写代码时牢记加边删边两边同步、DFS 判环跳过刚来的父节点，就能避开无向图九成以上的常见坑。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

![无向图 Whiteboard Diagram](../../../../assets/whiteboard/undirected-zh.jpg)

## 从微信好友和双向高速路看懂无向图

鱼皮平时用微信加朋友，只要对方点下「通过验证」，两人的通讯录里就会同时出现彼此。这种关系是完全对等的，不存在「我单方面是你的微信好友、你却不是我的好友」的奇怪情况。要是哪天把谁从好友列表里删除，这条连线也会同步失效。

城市之间的双车道高速公路也一样。只要上海和杭州之间修通了这条高速，你既能从上海开车去杭州，也能顺着同一条路从杭州开回上海。

在计算机里，把这种「双向互通、没有箭头之分」的关系抽象出来的结构，就是**无向图（Undirected Graph）**。无向边通常写成无序对 `{u, v}`，`(u, v)` 和 `(v, u)` 指的是同一条边。

正因为所有边都是双向对称的，无向图在底层存储上有两个标志性特征。如果用 [邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 存储，每加入一条无向边 `(u, v)`，程序必须同时把 `v` 放进 `adj[u]`、把 `u` 放进 `adj[v]`，因此整张图里共记录了 $2E$ 条半边。如果用 [邻接矩阵](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 存储，矩阵一定沿着主对角线完全镜像对称，满足 `matrix[u][v] === matrix[v][u]`。

无向图里还有一个面试和离散数学都极爱考的漂亮性质，叫做**握手定理（Handshaking Lemma）**。假设派对现场有几个人互相握手，每握一次手就会让参与握手的两个人的「握手次数（度数）」各自加 1。把现场所有人的握手次数全加起来，总和必然恰好等于总握手次数的两倍。

$$\sum_{v \in V} \text{deg}(v) = 2E$$

顺着这条等式还能立刻推出一个神推论，**任何一张无向图里，度数为奇数的顶点个数一定是偶数**，绝对不可能出现「全图只有 1 个或 3 个奇数度顶点」的情况。

## 连通分量、环路与树的亲密关系

看懂对称存储之后，无向图里最常打交道的概念集中在「连通块」和「有没有环」这两件事上。

![4 个顶点的三种无向形态对比：少边分裂成森林，恰好 V - 1 边成树，多边闭合出环](../../../../assets/whiteboard/undirected-tree-vs-cycle-zh.jpg)

想象一张群岛地图，有些岛屿之间修了跨海大桥连成一片，另一些偏远小岛孤零零漂在海上。把彼此能够互相走到的极大顶点圈子算作一个整体，就叫做一个**连通分量（Connected Component）**。如果整张无向图只有一个连通分量，所有点都能互相抵达，我们就说这张图是「连通图」。

再进一步，如果一张无向图**既完全连通，又没有任何环路**，那它就是你早已非常熟悉的「树（Tree）」！一棵包含 $V$ 个顶点的树，边数一定精确等于 $V - 1$。多加哪怕 1 条边就会立刻撞出环，少掉哪怕 1 条边就会瞬间裂成两个不连通的岛屿。很多大厂面试题（像「以图判树」）考的正是把「连通 + 无环 + 边数等于 $V - 1$」这三条等价性质揉在一起用。

把无向图常见操作的真实耗时汇总一下，方便你在写代码时心里有数。

| 常见操作（邻接表实现） | 底层发生了什么 | 时间复杂度 |
| --- | --- | --- |
| 整体空间占用 | 外层 $V$ 个槽位，内层共存放 $2E$ 条对称邻接记录 | $O(V + E)$ |
| 添加无向边 `(u, v)` | 同时向 `adj[u]` 写 `v`、向 `adj[v]` 写 `u` | 均摊 $O(1)$ |
| 删除无向边 `(u, v)` | 对称扫描并清理 `adj[u]` 与 `adj[v]` 两侧记录 | $O(\text{deg}(u) + \text{deg}(v))$ |
| 读取顶点 `u` 度数 | 直接读取 `adj[u].length` | $O(1)$ |
| 统计全部连通分量 | 对未访问顶点依次跑 BFS 或 DFS 染色计数 | $O(V + E)$ |
| 检测是否存在无向环 | 带 `parent` 过滤的 DFS，或逐边调用并查集判同根 | $O(V + E)$ / $O(E \cdot \alpha(V))$ |

## 真实工程里的无向图应用

在互联网基础设施和业务系统里，只要两方关系天生是对等的，背后基本都是无向图在干活。

微信好友网络与社群风控是人人每天都在用的例子。好友关系构成了一张庞大的无向图，风控系统跑一遍连通分量分析就能把互相关联的异常小号聚合成团伙；推荐系统则通过统计你和陌生人之间共同邻居的个数（二跳路径数），把「可能认识的人」排到你面前。

大型机房网络与运营商骨干链路规划更是重度依赖无向图。光纤链路大多全双工双向通行，网络工程师会把路由器和光缆建成无向图，再跑一遍 [Tarjan 割点与桥算法](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，专门揪出那些「一旦被挖掘机挖断，整个片区就会彻底断网」的关键桥边和单点故障路由器，提前补修冗余备线。

电力网、自来水管网和云厂商跨可用区专线布设时，预算部门只关心「怎么用最低总造价把所有机房连成一片」，这正是建立在无向加权图上的 [Kruskal 最小生成树](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [Prim 最小生成树](https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的拿手好戏。

就连图像处理和游戏地图引擎也在悄悄用无向图。一张像素图或游戏网格地图里，上下左右相邻的可通行格子天然构成双向无向边，像 [岛屿数量](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 这样的区域泛洪填充、游戏里的可到达地块探测，本质上全是在隐式无向图上找连通分量。

## 无向图和有向图判环为什么完全不一样

刚把 [无向图](https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [有向图](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 学完，新手写代码最容易翻车的地方就是「判环逻辑混用」。

![无向图 DFS 判环必须跳过刚走过来的父节点，撞上非父节点的已访问顶点才算真环](../../../../assets/whiteboard/undirected-parent-skip-zh.jpg)

在无向图里用 DFS 找环时，有一个必须盯死的细节。因为边 `(0, 1)` 在邻接表里存了两份（`0 -> 1` 和 `1 -> 0`），当你从 `0` 走到 `1` 之后，翻开 `adj[1]` 看到的第一个邻居就是刚刚走过来的 `0`，而且 `0` 早就标成 `visited = true` 了！如果你不把「我是从哪来的（`parent` 参数）」传进递归函数并跳过 `nxt === parent`，程序会把任何一条普通双向边都误判成「长度 2 的环」！

而在无向图里，只要跳过 `parent` 之后依然撞上一个 `visited === true` 的熟人，那就百分百实锤绕回来了，根本不需要像有向图那样搞三色状态标记。

如果题目是动态一条条给你加无向边、问「加到哪一条边时刚好成环」，那更省事的工具是 [并查集（DSU）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。每来一条边 `(u, v)`，先查 `find(u) === find(v)`，如果它俩早就属于同一个连通块，再连这条边必然形成闭环，直接命中答案。想知道静态搜索和动态合并到底什么时候切换，可以顺手看看 [并查集 vs DFS 深度对比](https://algo.codefather.cn/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现无向图对称存储与连通块判环

接下来我们通过两段渐进代码把无向图吃透。第一段搭好严格维持双向对称和握手定理校验的 `UndirectedGraph`；第二段亲手写出面试最高频的「连通分量计数 + 带 parent 过滤的无向图判环」。

### 1、严格对称的无向图基础类

仔细看 `addEdge` 里的自环与去重保护，以及 `removeEdge` 的双边同步清理。同时我们在自测里直接校验了握手定理 `totalDegree === 2 * edgeCount`，让你直观验证数学性质和代码完全吻合。

#### 💻 严格对称无向图与握手定理校验（UndirectedGraph）

<details open>
<summary><b>Python</b></summary>

```python
class UndirectedGraph:
    def __init__(self, vertex_count: int):
        self.v = vertex_count
        self.adj: list[set[int]] = [set() for _ in range(vertex_count)]
        self.edge_count = 0

    def add_edge(self, u: int, v: int) -> bool:
        if u == v or v in self.adj[u]:
            return False
        self.adj[u].add(v)
        self.adj[v].add(u)
        self.edge_count += 1
        return True

    def remove_edge(self, u: int, v: int) -> bool:
        if v not in self.adj[u]:
            return False
        self.adj[u].remove(v)
        self.adj[v].remove(u)
        self.edge_count -= 1
        return True

    def degree(self, u: int) -> int:
        return len(self.adj[u])
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class UndirectedGraph {
  constructor(vertexCount) {
    this.v = vertexCount;
    // 用 Set 存邻居，自动去重且 O(1) 删边查边
    this.adj = Array.from({ length: vertexCount }, () => new Set());
    this.edgeCount = 0;
  }

  // O(1) 对称加边（忽略自环与重复边）
  addEdge(u, v) {
    if (u === v || this.adj[u].has(v)) return false;
    this.adj[u].add(v);
    this.adj[v].add(u);
    this.edgeCount++;
    return true;
  }

  // O(1) 对称删边，保证不残留单向幽灵边
  removeEdge(u, v) {
    if (!this.adj[u].has(v)) return false;
    this.adj[u].delete(v);
    this.adj[v].delete(u);
    this.edgeCount--;
    return true;
  }

  degree(u) {
    return this.adj[u].size;
  }

  // 验证握手定理：全图度数之和 === 2 * 边数
  totalDegree() {
    let sum = 0;
    for (let i = 0; i < this.v; i++) sum += this.degree(i);
    return sum;
  }
}

// 运行演示与自测
const ug = new UndirectedGraph(5);
ug.addEdge(0, 1);
ug.addEdge(0, 2);
ug.addEdge(1, 3);
ug.addEdge(1, 0); // 重复边，自动忽略
ug.addEdge(2, 4);
console.log("边数:", ug.edgeCount, "总度数:", ug.totalDegree());
ug.removeEdge(0, 1);
const ok =
  ug.edgeCount === 3 &&
  ug.totalDegree() === ug.edgeCount * 2 &&
  !ug.adj[0].has(1) &&
  !ug.adj[1].has(0);
console.log(ok ? "✅ 无向图对称维护与握手定理验证通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class UndirectedGraph {
  public readonly adj: Array<Set<number>>;
  public edgeCount = 0;

  constructor(public readonly v: number) {
    this.adj = Array.from({ length: v }, () => new Set<number>());
  }

  addEdge(u: number, v: number): boolean {
    if (u === v || this.adj[u].has(v)) return false;
    this.adj[u].add(v);
    this.adj[v].add(u);
    this.edgeCount++;
    return true;
  }

  removeEdge(u: number, v: number): boolean {
    if (!this.adj[u].has(v)) return false;
    this.adj[u].delete(v);
    this.adj[v].delete(u);
    this.edgeCount--;
    return true;
  }

  degree(u: number): number {
    return this.adj[u].size;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class UndirectedGraph {
    private final List<Set<Integer>> adj;
    private int edgeCount = 0;

    public UndirectedGraph(int v) {
        adj = new ArrayList<>(v);
        for (int i = 0; i < v; i++) adj.add(new HashSet<>());
    }

    public boolean addEdge(int u, int v) {
        if (u == v || !adj.get(u).add(v)) return false;
        adj.get(v).add(u);
        edgeCount++;
        return true;
    }

    public boolean removeEdge(int u, int v) {
        if (!adj.get(u).remove(v)) return false;
        adj.get(v).remove(u);
        edgeCount--;
        return true;
    }

    public int degree(int u) { return adj.get(u).size(); }
    public int getEdgeCount() { return edgeCount; }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_set>
#include <vector>

class UndirectedGraph {
    std::vector<std::unordered_set<int>> adj;
    int edgeCount = 0;

public:
    explicit UndirectedGraph(int v) : adj(v) {}

    bool addEdge(int u, int v) {
        if (u == v || !adj[u].insert(v).second) return false;
        adj[v].insert(u);
        ++edgeCount;
        return true;
    }

    bool removeEdge(int u, int v) {
        if (!adj[u].erase(v)) return false;
        adj[v].erase(u);
        --edgeCount;
        return true;
    }

    int degree(int u) const { return static_cast<int>(adj[u].size()); }
    int edges() const { return edgeCount; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type UndirectedGraph struct {
	adj       []map[int]struct{}
	edgeCount int
}

func NewUndirectedGraph(v int) *UndirectedGraph {
	adj := make([]map[int]struct{}, v)
	for i := range adj {
		adj[i] = make(map[int]struct{})
	}
	return &UndirectedGraph{adj: adj}
}

func (g *UndirectedGraph) AddEdge(u, v int) bool {
	if u == v {
		return false
	}
	if _, exists := g.adj[u][v]; exists {
		return false
	}
	g.adj[u][v] = struct{}{}
	g.adj[v][u] = struct{}{}
	g.edgeCount++
	return true
}

func (g *UndirectedGraph) RemoveEdge(u, v int) bool {
	if _, exists := g.adj[u][v]; !exists {
		return false
	}
	delete(g.adj[u], v)
	delete(g.adj[v], u)
	g.edgeCount--
	return true
}
```

</details>


### 2、进阶实战统计连通分量与父节点过滤判环

下面这段代码一口气完成两项无向图高频任务，统计全图一共有几个互不相连的连通块，以及准确判断图里是否存在环路。留意递归函数签名里的 `dfs(u, parent)`，正因为加了 `if (nxt === parent) continue;` 这一句，才不会把同一条无向边的来路误判成环。

#### 💻 无向图连通分量计数与父节点过滤判环

<details open>
<summary><b>Python</b></summary>

```python
def analyze_undirected_graph(
    vertex_count: int, edges: list[tuple[int, int]]
) -> tuple[int, bool]:
    adj: list[list[int]] = [[] for _ in range(vertex_count)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    visited = [False] * vertex_count
    components = 0
    has_cycle = False

    def dfs(u: int, parent: int) -> None:
        nonlocal has_cycle
        visited[u] = True
        for nxt in adj[u]:
            if nxt == parent:
                continue
            if visited[nxt]:
                has_cycle = True
            else:
                dfs(nxt, u)

    for i in range(vertex_count):
        if not visited[i]:
            components += 1
            dfs(i, -1)
    return components, has_cycle
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function analyzeUndirectedGraph(vertexCount, edges) {
  const adj = Array.from({ length: vertexCount }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const visited = new Uint8Array(vertexCount);
  let components = 0;
  let hasCycle = false;

  // 关键：传入 parent 跳过刚刚走过来的来路边
  function dfs(u, parent) {
    visited[u] = 1;
    for (const nxt of adj[u]) {
      if (nxt === parent) continue;
      if (visited[nxt]) {
        hasCycle = true;
      } else {
        dfs(nxt, u);
      }
    }
  }

  for (let i = 0; i < vertexCount; i++) {
    if (!visited[i]) {
      components++;
      dfs(i, -1);
    }
  }
  return { components, hasCycle };
}

// 运行演示与自测
// 1) 5 个点构成 2 棵树（0-1-2 与 3-4）：2 个连通分量，无环
const forest = analyzeUndirectedGraph(5, [[0, 1], [1, 2], [3, 4]]);
// 2) 给第一棵树补上 (2, 0) 闭合出三角形环
const withCycle = analyzeUndirectedGraph(5, [[0, 1], [1, 2], [2, 0], [3, 4]]);
console.log("无环森林:", forest, "| 加闭环边后:", withCycle);
const ok =
  forest.components === 2 &&
  forest.hasCycle === false &&
  withCycle.components === 2 &&
  withCycle.hasCycle === true;
console.log(ok ? "✅ 无向图连通分量与 parent 过滤判环通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function analyzeUndirectedGraph(
  vertexCount: number,
  edges: Array<[number, number]>
): { components: number; hasCycle: boolean } {
  const adj: number[][] = Array.from({ length: vertexCount }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const visited = new Uint8Array(vertexCount);
  let components = 0;
  let hasCycle = false;

  const dfs = (u: number, parent: number): void => {
    visited[u] = 1;
    for (const nxt of adj[u]) {
      if (nxt === parent) continue;
      if (visited[nxt]) hasCycle = true;
      else dfs(nxt, u);
    }
  };

  for (let i = 0; i < vertexCount; i++) {
    if (!visited[i]) {
      components++;
      dfs(i, -1);
    }
  }
  return { components, hasCycle };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class UndirectedAnalyzer {
    private boolean hasCycle = false;

    public int[] analyze(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>(n);
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        boolean[] visited = new boolean[n];
        int components = 0;
        hasCycle = false;
        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                components++;
                dfs(i, -1, adj, visited);
            }
        }
        return new int[]{components, hasCycle ? 1 : 0};
    }

    private void dfs(int u, int parent, List<List<Integer>> adj, boolean[] visited) {
        visited[u] = true;
        for (int nxt : adj.get(u)) {
            if (nxt == parent) continue;
            if (visited[nxt]) hasCycle = true;
            else dfs(nxt, u, adj, visited);
        }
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

std::pair<int, bool> analyzeUndirectedGraph(
    int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    std::vector<bool> visited(n, false);
    int components = 0;
    bool hasCycle = false;

    std::function<void(int, int)> dfs = [&](int u, int parent) {
        visited[u] = true;
        for (int nxt : adj[u]) {
            if (nxt == parent) continue;
            if (visited[nxt]) hasCycle = true;
            else dfs(nxt, u);
        }
    };

    for (int i = 0; i < n; ++i) {
        if (!visited[i]) {
            ++components;
            dfs(i, -1);
        }
    }
    return {components, hasCycle};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func analyzeUndirectedGraph(n int, edges [][2]int) (int, bool) {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}
	visited := make([]bool, n)
	components, hasCycle := 0, false
	var dfs func(u, parent int)
	dfs = func(u, parent int) {
		visited[u] = true
		for _, nxt := range adj[u] {
			if nxt == parent {
				continue
			}
			if visited[nxt] {
				hasCycle = true
			} else {
				dfs(nxt, u)
			}
		}
	}
	for i := 0; i < n; i++ {
		if !visited[i] {
			components++
			dfs(i, -1)
		}
	}
	return components, hasCycle
}
```

</details>


点击运行对比两张测试图就能看清，包含 5 个点、2 个无环连通块的森林返回 `components: 2, hasCycle: false`；给其中一个块补上一条闭环边 `(2, 0)` 后，立刻精准检测出 `hasCycle: true`。

## 无向图的常见进阶形态

吃透普通无向图之后，沿着下面三个方向延伸，你会发现一大片高薪面试题全串起来了。

第一种是**二分图（Bipartite Graph）**。如果一张无向图里的所有顶点能被涂成红蓝两种颜色，而且每条边两端的颜色都互不相同（等价于图里**没有任何奇数长度的环**），它就是二分图。招聘里的「求职者匹配岗位」、打车里的「乘客匹配司机」全靠它建模，详见 [二分图判定与匹配](https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第二种是**割点与桥（Articulation Points & Bridges）**。在无向网络里，删掉之后会让连通分量数量增加的顶点叫割点，删掉之后会让图断开的边叫桥（关键连接）。通过 [Tarjan 算法](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 维护发现时间 `dfn` 和最低回溯值 `low`，一次 $O(V + E)$ 遍历就能找出整张网络的所有脆弱瓶颈。

第三种是**最小生成树（MST）与最小生成森林**。给无向图的每条边贴上造价权重后，抽出 $V - 1$ 条总价最低且无环的边连起所有点，就是连接工程与算法的桥梁 [最小生成树贪心策略](https://algo.codefather.cn/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 学完无向图后推荐继续学什么

无向图的双向对称思维已经稳稳装进脑子了，接下来按这个顺序走最顺畅。

第一步马上学习无向图的孪生兄弟 [有向图](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（如果你还没对比着看的话），再进阶到给边贴上代价标签的 [加权图](https://algo.codefather.cn/data/graph/weighted?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，图论核心概念就基本齐活了。

第二步趁热打铁拿下无向图动态连通性神器 [并查集（DSU）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [二分图判定与匹配](https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，这两项在大厂一面和二面里几乎逢图必考。

第三步直接动手刷站内 [岛屿数量](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练手连通块遍历，再去写下方关联的「省份数量（LC 547）」和「冗余连接（LC 684）」，亲身体验 DFS 和并查集各自在无向图上的丝滑手感。

## 配套 LeetCode 真题

- [#547 省份数量](https://leetcode.cn/problems/number-of-provinces/) (Medium)
- [#684 冗余连接](https://leetcode.cn/problems/redundant-connection/) (Medium)
- [#785 判断二分图](https://leetcode.cn/problems/is-graph-bipartite/) (Medium)
- [#1971 寻找图中是否存在路径](https://leetcode.cn/problems/find-if-path-exists-in-graph/) (Easy)

## 常见问题 (FAQ)

**Q: 无向图和双向有向图在数据结构实现上有什么区别？**

在邻接表和邻接矩阵的内存形态上，一条无向边 (u, v) 确实等效于两条对称的有向边 u -> v 和 v -> u。区别在于语义和约束，无向图强制保证两方向始终同生共死、权重一致，而有向图允许 u -> v 的通行耗时和 v -> u 不同（比如上坡和下坡、早高峰单向潮汐车道），也允许只删单边。

**Q: 怎么在面试里判断一张无向图是不是一棵合法的树？**

最简洁的方法是同时检查两条，第一条先看总边数是否严格等于 V - 1（不等直接返回 false），第二条从 0 号顶点跑一遍 BFS/DFS 看访问到的总节点数是否等于 V（或者用并查集合并全部边，确认没有发生任何同根成环且最终连通分量数为 1）。

**Q: 为什么说无向图判环可以直接用并查集，代码反而比 DFS 更短？**

当你拿到的输入本身就是边列表 edges = [[u, v]] 时，用并查集压根儿不用先建邻接表，也不用操心递归栈溢出和 parent 参数。顺着边列表逐条调用 union(u, v)，一旦发现某条边的两个端点早就拥有相同的根节点，立刻就能判定该边闭合出了一个环。

**Q: 什么是无向图里的割点和桥，为什么运维特别关心它们？**

割点是指删掉这个顶点（及其相连的边）后，会让原本连通的无向图分裂成更多连通块的节点；桥是指删掉后会让图断开的关键边。在机房和骨干网里，割点和桥就是典型的「单点故障」，一旦宕机或被挖断就会造成整片区域失联，所以需要用 Tarjan 算法提前排查并增加备份冗余。

**Q: 无向图里如果包含多个孤立顶点，每个孤立顶点算一个连通分量吗？**

算！一个没有任何连边的孤立顶点自身构成一个大小为 1 的连通分量。所以在统计连通分量数量时，外层循环必须从 0 到 V - 1 完整遍历每一个顶点，不能只遍历出现在边列表里的顶点。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

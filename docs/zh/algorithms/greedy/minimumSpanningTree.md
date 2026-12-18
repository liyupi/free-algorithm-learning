# 最小生成树贪心策略 (Minimum Spanning Tree (Greedy))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最小生成树（MST）贪心策略是在一张带权无向连通图里，挑出 V - 1 条不构成环的边把全部 V 个顶点连成一体，并让所有选中边的总权重达到最小。驱动 Kruskal 加边法与 Prim 加点法两大经典算法的核心理论基础是「切分定理」，它从数学上保证了任意跨过红蓝阵营分界线的最轻横切边一定属于某棵最小生成树。

通信骨干网与数据中心光纤布线、机器学习单链接层次聚类、计算机视觉像素图分割以及局域网交换机防环生成树协议（STP），背后全都在落地这套图论贪心思想。

刚开始学图论贪心的同学，只要记住「切分定理保证最轻跨界边永远安全」，就能一眼贯通稀疏图首选 Kruskal（全局排序加并查集）与稠密图首选 Prim（邻接表加小根堆），也绝不会再把最小生成树和单源最短路 Dijkstra 混为一谈。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(E log E)` | `O(V + E)` | `O(E log E)` |

![最小生成树贪心策略 Whiteboard Diagram](../../../../assets/whiteboard/minimumSpanningTree-zh.jpg)

## 给五座数据中心铺最省钱的光纤网

鱼皮要帮 5 座新建的数据中心园区（编号 `0` 到 `4`）铺设高速直连光纤，每两座园区之间开挖管道的工程造价各不相同，整理成 7 条备选无向线路：`(0,1)=2`、`(1,2)=3`、`(1,4)=5`、`(0,3)=6`、`(2,4)=7`、`(1,3)=8`、`(3,4)=9`。

目标特别明确，只要让 5 座园区之间全部能互相通网就行（可以直接相连，也可以经由别的园区中转），不需要多花冤枉钱修出环形回路，怎么挑出 4 条线路让总预算压到最低？

在图论里，连通全部 $V$ 个顶点、不含任何环、恰好包含 $V - 1$ 条边的子图叫做**生成树（Spanning Tree）**；而在所有生成树里边权总和最小的那一棵，就是鼎鼎大名的**最小生成树（Minimum Spanning Tree，简称 MST）**。

## 切分定理凭什么保证贪心绝不翻车

很多同学早就背会了 Kruskal 和 Prim 的代码模板，可只要面试官随口问一句「图里环路错综复杂，凭什么每次挑当前最便宜的边就敢拍板，不怕后面被迫选一条天价边把总账拖垮吗」，当场就会卡壳。

![切分定理交换论证证明最轻横切边 e* 必为安全边](../../../../assets/whiteboard/minimumSpanningTree-cut-property-zh.jpg)

支撑整个最小生成树家族的定海神针，叫做**切分定理（Cut Property）**。

拿一支笔在地图上随手画一条闭合曲线，把所有顶点分成非空且互不相交的两拨，圈里面的叫红方阵营 $S$，圈外面的叫蓝方阵营 $V \setminus S$。任何一端连红方、另一端连蓝方的边，统称为**横切边（Crossing Edge）**。

切分定理给出了一个极其霸气的结论，**在跨越红蓝分界线的所有横切边里，权重最小的那条边 $e^*$ 必然属于某棵最小生成树（被称为安全边）！**

为什么一定安全？用反证法配交换论证三句话就能证完。

假设存在一棵全局最优的最小生成树 $T$，它偏偏没有选最轻横切边 $e^*$。咱们强行把 $e^*$ 加进 $T$ 里，因为树本来就已经连通任意两点，硬塞进一条新边后必然立刻形成唯一一个环。

既然 $e^*$ 的两个端点分别踩在红方和蓝方，顺着这个环绕回另一端时，沿途一定至少还会经过另一条同样跨过红蓝分界线的横切边 $f$。因为 $e^*$ 是全场最轻的横切边，所以必然有 $w(e^*) \le w(f)$。现在咱们动手把 $f$ 剪掉、把 $e^*$ 留下来，整棵树依然全部连通且无环，但总造价却变小或打平了！

**这证明把最轻横切边放进生成树永远只赚不亏，绝不存在因为眼前贪便宜而错过全局最优的可能。**

## 一条定理同时推导出 Kruskal 与 Prim

懂了切分定理之后，你会惊喜地发现图论教材里大书特书的两大算法，压根只是从不同角度使用同一把切分钥匙！

第一套是**边视角的 [Kruskal 算法](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（加边法）**。它把全图所有边按权重从小到大排成一排，从最便宜的边开始逐条试探。借助 [并查集（Union-Find）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 近乎 $O(1)$ 检查这条边的两个端点是否已经在同一连通块里，如果不在同一块，就相当于把端点所在连通块当红方、其余所有点当蓝方，这条边恰恰是跨界最轻横切边，果断选中并合并！如果两头已经连通，再加就会成环，直接跳过。凑满 $V - 1$ 条边立刻收工。

第二套是**点视角的 [Prim 算法](https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（加点法）**。它从任意一个起点（比如 `0` 号园区）开始长树，把「已经通网的园区」划为红方、「还没通网的园区」划为蓝方。每一步用 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（小根堆）挑出跨过红蓝边界的最轻那条边，把对面的新园区拉进红方，再把新园区的对外邻边放进小根堆，重复 $V - 1$ 次同样长出最小生成树。

## 一步步手算五座园区的最小造价

咱们拿开头那张 5 点 7 边的园区地图走一遍 Kruskal 全流程，所有边已按造价升序排列。

| 步骤 | 考察边 `(u, v, w)` | 并查集检查 `find(u) === find(v)` | 执行动作 | 已选边数与累计造价 |
| --- | --- | --- | --- | --- |
| 第 1 步 | `(0, 1, 2)` | 不连通 | 选中并合并 `{0, 1}` | `1` 条，总价 `2` |
| 第 2 步 | `(1, 2, 3)` | 不连通 | 选中并合并 `{0, 1, 2}` | `2` 条，总价 `5` |
| 第 3 步 | `(1, 4, 5)` | 不连通 | 选中并合并 `{0, 1, 2, 4}` | `3` 条，总价 `10` |
| 第 4 步 | `(0, 3, 6)` | 不连通 | 选中并合并 `{0, 1, 2, 3, 4}` | `4` 条，总价 `16`（已达 $V - 1$，收工！） |
| 第 5 步 | `(2, 4, 7)` | 已同属一块（成环 `1-2-4-1`） | 提前剪枝无需再看 | — |

最终只花了 **16** 的总造价就把 5 座园区全部连通。如果换成从 `0` 号点启动的 Prim 算法，依次吸纳 `(0,1)=2`、`(1,2)=3`、`(1,4)=5`、`(0,3)=6`，同样稳稳算出 16！

下面把最小生成树几种主流实现与最短路 Dijkstra 并排对比，选型时一眼看穿。

| 算法方案 | 贪心扩张视角 | 时间复杂度 | 空间复杂度 | 最佳适用图结构 |
| --- | --- | --- | --- | --- |
| Kruskal 加边法 | 全局边排序加并查集判环 | $O(E \log E)$ | $O(V + E)$ | 稀疏图与 `[u, v, w]` 边列表输入 |
| Prim 堆优化版 | 邻接表加小根堆扩充点集 | $O(E \log V)$ | $O(V + E)$ | 稀疏到中等稠密邻接表图 |
| Prim 朴素数组版 | 每次扫数组找最近蓝方点 | $O(V^2)$ | $O(V^2)$ 或 $O(V)$ | 完全图或极稠密图（$E \approx V^2$） |
| Dijkstra 单源最短路 | 最小堆维护起点累计总距离 | $O((V + E) \log V)$ | $O(V + E)$ | 非负权单源最短路径（目标与 MST 不同！） |

## 真实工程里最小生成树都在干什么

最小生成树绝不是只在教材里画连线的纯理论，在网络基建、机器学习和计算机视觉里都有极经典的工业落地。

第一个最直观的场景是**通信骨干网、电网与机房光纤规划**。跨省铺设海底光缆或数据中心内部互联时，建设方先按地形与施工预算建出带权无向图，跑一遍 MST 就能给出连通全网的最低铺设总造价基准线，再按容灾需求定向补充双活冗余链路。

第二个在人工智能领域极高频的场景是**机器学习单链接层次聚类（Single-Linkage Clustering）**。面对平面或高维空间里的一大堆数据点，如果想自动把它们划成 $K$ 个自然簇群，只需先算出点集的最小生成树，再**顺手砍掉树里权重最大的 $K - 1$ 条长边**，整棵树瞬间裂成 $K$ 棵互不相连的子树，对应簇间最小间距最大化的完美聚类结果。

第三个经典应用是**计算机视觉图像分割**。著名的 Felzenszwalb 图像分割算法把每个像素当顶点、相邻像素颜色差异当边权，核心引擎就是改造后的 Kruskal 贪心合并，按边权从小到大把颜色相近的像素块不断合并成语义区域。

第四个底层网络与算法应用是**局域网生成树防环协议（STP）与旅行商问题（TSP）近似求解**。企业机房交换机互连一旦存在物理环路就会瞬间引发广播风暴瘫痪全网，STP 协议正是通过裁剪冗余端口维护一棵无环生成树；而在解决 NP-Hard 的欧氏旅行商问题时，先求 MST 再做一次前序巡游就能直接拿到有严格数学保证的 2-近似解。

## 最小生成树和最短路 Dijkstra 为什么常搞混

除了要分清 [Prim vs Kruskal 的选型取舍](https://algo.codefather.cn/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及 [并查集 vs DFS 的连通性对比](https://algo.codefather.cn/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，新手最容易踩的一颗大雷，是误以为「最小生成树里两点之间的路径，就是原图里这两点的最短路径」。

![三节点三角形图对比最小生成树与 Dijkstra 单源最短路树](../../../../assets/whiteboard/minimumSpanningTree-vs-dijkstra-zh.jpg)

拿一个只有 3 个节点的三角形一秒戳破这个错觉：边 `A-B = 5`、`B-C = 5`、`A-C = 8`。

如果求**最小生成树**，挑 `A-B(5)` 和 `B-C(5)`，全网铺路总造价是 `10`，可是从 `A` 沿树走到 `C` 却要绕远走 `5 + 5 = 10`。如果以 `A` 为起点求 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，算法会选 `A-B(5)` 和 `A-C(8)`，全网总边权涨到 `13`，但从 `A` 到 `C` 只花 `8`！

**记住这句区分口诀，MST 关心「整张网修下来总造价最省」，而 Dijkstra 关心「从起点开车到每个目的地的累计车程最短」。** 写代码时也能一眼看出区别，Prim 往堆里推进的是单条边权 `w`，而 Dijkstra 往堆里推进的是累计距离 `dist[u] + w`。

## 动手写出 Kruskal 并查集版与 Prim 小根堆版

为了让你把两种经典写法彻底收入囊中，下面两份代码工坊在同一张 5 点 7 边图上分别落地 Kruskal 和 Prim，并且全都补齐了「图不连通时安全返回 `-1`」的工程健壮校验。

### 1、先写 Kruskal 最小生成树（全局排序 + 并查集）

Kruskal 编码极其清爽，非常适合大厂面试碰到 `edges = [[u, v, w]]` 边列表输入时快速手撕。实现并查集时记得同时加上「路径压缩」和「按秩合并」，把每次连通性查询和合并压到近乎 $O(1)$ 的反阿克曼函数 $\alpha(V)$。

#### 💻 Kruskal 最小生成树（边排序 + 路径压缩并查集）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Tuple

class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            self.parent[ra] = rb
        elif self.rank[ra] > self.rank[rb]:
            self.parent[rb] = ra
        else:
            self.parent[rb] = ra
            self.rank[ra] += 1
        return True

def kruskal_mst(n: int, edges: List[Tuple[int, int, int]]) -> Tuple[int, List[Tuple[int, int, int]]]:
    if n <= 1:
        return 0, []
    uf = UnionFind(n)
    chosen: List[Tuple[int, int, int]] = []
    total = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        if uf.union(u, v):
            chosen.append((u, v, w))
            total += w
            if len(chosen) == n - 1:
                break
    return (total, chosen) if len(chosen) == n - 1 else (-1, [])

if __name__ == "__main__":
    edges = [(0, 1, 2), (0, 3, 6), (1, 2, 3), (1, 3, 8), (1, 4, 5), (2, 4, 7), (3, 4, 9)]
    cost, picked = kruskal_mst(5, edges)
    assert cost == 16 and len(picked) == 4
    assert kruskal_mst(4, [(0, 1, 1), (2, 3, 2)])[0] == -1
    print("✅ Python Kruskal MST 自测通过, 总造价 =", cost)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 带路径压缩与按秩合并的并查集（均摊 O(α(V))）
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
  }
  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(a, b) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra === rb) return false; // 已连通，再加会成环
    if (this.rank[ra] < this.rank[rb]) {
      this.parent[ra] = rb;
    } else if (this.rank[ra] > this.rank[rb]) {
      this.parent[rb] = ra;
    } else {
      this.parent[rb] = ra;
      this.rank[ra]++;
    }
    return true;
  }
}

// Kruskal 最小生成树：n 个顶点 (0..n-1)，edges 为 [u, v, weight]
// 连通返回 { totalWeight, chosenEdges }，不连通返回 { totalWeight: -1, chosenEdges: [] }
function kruskalMST(n, edges) {
  if (n <= 1) return { totalWeight: 0, chosenEdges: [] };
  const sorted = edges.map(([u, v, w]) => [u, v, w]).sort((a, b) => a[2] - b[2]);
  const uf = new UnionFind(n);
  const chosenEdges = [];
  let totalWeight = 0;

  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) {
      chosenEdges.push([u, v, w]);
      totalWeight += w;
      if (chosenEdges.length === n - 1) break; // 凑齐 V - 1 条边提前收工
    }
  }
  if (chosenEdges.length !== n - 1) return { totalWeight: -1, chosenEdges: [] };
  return { totalWeight, chosenEdges };
}

// 自测验证：正文 5 座园区 7 条备选线路
const graphEdges = [
  [0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7], [3, 4, 9]
];
const res = kruskalMST(5, graphEdges);
console.assert(res.totalWeight === 16 && res.chosenEdges.length === 4, "5 点连通图 MST 总权值应为 16");

// 不连通图健壮性校验
const disconnected = kruskalMST(4, [[0, 1, 1], [2, 3, 2]]);
console.assert(disconnected.totalWeight === -1, "不连通图应安全返回 -1");

// 含负权边校验：MST 同样严格成立
const negRes = kruskalMST(3, [[0, 1, -5], [1, 2, 3], [0, 2, 1]]);
console.assert(negRes.totalWeight === -4, "含负权边图 MST 应返回 -4");

console.log("✅ Kruskal 最小生成树自测全部通过！总造价:", res.totalWeight, "选边:", JSON.stringify(res.chosenEdges));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type WeightedEdge = [number, number, number]; // [u, v, weight]

class UnionFind {
  private parent: number[];
  private rank: number[];
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array<number>(n).fill(0);
  }
  find(x: number): number {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(a: number, b: number): boolean {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) this.parent[ra] = rb;
    else if (this.rank[ra] > this.rank[rb]) this.parent[rb] = ra;
    else { this.parent[rb] = ra; this.rank[ra]++; }
    return true;
  }
}

export function kruskalMST(
  n: number,
  edges: WeightedEdge[]
): { totalWeight: number; chosenEdges: WeightedEdge[] } {
  if (n <= 1) return { totalWeight: 0, chosenEdges: [] };
  const sorted = edges.map(([u, v, w]): WeightedEdge => [u, v, w]).sort((a, b) => a[2] - b[2]);
  const uf = new UnionFind(n);
  const chosenEdges: WeightedEdge[] = [];
  let totalWeight = 0;

  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) {
      chosenEdges.push([u, v, w]);
      totalWeight += w;
      if (chosenEdges.length === n - 1) break;
    }
  }
  if (chosenEdges.length !== n - 1) return { totalWeight: -1, chosenEdges: [] };
  return { totalWeight, chosenEdges };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KruskalMST {
    static class UnionFind {
        int[] parent, rank;
        UnionFind(int n) {
            parent = new int[n];
            rank = new int[n];
            for (int i = 0; i < n; i++) parent[i] = i;
        }
        int find(int x) {
            return parent[x] == x ? x : (parent[x] = find(parent[x]));
        }
        boolean union(int a, int b) {
            int ra = find(a), rb = find(b);
            if (ra == rb) return false;
            if (rank[ra] < rank[rb]) parent[ra] = rb;
            else if (rank[ra] > rank[rb]) parent[rb] = ra;
            else { parent[rb] = ra; rank[ra]++; }
            return true;
        }
    }

    public static int kruskal(int n, int[][] edges) {
        if (n <= 1) return 0;
        int[][] sorted = Arrays.copyOf(edges, edges.length);
        Arrays.sort(sorted, Comparator.comparingInt(e -> e[2]));
        UnionFind uf = new UnionFind(n);
        int total = 0, used = 0;
        for (int[] e : sorted) {
            if (uf.union(e[0], e[1])) {
                total += e[2];
                if (++used == n - 1) return total;
            }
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
using namespace std;

struct DSU {
    vector<int> p, r;
    explicit DSU(int n) : p(n), r(n, 0) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (r[ra] < r[rb]) p[ra] = rb;
        else if (r[ra] > r[rb]) p[rb] = ra;
        else { p[rb] = ra; ++r[ra]; }
        return true;
    }
};

int kruskalMST(int n, vector<array<int, 3>> edges) {
    if (n <= 1) return 0;
    sort(edges.begin(), edges.end(), [](const auto& a, const auto& b) {
        return a[2] < b[2];
    });
    DSU dsu(n);
    int total = 0, used = 0;
    for (const auto& [u, v, w] : edges) {
        if (dsu.unite(u, v)) {
            total += w;
            if (++used == n - 1) return total;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

import "sort"

type Edge struct {
	U, V, W int
}

type dsu struct {
	parent []int
	rank   []int
}

func newDSU(n int) *dsu {
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	return &dsu{parent: p, rank: make([]int, n)}
}

func (d *dsu) find(x int) int {
	if d.parent[x] != x {
		d.parent[x] = d.find(d.parent[x])
	}
	return d.parent[x]
}

func (d *dsu) union(a, b int) bool {
	ra, rb := d.find(a), d.find(b)
	if ra == rb {
		return false
	}
	if d.rank[ra] < d.rank[rb] {
		d.parent[ra] = rb
	} else if d.rank[ra] > d.rank[rb] {
		d.parent[rb] = ra
	} else {
		d.parent[rb] = ra
		d.rank[ra]++
	}
	return true
}

func KruskalMST(n int, edges []Edge) int {
	if n <= 1 {
		return 0
	}
	sorted := make([]Edge, len(edges))
	copy(sorted, edges)
	sort.Slice(sorted, func(i, j int) bool { return sorted[i].W < sorted[j].W })
	uf := newDSU(n)
	total, used := 0, 0
	for _, e := range sorted {
		if uf.union(e.U, e.V) {
			total += e.W
			used++
			if used == n-1 {
				return total
			}
		}
	}
	return -1
}
```

</details>


### 2、再写 Prim 最小生成树（邻接表 + 小根堆）

接下来把视角切换到「加点法」实现 Prim。先由边列表构建无向 [邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，从顶点 `0` 出发，每次从小根堆弹出跨界最轻边；弹出时务必检查目标点 `v` 是否已经在红方集合 `visited` 里，遇到早已入树的过时边直接跳过（惰性删除），直到吸纳满 `n` 个顶点收工。

#### 💻 Prim 最小生成树（邻接表 + 小根堆加点法）

<details open>
<summary><b>Python</b></summary>

```python
import heapq
from typing import List, Tuple

def prim_mst(n: int, edges: List[Tuple[int, int, int]]) -> Tuple[int, List[Tuple[int, int, int]]]:
    if n <= 1:
        return 0, []
    adj: List[List[Tuple[int, int]]] = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))

    visited = [False] * n
    heap = [(0, 0, -1)]  # (weight, vertex, parent)
    total = 0
    visited_cnt = 0
    chosen: List[Tuple[int, int, int]] = []

    while heap and visited_cnt < n:
        w, u, parent = heapq.heappop(heap)
        if visited[u]:
            continue
        visited[u] = True
        visited_cnt += 1
        total += w
        if parent != -1:
            chosen.append((parent, u, w))
        for nxt, nw in adj[u]:
            if not visited[nxt]:
                heapq.heappush(heap, (nw, nxt, u))

    return (total, chosen) if visited_cnt == n else (-1, [])

if __name__ == "__main__":
    edges = [(0, 1, 2), (0, 3, 6), (1, 2, 3), (1, 3, 8), (1, 4, 5), (2, 4, 7), (3, 4, 9)]
    cost, picked = prim_mst(5, edges)
    assert cost == 16 and len(picked) == 4
    assert prim_mst(3, [(0, 2, 10), (0, 1, 1), (1, 2, 2)])[0] == 3
    print("✅ Python Prim MST 自测通过, 总造价 =", cost)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 小根堆：按边权 weight 升序弹出最轻跨界边
class MinEdgeHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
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
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.a[l][0] < this.a[s][0]) s = l;
        if (r < n && this.a[r][0] < this.a[s][0]) s = r;
        if (s === i) break;
        [this.a[i], this.a[s]] = [this.a[s], this.a[i]];
        i = s;
      }
    }
    return top;
  }
}

// Prim 最小生成树（O(E log V)）：从顶点 0 开始逐点扩张红方阵营
function primMST(n, edges) {
  if (n <= 1) return { totalWeight: 0, chosenEdges: [] };
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  const visited = new Array(n).fill(false);
  const heap = new MinEdgeHeap();
  // 堆元素格式: [weight, toVertex, fromVertex]
  heap.push([0, 0, -1]);

  let totalWeight = 0;
  let visitedCount = 0;
  const chosenEdges = [];

  while (heap.size > 0 && visitedCount < n) {
    const [w, u, from] = heap.pop();
    // 关键：必须在出堆时才检查并标记 visited，跳过过时的重边
    if (visited[u]) continue;
    visited[u] = true;
    visitedCount++;
    totalWeight += w;
    if (from !== -1) chosenEdges.push([from, u, w]);

    for (const [next, nw] of adj[u]) {
      if (!visited[next]) heap.push([nw, next, u]);
    }
  }

  if (visitedCount !== n) return { totalWeight: -1, chosenEdges: [] };
  return { totalWeight, chosenEdges };
}

// 自测验证：与 Kruskal 在同一张 5 点 7 边图上校验结果一致
const graphEdges = [
  [0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7], [3, 4, 9]
];
const pRes = primMST(5, graphEdges);
console.assert(pRes.totalWeight === 16 && pRes.chosenEdges.length === 4, "Prim 应算出与 Kruskal 相同的总权值 16");

// 不连通图校验
console.assert(primMST(4, [[0, 1, 1], [2, 3, 2]]).totalWeight === -1, "不连通图应安全返回 -1");

// 检验过时重边场景：0->2(10) 先入堆，但经 0->1(1)->2(2) 更便宜
const staleCheck = primMST(3, [[0, 2, 10], [0, 1, 1], [1, 2, 2]]);
console.assert(staleCheck.totalWeight === 3, "出堆标记 visited 应正确选中更轻边 1 + 2 = 3");

console.log("✅ Prim 小根堆最小生成树自测通过！总造价:", pRes.totalWeight, "选边:", JSON.stringify(pRes.chosenEdges));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type WeightedEdge = [number, number, number];

export function primMST(
  n: number,
  edges: WeightedEdge[]
): { totalWeight: number; chosenEdges: WeightedEdge[] } {
  if (n <= 1) return { totalWeight: 0, chosenEdges: [] };
  const adj: Array<Array<[number, number]>> = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  const visited = new Array<boolean>(n).fill(false);
  const heap: Array<[number, number, number]> = [];
  const push = (item: [number, number, number]) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = (): [number, number, number] => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };

  push([0, 0, -1]);
  let totalWeight = 0;
  let visitedCount = 0;
  const chosenEdges: WeightedEdge[] = [];

  while (heap.length > 0 && visitedCount < n) {
    const [w, u, from] = pop();
    if (visited[u]) continue;
    visited[u] = true;
    visitedCount++;
    totalWeight += w;
    if (from !== -1) chosenEdges.push([from, u, w]);
    for (const [next, nw] of adj[u]) {
      if (!visited[next]) push([nw, next, u]);
    }
  }
  if (visitedCount !== n) return { totalWeight: -1, chosenEdges: [] };
  return { totalWeight, chosenEdges };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PrimMST {
    public static int prim(int n, int[][] edges) {
        if (n <= 1) return 0;
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(new int[]{e[1], e[2]});
            adj.get(e[1]).add(new int[]{e[0], e[2]});
        }

        boolean[] visited = new boolean[n];
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.offer(new int[]{0, 0}); // {weight, vertex}

        int total = 0, count = 0;
        while (!pq.isEmpty() && count < n) {
            int[] cur = pq.poll();
            int w = cur[0], u = cur[1];
            if (visited[u]) continue;
            visited[u] = true;
            total += w;
            count++;
            for (int[] nb : adj.get(u)) {
                if (!visited[nb[0]]) pq.offer(new int[]{nb[1], nb[0]});
            }
        }
        return count == n ? total : -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <array>
#include <functional>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int primMST(int n, const vector<array<int, 3>>& edges) {
    if (n <= 1) return 0;
    vector<vector<pair<int, int>>> adj(n);
    for (const auto& [u, v, w] : edges) {
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }

    vector<bool> visited(n, false);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
    pq.push({0, 0}); // {weight, vertex}

    int total = 0, count = 0;
    while (!pq.empty() && count < n) {
        auto [w, u] = pq.top();
        pq.pop();
        if (visited[u]) continue;
        visited[u] = true;
        total += w;
        ++count;
        for (const auto& [nxt, nw] : adj[u]) {
            if (!visited[nxt]) pq.push({nw, nxt});
        }
    }
    return count == n ? total : -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

import "container/heap"

type primItem struct {
	w int
	u int
}

type primHeap []primItem

func (h primHeap) Len() int           { return len(h) }
func (h primHeap) Less(i, j int) bool { return h[i].w < h[j].w }
func (h primHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *primHeap) Push(x any)        { *h = append(*h, x.(primItem)) }
func (h *primHeap) Pop() any {
	old := *h
	item := old[len(old)-1]
	*h = old[:len(old)-1]
	return item
}

func PrimMST(n int, edges [][3]int) int {
	if n <= 1 {
		return 0
	}
	adj := make([][][2]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], [2]int{e[1], e[2]})
		adj[e[1]] = append(adj[e[1]], [2]int{e[0], e[2]})
	}

	visited := make([]bool, n)
	h := &primHeap{{w: 0, u: 0}}
	heap.Init(h)
	total, count := 0, 0

	for h.Len() > 0 && count < n {
		cur := heap.Pop(h).(primItem)
		if visited[cur.u] {
			continue
		}
		visited[cur.u] = true
		total += cur.w
		count++
		for _, nb := range adj[cur.u] {
			if !visited[nb[0]] {
				heap.Push(h, primItem{w: nb[1], u: nb[0]})
			}
		}
	}
	if count != n {
		return -1
	}
	return total
}
```

</details>


点击「运行代码」就能看到两套算法在同一张图上双双精准算出总权值 `16`，并在遇到孤立岛屿不连通图时都稳健返回 `-1`。

## 常见衍生变种与下一步学习路线

掌握了标准最小生成树之后，图论进阶与高频面试题里还有四款经典变种值得一眼看清。

第一种是**平面点集最小生成树（LC 1584 连接所有点的最小费用）**。$n$ 个平面点两两连边会生成接近 $n^2 / 2$ 条边的完全稠密图！如果傻傻把几十万条边全建出来跑 Kruskal 排序 $O(V^2 \log V)$ 既费内存又偏慢；改用不建堆的**朴素数组版 Prim**，每次花 $O(V)$ 扫一遍 `minDist` 数组找最近的未访问点并更新其余点距离，总时间 $O(V^2)$ 且额外空间仅 $O(V)$，跑得飞快。

第二种是**最大生成树与最大瓶颈路径**。想找连接全网且单条链路带宽下限最高的骨架，只需把边按权重**从大到小排序**跑一遍完全一样的 Kruskal 即可。

第三种是**关键边与伪关键边（LC 1489）**。如果原图里存在多条权重相等的边，最小生成树可能不唯一。判断某条边是否「必须出现在所有 MST 里（关键边）」，只需先强制删掉它再跑一次 Kruskal，看总权值是否变大或图变得不连通即可。

第四种是**最小生成森林（不连通图）**。当原图本身分成好几块孤立陆地时，Kruskal 跑完所有边自然就能给每个连通分量分别长出一棵最小生成树，把「判断是否等于 $V - 1$」改成统计每个连通块就能轻松复用。

到这里，贪心算法专题的 6 大核心支柱就全部通关了！建议你顺着下面这条路径把图论与贪心彻底打通。

第一步趁热精读 [Prim vs Kruskal 深度对比](https://algo.codefather.cn/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把稀疏图与稠密图选型标准刻进脑海；也可以顺手点开 [Kruskal 专题](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [Prim 专题](https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 复习更多图论细节。第二步巩固底层引擎 [并查集（DSU）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与单源最短路 [Dijkstra 算法](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲手体会 Prim 和 Dijkstra 那一行入堆权重的微妙差异。第三步动手刷两道站内图论高频真题强化实战手感，推荐 [岛屿数量](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [课程表](https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把连通块、判环与贪心图算法全部融会贯通。

## 配套 LeetCode 真题

- [#1584 连接所有点的最小费用](https://leetcode.cn/problems/min-cost-to-connect-all-points/) (Medium)
- [#1135 最低成本连通所有城市](https://leetcode.cn/problems/connecting-cities-with-minimum-cost/) (Medium)
- [#1489 找到最小生成树里的关键边和伪关键边](https://leetcode.cn/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) (Hard)
- [#1168 水资源分配优化](https://leetcode.cn/problems/optimize-water-distribution-in-a-village/) (Hard)

## 常见问题 (FAQ)

**Q: 带权无向图里如果存在负权边，Kruskal 和 Prim 最小生成树还能正常工作吗？**

完全可以！不像 Dijkstra 遇到负权边会失效，最小生成树的切分定理只比较各横切边权重的相对大小，无论边权是正、是零还是负数，甚至给所有边权统一加上一个大常数变成正数，最小生成树的结构完全不变，Kruskal 和 Prim 都能准确求解。

**Q: 一张连通图的最小生成树一定是唯一的吗？**

不一定。如果图中所有边的权重两两互不相同，那么最小生成树严格唯一；如果存在多条权重相等的边，就可能存在多棵边组合不同但总权重完全相等的最小生成树。

**Q: 面试时拿到一道最小生成树题，应该优先写 Kruskal 还是 Prim？**

超过八成面试题直接给边列表 edges = [[u, v, w]] 且属于稀疏图，优先写 Kruskal（排序 + 15 行并查集），代码短、不容易写错堆逻辑；只有碰到类似 LC 1584 这种没给边列表、两点间任意连边的完全稠密图时，直接写不建堆的 O(V²) 数组版 Prim 最顺手最快。

**Q: 为什么堆优化 Prim 算法必须等到节点出堆时才标记 visited，不能在入堆时就标记？**

因为一个未访问的蓝方顶点可能同时连着好几条来自红方的边。第一次发现它时经由的边可能很重（比如权值 10），紧接着红方新加入的邻居又发现一条通往它的超轻边（权值 2）。如果入堆时就标死 visited，权值 2 的优质边就被误杀拦截，算出来的根本不是最小生成树。

**Q: 有向图能直接套用 Kruskal 或 Prim 求最小树形图吗？**

不能。有向图里的等价问题叫做「最小树形图（Minimum Spanning Arborescence）」，由于边带有方向性，无向切分定理与普通并查集不再适用，必须使用专门的朱刘算法（Chu-Liu / Edmonds 算法）通过缩环迭代求解。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

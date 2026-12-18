# Kruskal 最小生成树 (Kruskal's MST)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Kruskal 算法是一套「以边为中心」求无向加权图最小生成树（MST）的经典贪心算法。它把图里所有候选边按权值从小到大排序，再借助并查集逐条检查，只要这条边连接的两个顶点尚未连通就果断采纳，若已连通成环则直接跳过，凑满 $V - 1$ 条边即大功告成。

它的最大优势是逻辑极其清爽、特别契合稀疏图和边列表输入，整体耗时主要由边排序决定，为 $O(E \log E)$，空间只需 $O(V)$。

电信光纤干线铺设、数据挖掘里的单链层次聚类（K 聚类）、游戏程序化迷宫生成以及计算机视觉图分割，背后都活跃着 Kruskal 的身影。

初学者第一时间记住的核心直觉是「按便宜程度挑边，用并查集防成环」。只要吃透并查集近乎 $O(1)$ 判环与背后的割性质证明，稀疏图最小生成树题型就能信手拈来。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E log E)` | `O(V)` | `O(E log E)` |

![Kruskal 最小生成树 Whiteboard Diagram](../../../../assets/whiteboard/kruskal-zh.jpg)

## 给五栋办公楼拉最省钱的光纤网

鱼厂业务越做越大，一口气租下了 `5` 栋分散在园区里的办公楼（编号 `0` 到 `4`）。现在运维需要拉光纤把 `5` 栋楼全部连进同一个局域网，让任意两栋楼之间都能互相通信，而且要求**采购与施工总造价降到最低**。

连接 `V` 栋楼且不留多余冗余回路的网络，恰好是一棵包含全部 `V` 个顶点、一共只有 `V - 1` 条边的树。所有能让全图连通的生成树里，边权总和最小的那一棵，就叫做**最小生成树（Minimum Spanning Tree，简称 MST）**。

面对满纸的线路报价单，Kruskal 算法像一位精打细算的采购老手。它不管哪栋楼是起点，直接把全园区所有候选线路按报价**从便宜到贵排成一列**，然后从最便宜的线路开始一条一条审批。

如果这条线路连着的两栋楼目前还处于两片互不相通的区域，签单铺上！如果这两栋楼早就通过前面铺好的便宜线路间接通网了，再铺一条只会白白多花钱并绕出闭环，果断划掉跳过。只要批准的线路数量刚满 `V - 1 = 4` 条，剩下的贵线路看都不用看，直接提前收工！

## 凭什么只挑眼前最便宜的边绝不会后悔

学过贪心的同学可能会犯嘀咕，很多问题光顾着挑眼前最便宜的局部选项会掉进大坑，凭什么 Kruskal 每次死磕当前最便宜的无环边，凑出来的总造价就一定能保证全局最小呢？

![割性质交换论证：把横跨切口两岸的更贵边 e' 换成最轻桥边 e，生成树依然连通且总权不增](../../../../assets/whiteboard/kruskal-cut-property-zh.jpg)

背后的硬核数学护盾叫做**割性质（Cut Property，也叫安全边定理）**，其实用反证法画两步就能一眼看穿。

设想 Kruskal 刚刚决定采纳边 $e = (u, v)$ 的那一瞬间。因为 $u$ 和 $v$ 此时还没有连通，我们可以把整张图的顶点一刀切分成两个阵营，`u` 所在的连通块记为集合 $S$，其余所有顶点记为集合 $V \setminus S$。

由于 Kruskal 是严格按权值从小到大扫描所有边的，在 $e$ 之前所有更便宜的边要么已经连在同阵营内部，要么早就选进了树里。这意味着 **$e = (u, v)$ 必然是当前横跨两岸 $(S, V \setminus S)$ 的所有候选桥里权值最小的那一条**！

现在假设存在一棵真正的全局最优最小生成树 $T^*$，偏偏没有选我们的边 $e$。那我们硬把 $e$ 塞进 $T^*$ 里，树上多了一条边必然形成一个唯一的闭环。既然 $e$ 的两头分别在 $S$ 和 $V \setminus S$，这个闭环要从对岸兜回本岸，环上必定还有另一条同样横跨两岸的边 $e'$。因为 $e$ 是横跨两岸最便宜的桥，所以一定满足 $w(e) \le w(e')$。

于是我们把 $T^*$ 里的 $e'$ 拆掉、换成 $e$，得到了一棵全新的连通生成树，而且总权值绝不会比 $T^*$ 更大！**这证明 Kruskal 挑出的每一条安全边，都一定属于某棵真正的全局最小生成树，贪心一步都不会后悔。**

## 为什么并查集是 Kruskal 的绝配搭档

审批每一条候选边 `(u, v)` 时，程序都要回答同一个核心问题：「顶点 `u` 和 `v` 现在到底通没通？」

要是每审一条边都拿 DFS 或 BFS 临时搜一遍已选出来的树，单次判环就要花掉 $O(V)$ 时间，总耗时直接飙升到 $O(E \cdot V)$，完全拖垮性能。

请出 [并查集（Union-Find / DSU）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 之后，整个局面瞬间翻盘！初始化时让每个顶点各自成一个独立小帮派；每审一条边 `(u, v)`，先查 `find(u)` 和 `find(v)` 看两个帮主是不是同一个人。如果帮主不同，就执行 `union(u, v)` 把两个帮派合并并把边收进生成树；如果帮主相同，说明两人早就在同一棵连通子树里了，连上去必成环，一票否决。

配合「路径压缩」与「按秩（或按规模）合并」两项优化，并查集单次查询合并的均摊时间复杂度低至逆阿克曼函数 $O(\alpha(V))$，就算宇宙里所有原子拿来建图，它也不超过 `5` 步操作，几乎等同于 $O(1)$！

## 手算五栋办公楼的选边全过程

我们拿一张 `5` 个顶点（`0..4`）、`7` 条无向带权边的园区线路图亲手走一遍 Kruskal。先将 `7` 条边按造价从小到大排好序：`(0,1,2)`、`(2,3,3)`、`(1,2,4)`、`(0,2,5)`、`(1,4,6)`、`(3,4,7)`、`(0,3,8)`。

![并查集 O(α(V)) 瞬时检查端点帮主：不同根立刻合并，同根成环当场跳过](../../../../assets/whiteboard/kruskal-dsu-cycle-skip-zh.jpg)

| 轮次 | 当前考察边 `(u, v, w)` | `find(u)` vs `find(v)` | 审批决定 | 合并后连通集合划分 | 已选边数与累计造价 |
| --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `(0, 1, 2)` | `0 ≠ 1` | 采纳 | `{0,1}, {2}, {3}, {4}` | `1` 条，总价 `2` |
| 第 2 轮 | `(2, 3, 3)` | `2 ≠ 3` | 采纳 | `{0,1}, {2,3}, {4}` | `2` 条，总价 `5` |
| 第 3 轮 | `(1, 2, 4)` | `0 ≠ 2` | 采纳 | `{0,1,2,3}, {4}` | `3` 条，总价 `9` |
| 第 4 轮 | `(0, 2, 5)` | `0 == 0` | 成环跳过 | `{0,1,2,3}, {4}` | `3` 条，总价 `9` |
| 第 5 轮 | `(1, 4, 6)` | `0 ≠ 4` | 采纳并收工 | `{0,1,2,3,4}` | `4` 条，总价 `15` |

看第 `4` 轮的 `(0, 2, 5)`，并查集一眼认出 `0` 和 `2` 已经同归 `0` 号帮派，毫秒级跳过避免成环。到了第 `5` 轮采纳 `(1, 4, 6)` 后，已选边数恰好凑满 `V - 1 = 4` 条，后面剩下的 `(3, 4, 7)` 和 `(0, 3, 8)` 连看都不用看，直接提前结束循环！

把 Kruskal 拆开算清时间与空间账，整套流程的复杂度瓶颈一目了然。

| 算法步骤 | 底层操作内容 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| 全局边排序 | 对全部 `E` 条边按权重升序排序 | $O(E \log E)$ | $O(\log E)$ 或 $O(E)$ |
| 并查集判环与合并 | 最多扫描 `E` 条边做 `find / union` | $O(E \cdot \alpha(V))$ | $O(V)$ |
| 整体综合复杂度 | 排序阶段主导（由于 $E \le V^2$，$\log E = O(\log V)$） | $O(E \log E)$ | $O(V)$（不含原边数组） |

注意，如果原图本身就不连通（比如偏远仓库根本没拉候选光缆），Kruskal 扫完所有边后选出的边数会严格小于 `V - 1`，此时你得到的其实是多个连通分量各自的**最小生成森林（Minimum Spanning Forest）**，业务代码里顺手判断 `pickedEdges === n - 1` 就能识别图是否完全连通。

## 真实工程里 Kruskal 都在干什么

Kruskal 不仅代码短、好维护，它的「边排序 + 渐进合并集合」架构在工程界衍生出了许多超乎想象的实用场景。

第一个直觉落地是**电信光纤网络、输电电网与数据中心机架互联规划**。城市间干线铺设通常只有相邻城市才存在候选路径，属于典型的稀疏图（$E$ 远小于 $V^2$），原始数据表本身就是一条条「起点、终点、造价」的 [边列表](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，直接丢进 Kruskal 就能算出最低成本骨干连通方案，还可以轻松支持把「已有旧光缆」提前 `union` 进去做增量扩建。

第二个非常惊艳的数据挖掘应用是**最大间距 K 聚类（Single-Linkage Clustering）**。假设你想把海量用户特征点分成 `K` 个群组，要求不同群组之间的最小间隔尽可能拉开。只要跑 Kruskal 从最近的点对开始合并，当连通块数量刚好从 `V` 缩减到 `K`（也就是只选满 `V - K` 条边）时立刻按下暂停键！此时并查集里剩下的 `K` 个连通块，在数学上严格就是全局间距最大的最优单链聚类方案。

第三个趣味工程场景是**游戏程序化迷宫生成**。给网格里所有相邻房间的墙壁赋上随机权重，然后跑一遍 Kruskal 拆除选中边对应的墙体。因为生成树保证全图连通且绝无多余环路，短短几十行代码就能生成一张任意两点都有唯一通路的完美随机迷宫。

第四个高阶应用是**计算机视觉的基于图分割算法（Felzenszwalb-Huttenlocher）**。该经典视觉算法把图像像素看成顶点、相邻像素色差当成边权，按色差从小到大排序（本质就是 Kruskal 流程），借助并查集动态决定是否把相邻像素块合并成同一物体区域，被 OpenCV 与 scikit-image 广泛内置。

## Kruskal、Prim 和贪心策略怎么分清

最小生成树家族有两位齐名的双雄，Kruskal 是**加边法**，而 [Prim 最小生成树](https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 是**加点法**。

怎么秒选？直接看图有多稠密以及数据怎么给！如果图比较稀疏（$E = O(V)$），或者题目/接口本来就给了你一张边列表，选 Kruskal 最爽，写起来干净利落、不用折腾邻接表和优先队列；如果图非常稠密甚至接近完全图（$E \approx V^2$，比如平面上 `1000` 个点两两都能连线），把百万条边全造出来排序既费内存又慢，这时改用 $O(V^2)$ 数组版 Prim 就能直接省掉排序与造边开销。完整的逐维对比和面试问答，推荐读一遍 [Prim vs Kruskal 深度对比](https://algo.codefather.cn/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

同时也可以把这里学到的安全边思想，和 [最小生成树贪心策略](https://algo.codefather.cn/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及 [并查集 vs DFS 深度对比](https://algo.codefather.cn/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 联动起来看，整个贪心与连通性知识块就彻底贯通了。

## 动手实现标准 Kruskal 与最大间距 K 聚类版

下面我们分两步敲出两段可直接运行的六语言代码工坊。第一段写出面试最标准的路径压缩并查集版 Kruskal；第二段升级成支持「提前接入既有线路」和「最大间距 K 聚类」的工程变体，亲眼感受只改一行终止条件带来的威力。

### 1、标准路径压缩并查集 Kruskal（含提前终止与不连通检测）

写代码时记得对传入的边数组做浅拷贝再排序，避免悄悄改乱调用方的原始输入顺序；同时在 `union` 里采用「按规模（size）合并」，让小树挂在大树下面，既简短又高效。

#### 💻 标准 Kruskal 最小生成树（路径压缩 + 按规模合并并查集）

<details open>
<summary><b>Python</b></summary>

```python
class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        return True


def kruskal_mst(n: int, edges: list[tuple[int, int, int]]) -> tuple[bool, int, list[tuple[int, int, int]]]:
    uf = UnionFind(n)
    mst: list[tuple[int, int, int]] = []
    total = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        if uf.union(u, v):
            mst.append((u, v, w))
            total += w
            if len(mst) == n - 1:
                break
    connected = len(mst) == n - 1
    return connected, (total if connected else -1), mst


if __name__ == "__main__":
    es = [(0, 1, 2), (2, 3, 3), (1, 2, 4), (0, 2, 5), (1, 4, 6), (3, 4, 7), (0, 3, 8)]
    ok, cost, picked = kruskal_mst(5, es)
    assert ok and cost == 15 and len(picked) == 4
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array(n).fill(1);
    this.components = n;
  }
  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]]; // 隔代路径压缩
      x = this.parent[x];
    }
    return x;
  }
  union(a, b) {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    this.components--;
    return true;
  }
}

function kruskalMST(n, edges) {
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  const uf = new UnionFind(n);
  const mstEdges = [];
  let totalCost = 0;

  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) {
      mstEdges.push([u, v, w]);
      totalCost += w;
      if (mstEdges.length === n - 1) break; // 凑满 V - 1 条边提前收工
    }
  }

  const connected = mstEdges.length === n - 1;
  return { connected, totalCost: connected ? totalCost : -1, mstEdges };
}

const campusEdges = [
  [0, 1, 2], [2, 3, 3], [1, 2, 4], [0, 2, 5],
  [1, 4, 6], [3, 4, 7], [0, 3, 8],
];
const res = kruskalMST(5, campusEdges);
if (!res.connected || res.totalCost !== 15 || res.mstEdges.length !== 4) {
  throw new Error("Kruskal MST mismatch: " + JSON.stringify(res));
}

// 验证不连通图准确返回 connected = false
const disc = kruskalMST(4, [[0, 1, 3], [2, 3, 4]]);
if (disc.connected || disc.totalCost !== -1) {
  throw new Error("Disconnected graph should report connected=false");
}

console.log("最小生成树总造价:", res.totalCost, "| 选中边:", JSON.stringify(res.mstEdges));
console.log("不连通图检测:", disc.connected);
console.log("✅ kruskal-core self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class UnionFind {
  private parent: number[];
  private size: number[];

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array<number>(n).fill(1);
  }

  find(x: number): number {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }

  union(a: number, b: number): boolean {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    return true;
  }
}

export function kruskalMST(
  n: number,
  edges: Array<[number, number, number]>
): { connected: boolean; totalCost: number; mstEdges: Array<[number, number, number]> } {
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  const uf = new UnionFind(n);
  const mstEdges: Array<[number, number, number]> = [];
  let totalCost = 0;

  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) {
      mstEdges.push([u, v, w]);
      totalCost += w;
      if (mstEdges.length === n - 1) break;
    }
  }
  const connected = mstEdges.length === n - 1;
  return { connected, totalCost: connected ? totalCost : -1, mstEdges };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KruskalMST {
    static class DSU {
        int[] parent, size;
        DSU(int n) {
            parent = new int[n];
            size = new int[n];
            for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        }
        int find(int x) {
            while (parent[x] != x) {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        }
        boolean union(int a, int b) {
            int ra = find(a), rb = find(b);
            if (ra == rb) return false;
            if (size[ra] < size[rb]) { int t = ra; ra = rb; rb = t; }
            parent[rb] = ra;
            size[ra] += size[rb];
            return true;
        }
    }

    public static int minCost(int n, int[][] edges) {
        int[][] copy = edges.clone();
        Arrays.sort(copy, Comparator.comparingInt(e -> e[2]));
        DSU dsu = new DSU(n);
        int total = 0, picked = 0;
        for (int[] e : copy) {
            if (dsu.union(e[0], e[1])) {
                total += e[2];
                if (++picked == n - 1) return total;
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
#include <vector>
#include <tuple>
#include <algorithm>
#include <numeric>

struct DSU {
    std::vector<int> parent, sz;
    explicit DSU(int n) : parent(n), sz(n, 1) {
        std::iota(parent.begin(), parent.end(), 0);
    }
    int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    bool unite(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (sz[ra] < sz[rb]) std::swap(ra, rb);
        parent[rb] = ra;
        sz[ra] += sz[rb];
        return true;
    }
};

int kruskalMST(int n, std::vector<std::tuple<int, int, int>> edges) {
    std::sort(edges.begin(), edges.end(),
              [](const auto& a, const auto& b) { return std::get<2>(a) < std::get<2>(b); });
    DSU dsu(n);
    int total = 0, picked = 0;
    for (auto [u, v, w] : edges) {
        if (dsu.unite(u, v)) {
            total += w;
            if (++picked == n - 1) return total;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "sort"

type dsu struct {
	parent, size []int
}

func newDSU(n int) *dsu {
	p := make([]int, n)
	s := make([]int, n)
	for i := 0; i < n; i++ {
		p[i], s[i] = i, 1
	}
	return &dsu{parent: p, size: s}
}

func (d *dsu) find(x int) int {
	for d.parent[x] != x {
		d.parent[x] = d.parent[d.parent[x]]
		x = d.parent[x]
	}
	return x
}

func (d *dsu) union(a, b int) bool {
	ra, rb := d.find(a), d.find(b)
	if ra == rb {
		return false
	}
	if d.size[ra] < d.size[rb] {
		ra, rb = rb, ra
	}
	d.parent[rb] = ra
	d.size[ra] += d.size[rb]
	return true
}

func KruskalMST(n int, edges [][3]int) (int, bool) {
	sorted := append([][3]int(nil), edges...)
	sort.Slice(sorted, func(i, j int) bool { return sorted[i][2] < sorted[j][2] })
	uf := newDSU(n)
	total, picked := 0, 0
	for _, e := range sorted {
		if uf.union(e[0], e[1]) {
			total += e[2]
			picked++
			if picked == n-1 {
				return total, true
			}
		}
	}
	return -1, false
}
```

</details>


### 2、升级支持最大间距 K 聚类与既有线路增量规划

在实际网络扩容中，旧园区往往已经存在几条既有光缆（零新增费用），只需要补拉剩下的新线路；而在聚类分析中，只要把停止条件从「凑满 `n - 1` 条边」改成「连通分量降到 `k` 个」，同一套 Kruskal 骨架立刻变身单链聚类引擎，而且下一条原本要选的跨群边权值恰好就是最大类间间距！

#### 💻 最大间距 K 聚类与既有线路增量规划

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict

def kruskal_cluster(
    n: int,
    edges: list[tuple[int, int, int]],
    k: int,
    pre_linked: list[tuple[int, int]] | None = None,
) -> tuple[list[list[int]], int, int]:
    parent = list(range(n))
    components = n

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def unite(a: int, b: int) -> bool:
        nonlocal components
        ra, rb = find(a), find(b)
        if ra == rb:
            return False
        parent[rb] = ra
        components -= 1
        return True

    for u, v in (pre_linked or []):
        unite(u, v)

    added_cost = 0
    max_spacing = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        if find(u) == find(v):
            continue
        if components > k:
            unite(u, v)
            added_cost += w
        else:
            max_spacing = w
            break

    groups: dict[int, list[int]] = defaultdict(list)
    for i in range(n):
        groups[find(i)].append(i)
    return list(groups.values()), added_cost, max_spacing


if __name__ == "__main__":
    es = [(0, 1, 1), (1, 2, 2), (0, 2, 3), (3, 4, 1), (4, 5, 2), (2, 3, 10), (1, 4, 12)]
    clusters, _, spacing = kruskal_cluster(6, es, 2)
    assert len(clusters) == 2 and spacing == 10
    _, inc_cost, _ = kruskal_cluster(6, es, 1, [(0, 1)])
    assert inc_cost == 15
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function kruskalCluster(n, edges, k, preLinked = []) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let components = n;
  const unite = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra === rb) return false;
    parent[rb] = ra;
    components--;
    return true;
  };

  // 先合入既有免费线路
  for (const [u, v] of preLinked) unite(u, v);

  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  let addedCost = 0;
  let maxSpacing = 0;

  for (const [u, v, w] of sorted) {
    if (find(u) === find(v)) continue;
    if (components > k) {
      unite(u, v);
      addedCost += w;
    } else {
      // 已经缩减到 k 个簇后，第一条跨簇边权值就是最大类间间距
      maxSpacing = w;
      break;
    }
  }

  const groups = new Map();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(i);
  }
  return {
    clusters: [...groups.values()],
    addedCost,
    maxSpacing,
  };
}

// 6 个样本点天然聚成两簇 {0,1,2} 和 {3,4,5}，簇间最短桥距为 10
const sampleEdges = [
  [0, 1, 1], [1, 2, 2], [0, 2, 3],
  [3, 4, 1], [4, 5, 2],
  [2, 3, 10], [1, 4, 12],
];
const k2 = kruskalCluster(6, sampleEdges, 2);
if (k2.clusters.length !== 2 || k2.maxSpacing !== 10) {
  throw new Error("Expected 2 clusters with spacing 10");
}

// 场景 2：如果 0-1 已铺过旧光缆，全连通 k=1 时只需补拉剩余边
const incremental = kruskalCluster(6, sampleEdges, 1, [[0, 1]]);
if (incremental.clusters.length !== 1 || incremental.addedCost !== 15) {
  throw new Error("Expected incremental cost 15, got " + incremental.addedCost);
}

console.log("K=2 聚类结果:", JSON.stringify(k2.clusters), "| 最大类间间距:", k2.maxSpacing);
console.log("含旧光缆(0-1)增量全连通新增造价:", incremental.addedCost);
console.log("✅ kruskal-clustering self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface ClusterResult {
  clusters: number[][];
  addedCost: number;
  maxSpacing: number;
}

export function kruskalCluster(
  n: number,
  edges: Array<[number, number, number]>,
  k: number,
  preLinked: Array<[number, number]> = []
): ClusterResult {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let components = n;
  const unite = (a: number, b: number): boolean => {
    const ra = find(a), rb = find(b);
    if (ra === rb) return false;
    parent[rb] = ra;
    components--;
    return true;
  };

  for (const [u, v] of preLinked) unite(u, v);

  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  let addedCost = 0;
  let maxSpacing = 0;

  for (const [u, v, w] of sorted) {
    if (find(u) === find(v)) continue;
    if (components > k) {
      unite(u, v);
      addedCost += w;
    } else {
      maxSpacing = w;
      break;
    }
  }

  const groups = new Map<number, number[]>();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r)!.push(i);
  }
  return { clusters: [...groups.values()], addedCost, maxSpacing };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KruskalClustering {
    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public static int maxSpacingKClusters(int n, int[][] edges, int k) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int[][] sorted = edges.clone();
        Arrays.sort(sorted, Comparator.comparingInt(e -> e[2]));

        int components = n;
        for (int[] e : sorted) {
            int ra = find(parent, e[0]), rb = find(parent, e[1]);
            if (ra == rb) continue;
            if (components > k) {
                parent[rb] = ra;
                components--;
            } else {
                return e[2];
            }
        }
        return 0;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <tuple>
#include <algorithm>
#include <numeric>

int maxSpacingKClusters(int n, std::vector<std::tuple<int, int, int>> edges, int k) {
    std::vector<int> parent(n);
    std::iota(parent.begin(), parent.end(), 0);
    auto find = [&](int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };

    std::sort(edges.begin(), edges.end(),
              [](const auto& a, const auto& b) { return std::get<2>(a) < std::get<2>(b); });
    int components = n;
    for (auto [u, v, w] : edges) {
        int ra = find(u), rb = find(v);
        if (ra == rb) continue;
        if (components > k) {
            parent[rb] = ra;
            components--;
        } else {
            return w;
        }
    }
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "sort"

func MaxSpacingKClusters(n int, edges [][3]int, k int) int {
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

	sorted := append([][3]int(nil), edges...)
	sort.Slice(sorted, func(i, j int) bool { return sorted[i][2] < sorted[j][2] })

	components := n
	for _, e := range sorted {
		ra, rb := find(e[0]), find(e[1])
		if ra == rb {
			continue
		}
		if components > k {
			parent[rb] = ra
			components--
		} else {
			return e[2]
		}
	}
	return 0
}
```

</details>


## 常见变形题与下一步学习路线

掌握 Kruskal 的核心骨架后，四类高频变体几乎是改一行比较符号或加几行状态就能秒杀的。

第一种是**最大生成树**，只需把边排序从升序改为降序，就能在社交网络最大带宽骨干或最大收益连通问题里一把梭出答案。第二种是**最小瓶颈生成树（MBST）**，要求连通全图的同时让「用到的最贵那条边尽可能便宜」；好消息是数学证明**任何一棵最小生成树自动就是最小瓶颈生成树**，直接跑 Kruskal，挑出的末尾那条边权值就是全局最小瓶颈！

第三种是**次小生成树与关键边判定**（如 LeetCode 1489），通过判断「删掉某条边后 MST 权值是否上升」定位必须保留的关键边，以及「强行先选某条边后 MST 权值是否不变」定位伪关键边。第四种是面向分布式超大规模图的 **Borůvka 算法**，每轮让所有连通块并行挑各自最便宜的出边同时合并，只需 $O(\log V)$ 轮就能收工，特别适合 MapReduce / GPU 并行计算。

接下来顺着这条路线继续打通最小生成树与连通性专题。

1. 马上对比学习另一位主角 [Prim 最小生成树](https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲自对比稠密图与稀疏图的效率逆转。
2. 复习底层功臣 [并查集（DSU）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的路径压缩与按秩合并细节，顺手看看 [边列表](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。
3. 实战攻克下方关联的经典真题 **LeetCode 1584（连接所有点的最小费用）** 和 **LeetCode 1135（最低成本联通所有城市）**，巩固手写并查集加排序的肌肉记忆。

## 配套 LeetCode 真题

- [#1584 连接所有点的最小费用](https://leetcode.cn/problems/min-cost-to-connect-all-points/) (Medium)
- [#1135 最低成本联通所有城市](https://leetcode.cn/problems/connecting-cities-with-minimum-cost/) (Medium)
- [#1168 水资源分配优化](https://leetcode.cn/problems/optimize-water-distribution-in-a-village/) (Hard)
- [#1489 找到最小生成树里的关键边和伪关键边](https://leetcode.cn/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) (Hard)

## 常见问题 (FAQ)

**Q: 同样都是求最小生成树，Kruskal 和 Prim 在什么情况下该选哪一个？**

看图的稠密程度和输入格式。如果图比较稀疏（边数 E 接近 V 级别）或者题目直接给的就是边列表，选 Kruskal 代码最简短且 O(E log E) 极快；如果是几百上千个点的完全图或稠密邻接矩阵（E 接近 V²），用 O(V²) 数组版 Prim 省掉建边和排序开销，时间和内存都明显占优。

**Q: 为什么说 Kruskal 的时间复杂度写成 O(E log E) 和 O(E log V) 其实是一回事？**

在简单无向图里，任意两点最多连一条边，所以总边数 E 不会超过 V(V - 1) / 2，也就是 E <= V²。两边取对数得到 log E <= 2 log V，在渐进复杂度里常数 2 省略不计，因此 O(E log E) 与 O(E log V) 完全等价。

**Q: Kruskal 遇到「自环边」或「两点之间有多条平行重边」需要提前专门去重吗？**

不需要额外写去重逻辑！对于自环 (u, u)，find(u) == find(u) 会天然把它拒之门外；对于平行重边，排序后最便宜的那条先被处理并把 u 和 v 合并，后面更贵的重边进来时 find(u) == find(v) 同样会被自动跳过。

**Q: 如何用 Kruskal 求「最大生成树」或者「最小生成森林」？**

求最大生成树只需要把排序规则从升序改成降序（大权重排前面），其余并查集判环逻辑一字不动。求最小生成森林同样不用改核心逻辑，扫完所有边后直接返回已选出的边集，它自动在每个互不相连的连通块里都生成了各自的最小生成树。

**Q: 图里存在两条权值相同的边时，最小生成树是不是一定不唯一？**

不一定！举个最简单的例子，一棵本身只有 3 个顶点、2 条权值都为 5 的边的链状图，虽然有等权边，但一共就这两条边，最小生成树依然全局唯一。反过来倒是真命题：如果图里所有边权互不相同，那么最小生成树一定全局唯一。

**Q: LeetCode 1168「村落供水（既可自己打井、也可铺管连通）」怎么转化成标准 Kruskal 最小生成树？**

秘诀是引入一个编号为 0 的「超级虚拟水源节点」。在村子 i 自己打一口花费 w 的井，等价于在虚拟节点 0 和村子 i 之间连一条权值为 w 的边！把所有打井边和原有水管边合并成一张边列表，对 n + 1 个节点直接跑一遍标准 Kruskal，一气呵成算出最优解。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

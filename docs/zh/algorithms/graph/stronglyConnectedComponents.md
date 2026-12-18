# 强连通分量（Kosaraju） (Strongly Connected Components)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

强连通分量（Strongly Connected Components，简称 SCC）是有向图中「内部任意两个顶点都能双向互相到达」的极大子图集合，而 Kosaraju 算法仅凭两趟干净利落的深度优先搜索，就能在严格线性时间 $O(V + E)$ 内把整张有向图彻底拆解成互不相交的强连通分量。

它最迷人的地方在于两步神来之笔。第一趟 DFS 在原图上按节点退出递归的完成时间压栈，把源头分量的代表顶到栈顶；接着把所有有向边全部反向构造转置图，让源头分量瞬间变身「只进不出的孤岛」，第二趟 DFS 按栈顶弹出顺序挨个清扫，绝不会顺着跨分量边漏进别的片区。

微服务循环依赖审计、编译器递归函数调用群分析、社交网络互粉核心圈挖掘以及 2-SAT 布尔约束求解，背后都依赖强连通分量与「缩点成 DAG」大法。

初学者第一时间记住的核心直觉就是「有向图里的每个强连通分量，打包捏成一个超级节点之后，整张错综复杂的含环图就会彻底蜕变成一张干净无环的 DAG」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

![强连通分量（Kosaraju） Whiteboard Diagram](../../../../assets/whiteboard/stronglyConnectedComponents-zh.jpg)

## 老城区单行道里的「互达片区」

鱼皮开车逛一座满是单行道的老城区，把每个路口画成顶点、每条单行道画成单向箭头，这就构成了一张典型的 [有向图](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

在无向图里，只要道路通着就能开过去也能开回来，求连通块只要跑一趟 BFS 或 DFS 就完事。可在单行道构成的有向图里，从路口 `A` 开车能到达路口 `B`，压根不代表你能从 `B` 顺着单行道绕回 `A`！

如果老城区里有一片街区，里面的任意两个路口 `u` 和 `v` 都满足「从 `u` 能开到 `v`，而且从 `v` 也能开回 `u`」，并且再把片区外任何别的路口硬拉进来都会破坏这条双向互达规矩，那么这片极大街区就是一个**强连通分量（Strongly Connected Component，简称 SCC）**。

注意，哪怕一个孤零零的路口没法和任何别人双向兜圈，它自己单独一个点也算一个大小为 `1` 的强连通分量。

## 为什么一趟普通 DFS 会串台，Kosaraju 偏要跑两趟加反图

听到这里，有同学可能会试着问，直接随便挑个起点跑 DFS 行不行？

![Kosaraju 两趟绝招：第一趟原图完成栈把源头推到栈顶，全边翻转后第二趟在反图里防泄漏剥离](../../../../assets/whiteboard/stronglyConnectedComponents-kosaraju-2pass-zh.jpg)

咱们举个最简单的反例一秒识破！假设片区 `A = {0, 1, 2}` 内部围成一个圈 `0 → 1 → 2 → 0`，片区 `B = {3, 4}` 内部围成一个圈 `3 → 4 → 3`，并且中间有一条单向过江大桥 `2 → 3`，从 `A` 指向 `B` 但没有回程桥。

如果你从 `B` 里的 `3` 号路口启动 DFS，确实能刚好只扫完 `{3, 4}`。可你要是运气不好，从 `A` 里的 `0` 号路口启动 DFS，程序沿着 `2 → 3` 这座单向桥直接冲进了片区 `B`，一口气把 `{0, 1, 2, 3, 4}` 五个点全扫成了一团，根本分不清哪几个属于 `A`、哪几个属于 `B`！

**Kosaraju 算法**用一套拍案叫绝的两趟 DFS + 转置反图设计，从根源上杜绝了「过桥串台」。

1. **第一趟 DFS（在原图 $G$ 上记录退出完成栈 `order`）**会像 DFS 拓扑排序那样遍历所有未访问节点，每当一个节点的全部出边都探索完毕、即将退出递归时，就把它压进完成栈 `order`。这里藏着一条神奇的数学定理，只要缩点后存在单向桥 `A → B`，片区 `A` 里最晚退出递归的那个顶点，其完成时间必然严格大于片区 `B` 里的所有顶点。所以压栈结束后，稳稳坐在栈顶的顶点，铁定落在原图最上游的「源头片区 `A`」里面！
2. **翻转全部有向边得到转置图 $G^T$** 会把图里每一条边 `u → v` 全部掉头改成 `v → u`。仔细想一想，原本在片区内部双向互达的环路，全部掉头之后依然双向互达，所以**所有强连通分量的成员名单丝毫不变**！唯一翻转的是片区之间的跨区单向桥，原本从 `A` 指向 `B` 的桥 `2 → 3`，掉头变成了 `3 → 2`！
3. **第二趟 DFS（在反图 $G^T$ 上按完成栈逆序清扫）**会从完成栈 `order` 栈顶挨个弹出未访问顶点，在反图 $G^T$ 上发起 DFS。由于栈顶顶点属于原图的源头片区 `A`，在反图里原本逃往 `B` 的出桥已经掉头成了入桥，**`A` 瞬间变成了一座「有进无出」的死胡同孤岛**！第二趟 DFS 扫完 `A` 的全部成员就彻底撞墙停下，绝不可能漏进 `B`。紧接着清扫过的 `A` 全被标为已访问，再弹栈遇到下一个未访问点（正是 `B` 的成员），在反图里想逆桥退回 `A` 时发现 `A` 早就访问过直接拦住，于是 `B` 也被干干净净完整剥离出来！

**最酷的副产品在于，Kosaraju 第二趟剥离强连通分量的先后顺序，天然就是缩点有向无环图（Condensation DAG）的一条合法拓扑排序！**

## 手算六节点有向图的 Kosaraju 两趟清扫与缩点

我们拿一张 `6` 节点有向图现场演练一遍。有向边包括圈一 `0 → 1, 1 → 2, 2 → 0`，跨区桥 `2 → 3`，圈二 `3 → 4, 4 → 3`，跨区桥 `4 → 5`（节点 `5` 为无出边汇点）。

![缩点 DAG 统计零入度源头与零出度汇点，max(zeroIn, zeroOut) 算出全局强连通最少补边数](../../../../assets/whiteboard/stronglyConnectedComponents-condensation-dag-zh.jpg)

| 阶段 | 执行图与入口 | 访问与压栈 / 剥离动作 | 阶段关键状态 |
| --- | --- | --- | --- |
| 第一趟 DFS | 原图 $G$，从 `0` 出发 | 沿 `0→1→2→3→4→5` 探到底，依次退出压栈 | 完成栈 `order = [5, 4, 3, 2, 1, 0]`（栈顶是 `0`） |
| 构造反图 $G^T$ | 所有边反向 | 内部环保持连通，跨区桥反转为 `3→2` 与 `5→4` | 源头 `{0,1,2}` 在反图里彻底失去出桥 |
| 第二趟第 1 轮 | 反图 $G^T$，弹栈顶 `0` | 沿反边 `0→2→1` 扫完 `{0, 1, 2}`，撞不到外界 | 剥出 **SCC 0** = `{0, 1, 2}` |
| 第二趟第 2 轮 | 反图 $G^T$，跳过 `1,2` 弹 `3` | 沿反边 `3→4` 扫完 `{3, 4}`（`3→2` 被已访问拦住） | 剥出 **SCC 1** = `{3, 4}` |
| 第二趟第 3 轮 | 反图 $G^T$，跳过 `4` 弹 `5` | `5→4` 被已访问拦住，单独剥出 `{5}` | 剥出 **SCC 2** = `{5}` |

把三个强连通分量各自捏成一个超级节点 `C0 = {0,1,2}`、`C1 = {3,4}`、`C2 = {5}`，再把跨越不同分量的原图有向边保留下来，整张原本缠绕着两个死循环的有向图，瞬间坍缩成了一条笔直清爽的**缩点有向无环图（Condensation DAG）**：`C0 → C1 → C2`！

这张缩点图之所以绝不能再包含任何环，原因不言自明，要是 `C0` 和 `C1` 之间存在环路，那它们俩里面的所有节点早就能双向互达，本来就会被合并成同一个更大的强连通分量了。

把求强连通分量的两大主流算法与拓扑排序放在一起对照，心里马上就有谱。

| 算法方案 | DFS 趟数 | 是否建反图 | 时间复杂度 | 空间复杂度 | 输出分量顺序与工程特点 |
| --- | --- | --- | --- | --- | --- |
| Kosaraju 算法 | `2` 趟 DFS | 需要构建 $G^T$ | $O(V + E)$ | $O(V + E)$ | 逻辑极其直白好懂，天然按**正拓扑序**输出各个 SCC |
| [Tarjan 算法](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | `1` 趟 DFS | 不需要反图 | $O(V + E)$ | $O(V)$ | 维护 `dfn / low` 与手写栈，省内存常数更小，按**逆拓扑序**输出 SCC |
| [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | `1` 趟 BFS/DFS | 不需要 | $O(V + E)$ | $O(V)$ | 仅适用于无环 DAG，无法直接处理带环有向图 |

## 真实工程里强连通分量都在干什么

强连通分量乍听像竞赛专属概念，其实它在大厂架构治理、编译器和约束求解引擎里天天在发挥威力。

第一个高频工程落地是**微服务与大型 Monorepo 代码库的循环依赖审计**。当公司里有几百个微服务或者 TypeScript / Java 模块时，仅仅知道「系统里有环」远远不够，架构师需要一次性揪出到底哪几个服务互相缠死成一个必须同时发布、无法独立回滚的耦合团伙。CI 门禁脚本把调用图丢进 Kosaraju 算法，所有节点数 `>= 2` 的强连通分量直接高亮报警，帮团队精准定位重构边界。

第二个底层核心场景是**编译器优化与静态程序分析**。现代编译器（如 LLVM、JVM JIT）在分析函数调用图（Call Graph）与控制流图（CFG）时，用强连通分量识别「相互递归函数群」与「程序强循环区域」，以便决定哪些函数能安全内联、哪些变量可以做循环不变量外提，或者做垃圾回收里的引用环辅助分析。

第三个互联网数据场景是**社交网络互粉社区与搜索引擎网页结构分析**。早年对万维网超链接图做强连通分量剖析时，科学家发现了著名的「领结模型（Bow-Tie Structure）」，互联网中心存在一个庞大的互相可达核心 SCC，外围挂着只进不出的 IN 区和只出不进的 OUT 区；在反作弊领域，风控引擎也会抓链接图里的异常密集 SCC 识别刷量互赞水军团伙。

第四个极富含金量的高阶应用是 **2-SAT 布尔可满足性求解与系统死锁验证**。假设系统配置里有一堆二选一约束（「功能 A 和功能 B 不能同时开启」「开启 C 就必须开启 D」），把每个命题拆成「真」和「假」两个节点连成蕴含图，跑一遍 Kosaraju 就能在 $O(V + E)$ 线性时间里判定是否存在合法方案：只要某个变量 `x` 和 `!x` 落进同一个 SCC 就一定无解；否则顺着 Kosaraju 自带的正拓扑序，给拓扑编号更靠后的那一边赋真值，一套满足全部约束的完美配置立刻出炉！

## Kosaraju、Tarjan 和无向图连通分量怎么分清

先别把**有向图的强连通分量**和**无向图的连通分量**画等号。无向图里连通关系天然对称，一趟普通 BFS、DFS 或 [并查集](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 就能划分完；而有向图里的「可达」不对称，必须依靠 Kosaraju 或 [Tarjan 割点、桥与强连通](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 才能精准划分。

至于面试和竞赛里 Kosaraju 和 Tarjan 到底写哪一个？如果你更看重代码一次写对不出错、且后续还要紧接着做 2-SAT 或正序 DAG DP，Kosaraju 的两趟普通 DFS 几乎不可能写错索引边界，清晰度拉满；如果题目内存卡得很紧（不想多存一份转置邻接表），或者还要顺手同时求割点和桥，那就优先请出单趟扫描的 Tarjan 算法。

## 动手实现 Kosaraju 两趟基础版与缩点 DAG 加边版

下面我们分两步敲出两段可直接运行的六语言代码工坊。第一段写干净透彻的 Kosaraju 两趟 DFS 分量划分器；第二段升级成工程实战版，不仅构造出**去重后的缩点 DAG**，还顺手解出一道经典网络加固题：**「最少补修几条单向道路，就能让整座有向城市变成全局强连通？」**

### 1、Kosaraju 两趟 DFS 求全部强连通分量

实现里我们在六门语言都用清晰直观的双趟 DFS 完成，并同时返回所有分量列表 `components` 以及每个顶点归属的分量编号 `compId[v]`，方便你下游 O(1) 查询任意两个点是否双向互达。

#### 💻 Kosaraju 两趟 DFS 求解全部强连通分量

<details open>
<summary><b>Python</b></summary>

```python
def kosaraju_scc(n: int, edges: list[tuple[int, int]]) -> tuple[list[list[int]], list[int]]:
    adj: list[list[int]] = [[] for _ in range(n)]
    rev: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        rev[v].append(u)

    visited = [False] * n
    order: list[int] = []

    def dfs1(u: int) -> None:
        visited[u] = True
        for v in adj[u]:
            if not visited[v]:
                dfs1(v)
        order.append(u)

    for i in range(n):
        if not visited[i]:
            dfs1(i)

    visited = [False] * n
    comp_id = [-1] * n
    components: list[list[int]] = []

    def dfs2(u: int, cid: int, group: list[int]) -> None:
        visited[u] = True
        comp_id[u] = cid
        group.append(u)
        for v in rev[u]:
            if not visited[v]:
                dfs2(v, cid, group)

    for u in reversed(order):
        if not visited[u]:
            group: list[int] = []
            dfs2(u, len(components), group)
            group.sort()
            components.append(group)

    return components, comp_id


if __name__ == "__main__":
    es = [(0, 1), (1, 2), (2, 0), (2, 3), (3, 4), (4, 3), (4, 5)]
    comps, cid = kosaraju_scc(6, es)
    assert comps == [[0, 1, 2], [3, 4], [5]] and cid[0] < cid[3] < cid[5]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function kosarajuSCC(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const revAdj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    revAdj[v].push(u); // 同步构造转置反图 G^T
  }

  // 第一趟 DFS：在原图 G 上按退出完成顺序压栈
  const visited = new Array(n).fill(false);
  const order = [];
  function dfs1(u) {
    visited[u] = true;
    for (const v of adj[u]) {
      if (!visited[v]) dfs1(v);
    }
    order.push(u); // 后序压栈，保证源头分量代表靠近栈顶
  }
  for (let i = 0; i < n; i++) {
    if (!visited[i]) dfs1(i);
  }

  // 第二趟 DFS：在反图 G^T 上按完成栈逆序无泄漏剥离 SCC
  visited.fill(false);
  const compId = new Array(n).fill(-1);
  const components = [];

  function dfs2(u, id, group) {
    visited[u] = true;
    compId[u] = id;
    group.push(u);
    for (const v of revAdj[u]) {
      if (!visited[v]) dfs2(v, id, group);
    }
  }

  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    if (!visited[u]) {
      const group = [];
      dfs2(u, components.length, group);
      components.push(group.sort((a, b) => a - b));
    }
  }

  return { components, compId };
}

// 6 节点有向图：圈 {0,1,2} -> 圈 {3,4} -> 单点 {5}
const edges = [
  [0, 1], [1, 2], [2, 0],
  [2, 3],
  [3, 4], [4, 3],
  [4, 5],
];
const { components, compId } = kosarajuSCC(6, edges);

if (components.length !== 3) throw new Error("Expected 3 SCCs");
if (compId[0] !== compId[1] || compId[1] !== compId[2]) throw new Error("0,1,2 must share SCC");
if (compId[3] !== compId[4] || compId[2] === compId[3]) throw new Error("3,4 must form separate SCC");
if (!(compId[0] < compId[3] && compId[3] < compId[5])) {
  throw new Error("Kosaraju should emit SCCs in topological order");
}

console.log("按拓扑序剥离的强连通分量:", JSON.stringify(components));
console.log("各顶点所属分量编号 compId:", JSON.stringify(compId));
console.log("✅ scc-kosaraju self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface SCCResult {
  components: number[][];
  compId: number[];
}

export function kosarajuSCC(
  n: number,
  edges: Array<[number, number]>
): SCCResult {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const revAdj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    revAdj[v].push(u);
  }

  const visited = new Array<boolean>(n).fill(false);
  const order: number[] = [];
  const dfs1 = (u: number): void => {
    visited[u] = true;
    for (const v of adj[u]) {
      if (!visited[v]) dfs1(v);
    }
    order.push(u);
  };
  for (let i = 0; i < n; i++) {
    if (!visited[i]) dfs1(i);
  }

  visited.fill(false);
  const compId = new Array<number>(n).fill(-1);
  const components: number[][] = [];
  const dfs2 = (u: number, id: number, group: number[]): void => {
    visited[u] = true;
    compId[u] = id;
    group.push(u);
    for (const v of revAdj[u]) {
      if (!visited[v]) dfs2(v, id, group);
    }
  };

  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    if (!visited[u]) {
      const group: number[] = [];
      dfs2(u, components.length, group);
      components.push(group.sort((a, b) => a - b));
    }
  }
  return { components, compId };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KosarajuSCC {
    public static List<List<Integer>> findSCCs(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        List<List<Integer>> rev = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            adj.add(new ArrayList<>());
            rev.add(new ArrayList<>());
        }
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            rev.get(e[1]).add(e[0]);
        }

        boolean[] visited = new boolean[n];
        List<Integer> order = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            if (!visited[i]) dfs1(i, adj, visited, order);
        }

        Arrays.fill(visited, false);
        List<List<Integer>> components = new ArrayList<>();
        for (int i = order.size() - 1; i >= 0; i--) {
            int u = order.get(i);
            if (!visited[u]) {
                List<Integer> group = new ArrayList<>();
                dfs2(u, rev, visited, group);
                Collections.sort(group);
                components.add(group);
            }
        }
        return components;
    }

    private static void dfs1(int u, List<List<Integer>> adj, boolean[] vis, List<Integer> order) {
        vis[u] = true;
        for (int v : adj.get(u)) if (!vis[v]) dfs1(v, adj, vis, order);
        order.add(u);
    }

    private static void dfs2(int u, List<List<Integer>> rev, boolean[] vis, List<Integer> group) {
        vis[u] = true;
        group.add(u);
        for (int v : rev.get(u)) if (!vis[v]) dfs2(v, rev, vis, group);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
#include <functional>

std::vector<std::vector<int>> kosarajuSCC(
    int n, const std::vector<std::pair<int, int>>& edges
) {
    std::vector<std::vector<int>> adj(n), rev(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        rev[v].push_back(u);
    }

    std::vector<bool> visited(n, false);
    std::vector<int> order;
    order.reserve(n);
    std::function<void(int)> dfs1 = [&](int u) {
        visited[u] = true;
        for (int v : adj[u]) if (!visited[v]) dfs1(v);
        order.push_back(u);
    };
    for (int i = 0; i < n; ++i) if (!visited[i]) dfs1(i);

    std::fill(visited.begin(), visited.end(), false);
    std::vector<std::vector<int>> comps;
    std::function<void(int, std::vector<int>&)> dfs2 = [&](int u, std::vector<int>& g) {
        visited[u] = true;
        g.push_back(u);
        for (int v : rev[u]) if (!visited[v]) dfs2(v, g);
    };

    for (int i = n - 1; i >= 0; --i) {
        int u = order[i];
        if (!visited[u]) {
            std::vector<int> g;
            dfs2(u, g);
            std::sort(g.begin(), g.end());
            comps.push_back(std::move(g));
        }
    }
    return comps;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "sort"

func KosarajuSCC(n int, edges [][2]int) ([][]int, []int) {
	adj := make([][]int, n)
	rev := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		rev[e[1]] = append(rev[e[1]], e[0])
	}

	visited := make([]bool, n)
	order := make([]int, 0, n)
	var dfs1 func(int)
	dfs1 = func(u int) {
		visited[u] = true
		for _, v := range adj[u] {
			if !visited[v] {
				dfs1(v)
			}
		}
		order = append(order, u)
	}
	for i := 0; i < n; i++ {
		if !visited[i] {
			dfs1(i)
		}
	}

	for i := range visited {
		visited[i] = false
	}
	compID := make([]int, n)
	var comps [][]int
	var dfs2 func(int, int, *[]int)
	dfs2 = func(u, cid int, group *[]int) {
		visited[u] = true
		compID[u] = cid
		*group = append(*group, u)
		for _, v := range rev[u] {
			if !visited[v] {
				dfs2(v, cid, group)
			}
		}
	}

	for i := len(order) - 1; i >= 0; i-- {
		u := order[i]
		if !visited[u] {
			var g []int
			dfs2(u, len(comps), &g)
			sort.Ints(g)
			comps = append(comps, g)
		}
	}
	return comps, compID
}
```

</details>


### 2、升级构造缩点 DAG 并计算全局强连通最少补边数

缩点变成无环图之后，计算「最少补几条有向边能让全图强连通」有一条极其优雅的图论定理。如果原图本身就只有 `1` 个强连通分量，答案自然是 `0`。如果有 `2` 个或以上分量，统计缩点 DAG 里**入度为 `0` 的源头分量个数 `zeroIn`**，以及**出度为 `0` 的汇点分量个数 `zeroOut`**，最少需要补修的新单向边数量严格等于 `Math.max(zeroIn, zeroOut)`！

道理非常直观，每个没路进来的源头至少得补一条入边，每个没路出去的汇点至少得补一条出边，把汇点首尾相连回源头就能用 `max(zeroIn, zeroOut)` 条边把整张缩点 DAG 串成一个大闭环。

#### 💻 缩点建 DAG 与计算全局强连通最少补边数

<details open>
<summary><b>Python</b></summary>

```python
def build_condensation_dag(
    n: int, edges: list[tuple[int, int]]
) -> tuple[int, list[list[int]], int]:
    adj: list[list[int]] = [[] for _ in range(n)]
    rev: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        rev[v].append(u)

    visited = [False] * n
    order: list[int] = []

    def dfs1(u: int) -> None:
        visited[u] = True
        for v in adj[u]:
            if not visited[v]:
                dfs1(v)
        order.append(u)

    for i in range(n):
        if not visited[i]:
            dfs1(i)

    visited = [False] * n
    comp_id = [-1] * n
    scc_count = 0

    def dfs2(u: int, cid: int) -> None:
        visited[u] = True
        comp_id[u] = cid
        for v in rev[u]:
            if not visited[v]:
                dfs2(v, cid)

    for u in reversed(order):
        if not visited[u]:
            dfs2(u, scc_count)
            scc_count += 1

    dag_adj: list[list[int]] = [[] for _ in range(scc_count)]
    indeg = [0] * scc_count
    outdeg = [0] * scc_count
    seen: set[tuple[int, int]] = set()
    for u, v in edges:
        cu, cv = comp_id[u], comp_id[v]
        if cu != cv and (cu, cv) not in seen:
            seen.add((cu, cv))
            dag_adj[cu].append(cv)
            outdeg[cu] += 1
            indeg[cv] += 1

    if scc_count <= 1:
        return scc_count, dag_adj, 0
    zero_in = sum(1 for d in indeg if d == 0)
    zero_out = sum(1 for d in outdeg if d == 0)
    return scc_count, dag_adj, max(zero_in, zero_out)


if __name__ == "__main__":
    cnt, _, need = build_condensation_dag(
        6, [(0, 1), (1, 2), (2, 0), (2, 3), (3, 4), (4, 3), (1, 5)]
    )
    assert cnt == 3 and need == 2
    cnt2, _, need2 = build_condensation_dag(3, [(0, 1), (1, 2), (2, 0)])
    assert cnt2 == 1 and need2 == 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function buildCondensationDAG(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const rev = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    rev[v].push(u);
  }

  const visited = new Array(n).fill(false);
  const order = [];
  const dfs1 = (u) => {
    visited[u] = true;
    for (const v of adj[u]) if (!visited[v]) dfs1(v);
    order.push(u);
  };
  for (let i = 0; i < n; i++) if (!visited[i]) dfs1(i);

  visited.fill(false);
  const compId = new Array(n).fill(-1);
  let sccCount = 0;
  const dfs2 = (u, id) => {
    visited[u] = true;
    compId[u] = id;
    for (const v of rev[u]) if (!visited[v]) dfs2(v, id);
  };
  for (let i = order.length - 1; i >= 0; i--) {
    if (!visited[order[i]]) dfs2(order[i], sccCount++);
  }

  // 构造去重后的缩点 DAG，并统计每个超点的入度与出度
  const dagAdj = Array.from({ length: sccCount }, () => []);
  const indeg = new Array(sccCount).fill(0);
  const outdeg = new Array(sccCount).fill(0);
  const seenEdge = new Set();

  for (const [u, v] of edges) {
    const cu = compId[u];
    const cv = compId[v];
    if (cu !== cv) {
      const key = `${cu}->${cv}`;
      if (!seenEdge.has(key)) {
        seenEdge.add(key);
        dagAdj[cu].push(cv);
        outdeg[cu]++;
        indeg[cv]++;
      }
    }
  }

  // 最少补边数使全图强连通：特判 sccCount <= 1 时返回 0
  let minEdgesToConnect = 0;
  if (sccCount > 1) {
    let zeroIn = 0;
    let zeroOut = 0;
    for (let c = 0; c < sccCount; c++) {
      if (indeg[c] === 0) zeroIn++;
      if (outdeg[c] === 0) zeroOut++;
    }
    minEdgesToConnect = Math.max(zeroIn, zeroOut);
  }

  return { sccCount, compId, dagAdj, minEdgesToConnect };
}

// 案例 1：C0={0,1,2} 分别指向 C1={3,4} 和 C2={5}（1 源 2 汇 -> 最少补 2 条边）
const res1 = buildCondensationDAG(6, [
  [0, 1], [1, 2], [2, 0],
  [2, 3], [3, 4], [4, 3],
  [1, 5],
]);
if (res1.sccCount !== 3 || res1.minEdgesToConnect !== 2) {
  throw new Error("Expected 3 SCCs and 2 edges needed");
}

// 案例 2：本身已全局强连通，最少补边数必须为 0
const res2 = buildCondensationDAG(3, [[0, 1], [1, 2], [2, 0]]);
if (res2.sccCount !== 1 || res2.minEdgesToConnect !== 0) {
  throw new Error("Already strongly connected graph needs 0 edges");
}

console.log("缩点超点数:", res1.sccCount, "| 缩点 DAG 邻接表:", JSON.stringify(res1.dagAdj));
console.log("全图强连通最少补边数:", res1.minEdgesToConnect, "| 已强连通特判:", res2.minEdgesToConnect);
console.log("✅ scc-condensation self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface CondensationResult {
  sccCount: number;
  compId: number[];
  dagAdj: number[][];
  minEdgesToConnect: number;
}

export function buildCondensationDAG(
  n: number,
  edges: Array<[number, number]>
): CondensationResult {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const rev: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    rev[v].push(u);
  }

  const visited = new Array<boolean>(n).fill(false);
  const order: number[] = [];
  const dfs1 = (u: number) => {
    visited[u] = true;
    for (const v of adj[u]) if (!visited[v]) dfs1(v);
    order.push(u);
  };
  for (let i = 0; i < n; i++) if (!visited[i]) dfs1(i);

  visited.fill(false);
  const compId = new Array<number>(n).fill(-1);
  let sccCount = 0;
  const dfs2 = (u: number, id: number) => {
    visited[u] = true;
    compId[u] = id;
    for (const v of rev[u]) if (!visited[v]) dfs2(v, id);
  };
  for (let i = order.length - 1; i >= 0; i--) {
    if (!visited[order[i]]) dfs2(order[i], sccCount++);
  }

  const dagAdj: number[][] = Array.from({ length: sccCount }, () => []);
  const indeg = new Array<number>(sccCount).fill(0);
  const outdeg = new Array<number>(sccCount).fill(0);
  const seen = new Set<string>();

  for (const [u, v] of edges) {
    const cu = compId[u], cv = compId[v];
    if (cu !== cv) {
      const key = `${cu}->${cv}`;
      if (!seen.has(key)) {
        seen.add(key);
        dagAdj[cu].push(cv);
        outdeg[cu]++;
        indeg[cv]++;
      }
    }
  }

  let minEdgesToConnect = 0;
  if (sccCount > 1) {
    let zeroIn = 0, zeroOut = 0;
    for (let c = 0; c < sccCount; c++) {
      if (indeg[c] === 0) zeroIn++;
      if (outdeg[c] === 0) zeroOut++;
    }
    minEdgesToConnect = Math.max(zeroIn, zeroOut);
  }
  return { sccCount, compId, dagAdj, minEdgesToConnect };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class CondensationDAG {
    public static int minEdgesToStronglyConnect(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        List<List<Integer>> rev = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            adj.add(new ArrayList<>());
            rev.add(new ArrayList<>());
        }
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            rev.get(e[1]).add(e[0]);
        }

        boolean[] visited = new boolean[n];
        List<Integer> order = new ArrayList<>(n);
        for (int i = 0; i < n; i++) if (!visited[i]) dfs1(i, adj, visited, order);

        Arrays.fill(visited, false);
        int[] compId = new int[n];
        int sccCount = 0;
        for (int i = order.size() - 1; i >= 0; i--) {
            int u = order.get(i);
            if (!visited[u]) dfs2(u, sccCount++, rev, visited, compId);
        }
        if (sccCount <= 1) return 0;

        int[] indeg = new int[sccCount], outdeg = new int[sccCount];
        Set<Long> seen = new HashSet<>();
        for (int[] e : edges) {
            int cu = compId[e[0]], cv = compId[e[1]];
            if (cu != cv && seen.add(((long) cu << 32) | (cv & 0xffffffffL))) {
                outdeg[cu]++;
                indeg[cv]++;
            }
        }
        int zeroIn = 0, zeroOut = 0;
        for (int c = 0; c < sccCount; c++) {
            if (indeg[c] == 0) zeroIn++;
            if (outdeg[c] == 0) zeroOut++;
        }
        return Math.max(zeroIn, zeroOut);
    }

    private static void dfs1(int u, List<List<Integer>> adj, boolean[] vis, List<Integer> order) {
        vis[u] = true;
        for (int v : adj.get(u)) if (!vis[v]) dfs1(v, adj, vis, order);
        order.add(u);
    }

    private static void dfs2(int u, int cid, List<List<Integer>> rev, boolean[] vis, int[] compId) {
        vis[u] = true;
        compId[u] = cid;
        for (int v : rev.get(u)) if (!vis[v]) dfs2(v, cid, rev, vis, compId);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <set>
#include <algorithm>
#include <functional>

int minEdgesToStronglyConnect(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n), rev(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        rev[v].push_back(u);
    }

    std::vector<bool> visited(n, false);
    std::vector<int> order;
    order.reserve(n);
    std::function<void(int)> dfs1 = [&](int u) {
        visited[u] = true;
        for (int v : adj[u]) if (!visited[v]) dfs1(v);
        order.push_back(u);
    };
    for (int i = 0; i < n; ++i) if (!visited[i]) dfs1(i);

    std::fill(visited.begin(), visited.end(), false);
    std::vector<int> compId(n, -1);
    int sccCount = 0;
    std::function<void(int, int)> dfs2 = [&](int u, int cid) {
        visited[u] = true;
        compId[u] = cid;
        for (int v : rev[u]) if (!visited[v]) dfs2(v, cid);
    };
    for (int i = n - 1; i >= 0; --i) {
        if (!visited[order[i]]) dfs2(order[i], sccCount++);
    }
    if (sccCount <= 1) return 0;

    std::vector<int> indeg(sccCount, 0), outdeg(sccCount, 0);
    std::set<std::pair<int, int>> seen;
    for (auto [u, v] : edges) {
        int cu = compId[u], cv = compId[v];
        if (cu != cv && seen.insert({cu, cv}).second) {
            outdeg[cu]++;
            indeg[cv]++;
        }
    }
    int zeroIn = 0, zeroOut = 0;
    for (int c = 0; c < sccCount; ++c) {
        if (indeg[c] == 0) zeroIn++;
        if (outdeg[c] == 0) zeroOut++;
    }
    return std::max(zeroIn, zeroOut);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func MinEdgesToStronglyConnect(n int, edges [][2]int) int {
	adj := make([][]int, n)
	rev := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		rev[e[1]] = append(rev[e[1]], e[0])
	}

	visited := make([]bool, n)
	order := make([]int, 0, n)
	var dfs1 func(int)
	dfs1 = func(u int) {
		visited[u] = true
		for _, v := range adj[u] {
			if !visited[v] {
				dfs1(v)
			}
		}
		order = append(order, u)
	}
	for i := 0; i < n; i++ {
		if !visited[i] {
			dfs1(i)
		}
	}

	for i := range visited {
		visited[i] = false
	}
	compID := make([]int, n)
	sccCount := 0
	var dfs2 func(int, int)
	dfs2 = func(u, cid int) {
		visited[u] = true
		compID[u] = cid
		for _, v := range rev[u] {
			if !visited[v] {
				dfs2(v, cid)
			}
		}
	}
	for i := len(order) - 1; i >= 0; i-- {
		if !visited[order[i]] {
			dfs2(order[i], sccCount)
			sccCount++
		}
	}
	if sccCount <= 1 {
		return 0
	}

	indeg := make([]int, sccCount)
	outdeg := make([]int, sccCount)
	seen := make(map[[2]int]struct{})
	for _, e := range edges {
		cu, cv := compID[e[0]], compID[e[1]]
		if cu != cv {
			key := [2]int{cu, cv}
			if _, ok := seen[key]; !ok {
				seen[key] = struct{}{}
				outdeg[cu]++
				indeg[cv]++
			}
		}
	}
	zeroIn, zeroOut := 0, 0
	for c := 0; c < sccCount; c++ {
		if indeg[c] == 0 {
			zeroIn++
		}
		if outdeg[c] == 0 {
			zeroOut++
		}
	}
	if zeroIn > zeroOut {
		return zeroIn
	}
	return zeroOut
}
```

</details>


## 常见变形题与下一步学习路线

掌握「Kosaraju 求 SCC + 缩点转 DAG」这套组合拳之后，几乎所有带环有向图难题都能迎刃而解。

第一种高频变形是**带环有向图最大点权路径**。原本带环图不能直接跑 DP，因为沿着环兜圈会无限循环；但如果题目允许重复经过节点（每个点权值只领一次），先跑 Kosaraju 缩点，把同一个 SCC 内所有节点的权值直接相加当成超级节点的权值，再在缩点 DAG 上顺着拓扑序跑一次线性 DP 就轻松过关！

第二种变形是**图论明星节点（所有其他顶点都能到达的汇点分量）**。缩点成 DAG 后，如果恰好只有一个出度为 `0` 的汇点 SCC，那么这个分量里的每一个顶点都能被全图所有节点到达；如果存在两个或以上出度为 `0` 的分量，则全图不存在被所有人可达的明星节点。

第三种就是前面提过的 **2-SAT 布尔约束求解**，Kosaraju 天然输出的正拓扑序让你可以直接用 `compId[trueNode] > compId[falseNode]` 一行算出合法真值解。

推荐你沿着这条路线把高阶图论彻底收官。

1. 马上联动学习单趟扫描的兄弟算法 [Tarjan 割点、桥与强连通](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会 `dfn` 与 `low` 时间戳如何在一次遍历里同时拿下桥、割点和 SCC。
2. 回看 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [有向无环图（DAG）](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把「带环图缩点 → DAG 拓扑序 → 线性 DP」这条黄金管道焊死在脑海里。
3. 实战练手下方关联的 **LeetCode 802（找到最终的安全状态）**、**LeetCode 2360（图中的最长环）** 以及 **LeetCode 1192（查找集群内的关键连接）**，把有向图连通性彻底吃透。

## 配套 LeetCode 真题

- [#802 找到最终的安全状态](https://leetcode.cn/problems/find-eventual-safe-states/) (Medium)
- [#2360 图中的最长环](https://leetcode.cn/problems/longest-cycle-in-a-graph/) (Hard)
- [#2127 参加会议的最多员工数](https://leetcode.cn/problems/maximum-employees-to-be-invited-to-a-meeting/) (Hard)
- [#1192 查找集群内的关键连接](https://leetcode.cn/problems/critical-connections-in-a-network/) (Hard)

## 常见问题 (FAQ)

**Q: Kosaraju 算法和 Tarjan 算法都是 O(V + E) 求强连通分量，实际面试和竞赛该背哪一个？**

建议先彻底吃透 Kosaraju，再进阶学 Tarjan。Kosaraju 只有两趟最朴素的 DFS 加一次边反转，不需要记容易写混的 dfn、low 和 inStack 边界条件，且天然按正拓扑序产出分量，极适合面试白板和 2-SAT；而在空间极敏感、图不能轻易构造反图、或需要同步找桥和割点时，再切换回单趟扫描的 Tarjan 算法。

**Q: 在强连通分量定义里，一个没有任何入边或出边的孤立节点算强连通分量吗？**

算！每个节点到自己都存在一条长度为 0 的平凡路径，所以一个孤立点自身构成一个大小为 1 的强连通分量。在微服务循环依赖检查里，通常会专门过滤出大小 >= 2（或带有自环）的分量来识别真正存在循环依赖的模块组。

**Q: 如果图里的顶点数高达 10 万条链式深度，递归写 Kosaraju 会不会爆栈？怎么解决？**

在 Python（默认递归限制 1000）或 Java / Node.js 默认栈深下，遇到几万节点的长链确实可能触发 RecursionError 或 StackOverflowError。工程生产环境里可以把两趟 DFS 改写成显式手写栈的迭代版（用状态标记「首次进入」和「子节点遍历完退出」），时间依然是 O(V + E) 且彻底免疫爆栈。

**Q: 怎么用强连通分量在线性时间内解决 2-SAT 问题？**

把每个布尔变量 x 拆成两个节点「x 为真」和「x 为假」，再把每条逻辑子句 (a OR b) 翻译成两条等价的蕴含边 (!a → b) 和 (!b → a)。对整张蕴含图跑 Kosaraju 后，只要发现任意变量 x 和 !x 被划进了同一个 SCC，说明真和假互相推出矛盾，无解；否则一定有解，只需比较两者所在分量的拓扑编号，把拓扑序更靠后（在 Kosaraju 里 compId 更大）的一侧设为真即可。

**Q: 强连通分量（SCC）和弱连通分量（WCC）有什么区别？**

强连通分量严格遵守有向边箭头方向，要求内部任意两点双向都能顺箭头互达；而弱连通分量则是把有向图里的所有箭头暂时擦掉、退化成无向图之后算出的普通连通块。显然，每一个弱连通块内部可能进一步拆分成多个强连通分量。

**Q: 为什么说 Kosaraju 第二趟剥出的 SCC 顺序，正好就是缩点 DAG 的正拓扑序？**

因为如果缩点 DAG 里存在一条跨区边 C_a → C_b，第一趟 DFS 的完成时间定理保证 C_a 的最大完成时间严格大于 C_b 的最大完成时间。所以第二趟按完成时间从大到小弹栈时，程序必然先遇到并完整剥离上游分量 C_a，之后才会遇到并剥离下游分量 C_b，这就恰好满足所有边上游排在下游前面的正拓扑序定义。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

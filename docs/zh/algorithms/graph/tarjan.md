# Tarjan 割点、桥与强连通 (Tarjan's Algorithm)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Tarjan 算法是一套由计算机科学家 Robert Tarjan 提出的线性时间图论算法家族，只靠一趟 O(V + E) 的深度优先搜索就能揪出无向图里的关键连接（桥）和单点故障节点（割点），也能把有向图里互相可达的节点打包成一个个强连通分量（SCC）。

它最突出的优势是无需像 Kosaraju 那样建反图跑两遍遍历，也不用暴力逐边删除重算连通性；核心难点在于必须分清无向图判桥（low[v] > dfn[u]）、判割点（low[v] >= dfn[u] 与根节点特判）以及有向图强连通维护栈状态（onStack）之间的细微差别。

跨机房骨干光缆巡检、微服务循环调用诊断、编译器依赖缩点和 2-SAT 布尔约束求解，背后都活跃着这套框架。刚接触 Tarjan 的同学，最先要牢记的直觉就是「dfn 记下我第几个到场，low 记下我的整棵子树不走回头路最远能攀回哪个老祖宗」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

![Tarjan 割点、桥与强连通 Whiteboard Diagram](../../../../assets/whiteboard/tarjan-zh.jpg)

## 挖断哪条光缆会让机房断网

鱼皮团队租了几台分布在不同可用区的服务器，机房之间拉了不少双向光纤。平时流量在环路里跑得好好的，哪怕某一条线被施工队意外挖断，数据包也能立刻绕道别的路径送过去。

偏偏拓扑图里藏着几条「独木桥」一样的线路，一旦挖断，整个机房集群就会直接裂成两半，互不相通。在无向图里，这种删掉之后会让连通分量数量变多的边叫做**桥（Bridge，也叫关键连接）**；而删掉之后会让剩余节点断成好几块的路由器，就叫做**割点（Articulation Point）**。

如果用最笨的办法找桥，你可以把图里的每条边轮流删掉，再跑一遍 [深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 看看图还连不连通。整张图有 $E$ 条边，每跑一遍要花 $O(V + E)$，总耗时直接飙到 $O(E(V + E))$，遇上几万条光缆的骨干网早就跑不动了。

Robert Tarjan 想出了一个只跑**一趟 DFS** 就能全盘摸清底细的妙招，时间复杂度直接压回线性的 $O(V + E)$。

## 两个时间戳讲透 dfn 和 low

Tarjan 算法的全部秘密都浓缩在给每个顶点挂上的两张小纸条里，一张叫 **发现时间戳 `dfn[u]`**，另一张叫 **最低追溯值 `low[u]`**。

你可以把 DFS 遍历想象成鱼皮带着探险队进迷宫探路，手里掐着一块秒表。每当探险队第一次踩到一个新路口 `u`，就在地上粉笔写下当前秒表读数，这就是 `dfn[u]`。因为越早被踩到的路口数字越小，所以老祖宗的 `dfn` 一定比子孙小。

光记下自己几时进门还不够，我们更想知道「从 `u` 以及 `u` 往深处探索出的整棵子树出发，如果不原路退回父节点，能不能顺着某条秘密小路（返祖边）溜回更早出现的老祖宗那里？」。这条逃生路线能攀到的最小时间戳，就是 `low[u]`。

刚开始走进 `u` 时，谁也不知道后面有没有暗道，只能先初始化 `low[u] = dfn[u]`。接着遍历 `u` 的每个邻居 `v`，会碰到两种情况。

第一种情况是 `v` 还没被访问过，说明 `(u, v)` 是一条正常的**树边**。探险队先派 `v` 往深处把它的整片领地摸完，等 `v` 回来汇报完 `low[v]` 后，由于 `u` 也能顺着 `v` 走那条逃生通道，于是顺手刷新 `low[u] = min(low[u], low[v])`。

第二种情况是 `v` 早就访问过了，而且 `v` 并非刚刚走过来的父节点，说明 `(u, v)` 是一条直接连向老祖宗的**返祖边（Back Edge）**。这时候立刻用老祖宗的入场时间更新自己，写成 `low[u] = min(low[u], dfn[v])`。

**只要一颗子树手里握着通往祖先的暗道，它就不怕前面那条主干道被挖断；反之，谁连暗道都摸不到，前面那条连接线就是全网最脆弱的命脉。**

## 桥和割点只差一个等号

看明白 `dfn` 和 `low` 的含义后，判断桥和割点的公式会像白开水一样清澈，它们之间偏偏就差一个非常微妙的等号。

![判桥要求 low(v) > dfn(u)（无法绕回 u），判非根割点只需 low(v) >= dfn(u)（删掉 u 即断）](../../../../assets/whiteboard/tarjan-bridge-vs-cut-zh.jpg)

先看**桥（关键连接）**。假设 `v` 是 `u` 在 DFS 树里的孩子，如果子树 `v` 汇报回来发现 `low[v] > dfn[u]`，这意味着什么？意思是 `v` 带着全部子孙折腾了一圈，连绕回 `u` 自己都做不到，更别提绕到 `u` 上面的祖先了。整片 `v` 子树与外部世界的唯一纽带就是 `(u, v)` 这根线，所以 `(u, v)` 铁定是一座桥。

再看**割点（关键节点）**。假如 `u` 不是当前这棵 DFS 树的起点根，只要有哪怕一个孩子 `v` 满足 `low[v] >= dfn[u]`，那 `u` 就铁定是割点！你细品这个等号，哪怕 `v` 的子树勉强有一条暗道绕回到了 `u` 身上（`low[v] == dfn[u]`），可一旦把 `u` 本身炸掉，那条暗道的终点也跟着没了，子树 `v` 照样会被彻底孤立在外。

唯独 **DFS 树的起点根节点** 不能直接套 `low[v] >= dfn[root]`，因为根节点的 `dfn` 全场最小（等于 `1`），任何孩子都天然满足 `low[v] >= 1`！对于根节点，判断标准非常直观，看它在 **DFS 生成树里有几个独立孩子**。如果根节点顺着第一条边出去就能把全图逛完（DFS 孩子数只有 `1`），那删掉根节点剩下的点依然连成一片；只有当根节点在 DFS 树里分出了至少 `2` 棵互不相通的子树（`children >= 2`）时，根节点才是真正的割点。

还有一处面试官极爱追问的细节，碰到返祖边时为什么一定要写 `low[u] = min(low[u], dfn[v])`，不能偷懒写成 `low[v]`？在找桥时两种写法碰巧都能出对结果，可一旦换成找割点就会翻车。假如两个环通过同一个割点 `x` 粘在一起，下层环顺着返祖边碰到 `x` 时如果去偷拿 `low[x]`，就会误以为自己能直接跨过 `x` 连到上层环的祖先，从而把原本货真价实的割点 `x` 给漏掉了。

## 一步步手算双三角拓扑找桥和割点

光说公式容易飘，我们拿一张 6 节点无向图现场手算一遍。这张图由两个三角形 `0-1-2` 和 `3-4-5` 组成，中间仅靠一条边 `1-3` 连在一起。肉眼就能看出，桥只有 `(1, 3)` 一条，割点是 `1` 和 `3`，而节点 `0` 虽然连着两条边，却不是割点。

我们从节点 `0` 出发启动 DFS，邻居按编号从小到大访问，盯紧每一步时间戳与追溯值的变化。

| 步骤 | 当前动作与经过边 | `dfn` 赋值 | `low` 更新过程 | 触发判定结论 |
| --- | --- | --- | --- | --- |
| 第 1 步 | 起点进入 `0` → 探访 `1` → 探访 `2` | `0:1, 1:2, 2:3` | 初始 `low = [1, 2, 3]` | 三节点顺树边一路向下 |
| 第 2 步 | `2` 撞见已访问祖先 `0`（返祖边） | 不变 | `low[2] = min(3, dfn[0]=1) = 1` | 退回 `1` 时刷新 `low[1] = 1` |
| 第 3 步 | `1` 探访 `3` → `4` → `5` | `3:4, 4:5, 5:6` | 初始 `low` 依次为 `4, 5, 6` | 穿过通道进入右侧三角 |
| 第 4 步 | `5` 撞见已访问祖先 `3`（返祖边） | 不变 | `low[5] = min(6, dfn[3]=4) = 4` | 退回 `4` 得 `low[4] = 4` |
| 第 5 步 | `4` 回溯到 `3` | 不变 | `low[3] = min(4, 4) = 4` | `low[4] >= dfn[3]` 成立，记 `3` 为割点；`low[4] > dfn[3]` 不成立，`(3, 4)` 非桥 |
| 第 6 步 | `3` 回溯到 `1` | 不变 | `low[1] = min(1, 4) = 1` | `low[3]=4 > dfn[1]=2` 成立，锁死桥 `(1, 3)` 与割点 `1` |
| 第 7 步 | `1` 回溯到根 `0` | 不变 | `low[0] = min(1, 1) = 1` | `2` 早被访问过，根 `0` 仅 `1` 个 DFS 孩子，非割点 |

你看，整张图每个点和每条边从头到尾都只扫了一次，精准把桥 `(1, 3)` 和割点 `1`、`3` 揪了出来，顺手把「度数为 2 的根节点 `0` 并不算割点」的常见误区也验证得明明白白。

## 把 Tarjan 延伸到有向图强连通分量

刚才处理的是双向通行的无向图，如果把场景换成单向箭头的 [有向图](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，比如模块调用关系 `A → B → C → A`，彼此都能互相抵达的极大节点集合就叫做**强连通分量（SCC）**。

![有向图 Tarjan SCC 依靠 onStack 区分有效返祖边与已出栈分量的无效横叉边](../../../../assets/whiteboard/tarjan-scc-stack-zh.jpg)

Tarjan 只需要在刚才的骨架里多添两样小装备，一个**显式栈 `stack`** 和一个**在栈标记 `onStack`**，就能一趟扫出全部强连通分量。

每访问到一个新节点 `u`，就把它压进 `stack` 并把 `onStack[u]` 设成 `true`。扫描出边 `u → v` 时，如果 `v` 还没访问过，就递归下去再拿 `low[v]` 刷新 `low[u]`；如果 `v` 已经访问过了，**千万不能直接拿来更新 `low[u]`**，必须先检查 `onStack[v]` 是不是 `true`！

为什么有向图多出这一道关卡？因为有向图里除了返祖边，还会出现指向「隔壁已经结算完毕的独立小圈子」的**横叉边（Cross Edge）**。隔壁圈子虽然 `dfn` 比你小，但它已经出栈了，根本没有任何回头路能再绕回你这里。只有 `onStack[v] === true` 时，`v` 才稳稳在当前祖先链或同圈子里，才配用来压低 `low[u]`。

等 `u` 把所有出边探索完毕准备离开时，检查一下 `low[u] === dfn[u]` 是否成立。如果相等，说明 `u` 就是当前这个强连通分量里进场最早的「带头大哥」，立刻把栈顶元素一个个弹出，直到把 `u` 自己也弹出来，刚刚弹出来的这一批节点就是一整组新鲜出炉的强连通分量，别忘了出栈时顺手把它们的 `onStack` 改回 `false`。

## 不同连通算法的耗时与空间对比

把找桥、找割点和求强连通分量的主流方案摆在一张表里，工程选型立马清清楚楚。

| 算法方案 | 核心求解目标 | 时间复杂度 | 辅助空间 | 突出特点 |
| --- | --- | --- | --- | --- |
| 暴力删边或删点重跑 DFS | 无向图桥与割点 | $O(E(V + E))$ | $O(V)$ | 思路直观但大图必超时 |
| Tarjan 无向图一趟 DFS | 桥与割点 | $O(V + E)$ | $O(V)$ | 单趟扫描，需注意重边与根特判 |
| Tarjan 有向图（带 `onStack`） | 强连通分量（SCC） | $O(V + E)$ | $O(V)$ | 无需反图，输出天然呈逆拓扑序 |
| Kosaraju 两趟 DFS | 强连通分量（SCC） | $O(V + E)$ | $O(V + E)$ | 需建反向图，但无需维护 `low` |

## 真实工程里 Tarjan 都在干什么

别觉得割点、桥和强连通分量只是竞赛冷门知识，大型后端系统和基础设施里随处都在拿它兜底高可用。

在云厂商和运营商的**跨机房骨干网可靠性审计**里，网络工程师会把路由器和双向光缆建成 [无向图](https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，定时跑一遍 Tarjan 找桥和割点。凡是被标成桥的链路或割点核心交换机，都会立刻进入高危告警清单，优先补铺冗余备线，防止一台设备掉电引发区域级断网。

在大型企业后端架构里，**微服务与代码模块循环依赖检测**是 Tarjan SCC 的拿手好戏。像编程导航或中大型 Spring / Go 项目越做越庞大，服务 A 调 B、B 调 C、C 又偷偷回调 A，很容易引发雪崩死锁。静态架构巡检工具用 Tarjan 把所有大小超过 1 的强连通分量全揪出来，把每个环压成一个超级节点做「缩点」，剩下的骨架自然变成一张清爽的 [有向无环图（DAG）](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，用来排定灰度发布和容器启动顺序。

到了编译器和前端构建工具底层，GCC、LLVM 以及 Webpack / Vite 的**依赖图打包与控制流分析**都在高频使用 Tarjan。把互相引用的循环依赖文件打包放进同一个 Chunk 单元，或者把程序控制流里的循环体识别出来做寄存器分配和死代码消除，都绕不开强连通分量分解。

在风控反欺诈和系统配置校验里，安全团队会利用有向图强连通分量揪出资金互相倒腾的洗钱闭环团伙；而像软件包版本冲突求解、排班布尔约束（2-SAT 问题），底层也是构造蕴含图跑一遍 Tarjan SCC，只要同一个变量的「真」和「假」没落在同一个强连通分量里，就能按 Tarjan 天然产出的逆拓扑序瞬间构造出合法配置方案。

## Tarjan 和 Kosaraju、并查集怎么分清

学到图论深水区，大家常把 Tarjan 和另外两样工具摆在一起拿不准怎么选。

第一组对比是 **Tarjan SCC 与 [Kosaraju 强连通分量](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。两者时间复杂度同为 $O(V + E)$，Kosaraju 的好处是代码分两段、不用动脑子记 `low` 和 `onStack`，坏处是要额外存一份反向图并遍历两遍；Tarjan 只要原图邻接表、一次 DFS 搞定，缓存局部性更好，还能直接把每个分量按逆拓扑序吐出来，省掉后面再跑一次拓扑排序的功夫。

第二组对比是 **Tarjan 与 [并查集（DSU）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。很多同学会问，并查集查连通块不是接近 $O(1)$ 吗，干嘛还要写 Tarjan？答案在于问题维度完全不同。并查集擅长回答「当前两点连不连通」和动态加边合并，却根本没法高效回答「删掉某条边或某个点之后，整张图会不会分裂」；想看并查集和图搜索的边界划分，可以顺手复盘一下 [并查集 vs DFS 深度对比](https://algo.codefather.cn/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现无向图找桥割点与有向图 SCC 缩点

下面我们分两段递进写出工程里最实用的 Tarjan 代码。第一段搞定无向图的桥（对应 LeetCode 1192 关键连接）与割点，第二段升级成有向图强连通分量与缩点成 DAG。

### 1、一趟 DFS 同时找出无向图全部桥与割点

写无向图 Tarjan 时有两个实操小习惯能帮你少踩很多坑。第一是把父节点关系升级成「来路边的编号 `parentEdgeId`」，这样就算图里存在两条平行的重边（例如两台机房之间拉了两根备份光纤），也不会因为只跳过父顶点而误把平行边判成桥。第二是外层用 `for` 循环扫遍所有 `0..n-1`，确保不连通的多个孤岛都能完整覆盖。

下面代码支持六种语言自由切换，在 JavaScript 标签页点击「运行代码」就能看到我们在前面手算的双三角拓扑和重边测试用例的完整自测结果。

#### 💻 Tarjan 一趟 DFS 找无向图桥与割点（防重边版）

<details open>
<summary><b>Python</b></summary>

```python
def find_bridges_and_cut_vertices(
    n: int, edges: list[tuple[int, int]]
) -> tuple[list[tuple[int, int]], list[int]]:
    adj: list[list[tuple[int, int]]] = [[] for _ in range(n)]
    for edge_id, (u, v) in enumerate(edges):
        adj[u].append((v, edge_id))
        adj[v].append((u, edge_id))

    dfn = [0] * n
    low = [0] * n
    is_cut = [False] * n
    bridges: list[tuple[int, int]] = []
    timer = 0

    def dfs(u: int, parent_edge_id: int) -> None:
        nonlocal timer
        timer += 1
        dfn[u] = low[u] = timer
        dfs_children = 0

        for v, edge_id in adj[u]:
            if edge_id == parent_edge_id:
                continue
            if dfn[v] == 0:
                dfs_children += 1
                dfs(v, edge_id)
                low[u] = min(low[u], low[v])
                if low[v] > dfn[u]:
                    bridges.append((u, v))
                if parent_edge_id != -1 and low[v] >= dfn[u]:
                    is_cut[u] = True
            else:
                low[u] = min(low[u], dfn[v])

        if parent_edge_id == -1 and dfs_children >= 2:
            is_cut[u] = True

    for i in range(n):
        if dfn[i] == 0:
            dfs(i, -1)

    cut_vertices = [i for i, flag in enumerate(is_cut) if flag]
    return bridges, cut_vertices


if __name__ == "__main__":
    b1, c1 = find_bridges_and_cut_vertices(
        6, [(0, 1), (1, 2), (2, 0), (1, 3), (3, 4), (4, 5), (5, 3)]
    )
    b2, c2 = find_bridges_and_cut_vertices(3, [(0, 1), (0, 1), (1, 2)])
    assert b1 == [(1, 3)] and c1 == [1, 3]
    assert b2 == [(1, 2)] and c2 == [1]
    print("✅ Tarjan bridges & cut vertices passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findBridgesAndCutVertices(n, edges) {
  // 邻接表同时保存邻居节点与无向边编号，天然兼容平行重边
  const adj = Array.from({ length: n }, () => []);
  for (let id = 0; id < edges.length; id++) {
    const [u, v] = edges[id];
    adj[u].push([v, id]);
    adj[v].push([u, id]);
  }

  const dfn = new Array(n).fill(0);
  const low = new Array(n).fill(0);
  const isCut = new Array(n).fill(false);
  const bridges = [];
  let timer = 0;

  function dfs(u, parentEdgeId) {
    dfn[u] = low[u] = ++timer;
    let dfsChildren = 0;

    for (const [v, edgeId] of adj[u]) {
      if (edgeId === parentEdgeId) continue;

      if (dfn[v] === 0) {
        dfsChildren++;
        dfs(v, edgeId);
        low[u] = Math.min(low[u], low[v]);

        // 1. 判桥：严格大于，说明 v 子树无法绕回 u 或更早祖先
        if (low[v] > dfn[u]) {
          bridges.push([u, v]);
        }
        // 2. 非根割点：大于等于，删掉 u 就会切走 v 子树
        if (parentEdgeId !== -1 && low[v] >= dfn[u]) {
          isCut[u] = true;
        }
      } else {
        // 返祖边必须用 dfn[v] 更新，防止借道漏判割点
        low[u] = Math.min(low[u], dfn[v]);
      }
    }

    // 3. 根节点特判：DFS 生成树至少有 2 个独立孩子才是割点
    if (parentEdgeId === -1 && dfsChildren >= 2) {
      isCut[u] = true;
    }
  }

  for (let i = 0; i < n; i++) {
    if (dfn[i] === 0) dfs(i, -1);
  }

  const cutVertices = [];
  for (let i = 0; i < n; i++) {
    if (isCut[i]) cutVertices.push(i);
  }
  return { bridges, cutVertices };
}

// 案例 1：双三角拓扑 (0-1-2) -- (3-4-5)
const r1 = findBridgesAndCutVertices(6, [
  [0, 1], [1, 2], [2, 0],
  [1, 3],
  [3, 4], [4, 5], [5, 3],
]);
// 案例 2：平行重边备份 (0 与 1 之间拉两条线，不再是桥)
const r2 = findBridgesAndCutVertices(3, [[0, 1], [0, 1], [1, 2]]);

console.log("双三角桥:", JSON.stringify(r1.bridges), "割点:", JSON.stringify(r1.cutVertices));
console.log("含重边桥:", JSON.stringify(r2.bridges), "割点:", JSON.stringify(r2.cutVertices));

const ok =
  JSON.stringify(r1.bridges) === "[[1,3]]" &&
  JSON.stringify(r1.cutVertices) === "[1,3]" &&
  JSON.stringify(r2.bridges) === "[[1,2]]" &&
  JSON.stringify(r2.cutVertices) === "[1]";
console.log(ok ? "✅ Tarjan 无向图桥与割点自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface TarjanUndirectedResult {
  bridges: [number, number][];
  cutVertices: number[];
}

export function findBridgesAndCutVertices(
  n: number,
  edges: [number, number][]
): TarjanUndirectedResult {
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (let id = 0; id < edges.length; id++) {
    const [u, v] = edges[id];
    adj[u].push([v, id]);
    adj[v].push([u, id]);
  }

  const dfn = new Int32Array(n);
  const low = new Int32Array(n);
  const isCut = new Uint8Array(n);
  const bridges: [number, number][] = [];
  let timer = 0;

  function dfs(u: number, parentEdgeId: number): void {
    dfn[u] = low[u] = ++timer;
    let dfsChildren = 0;

    for (const [v, edgeId] of adj[u]) {
      if (edgeId === parentEdgeId) continue;
      if (dfn[v] === 0) {
        dfsChildren++;
        dfs(v, edgeId);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > dfn[u]) bridges.push([u, v]);
        if (parentEdgeId !== -1 && low[v] >= dfn[u]) isCut[u] = 1;
      } else {
        low[u] = Math.min(low[u], dfn[v]);
      }
    }

    if (parentEdgeId === -1 && dfsChildren >= 2) isCut[u] = 1;
  }

  for (let i = 0; i < n; i++) {
    if (dfn[i] === 0) dfs(i, -1);
  }

  const cutVertices: number[] = [];
  for (let i = 0; i < n; i++) {
    if (isCut[i]) cutVertices.push(i);
  }
  return { bridges, cutVertices };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TarjanUndirected {
    private int timer = 0;
    private int[] dfn, low;
    private boolean[] isCut;
    private List<int[]>[] adj;
    public List<int[]> bridges = new ArrayList<>();
    public List<Integer> cutVertices = new ArrayList<>();

    @SuppressWarnings("unchecked")
    public void solve(int n, int[][] edges) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        for (int id = 0; id < edges.length; id++) {
            int u = edges[id][0], v = edges[id][1];
            adj[u].add(new int[]{v, id});
            adj[v].add(new int[]{u, id});
        }
        dfn = new int[n];
        low = new int[n];
        isCut = new boolean[n];

        for (int i = 0; i < n; i++) {
            if (dfn[i] == 0) dfs(i, -1);
        }
        for (int i = 0; i < n; i++) {
            if (isCut[i]) cutVertices.add(i);
        }
    }

    private void dfs(int u, int parentEdgeId) {
        dfn[u] = low[u] = ++timer;
        int dfsChildren = 0;
        for (int[] e : adj[u]) {
            int v = e[0], edgeId = e[1];
            if (edgeId == parentEdgeId) continue;
            if (dfn[v] == 0) {
                dfsChildren++;
                dfs(v, edgeId);
                low[u] = Math.min(low[u], low[v]);
                if (low[v] > dfn[u]) bridges.add(new int[]{u, v});
                if (parentEdgeId != -1 && low[v] >= dfn[u]) isCut[u] = true;
            } else {
                low[u] = Math.min(low[u], dfn[v]);
            }
        }
        if (parentEdgeId == -1 && dfsChildren >= 2) isCut[u] = true;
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

struct TarjanUndirected {
    int timer = 0;
    std::vector<int> dfn, low, cutVertices;
    std::vector<bool> isCut;
    std::vector<std::pair<int, int>> bridges;
    std::vector<std::vector<std::pair<int, int>>> adj;

    void dfs(int u, int parentEdgeId) {
        dfn[u] = low[u] = ++timer;
        int dfsChildren = 0;
        for (auto [v, edgeId] : adj[u]) {
            if (edgeId == parentEdgeId) continue;
            if (dfn[v] == 0) {
                dfsChildren++;
                dfs(v, edgeId);
                low[u] = std::min(low[u], low[v]);
                if (low[v] > dfn[u]) bridges.push_back({u, v});
                if (parentEdgeId != -1 && low[v] >= dfn[u]) isCut[u] = true;
            } else {
                low[u] = std::min(low[u], dfn[v]);
            }
        }
        if (parentEdgeId == -1 && dfsChildren >= 2) isCut[u] = true;
    }

    void solve(int n, const std::vector<std::pair<int, int>>& edges) {
        adj.assign(n, {});
        dfn.assign(n, 0);
        low.assign(n, 0);
        isCut.assign(n, false);
        bridges.clear();
        cutVertices.clear();
        for (int id = 0; id < (int)edges.size(); id++) {
            auto [u, v] = edges[id];
            adj[u].push_back({v, id});
            adj[v].push_back({u, id});
        }
        for (int i = 0; i < n; i++) {
            if (dfn[i] == 0) dfs(i, -1);
        }
        for (int i = 0; i < n; i++) {
            if (isCut[i]) cutVertices.push_back(i);
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type edge struct{ to, id int }

func FindBridgesAndCutVertices(n int, edges [][2]int) ([][2]int, []int) {
	adj := make([][]edge, n)
	for id, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], edge{v, id})
		adj[v] = append(adj[v], edge{u, id})
	}

	dfn := make([]int, n)
	low := make([]int, n)
	isCut := make([]bool, n)
	var bridges [][2]int
	timer := 0

	var dfs func(u, parentEdgeId int)
	dfs = func(u, parentEdgeId int) {
		timer++
		dfn[u], low[u] = timer, timer
		dfsChildren := 0

		for _, e := range adj[u] {
			if e.id == parentEdgeId {
				continue
			}
			if dfn[e.to] == 0 {
				dfsChildren++
				dfs(e.to, e.id)
				if low[e.to] < low[u] {
					low[u] = low[e.to]
				}
				if low[e.to] > dfn[u] {
					bridges = append(bridges, [2]int{u, e.to})
				}
				if parentEdgeId != -1 && low[e.to] >= dfn[u] {
					isCut[u] = true
				}
			} else if dfn[e.to] < low[u] {
				low[u] = dfn[e.to]
			}
		}

		if parentEdgeId == -1 && dfsChildren >= 2 {
			isCut[u] = true
		}
	}

	for i := 0; i < n; i++ {
		if dfn[i] == 0 {
			dfs(i, -1)
		}
	}
	var cutVertices []int
	for i, ok := range isCut {
		if ok {
			cutVertices = append(cutVertices, i)
		}
	}
	return bridges, cutVertices
}
```

</details>


### 2、升级成有向图 Tarjan SCC 与缩点成 DAG

把无向图的 `parentEdgeId` 换成显式栈 `stack` 和 `onStack` 布尔数组，再在回溯收口加上 `low[u] === dfn[u]` 出栈逻辑，就摇身一变成了有向图强连通分量求解器。我们在代码里还顺手把每个分量编号 `comp[u]` 映射成了一张去环后的新 DAG，方便直接衔接后续的拓扑排序或动态规划。

#### 💻 有向图 Tarjan 强连通分量与缩点 DAG

<details open>
<summary><b>Python</b></summary>

```python
def tarjan_scc(
    n: int, directed_edges: list[tuple[int, int]]
) -> tuple[list[list[int]], list[int], list[list[int]]]:
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in directed_edges:
        adj[u].append(v)

    dfn = [0] * n
    low = [0] * n
    on_stack = [False] * n
    stack: list[int] = []
    comp_id = [-1] * n
    sccs: list[list[int]] = []
    timer = 0

    def dfs(u: int) -> None:
        nonlocal timer
        timer += 1
        dfn[u] = low[u] = timer
        stack.append(u)
        on_stack[u] = True

        for v in adj[u]:
            if dfn[v] == 0:
                dfs(v)
                low[u] = min(low[u], low[v])
            elif on_stack[v]:
                low[u] = min(low[u], dfn[v])

        if low[u] == dfn[u]:
            cid = len(sccs)
            group: list[int] = []
            while True:
                w = stack.pop()
                on_stack[w] = False
                comp_id[w] = cid
                group.append(w)
                if w == u:
                    break
            sccs.append(sorted(group))

    for i in range(n):
        if dfn[i] == 0:
            dfs(i)

    dag_adj: list[list[int]] = [[] for _ in range(len(sccs))]
    seen: set[tuple[int, int]] = set()
    for u, v in directed_edges:
        cu, cv = comp_id[u], comp_id[v]
        if cu != cv and (cu, cv) not in seen:
            seen.add((cu, cv))
            dag_adj[cu].append(cv)

    return sccs, comp_id, dag_adj


if __name__ == "__main__":
    sccs, cid, dag = tarjan_scc(
        6, [(0, 1), (1, 2), (2, 0), (1, 3), (3, 4), (4, 3), (4, 5), (2, 5)]
    )
    assert sorted(sccs) == [[0, 1, 2], [3, 4], [5]]
    assert len(dag[cid[0]]) == 2 and len(dag[cid[5]]) == 0
    print("✅ Tarjan SCC & DAG condensation passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function tarjanSCC(n, directedEdges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of directedEdges) adj[u].push(v);

  const dfn = new Array(n).fill(0);
  const low = new Array(n).fill(0);
  const onStack = new Array(n).fill(false);
  const stack = [];
  const compId = new Array(n).fill(-1);
  const sccs = [];
  let timer = 0;

  function dfs(u) {
    dfn[u] = low[u] = ++timer;
    stack.push(u);
    onStack[u] = true;

    for (const v of adj[u]) {
      if (dfn[v] === 0) {
        dfs(v);
        low[u] = Math.min(low[u], low[v]);
      } else if (onStack[v]) {
        // 只有仍在当前栈中的节点才能更新 low，屏蔽横叉边
        low[u] = Math.min(low[u], dfn[v]);
      }
    }

    // u 是当前强连通分量的根，弹出整组分量
    if (low[u] === dfn[u]) {
      const id = sccs.length;
      const group = [];
      while (true) {
        const w = stack.pop();
        onStack[w] = false;
        compId[w] = id;
        group.push(w);
        if (w === u) break;
      }
      group.sort((a, b) => a - b);
      sccs.push(group);
    }
  }

  for (let i = 0; i < n; i++) {
    if (dfn[i] === 0) dfs(i);
  }

  // 构建缩点后的去环 DAG（去重跨分量边）
  const dagAdj = Array.from({ length: sccs.length }, () => []);
  const seenEdge = new Set();
  for (const [u, v] of directedEdges) {
    const cu = compId[u];
    const cv = compId[v];
    if (cu !== cv) {
      const key = cu + "->" + cv;
      if (!seenEdge.has(key)) {
        seenEdge.add(key);
        dagAdj[cu].push(cv);
      }
    }
  }

  return { sccs, compId, dagAdj };
}

// 环 {0,1,2} -> 环 {3,4} -> 孤立出口 {5}，外加一条横叉边 2 -> 5
const res = tarjanSCC(6, [
  [0, 1], [1, 2], [2, 0],
  [1, 3], [3, 4], [4, 3],
  [4, 5], [2, 5],
]);

console.log("强连通分量（天然逆拓扑序）:", JSON.stringify(res.sccs));
console.log("缩点后的 DAG 邻接表:", JSON.stringify(res.dagAdj));

const sortedGroups = res.sccs.map((g) => g.join(",")).sort();
const ok =
  res.sccs.length === 3 &&
  JSON.stringify(sortedGroups) === JSON.stringify(["0,1,2", "3,4", "5"]) &&
  res.dagAdj[res.compId[0]].length === 2 &&
  res.dagAdj[res.compId[5]].length === 0;
console.log(ok ? "✅ Tarjan SCC 与缩点 DAG 自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface TarjanSccResult {
  sccs: number[][];
  compId: number[];
  dagAdj: number[][];
}

export function tarjanSCC(
  n: number,
  directedEdges: [number, number][]
): TarjanSccResult {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of directedEdges) adj[u].push(v);

  const dfn = new Int32Array(n);
  const low = new Int32Array(n);
  const onStack = new Uint8Array(n);
  const stack: number[] = [];
  const compId = new Array<number>(n).fill(-1);
  const sccs: number[][] = [];
  let timer = 0;

  function dfs(u: number): void {
    dfn[u] = low[u] = ++timer;
    stack.push(u);
    onStack[u] = 1;

    for (const v of adj[u]) {
      if (dfn[v] === 0) {
        dfs(v);
        low[u] = Math.min(low[u], low[v]);
      } else if (onStack[v]) {
        low[u] = Math.min(low[u], dfn[v]);
      }
    }

    if (low[u] === dfn[u]) {
      const id = sccs.length;
      const group: number[] = [];
      while (true) {
        const w = stack.pop()!;
        onStack[w] = 0;
        compId[w] = id;
        group.push(w);
        if (w === u) break;
      }
      sccs.push(group);
    }
  }

  for (let i = 0; i < n; i++) {
    if (dfn[i] === 0) dfs(i);
  }

  const dagAdj: number[][] = Array.from({ length: sccs.length }, () => []);
  const seen = new Set<string>();
  for (const [u, v] of directedEdges) {
    const cu = compId[u];
    const cv = compId[v];
    if (cu !== cv) {
      const key = cu + ":" + cv;
      if (!seen.has(key)) {
        seen.add(key);
        dagAdj[cu].push(cv);
      }
    }
  }
  return { sccs, compId, dagAdj };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TarjanSCC {
    private int timer = 0;
    private int[] dfn, low, compId;
    private boolean[] onStack;
    private Deque<Integer> stack = new ArrayDeque<>();
    private List<Integer>[] adj;
    public List<List<Integer>> sccs = new ArrayList<>();

    @SuppressWarnings("unchecked")
    public List<Set<Integer>> solveAndCondense(int n, int[][] edges) {
        adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        for (int[] e : edges) adj[e[0]].add(e[1]);

        dfn = new int[n];
        low = new int[n];
        compId = new int[n];
        Arrays.fill(compId, -1);
        onStack = new boolean[n];

        for (int i = 0; i < n; i++) {
            if (dfn[i] == 0) dfs(i);
        }

        List<Set<Integer>> dag = new ArrayList<>();
        for (int i = 0; i < sccs.size(); i++) dag.add(new HashSet<>());
        for (int[] e : edges) {
            int cu = compId[e[0]], cv = compId[e[1]];
            if (cu != cv) dag.get(cu).add(cv);
        }
        return dag;
    }

    private void dfs(int u) {
        dfn[u] = low[u] = ++timer;
        stack.push(u);
        onStack[u] = true;
        for (int v : adj[u]) {
            if (dfn[v] == 0) {
                dfs(v);
                low[u] = Math.min(low[u], low[v]);
            } else if (onStack[v]) {
                low[u] = Math.min(low[u], dfn[v]);
            }
        }
        if (low[u] == dfn[u]) {
            int id = sccs.size();
            List<Integer> group = new ArrayList<>();
            while (true) {
                int w = stack.pop();
                onStack[w] = false;
                compId[w] = id;
                group.add(w);
                if (w == u) break;
            }
            sccs.add(group);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <set>
#include <utility>
#include <vector>

struct TarjanSCC {
    int timer = 0;
    std::vector<int> dfn, low, compId, st;
    std::vector<bool> onStack;
    std::vector<std::vector<int>> adj, sccs, dag;

    void dfs(int u) {
        dfn[u] = low[u] = ++timer;
        st.push_back(u);
        onStack[u] = true;
        for (int v : adj[u]) {
            if (dfn[v] == 0) {
                dfs(v);
                low[u] = std::min(low[u], low[v]);
            } else if (onStack[v]) {
                low[u] = std::min(low[u], dfn[v]);
            }
        }
        if (low[u] == dfn[u]) {
            int id = (int)sccs.size();
            std::vector<int> group;
            while (true) {
                int w = st.back();
                st.pop_back();
                onStack[w] = false;
                compId[w] = id;
                group.push_back(w);
                if (w == u) break;
            }
            sccs.push_back(std::move(group));
        }
    }

    void solve(int n, const std::vector<std::pair<int, int>>& edges) {
        adj.assign(n, {});
        dfn.assign(n, 0);
        low.assign(n, 0);
        compId.assign(n, -1);
        onStack.assign(n, false);
        sccs.clear();
        for (auto [u, v] : edges) adj[u].push_back(v);
        for (int i = 0; i < n; i++) {
            if (dfn[i] == 0) dfs(i);
        }
        dag.assign(sccs.size(), {});
        std::set<std::pair<int, int>> seen;
        for (auto [u, v] : edges) {
            int cu = compId[u], cv = compId[v];
            if (cu != cv && seen.insert({cu, cv}).second) {
                dag[cu].push_back(cv);
            }
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func TarjanSCC(n int, edges [][2]int) ([][]int, []int, [][]int) {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
	}

	dfn := make([]int, n)
	low := make([]int, n)
	compId := make([]int, n)
	for i := range compId {
		compId[i] = -1
	}
	onStack := make([]bool, n)
	var stack []int
	var sccs [][]int
	timer := 0

	var dfs func(u int)
	dfs = func(u int) {
		timer++
		dfn[u], low[u] = timer, timer
		stack = append(stack, u)
		onStack[u] = true

		for _, v := range adj[u] {
			if dfn[v] == 0 {
				dfs(v)
				if low[v] < low[u] {
					low[u] = low[v]
				}
			} else if onStack[v] && dfn[v] < low[u] {
				low[u] = dfn[v]
			}
		}

		if low[u] == dfn[u] {
			id := len(sccs)
			var group []int
			for {
				w := stack[len(stack)-1]
				stack = stack[:len(stack)-1]
				onStack[w] = false
				compId[w] = id
				group = append(group, w)
				if w == u {
					break
				}
			}
			sccs = append(sccs, group)
		}
	}

	for i := 0; i < n; i++ {
		if dfn[i] == 0 {
			dfs(i)
		}
	}

	dag := make([][]int, len(sccs))
	seen := make(map[[2]int]bool)
	for _, e := range edges {
		cu, cv := compId[e[0]], compId[e[1]]
		if cu != cv && !seen[[2]int{cu, cv}] {
			seen[[2]int{cu, cv}] = true
			dag[cu] = append(dag[cu], cv)
		}
	}
	return sccs, compId, dag
}
```

</details>


点击运行按钮，你能看到互相循环依赖的 `{0, 1, 2}` 和 `{3, 4}` 各自被收拢成了独立超级节点，同时 `{5}` 单独成组，横叉边也没有污染 `low` 值，最终顺利压缩成一条无环 DAG 链。

## Tarjan 的常见衍生变种与下一步学习路线

摸透了桥、割点与强连通分量这三板斧之后，你在进阶图论和系统设计里还会遇到三个顺理成章的衍生变种。

第一种是**边双连通分量（e-BCC）与点双连通分量（v-BCC）**。把无向图里所有桥全部删掉后，剩下的每个连通块就是边双连通分量，块内任意删掉一条边都绝不断网；而按割点切分出来的极小无割点子图则是点双连通分量，把它和割点连起来就能建出著名的圆方树（Block-Cut Tree）。

第二种是 **2-SAT 布尔可满足性求解**。只要业务约束能拆成「条件 A 和条件 B 至少满足一个」的二元逻辑子句，就能转成有向蕴含图交给 Tarjan SCC 线性时间秒解，而且因为 Tarjan 弹出的分量编号天然是逆拓扑序，判断 `comp[x] < comp[notX]` 就能直接定下每个变量的真假。

第三种是 **Tarjan 离线 LCA 算法**。Tarjan 大神还把 DFS 回溯和并查集结合起来，用于批量查询树上多组节点的 [最近公共祖先（LCA）](https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，离线场景下几乎接近线性耗时。

接下来推荐沿着这条路线继续往深处闯关。

第一步马上对照阅读 [强连通分量（Kosaraju）](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把一趟 DFS 栈法和两趟反图法放在脑子里互相对照，强连通专题就彻底稳了。

第二步顺手巩固 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [有向无环图（DAG）](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，真正掌握「Tarjan 缩点 + DAG 动态规划」这套解决有环图最值问题的组合拳。

第三步趁热打铁刷两道高频图论真题，先在站内把 [课程表](https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟掌握有向图环路分析，再去挑战下方关联的 LeetCode 1192 关键连接，把今天手写过的无向图找桥代码直接跑通 AC。

## 配套 LeetCode 真题

- [#1192 查找集群内的关键连接](https://leetcode.cn/problems/critical-connections-in-a-network/) (Hard)
- [#1568 使陆地分离的最少天数](https://leetcode.cn/problems/minimum-number-of-days-to-disconnect-island/) (Hard)
- [#1489 找到最小生成树里的关键边和伪关键边](https://leetcode.cn/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/) (Hard)
- [#2360 图中的最长环](https://leetcode.cn/problems/longest-cycle-in-a-graph/) (Hard)

## 常见问题 (FAQ)

**Q: Tarjan 算法的时间复杂度为什么严格是 O(V + E)，不需要像暴力法那样反复遍历？**

Tarjan 只执行一次深度优先搜索，每个顶点最多进入递归函数一次、最多进出显式栈一次，每条边也只会在邻接表循环里被检查常数次，所有 dfn 与 low 更新都是 O(1) 算术操作，因此总耗时严格线性于顶点数加边数。

**Q: 同样求有向图强连通分量，面试和工程里该选 Tarjan 还是 Kosaraju？**

两者都是 O(V + E)。如果面试时间紧张且你对 low/onStack 不够自信，Kosaraju 两趟 DFS 逻辑更直白不容易写错；如果图很大不想额外拷贝一份反向图，或者需要一次性产出逆拓扑序分量编号直接做 2-SAT 和缩点 DP，Tarjan 单趟遍历更省内存也更高效。

**Q: 无向图里存在重边（两个节点之间有多条平行边）时，Tarjan 找桥代码要怎么防误判？**

不要只传父节点编号 parent 来跳过回头边，应该在建图时给每条无向边分配唯一 edgeId，递归时传入来路边编号 parentEdgeId。这样第二条平行边因为 edgeId 不同不会被跳过，它会正确触发返祖边更新 low[u]，从而识别出这两条线互为冗余备份、都不是桥。

**Q: Tarjan 求出的强连通分量顺序有什么隐藏福利？**

Tarjan 每次在回溯离开节点时弹出强连通分量，最先弹出的必然是缩点 DAG 里没有出边的最下游分量。也就是说，Tarjan 给分量分配的编号天然是「逆拓扑序」，反向读就是合法拓扑序，在写 2-SAT 和缩点 DP 时连额外的拓扑排序都能省掉。

**Q: 大图深度达到十万级时，递归版 Tarjan 爆栈怎么办？**

在 JavaScript、Python 或默认栈较小的服务里，长链图很容易触发递归栈溢出。工程上可以把递归改写成显式调用栈帧（每个帧保存当前节点 u、父边编号和当前扫描到的邻接边下标 iter），把系统调用栈转移到堆内存里即可彻底杜绝爆栈。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

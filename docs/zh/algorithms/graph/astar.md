# A* 启发式寻路 (A* Search Algorithm)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A*（A-Star）算法是在 Dijkstra 最短路基础上引入启发式估价函数 $f(n) = g(n) + h(n)$ 的目标导向寻路算法。它既算清从起点走到当前节点的真实代价 $g(n)$，又预估当前位置到终点的剩余距离 $h(n)$，始终优先展开总估价最低的候选节点。

它的突出特点是长了「方向感」，能在保住绝对最短路的前提下，把背离终点的大片无用区域统统跳过；可一旦估价函数 $h(n)$ 估得太乐观以外甚至高估了真实距离，就可能丢掉最优解。

游戏引擎里的 NPC 绕障寻路、仓储 AGV 机器人动态派送、城市地图导航引擎以及十五数码拼图求解器，背后几乎都跑着 A* 或它的变体。

刚学寻路算法的同学，最先记住的核心直觉就是「$g(n)$ 管走过的实账，$h(n)$ 管剩下的下界估价，只要 $h(n)$ 永远不高估真实剩余代价，A* 就既快又一定能拿到最短路」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E log V)` | `O(V)` | `O(E log V)` |

![A* 启发式寻路 Whiteboard Diagram](../../../../assets/whiteboard/astar-zh.jpg)

## 游乐园找出口为什么不用蒙眼乱摸

鱼皮周末和朋友去一座超大游乐园玩，散场时想从西南角赶到东北角的大门。要是按普通 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的脾气来找路，它压根不管大门在哪个方向，而是像往池塘里扔石头激起的涟漪一样，从脚下朝东南西北四面八方一圈一圈均匀扩散。

结果就是，哪怕大门明明就在东北方向，Dijkstra 还是老老实实把西南角、西北角那些完全反方向的纪念品店和死胡同挨个排查了一遍，白白浪费一大半体力。

现实里我们找路肯定不会这么傻。鱼皮抬头一眼就能看见东北方向亮着灯的摩天轮，心里大概能估出哪个岔路口离大门更近，自然优先往东北方向试探。**A*（A-Star）算法干的正是这件事，它给 Dijkstra 装上了一副能看清终点方向的望远镜。**

## 吃透核心公式与两大黄金性质

A* 的核心灵魂全浓缩在一条人人倒背如流的估价公式里。每当程序准备从待探索队列（常叫 **Open Set**，底层是最小堆）里挑下一个节点 `n` 展开时，它不再只盯着已经走过的路程，要把两笔账加起来算总分。

![Dijkstra 盲目圆形向四周铺开搜索 vs A* 借助启发函数定向聚焦终点绕障](../../../../assets/whiteboard/astar-vs-dijkstra-frontier-zh.jpg)

$$f(n) = g(n) + h(n)$$

在这条公式里，$g(n)$ 代表从起点出发走到节点 `n` **已经实打实花掉的精确代价**；$h(n)$ 代表从节点 `n` 走到终点**预计还要花掉的启发式估价（Heuristic）**；相加得到的 $f(n)$，就是「如果经由节点 `n` 抵达终点，整趟旅程的预估总代价」。

把公式拆开看两个极端特例，你瞬间就会明白 A* 在整个寻路家族里的位置。

1. 如果令 $h(n) = 0$，程序彻底闭上眼睛不看终点方向，只按 $g(n)$ 排序，此时 A* 就百分百退化成了 **Dijkstra 算法**，绝对稳妥但搜索范围铺得极大。
2. 如果反过来扔掉 $g(n)$，只按 $h(n)$ 猛冲终点，这就变成了 **贪心最佳优先搜索（Greedy Best-First Search）**。遇到开阔平地时它跑得飞快，可一旦前方横着一堵 U 字形高墙，它很容易钻进死胡同兜大圈，根本保证不了找到的是最短路。

A* 把两笔账合在一起，既借 $h(n)$ 省掉反方向探索，又靠 $g(n)$ 时刻兜底防止贪心走偏。不过，这份「既快又准」的承诺并不是白送的，它要求启发式函数 $h(n)$ 必须守住两条严格底线。

第一条底线叫**可采纳性（Admissible）**，意思是对于任意节点 `n`，估价 $h(n)$ 必须永远**小于等于**节点 `n` 到终点的真实最短代价 $h^*(n)$，也就是绝对不能高估。

$$0 \le h(n) \le h^*(n)$$

为什么绝对不能高估呢？举个反例一秒懂。假设真正最优路线总长是 `10`，其中某个必经节点 `A` 离终点只剩 `3` 步，可你把 $h(A)$ 错估成了 `20`。于是 `A` 的总分 $f(A)$ 虚高成了 `27`，被排在堆底无人问津；而另一条总长 `15` 的冤枉路提前弹出了终点，程序以为已经大功告成直接返回 `15`，完美错过了真正的最短路 `10`。

相反，只要 $h(n)$ 永远不高估，任何通往终点的真正最优路径上的节点 `n` 都满足 $f(n) = g(n) + h(n) \le g(n) + h^*(n) = C^*$。因此只要终点还没按 $C^*$ 弹出，最优路径上的候选节点就一定排在所有劣质终点路线前面，**一旦终点从最小堆顶弹出，答案必然是全局最优最短路**。

第二条更强的性质叫**一致性（Consistent，也叫单调性）**，它要求任何一条权值为 $w(u, v)$ 的边都满足三角不等式。

$$h(u) \le w(u, v) + h(v)$$

你可以把它理解为「向前走一步时，估价减少的幅度绝不会超过这一步本身花掉的代价」。一旦 $h(n)$ 满足一致性，任意路径上的 $f(n)$ 值就会单调不减，这意味着**每个节点只要第一次从最小堆顶弹出并放进已确定集合（Closed Set），它的最短 $g$ 值就彻底定死了，以后绝不需要再次重新入堆展开**。好消息是，网格和地图里常用的曼哈顿距离、切比雪夫距离、欧几里得距离全天然同时满足可采纳性与一致性。

## 按移动规则挑对启发式函数

不同场景下角色的移动规则不一样，选错启发式函数要么会破坏可采纳性导致路找歪，要么估价太保守白白浪费加速效果。

| 移动规则与地图模型 | 推荐启发式函数 $h(n)$ | 计算公式 | 适用说明 |
| --- | --- | --- | --- |
| 四方向网格（上下左右） | 曼哈顿距离（Manhattan） | $\lvert dx \rvert + \lvert dy \rvert$ | 格网街区、仓储通道、四向迷宫首选 |
| 八方向网格（斜走代价同为 `1`） | 切比雪夫距离（Chebyshev） | $\max(\lvert dx \rvert, \lvert dy \rvert)$ | 国际象棋国王走法、等权八邻域寻路 |
| 八方向网格（斜走代价 $\sqrt{2}$） | 八分距离（Octile） | $D(\lvert dx \rvert + \lvert dy \rvert) + (D_2 - 2D)\min(\lvert dx \rvert, \lvert dy \rvert)$ | 游戏网格地图最精准的八向估价 |
| 任意角度自由移动 / 地球路网 | 欧几里得距离 / 球面大圆距离 | $\sqrt{dx^2 + dy^2}$ | 导航网格（NavMesh）、GPS 公路寻路 |

有一条工程铁律千万别忘，如果你的网格里存在不同通行成本的地形（比如平地代价 `1`、草地代价 `2`、泥沼代价 `5`），计算 $h(n)$ 时必须乘以全图**最小单步通行成本**（这里是 `1`）。要是图省事按平均代价 `2` 来估，碰到一片纯平地就会高估剩余代价，立刻打破可采纳性。

## 手算一张带墙网格的寻路过程

我们拿一张 `4 × 5` 的网格图亲手走一遍四方向 A*，起点在 `(1, 0)`，终点在 `(1, 4)`，中间第 `2` 列竖着一堵墙挡在 `(0, 2)`、`(1, 2)`、`(2, 2)`，只留最底部 `(3, 2)` 可以绕行。我们用曼哈顿距离 $h(r, c) = |r - 1| + |c - 4|$。

![四方向曼哈顿、八方向 Octile 与自由欧氏距离几何含义及不可高估边界示意](../../../../assets/whiteboard/astar-heuristic-admissible-zh.jpg)

| 弹出轮次 | 当前弹出节点 | 实耗 `g` | 估价 `h` | 总分 `f = g + h` | 关键推演动作 |
| --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `(1, 0)` | `0` | `4` | `4` | 展开 `(1,1)`(`f=4`)、`(0,0)`(`f=6`)、`(2,0)`(`f=6`) |
| 第 2 轮 | `(1, 1)` | `1` | `3` | `4` | 右侧 `(1,2)` 是墙，只能展开 `(0,1)`(`f=6`) 与 `(2,1)`(`f=6`) |
| 第 3 轮 | `(2, 1)` | `2` | `4` | `6` | 向下摸到 `(3,1)`(`f=8`)，同时尝试 `(2,0)` |
| 第 4–6 轮 | 扫完 `f=6` 边界 | `2` | `4` | `6` | 确认上路 `(0,1)` 被墙彻底堵死，开始展开 `f=8` |
| 第 7 轮 | `(3, 1)` | `3` | `5` | `8` | 发现缺口 `(3,2)`(`g=4, h=4, f=8`) 立刻入堆 |
| 第 8 轮 | `(3, 2)` | `4` | `4` | `8` | 穿过墙底进入 `(3,3)`(`g=5, h=3, f=8`)，一路锁死 `f=8` |
| 第 9–11 轮 | `(3,3)→(2,3)→(1,3)` | `5→7` | `3→1` | `8` | 顺着 `f=8` 通道直奔终点，最终弹出 `(1,4)` 总长 `8` |

仔细看第 `8` 轮穿过缺口之后的表现，因为后续每一步 `g` 增加 `1` 的同时 `h` 正好减少 `1`，总分 `f` 始终牢牢咬在 `8` 上，程序连右侧远处的 `(3, 4)` 和 `(0, 3)` 都不必分心，一条直线直扑终点！

对比一下几种常见单源寻路方案的复杂度与特点，方便你随时拿来做架构权衡。

| 寻路算法 | 是否带权重 | 是否需估价函数 | 时间复杂度 | 空间复杂度 | 典型定位 |
| --- | --- | --- | --- | --- | --- |
| [BFS](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 仅无权图 | 不需要 | $O(V + E)$ | $O(V)$ | 步长全相等的迷宫最短步数 |
| [双向 BFS](https://algo.codefather.cn/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 无权图为主 | 不需要 | 显著剪枝 | $O(V)$ | 起点终点已知的状态转换题 |
| [Dijkstra](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 非负权图 | 不需要 | $O(E \log V)$ | $O(V)$ | 无坐标几何信息的通用网络最短路 |
| A* 算法 | 非负权图 | 需要 $h(n)$ | 最坏 $O(E \log V)$，实际大幅剪枝 | $O(V)$ | 已知终点坐标的地图、游戏与机器人寻路 |

需要客观指出的是，A* 的最坏时间复杂度和 Dijkstra 一样依然是 $O(E \log V)$（比如碰到几乎封死整张地图的巨型迷宫，或者 $h(n)$ 退化成 `0` 时），空间复杂度也是 $O(V)$，需要把探索过的状态都留在内存里。但在绝大多数开放地图和半障碍场景下，它的实际展开节点数常常只有 Dijkstra 的十分之一甚至几十分之一。

## 真实工程里 A* 都在干什么

A* 是极少数在学术界诞生超过半个世纪、今天依然稳坐工业界头把交椅的算法。

第一个最著名的主战场是**游戏引擎里的 NPC 与策略游戏寻路**。无论是 Unity 的 NavMesh 还是 Unreal Engine 的导航系统，底层都不会直接拿密密麻麻的像素格子跑搜索，而是先把地形烘焙成几百上千个凸多边形导航网格，先用 A* 在多边形图上毫秒级规划出必经走廊，再用漏斗算法（Funnel Algorithm）拉直成丝滑的拐弯路径。

第二个核心场景是**智能仓储 AGV 机器人与室内配送车调度**。在电商云仓里，几百台搬运小车要在货架通道间穿梭，工程上会把拥堵通道动态调高通行权重，再配合时空三维 A*（把时间片 `t` 编进状态里，避免两台车在同一秒撞进同一格），实现高效无碰撞派送。

第三个大厂场景是**城市地图导航引擎**。真实的全国路网动辄上千万条路段，导航服务会用经纬度球面大圆距离除以最高限速作为天然可采纳的时间下界 $h(n)$，或者升级成 **ALT（A* + Landmarks + Triangle Inequality）**，提前选十几个地标算好距离，把估价压得极紧，再配合分层收缩技术（Contraction Hierarchies）做到几十毫秒规划跨省路线。

第四个有趣的应用是**状态空间求解与人工智能规划**。比如经典的 15 数码拼图、魔方还原以及机械臂避障运动规划，把每一个盘面格局当成一个图节点，用所有滑块到目标位置的曼哈顿距离之和当 $h(n)$，原本需要遍历上亿状态的暴力 BFS 瞬间缩减成几千步秒解。

## A* 和 Dijkstra、贪心最佳优先怎么分清

很多同学刚写完代码，总觉得 A* 和 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 长得像一对双胞胎。没错，打开代码一看，A* 几乎就是把 Dijkstra 优先队列里的排序键从 `dist[u]` 改成了 `dist[u] + heuristic(u, goal)`！

它们真正的分水岭在于**你手头有没有靠谱的终点位置信息**。如果你在算路由器报文转发或者社交好友度数，节点之间压根没有欧几里得坐标，也造不出有意义的 $h(n)$，老老实实写 Dijkstra 才是正解。反过来，只要终点坐标明确、能写出紧贴真实剩余代价的下界函数，A* 就是降维打击。

另外也要警惕把 A* 和纯贪心最佳优先搜索搞混。面试里偶尔会遇到「不要求严格最短，但必须 `1` 毫秒内出一条差不多合理的路」的实时游戏需求，这时可以把公式调成 **加权 A*（Weighted A*）**：$f(n) = g(n) + w \cdot h(n)$（其中权重 $w > 1$，比如 `1.5`）。放大 $h(n)$ 的话语权后，搜索会更加果断地冲向终点，虽然不再保证百分百最短，但解的长度被严格控制在最优解的 $w$ 倍以内，在工程上是非常受欢迎的折中技巧。

## 动手实现网格基础版与多地形加权版

为了让你在浏览器和本地都能直接零依赖运行真正的 $O(E \log V)$ 堆优化 A*，下面两套多语言代码工坊都内置了轻量级二叉最小堆。我们先写最经典的四方向迷宫寻路并现场对比它和 Dijkstra 的展开节点数差距，再升级成支持八方向斜走、多地形代价和可调启发权重 $w$ 的工程版。

### 1、四方向网格 A* 并对比 Dijkstra 展开量

注意实现细节里的一个关键技巧，往最小堆里压入候选节点时，我们采用**懒删除策略**，也就是不费劲去堆里修改旧节点优先级，而是发现更短 `g` 值就直接再压一条新记录，等弹出时检查记录里的 `g` 是否已经落后于 `bestG`（或者是否已经进入 `closed`），过期记录直接跳过即可。

#### 💻 四方向网格 A*（含自建最小堆与 Dijkstra 展开量实测）

<details open>
<summary><b>Python</b></summary>

```python
import heapq

def astar_grid(
    grid: list[list[int]],
    start: tuple[int, int],
    goal: tuple[int, int],
) -> tuple[int, list[tuple[int, int]]]:
    rows, cols = len(grid), len(grid[0])
    dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))
    def heuristic(r: int, c: int) -> int:
        return abs(r - goal[0]) + abs(c - goal[1])

    best_g = {start: 0}
    parent: dict[tuple[int, int], tuple[int, int] | None] = {start: None}
    h0 = heuristic(*start)
    # Tuple order: (f, h, g, r, c) breaks f-ties toward smaller h
    heap: list[tuple[int, int, int, int, int]] = [(h0, h0, 0, start[0], start[1])]

    while heap:
        _, _, g, r, c = heapq.heappop(heap)
        if g > best_g.get((r, c), 10**9):
            continue
        if (r, c) == goal:
            path = []
            cur: tuple[int, int] | None = goal
            while cur is not None:
                path.append(cur)
                cur = parent[cur]
            return g, path[::-1]

        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0:
                ng = g + 1
                if ng < best_g.get((nr, nc), 10**9):
                    best_g[(nr, nc)] = ng
                    parent[(nr, nc)] = (r, c)
                    nh = heuristic(nr, nc)
                    heapq.heappush(heap, (ng + nh, nh, ng, nr, nc))
    return -1, []


if __name__ == "__main__":
    g = [
        [0, 0, 1, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 0, 0, 0, 0],
    ]
    cost, path = astar_grid(g, (1, 0), (1, 4))
    assert cost == 8 and path[0] == (1, 0) and path[-1] == (1, 4)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MinHeap {
  constructor() {
    this.data = [];
  }
  get size() {
    return this.data.length;
  }
  push(item) {
    this.data.push(item);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this._less(this.data[i], this.data[p])) {
        [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
        i = p;
      } else break;
    }
  }
  pop() {
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      let i = 0;
      const n = this.data.length;
      while (true) {
        let best = i;
        const l = i * 2 + 1;
        const r = i * 2 + 2;
        if (l < n && this._less(this.data[l], this.data[best])) best = l;
        if (r < n && this._less(this.data[r], this.data[best])) best = r;
        if (best === i) break;
        [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
        i = best;
      }
    }
    return top;
  }
  _less(a, b) {
    // 优先按 f 排序，平局优先选 h 更小（离终点更近）的节点
    return a.f !== b.f ? a.f < b.f : a.h < b.h;
  }
}

function astarGrid(grid, start, goal, useHeuristic = true) {
  const rows = grid.length;
  const cols = grid[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const heuristic = (r, c) =>
    useHeuristic ? Math.abs(r - goal[0]) + Math.abs(c - goal[1]) : 0;

  const bestG = Array.from({ length: rows }, () => new Array(cols).fill(Infinity));
  const parent = Array.from({ length: rows }, () => new Array(cols).fill(null));
  const heap = new MinHeap();

  bestG[start[0]][start[1]] = 0;
  const h0 = heuristic(start[0], start[1]);
  heap.push({ r: start[0], c: start[1], g: 0, h: h0, f: h0 });

  let expanded = 0;
  while (heap.size > 0) {
    const cur = heap.pop();
    if (cur.g > bestG[cur.r][cur.c]) continue; // 懒删除跳过过期记录
    expanded++;

    if (cur.r === goal[0] && cur.c === goal[1]) {
      const path = [];
      let p = goal;
      while (p) {
        path.push(p);
        p = parent[p[0]][p[1]];
      }
      return { cost: cur.g, path: path.reverse(), expanded };
    }

    for (const [dr, dc] of dirs) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] === 1) continue;
      const ng = cur.g + 1;
      if (ng < bestG[nr][nc]) {
        bestG[nr][nc] = ng;
        parent[nr][nc] = [cur.r, cur.c];
        const nh = heuristic(nr, nc);
        heap.push({ r: nr, c: nc, g: ng, h: nh, f: ng + nh });
      }
    }
  }
  return { cost: -1, path: [], expanded };
}

// 4x5 网格：第 2 列前 3 格为墙，只留 (3,2) 可绕行
const grid = [
  [0, 0, 1, 0, 0],
  [0, 0, 1, 0, 0],
  [0, 0, 1, 0, 0],
  [0, 0, 0, 0, 0],
];
const astarRes = astarGrid(grid, [1, 0], [1, 4], true);
const dijkstraRes = astarGrid(grid, [1, 0], [1, 4], false);

if (astarRes.cost !== 8 || dijkstraRes.cost !== 8) {
  throw new Error("Shortest path length should be 8");
}
if (astarRes.expanded > dijkstraRes.expanded) {
  throw new Error("A* should not expand more nodes than Dijkstra here");
}

console.log("A* 最短步数:", astarRes.cost, "| 展开节点:", astarRes.expanded);
console.log("Dijkstra 最短步数:", dijkstraRes.cost, "| 展开节点:", dijkstraRes.expanded);
console.log("路径:", astarRes.path.map(([r, c]) => `(${r},${c})`).join(" -> "));
console.log("✅ astar-grid self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface HeapNode {
  r: number;
  c: number;
  g: number;
  h: number;
  f: number;
}

class MinHeap {
  private data: HeapNode[] = [];
  get size(): number { return this.data.length; }
  private less(a: HeapNode, b: HeapNode): boolean {
    return a.f !== b.f ? a.f < b.f : a.h < b.h;
  }
  push(node: HeapNode): void {
    this.data.push(node);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.less(this.data[i], this.data[p])) {
        [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
        i = p;
      } else break;
    }
  }
  pop(): HeapNode {
    const top = this.data[0];
    const last = this.data.pop()!;
    if (this.data.length > 0) {
      this.data[0] = last;
      let i = 0;
      const n = this.data.length;
      while (true) {
        let best = i;
        const l = i * 2 + 1;
        const r = i * 2 + 2;
        if (l < n && this.less(this.data[l], this.data[best])) best = l;
        if (r < n && this.less(this.data[r], this.data[best])) best = r;
        if (best === i) break;
        [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
        i = best;
      }
    }
    return top;
  }
}

export function astarGrid(
  grid: number[][],
  start: [number, number],
  goal: [number, number]
): { cost: number; path: Array<[number, number]> } {
  const rows = grid.length;
  const cols = grid[0].length;
  const dirs: Array<[number, number]> = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const h = (r: number, c: number) => Math.abs(r - goal[0]) + Math.abs(c - goal[1]);

  const bestG = Array.from({ length: rows }, () => new Array<number>(cols).fill(Infinity));
  const parent = Array.from({ length: rows }, () => new Array<[number, number] | null>(cols).fill(null));
  const heap = new MinHeap();

  bestG[start[0]][start[1]] = 0;
  const h0 = h(start[0], start[1]);
  heap.push({ r: start[0], c: start[1], g: 0, h: h0, f: h0 });

  while (heap.size > 0) {
    const cur = heap.pop();
    if (cur.g > bestG[cur.r][cur.c]) continue;
    if (cur.r === goal[0] && cur.c === goal[1]) {
      const path: Array<[number, number]> = [];
      let p: [number, number] | null = goal;
      while (p) {
        path.push(p);
        p = parent[p[0]][p[1]];
      }
      return { cost: cur.g, path: path.reverse() };
    }
    for (const [dr, dc] of dirs) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] === 1) continue;
      const ng = cur.g + 1;
      if (ng < bestG[nr][nc]) {
        bestG[nr][nc] = ng;
        parent[nr][nc] = [cur.r, cur.c];
        const nh = h(nr, nc);
        heap.push({ r: nr, c: nc, g: ng, h: nh, f: ng + nh });
      }
    }
  }
  return { cost: -1, path: [] };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AStarGrid {
    static class State implements Comparable<State> {
        int r, c, g, h, f;
        State(int r, int c, int g, int h) {
            this.r = r; this.c = c; this.g = g; this.h = h; this.f = g + h;
        }
        public int compareTo(State o) {
            return f != o.f ? Integer.compare(f, o.f) : Integer.compare(h, o.h);
        }
    }

    public static int shortestPath(int[][] grid, int[] start, int[] goal) {
        int rows = grid.length, cols = grid[0].length;
        int[][] bestG = new int[rows][cols];
        for (int[] row : bestG) Arrays.fill(row, Integer.MAX_VALUE);

        PriorityQueue<State> pq = new PriorityQueue<>();
        int h0 = Math.abs(start[0] - goal[0]) + Math.abs(start[1] - goal[1]);
        bestG[start[0]][start[1]] = 0;
        pq.offer(new State(start[0], start[1], 0, h0));

        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!pq.isEmpty()) {
            State cur = pq.poll();
            if (cur.g > bestG[cur.r][cur.c]) continue;
            if (cur.r == goal[0] && cur.c == goal[1]) return cur.g;

            for (int[] d : dirs) {
                int nr = cur.r + d[0], nc = cur.c + d[1];
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] == 1) continue;
                int ng = cur.g + 1;
                if (ng < bestG[nr][nc]) {
                    bestG[nr][nc] = ng;
                    int nh = Math.abs(nr - goal[0]) + Math.abs(nc - goal[1]);
                    pq.offer(new State(nr, nc, ng, nh));
                }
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
#include <queue>
#include <cmath>
#include <limits>

struct AStarNode {
    int f, h, g, r, c;
    bool operator>(const AStarNode& o) const {
        return f != o.f ? f > o.f : h > o.h;
    }
};

int astarGrid(const std::vector<std::vector<int>>& grid,
              std::pair<int, int> start, std::pair<int, int> goal) {
    int rows = (int)grid.size(), cols = (int)grid[0].size();
    const int INF = std::numeric_limits<int>::max();
    std::vector<std::vector<int>> bestG(rows, std::vector<int>(cols, INF));
    std::priority_queue<AStarNode, std::vector<AStarNode>, std::greater<>> pq;

    auto heuristic = [&](int r, int c) {
        return std::abs(r - goal.first) + std::abs(c - goal.second);
    };
    int h0 = heuristic(start.first, start.second);
    bestG[start.first][start.second] = 0;
    pq.push({h0, h0, 0, start.first, start.second});

    constexpr int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (!pq.empty()) {
        auto cur = pq.top(); pq.pop();
        if (cur.g > bestG[cur.r][cur.c]) continue;
        if (cur.r == goal.first && cur.c == goal.second) return cur.g;

        for (auto& d : dirs) {
            int nr = cur.r + d[0], nc = cur.c + d[1];
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] == 1) continue;
            int ng = cur.g + 1;
            if (ng < bestG[nr][nc]) {
                bestG[nr][nc] = ng;
                int nh = heuristic(nr, nc);
                pq.push({ng + nh, nh, ng, nr, nc});
            }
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

import "container/heap"

type aNode struct{ r, c, g, h, f int }
type aHeap []aNode

func (h aHeap) Len() int { return len(h) }
func (h aHeap) Less(i, j int) bool {
	if h[i].f != h[j].f {
		return h[i].f < h[j].f
	}
	return h[i].h < h[j].h
}
func (h aHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *aHeap) Push(x any)   { *h = append(*h, x.(aNode)) }
func (h *aHeap) Pop() any {
	old := *h
	n := len(old)
	item := old[n-1]
	*h = old[:n-1]
	return item
}

func absInt(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

func AStarGrid(grid [][]int, sr, sc, gr, gc int) int {
	rows, cols := len(grid), len(grid[0])
	const inf = 1 << 30
	bestG := make([][]int, rows)
	for i := range bestG {
		bestG[i] = make([]int, cols)
		for j := range bestG[i] {
			bestG[i][j] = inf
		}
	}
	h0 := absInt(sr-gr) + absInt(sc-gc)
	bestG[sr][sc] = 0
	pq := &aHeap{{sr, sc, 0, h0, h0}}
	heap.Init(pq)

	dirs := [4][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}
	for pq.Len() > 0 {
		cur := heap.Pop(pq).(aNode)
		if cur.g > bestG[cur.r][cur.c] {
			continue
		}
		if cur.r == gr && cur.c == gc {
			return cur.g
		}
		for _, d := range dirs {
			nr, nc := cur.r+d[0], cur.c+d[1]
			if nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] == 1 {
				continue
			}
			if ng := cur.g + 1; ng < bestG[nr][nc] {
				bestG[nr][nc] = ng
				nh := absInt(nr-gr) + absInt(nc-gc)
				heap.Push(pq, aNode{nr, nc, ng, nh, ng + nh})
			}
		}
	}
	return -1
}
```

</details>


### 2、升级八方向多地形通行代价与加权 A*

现实游戏地图里，草地、砂石、泥沼和公路的移动耗时各不相同，而且角色还能走 `45` 度斜线（代价约 `1.414`）。下面这段升级版代码把八方向 Octile 估价、自定义地形权重以及可调参数 `weight` 全部融合进来，帮你一眼看出标准 A*（`w = 1`）与加权 A*（`w = 1.5`）在路径长度与搜索速度上的真实权衡。

#### 💻 八方向多地形通行代价与可调加权 A*

<details open>
<summary><b>Python</b></summary>

```python
import heapq
import math

def astar_terrain(
    terrain: list[list[int]],
    start: tuple[int, int],
    goal: tuple[int, int],
    weight: float = 1.0,
) -> tuple[float, int]:
    rows, cols = len(terrain), len(terrain[0])
    s2 = math.sqrt(2.0)
    dirs = (
        (1, 0, 1.0), (-1, 0, 1.0), (0, 1, 1.0), (0, -1, 1.0),
        (1, 1, s2), (1, -1, s2), (-1, 1, s2), (-1, -1, s2),
    )

    def octile(r: int, c: int) -> float:
        dx, dy = abs(r - goal[0]), abs(c - goal[1])
        return (dx + dy) + (s2 - 2.0) * min(dx, dy)

    best_g = {start: 0.0}
    heap = [(weight * octile(*start), 0.0, start[0], start[1])]
    expanded = 0

    while heap:
        _, g, r, c = heapq.heappop(heap)
        if g > best_g.get((r, c), float("inf")) + 1e-9:
            continue
        expanded += 1
        if (r, c) == goal:
            return round(g, 3), expanded

        for dr, dc, step_len in dirs:
            nr, nc = r + dr, c + dc
            if not (0 <= nr < rows and 0 <= nc < cols) or terrain[nr][nc] == 0:
                continue
            if dr != 0 and dc != 0 and (terrain[r + dr][c] == 0 or terrain[r][c + dc] == 0):
                continue
            ng = g + step_len * terrain[nr][nc]
            if ng + 1e-9 < best_g.get((nr, nc), float("inf")):
                best_g[(nr, nc)] = ng
                heapq.heappush(heap, (ng + weight * octile(nr, nc), ng, nr, nc))
    return -1.0, expanded


if __name__ == "__main__":
    mp = [
        [1, 1, 1, 1, 1],
        [1, 5, 5, 5, 1],
        [1, 5, 0, 5, 1],
        [1, 1, 1, 1, 1],
    ]
    c_exact, _ = astar_terrain(mp, (1, 0), (1, 4), 1.0)
    c_weighted, _ = astar_terrain(mp, (1, 0), (1, 4), 1.6)
    assert 0 < c_exact <= 6.5 and c_weighted >= c_exact - 1e-6
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function astarTerrain(terrain, start, goal, weight = 1.0) {
  // terrain[r][c]: 0 表示不可通行的墙，正数表示踏入该格子的地形代价（最小为 1）
  const rows = terrain.length;
  const cols = terrain[0].length;
  const SQRT2 = Math.SQRT2;
  const dirs = [
    [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
    [1, 1, SQRT2], [1, -1, SQRT2], [-1, 1, SQRT2], [-1, -1, SQRT2],
  ];

  // Octile 启发式：按全图最小地形代价 1 缩放，当 weight = 1 时严格可采纳
  const octile = (r, c) => {
    const dx = Math.abs(r - goal[0]);
    const dy = Math.abs(c - goal[1]);
    return (dx + dy) + (SQRT2 - 2) * Math.min(dx, dy);
  };

  const bestG = Array.from({ length: rows }, () => new Array(cols).fill(Infinity));
  const heap = [];
  const push = (node) => {
    heap.push(node);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[i].f < heap[p].f) {
        [heap[i], heap[p]] = [heap[p], heap[i]];
        i = p;
      } else break;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let s = i;
        const l = i * 2 + 1;
        const r = i * 2 + 2;
        if (l < heap.length && heap[l].f < heap[s].f) s = l;
        if (r < heap.length && heap[r].f < heap[s].f) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };

  bestG[start[0]][start[1]] = 0;
  push({ r: start[0], c: start[1], g: 0, f: weight * octile(start[0], start[1]) });

  let expanded = 0;
  while (heap.length > 0) {
    const cur = pop();
    if (cur.g > bestG[cur.r][cur.c] + 1e-9) continue;
    expanded++;
    if (cur.r === goal[0] && cur.c === goal[1]) {
      return { cost: Number(cur.g.toFixed(3)), expanded };
    }

    for (const [dr, dc, stepLen] of dirs) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || terrain[nr][nc] === 0) continue;
      // 防止斜向穿墙：斜走时要求两侧正交邻格都不能是墙
      if (dr !== 0 && dc !== 0 && (terrain[cur.r + dr][cur.c] === 0 || terrain[cur.r][cur.c + dc] === 0)) {
        continue;
      }
      const ng = cur.g + stepLen * terrain[nr][nc];
      if (ng + 1e-9 < bestG[nr][nc]) {
        bestG[nr][nc] = ng;
        push({ r: nr, c: nc, g: ng, f: ng + weight * octile(nr, nc) });
      }
    }
  }
  return { cost: -1, expanded };
}

// 1=公路, 5=泥沼, 0=高墙：标准 A* 会绕开泥沼选择公路
const map = [
  [1, 1, 1, 1, 1],
  [1, 5, 5, 5, 1],
  [1, 5, 0, 5, 1],
  [1, 1, 1, 1, 1],
];
const exact = astarTerrain(map, [1, 0], [1, 4], 1.0);
const weighted = astarTerrain(map, [1, 0], [1, 4], 1.6);

if (exact.cost <= 0 || exact.cost > 6.5) throw new Error("Exact terrain A* should route around mud");
if (weighted.cost < exact.cost - 1e-6) throw new Error("Weighted A* cannot beat exact optimum");

console.log("标准 A* (w=1.0) 代价:", exact.cost, "| 展开:", exact.expanded);
console.log("加权 A* (w=1.6) 代价:", weighted.cost, "| 展开:", weighted.expanded);
console.log("✅ astar-weighted-terrain self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function astarTerrain(
  terrain: number[][],
  start: [number, number],
  goal: [number, number],
  weight = 1.0
): { cost: number; expanded: number } {
  const rows = terrain.length;
  const cols = terrain[0].length;
  const SQRT2 = Math.SQRT2;
  const dirs: Array<[number, number, number]> = [
    [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
    [1, 1, SQRT2], [1, -1, SQRT2], [-1, 1, SQRT2], [-1, -1, SQRT2],
  ];
  const octile = (r: number, c: number) => {
    const dx = Math.abs(r - goal[0]);
    const dy = Math.abs(c - goal[1]);
    return dx + dy + (SQRT2 - 2) * Math.min(dx, dy);
  };

  const bestG = Array.from({ length: rows }, () => new Array<number>(cols).fill(Infinity));
  const pq: Array<{ r: number; c: number; g: number; f: number }> = [];
  const push = (n: { r: number; c: number; g: number; f: number }) => {
    pq.push(n);
    let i = pq.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (pq[i].f < pq[p].f) {
        [pq[i], pq[p]] = [pq[p], pq[i]];
        i = p;
      } else break;
    }
  };
  const pop = () => {
    const top = pq[0];
    const last = pq.pop()!;
    if (pq.length) {
      pq[0] = last;
      let i = 0;
      while (true) {
        let s = i;
        const l = i * 2 + 1;
        const r = i * 2 + 2;
        if (l < pq.length && pq[l].f < pq[s].f) s = l;
        if (r < pq.length && pq[r].f < pq[s].f) s = r;
        if (s === i) break;
        [pq[i], pq[s]] = [pq[s], pq[i]];
        i = s;
      }
    }
    return top;
  };

  bestG[start[0]][start[1]] = 0;
  push({ r: start[0], c: start[1], g: 0, f: weight * octile(start[0], start[1]) });

  let expanded = 0;
  while (pq.length > 0) {
    const cur = pop();
    if (cur.g > bestG[cur.r][cur.c] + 1e-9) continue;
    expanded++;
    if (cur.r === goal[0] && cur.c === goal[1]) {
      return { cost: Number(cur.g.toFixed(3)), expanded };
    }
    for (const [dr, dc, len] of dirs) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || terrain[nr][nc] === 0) continue;
      if (dr !== 0 && dc !== 0 && (terrain[cur.r + dr][cur.c] === 0 || terrain[cur.r][cur.c + dc] === 0)) {
        continue;
      }
      const ng = cur.g + len * terrain[nr][nc];
      if (ng + 1e-9 < bestG[nr][nc]) {
        bestG[nr][nc] = ng;
        push({ r: nr, c: nc, g: ng, f: ng + weight * octile(nr, nc) });
      }
    }
  }
  return { cost: -1, expanded };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AStarTerrain {
    static class Node implements Comparable<Node> {
        int r, c; double g, f;
        Node(int r, int c, double g, double f) { this.r = r; this.c = c; this.g = g; this.f = f; }
        public int compareTo(Node o) { return Double.compare(this.f, o.f); }
    }

    public static double solve(int[][] terrain, int[] start, int[] goal, double weight) {
        int rows = terrain.length, cols = terrain[0].length;
        double s2 = Math.sqrt(2.0);
        int[][] drdc = {{1,0},{-1,0},{0,1},{0,-1},{1,1},{1,-1},{-1,1},{-1,-1}};
        double[] lens = {1, 1, 1, 1, s2, s2, s2, s2};

        double[][] bestG = new double[rows][cols];
        for (double[] row : bestG) Arrays.fill(row, Double.POSITIVE_INFINITY);

        PriorityQueue<Node> pq = new PriorityQueue<>();
        bestG[start[0]][start[1]] = 0.0;
        pq.offer(new Node(start[0], start[1], 0.0, weight * octile(start[0], start[1], goal[0], goal[1], s2)));

        while (!pq.isEmpty()) {
            Node cur = pq.poll();
            if (cur.g > bestG[cur.r][cur.c] + 1e-9) continue;
            if (cur.r == goal[0] && cur.c == goal[1]) return cur.g;

            for (int k = 0; k < 8; k++) {
                int dr = drdc[k][0], dc = drdc[k][1];
                int nr = cur.r + dr, nc = cur.c + dc;
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || terrain[nr][nc] == 0) continue;
                if (dr != 0 && dc != 0 && (terrain[cur.r + dr][cur.c] == 0 || terrain[cur.r][cur.c + dc] == 0)) continue;
                double ng = cur.g + lens[k] * terrain[nr][nc];
                if (ng + 1e-9 < bestG[nr][nc]) {
                    bestG[nr][nc] = ng;
                    double f = ng + weight * octile(nr, nc, goal[0], goal[1], s2);
                    pq.offer(new Node(nr, nc, ng, f));
                }
            }
        }
        return -1.0;
    }

    private static double octile(int r, int c, int gr, int gc, double s2) {
        int dx = Math.abs(r - gr), dy = Math.abs(c - gc);
        return (dx + dy) + (s2 - 2.0) * Math.min(dx, dy);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <queue>
#include <cmath>
#include <limits>

struct TerrainState {
    double f, g;
    int r, c;
    bool operator>(const TerrainState& o) const { return f > o.f; }
};

double astarTerrain(const std::vector<std::vector<int>>& terrain,
                    std::pair<int, int> start, std::pair<int, int> goal,
                    double weight = 1.0) {
    int rows = (int)terrain.size(), cols = (int)terrain[0].size();
    const double s2 = std::sqrt(2.0);
    const int dr[8] = {1, -1, 0, 0, 1, 1, -1, -1};
    const int dc[8] = {0, 0, 1, -1, 1, -1, 1, -1};
    const double len[8] = {1, 1, 1, 1, s2, s2, s2, s2};

    auto octile = [&](int r, int c) {
        int dx = std::abs(r - goal.first), dy = std::abs(c - goal.second);
        return (dx + dy) + (s2 - 2.0) * std::min(dx, dy);
    };

    const double INF = std::numeric_limits<double>::infinity();
    std::vector<std::vector<double>> bestG(rows, std::vector<double>(cols, INF));
    std::priority_queue<TerrainState, std::vector<TerrainState>, std::greater<>> pq;

    bestG[start.first][start.second] = 0.0;
    pq.push({weight * octile(start.first, start.second), 0.0, start.first, start.second});

    while (!pq.empty()) {
        auto cur = pq.top(); pq.pop();
        if (cur.g > bestG[cur.r][cur.c] + 1e-9) continue;
        if (cur.r == goal.first && cur.c == goal.second) return cur.g;

        for (int k = 0; k < 8; ++k) {
            int nr = cur.r + dr[k], nc = cur.c + dc[k];
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || terrain[nr][nc] == 0) continue;
            if (dr[k] != 0 && dc[k] != 0 && (terrain[cur.r + dr[k]][cur.c] == 0 || terrain[cur.r][cur.c + dc[k]] == 0)) continue;
            double ng = cur.g + len[k] * terrain[nr][nc];
            if (ng + 1e-9 < bestG[nr][nc]) {
                bestG[nr][nc] = ng;
                pq.push({ng + weight * octile(nr, nc), ng, nr, nc});
            }
        }
    }
    return -1.0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import (
	"container/heap"
	"math"
)

type tNode struct {
	r, c int
	g, f float64
}
type tHeap []tNode

func (h tHeap) Len() int           { return len(h) }
func (h tHeap) Less(i, j int) bool { return h[i].f < h[j].f }
func (h tHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *tHeap) Push(x any)        { *h = append(*h, x.(tNode)) }
func (h *tHeap) Pop() any {
	old := *h
	item := old[len(old)-1]
	*h = old[:len(old)-1]
	return item
}

func AStarTerrain(terrain [][]int, sr, sc, gr, gc int, weight float64) float64 {
	rows, cols := len(terrain), len(terrain[0])
	s2 := math.Sqrt2
	dirs := [8][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}, {1, 1}, {1, -1}, {-1, 1}, {-1, -1}}
	lens := [8]float64{1, 1, 1, 1, s2, s2, s2, s2}

	octile := func(r, c int) float64 {
		dx := math.Abs(float64(r - gr))
		dy := math.Abs(float64(c - gc))
		return (dx + dy) + (s2-2)*math.Min(dx, dy)
	}

	bestG := make([][]float64, rows)
	for i := range bestG {
		bestG[i] = make([]float64, cols)
		for j := range bestG[i] {
			bestG[i][j] = math.Inf(1)
		}
	}
	bestG[sr][sc] = 0
	pq := &tHeap{{sr, sc, 0, weight * octile(sr, sc)}}
	heap.Init(pq)

	for pq.Len() > 0 {
		cur := heap.Pop(pq).(tNode)
		if cur.g > bestG[cur.r][cur.c]+1e-9 {
			continue
		}
		if cur.r == gr && cur.c == gc {
			return cur.g
		}
		for k, d := range dirs {
			nr, nc := cur.r+d[0], cur.c+d[1]
			if nr < 0 || nr >= rows || nc < 0 || nc >= cols || terrain[nr][nc] == 0 {
				continue
			}
			if d[0] != 0 && d[1] != 0 && (terrain[cur.r+d[0]][cur.c] == 0 || terrain[cur.r][cur.c+d[1]] == 0) {
				continue
			}
			ng := cur.g + lens[k]*float64(terrain[nr][nc])
			if ng+1e-9 < bestG[nr][nc] {
				bestG[nr][nc] = ng
				heap.Push(pq, tNode{nr, nc, ng, ng + weight*octile(nr, nc)})
			}
		}
	}
	return -1
}
```

</details>


## 高阶变体与下一步学习路线

把标准 A* 玩熟之后，如果将来深入游戏开发、机器人或竞赛领域，你会频繁碰见四款基于 A* 演化出来的强力升级版。

第一款是 **IDA*（迭代加深 A*）**。标准 A* 需要把所有访问过的节点存进哈希表和优先队列，面对 15 数码这类巨型状态空间很容易撑爆内存。IDA* 改用深度优先搜索加 $f$ 值上限阈值迭代放宽，把空间复杂度直接从指数级压到线性路径深度 $O(d)$。

第二款是 **跳点搜索（JPS，Jump Point Search）**。在均匀权重的开阔网格地图里，存在大量长度完全一样的对称折线路径，JPS 利用规则直接「跨步跳格」，只把拐角强迫邻居放进 Open Set，在同样保证严格最短路的前提下比普通 A* 快出十倍以上。

第三款是 **D* Lite（动态重规划）**。当扫地机器人或火星车走到半路突然发现前面多了一块地图上没标的新障碍，重新跑一遍 A* 太浪费，D* Lite 会从终点反向维护估价，只局部修补受影响的少数节点。

第四款是 **双向 A***，同时从起点和终点向彼此推进，在开阔大图里能把搜索面积再砍掉一大半。

接下来推荐你沿着这条路线继续打通图论核心版图。

1. 如果还没彻底巩固底层优先队列与堆的运作细节，建议顺手过一遍 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。
2. 对比阅读 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [双向 BFS](https://algo.codefather.cn/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把无权图、加权图和启发式寻路的边界彻底打通。
3. 动手练练站内相关网格题 [最小路径和](https://algo.codefather.cn/problems/64-minimum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及下方关联的 **LeetCode 1091（二进制矩阵中的最短路径）** 与 **LeetCode 773（滑动谜题）**，亲手写一遍曼哈顿 / 切比雪夫估价函数，收获会非常大。

## 配套 LeetCode 真题

- [#1091 二进制矩阵中的最短路径](https://leetcode.cn/problems/shortest-path-in-binary-matrix/) (Medium)
- [#773 滑动谜题](https://leetcode.cn/problems/sliding-puzzle/) (Hard)
- [#752 打开转盘锁](https://leetcode.cn/problems/open-the-lock/) (Medium)
- [#1293 网格中的最短路径](https://leetcode.cn/problems/shortest-path-in-a-grid-with-obstacles-elimination/) (Hard)

## 常见问题 (FAQ)

**Q: 在 A* 里如果两个候选节点的 f 值完全相等，应该优先弹出哪一个？**

工程和刷题里公认的最佳平局打破策略（Tie-breaking）是优先弹出 h(n) 更小（等价于 g(n) 更大）的节点。原因很直观，在总估价 f 一样的前提下，h 更小说明它离终点更近，直接挑它能避免算法把大片同 f 值的开阔方格全部扫平，大幅减少无效展开。

**Q: A* 算法能用在带负权边的图上吗？**

标准 A* 假设所有边权非负，否则即使满足普通直觉估价，已弹出的节点也可能在后面被一条负权绕路再次拉低，导致提前停止出错。带有负权边且无负环的图一般应使用 Bellman-Ford、SPFA 或先用 Johnson 势能重赋权把边权全转为非负后再跑最短路。

**Q: 既然有了更精准的 A*，为什么很多地图项目还要用加权 A*（Weighted A*）？**

在复杂高维空间或超大规模实时地图里，严格保持 w = 1 虽然保证百分百最短，但碰到大片相似代价的障碍区时展开节点数仍可能达到几万个，拖慢游戏帧率。把公式改成 f = g + 1.5 * h 后，算法能把展开量压缩几倍甚至几十倍，而路线长度理论上限绝不会超过最优解的 1.5 倍，肉眼几乎看不出绕路。

**Q: A* 的可采纳性（Admissible）和一致性（Consistent）到底差在哪？**

一致性比可采纳性更严格，任何一致的启发函数（配合终点 h(goal) = 0）一定自动可采纳，但反过来不一定。如果启发函数只满足可采纳但不一致，某个已经被放进 Closed Set 的节点后续仍可能发现更短的 g 值，代码必须允许把它重新放回 Open Set；而只要满足一致性，每个节点最多只展开一次，写代码更简洁高效。

**Q: 为什么很多开源 A* 模板里不用「修改堆内元素（decreaseKey）」，而是直接往堆里再塞一条新记录？**

标准二叉堆（以及 Java PriorityQueue、Python heapq、C++ priority_queue）默认不支持 O(log V) 按节点定位并修改优先级，强行维护索引堆不仅代码翻倍还增加缓存跳转。采用懒删除直接压新记录并在出堆时用 if (g > bestG[u]) continue 过滤，时间复杂度依然是 O(E log V)，代码却短一半且实测往往更快。

**Q: 如果起点和终点都在网格里且完全没有障碍，A* 和 BFS 谁更快？**

在无障碍开阔网格里，配合曼哈顿距离和「平局优先小 h」策略的 A* 会像激光束一样只展开起点到终点直线上的大约 O(d) 个格子就立刻命中目标；而普通 BFS 必须按菱形铺开 O(d²) 个格子，距离越远 A* 的优势越悬殊。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

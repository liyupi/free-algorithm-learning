# 欧拉路径（一笔画） (Eulerian Path (Hierholzer))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

欧拉路径（一笔画）要求从图里某个起点出发，把整张图的每一条边恰好走过一次，既不遗漏也不重复，如果还能顺路回到出发点就称为欧拉回路。借助度数奇偶校验和 Hierholzer 后序出栈算法，我们无需指数级回溯，在线性 O(E) 时间（需要按字典序输出时为 O(E log E)）就能稳稳构造出完整路径。

它最突出的特点是判定条件极其干脆，无向图只看奇数度顶点个数是否为 0 或 2，有向图只看入度与出度是否平衡；容易踩的坑是只顾着检查度数却漏掉连通性检查，以及在代码里误写暴力回溯导致超时。

基因测序短片段拼接（De Bruijn 图组装）、市政环卫与无人机巡检排线、芯片激光绘图空移优化和 LeetCode 重新安排行程，底层全都建立在欧拉路径之上。刚学一笔画算法的同学，最先要牢记的直觉就是「死胡同一定属于整条路线的终点段，Hierholzer 靠走投无路时才入栈记录、收尾再整体翻转，把死胡同自动推到末尾」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E log E)` | `O(V + E)` | `O(E log E)` |

![欧拉路径（一笔画） Whiteboard Diagram](../../../../assets/whiteboard/eulerianPath-zh.jpg)

## 从哥尼斯堡七桥和机票行程认清一笔画

小时候很多人都玩过「一笔画」益智题，规则就一句话，笔尖不离纸，把图形里的每一条线段**不重复、不遗漏**地恰好描完一遍。

早在 1736 年，大数学家欧拉就拿这套思路破解了著名的「哥尼斯堡七桥问题」。当地一条河把城市分成了 4 块陆地，中间架着 7 座桥，居民们一直琢磨能不能从某块陆地出发，每座桥只过一次把 7 座桥全走遍。欧拉随手把 4 块陆地画成 4 个圆点、7 座桥画成 7 条线，人类历史上第一张图论抽象图就此诞生。

到了现代大厂算法面试里，一笔画问题换上了一身特别贴近生活的马甲，就是让无数同学掉坑的 **LeetCode 332 重新安排行程**。鱼皮攒了一叠单程机票，比如 `JFK → KUL`、`JFK → NRT`、`NRT → JFK`，想从 `JFK` 出发把手里每一张机票全部飞完，且碰到多条合法路线时优先挑字典序最小的飞法。

这种「经过图中**每一条边恰好一次**」的路线就是**欧拉路径（Eulerian Path）**；如果终点刚好又落回起点，闭合出一个完整圆圈，就叫做**欧拉回路（Eulerian Circuit）**。

## 用度数奇偶一眼判出能不能一笔画

欧拉当年看一眼七桥地图就直接宣布「绝无可能」，压根儿没去挨条路试探，他凭的是什么？凭的是**入账与出账必须配平**的朴素直觉。

![无向图奇度点数量决定命运：0 个成欧拉回路，2 个成欧拉路径，4 个如七桥绝无解](../../../../assets/whiteboard/eulerianPath-degree-parity-zh.jpg)

你想想看，只要一个路口既不是整趟行程的起点，也不是终点，你每次从一条边「走进」这个路口，必然得马上顺着另一条还没走过的边「走出去」。一来一回正好成对消耗 2 条边！所以任何中间经过的路口，连接在它身上的边数一定是偶数。

顺着这条铁律一推，无向图和 [有向图](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的一笔画充要条件瞬间清晰得像玻璃一样（前提都是「所有拥有至少一条边的顶点必须互相连通」，零散孤立点不算数）。

| 图类型 | 欧拉回路（起点与终点重合） | 欧拉路径（起点与终点不同） | 起点怎么选 |
| --- | --- | --- | --- |
| 无向图 | 所有顶点度数全为偶数（0 个奇度点） | 恰好有 2 个奇数度顶点，其余全为偶数 | 回路任选非孤立点；路径必须从奇度点出发 |
| 有向图 | 所有顶点满足 `inDeg === outDeg` | 恰好 1 点 `out - in === 1`，1 点 `in - out === 1`，其余相等 | 回路任选有出边点；路径必须从 `out - in === 1` 出发 |

回头再看哥尼斯堡七桥的 4 块陆地，它们的度数分别是 `3、3、3、5`，足足有 **4 个奇数度顶点**！中间最多允许 0 个或 2 个奇数度顶点当起终点，4 个奇度点注定有两块陆地进得去出不来，所以七桥永远画不出欧拉路径。

## 为什么死胡同会让普通 DFS 栽跟头

知道存在欧拉路径之后，怎么把它真正找出来呢？很多同学上手就写普通 [DFS](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 贪心挑字典序最小的机票往里钻，结果面对开头那 3 张机票 `JFK → KUL`、`JFK → NRT`、`NRT → JFK` 当场就卡死了。

![Hierholzer 让最先卡死的死胡同 KUL 率先出栈垫底，再回头绕完 NRT 环路，翻转后自然归位末尾](../../../../assets/whiteboard/eulerianPath-hierholzer-stack-zh.jpg)

按字母表顺序，`KUL` 排在 `NRT` 前面。要是你从 `JFK` 出发先飞去了 `KUL`，落地一看 `KUL` 一张返程机票都没有，整趟旅行瞬间走进死胡同，手里还死死攥着 `JFK → NRT` 和 `NRT → JFK` 两张废票没用掉！

如果改用暴力回溯把所有机票排列试一遍，遇到几十条互相交织的环路，时间复杂度立刻飙到指数级 $O(E!)$ 超时爆炸。

**Hierholzer 算法只用一个绝妙的后序入栈思路，就在 $O(E)$ 时间内彻底化解了死胡同陷阱。**

它的秘诀特别有画面感。遇到岔路口时不用纠结哪条是死胡同，尽管大胆往前飞，**每飞过一条边就立刻把这张机票撕掉（从邻接表弹出或推进游标）**，防止走回头路。只要当前城市还有没撕的机票就继续往前飞；只有当某个城市**彻底走投无路、一张出票都不剩**时，才把这个城市写进结果本子 `route`，再退回上一个城市检查有没有剩下的环路没飞完。

你看神奇的事情发生了！整张图里真正会最先走投无路的，必然是那个真正的死胡同终点 `KUL`，所以 `KUL` 第一个被写进结果本子的第 `0` 位。接着程序退回到 `JFK`，发现 `JFK` 还有一条环路 `JFK → NRT → JFK` 没飞，于是绕完整个圈子再按后序依次写进本子。等到整趟遍历收尾，把本子里的城市顺序**整体倒过来**，死胡同 `KUL` 刚好稳稳落在全路线末端，完美拼接出 `JFK → NRT → JFK → KUL`！

## 一步步手算 Hierholzer 迭代栈推演

我们把 `JFK → KUL`、`JFK → NRT`、`NRT → JFK` 倒序存进邻接表（让 `pop()` 在 $O(1)$ 内弹出字典序最小的目的地），即 `JFK: [NRT, KUL]`、`NRT: [JFK]`、`KUL: []`，用一个显式栈 `stack` 走一遍完整推演。

| 步骤 | 栈顶城市 | 剩余出边列表 | 执行动作 | 当前 `stack` | 结果本 `route` |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `JFK` | `[NRT, KUL]` | 弹出最小边 `KUL` 压栈 | `[JFK, KUL]` | `[]` |
| 第 2 步 | `KUL` | `[]`（走投无路！） | 弹栈写入 `route` | `[JFK]` | `[KUL]` |
| 第 3 步 | `JFK` | `[NRT]` | 弹出剩余边 `NRT` 压栈 | `[JFK, NRT]` | `[KUL]` |
| 第 4 步 | `NRT` | `[JFK]` | 弹出边 `JFK` 压栈 | `[JFK, NRT, JFK]` | `[KUL]` |
| 第 5 步 | `JFK` | `[]`（出边清空） | 弹栈写入 `route` | `[JFK, NRT]` | `[KUL, JFK]` |
| 第 6 步 | `NRT` | `[]`（出边清空） | 弹栈写入 `route` | `[JFK]` | `[KUL, JFK, NRT]` |
| 第 7 步 | `JFK` | `[]`（出边清空） | 弹栈写入 `route` | `[]` | `[KUL, JFK, NRT, JFK]` |
| 翻转收尾 | — | 全部边已耗尽 | 整体翻转 `route` | `[]` | `[JFK, NRT, JFK, KUL]` |

每一条边只被弹出销毁一次，每个节点进出栈的次数之和等于边数加一。因此如果不需要按字典序排序，Hierholzer 的耗时是纯粹线性的 $O(V + E)$；如果像机票问题一样要求字典序最小，排序邻接表耗时 $O(E \log E)$，整体依然快得飞起。

| 求解算法 | 时间复杂度 | 空间复杂度 | 实战表现 |
| --- | --- | --- | --- |
| 暴力边回溯 DFS | 指数级 $O(E!)$ | $O(E)$ | 多环图极易超时，仅能过极小样例 |
| Fleury 算法（每次判桥避开桥边） | $O(E^2)$ | $O(V + E)$ | 每走一步都要检查桥，大边集明显偏慢 |
| Hierholzer 算法（无排序要求） | $O(V + E)$ | $O(V + E)$ | 严格线性最优，迭代版零爆栈风险 |
| Hierholzer 算法（要求字典序最小） | $O(E \log E)$ | $O(V + E)$ | 倒序排序加末尾 `pop()`，LC 332 标准解 |

## 真实工程里欧拉路径都在干什么

一笔画听起来像益智游戏，可它在生物计算、市政调度和底层硬件制造里帮工程师省下了海量真金白银。

生物信息学里的**基因组短片段拼接（De Bruijn Graph）**是最震撼的应用。基因测序仪一次没法把几十亿长度的 DNA 完整读出来，只能读出一大堆相互重叠的短碱基切片（$k$-mer）。科学家把每个长度为 $k - 1$ 的前缀和后缀画成顶点，把每个完整的 $k$-mer 切片画成一条有向边，拼出整条完整基因序列的难题瞬间等价于在 De Bruijn 图上跑一遍 $O(E)$ 的 Hierholzer 欧拉路径，彻底取代了原本不可解的 NP 难拼接模型。

城市交通与工业巡检里的**环卫扫路车、扫雪车与无人机电力巡线**同样高度依赖欧拉回路。道路清扫车需要把辖区内每一条街道全部清扫一遍且尽量少走空驶回头路；工程上先检查奇度路口，把奇度路口两两配对补齐最短冗余路段（中国邮递员问题）让所有路口全成偶数度，再直接跑 Hierholzer 输出一条零折返清扫路线。

电子设计自动化（EDA）与数控加工里的**芯片版图布线和激光绘图仪路径优化**也在高频调用欧拉路径。激光雕刻机或老式笔式绘图仪抬起笔头空移非常浪费工时，软件会把所有待雕刻线段拆解成最少条数的欧拉路径段，让刀头尽量一气呵成连贯走完。

在安全测试与密码硬件审计里，工程师想用最短的一串按键序列把所有 $k$ 位数字密码全部试遍（也就是 **De Bruijn 序列**，对应 LeetCode 753 破解保险箱），做法就是把所有 $(k - 1)$ 位后缀当顶点、追加一位新数字当有向边，跑出一趟欧拉回路就能把穷举按键长度压到理论极限。

## 欧拉路径和哈密顿路径、拓扑排序怎么分清

图论面试里最常拿来考概念辨析的两个孪生对手，一个是**哈密顿路径**，另一个是 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

欧拉路径和**哈密顿路径（Hamiltonian Path）**名字听着很像，难度却是一个天上一个地下。欧拉路径盯的是**每条边恰好走一次**（允许同一个顶点反复路过），靠度数奇偶和 Hierholzer 在 $O(E)$ 多项式时间就能秒杀；哈密顿路径盯的是**每个顶点恰好走一次**（著名旅行商问题 TSP 的底座），目前没有已知多项式算法，属于 NP 完全难题，点数在 20 以内通常要动用 [状态压缩 DP](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

再看欧拉路径与 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的区别。拓扑排序只服务于严禁出现环路的 [有向无环图（DAG）](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，目标是把所有顶点按依赖先后排成一队；欧拉路径反倒特别欢迎环路，一张满是闭环的有向图照样可以优雅地一笔走完所有边。

## 动手实现度数连通校验与 Hierholzer 迭代构造

下面分两步把欧拉路径的核心工程代码写透。第一段写出严谨的无向图与有向图欧拉存在性判定器，把度数奇偶和连通性两道关一次卡死；第二段实现防爆栈的迭代版 Hierholzer 算法，一口气搞定字典序机票重排和通用有向图欧拉路径。

### 1、先写严谨的无向图与有向图欧拉存在性校验器

很多同学只检查了度数却忘了检查连通性。试想一张图由两个互不相连的独立三角形组成，6 个顶点的度数清一色全都是偶数 `2`，可你绝对没法一笔把两座孤岛画完！所以下面这份校验器先核对度数条件，再从起点做一次遍历确认**所有有边的顶点都落在同一个连通块里**，彻底堵住这个经典暗坑。

#### 💻 无向图与有向图欧拉路径存在性校验器（度数 + 连通性）

<details open>
<summary><b>Python</b></summary>

```python
def classify_undirected_euler(n: int, edges: list[tuple[int, int]]) -> str:
    if not edges:
        return "circuit"
    adj: list[list[int]] = [[] for _ in range(n)]
    deg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
        deg[u] += 1
        deg[v] += 1

    odd = sum(1 for d in deg if d % 2 != 0)
    if odd not in (0, 2):
        return "none"

    start = next(i for i, d in enumerate(deg) if d > 0)
    visited = [False] * n
    stack = [start]
    visited[start] = True
    while stack:
        u = stack.pop()
        for v in adj[u]:
            if not visited[v]:
                visited[v] = True
                stack.append(v)

    if any(deg[i] > 0 and not visited[i] for i in range(n)):
        return "none"
    return "circuit" if odd == 0 else "path"


def classify_directed_euler(n: int, edges: list[tuple[int, int]]) -> str:
    if not edges:
        return "circuit"
    in_deg = [0] * n
    out_deg = [0] * n
    weak_adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        out_deg[u] += 1
        in_deg[v] += 1
        weak_adj[u].append(v)
        weak_adj[v].append(u)

    starts = ends = 0
    for i in range(n):
        diff = out_deg[i] - in_deg[i]
        if diff == 1:
            starts += 1
        elif diff == -1:
            ends += 1
        elif diff != 0:
            return "none"
    if (starts, ends) not in ((0, 0), (1, 1)):
        return "none"

    start = next(i for i in range(n) if in_deg[i] + out_deg[i] > 0)
    visited = [False] * n
    stack = [start]
    visited[start] = True
    while stack:
        u = stack.pop()
        for v in weak_adj[u]:
            if not visited[v]:
                visited[v] = True
                stack.append(v)

    if any(in_deg[i] + out_deg[i] > 0 and not visited[i] for i in range(n)):
        return "none"
    return "circuit" if starts == 0 else "path"


if __name__ == "__main__":
    assert classify_undirected_euler(4, [(0,1),(0,1),(0,2),(0,2),(0,3),(1,3),(2,3)]) == "none"
    assert classify_undirected_euler(6, [(0,1),(1,2),(2,0),(3,4),(4,5),(5,3)]) == "none"
    assert classify_undirected_euler(4, [(0,1),(1,2),(2,0)]) == "circuit"
    assert classify_directed_euler(4, [(0,1),(1,2),(2,0),(0,3)]) == "path"
    print("✅ Eulerian degree & connectivity validator passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function classifyUndirectedEuler(n, edges) {
  if (edges.length === 0) return "circuit";
  const adj = Array.from({ length: n }, () => []);
  const deg = new Array(n).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
    deg[u]++;
    deg[v]++;
  }

  // 1. 统计奇数度顶点个数
  let odd = 0;
  let start = -1;
  for (let i = 0; i < n; i++) {
    if (deg[i] > 0 && start === -1) start = i;
    if (deg[i] % 2 !== 0) odd++;
  }
  if (odd !== 0 && odd !== 2) return "none";

  // 2. 校验所有非孤立顶点处于同一个连通分量
  const visited = new Array(n).fill(false);
  const stack = [start];
  visited[start] = true;
  while (stack.length > 0) {
    const u = stack.pop();
    for (const v of adj[u]) {
      if (!visited[v]) {
        visited[v] = true;
        stack.push(v);
      }
    }
  }
  for (let i = 0; i < n; i++) {
    if (deg[i] > 0 && !visited[i]) return "none";
  }
  return odd === 0 ? "circuit" : "path";
}

function classifyDirectedEuler(n, edges) {
  if (edges.length === 0) return "circuit";
  const inDeg = new Array(n).fill(0);
  const outDeg = new Array(n).fill(0);
  const weakAdj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    outDeg[u]++;
    inDeg[v]++;
    weakAdj[u].push(v);
    weakAdj[v].push(u);
  }

  let startNodes = 0;
  let endNodes = 0;
  let anyActive = -1;
  for (let i = 0; i < n; i++) {
    if (inDeg[i] + outDeg[i] > 0 && anyActive === -1) anyActive = i;
    const diff = outDeg[i] - inDeg[i];
    if (diff === 1) startNodes++;
    else if (diff === -1) endNodes++;
    else if (diff !== 0) return "none";
  }
  if (!((startNodes === 0 && endNodes === 0) || (startNodes === 1 && endNodes === 1))) {
    return "none";
  }

  // 弱连通性检查：所有有边顶点必须连通
  const visited = new Array(n).fill(false);
  const stack = [anyActive];
  visited[anyActive] = true;
  while (stack.length > 0) {
    const u = stack.pop();
    for (const v of weakAdj[u]) {
      if (!visited[v]) {
        visited[v] = true;
        stack.push(v);
      }
    }
  }
  for (let i = 0; i < n; i++) {
    if (inDeg[i] + outDeg[i] > 0 && !visited[i]) return "none";
  }
  return startNodes === 0 ? "circuit" : "path";
}

// 哥尼斯堡七桥（4 陆地 7 桥：4 个奇度点）-> none
const konigsberg = classifyUndirectedEuler(4, [[0,1],[0,1],[0,2],[0,2],[0,3],[1,3],[2,3]]);
// 两个断开的三角形（全偶度但不连通！）-> none
const twoTriangles = classifyUndirectedEuler(6, [[0,1],[1,2],[2,0],[3,4],[4,5],[5,3]]);
// 带孤立点 3 的合法无向回路 (0-1-2-0) -> circuit
const validLoop = classifyUndirectedEuler(4, [[0,1],[1,2],[2,0]]);
// 合法有向欧拉路径 0->1->2->0->3 -> path
const dirPath = classifyDirectedEuler(4, [[0,1],[1,2],[2,0],[0,3]]);

console.log("七桥:", konigsberg, "双断三角:", twoTriangles, "含孤立点回路:", validLoop, "有向路径:", dirPath);

const ok =
  konigsberg === "none" &&
  twoTriangles === "none" &&
  validLoop === "circuit" &&
  dirPath === "path";
console.log(ok ? "✅ 欧拉路径度数与连通性校验自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type EulerKind = "circuit" | "path" | "none";

export function classifyUndirectedEuler(
  n: number,
  edges: [number, number][]
): EulerKind {
  if (edges.length === 0) return "circuit";
  const adj: number[][] = Array.from({ length: n }, () => []);
  const deg = new Int32Array(n);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
    deg[u]++;
    deg[v]++;
  }

  let odd = 0;
  let start = -1;
  for (let i = 0; i < n; i++) {
    if (deg[i] > 0 && start === -1) start = i;
    if (deg[i] % 2 !== 0) odd++;
  }
  if (odd !== 0 && odd !== 2) return "none";

  const visited = new Uint8Array(n);
  const stack: number[] = [start];
  visited[start] = 1;
  while (stack.length > 0) {
    const u = stack.pop()!;
    for (const v of adj[u]) {
      if (!visited[v]) {
        visited[v] = 1;
        stack.push(v);
      }
    }
  }
  for (let i = 0; i < n; i++) {
    if (deg[i] > 0 && !visited[i]) return "none";
  }
  return odd === 0 ? "circuit" : "path";
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class EulerValidator {
    public String classifyUndirected(int n, int[][] edges) {
        if (edges.length == 0) return "circuit";
        List<Integer>[] adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        int[] deg = new int[n];
        for (int[] e : edges) {
            adj[e[0]].add(e[1]);
            adj[e[1]].add(e[0]);
            deg[e[0]]++;
            deg[e[1]]++;
        }
        int odd = 0, start = -1;
        for (int i = 0; i < n; i++) {
            if (deg[i] > 0 && start == -1) start = i;
            if ((deg[i] & 1) == 1) odd++;
        }
        if (odd != 0 && odd != 2) return "none";

        boolean[] vis = new boolean[n];
        Deque<Integer> st = new ArrayDeque<>();
        st.push(start);
        vis[start] = true;
        while (!st.isEmpty()) {
            int u = st.pop();
            for (int v : adj[u]) {
                if (!vis[v]) {
                    vis[v] = true;
                    st.push(v);
                }
            }
        }
        for (int i = 0; i < n; i++) {
            if (deg[i] > 0 && !vis[i]) return "none";
        }
        return odd == 0 ? "circuit" : "path";
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <utility>
#include <vector>

std::string classifyUndirectedEuler(
    int n, const std::vector<std::pair<int, int>>& edges
) {
    if (edges.empty()) return "circuit";
    std::vector<std::vector<int>> adj(n);
    std::vector<int> deg(n, 0);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u);
        deg[u]++;
        deg[v]++;
    }
    int odd = 0, start = -1;
    for (int i = 0; i < n; i++) {
        if (deg[i] > 0 && start == -1) start = i;
        if (deg[i] & 1) odd++;
    }
    if (odd != 0 && odd != 2) return "none";

    std::vector<bool> vis(n, false);
    std::vector<int> st = {start};
    vis[start] = true;
    while (!st.empty()) {
        int u = st.back();
        st.pop_back();
        for (int v : adj[u]) {
            if (!vis[v]) {
                vis[v] = true;
                st.push_back(v);
            }
        }
    }
    for (int i = 0; i < n; i++) {
        if (deg[i] > 0 && !vis[i]) return "none";
    }
    return odd == 0 ? "circuit" : "path";
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func ClassifyUndirectedEuler(n int, edges [][2]int) string {
	if len(edges) == 0 {
		return "circuit"
	}
	adj := make([][]int, n)
	deg := make([]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
		deg[e[0]]++
		deg[e[1]]++
	}
	odd, start := 0, -1
	for i := 0; i < n; i++ {
		if deg[i] > 0 && start == -1 {
			start = i
		}
		if deg[i]%2 != 0 {
			odd++
		}
	}
	if odd != 0 && odd != 2 {
		return "none"
	}

	vis := make([]bool, n)
	stack := []int{start}
	vis[start] = true
	for len(stack) > 0 {
		u := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		for _, v := range adj[u] {
			if !vis[v] {
				vis[v] = true
				stack = append(stack, v)
			}
		}
	}
	for i := 0; i < n; i++ {
		if deg[i] > 0 && !vis[i] {
			return "none"
		}
	}
	if odd == 0 {
		return "circuit"
	}
	return "path"
}
```

</details>


### 2、再写迭代版 Hierholzer 算法（防爆栈 + 字典序最优）

工程里写 Hierholzer 强烈推荐用显式栈做迭代，避免边数达到十万级时把递归栈打穿。对于像 LC 332 这样要求字典序最小的场景，先把每个起点的出边列表按**降序**排好，遍历时直接从数组尾部 `pop()` 拿最小目标，单次删边严格 $O(1)$，绝不能用 `shift()` 引发 $O(E^2)$ 退化。

#### 💻 迭代版 Hierholzer 算法（机票重排 LC 332 与通用有向路径）

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict


def find_itinerary(tickets: list[tuple[str, str]], start: str = "JFK") -> list[str]:
    adj: dict[str, list[str]] = defaultdict(list)
    for src, dst in tickets:
        adj[src].append(dst)
    for dsts in adj.values():
        dsts.sort(reverse=True)

    stack = [start]
    route: list[str] = []
    while stack:
        curr = stack[-1]
        if adj[curr]:
            stack.append(adj[curr].pop())
        else:
            route.append(stack.pop())
    route.reverse()
    return route


if __name__ == "__main__":
    r1 = find_itinerary([("JFK", "KUL"), ("JFK", "NRT"), ("NRT", "JFK")])
    r2 = find_itinerary(
        [("JFK", "SFO"), ("JFK", "ATL"), ("SFO", "ATL"), ("ATL", "JFK"), ("ATL", "SFO")]
    )
    assert r1 == ["JFK", "NRT", "JFK", "KUL"]
    assert r2 == ["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"]
    print("✅ Iterative Hierholzer algorithm passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findItinerary(tickets, start = "JFK") {
  const adj = new Map();
  for (const [from, to] of tickets) {
    if (!adj.has(from)) adj.set(from, []);
    adj.get(from).push(to);
  }
  // 降序排列出边，使 pop() 在 O(1) 内弹出字典序最小的目的地
  for (const list of adj.values()) {
    list.sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
  }

  const stack = [start];
  const route = [];
  while (stack.length > 0) {
    const curr = stack[stack.length - 1];
    const outs = adj.get(curr);
    if (outs && outs.length > 0) {
      stack.push(outs.pop());
    } else {
      // 无出边可走，按后序记录当前节点
      route.push(stack.pop());
    }
  }
  return route.reverse();
}

function findDirectedEulerPath(edges) {
  const adj = new Map();
  const inDeg = new Map();
  const outDeg = new Map();
  for (const [u, v] of edges) {
    if (!adj.has(u)) adj.set(u, []);
    adj.get(u).push(v);
    outDeg.set(u, (outDeg.get(u) || 0) + 1);
    inDeg.set(v, (inDeg.get(v) || 0) + 1);
  }
  // 优先选出度比入度多 1 的起点；若是回路则任选有出边的起点
  let start = edges[0][0];
  for (const [node, out] of outDeg.entries()) {
    if (out - (inDeg.get(node) || 0) === 1) {
      start = node;
      break;
    }
  }

  const stack = [start];
  const nodes = [];
  while (stack.length > 0) {
    const curr = stack[stack.length - 1];
    const outs = adj.get(curr);
    if (outs && outs.length > 0) {
      stack.push(outs.pop());
    } else {
      nodes.push(stack.pop());
    }
  }
  return nodes.reverse();
}

// 案例 1：经典死胡同陷阱 JFK->KUL + 环路 JFK->NRT->JFK
const r1 = findItinerary([["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]]);
// 案例 2：多分支字典序最优行程
const r2 = findItinerary([["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]);
// 案例 3：通用整数有向欧拉路径（类似 LC 2097）
const r3 = findDirectedEulerPath([[5, 1], [4, 5], [11, 9], [9, 4]]);

console.log("死胡同机票行程:", JSON.stringify(r1));
console.log("字典序最优行程:", JSON.stringify(r2));
console.log("有向整数欧拉路径:", JSON.stringify(r3));

const ok =
  JSON.stringify(r1) === JSON.stringify(["JFK", "NRT", "JFK", "KUL"]) &&
  JSON.stringify(r2) === JSON.stringify(["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"]) &&
  JSON.stringify(r3) === JSON.stringify([11, 9, 4, 5, 1]);
console.log(ok ? "✅ 迭代版 Hierholzer 欧拉路径自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function findItinerary(
  tickets: [string, string][],
  start = "JFK"
): string[] {
  const adj = new Map<string, string[]>();
  for (const [from, to] of tickets) {
    const list = adj.get(from) ?? [];
    list.push(to);
    adj.set(from, list);
  }
  for (const list of adj.values()) {
    list.sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
  }

  const stack: string[] = [start];
  const route: string[] = [];
  while (stack.length > 0) {
    const curr = stack[stack.length - 1];
    const outs = adj.get(curr);
    if (outs && outs.length > 0) {
      stack.push(outs.pop()!);
    } else {
      route.push(stack.pop()!);
    }
  }
  return route.reverse();
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class HierholzerItinerary {
    public List<String> findItinerary(List<List<String>> tickets) {
        Map<String, PriorityQueue<String>> adj = new HashMap<>();
        for (List<String> t : tickets) {
            adj.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).offer(t.get(1));
        }

        Deque<String> stack = new ArrayDeque<>();
        LinkedList<String> route = new LinkedList<>();
        stack.push("JFK");

        while (!stack.isEmpty()) {
            String curr = stack.peek();
            PriorityQueue<String> outs = adj.get(curr);
            if (outs != null && !outs.isEmpty()) {
                stack.push(outs.poll());
            } else {
                route.addFirst(stack.pop());
            }
        }
        return route;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

std::vector<std::string> findItinerary(
    const std::vector<std::pair<std::string, std::string>>& tickets
) {
    std::unordered_map<std::string, std::vector<std::string>> adj;
    for (const auto& [src, dst] : tickets) adj[src].push_back(dst);
    for (auto& [_, dsts] : adj) {
        std::sort(dsts.begin(), dsts.end(), std::greater<std::string>());
    }

    std::vector<std::string> st = {"JFK"};
    std::vector<std::string> route;
    while (!st.empty()) {
        auto& outs = adj[st.back()];
        if (!outs.empty()) {
            std::string nxt = outs.back();
            outs.pop_back();
            st.push_back(std::move(nxt));
        } else {
            route.push_back(std::move(st.back()));
            st.pop_back();
        }
    }
    std::reverse(route.begin(), route.end());
    return route;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "sort"

func FindItinerary(tickets [][2]string, start string) []string {
	adj := make(map[string][]string)
	for _, t := range tickets {
		adj[t[0]] = append(adj[t[0]], t[1])
	}
	for k := range adj {
		sort.Slice(adj[k], func(i, j int) bool { return adj[k][i] > adj[k][j] })
	}

	stack := []string{start}
	var route []string
	for len(stack) > 0 {
		curr := stack[len(stack)-1]
		outs := adj[curr]
		if len(outs) > 0 {
			nxt := outs[len(outs)-1]
			adj[curr] = outs[:len(outs)-1]
			stack = append(stack, nxt)
		} else {
			route = append(route, curr)
			stack = stack[:len(stack)-1]
		}
	}
	for l, r := 0, len(route)-1; l < r; l, r = l+1, r-1 {
		route[l], route[r] = route[r], route[l]
	}
	return route
}
```

</details>


点击运行按钮，你能看到面对经典死胡同机票 `JFK → KUL` 与绕圈机票 `JFK → NRT → JFK` 时，迭代栈丝滑输出 `["JFK","NRT","JFK","KUL"]`，同时也能对任意整数有向图（类似 LC 2097 合法重新排列数对）精准挑出 `outDeg - inDeg === 1` 起点并一笔走完。

## 欧拉路径的常见变种与下一步学习路线

掌握有向图 Hierholzer 之后，还有三个高频变种值得放进你的图论武器库。

第一种是**无向图 Hierholzer 的双向删边技巧**。在无向图里走过边 `(u, v)` 后，不仅要删掉 `adj[u]` 里的 `v`，还得同步作废 `adj[v]` 里的 `u`。直接去数组里查找删除会拖慢成 $O(E^2)$，标准做法是给每条无向边编号 `edgeId`，维护一个 `usedEdge` 布尔数组和每个顶点的游标 `head[u]`，扫描时跳过 `usedEdge[id] === true` 的边即可保持严格 $O(V + E)$。

第二种是 **De Bruijn 序列构造（LC 753 破解保险箱）**。把 $k - 1$ 位状态编码成节点，每次拼接 $0 \dots d-1$ 生成有向边，跑一遍欧拉回路就能产出包含全部密码组合的最短字符串。

第三种是**中国邮递员问题（Chinese Postman Problem）**。当一张无向路网存在超过 2 个奇度路口导致无法直接一笔画时，通过给奇度点做最短路最小权完美匹配补上重复通行路段，就能以最小总路程把整张图补全成欧拉回路。

接下来推荐沿着这条路线继续完善你的图论拼图。

第一步可以趁热打铁看看 [有向图基础](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，彻底吃透邻接表边游标优化和显式迭代栈写法。

第二步如果你对刚才对比里提到的「每个顶点恰好走一次」的哈密顿路径和旅行商问题好奇，可以直接进阶阅读 [状态压缩 DP](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会边遍历与点遍历在复杂度上的分水岭。

第三步先在站内重温 [课程表](https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固入度出度统计手感，再直奔下方关联的 LeetCode 332 重新安排行程和 LeetCode 2097 合法重新排列数对，把今天亲手写好的迭代 Hierholzer 模板直接派上战场。

## 配套 LeetCode 真题

- [#332 重新安排行程](https://leetcode.cn/problems/reconstruct-itinerary/) (Hard)
- [#753 破解保险箱](https://leetcode.cn/problems/cracking-the-safe/) (Hard)
- [#2097 合法重新排列数对](https://leetcode.cn/problems/valid-arrangement-of-pairs/) (Hard)

## 常见问题 (FAQ)

**Q: 一笔画判定中，存在完全没有连边的孤立顶点会影响欧拉路径的存在吗？**

不会！欧拉路径关注的是走完「每一条边」，压根儿不要求经过没有任何边的孤立顶点。检验连通性时只需要确认所有度数大于 0（拥有至少一条边）的顶点互相连通即可。

**Q: 为什么 LeetCode 332 重新安排行程用普通 DFS 回溯经常超时，换成 Hierholzer 就 0ms 毫秒过？**

普通回溯一旦撞上死胡同就会撤销大量已走过的环路反复排列重试，最坏情况呈阶乘级复杂度；而 Hierholzer 每条边只删一次绝不反悔，通过后序出栈自动把死胡同安置到终点段，单趟遍历 O(E) 就能锁定全局字典序最优解。

**Q: 欧拉路径和哈密顿路径的核心区别是什么？**

欧拉路径要求「每条边恰好经过一次」，允许同一个顶点走很多次，存在 O(E) 线性判定与构造算法；哈密顿路径要求「每个顶点恰好经过一次」，不要求走完所有边，属于著名的 NP 完全难题，只能靠指数级状态压缩 DP 或启发式搜索求解。

**Q: 在有向图上怎么快速找到 Hierholzer 算法的合法起点？**

先统计每个顶点的出度 outDeg 和入度 inDeg。如果图里存在唯一一个 outDeg[u] - inDeg[u] === 1 的顶点，就必须从这个顶点出发（它是欧拉路径的起点）；如果所有点出入度都相等，说明存在欧拉回路，从任意一个出度大于 0 的顶点出发都能完整兜回原点。

**Q: 如果图里存在重边（同一对城市之间有多张相同机票）或自环，Hierholzer 算法还适用吗？**

完全适用！邻接表里把每张重复机票都存成独立条目，每走一次就弹出消耗一张即可。唯一要注意的是在无向图存在重边时，必须给每条边分配独立编号 edgeId 配合 usedEdge 数组去重，而不能只拿端点对 (u, v) 做哈希键。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

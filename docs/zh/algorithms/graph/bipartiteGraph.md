# 二分图判定与匹配 (Bipartite Graph & Matching)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二分图是一种可以把所有顶点拆进左右两大阵营、且所有边都只横跨在两阵营之间的特殊无向图，阵营内部没有任何直接连线。判断一张图是不是二分图只需要做一趟 O(V + E) 的红蓝双色染色，在阵营分好之后，还可以顺势用匈牙利算法找出两边之间数量最多的一对一最大匹配。

它最突出的特点是结构判定极其高效，一张图是二分图当且仅当图里不存在任何奇数长度的环；而在最大匹配阶段，朴素匈牙利算法最坏复杂度为 O(V · E)，超大规模稠密匹配需要进一步升级到 Hopcroft-Karp 或网络流算法。

网约车司机与乘客派单、招聘平台求职者与面试官撮合、云服务双可用区反亲和隔离以及无线信道防干扰分配，底层都在用到二分图模型。刚接触二分图的同学，最先要记牢的两句直觉就是「红蓝染色撞色等价于遇到奇数环」以及「匈牙利算法的核心就是让已匹配的搭档顺着增广路腾位置」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

![二分图判定与匹配 Whiteboard Diagram](../../../../assets/whiteboard/bipartiteGraph-zh.jpg)

## 给技术沙龙分两桌认清二分图

周末鱼皮在编程导航办了一场线下交流晚宴，包厢里正好摆着一红一蓝两张大圆桌。偏偏报名的同学里有好几对平时老爱在群里杠起来，谁都不想跟对方坐同一张桌子。

如果我们把每位同学画成一个圆点，把「不想坐同桌的冤家」连成一条线，那么能不能把所有人全塞进红蓝两桌且桌内零冲突，就是图论里极其经典的**二分图判定（Bipartite Graph）**。

换一句专业的话讲，只要你能把一张 [无向图](https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的全部顶点分成 $U$ 和 $V$ 两个阵营，让图里**每一条边都严格跨在 $U$ 和 $V$ 之间**，同一阵营内部压根儿没有连线，这张图就是一张名副其实的二分图。

## 红蓝双色染色与奇数环禁区

怎么让程序用最快速度验证一张图能不能拆成红蓝两组呢？答案出乎意料地朴素，就是顺着图做一遍**双色染色**。

![偶数长度 4 元环红蓝完美交替闭合，而 3 元奇数环必然触发同色撞车](../../../../assets/whiteboard/bipartiteGraph-odd-cycle-zh.jpg)

我们准备一个 `color` 数组，用 `0` 代表还没安排座位、`1` 代表分进红桌、`-1` 代表分进蓝桌。随便挑一个还没染色的同学先安排进红桌，紧接着用 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把他所有冤家全塞进蓝桌（颜色取反 `-color[u]`），再把这些蓝桌同学的冤家塞回红桌。

顺着边一层层染下去，只会遇到两种结局。如果某个邻居原本还没染色，咱们直接涂上相反颜色并扔进队列；如果某个邻居早就被涂过色，而且颜色竟然和当前节点**一模一样**，那就抓到死冲突了，说明无论怎么腾挪座位都不可能不撞车，直接返回 `false`。

很多同学会顺手追问一句，什么样的图注定会撞色失败？图论里有一条特别漂亮的充要定理：**一张无向图是二分图，当且仅当图里没有任何奇数长度的环。**

拿最简单的 3 元三角形 `0 - 1 - 2 - 0` 试一下就秒懂。节点 `0` 涂红色，邻居 `1` 必须涂蓝色，邻居 `2` 必须涂红色，可边 `(2, 0)` 把两个红色硬连到了一起，当场冲突。相反，要是碰到 4 元环、6 元环这种偶数环，红蓝红蓝正好完美交替闭合；而没有任何环路的树结构，更是天生百分之百属于二分图。

写染色代码时还有一处新手必踩的坑，千万别只从节点 `0` 启动一次 BFS 就收工！因为输入图可能裂成好几个互不相连的小圈子，必须在外层加一层 `for (let i = 0; i < n; i++)`，只要发现 `color[i] === 0` 就对它所在的连通块再启动一趟染色。

## 手算偶数环与奇数环染色过程

为了看清染色撞色那一瞬间发生了什么，我们把 4 节点正方形 `0-1-2-3-0` 和加上对角线 `(0, 2)` 后的带奇环图放在一起走一遍 BFS 推演。

| 场景与步骤 | 当前出队节点 | 当前颜色 | 扫描邻居与动作 | 此时 `color` 状态 | 判定结果 |
| --- | --- | --- | --- | --- | --- |
| 偶环第 1 步 | 起点 `0` | 红 (`1`) | 给邻居 `1, 3` 染蓝 (`-1`) 入队 | `[1, -1, 0, -1]` | 正常推进 |
| 偶环第 2 步 | 出队 `1` | 蓝 (`-1`) | `0` 已染异色跳过；给 `2` 染红 (`1`) | `[1, -1, 1, -1]` | 正常推进 |
| 偶环第 3 步 | 出队 `3, 2` | 蓝 / 红 | 所有相邻端点颜色均相反 | `[1, -1, 1, -1]` | 偶数环通过，是二分图 |
| 加边 `(0, 2)` 冲突 | 起点 `0` | 红 (`1`) | 给 `1, 2, 3` 全染蓝 (`-1`) | `[1, -1, -1, -1]` | 看似风平浪静 |
| 奇环暴露瞬间 | 出队 `1` | 蓝 (`-1`) | 检查邻居 `2` 发现同为蓝 (`-1`) | `color[1] === color[2]` | 触发奇环 `0-1-2` 冲突，返回 `false` |

整趟染色里每个顶点最多进队一次、每条边最多检查两次，时间复杂度严格锁死在 $O(V + E)$，空间复杂度为 $O(V)$。

## 进阶实战用匈牙利算法求最大匹配

确认图可以拆成左右两个阵营之后，二分图最值钱的重头戏才刚刚开场，那就是**最大匹配（Maximum Bipartite Matching）**。

![匈牙利交错增广路：L1 请求已占用的 R0，触发 L0 让位改配空闲 R1 使总匹配加 1](../../../../assets/whiteboard/bipartiteGraph-hungarian-augment-zh.jpg)

假设左阵营是 3 位来参加面试鸭模拟面试的同学 `L0, L1, L2`，右阵营是 3 位不同方向的技术面试官 `R0, R1, R2`。每位同学和自己方向对口的面试官之间连一条边，同一时间一位面试官只能面一位同学，请问咱们最多能同时凑出几对？

如果你用最朴素的贪心法，按顺序给每位同学随便分一个当前空闲的面试官，很容易陷入局部死胡同。比如 `L0` 可以选 `R0` 或 `R1`，`L1` 只能选 `R0`，`L2` 可以选 `R1` 或 `R2`。如果 `L0` 先把 `R0` 占走了，轮到 `L1` 时发现唯一对口的 `R0` 已经被占，贪心算法直接宣布 `L1` 落单，白白少凑了一对。

**匈牙利算法（Hungarian Algorithm）的核心智慧只有四个字，叫做「协商让位」。**

当 `L1` 看中 `R0` 却发现 `R0` 已经配给了 `L0` 时，算法并不立刻放弃，而是敲敲 `L0` 的门商量一句：「哥们，你手里是不是还有别的备选面试官？要不你挪到 `R1` 去，把 `R0` 让给 `L1` 吧！」

`L0` 回头一瞅，`R1` 正空着呢！于是 `L0` 爽快改配 `R1`，`L1` 顺势拿下 `R0`，总匹配数瞬间从 `1` 涨到了 `2`。在图论里，这条从未匹配点出发、沿着「未匹配边 → 已匹配边 → 未匹配边」交替穿梭并落在另一侧空闲点的链条，就叫做**交错增广路（Augmenting Path）**。每找到一条增广路并把上面的边状态反转，总匹配数必然稳稳加 `1`。

用表格把上面 3 对 3 撮合的完整让位过程走一遍，你会发现代码逻辑几乎就是把这段对话直译出来。

| 轮次 | 当前求配左侧点 | 试探右侧目标 | 是否触发协商让位 | 匹配结果 `match[R]` | 当前总匹配数 |
| --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `L0`（连 `R0, R1`） | 试探 `R0`（空闲） | 直接牵手成功 | `R0←L0` | `1` |
| 第 2 轮 | `L1`（仅连 `R0`） | `R0` 被 `L0` 占着 | 递归问 `L0`，`L0` 改牵空闲的 `R1` | `R0←L1, R1←L0` | `2` |
| 第 3 轮 | `L2`（连 `R1, R2`） | 先试 `R1`（`L0` 无法再挪） | 让位失败，改试下一条边 `R2`（空闲） | `R0←L1, R1←L0, R2←L2` | `3` |

写匈牙利算法时有一处极其关键的细节，**每轮为新的左侧节点寻找增广路时，都必须重置一遍 `visited` 数组**（工程里常用递增时间戳 `stamp` 代替每次 `fill(false)` 清空数组）。这轮标记只用来防止 `L1` 问 `L0`、`L0` 又反过来问 `R0` 陷入死循环；等到下一轮 `L2` 进场时，所有右侧点都可以重新参与协商让位。

## 二分图相关算法复杂度速查

| 算法任务 | 经典解法 | 时间复杂度 | 空间复杂度 | 适用规模与备注 |
| --- | --- | --- | --- | --- |
| 二分图判定 | BFS 或 DFS 双色染色 | $O(V + E)$ | $O(V)$ | 任意大规模图均极快 |
| 无权最大匹配（基础） | 匈牙利算法（DFS 找增广路） | $O(V_L \cdot E)$ | $O(V + E)$ | 代码极短，适合千级节点面试与业务 |
| 无权最大匹配（高速） | Hopcroft-Karp / Dinic 网络流 | $O(E \sqrt{V})$ | $O(V + E)$ | 万级以上大规模匹配引擎首选 |
| 带权最大匹配 | KM 算法或最小费用最大流 | $O(V^3)$ | $O(V^2)$ | 兼顾匹配数量与总权重收益 |

## 真实工程里二分图都在干什么

二分图之所以在面试和工业系统里地位极高，是因为大量现实业务天然就是「供给方」对「需求方」两类异构实体之间的连线。

出行与即时配送里的**司机乘客实时派单**是最典型的落地场景。平台把当前片区空闲的网约车司机放左边、刚发单的乘客放右边，距离在接单半径内的连一条边，先用无权匹配最大化成交单量，再把预估接驾时长和客单价挂到边权上升级成带权最大匹配，几毫秒就能算出整片区域的最优全局派单方案。

在在线教育与招聘平台（包括 [面试鸭](https://www.mianshiya.com) 安排大厂模拟面试官排期）里，**求职者与面试官的日程撮合**也是标准的二分图匹配。一边是求职者可选时段和岗位方向，一边是各位面试官的空闲排班，跑一遍匈牙利算法或带限额的最大流，就能在零时间冲突的前提下安排出最多的面试场次。

在云原生架构与机房容灾里，**反亲和双活分组校验**直接用到了二分图 2-染色。当运维配置了一堆「主备副本绝不能部署在同一机房」的互斥约束时，系统建出冲突图跑一遍 $O(V + E)$ 染色，能瞬间判断只靠双机房能不能彻底隔离所有冲突服务，还能直接输出两套机房的精确部署名单。

在广告投放与无线通信工程里，把曝光广告位和满足定向条件的广告主建成二分图，可以算出单日最大可满足曝光量；而给相邻基站分配互不干扰的 2 组频率信道，同样可以归约成图双色染色问题。

## 二分图和一般图染色、树、网络流怎么分清

新手刷题时最容易在三个交叉点上迷糊，咱们一次捋清。

第一，**2-染色和 3-染色的难度天差地别**。判断一张图能不能用 2 种颜色染出合法方案只要 $O(V + E)$，一旦面试官把圆桌从 2 张改成 3 张（判断能否 3-染色），问题难度会瞬间跃升为著名的 NP 完全问题，再也没有已知的多项式解法。

第二，**树一定是二分图，但二分图不一定是树**。只要把树按层深度的奇偶性交替涂上红蓝两色，父子永远异色，因此任何树天然满足二分图条件；不过二分图允许包含 4 元、6 元等偶数长度的环，所以比树宽泛得多。

第三，**二分图最大匹配与网络最大流本是一家**。如果在二分图左侧添加一个超级源点 `S` 连向所有左点（容量为 `1`），右侧添加一个超级汇点 `T` 让所有右点连向它（容量为 `1`），中间跨阵营的边也给容量 `1`，跑一遍 [Edmonds-Karp 最大流](https://algo.codefather.cn/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 算出来的最大流量，在数值上与匈牙利算法求出的最大匹配完全一致！更棒的是，如果每位面试官一天能接 3 场面试，只需要把 `S` 到该面试官的边容量改成 `3`，网络流立刻通吃一对多限额匹配。关于 BFS 与 DFS 两种遍历方式的选型差异，也可以顺手看一遍 [BFS vs DFS 深度对比](https://algo.codefather.cn/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现 BFS 双色染色与匈牙利最大匹配

下面分两步亲手实现二分图的两大核心算法。第一段写支持多连通块校验且直接返回红蓝分组的 BFS 染色，第二段实现经典的匈牙利协商让位最大匹配。

### 1、BFS 双色染色判定二分图（LC 785 / 886）

注意外层必须循环扫描全部顶点 `0..n-1`，别漏掉不连通的孤立顶点或独立子图。在 JavaScript 标签页点击「运行代码」，可以同时测试合法偶数环、带奇环三角形以及多连通块不连通图。

#### 💻 BFS 红蓝双色染色判定二分图（含分组输出）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


def check_bipartite(
    n: int, edges: list[tuple[int, int]]
) -> tuple[bool, list[int], list[int]]:
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    color = [0] * n
    for start in range(n):
        if color[start] != 0:
            continue
        color[start] = 1
        q = deque([start])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if color[v] == 0:
                    color[v] = -color[u]
                    q.append(v)
                elif color[v] == color[u]:
                    return False, [], []

    red = [i for i in range(n) if color[i] == 1]
    blue = [i for i in range(n) if color[i] == -1]
    return True, red, blue


if __name__ == "__main__":
    ok1, red1, blue1 = check_bipartite(5, [(0, 1), (1, 2), (2, 3), (3, 0)])
    ok2, _, _ = check_bipartite(5, [(0, 1), (2, 3), (3, 4), (4, 2)])
    assert ok1 and len(red1) + len(blue1) == 5
    assert not ok2
    print("✅ BFS bipartite 2-coloring passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function checkBipartite(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  // 0: 未染色, 1: 红组, -1: 蓝组
  const color = new Array(n).fill(0);

  for (let start = 0; start < n; start++) {
    if (color[start] !== 0) continue;
    color[start] = 1;
    const queue = [start];
    let head = 0;

    while (head < queue.length) {
      const u = queue[head++];
      for (const v of adj[u]) {
        if (color[v] === 0) {
          color[v] = -color[u];
          queue.push(v);
        } else if (color[v] === color[u]) {
          // 撞见同色邻居，存在奇数环
          return { isBipartite: false, red: [], blue: [] };
        }
      }
    }
  }

  const red = [];
  const blue = [];
  for (let i = 0; i < n; i++) {
    if (color[i] === 1) red.push(i);
    else blue.push(i);
  }
  return { isBipartite: true, red, blue };
}

// 案例 1：4 节点偶数环 + 孤立点 4（合法二分图）
const r1 = checkBipartite(5, [[0, 1], [1, 2], [2, 3], [3, 0]]);
// 案例 2：不连通子图里暗藏 3 节点奇数环 (2-3-4)
const r2 = checkBipartite(5, [[0, 1], [2, 3], [3, 4], [4, 2]]);

console.log("偶环+孤立点:", JSON.stringify(r1));
console.log("隐藏奇环子图:", JSON.stringify(r2));

const ok =
  r1.isBipartite === true &&
  r1.red.length + r1.blue.length === 5 &&
  r2.isBipartite === false;
console.log(ok ? "✅ BFS 二分图双色染色自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface BipartiteCheckResult {
  isBipartite: boolean;
  red: number[];
  blue: number[];
}

export function checkBipartite(
  n: number,
  edges: [number, number][]
): BipartiteCheckResult {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const color = new Int8Array(n);
  for (let start = 0; start < n; start++) {
    if (color[start] !== 0) continue;
    color[start] = 1;
    const queue: number[] = [start];
    let head = 0;

    while (head < queue.length) {
      const u = queue[head++];
      for (const v of adj[u]) {
        if (color[v] === 0) {
          color[v] = -color[u];
          queue.push(v);
        } else if (color[v] === color[u]) {
          return { isBipartite: false, red: [], blue: [] };
        }
      }
    }
  }

  const red: number[] = [];
  const blue: number[] = [];
  for (let i = 0; i < n; i++) {
    if (color[i] === 1) red.push(i);
    else blue.push(i);
  }
  return { isBipartite: true, red, blue };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BipartiteChecker {
    public boolean isBipartite(int n, int[][] edges) {
        List<Integer>[] adj = new ArrayList[n];
        for (int i = 0; i < n; i++) adj[i] = new ArrayList<>();
        for (int[] e : edges) {
            adj[e[0]].add(e[1]);
            adj[e[1]].add(e[0]);
        }

        int[] color = new int[n];
        ArrayDeque<Integer> q = new ArrayDeque<>();
        for (int start = 0; start < n; start++) {
            if (color[start] != 0) continue;
            color[start] = 1;
            q.offer(start);
            while (!q.isEmpty()) {
                int u = q.poll();
                for (int v : adj[u]) {
                    if (color[v] == 0) {
                        color[v] = -color[u];
                        q.offer(v);
                    } else if (color[v] == color[u]) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <queue>
#include <utility>
#include <vector>

bool isBipartite(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    std::vector<int> color(n, 0);
    std::queue<int> q;
    for (int start = 0; start < n; start++) {
        if (color[start] != 0) continue;
        color[start] = 1;
        q.push(start);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : adj[u]) {
                if (color[v] == 0) {
                    color[v] = -color[u];
                    q.push(v);
                } else if (color[v] == color[u]) {
                    return false;
                }
            }
        }
    }
    return true;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func IsBipartite(n int, edges [][2]int) bool {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}

	color := make([]int, n)
	for start := 0; start < n; start++ {
		if color[start] != 0 {
			continue
		}
		color[start] = 1
		queue := []int{start}
		for len(queue) > 0 {
			u := queue[0]
			queue = queue[1:]
			for _, v := range adj[u] {
				if color[v] == 0 {
					color[v] = -color[u]
					queue = append(queue, v)
				} else if color[v] == color[u] {
					return false
				}
			}
		}
	}
	return true
}
```

</details>


### 2、匈牙利算法求解二分图最大匹配

下面这段代码用极简的递归 `augment(u)` 写清了「空闲就牵手、被占就协商让位」的增广路逻辑，并用时间戳 `stamp` 代替反复创建清空 `visited` 数组来降低常数开销。

#### 💻 匈牙利算法求二分图最大匹配（时间戳优化版）

<details open>
<summary><b>Python</b></summary>

```python
def max_bipartite_matching(
    left_count: int, right_count: int, adj: list[list[int]]
) -> tuple[int, list[tuple[int, int]]]:
    match_right = [-1] * right_count
    seen_stamp = [0] * right_count
    stamp = 0

    def augment(u: int) -> bool:
        for r in adj[u]:
            if seen_stamp[r] == stamp:
                continue
            seen_stamp[r] = stamp
            if match_right[r] == -1 or augment(match_right[r]):
                match_right[r] = u
                return True
        return False

    matched = 0
    for u in range(left_count):
        stamp += 1
        if augment(u):
            matched += 1

    pairs = sorted((u, r) for r, u in enumerate(match_right) if u != -1)
    return matched, pairs


if __name__ == "__main__":
    m1, p1 = max_bipartite_matching(3, 3, [[0, 1], [0], [1, 2]])
    m2, _ = max_bipartite_matching(3, 2, [[0], [0], [0]])
    assert m1 == 3 and p1 == [(0, 1), (1, 0), (2, 2)]
    assert m2 == 1
    print("✅ Hungarian maximum matching passed")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxBipartiteMatching(leftCount, rightCount, adj) {
  // matchRight[r] 记录右侧节点 r 当前配对的左侧节点编号，-1 表示空闲
  const matchRight = new Array(rightCount).fill(-1);
  // 用递增时间戳代替每轮清空 visited 数组
  const seenStamp = new Array(rightCount).fill(0);
  let stamp = 0;

  function augment(u) {
    for (const r of adj[u]) {
      if (seenStamp[r] === stamp) continue;
      seenStamp[r] = stamp;

      // 右侧空闲，或者当前占用者能顺着增广路腾出位置
      if (matchRight[r] === -1 || augment(matchRight[r])) {
        matchRight[r] = u;
        return true;
      }
    }
    return false;
  }

  let matched = 0;
  for (let u = 0; u < leftCount; u++) {
    stamp++;
    if (augment(u)) matched++;
  }

  const pairs = [];
  for (let r = 0; r < rightCount; r++) {
    if (matchRight[r] !== -1) pairs.push([matchRight[r], r]);
  }
  pairs.sort((a, b) => a[0] - b[0]);
  return { matched, pairs };
}

// 3 位求职者匹配 3 位面试官：L0->[R0,R1], L1->[R0], L2->[R1,R2]
const r1 = maxBipartiteMatching(3, 3, [[0, 1], [0], [1, 2]]);
// 冲突拥挤案例：3 位求职者全部只匹配 R0，最多只能配成 1 对
const r2 = maxBipartiteMatching(3, 2, [[0], [0], [0]]);

console.log("协商让位结果:", r1.matched, "配对:", JSON.stringify(r1.pairs));
console.log("瓶颈约束结果:", r2.matched, "配对:", JSON.stringify(r2.pairs));

const ok =
  r1.matched === 3 &&
  JSON.stringify(r1.pairs) === "[[0,1],[1,0],[2,2]]" &&
  r2.matched === 1;
console.log(ok ? "✅ 匈牙利最大匹配算法自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface MatchingResult {
  matched: number;
  pairs: [number, number][];
}

export function maxBipartiteMatching(
  leftCount: number,
  rightCount: number,
  adj: number[][]
): MatchingResult {
  const matchRight = new Int32Array(rightCount).fill(-1);
  const seenStamp = new Int32Array(rightCount);
  let stamp = 0;

  function augment(u: number): boolean {
    for (const r of adj[u]) {
      if (seenStamp[r] === stamp) continue;
      seenStamp[r] = stamp;
      if (matchRight[r] === -1 || augment(matchRight[r])) {
        matchRight[r] = u;
        return true;
      }
    }
    return false;
  }

  let matched = 0;
  for (let u = 0; u < leftCount; u++) {
    stamp++;
    if (augment(u)) matched++;
  }

  const pairs: [number, number][] = [];
  for (let r = 0; r < rightCount; r++) {
    if (matchRight[r] !== -1) pairs.push([matchRight[r], r]);
  }
  pairs.sort((a, b) => a[0] - b[0]);
  return { matched, pairs };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class HungarianMatching {
    private int[] matchRight;
    private int[] seenStamp;
    private int stamp = 0;
    private List<Integer>[] adj;

    public int maxMatching(int leftCount, int rightCount, List<Integer>[] adj) {
        this.adj = adj;
        this.matchRight = new int[rightCount];
        Arrays.fill(matchRight, -1);
        this.seenStamp = new int[rightCount];

        int matched = 0;
        for (int u = 0; u < leftCount; u++) {
            stamp++;
            if (augment(u)) matched++;
        }
        return matched;
    }

    private boolean augment(int u) {
        for (int r : adj[u]) {
            if (seenStamp[r] == stamp) continue;
            seenStamp[r] = stamp;
            if (matchRight[r] == -1 || augment(matchRight[r])) {
                matchRight[r] = u;
                return true;
            }
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int maxBipartiteMatching(
    int leftCount, int rightCount, const std::vector<std::vector<int>>& adj
) {
    std::vector<int> matchRight(rightCount, -1);
    std::vector<int> seenStamp(rightCount, 0);
    int stamp = 0;

    auto augment = [&](auto& self, int u) -> bool {
        for (int r : adj[u]) {
            if (seenStamp[r] == stamp) continue;
            seenStamp[r] = stamp;
            if (matchRight[r] == -1 || self(self, matchRight[r])) {
                matchRight[r] = u;
                return true;
            }
        }
        return false;
    };

    int matched = 0;
    for (int u = 0; u < leftCount; u++) {
        stamp++;
        if (augment(augment, u)) matched++;
    }
    return matched;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func MaxBipartiteMatching(leftCount, rightCount int, adj [][]int) int {
	matchRight := make([]int, rightCount)
	for i := range matchRight {
		matchRight[i] = -1
	}
	seenStamp := make([]int, rightCount)
	stamp := 0

	var augment func(u int) bool
	augment = func(u int) bool {
		for _, r := range adj[u] {
			if seenStamp[r] == stamp {
				continue
			}
			seenStamp[r] = stamp
			if matchRight[r] == -1 || augment(matchRight[r]) {
				matchRight[r] = u
				return true
			}
		}
		return false
	}

	matched := 0
	for u := 0; u < leftCount; u++ {
		stamp++
		if augment(u) {
			matched++
		}
	}
	return matched
}
```

</details>


点击运行按钮，你能亲眼看到 `L1` 请求被占的 `R0` 后，触发 `L0` 顺滑改签 `R1`，把总匹配数一路推到满分 `3` 对。

## 二分图的经典延伸定理与下一步学习路线

吃透判定与匈牙利匹配后，二分图还有三条在算法竞赛和系统建模里极其惊艳的延伸定理。

第一条是 **König 最小点覆盖定理**。在任意二分图里，「选出最少数量的顶点去盖住全部边（最小点覆盖）」的数量，严格等于「最大匹配数」；反过来，「选出最多互不相连的顶点（最大独立集，例如 LC 1349 考场防作弊最多坐多少人）」，数量正好等于 `总顶点数 - 最大匹配数`。

第二条是 **Hopcroft-Karp 高速匹配算法**。匈牙利算法每次只找一条增广路，而 Hopcroft-Karp 先用一趟 BFS 按层找出所有最短增广路，再用多路 DFS 一口气同时增广，把时间复杂度从 $O(V \cdot E)$ 压到 $O(E \sqrt{V})$。

第三条是 **KM 算法（Kuhn-Munkres）与最小费用最大流**。当匹配不再只看「能凑多少对」，还要求「总评分最高或总接驾距离最短」时，带权二分图匹配就会派上大用场。

接下来建议沿着这条路线趁热打铁继续升级。

第一步立刻进阶到 [Ford-Fulkerson 最大流](https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [Edmonds-Karp 最大流](https://algo.codefather.cn/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把今天看到的「增广路反转」直觉升级成完整的残量网络与反向退流边体系。

第二步顺手重温 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，巩固双色染色在网格和图遍历里的通用写法。

第三步先在站内刷一道 [岛屿数量](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟多连通块外层循环遍历，再去攻克下方关联的 LeetCode 785 判断二分图和 LeetCode 886 可能的二分法，把二分图染色模板彻底敲进肌肉记忆。

## 配套 LeetCode 真题

- [#785 判断二分图](https://leetcode.cn/problems/is-graph-bipartite/) (Medium)
- [#886 可能的二分法](https://leetcode.cn/problems/possible-bipartition/) (Medium)
- [#1820 最多邀请的个数](https://leetcode.cn/problems/maximum-number-of-accepted-invitations/) (Medium)
- [#1349 参加考试的最大学生数](https://leetcode.cn/problems/maximum-students-taking-exam/) (Hard)

## 常见问题 (FAQ)

**Q: 判断二分图用 BFS 和用 DFS 有什么区别，面试推荐哪一种？**

两者时间复杂度都是 O(V + E)，空间也都是 O(V)。BFS 队列写法不用担心长链图递归爆栈，且按层红蓝交替非常符合人类直觉；DFS 递归代码略短几行。实际面试和工程里更推荐 BFS，稳健性更高。

**Q: 如果图里有完全孤立的顶点（一条边都没有），它还算二分图吗？**

算！孤立顶点和谁都不冲突，分到红组或蓝组都完全合法。只要全图每一条真实存在的边两端颜色不同就满足二分图定义，所以零条边的空图也天然是二分图。

**Q: 匈牙利算法的时间复杂度为什么是 O(V · E)？实际运行会这么慢吗？**

算法对左侧的每个顶点最多发动一次增广 DFS，单次 DFS 最坏会扫遍全图的 E 条边，因此理论上界是 O(V_L · E)。不过在实际随机或稀疏业务图里，大多数点一两步就能碰到空闲槽位，实际耗时远低于理论最坏值；只有面对万级节点稠密对抗图时才需要切换 O(E√V) 的 Hopcroft-Karp 或 Dinic。

**Q: 二分图最大匹配、最小点覆盖和最大独立集之间有什么换算公式？**

根据著名的 König 定理，在任意二分图里，最小点覆盖数严格等于最大匹配数 M；而最大独立集（互不相邻的最多顶点数）正好与最小点覆盖互补，等于总顶点数 V 减去最大匹配数 M。这套公式能把不少看似棘手的棋盘放子、考场排座题瞬间转化成标准匹配。

**Q: 如果不仅要凑出最多配对，每条配对边还带有不同权重收益怎么办？**

无权匈牙利算法只管配对数量不管权重，一旦引入边权（例如派单距离越短越好或收益越高越好），就需要升级成带顶标的 KM（Kuhn-Munkres）算法（O(V³)），或者直接把问题建造成带费用权重的网络图交给最小费用最大流（MCMF）求解。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

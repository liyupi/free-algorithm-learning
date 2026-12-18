# 拓扑排序 (Topological Sort)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

拓扑排序（Topological Sort）是把一张有向无环图（DAG）里的所有顶点排成一条线性序列的算法，保证图里每一条有向依赖边 `u → v`，起点 `u` 都稳稳排在终点 `v` 前面。它最常用的两大实现套路分别是基于入度剥洋葱的 Kahn 广度优先算法和基于三色标记的 DFS 后序逆转法。

它的突出特点是时间复杂度只需线性 $O(V + E)$，同时自带「有向环检测」能力。只要图里暗藏互相依赖的死循环，算法立刻能精准拦截并报错，而且合法的拓扑序列往往不止一种。

前端与后端的包依赖安装（npm、Maven、Cargo）、大数据任务流调度（Airflow、GitHub Actions）、电子表格公式重算引擎以及编程导航学习路线编排，底层都在运行拓扑排序。

刚开始学拓扑排序的同学，最先记住的核心直觉就是「谁没有前置依赖（入度为 0），谁就先上场；做完它之后把下游节点的入度减一，再挑下一批入度归零的节点」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

![拓扑排序 Whiteboard Diagram](../../../../assets/whiteboard/topologicalSort-zh.jpg)

## 排一份不冲突的编程学习路线

鱼皮最近在给 [编程导航](https://www.codefather.cn) 整理一套后端全栈学习路线，里面一共有 `6` 门课。想学 `2` 号课「MySQL 数据库」，必须先学 `0` 号课「编程基础」和 `1` 号课「计算机网络」；想学 `4` 号课「Spring Boot 项目实战」，必须先搞定 `2` 号课和 `3` 号课「Linux 运维」。

把所有「先学 A、再学 B」的关系画成一根根带箭头的单向连线，我们手里就拿到了一张依赖有向图。现在需要把这 `6` 门课排成一张线性课表，确保同学从头学到尾，每打开一门新课之前，它的全部前置课程都已经学完。

这套**顺着有向依赖排定合法先后顺序**的方法，就是大名鼎鼎的**拓扑排序（Topological Sort）**。

注意一个极其关键的前提，**拓扑排序只存在于[有向无环图（DAG）](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)里**。假设有人不小心在课表里写成了「学 A 必须先学 B，学 B 又必须先学 A」，两人互相卡脖子形成有向环，那任何人类或计算机都排不出合法学习顺序。从数学上讲，「一张有向图存在拓扑序列」和「这张有向图没有环」互为充分必要条件。

而且拓扑排序的结果通常**并不唯一**。像上面那套课表里，`0` 号课和 `1` 号课都没有任何前置依赖，你先学 `0` 再学 `1`，或者先学 `1` 再学 `0`，全都完全合法。

## Kahn 入度剥洋葱法一步步怎么跑

理解拓扑排序最符合人类直觉的办法，是 **Kahn 算法（基于 BFS 与入度数组）**。

![Kahn 算法逐层剥离入度为 0 的节点入队，环内节点入度永不归零触发判环](../../../../assets/whiteboard/topologicalSort-kahn-peeling-zh.jpg)

在有向图里，一个顶点的**入度（In-degree）**指的就是「有多少根箭头直接指着它」，翻译成人话就是「这门课还有多少门前置课没学完」。

顺着这个意思往下推，整套算法只要四步就能说透。

1. 先遍历所有有向边，统计出每个顶点的初始入度 `indegree[v]`。
2. 扫一遍所有顶点，把所有 `indegree === 0`（没有任何前置约束）的顶点统统推进队列。
3. 每次从队头弹出一个顶点 `u` 放进结果序列，代表这门课已经修完；接着顺着 `u` 的所有出边 `u → v`，把邻居 `v` 的入度减 `1`。一旦某个邻居的入度刚好跌到 `0`，说明它的前置课全清零了，立刻把它推进队列。
4. 队列清空后清点结果长度。如果结果收齐了全部 `V` 个顶点，恭喜你拿到合法拓扑序；如果结果长度小于 `V`，说明剩下的顶点互相牵制、入度永远降不到 `0`，图里铁定藏着有向环！

我们拿一张 `6` 节点课程依赖图现场走一遍 Kahn 算法。依赖边为 `0 → 2`、`1 → 2`、`1 → 3`、`2 → 4`、`3 → 4`、`4 → 5`，初始入度数组为 `[0, 0, 2, 1, 2, 1]`。

| 步骤 | 队头弹出节点 | 入度减一的邻居 | 新归零入队的节点 | 当前入度数组 `[0..5]` | 已排出拓扑序 |
| --- | --- | --- | --- | --- | --- |
| 初始化 | 无 | 统计初始入度 | `0, 1` | `[0, 0, 2, 1, 2, 1]` | `[]` |
| 第 1 步 | `0` | `indeg[2]: 2 → 1` | 无 | `[0, 0, 1, 1, 2, 1]` | `[0]` |
| 第 2 步 | `1` | `indeg[2]: 1 → 0`，`indeg[3]: 1 → 0` | `2, 3` | `[0, 0, 0, 0, 2, 1]` | `[0, 1]` |
| 第 3 步 | `2` | `indeg[4]: 2 → 1` | 无 | `[0, 0, 0, 0, 1, 1]` | `[0, 1, 2]` |
| 第 4 步 | `3` | `indeg[4]: 1 → 0` | `4` | `[0, 0, 0, 0, 0, 1]` | `[0, 1, 2, 3]` |
| 第 5 步 | `4` | `indeg[5]: 1 → 0` | `5` | `[0, 0, 0, 0, 0, 0]` | `[0, 1, 2, 3, 4]` |
| 第 6 步 | `5` | 无出边 | 无 | `[0, 0, 0, 0, 0, 0]` | `[0, 1, 2, 3, 4, 5]` |

你看，整个过程就像剥洋葱一样，一层一层把入度为 `0` 的最外圈剥下来，直到整张图拆得干干净净。如果图里多了一条反指边 `5 → 2`，那么 `2、4、5` 的入度永远至少是 `1`，队列弹完 `0、1、3` 就会提前干涸，结果只有 `3` 个点小于 `6`，环路当场现形。

## 为什么 DFS 后序逆转也能排出拓扑序

面试官经常在写完 Kahn 算法后顺手追问，如果改用 [深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 来做拓扑排序，怎么保证顺序不乱、还能揪出有向环？

![有向图 DFS 三色状态精准区分合法菱形汇聚（黑）与返祖成环（灰）并后序反转](../../../../assets/whiteboard/topologicalSort-dfs-3color-zh.jpg)

DFS 方案只需要抓住两个巧思。

第一个巧思是**后序追加再反转**。在一条依赖边 `u → v` 上，只要从 `u` 深度优先钻下去，程序必须先把下游的 `v` 以及 `v` 后面所有依赖统统递归收工，才会轮到 `u` 离开递归函数。因此，如果我们在节点「即将退出递归」的那一刻（也就是后序位置）把它压进列表，下游节点 `v` 一定会比上游节点 `u` 更早进列表。全部节点跑完后，把整张列表**首尾反转**，上游 `u` 就稳稳排到了下游 `v` 的前面！

第二个巧思是**三色状态判环**。普通无向图判环只要两色（访问过和没访问过），但在有向图里碰到「以前早就走完的节点」完全合法（比如上面菱形结构里的 `0 → 2` 和 `1 → 2`，两条路汇聚到 `2` 根本不是环！）。所以有向图必须给每个节点维护三种状态。

- 状态 `0`（白色）代表从未访问过。
- 状态 `1`（灰色）代表正在当前递归调用栈上，还没退出。
- 状态 `2`（黑色）代表它和它下游的所有分支都已经彻底探完退出。

在遍历 `u` 的邻居 `v` 时，只要撞见 `color[v] === 1`，说明我们从 `u` 顺着箭头一路往下走，竟然拐回到了自己正在脚踩着的祖先节点 `v` 上，这就抓到了一条铁证如山的**返祖边（Back Edge）**，直接实锤存在有向环！

把两种经典实现和字典序增强版放在一张表里对比，选型思路瞬间清晰。

| 实现策略 | 核心数据结构 | 时间复杂度 | 空间复杂度 | 判环方式与特色优势 |
| --- | --- | --- | --- | --- |
| Kahn 算法（BFS） | 入度数组 + 普通队列 | $O(V + E)$ | $O(V)$ | 靠 `output.length < V` 判环，天然支持按「并行波次」分层统计 |
| DFS 后序逆转 | 三色状态数组 + 递归栈 | $O(V + E)$ | $O(V)$ | 靠撞见灰色节点判环，不用预统计入度，可轻松打印具体环路径 |
| 字典序最小 Kahn | 入度数组 + 最小堆 | $O((V + E) \log V)$ | $O(V)$ | 把队列换成[优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，有多个可选点时总挑编号最小的 |

## 真实工程里拓扑排序都在干什么

但凡一个系统里存在「先干 A、才能干 B」的前后约束，背后十有八九藏着拓扑排序。

第一个开发者天天都在用的场景是**包管理器与构建编译系统**。当你敲下 `pnpm install`、`cargo build`、`mvn package` 或者启动 Webpack / Vite 打包模块时，构建工具会把成百上千个包和源码文件解析成依赖 DAG，先跑拓扑排序确认没有循环引用，再按从底向上的安全顺序依次编译与加载模块；一旦出现循环依赖，构建器直接报出循环链路提醒开发者解耦。

第二个大厂基建场景是**数据流水线与 CI/CD 工作流编排**。像 Apache Airflow、DolphinScheduler 以及 GitHub Actions 里的 `needs` 字段，允许工程师把数十个 ETL 清洗任务、模型训练任务和上线测试任务连成一张 DAG。调度器每天都在跑 Kahn 拓扑排序，而且顺手把同一轮入度同时归零的节点分进同一批并行执行，把总流水线耗时压到临界路径极限。

第三个非常巧妙的场景是**电子表格公式重算引擎**。在 Excel、飞书表格或者 Google Sheets 里，如果 `C1 = A1 + B1`、`D1 = C1 * 2`，当你修改 `A1` 的数值时，前端引擎绝不会傻傻按行号重算，而是顺着受影响的单元格依赖图做一次局部拓扑排序，按正确次序一口气刷完所有下游公式；如果你手误在 `A1` 里写了 `=D1 + 1`，引擎立刻靠判环弹出「循环引用警告」。

第四个贴近日常业务的场景是**在线课程体系校验与微服务灰度发布**。在 [面试鸭](https://www.mianshiya.com) 与编程导航规划前置知识图谱，或者运维平台编排「先起配置中心 → 再起数据库中间件 → 再起核心网关 → 最终起业务服务」的启动顺序时，底层都靠拓扑排序把复杂网状依赖理顺成稳妥的执行清单。

## 拓扑排序和普通 BFS、强连通分量怎么分清

不少新手容易把 Kahn 拓扑排序和普通 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 混成一件事，因为两者都用了队列和邻居遍历。它们的本质区别在于**入队条件完全不同**。普通 BFS 是「只要邻居还没访问过就立刻入队」，根本不关心这个邻居还有没有别的父节点没走完；而 Kahn 拓扑排序严格规定「必须等这个邻居的所有前驱节点全部消化完毕、入度彻底归零，才放它入队」。想复习队列遍历和递归遍历的基础差异，可以看一遍 [BFS vs DFS 深度对比](https://algo.codefather.cn/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

另外，如果业务图里天然允许存在环路（比如历史遗留微服务里 A 调 B、B 又调 A），直接跑拓扑排序就会失败。这时标准工程解法是先用 [强连通分量（Kosaraju）](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把互相循环依赖的一团节点打包「缩点」成一个超级节点，把整张含环图变成无环的缩点 DAG，再去跑拓扑排序和 DAG 动态规划。

## 动手实现 Kahn 基础版与 DFS 含并行波次版

下面两套递进式多语言代码工坊带你把拓扑排序写扎实。第一套写面试出镜率最高的 Kahn 广搜入度版（覆盖无环排序与有环拦截）；第二套升级成工程实战双件套，同时给出 DFS 三色后序逆转版和基于 DAG 拓扑序的「并行最短完成时间（关键路径）」计算器。

### 1、Kahn 入度队列版与有向环拦截

写 Kahn 代码时记住一个小细节，JavaScript 和 Python 里不要用 `array.shift()` 或 `list.pop(0)` 模拟队列，否则每次出队都会触发 $O(V)$ 数组整体搬移，改用游标指针 `head++` 或 `collections.deque` 才能保住严格 $O(V + E)$。

#### 💻 Kahn 算法（入度数组 + 队列剥洋葱与环检测）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def topological_sort_kahn(n: int, edges: list[tuple[int, int]]) -> tuple[list[int], bool]:
    adj: list[list[int]] = [[] for _ in range(n)]
    indegree = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indegree[v] += 1

    q = deque(i for i in range(n) if indegree[i] == 0)
    order: list[int] = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)

    has_cycle = len(order) < n
    return ([] if has_cycle else order), has_cycle


if __name__ == "__main__":
    edges = [(0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (4, 5)]
    order, cyc = topological_sort_kahn(6, edges)
    assert not cyc and len(order) == 6
    _, cyc2 = topological_sort_kahn(6, edges + [(5, 2)])
    assert cyc2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function topologicalSortKahn(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const indegree = new Array(n).fill(0);

  for (const [u, v] of edges) {
    adj[u].push(v);
    indegree[v]++;
  }

  // 使用数组 + 头指针 head 避免 shift() 带来的 O(n) 开销
  const queue = [];
  for (let i = 0; i < n; i++) {
    if (indegree[i] === 0) queue.push(i);
  }

  const order = [];
  let head = 0;
  while (head < queue.length) {
    const u = queue[head++];
    order.push(u);
    for (const v of adj[u]) {
      indegree[v]--;
      if (indegree[v] === 0) queue.push(v);
    }
  }

  const hasCycle = order.length < n;
  return { order: hasCycle ? [] : order, hasCycle };
}

// 1. 合法的 6 门课程 DAG
const dagRes = topologicalSortKahn(6, [
  [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5],
]);
if (dagRes.hasCycle || dagRes.order.length !== 6) {
  throw new Error("DAG should produce a valid 6-node order");
}
const pos = new Map(dagRes.order.map((v, idx) => [v, idx]));
for (const [u, v] of [[0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]]) {
  if (pos.get(u) >= pos.get(v)) throw new Error("Edge ordering violated");
}

// 2. 注入环边 5 -> 2，验证准确拦环
const cyclicRes = topologicalSortKahn(6, [
  [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5], [5, 2],
]);
if (!cyclicRes.hasCycle) throw new Error("Failed to detect directed cycle");

console.log("合法拓扑序:", dagRes.order.join(" -> "));
console.log("含环图检测 hasCycle:", cyclicRes.hasCycle);
console.log("✅ topo-kahn self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface TopoResult {
  order: number[];
  hasCycle: boolean;
}

export function topologicalSortKahn(
  n: number,
  edges: Array<[number, number]>
): TopoResult {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const indegree = new Array<number>(n).fill(0);

  for (const [u, v] of edges) {
    adj[u].push(v);
    indegree[v]++;
  }

  const queue: number[] = [];
  for (let i = 0; i < n; i++) {
    if (indegree[i] === 0) queue.push(i);
  }

  const order: number[] = [];
  let head = 0;
  while (head < queue.length) {
    const u = queue[head++];
    order.push(u);
    for (const v of adj[u]) {
      if (--indegree[v] === 0) queue.push(v);
    }
  }

  const hasCycle = order.length < n;
  return { order: hasCycle ? [] : order, hasCycle };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TopologicalSortKahn {
    public static int[] sort(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indegree = new int[n];

        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            indegree[e[1]]++;
        }

        Deque<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) queue.offer(i);
        }

        int[] order = new int[n];
        int idx = 0;
        while (!queue.isEmpty()) {
            int u = queue.poll();
            order[idx++] = u;
            for (int v : adj.get(u)) {
                if (--indegree[v] == 0) queue.offer(v);
            }
        }
        return idx == n ? order : new int[0];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <queue>

std::vector<int> topologicalSortKahn(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    std::vector<int> indegree(n, 0);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        indegree[v]++;
    }

    std::queue<int> q;
    for (int i = 0; i < n; ++i) {
        if (indegree[i] == 0) q.push(i);
    }

    std::vector<int> order;
    order.reserve(n);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indegree[v] == 0) q.push(v);
        }
    }
    return (int)order.size() == n ? order : std::vector<int>{};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func TopologicalSortKahn(n int, edges [][2]int) ([]int, bool) {
	adj := make([][]int, n)
	indegree := make([]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		indegree[v]++
	}

	queue := make([]int, 0, n)
	for i := 0; i < n; i++ {
		if indegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	order := make([]int, 0, n)
	for head := 0; head < len(queue); head++ {
		u := queue[head]
		order = append(order, u)
		for _, v := range adj[u] {
			indegree[v]--
			if indegree[v] == 0 {
				queue = append(queue, v)
			}
		}
	}

	if len(order) < n {
		return nil, true
	}
	return order, false
}
```

</details>


### 2、升级 DFS 三色判环与 DAG 关键路径调度

在工程项目排期（也是 LeetCode 2050 并行课程 III 的核心模型）里，每个任务不仅有前置依赖，还带有各自耗时 `duration[i]`。如果把每个节点的最早完成时间 `earliest[v]` 顺着拓扑序递推，只要一句 `earliest[v] = max(earliest[v], earliest[u] + duration[v])`，就能在 $O(V + E)$ 线性时间内算出整条项目的最短完工周期！

#### 💻 DFS 三色判环后序逆转 + DAG 并行最短工期（关键路径）

<details open>
<summary><b>Python</b></summary>

```python
def topological_sort_dfs(n: int, edges: list[tuple[int, int]]) -> tuple[list[int], bool]:
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)

    color = [0] * n  # 0=white, 1=gray, 2=black
    post: list[int] = []
    has_cycle = False

    def dfs(u: int) -> None:
        nonlocal has_cycle
        color[u] = 1
        for v in adj[u]:
            if color[v] == 1:
                has_cycle = True
                return
            if color[v] == 0:
                dfs(v)
                if has_cycle:
                    return
        color[u] = 2
        post.append(u)

    for i in range(n):
        if color[i] == 0:
            dfs(i)
            if has_cycle:
                return [], True
    post.reverse()
    return post, False


def min_completion_time(n: int, edges: list[tuple[int, int]], duration: list[int]) -> int:
    order, cyc = topological_sort_dfs(n, edges)
    if cyc:
        return -1
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
    finish = duration[:]
    for u in order:
        for v in adj[u]:
            finish[v] = max(finish[v], finish[u] + duration[v])
    return max(finish)


if __name__ == "__main__":
    es = [(0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (4, 5)]
    assert min_completion_time(6, es, [3, 5, 4, 2, 6, 2]) == 17
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function topologicalSortDFS(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  // 0=未访问(白), 1=当前递归栈中(灰), 2=已完成(黑)
  const color = new Array(n).fill(0);
  const postOrder = [];
  let hasCycle = false;

  function dfs(u) {
    color[u] = 1;
    for (const v of adj[u]) {
      if (color[v] === 1) {
        hasCycle = true;
        return;
      }
      if (color[v] === 0) {
        dfs(v);
        if (hasCycle) return;
      }
    }
    color[u] = 2;
    postOrder.push(u);
  }

  for (let i = 0; i < n; i++) {
    if (color[i] === 0) dfs(i);
    if (hasCycle) return { order: [], hasCycle: true };
  }
  return { order: postOrder.reverse(), hasCycle: false };
}

// 工程延伸：计算并行流水线的最短完工耗时（DAG 关键路径 DP）
function minCompletionTime(n, edges, duration) {
  const { order, hasCycle } = topologicalSortDFS(n, edges);
  if (hasCycle) return -1;

  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  const finish = duration.slice();
  for (const u of order) {
    for (const v of adj[u]) {
      if (finish[u] + duration[v] > finish[v]) {
        finish[v] = finish[u] + duration[v];
      }
    }
  }
  return Math.max(...finish);
}

const edges = [[0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]];
const duration = [3, 5, 4, 2, 6, 2]; // 关键路径 1(5) -> 2(4) -> 4(6) -> 5(2) = 17
const dfsRes = topologicalSortDFS(6, edges);
const minTime = minCompletionTime(6, edges, duration);

if (dfsRes.hasCycle || dfsRes.order.length !== 6) throw new Error("DFS topo failed");
if (minTime !== 17) throw new Error("Expected critical path duration 17, got " + minTime);

console.log("DFS 后序反转拓扑序:", dfsRes.order.join(" -> "));
console.log("并行流水线最短完工工期:", minTime);
console.log("✅ topo-dfs-layers self-check passed");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function topologicalSortDFS(
  n: number,
  edges: Array<[number, number]>
): { order: number[]; hasCycle: boolean } {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  const color = new Array<number>(n).fill(0);
  const postOrder: number[] = [];
  let hasCycle = false;

  const dfs = (u: number): void => {
    color[u] = 1;
    for (const v of adj[u]) {
      if (color[v] === 1) { hasCycle = true; return; }
      if (color[v] === 0) { dfs(v); if (hasCycle) return; }
    }
    color[u] = 2;
    postOrder.push(u);
  };

  for (let i = 0; i < n; i++) {
    if (color[i] === 0) dfs(i);
    if (hasCycle) return { order: [], hasCycle: true };
  }
  return { order: postOrder.reverse(), hasCycle: false };
}

export function minCompletionTime(
  n: number,
  edges: Array<[number, number]>,
  duration: number[]
): number {
  const { order, hasCycle } = topologicalSortDFS(n, edges);
  if (hasCycle) return -1;
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) adj[u].push(v);

  const finish = duration.slice();
  for (const u of order) {
    for (const v of adj[u]) {
      finish[v] = Math.max(finish[v], finish[u] + duration[v]);
    }
  }
  return Math.max(...finish);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TopologicalDFSAndCriticalPath {
    public static int minCompletionTime(int n, int[][] edges, int[] duration) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(e[1]);

        int[] color = new int[n];
        List<Integer> post = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (color[i] == 0 && !dfs(i, adj, color, post)) return -1;
        }
        Collections.reverse(post);

        int[] finish = duration.clone();
        int ans = 0;
        for (int u : post) {
            ans = Math.max(ans, finish[u]);
            for (int v : adj.get(u)) {
                finish[v] = Math.max(finish[v], finish[u] + duration[v]);
            }
        }
        return ans;
    }

    private static boolean dfs(int u, List<List<Integer>> adj, int[] color, List<Integer> post) {
        color[u] = 1;
        for (int v : adj.get(u)) {
            if (color[v] == 1) return false;
            if (color[v] == 0 && !dfs(v, adj, color, post)) return false;
        }
        color[u] = 2;
        post.add(u);
        return true;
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

int minCompletionTime(int n, const std::vector<std::pair<int, int>>& edges,
                      const std::vector<int>& duration) {
    std::vector<std::vector<int>> adj(n);
    for (auto [u, v] : edges) adj[u].push_back(v);

    std::vector<int> color(n, 0), post;
    post.reserve(n);
    std::function<bool(int)> dfs = [&](int u) -> bool {
        color[u] = 1;
        for (int v : adj[u]) {
            if (color[v] == 1) return false;
            if (color[v] == 0 && !dfs(v)) return false;
        }
        color[u] = 2;
        post.push_back(u);
        return true;
    };

    for (int i = 0; i < n; ++i) {
        if (color[i] == 0 && !dfs(i)) return -1;
    }
    std::reverse(post.begin(), post.end());

    std::vector<int> finish = duration;
    int ans = 0;
    for (int u : post) {
        ans = std::max(ans, finish[u]);
        for (int v : adj[u]) {
            finish[v] = std::max(finish[v], finish[u] + duration[v]);
        }
    }
    return ans;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

func MinCompletionTime(n int, edges [][2]int, duration []int) int {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
	}

	color := make([]int, n)
	post := make([]int, 0, n)
	var dfs func(int) bool
	dfs = func(u int) bool {
		color[u] = 1
		for _, v := range adj[u] {
			if color[v] == 1 {
				return false
			}
			if color[v] == 0 && !dfs(v) {
				return false
			}
		}
		color[u] = 2
		post = append(post, u)
		return true
	}

	for i := 0; i < n; i++ {
		if color[i] == 0 && !dfs(i) {
			return -1
		}
	}
	for l, r := 0, len(post)-1; l < r; l, r = l+1, r-1 {
		post[l], post[r] = post[r], post[l]
	}

	finish := append([]int(nil), duration...)
	ans := 0
	for _, u := range post {
		if finish[u] > ans {
			ans = finish[u]
		}
		for _, v := range adj[u] {
			if finish[u]+duration[v] > finish[v] {
				finish[v] = finish[u] + duration[v]
			}
		}
	}
	return ans
}
```

</details>


## 常见变形题与下一步学习路线

吃透标准拓扑排序之后，面试里经常顺手考出四款高含金量变形题。

第一款是**判断拓扑排序是否唯一**。原理出奇简单，在 Kahn 算法运行的每一轮里，检查当前队列中的节点个数。只要队列里同时躺着 `2` 个或以上入度为 `0` 的节点，就说明这一步可以互换顺序，拓扑序一定不唯一；反之如果从头到尾队列长度始终等于 `1` 且排完了全部 `V` 个点，那么这条拓扑序就是全图唯一解。

第二款是**字典序最小的拓扑序列**。只需要把 Kahn 算法里的普通先进先出队列直接换成最小堆（优先队列），每次同时有多个前置清零的节点待命时，稳定挑编号最小的出堆，就能在 $O((V + E) \log V)$ 拿下字典序最小解。

第三款是**最少学期数 / 并行批次数**。在 Kahn 的每轮循环里先记录当前队列长度 `batchSize`，一口气把这批同时解锁的课程全部弹出处理，每剥完一整层就把学期计数加 `1`，这正是分层 BFS 在 DAG 上的精妙结合。

第四款是**反向建图求终端安全节点**（如 LeetCode 802）。如果原题要找「所有无论怎么走都不会掉进环里的安全节点」，把每条有向边倒过来建成反图，原图的出度 `0` 节点就变成了反图的入度 `0` 节点，直接套一遍 Kahn 剥洋葱，凡是能进拓扑序列的全是安全节点！

推荐你趁热沿着这条路线继续打通有向图专题。

1. 立刻动手刷掉站内 Hot 100 必考真题 [课程表（LC 207）](https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再挑战下方关联的 **LeetCode 210（课程表 II）** 和 **LeetCode 269（火星词典）**。
2. 如果对有向无环图本身的定义与性质还想巩固一下，可以回看 [有向无环图（DAG）](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。
3. 接下来学习 [强连通分量（Kosaraju）](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看当图里出现环路时，怎么通过「缩点」把带环图重新转化回熟悉的拓扑排序主场。

## 配套 LeetCode 真题

- [#207 课程表](https://leetcode.cn/problems/course-schedule/) (Medium)
- [#210 课程表 II](https://leetcode.cn/problems/course-schedule-ii/) (Medium)
- [#269 火星词典](https://leetcode.cn/problems/alien-dictionary/) (Hard)
- [#2050 并行课程 III](https://leetcode.cn/problems/parallel-courses-iii/) (Hard)
- [#802 找到最终的安全状态](https://leetcode.cn/problems/find-eventual-safe-states/) (Medium)

## 常见问题 (FAQ)

**Q: 拓扑排序的结果是唯一的吗？什么时候才会唯一？**

绝大多数 DAG 的拓扑序都不唯一，只要有两个独立节点同时满足前置条件，谁排前面都对。只有当相邻两个排序节点之间两两都存在有向边（也就是图里存在一条经过全部 V 个顶点的有向路径，对应 Kahn 队列每一步长度都严格为 1）时，拓扑序才全局唯一。

**Q: 面试手撕课程表（LC 207 / LC 210）时，应该优先写 Kahn BFS 还是 DFS？**

优先推荐 Kahn BFS。它的入度剥洋葱逻辑最直观、不存在深层链式图的递归爆栈风险，而且面对「最少几个学期修完」「求字典序最小顺序」「DAG 关键路径耗时」等高频追问时，直接在 Kahn 骨架上加两三行代码就能优雅扩展。

**Q: 如果图里有多个互不相连的连通块（森林）或者完全孤立的顶点，拓扑排序能正常工作吗？**

完全可以。在 Kahn 算法里，所有孤立顶点和每个连通块的源头节点初始入度都是 0，会第一时间全部入队；在 DFS 版里，外层只要写一个从 0 到 V - 1 的循环对所有未访问节点发起深搜，就能稳妥覆盖所有连通块和孤立点。

**Q: 无向图能不能做拓扑排序？**

不能。拓扑排序的核心语义是表达「u 必须在 v 之前」的非对称先后依赖，而无向图的每条边 (u, v) 都是双向对等的，无法定义谁先谁后（等价于 2 节点互相指着成环）。无向图里类似「逐层剥叶子」的操作（如找最小高度树 LC 310）虽然借用了度数为 1 的剥洋葱技巧，但并不属于严格意义上的拓扑排序。

**Q: 为什么说顺着拓扑排序做动态规划（DAG DP）永远不会碰到「子问题还没算好」的尴尬？**

因为拓扑排序保证每一条转移边 u → v 的起点 u 必然排在终点 v 前面。当你按拓扑序从左往右遍历节点更新状态时，凡是能影响当前节点 v 的所有前驱状态 u 早就已经全部定型，天然满足动态规划的无后效性与计算先后依赖。

**Q: 假如项目里检测出了循环依赖，怎么把导致死循环的具体环路打印出来给开发者排查？**

使用 DFS 三色判环配合一个 parent 数组记录搜索路径最方便。当节点 u 撞见正在递归栈里的灰色祖先 v 时，只需要从 u 顺着 parent 一路回溯到 v 再翻转，就能精确拼出像 A → B → C → A 这样的完整环路报错信息。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

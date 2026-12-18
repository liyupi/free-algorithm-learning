# 有向无环图（DAG） (Directed Acyclic Graph (DAG))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

有向无环图（DAG，Directed Acyclic Graph）是没有任何闭合环路的有向图，每条依赖箭头都单向向前推进，永远不会绕回原点。它最强大的数学特质是必然存在至少一个「拓扑排序」，而且能够直接按拓扑顺序跑线性时间 $O(V + E)$ 的动态规划，一口气拿下无惧负权边的最短路、最长关键路径以及路径总数计算。

日常天天打交道的 Git 提交分支历史、Apache Airflow 与 Spark 任务调度流水线、Maven 和 npm 包依赖编译，以及深度学习反向传播计算图，底层骨架清一色都是 DAG。

刚开始学 DAG 的同学，最先需要记住的核心直觉就是「单向依赖、可分可合、绝不成环」。只要确认一张有向图没有环，它就能立刻解锁拓扑排序和线性 DP 这两把高阶武器。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

![有向无环图（DAG） Whiteboard Diagram](../../../../assets/whiteboard/dag-zh.jpg)

## 从早上准备早餐看懂 DAG

鱼皮早上赶着去鱼厂开晨会，需要在家快速搞定一份早餐。拆解一下具体步骤，得先接水通电烧开水，水开了才能冲黑咖啡；同时可以把面包塞进烤面包机，吐司烤脆再抹果酱；等咖啡冲好、吐司抹完，早饭才算端上桌。

你拿笔把这些步骤和先后依赖画成一张流程图，就会发现三个特别有意思的特点。

第一，每条连线都是**有方向的**，必须先烧开水再冲咖啡，顺序绝不能倒过来。第二，流程**可以分叉并行，也能汇合收口**，烧水和烤吐司互不干扰可以同时开工，最终汇合到「端上桌吃早饭」这个节点。第三，整张图里**绝对不能出现死循环**，你不可能定一条规矩说「烧水之前必须先喝完咖啡」，那样一辈子都吃不上饭。

这种「有方向、允许分支汇合、严禁闭合环路」的特殊有向图，就是工程界和算法面试里含金量极高的**有向无环图（DAG，Directed Acyclic Graph）**。

在数学上，DAG 和 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 是一对完全等价的孪生概念。**一张有限有向图是 DAG，当且仅当它存在至少一个拓扑序列**（也就是能把所有顶点排成一排，让全图每一条箭头都严格从左指向右）。

不仅如此，任何非空的有限 DAG 里，必然至少存在一个入度为 `0` 的起点（不需要等任何前置步骤），也必然至少存在一个出度为 `0` 的终点。要是全图每个节点都至少被别人指着，顺着前驱往回退就一定会绕进圈里，破坏无环前提。

## 为什么 DAG 天生就能玩转线性 DP

在普通带环图里，求最短路要用堆优化 Dijkstra（$O((V + E) \log V)$）甚至 Bellman-Ford（$O(V \cdot E)$），求最长简单路径更是令计算机绝望的 NP-Hard 难题。

可只要你手里拿的是一张 DAG，这些难题瞬间就变得温柔无比，全部被压到极致的线性时间 $O(V + E)$！

秘诀就藏在拓扑顺序里。当你用 Kahn 算法（入度队列）或 DFS 后序把所有顶点排好拓扑序之后，排在前面的顶点永远不可能再被后面的顶点指回来。于是你可以从左到右按部就班地更新每个顶点的状态 `dp[v]`，轮到计算 `v` 时，所有指向 `v` 的前驱节点早已算出了最终答案，完全满足动态规划梦寐以求的「无后效性」。

其实你平时写的所有动态规划题（爬楼梯、背包问题、网格路径、编辑距离），把状态和转移画成点与箭头，底层全都是一张隐式 DAG！

| DAG 高频算法任务 | 核心做法 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| DAG 合法性判定与拓扑排序 | Kahn 入度队列（检查出队数是否等于 $V$）或三色 DFS | $O(V + E)$ | $O(V + E)$ |
| 单源最短路（支持负权边） | 先求拓扑序，再按序逐边执行一次松弛，无需优先队列 | $O(V + E)$ | $O(V + E)$ |
| 关键路径 / 最长路时长 | 按拓扑序递推 `finish[v] = max(finish[u]) + dur[v]` | $O(V + E)$ | $O(V + E)$ |
| 起点到终点路径总数 | 按拓扑序累加 `ways[v] += ways[u]` | $O(V + E)$ | $O(V + E)$ |

留意表格里的第二行，哪怕一张 DAG 里塞满了负数边权，也不需要请出慢吞吞的 Bellman-Ford，更不会踩进 Dijkstra 的负权陷阱，顺着拓扑序单次扫完直接拿满分。

## 支撑现代软件工程的四大 DAG 基座

毫不夸张地说，现代互联网研发工程师每天敲下的命令和跑过的流水线，几乎一半都架在 DAG 之上。

大数据与工作流调度引擎把 DAG 直接写进了产品架构里。Apache Airflow 把整条数据管道直接命名为一个 `DAG` 对象，从上游拉取日志、清洗去重、计算报表到推送告警，所有没有直接依赖关系的节点会被调度器丢给不同机器并行执行，整条任务链条跑完所需的总耗时，正好等于这张 DAG 上的「最长关键路径」。Apache Spark 的 `DAGScheduler` 同样把用户的算子调用拼成执行 DAG，切分出多个 Stage 交给集群高速并行运算。

程序员天天敲的 **Git 版本控制系统**，底层提交历史也是一张正统的 DAG。你每敲一次 `git commit`，新提交节点就会拖着一根单向指针指向上一次父提交；当你执行 `git merge` 合并开发分支时，合并提交会同时指向两条分支的顶端节点，形成经典的「分叉再汇合」结构。因为每个提交的 SHA-1 哈希值包含了父提交的哈希，数学上锁死了绝不可能拼出回指环路。

前端与后端的构建和包管理工具（Maven、Gradle、npm、Webpack、Bazel、Makefile）全部把源码文件和第三方依赖建成 DAG。构建工具顺着拓扑序从最底层的公共基础库开始编译，只重新编译改动节点下游受影响的局部子图。哪天你在终端看到「Circular dependency detected（检测到循环依赖）」报错，本质上就是你写出的代码破坏了 DAG 的无环红线。

到了 AI 深度学习和日常办公软件里，PyTorch 的自动求导计算图（Autograd）和 Excel 的公式依赖网同样是 DAG。单元格 `C1` 写了 `=A1 + B1`，就建立了 `A1 -> C1` 和 `B1 -> C1` 两条有向边，修改 `A1` 后系统只按拓扑序重算下游单元格；如果你手滑把 `A1` 改成 `=C1 + 1`，Excel 立刻弹窗拦截「循环引用警告」。

## 别把 DAG 和树、普通有向图混为一谈

刚接触 DAG 的同学很容易混淆两对相邻概念。

![有向树、DAG 与带环有向图三者核心边界一眼分清](../../../../assets/whiteboard/dag-vs-tree-zh.jpg)

第一对是 **DAG 和树（Tree）**。每一棵有根有向树必然是一张 DAG，但反过来 DAG **远比树自由得多**。树严格要求除了根节点以外，每个子节点只能有唯一一个父节点，分支一旦拆开就永远不能再汇合；而 DAG 允许多个上游节点同时指向同一个下游节点（入度可以大于 1），像 Git 合并分支、吃早饭前同时等咖啡和吐司都好，在树里根本画不出来，放在 DAG 里却天衣无缝。

第二对是 **DAG 和一般 [有向图](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。普通有向图允许存在环路，比如社交关注里的互关圈、事务死锁环，这种图没法直接排拓扑序。可就算你拿到一张乱七八糟带环的普通有向图，也别发愁，用 [强连通分量（Kosaraju）](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [Tarjan 算法](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把每个互相可达的环打包缩成一个超级节点之后，剩下的大骨架必然干干净净变成一张 DAG，马上又能重新享受线性 DP！

## 动手实现 Kahn 拓扑排序与 DAG 关键路径调度

下面我们用两段高度贴近大厂实战的代码，把 DAG 的校验、排序与并行任务调度一口气写透。

![Airflow 并行任务调度中，总工期取决于 DAG 上累加耗时最长的关键路径](../../../../assets/whiteboard/dag-critical-path-zh.jpg)

### 1、Kahn 算法（入度队列）完成拓扑排序与无环校验

Kahn 算法的直觉特别像剥洋葱。第一步把全图所有入度为 `0`（没有任何前置卡点）的顶点塞进 [队列](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。每弹出一个顶点 `u` 写入结果序列，就把 `u` 指向的所有邻居 `v` 的入度减 `1`；一旦哪个邻居的入度清零，说明它的全部前置依赖都完成了，立刻入队等待执行。

队列跑空后，只需检查结果数组长度 `order.length === vertexCount`。如果相等，说明全图顺利排完、百分百是合法 DAG；如果小于 `vertexCount`，说明剩下没出队的顶点彼此卡死在环里，立刻揪出循环依赖。

#### 💻 Kahn 入度队列拓扑排序与 DAG 判环

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


def topo_sort_dag(
    vertex_count: int, edges: list[tuple[int, int]]
) -> tuple[bool, list[int]]:
    adj: list[list[int]] = [[] for _ in range(vertex_count)]
    in_deg = [0] * vertex_count
    for u, v in edges:
        adj[u].append(v)
        in_deg[v] += 1

    queue = deque(i for i in range(vertex_count) if in_deg[i] == 0)
    order: list[int] = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in adj[u]:
            in_deg[v] -= 1
            if in_deg[v] == 0:
                queue.append(v)
    return len(order) == vertex_count, order
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function topoSortDAG(vertexCount, edges) {
  const adj = Array.from({ length: vertexCount }, () => []);
  const inDeg = new Array(vertexCount).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v); // 先完成 u，再执行 v
    inDeg[v]++;
  }

  const queue = [];
  for (let i = 0; i < vertexCount; i++) {
    if (inDeg[i] === 0) queue.push(i);
  }

  const order = [];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    order.push(u);
    for (const v of adj[u]) {
      if (--inDeg[v] === 0) queue.push(v);
    }
  }

  return { isDAG: order.length === vertexCount, order };
}

// 运行演示与自测
// 1) 合法 DAG：0 烧水 -> 2 冲咖啡 -> 4 吃早饭；1 烤吐司 -> 3 抹果酱 -> 4 吃早饭
const breakfast = topoSortDAG(5, [[0, 2], [2, 4], [1, 3], [3, 4]]);
// 2) 非法循环依赖：增加 4 -> 0 构成环
const broken = topoSortDAG(5, [[0, 2], [2, 4], [4, 0], [1, 3], [3, 4]]);
console.log("早餐流程 DAG:", breakfast);
console.log("带循环依赖:", broken);
const ok = breakfast.isDAG === true && breakfast.order.length === 5 && broken.isDAG === false;
console.log(ok ? "✅ Kahn 算法拓扑排序与 DAG 无环校验通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function topoSortDAG(
  vertexCount: number,
  edges: Array<[number, number]>
): { isDAG: boolean; order: number[] } {
  const adj: number[][] = Array.from({ length: vertexCount }, () => []);
  const inDeg = new Array<number>(vertexCount).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v);
    inDeg[v]++;
  }

  const queue: number[] = [];
  for (let i = 0; i < vertexCount; i++) {
    if (inDeg[i] === 0) queue.push(i);
  }

  const order: number[] = [];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    order.push(u);
    for (const v of adj[u]) {
      if (--inDeg[v] === 0) queue.push(v);
    }
  }
  return { isDAG: order.length === vertexCount, order };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DagTopoSort {
    public static List<Integer> topoSort(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>(n);
        int[] inDeg = new int[n];
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            inDeg[e[1]]++;
        }

        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (inDeg[i] == 0) q.offer(i);
        }

        List<Integer> order = new ArrayList<>(n);
        while (!q.isEmpty()) {
            int u = q.poll();
            order.add(u);
            for (int v : adj.get(u)) {
                if (--inDeg[v] == 0) q.offer(v);
            }
        }
        return order.size() == n ? order : Collections.emptyList();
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

std::vector<int> topoSortDAG(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    std::vector<int> inDeg(n, 0);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        ++inDeg[v];
    }

    std::queue<int> q;
    for (int i = 0; i < n; ++i) {
        if (inDeg[i] == 0) q.push(i);
    }

    std::vector<int> order;
    order.reserve(n);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--inDeg[v] == 0) q.push(v);
        }
    }
    return static_cast<int>(order.size()) == n ? order : std::vector<int>{};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func topoSortDAG(n int, edges [][2]int) (bool, []int) {
	adj := make([][]int, n)
	inDeg := make([]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		inDeg[e[1]]++
	}
	queue := make([]int, 0, n)
	for i := 0; i < n; i++ {
		if inDeg[i] == 0 {
			queue = append(queue, i)
		}
	}
	order := make([]int, 0, n)
	for head := 0; head < len(queue); head++ {
		u := queue[head]
		order = append(order, u)
		for _, v := range adj[u] {
			inDeg[v]--
			if inDeg[v] == 0 {
				queue = append(queue, v)
			}
		}
	}
	return len(order) == n, order
}
```

</details>


### 2、进阶实战用 DAG 动态规划算出并行任务最短总工期与关键路径

这段代码直接模拟 Apache Airflow / CI-CD 构建系统，也是力扣硬核真题「并行课程 III（LC 2050）」的核心模型。每个任务都有自己的执行耗时 `duration[u]`，没有依赖冲突的任务可以无限并行同时开跑。我们在 Kahn 拓扑排序推进的同时，顺手递推每个任务的最早完成时间 `earliestFinish[v] = Math.max(earliestFinish[v], earliestFinish[u] + duration[v])`，再借助前驱指针 `criticalPrev` 把决定总工期瓶颈的完整**关键路径**反推出来！

#### 💻 DAG 线性 DP 并行调度总工期与关键路径

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


def schedule_critical_path(
    durations: list[int], deps: list[tuple[int, int]]
) -> tuple[int, list[int]]:
    n = len(durations)
    adj: list[list[int]] = [[] for _ in range(n)]
    in_deg = [0] * n
    for u, v in deps:
        adj[u].append(v)
        in_deg[v] += 1

    finish = durations[:]
    prev = [-1] * n
    queue = deque(i for i in range(n) if in_deg[i] == 0)
    processed = 0

    while queue:
        u = queue.popleft()
        processed += 1
        for v in adj[u]:
            if finish[u] + durations[v] > finish[v]:
                finish[v] = finish[u] + durations[v]
                prev[v] = u
            in_deg[v] -= 1
            if in_deg[v] == 0:
                queue.append(v)

    if processed != n:
        raise ValueError("Graph contains a cycle")

    end_node = max(range(n), key=lambda i: finish[i])
    path = []
    cur = end_node
    while cur != -1:
        path.append(cur)
        cur = prev[cur]
    path.reverse()
    return finish[end_node], path
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function scheduleCriticalPath(durations, deps) {
  const n = durations.length;
  const adj = Array.from({ length: n }, () => []);
  const inDeg = new Array(n).fill(0);
  for (const [u, v] of deps) {
    adj[u].push(v);
    inDeg[v]++;
  }

  // finish[i] 表示任务 i 最早能完工的时刻，prev[i] 记录拖慢它的瓶颈前驱
  const finish = durations.slice();
  const prev = new Array(n).fill(-1);
  const queue = [];
  for (let i = 0; i < n; i++) {
    if (inDeg[i] === 0) queue.push(i);
  }

  let processed = 0;
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    processed++;
    for (const v of adj[u]) {
      if (finish[u] + durations[v] > finish[v]) {
        finish[v] = finish[u] + durations[v];
        prev[v] = u;
      }
      if (--inDeg[v] === 0) queue.push(v);
    }
  }
  if (processed !== n) throw new Error("任务依赖存在环路，不是合法 DAG");

  let endNode = 0;
  for (let i = 1; i < n; i++) {
    if (finish[i] > finish[endNode]) endNode = i;
  }
  const criticalPath = [];
  for (let cur = endNode; cur !== -1; cur = prev[cur]) criticalPath.push(cur);
  criticalPath.reverse();
  return { totalTime: finish[endNode], criticalPath };
}

// 运行演示与自测：6 个 Airflow ETL 任务耗时与并行依赖
const durations = [2, 3, 5, 2, 4, 3]; // 串行总耗时 19 分钟
const deps = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]];
const plan = scheduleCriticalPath(durations, deps);
console.log("并行最短总工期:", plan.totalTime, "关键瓶颈路径:", plan.criticalPath.join(" -> "));
const ok = plan.totalTime === 14 && plan.criticalPath.join(",") === "0,2,4,5";
console.log(ok ? "✅ DAG 线性 DP 并行调度与关键路径验证通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function scheduleCriticalPath(
  durations: number[],
  deps: Array<[number, number]>
): { totalTime: number; criticalPath: number[] } {
  const n = durations.length;
  const adj: number[][] = Array.from({ length: n }, () => []);
  const inDeg = new Array<number>(n).fill(0);
  for (const [u, v] of deps) {
    adj[u].push(v);
    inDeg[v]++;
  }

  const finish = durations.slice();
  const prev = new Array<number>(n).fill(-1);
  const queue: number[] = [];
  for (let i = 0; i < n; i++) {
    if (inDeg[i] === 0) queue.push(i);
  }

  let processed = 0;
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    processed++;
    for (const v of adj[u]) {
      if (finish[u] + durations[v] > finish[v]) {
        finish[v] = finish[u] + durations[v];
        prev[v] = u;
      }
      if (--inDeg[v] === 0) queue.push(v);
    }
  }
  if (processed !== n) throw new Error("Cycle detected: graph is not a DAG");

  let endNode = 0;
  for (let i = 1; i < n; i++) {
    if (finish[i] > finish[endNode]) endNode = i;
  }
  const criticalPath: number[] = [];
  for (let cur = endNode; cur !== -1; cur = prev[cur]) criticalPath.push(cur);
  criticalPath.reverse();
  return { totalTime: finish[endNode], criticalPath };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DagCriticalPath {
    public static int minParallelTime(int[] durations, int[][] deps) {
        int n = durations.length;
        List<List<Integer>> adj = new ArrayList<>(n);
        int[] inDeg = new int[n];
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] d : deps) {
            adj.get(d[0]).add(d[1]);
            inDeg[d[1]]++;
        }

        int[] finish = durations.clone();
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (inDeg[i] == 0) q.offer(i);
        }

        int processed = 0, ans = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            processed++;
            ans = Math.max(ans, finish[u]);
            for (int v : adj.get(u)) {
                finish[v] = Math.max(finish[v], finish[u] + durations[v]);
                if (--inDeg[v] == 0) q.offer(v);
            }
        }
        return processed == n ? ans : -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <queue>
#include <utility>
#include <vector>

int minParallelTime(const std::vector<int>& durations,
                    const std::vector<std::pair<int, int>>& deps) {
    int n = static_cast<int>(durations.size());
    std::vector<std::vector<int>> adj(n);
    std::vector<int> inDeg(n, 0);
    for (auto [u, v] : deps) {
        adj[u].push_back(v);
        ++inDeg[v];
    }

    std::vector<int> finish = durations;
    std::queue<int> q;
    for (int i = 0; i < n; ++i) {
        if (inDeg[i] == 0) q.push(i);
    }

    int processed = 0, ans = 0;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        ++processed;
        ans = std::max(ans, finish[u]);
        for (int v : adj[u]) {
            finish[v] = std::max(finish[v], finish[u] + durations[v]);
            if (--inDeg[v] == 0) q.push(v);
        }
    }
    return processed == n ? ans : -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func minParallelTime(durations []int, deps [][2]int) int {
	n := len(durations)
	adj := make([][]int, n)
	inDeg := make([]int, n)
	for _, d := range deps {
		adj[d[0]] = append(adj[d[0]], d[1])
		inDeg[d[1]]++
	}
	finish := append([]int(nil), durations...)
	queue := make([]int, 0, n)
	for i := 0; i < n; i++ {
		if inDeg[i] == 0 {
			queue = append(queue, i)
		}
	}
	processed, ans := 0, 0
	for head := 0; head < len(queue); head++ {
		u := queue[head]
		processed++
		if finish[u] > ans {
			ans = finish[u]
		}
		for _, v := range adj[u] {
			if finish[u]+durations[v] > finish[v] {
				finish[v] = finish[u] + durations[v]
			}
			inDeg[v]--
			if inDeg[v] == 0 {
				queue = append(queue, v)
			}
		}
	}
	if processed != n {
		return -1
	}
	return ans
}
```

</details>


点击运行看看输出，6 个任务串行跑本来要花 19 分钟，利用 DAG 并行调度后最短 14 分钟全部收工，同时精准揪出了拖慢整条流水线的瓶颈关键路径 `0 -> 2 -> 4 -> 5`。想加速构建流水线，优化关键路径以外的旁支任务根本没用，必须盯紧关键路径动刀子。

## DAG 的常见刷题变种

在面试刷题时，很多表面上没写「DAG」三个字的题目，其实骨子里都是隐式 DAG。

第一种是**二维网格上的严格递增路径（如 LC 329）**。虽然输入是一张普通的上下左右四方向网格，但因为题目只允许「从较小数字走向严格更大的相邻数字」，数字大小天然单调递增、绝不可能走回比自己小的格子，整张网格瞬间化身隐式 DAG！你连 `visited` 数组都不用维护，直接用记忆化 DFS 或按入度拓扑排序就能在 $O(mn)$ 内轻松秒杀。

第二种是**字典序最小拓扑排序**。如果业务要求在多个同时就绪（入度都为 0）的任务里，优先执行编号更小的那一个，只需要把 Kahn 算法里的普通 FIFO 队列换成小根堆 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，复杂度变为 $O((V + E) \log V)$，代码几乎不用大改。

第三种是**DAG 路径计数与全路径枚举**。像 LeetCode 797（所有可能的路径）因为明确保证了输入是 DAG，DFS 回溯枚举所有路径时永远不用担心陷入死循环；而求「从起点到终点一共有多少条不同路径」时，按拓扑序做一次线性累加 `ways[v] += ways[u]` 就能把指数级暴力搜索一举压回 $O(V + E)$。

## 学完 DAG 后推荐继续学什么

恭喜你把数据结构图论板块的 7 大核心专题全部打通了！接下来把静态结构和动态算法彻底融合，按这条路线继续刷关收获最大。

第一步建议立刻精读 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 专题，把 Kahn 队列版和 DFS 后序反转版两种拓扑排序模板放一起对比吃透。

第二步进阶学习 [强连通分量（Kosaraju）](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [Tarjan 算法](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，学会把任意带环有向图「缩点」变成 DAG 的降维打击技巧。

第三步马上动手拿下站内最高频的 DAG 面试原题 [课程表](https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再去挑战下方推荐的「课程表 II（LC 210）」和「并行课程 III（LC 2050）」，真正把 DAG 调度与线性 DP 写到融会贯通。

## 配套 LeetCode 真题

- [#207 课程表](https://leetcode.cn/problems/course-schedule/) (Medium)
- [#210 课程表 II](https://leetcode.cn/problems/course-schedule-ii/) (Medium)
- [#797 所有可能的路径](https://leetcode.cn/problems/all-paths-from-source-to-target/) (Medium)
- [#2050 并行课程 III](https://leetcode.cn/problems/parallel-courses-iii/) (Hard)

## 常见问题 (FAQ)

**Q: 一张 DAG 的拓扑排序结果是唯一的吗？**

大多数情况下并不唯一。只要某一步有多个任务同时满足入度为 0（彼此没有依赖冲突），先执行谁都合法。只有当 DAG 包含一条串起全部 V 个顶点的哈密顿有向路径（每一步队列里永远只剩恰好 1 个入度为 0 的点）时，拓扑序才唯一。

**Q: 为什么说几乎所有动态规划（DP）问题底层都是一张 DAG？**

把每个 DP 状态看成顶点、每次状态转移看成一条有向边，动态规划要求「无后效性」本质上就是要求状态之间绝不能循环依赖，也就是构成一张有向无环图。写自底向上的填表循环，其实就是在按这张隐式 DAG 的拓扑序依次计算每个状态。

**Q: 为什么普通图求最长路径是 NP-Hard，到了 DAG 里却只需要 O(V + E)？**

普通图里有环，为了避免无限绕环刷大长度，算法必须记住前面走过哪些点防止重复经过，状态空间会呈指数爆炸。而 DAG 天生没有任何环路，任何合法路径都不可能重复踩点，直接沿着拓扑序取前驱最大值累加即可，耗时瞬间降为 O(V + E)。

**Q: Airflow 和 Spark 里常听到的 DAG 关键路径（Critical Path）是什么意思？**

在资源充足、所有无依赖冲突任务全都可以同时并行运行的前提下，整条任务流水线从开工到全部完成所需的最短总时间，等于从起点到终点累加耗时最长的那一条依赖链路，这就是关键路径。缩短旁支任务的耗时不会让整体变快，只有优化关键路径上的任务才能压低总工期。

**Q: 为什么 Git 的提交历史是 DAG，而不能简单看成一棵树？**

如果团队只开分支从不合并，提交历史确实像一棵树。可一旦执行 git merge 把功能分支合回主分支，新产生的合并提交会同时拥有两个父提交指针，两条分叉重新汇合到同一个节点上。这种「多父节点汇合且无环」的结构正是标准的 DAG。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

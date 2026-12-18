# 广度优先搜索（BFS） (Breadth-First Search (BFS))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

广度优先搜索（Breadth-First Search，简称 BFS）是借助队列按距离由近及远逐层向外探索图或树的基础搜索算法，时间复杂度为 O(V + E)，空间复杂度为 O(V)。它像往平静湖面丢进一颗石子一样激起一圈圈同心水波，先查完距离起点 1 步的所有节点，再去查距离 2 步的节点。

在每条边代价完全相等的无权图和网格迷宫里，BFS 第一次触碰到终点时走过的边数铁定是全局最少的，同时还能轻松扩展成多源同时扩散与双端队列 0-1 BFS。它的主要代价是必须把当前一整层的候选节点留在队列里，遇到分支极多的宽图时内存占用会高于深度优先搜索。

社交网络的二度人脉推荐、搜索引擎爬虫按层抓取、游戏与仓储机器人的网格最短步数寻路，以及线上故障按调用跳数排查影响面，背后都在大量使用 BFS。新手最先要刻进习惯的一条铁律，就是在把邻居塞进队列的那一刻立刻标记已访问，绝不要拖到出队时才标记。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

![广度优先搜索（BFS） Whiteboard Diagram](../../../../assets/whiteboard/bfs-zh.jpg)

## 从游乐园寻人看懂同心圆扩散

鱼皮周末和朋友去一座超大主题游乐园玩，一转眼两人在人群里走散了。园区里各个广场和小路连成了一张无权地图，鱼皮站在入口 `A`，朋友发消息说他在广场 `F` 等着，鱼皮想找一条**经过路口最少**的路线赶紧汇合。

要是像 [深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 那样随手挑一条岔路闷头往前冲，哪怕朋友其实就在隔壁第二个路口，鱼皮也可能会顺着绕园长廊把半个园区逛完才绕到他面前。想靠 DFS 确认哪条路步数最少，只能把所有通往 `F` 的路线全部走完再比大小，效率太吃亏。

**广度优先搜索（Breadth-First Search，简称 BFS）**换了一套稳妥得多的「同心圆扩散」战术。你可以想象往平静水塘里丢进一颗小石子，水波先均匀漫过离中心 `1` 步的所有路口，确认没人后再同步漫过离中心 `2` 步的所有路口，接着是 `3` 步、`4` 步。

**在每条边长度都相同的无权图里，严格按距离由近及远往外推进，第一次撞见终点的那一刻，走过的步数一定是全局最少的。**

## 队列如何保证无权图首次命中即最短

听完水波的画面感，马上会冒出一个代码实现问题。程序怎么才能严格保证把距离 `1` 步的路口全部查完，绝不让距离 `2` 步的路口提前插队呢？

答案全靠遵守「先进先出（FIFO）」纪律的 [队列](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

起点 `A` 最先排进队里，记下它距离起点是 `0` 步。`A` 出队后，把所有还没去过的直接邻居全部排到队尾，它们的距离全是 `1` 步。紧接着这些 `1` 步邻居依次从队头出来，它们扩出来的 `2` 步节点只能老老实实排在队尾，绝对不可能越过同一层的兄弟节点抢跑。

在写代码统计步数时，还有一个特别顺手的小技巧。每轮外层循环刚开始，先记下当前队列里的元素个数 `levelSize`，用内层循环一口气把这 `levelSize` 个同层节点全部处理干净，再把步数 `steps` 加 `1`。这一层层整齐剥洋葱的写法，不管是求迷宫最少步数还是做二叉树层序遍历都格外清爽。

顺手把 BFS 的复杂度账本算清楚。每个顶点在整趟搜索里最多入队一次、出队一次，总共耗时 $O(V)$；每条边在遍历 [邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 时只会被检查常数次（有向图 `1` 次，无向图两端各 `1` 次），总共耗时 $O(E)$。

| 评估维度 | 复杂度表现 | 底层原因说明 |
| --- | --- | --- |
| 时间复杂度 | $O(V + E)$ | 每个顶点最多入队一次，每条边最多扫描常数次 |
| 空间复杂度 | $O(V)$ | 队列与 `visited` 集合最多同时存下全图顶点 |
| 无权图最短路 | 严格保证最优 | 队列 FIFO 顺序天然维持层数单调非递减 |
| 带权图最短路 | 不保证最优 | 只数经过几条边，无法感知每条边的不同代价 |
| 典型数据结构 | 普通队列 / 双端队列 | 0-1 边权图改用双端队列即可保持线性耗时 |

## 手算六节点图的逐层扩散与防重入队

为了把每一步的状态变化看透，我们拿一张 6 节点有向图现场走一遍。连接关系是 `A -> [B, C]`、`B -> [D, E]`、`C -> [F]`、`D -> []`、`E -> [F]`、`F -> []`，目标是从 `A` 走到 `F` 并还原出具体路径。

![入队前标记 visited 每个格子仅入队 1 次，推迟到出队才标记会引发网格重复入队爆炸](../../../../assets/whiteboard/bfs-visited-timing-zh.jpg)

| 当前层数 `steps` | 本层依次出队 | 检查邻居与入队动作 | 本层结束后队列 | 已标记 `visited` 集合 |
| --- | --- | --- | --- | --- |
| 第 `0` 层 | `A` | `A` 还没到终点；标记并入队 `B, C`，记前驱为 `A` | `[B, C]` | `{A, B, C}` |
| 第 `1` 层 | `B`，再 `C` | `B` 标记并入队 `D, E`；`C` 标记并入队 `F`（前驱 `C`） | `[D, E, F]` | `{A, B, C, D, E, F}` |
| 第 `2` 层 | `D`、`E`、`F` | `D` 无出边；`E` 看到 `F` 已在 `visited` 直接跳过；弹出 `F` 命中目标 | 立刻返回 `2` | `{A, B, C, D, E, F}` |

把目光定格在第 `2` 层弹出 `E` 的那一瞬间。`E` 明明也有一条边指着 `F`，但上一层 `C` 把 `F` 塞进队列前已经顺手把 `F` 放进了 `visited`，所以 `E` 看到 `F` 时立刻跳过，既没有把 `F` 重复塞进队列，也没有覆盖掉 `F` 原本更优的前驱 `C`。

很多刚写 BFS 的同学，最容易栽在一个隐蔽的超时坑里，也就是把 `visited.add(node)` 错写在了**出队的时候**。

如果只在一棵树上跑，因为每个节点只有一个父节点，出队再标记碰巧看不出毛病。可一旦换到二维网格迷宫里，同层的相邻格子 `(0, 1)` 和 `(1, 0)` 共同连着右下角 `(1, 1)`。如果在出队时才标记，`(0, 1)` 和 `(1, 0)` 都会把 `(1, 1)` 塞进队列；下一层两个 `(1, 1)` 又各自把下游格子再塞两遍，队列长度每一层翻倍，短短 30 层就能暴涨到十亿级别，程序当场超时或内存溢出！

**把这条习惯焊死在肌肉记忆里，凡是准备把邻居 `next` 推进队列之前，立刻执行 `visited.add(next)`。**

还有一个语言层面经常让人莫名其妙超时的性能陷阱。在 JavaScript 里直接写 `queue.shift()`，或者在 Python 里拿普通 `list` 写 `queue.pop(0)`，每次删掉开头元素都会把后面所有元素整体往前搬一格，单次出队退化成 $O(n)$，整趟 BFS 瞬间慢成 $O(V^2)$。在 JS 里维护一个单调递增的队头指针 `head++`，在 Python 里老老实实导入 `collections.deque` 调用 `popleft()`，才能稳稳享受到真正的 $O(1)$ 出队。

## 真实工程里的四个 BFS 落地战场

BFS 绝不只是刷迷宫题的工具，在互联网核心业务和底层基础设施里，它每天都在默默扛活。

社交产品的「可能认识的人」与二度人脉推荐就是最贴近日常的例子。像领英、微信或编程导航社区的好友推荐系统，计算「你和某位大佬之间隔着几度人脉」时，从你的账号出发跑限定层数的 BFS，第 `1` 层是直接好友，第 `2` 层就是共同好友最多的候选推荐人，既能严格按亲疏远近排序，又能用 `depth <= 2` 精准刹住车，防止扫穿整张十亿级关系网。

搜索引擎与站点采集爬虫也高度依赖 BFS 调度 URL 队列。如果爬虫采用深度优先策略，一头扎进某个博客无限翻页的日历归档链接里，可能爬一整天都跳不出来；按 BFS 逐层抓取，爬虫会先把网站首页、一级栏目和核心高权重页面全部收齐，再按需决定要不要深入更冷门的子目录。

游戏服务端与智能仓储 AGV 小车调度同样离不开网格 BFS。在无斜坡、每格移动耗时相同的仓库网格地图上，系统从多个充电桩或出货口同时发起多源 BFS，只需一次 $O(R \times C)$ 扫描就能预算出全场每个格子到最近出口的最短步数表，几百台小车查表就能瞬间拿到逃生或拣货方向。

微服务架构的故障影响面排查与权限依赖评估也常借用 BFS 的分层视角。当核心鉴权服务突发抖动，运维平台顺着服务调用图的反向边从故障节点做 BFS，第 `1` 层立刻拎出直接受损的一线核心接口，第 `2` 层和第 `3` 层再按波及深度分级告警，帮助团队把最要紧的熔断开关优先拉下来。

## 容易搞混的三种图搜索怎么选

实战写图论代码时，大家最常在 BFS、[深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 之间犯犹豫。

只要问题盯的是「无权图最少步数」「网格扩散最短时间」或者「按层统计每层节点」，选 BFS 准没错。反过来，如果你只关心「两点连不连通」「有多少块岛屿」「图里有没有环」或者需要枚举所有可行方案，递归写起来更短、内存只占路径深度的 DFS 往往更省心；两者的完整差异可以直接对照 [BFS vs DFS 深度对比](https://algo.codefather.cn/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

要是每条边带上了各不相同的正数权重（比如高德导航每条路耗时不一样），BFS 数步数的逻辑就会失灵，这时直接切到小根堆版的 Dijkstra。万一地图里的边权偏偏只有 `0` 和 `1` 两种（比如免费高速路和收费路段），压根不用请出 $O((V+E)\log V)$ 的堆，换一个 [双端队列](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 跑 0-1 BFS 就能把复杂度压回线性 $O(V + E)$。如果起点和终点都已经明确告诉你，且单层分支非常恐怖，还可以再往上进化成 [双向 BFS](https://algo.codefather.cn/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现标准最短路与多源 0-1 BFS

把队列纪律和防重入队时机想明白后，我们亲手写两份工程里最常用的 BFS 模板。第一份实现带路径还原的标准单源最短路，第二份一口气把「多源同时扩散」和「双端队列 0-1 BFS」融进同一套线性框架里。

### 1、单源无权最短路与路径还原

下面这份模板用 `head` 队头指针避开了 `shift()` 的隐性 $O(n)$ 搬移，在入队前立刻标记 `visited`，同时顺手记录每个节点的来源 `parent`。一旦命中 `target`，只要从终点顺着 `parent` 一路倒推回起点再翻转数组，就能同时拿到最短步数和完整路线。你可以切换六种语言查看地道写法，并在 JavaScript 标签页点击「运行代码」亲自验证结果。

#### 💻 单源无权最短路与路径还原（队列 + 入队前标记）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def bfs_shortest_path(graph: dict[str, list[str]], start: str, target: str) -> tuple[int, list[str]]:
    if start == target:
        return 0, [start]

    q = deque([start])
    visited = {start}
    parent: dict[str, str | None] = {start: None}
    steps = 0

    while q:
        for _ in range(len(q)):
            cur = q.popleft()
            if cur == target:
                path: list[str] = []
                node: str | None = target
                while node is not None:
                    path.append(node)
                    node = parent[node]
                path.reverse()
                return steps, path
            for nxt in graph.get(cur, []):
                if nxt not in visited:
                    visited.add(nxt)  # 入队前立即标记
                    parent[nxt] = cur
                    q.append(nxt)
        steps += 1

    return -1, []
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bfsShortestPath(graph, start, target) {
  if (start === target) return { distance: 0, path: [start] };

  const queue = [start];
  const visited = new Set([start]);
  const parent = new Map();
  let head = 0;
  let steps = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    for (let i = 0; i < levelSize; i++) {
      const cur = queue[head++];
      if (cur === target) {
        const path = [];
        let node = target;
        while (node !== undefined) {
          path.push(node);
          node = parent.get(node);
        }
        path.reverse();
        return { distance: steps, path };
      }
      for (const next of graph[cur] || []) {
        if (!visited.has(next)) {
          visited.add(next); // 入队前立刻标记，防止同层重复入队
          parent.set(next, cur);
          queue.push(next);
        }
      }
    }
    steps++;
  }
  return { distance: -1, path: [] };
}

// 运行演示与自测
const parkMap = {
  A: ["B", "C"],
  B: ["D", "E"],
  C: ["F"],
  D: [],
  E: ["F"],
  F: [],
};
const res1 = bfsShortestPath(parkMap, "A", "F");
const res2 = bfsShortestPath(parkMap, "F", "A");
const res3 = bfsShortestPath(parkMap, "A", "A");
console.log("A -> F:", res1);
console.log("F -> A (不可达):", res2);
const ok =
  res1.distance === 2 &&
  res1.path.join("->") === "A->C->F" &&
  res2.distance === -1 &&
  res3.distance === 0;
console.log(ok ? "✅ 标准 BFS 最短路与路径还原自测通过" : "❌ 检查 BFS 实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface BfsResult {
  distance: number;
  path: string[];
}

export function bfsShortestPath(
  graph: Record<string, string[]>,
  start: string,
  target: string
): BfsResult {
  if (start === target) return { distance: 0, path: [start] };

  const queue: string[] = [start];
  const visited = new Set<string>([start]);
  const parent = new Map<string, string>();
  let head = 0;
  let steps = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    for (let i = 0; i < levelSize; i++) {
      const cur = queue[head++];
      if (cur === target) {
        const path: string[] = [];
        let node: string | undefined = target;
        while (node !== undefined) {
          path.push(node);
          node = parent.get(node);
        }
        path.reverse();
        return { distance: steps, path };
      }
      for (const next of graph[cur] ?? []) {
        if (!visited.has(next)) {
          visited.add(next);
          parent.set(next, cur);
          queue.push(next);
        }
      }
    }
    steps++;
  }
  return { distance: -1, path: [] };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BfsShortestPath {
    public static List<String> shortestPath(
            Map<String, List<String>> graph, String start, String target) {
        if (start.equals(target)) return List.of(start);

        Queue<String> queue = new ArrayDeque<>();
        Set<String> visited = new HashSet<>();
        Map<String, String> parent = new HashMap<>();
        queue.offer(start);
        visited.add(start);

        while (!queue.isEmpty()) {
            for (int sz = queue.size(); sz > 0; sz--) {
                String cur = queue.poll();
                if (cur.equals(target)) {
                    LinkedList<String> path = new LinkedList<>();
                    for (String node = target; node != null; node = parent.get(node)) {
                        path.addFirst(node);
                    }
                    return path;
                }
                for (String nxt : graph.getOrDefault(cur, List.of())) {
                    if (visited.add(nxt)) {
                        parent.put(nxt, cur);
                        queue.offer(nxt);
                    }
                }
            }
        }
        return List.of();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <queue>
#include <vector>

std::vector<int> bfsShortestPath(
    const std::vector<std::vector<int>>& adj, int start, int target) {
    int n = static_cast<int>(adj.size());
    std::vector<bool> visited(n, false);
    std::vector<int> parent(n, -1);
    std::queue<int> q;
    q.push(start);
    visited[start] = true;

    while (!q.empty()) {
        int cur = q.front();
        q.pop();
        if (cur == target) {
            std::vector<int> path;
            for (int v = target; v != -1; v = parent[v]) path.push_back(v);
            std::reverse(path.begin(), path.end());
            return path;
        }
        for (int nxt : adj[cur]) {
            if (!visited[nxt]) {
                visited[nxt] = true;
                parent[nxt] = cur;
                q.push(nxt);
            }
        }
    }
    return {};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func BFSShortestPath(adj map[string][]string, start, target string) (int, []string) {
	if start == target {
		return 0, []string{start}
	}
	queue := []string{start}
	visited := map[string]bool{start: true}
	parent := map[string]string{}
	steps := 0

	for len(queue) > 0 {
		levelSize := len(queue)
		for i := 0; i < levelSize; i++ {
			cur := queue[0]
			queue = queue[1:]
			if cur == target {
				path := []string{}
				for node, ok := target, true; ok; node, ok = parent[node] {
					path = append(path, node)
				}
				for l, r := 0, len(path)-1; l < r; l, r = l+1, r-1 {
					path[l], path[r] = path[r], path[l]
				}
				return steps, path
			}
			for _, nxt := range adj[cur] {
				if !visited[nxt] {
					visited[nxt] = true
					parent[nxt] = cur
					queue = append(queue, nxt)
				}
			}
		}
		steps++
	}
	return -1, nil
}
```

</details>


标准单源模板已经能拿下大半入门题了，但面试里经常加两道变式考题。第一道是「腐烂的橘子」这类有好几个起点同时向外蔓延的场景；第二道是网格移动时「顺着箭头走代价为 `0`，改方向代价为 `1`」的 0-1 边权最短路。

### 2、升级成多源扩散与双端队列 0-1 BFS

解决这两类进阶题其实只需要两处轻巧升级。开局把所有初始起点全部设为距离 `0` 一并推进队列，就天然变成了**多源 BFS**；再把普通队列换成双端队列，遇到权重为 `0` 的边把邻居插到**队头**（距离没增加，立刻优先展开），遇到权重为 `1` 的边插到**队尾**（距离加 `1`，老实排到下一层），就成了线性时间 $O(V + E)$ 的 **0-1 BFS**！

![0-1 BFS 用双端队列将 0 权边邻居插队头、1 权边邻居排队尾，省去堆开销实现线性 O(V + E)](../../../../assets/whiteboard/bfs-01-deque-zh.jpg)

#### 💻 多源扩散与双端队列 0-1 BFS（线性 O(V + E)）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def multi_source_zero_one_bfs(
    n: int, adj: list[list[tuple[int, int]]], starts: list[int]
) -> list[float]:
    dist = [float("inf")] * n
    dq: deque[int] = deque()
    for s in starts:
        dist[s] = 0
        dq.append(s)

    while dq:
        u = dq.popleft()
        for v, w in adj[u]:
            nd = dist[u] + w
            if nd < dist[v]:
                dist[v] = nd
                if w == 0:
                    dq.appendleft(v)
                else:
                    dq.append(v)
    return dist
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ArrayDeque {
  constructor() {
    this.items = new Map();
    this.front = 0;
    this.back = 0;
  }
  pushFront(val) { this.items.set(--this.front, val); }
  pushBack(val) { this.items.set(this.back++, val); }
  popFront() {
    const val = this.items.get(this.front);
    this.items.delete(this.front++);
    return val;
  }
  get size() { return this.back - this.front; }
}

// 统一支持多源起点 starts 与 0/1 边权：0 权推队头，1 权推队尾
function multiSourceZeroOneBfs(n, adj, starts) {
  const dist = new Array(n).fill(Infinity);
  const dq = new ArrayDeque();

  for (const s of starts) {
    dist[s] = 0;
    dq.pushBack(s);
  }

  while (dq.size > 0) {
    const u = dq.popFront();
    for (const [v, w] of adj[u]) {
      const nextDist = dist[u] + w;
      if (nextDist < dist[v]) {
        dist[v] = nextDist;
        if (w === 0) dq.pushFront(v);
        else dq.pushBack(v);
      }
    }
  }
  return dist;
}

// 1) 验证多源 BFS：节点 0 与 4 同时出发在链 0-1-2-3-4 上扩散
const chainAdj = [
  [[1, 1]],
  [[0, 1], [2, 1]],
  [[1, 1], [3, 1]],
  [[2, 1], [4, 1]],
  [[3, 1]],
];
const multiDist = multiSourceZeroOneBfs(5, chainAdj, [0, 4]);
console.log("多源扩散结果:", multiDist);

// 2) 验证 0-1 BFS：直达 0->1 花 1，但免费绕行 0->2->3->1 花 0
const zeroOneAdj = [
  [[1, 1], [2, 0]],
  [[4, 1]],
  [[3, 0]],
  [[1, 0]],
  [],
];
const zoDist = multiSourceZeroOneBfs(5, zeroOneAdj, [0]);
console.log("0-1 BFS 结果:", zoDist);

const ok =
  multiDist.join(",") === "0,1,2,1,0" &&
  zoDist[1] === 0 &&
  zoDist[4] === 1;
console.log(ok ? "✅ 多源 BFS 与 0-1 BFS 自测全部通过" : "❌ 检查 0-1 BFS 实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class ArrayDeque<T> {
  private items = new Map<number, T>();
  private front = 0;
  private back = 0;

  pushFront(val: T): void { this.items.set(--this.front, val); }
  pushBack(val: T): void { this.items.set(this.back++, val); }
  popFront(): T {
    const val = this.items.get(this.front) as T;
    this.items.delete(this.front++);
    return val;
  }
  get size(): number { return this.back - this.front; }
}

export function multiSourceZeroOneBfs(
  n: number,
  adj: [number, 0 | 1][][],
  starts: number[]
): number[] {
  const dist = new Array<number>(n).fill(Infinity);
  const dq = new ArrayDeque<number>();

  for (const s of starts) {
    dist[s] = 0;
    dq.pushBack(s);
  }

  while (dq.size > 0) {
    const u = dq.popFront();
    for (const [v, w] of adj[u]) {
      const nd = dist[u] + w;
      if (nd < dist[v]) {
        dist[v] = nd;
        if (w === 0) dq.pushFront(v);
        else dq.pushBack(v);
      }
    }
  }
  return dist;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class ZeroOneBfs {
    public static int[] solve(int n, List<int[]>[] adj, int[] starts) {
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        Deque<Integer> dq = new ArrayDeque<>();

        for (int s : starts) {
            dist[s] = 0;
            dq.addLast(s);
        }

        while (!dq.isEmpty()) {
            int u = dq.pollFirst();
            for (int[] edge : adj[u]) {
                int v = edge[0], w = edge[1];
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    if (w == 0) dq.addFirst(v);
                    else dq.addLast(v);
                }
            }
        }
        return dist;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <deque>
#include <limits>
#include <utility>
#include <vector>

std::vector<int> multiSourceZeroOneBfs(
    int n, const std::vector<std::vector<std::pair<int, int>>>& adj,
    const std::vector<int>& starts) {
    const int INF = std::numeric_limits<int>::max();
    std::vector<int> dist(n, INF);
    std::deque<int> dq;
    for (int s : starts) {
        dist[s] = 0;
        dq.push_back(s);
    }
    while (!dq.empty()) {
        int u = dq.front();
        dq.pop_front();
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (w == 0) dq.push_front(v);
                else dq.push_back(v);
            }
        }
    }
    return dist;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

import (
	"container/list"
	"math"
)

type ZeroOneEdge struct{ To, W int }

func MultiSourceZeroOneBFS(n int, adj [][]ZeroOneEdge, starts []int) []int {
	dist := make([]int, n)
	for i := range dist {
		dist[i] = math.MaxInt
	}
	dq := list.New()
	for _, s := range starts {
		dist[s] = 0
		dq.PushBack(s)
	}
	for dq.Len() > 0 {
		u := dq.Remove(dq.Front()).(int)
		for _, e := range adj[u] {
			if nd := dist[u] + e.W; nd < dist[e.To] {
				dist[e.To] = nd
				if e.W == 0 {
					dq.PushFront(e.To)
				} else {
					dq.PushBack(e.To)
				}
			}
		}
	}
	return dist
}
```

</details>


运行上面的代码可以看到，哪怕 `0 -> 1` 有一条代价为 `1` 的直达边，0-1 BFS 也会靠双端队列把绕经 `0 -> 2 -> 3 -> 1` 的全零代价路线排到最前面优先松弛，不用优先队列照样精确算出全局最短距离。

## 高频变种与下一步学习路线

吃透基础单源 BFS 之后，你会发现图论里好多看似陌生的经典算法，骨架其实全是 BFS 换了身马甲。

最常见的四款变种各有拿手绝活。二叉树层序遍历是把图限制成无环树、省掉 `visited` 集合的清爽版；多源 BFS 通过开局多点同时入队，把「每个点到最近源点的距离」从 $O(K(V+E))$ 暴力循环降回单趟 $O(V+E)$；[拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里的 Kahn 算法，本质上是把所有入度为 `0` 的节点当成初始队列做多源 BFS；而 [二分图判定](https://algo.codefather.cn/algorithms/graph/bipartiteGraph?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 则是边按层扩散边给相邻层交替涂上红蓝两色，撞见同色邻居就立刻判定冲突。

趁着队列和逐层扩散的手感正热，推荐按下面三步顺滑推进。

1. 先横向学透 [深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲手感受栈的「一路探底」和队列的「逐层平推」各自擅长什么题型。
2. 再去解锁提速成百上千倍的 [双向 BFS](https://algo.codefather.cn/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看同时从起点和终点夹击如何瞬间驯服状态爆炸。
3. 马上挑三道站内高频真题上手检验模板，推荐先拿 [二叉树的层序遍历](https://algo.codefather.cn/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 热身，再刷 [腐烂的橘子](https://algo.codefather.cn/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟多源扩散，顺带做一遍 [岛屿数量](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 对比 BFS 与 DFS 的代码手感。

## 配套 LeetCode 真题

- [#994 腐烂的橘子（多源 BFS）](https://leetcode.cn/problems/rotting-oranges/) (Medium)
- [#102 二叉树的层序遍历](https://leetcode.cn/problems/binary-tree-level-order-traversal/) (Medium)
- [#1091 二进制矩阵中的最短路径](https://leetcode.cn/problems/shortest-path-in-binary-matrix/) (Medium)
- [#542 01 矩阵（多源最短距离）](https://leetcode.cn/problems/01-matrix/) (Medium)
- [#1368 使网格图至少有一条有效路径的最小代价（0-1 BFS）](https://leetcode.cn/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/) (Hard)

## 常见问题 (FAQ)

**Q: 为什么在无权图里求最短路径要选 BFS，不选 DFS？**

BFS 依靠队列严格按距离从近到远逐层展开，第 k 层全部节点处理完才会进入第 k + 1 层，所以第一次遇到终点时必然经过了最少的边数，可以立刻返回结果。而 DFS 沿着一条路一头扎到底，第一次碰到终点往往绕了远路，必须把所有可能路线全部走一遍比较大小，在带环大图里极易超时。

**Q: 写 BFS 为什么要在入队前立刻标记 visited，不能等到出队时再标记？**

如果在出队时才标记，同层的多个节点在共同邻居出队之前都会把它当成未访问节点塞进队列。在二维网格里，这种重复入队会让队列长度按层成倍膨胀，很快触发超时或爆内存。入队前立刻标记能严格保证每个顶点全生命周期最多只进队列 1 次。

**Q: BFS 怎么在算出最短步数的同时把走过的具体路径打印出来？**

维护一个哈希表或数组 parent 记录每个节点是被谁首次发现的。每次邻居 next 首次入队时记下一句 parent[next] = cur；等到命中终点 target 后，从 target 出发顺着 parent 一路倒推回 start，再把收集到的节点列表反转就能得到完整最短路径，空间开销只有 O(V)，远比往队列里拷贝整条路径数组省内存。

**Q: 什么是多源 BFS，为什么开局把所有起点一起入队就能一次算完？**

多源 BFS 解决「多个起点同时向外扩散，求全图各点到最近起点的最短距离」问题。开局把全部起点一次性推进队列并标为距离 0，在数学上等价于虚构一个超级源点连出权重为 0 的边指向所有起点，队列依然严格维持由近及远的单调顺序，因此单趟 O(V + E) 即可一次性求出全部答案。

**Q: 0-1 BFS 和 Dijkstra 相比有什么优势，什么时候能用 0-1 BFS？**

只要图的边权全部严格限制在 0 和 1 两种取值（例如网格穿墙代价 1、走空地代价 0），就能用双端队列实现 0-1 BFS。走 0 权边把邻居插到队头，走 1 权边插到队尾，既保持队内距离有序，又彻底免除了小根堆每次插入弹出的 O(log V) 耗时，时间复杂度直接降到严格线性 O(V + E)。

**Q: 为什么在 JavaScript 里用 array.shift() 写 BFS 经常在大数据测试点超时？**

JavaScript 的普通数组底层是连续存储的，调用 shift() 删除 0 号元素后，引擎需要把后面剩下的全部元素逐个往前移动一格，单次耗时 O(n)。当队列里同时积压几万个节点时，总耗时就会从 O(V + E) 退化到接近 O(V²)。改用 head 指针按 queue[head++] 读取（或使用环形队列）就能恢复真正的 O(1) 出队。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 拓扑排序 (Topological Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

拓扑排序（Topological Sort）是针对有向无环图（DAG）排定依赖先后顺序，解决课程表选修、包依赖安装与编译构建顺序。时间复杂度为 O(V + E)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

## 从准备一桌年夜饭的做菜工序讲起

想象你要独自操办一桌丰盛的年夜饭，厨房里有 `4` 道彼此关联的工序（编号 `0, 1, 2, 3`）：必须先完成 `0` 号工序「熬高汤」，才能继续做 `1` 号「炖佛跳墙」和 `2` 号「煮高汤面」；而只有等 `1` 号和 `2` 号全部出锅，才能执行最后的 `3` 号「拼盘上桌」。如何把这些错综复杂的先后依赖，整理成一条从头到尾绝不撞车的线性施工清单？这就是**拓扑排序（Topological Sort）**专门解决的问题——它针对的是**有向无环图（DAG）**。

如果用最笨的暴力做法，每一轮你都把还没做完的全部任务从头检查一遍，看看谁的前置条件已经全部打钩，这种反复巡检需要花费 $O(V^2 + VE)$ 的时间。而下面这套经典的 **Kahn 算法（基于 BFS 入度的拓扑排序）**，能把整件事优雅地压缩到线性时间 $O(V + E)$。

## 核心顿悟：用「入度」记录每道工序还差几道前置卡点

Kahn 算法的秘诀只需要一个超级接地气的计数器——**入度（`indegree`）**。某个节点的入度，指的就是「它目前还有多少道前置任务没有完工」。

想通了这个含义，整个排期过程就像玩一场爽快的消消乐：我们先统计出所有任务的初始入度，把所有入度等于 `0`（没有任何前置门槛、现在就能立刻动手）的任务一股脑放进队列里。接着，每次从队列里取出一个任务 `u` 写入最终执行清单，代表 `u` 已经顺利完工；然后顺着 `u` 指向下游的所有边，把每个后续任务 `v` 的入度统统减 `1`（划掉一道已经解决的前置卡点）。只要某个下游任务 `v` 的入度刚好降到 `0`，说明它的全部前置条件终于齐活了，立刻把它推进队列排队执行！

因为每个任务最多只会进队 `1` 次、出队 `1` 次，每条依赖边也最多只会被削减 `1` 次，所以总时间复杂度稳稳落在 $O(V + E)$。

## 慢动作手算 4 门课程（或 4 道工序）的排课过程

我们用下方沙盒代码里的同一个例子逐步演练：共有 `4` 项任务 `0, 1, 2, 3`，前置依赖 `prerequisites = [[1, 0], [2, 0], [3, 1], [3, 2]]`（即 `0 -> 1`、`0 -> 2`、`1 -> 3`、`2 -> 3`）。初始化后，各任务入度为 `indeg = [0, 1, 1, 2]`，只有入度为 `0` 的 `0` 号进入初始队列：

| 步骤 | 出队任务 `u` | 解锁下游与入度变化 | 此时入度 `[0, 1, 2, 3]` | 剩余队列 | 已排好清单 `order` |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `0` | `1` 入度 `1->0` 入队；`2` 入度 `1->0` 入队 | `[0, 0, 0, 2]` | `[1, 2]` | `[0]` |
| 第 2 步 | `1` | `3` 入度 `2->1`（尚未清零，暂不入队） | `[0, 0, 0, 1]` | `[2]` | `[0, 1]` |
| 第 3 步 | `2` | `3` 入度 `1->0`，前置全齐，立刻入队！ | `[0, 0, 0, 0]` | `[3]` | `[0, 1, 2]` |
| 第 4 步 | `3` | 无下游任务，队列变空 | `[0, 0, 0, 0]` | 空 | `[0, 1, 2, 3]` |

最后检查清单长度：`order.length === 4` 恰好等于任务总数，说明全部任务都能按 `[0, 1, 2, 3]` 顺利完工！

## 实战与面试必须警惕的三个细节

第一个惊喜特性是**免费附赠有向图环检测**。假如任务清单里出现了互相死锁的循环依赖（比如 `A` 要求先做 `B`，`B` 又要求先做 `A`），那么 `A` 和 `B` 的入度永远都不可能降到 `0`，它们会一直被挡在队列外面！因此等队列变空时，只要发现 `order.length < n`，就能百分之百断定图里存在环，不可能排出任何合法顺序。

第二个超高频失误是**把建图方向写反**。在 LeetCode 207 / 210（课程表）里，输入数组写的是 `[course, pre]`，意思是修 `course` 之前必须先修 `pre`，所以有向边必须从前置课指向后续课，写成 `adj[pre].push(course)` 并且 `indeg[course]++`。面试紧张时一旦写反，整张图的依赖关系就完全颠倒了。

第三个重要常识是**拓扑排序的结果通常不唯一**。回头看刚才的例子，`1` 号和 `2` 号在 `0` 号完成后同时解锁，所以 `[0, 1, 2, 3]` 和 `[0, 2, 1, 3]` 都是完全合法的答案。如果题目额外要求返回「字典序最小」的拓扑序列，不需要大改代码，只需要把普通先进先出队列换成**小根堆（优先队列）**，每次优先弹出编号最小的零入度任务即可。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def find_order(n: int, prerequisites: list[list[int]]) -> list[int]:
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for course, pre in prerequisites:
        adj[pre].append(course)
        indeg[course] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 210: 课程表 II — Kahn BFS 拓扑排序
function findOrder(numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => []);
  const indeg = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    adj[pre].push(course);
    indeg[course]++;
  }
  const q = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);

  const order = [];
  for (let head = 0; head < q.length; head++) {
    const u = q[head];
    order.push(u);
    for (const v of adj[u]) {
      if (--indeg[v] === 0) q.push(v);
    }
  }
  return order.length === numCourses ? order : [];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function findOrder(numCourses: number, prerequisites: [number, number][]): number[] {
  const adj: number[][] = Array.from({ length: numCourses }, () => []);
  const indeg = new Array<number>(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    adj[pre].push(course);
    indeg[course]++;
  }
  const q: number[] = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);
  const order: number[] = [];
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order.length === numCourses ? order : [];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TopologicalSort {
    public static int[] findOrder(int n, int[][] prereqs) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] p : prereqs) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.offer(i);
        int[] order = new int[n];
        int idx = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            order[idx++] = u;
            for (int v : adj.get(u)) if (--indeg[v] == 0) q.offer(v);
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

std::vector<int> findOrder(int n, const std::vector<std::vector<int>>& prereqs) {
    std::vector<std::vector<int>> adj(n);
    std::vector<int> indeg(n, 0);
    for (auto& p : prereqs) { adj[p[1]].push_back(p[0]); indeg[p[0]]++; }
    std::queue<int> q;
    for (int i = 0; i < n; ++i) if (indeg[i] == 0) q.push(i);
    std::vector<int> order;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return (int)order.size() == n ? order : std::vector<int>{};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func FindOrder(n int, prereqs [][2]int) []int {
	adj := make([][]int, n)
	indeg := make([]int, n)
	for _, p := range prereqs {
		adj[p[1]] = append(adj[p[1]], p[0])
		indeg[p[0]]++
	}
	q := []int{}
	for i := 0; i < n; i++ {
		if indeg[i] == 0 { q = append(q, i) }
	}
	order := make([]int, 0, n)
	for len(q) > 0 {
		u := q[0]; q = q[1:]
		order = append(order, u)
		for _, v := range adj[u] {
			indeg[v]--
			if indeg[v] == 0 { q = append(q, v) }
		}
	}
	if len(order) != n { return nil }
	return order
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
/* Kahn's algorithm returning number of ordered nodes */
int topoSort(int n, int adj[][16], int deg[], int indeg[], int order[]) {
    int q[256], head = 0, tail = 0, cnt = 0;
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q[tail++] = i;
    while (head < tail) {
        int u = q[head++];
        order[cnt++] = u;
        for (int i = 0; i < deg[u]; i++) {
            int v = adj[u][i];
            if (--indeg[v] == 0) q[tail++] = v;
        }
    }
    return cnt;
}
```

</details>

## 配套 LeetCode 真题

- [#207 课程表](https://leetcode.cn/problems/course-schedule/) (Medium)
- [#210 课程表 II](https://leetcode.cn/problems/course-schedule-ii/) (Medium)
- [#269 火星词典](https://leetcode.cn/problems/alien-dictionary/) (Hard)

## 常见问题 (FAQ)

**Q: 为什么 Kahn 算法结束后只需判断 order.length < n，就能百分之百确定图里有没有环？**

因为环上的每一个节点都至少被环内的前驱节点指着，它们的入度永远大于等于 1，不可能有任何一个环内节点先降到入度为 0 进入队列。同理，所有依赖这个环的下游节点也会被一起卡死。因此只要存在环，必然有节点永远进不了结果列表，导致 order.length < n；反之若无环（DAG），必能排完全部 n 个节点。

**Q: 一个有向无环图（DAG）的拓扑排序结果唯一吗？怎么求字典序最小的拓扑序？**

一般不唯一。只要某一时刻队列里同时存在多个入度为 0 的独立任务，谁先谁后都是合法的（唯一拓扑序仅当任意时刻队列中同时最多只有 1 个节点，等价于图中存在哈密顿路径）。若题目要求字典序最小，只需把 Kahn 算法里的普通队列替换成小根堆（优先队列），每次总是弹出编号最小的零入度节点，复杂度为 O((V + E) log V)。

**Q: Kahn 算法（BFS 入度法）和 DFS 三色标记后序法实现拓扑排序有什么区别？**

Kahn 算法从前往后正向剥离零入度节点，逻辑直观且迭代执行绝不会爆栈，特别容易顺手改造成求字典序最小序或按层并行调度（求最少需要几个学期修完所有课）。DFS 法用 0/1/2 三种颜色标记未访问、递归栈中、已完成，遇到状态 1 即可判断存在环，并把后序遍历结果反转输出；两者时间复杂度都是 O(V + E)，面试中通常优先推荐 Kahn 算法。

**Q: 做课程表（LC 207 / 210）时为什么很多人把建图方向写反？怎么避免？**

LeetCode 题干规定 [a, b] 表示「要修课程 a 必须先修课程 b」，口语顺读很容易误以为边是 a -> b。养成固定口诀即可杜绝出错：有向边的箭头永远代表「先修指向后修（解锁方向）」，谁被卡着、谁的入度就加 1。因为 a 被 b 卡着，所以是 b -> a，且 indeg[a]++。

**Q: 无向图能做拓扑排序吗？**

不能。拓扑排序的核心语义是表达「A 必须在 B 之前」的非对称先后依赖关系，而无向图的每条边都是双向对称的，相当于 A 依赖 B 且 B 也依赖 A，任何一条无向边本身就构成了长度为 2 的循环依赖，因此拓扑排序严格只定义在有向无环图（DAG）上。

**Q: 拓扑排序在真实软件工程里有哪些无处不在的应用？**

几乎所有依赖管理与流水线系统底层都是拓扑排序：包管理器（npm、pnpm、Maven、Cargo）解析依赖安装顺序并拦截循环依赖；构建工具（Make、Bazel、Webpack、Turborepo）决定模块编译先后次序；大数据与工作流调度引擎（Apache Airflow、Spark DAG）编排任务节点；甚至连 Excel 电子表格在你修改一个单元格后，也是按公式依赖图的拓扑序依次重算下游单元格的。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# 广度优先搜索（BFS） (Breadth-First Search (BFS))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

广度优先搜索（BFS）（Breadth-First Search (BFS)）是用队列像水波一样按层向外扩散，天然保证在无权图和迷宫里首次到达终点即最短路径。时间复杂度为 O(V + E)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

![广度优先搜索（BFS） Whiteboard Diagram](../../../../assets/whiteboard/bfs-zh.jpg)

## 从游乐园寻人说起

想象你和朋友在一家大型游乐园里走散了，园区的广场与小路连成了一张地图，你想找到从你所在的起点 `A` 走到朋友位置 `F` **经过最少路口数**的路线。如果你像深度优先搜索（DFS）那样随便挑一条岔路一头扎进去走到黑，哪怕朋友其实就在隔壁第二个路口，你也可能会顺着一条超长的绕园小道走完半个游乐园才碰见他，必须把所有能通向 `F` 的路径全都搜完比大小，才能确认哪条最短。

广度优先搜索（Breadth-First Search，简称 BFS）换了一套极其稳妥的「同心圆扩张」战术。就像往平静水塘里丢进一颗石子，水波总是先均匀漫过距离中心 `1` 步的所有位置，再漫过距离 `2` 步的所有位置，接着是距离 `3` 步的所有位置。在每条边长度都相同的无权图里，只要你严格按照这个层序往外探索，**第一次摸到终点的那一刻，走过的步数就铁定是全局最少的！**

## 核心顿悟：队列如何把节点锁死在「由近及远」的顺序里？

怎样在代码里保证程序先把距离起点 `1` 步的所有路口都检查完，绝不提前插队去查距离 `2` 步的路口？答案就靠一个遵守「先进先出（FIFO）」纪律的**队列**。

起点 `A` 第一个进入队列；当 `A` 出队时，我们把它所有还没访问过的直接邻居都追加到队尾。接着这些距离 `1` 步的邻居依次出队，它们扩展出来的距离 `2` 步的节点只能老老实实排在队尾，绝对不可能插到同一层还没检查完的兄弟节点前面。如果在每一轮开始前先记下当前队列的长度 `levelSize`，只把这 `levelSize` 个节点统一出队处理完，然后再让步数 `steps` 加 `1`，就能精准统计出起点到任意节点的精确层数。

## 慢动作逐层演示：找从 `A` 到 `F` 的最短步数

我们拿一份精巧的 6 节点有向图演练一遍：`A` 连向 `B, C`，`B` 连向 `D, E`，`C` 连向 `F`，`E` 也连向 `F`，`D` 和 `F` 没有出边。看看队列与已访问集合 `visited` 如何在每一层精准推进：

| 当前层数 `steps` | 本层待出队节点 | 探索邻居与入队动作 | 本层结束后队列 | `visited` 集合 |
| --- | --- | --- | --- | --- |
| 第 `0` 层 | `A` | `A` 不是 `F`；标记并入队 `B, C` | `[B, C]` | `{A, B, C}` |
| 第 `1` 层 | `B`，然后 `C` | `B` 标记并入队 `D, E`；`C` 标记并入队 `F` | `[D, E, F]` | `{A, B, C, D, E, F}` |
| 第 `2` 层 | `D`、`E`、`F` | `D` 无邻居；`E` 看到 `F` 已在 `visited` 中直接跳过；弹出 `F` 命中目标！ | 返回 `2` | `{A, B, C, D, E, F}` |

请特别留意第 `2` 层弹出 `E` 时的那个瞬间：`E` 有一条指向 `F` 的边，但由于上一层处理 `C` 的时候，我们已经在把 `F` 推进队列之前就顺手把 `F` 加入了 `visited`，因此 `E` 直接跳过 `F`，避免了重复把 `F` 再塞进队列一次。最后弹出 `F`，顺利返回最短路径步数 `2`（对应路径 `A -> C -> F`）。

## 写 BFS 最容易引发超时的三个隐蔽陷阱

第一个也是最致命的陷阱，是把 `visited.add(node)` 错写在了**出队的时候**。很多初学者觉得「出队再标记访问过」也没什么大不了，可在一张网格迷宫里，同一层的两个相邻格子往往共享同一个下游格子！如果不在入队前立刻标记，这个共同邻居就会被塞进队列两次，下一层变成四次、八次，队列长度呈指数级爆炸，程序直接超时（TLE）或爆内存。请把这条铁律刻进习惯里：**准备把邻居 `next` 放进队列之前，立刻先标记 `visited.add(next)`**，保证每个节点整个生命周期最多只入队 `1` 次，总时间复杂度稳稳压在 $O(V + E)$。

第二个隐蔽陷阱藏在**队列的出队操作**里。在 JavaScript 中写 `queue.shift()` 或在 Python 中对普通列表写 `list.pop(0)`，每次从数组头部删除元素都会把后面所有元素整体往前搬移一格，单次耗时是 $O(n)$，会让原本 $O(V + E)$ 的 BFS 悄悄退化成 $O(V^2)$！在 JavaScript 里推荐像我们的参考代码那样维护一个只增不减的队头指针 `head++`（或者手写循环队列），在 Python 里则务必使用 `collections.deque` 的 `popleft()`。

第三个边界前提是**边权必须相等**。BFS 只能保证「步数（边数）最少」；一旦地图里每条道路的通行时间或过路费不一样（带权图），经过路口最少的路线未必总耗时最短，这时候必须立刻切换到 **Dijkstra 算法**（如果边权只包含 `0` 和 `1`，则可以使用双端队列实现的 **0-1 BFS**）。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def bfs_shortest_path(graph: dict[str, list[str]], start: str, target: str) -> int:
    q = deque([(start, 0)])
    visited = {start}
    while q:
        node, dist = q.popleft()
        if node == target:
            return dist
        for nxt in graph.get(node, []):
            if nxt not in visited:
                visited.add(nxt)
                q.append((nxt, dist + 1))
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bfsShortestPath(graph, start, target) {
  const queue = [start];
  const visited = new Set([start]);
  let head = 0, steps = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      if (node === target) return steps;
      for (const next of graph[node] || []) {
        if (!visited.has(next)) {
          visited.add(next); // 入队前立即标记！
          queue.push(next);
        }
      }
    }
    steps++;
  }
  return -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function bfsShortestPath(
  graph: Record<string, string[]>,
  start: string,
  target: string
): number {
  const queue: string[] = [start];
  const visited = new Set<string>([start]);
  let head = 0, steps = 0;

  while (head < queue.length) {
    const size = queue.length - head;
    for (let i = 0; i < size; i++) {
      const cur = queue[head++];
      if (cur === target) return steps;
      for (const next of graph[cur] ?? []) {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }
    steps++;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BfsShortestPath {
    public static int solve(Map<String, List<String>> graph, String start, String target) {
        Queue<String> q = new ArrayDeque<>();
        Set<String> visited = new HashSet<>();
        q.offer(start);
        visited.add(start);
        int steps = 0;
        while (!q.isEmpty()) {
            for (int sz = q.size(); sz > 0; sz--) {
                String cur = q.poll();
                if (cur.equals(target)) return steps;
                for (String nxt : graph.getOrDefault(cur, List.of())) {
                    if (visited.add(nxt)) q.offer(nxt);
                }
            }
            steps++;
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

int bfsShortestPath(const std::vector<std::vector<int>>& adj, int start, int target) {
    std::vector<bool> vis(adj.size(), false);
    std::queue<int> q;
    q.push(start); vis[start] = true;
    int steps = 0;
    while (!q.empty()) {
        for (int sz = (int)q.size(); sz > 0; --sz) {
            int u = q.front(); q.pop();
            if (u == target) return steps;
            for (int v : adj[u]) {
                if (!vis[v]) { vis[v] = true; q.push(v); }
            }
        }
        ++steps;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func BFSShortestPath(adj map[string][]string, start, target string) int {
	q := []string{start}
	vis := map[string]bool{start: true}
	steps := 0
	for len(q) > 0 {
		sz := len(q)
		for i := 0; i < sz; i++ {
			u := q[0]; q = q[1:]
			if u == target { return steps }
			for _, v := range adj[u] {
				if !vis[v] {
					vis[v] = true
					q = append(q, v)
				}
			}
		}
		steps++
	}
	return -1
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
/* Adjacency-list BFS using fixed ring queue */
int bfsGridSteps(int n, int adj[][16], int deg[], int start, int target) {
    int q[256], vis[256] = {0}, dist[256] = {0};
    int head = 0, tail = 0;
    q[tail++] = start; vis[start] = 1;
    while (head < tail) {
        int u = q[head++];
        if (u == target) return dist[u];
        for (int i = 0; i < deg[u]; i++) {
            int v = adj[u][i];
            if (!vis[v]) {
                vis[v] = 1;
                dist[v] = dist[u] + 1;
                q[tail++] = v;
            }
        }
    }
    return -1;
}
```

</details>

## 配套 LeetCode 真题

- [#994 腐烂的橘子（多源 BFS）](https://leetcode.cn/problems/rotting-oranges/) (Medium)
- [#102 二叉树的层序遍历](https://leetcode.cn/problems/binary-tree-level-order-traversal/) (Medium)
- [#127 单词接龙](https://leetcode.cn/problems/word-ladder/) (Hard)
- [#1091 二进制矩阵中的最短路径](https://leetcode.cn/problems/shortest-path-in-binary-matrix/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么在无权图里求最短路径首选 BFS 而不是 DFS？**

BFS 依靠队列按距离由近及远逐层扩散，第 k 层的所有节点处理完才会进入第 k+1 层，因此第一次访问到终点时一定经过了最少的边数，可以立刻提前结束。而 DFS 沿着一条路径一路深挖，第一次碰到终点往往绕了远路，必须穷举所有可能路径才能比较出最短的一条，在图上有环或路径众多时极易超时。

**Q: 写 BFS 时为什么必须在「入队前」标记 visited，而不能等到「出队时」再标记？**

如果在出队时才标记，同一层的多个节点（比如二维网格中斜对角的两个格子）都还没轮到共同邻居出队，就会把同一个邻居反复塞进队列里，每一层重复数量翻倍，队列规模瞬间指数爆炸引发超时或爆内存。入队前立刻标记能严格保证每个节点全生命周期只入队 1 次。

**Q: 为什么在 JavaScript 里用 queue.shift() 或 Python 里用 list.pop(0) 写 BFS 会变慢？**

普通动态数组删除第 0 号元素时，需要把后面剩余的全部元素往前挪动一格，单次出队耗时 O(k)，累计下来会让原本 O(V + E) 的 BFS 退化成 O(V²)。JavaScript 可以维护一个单调递增的读取指针 head（queue[head++]），Python 则应导入 collections.deque 并调用 O(1) 的 popleft()。

**Q: 什么是「多源 BFS」（例如 LeetCode 994 腐烂的橘子）？它和普通 BFS 怎么写？**

多源 BFS 解决「有多个起点同时向外扩散，求覆盖全图最短时间或每个点到最近起点的距离」的问题。写法跟普通 BFS 几乎一模一样，唯一区别是在循环开始前，把**所有初始起点一次性全部加入队列并标记为已访问**（就像往水塘里同时丢下好几颗石子），之后正常按层向外推进即可，总时间复杂度依然只是 O(V + E)。

**Q: 「双向 BFS」在单词接龙（LC 127）这类题里为什么能快成百上千倍？**

假设每个节点有 b 个分支、最短路径深度为 d，单向 BFS 搜索面积大约是 b^d；而双向 BFS 同时从起点集合和终点集合两头往中间扩散（每次优先扩展当前较小的一端），两圈水波在深度 d/2 处相遇，搜索总量骤降至 2 × b^(d/2)。例如 b = 10、d = 6 时，节点数从 100 万直降到约 2000！

**Q: 如果图的边权只有 0 和 1 两种，必须上 Dijkstra 的堆吗？**

不需要，改用「0-1 BFS」更快更省代码！用双端队列（Deque）代替普通队列：经过权重为 0 的边时把邻居插到**队头**（距离没增加，立刻优先处理），经过权重为 1 的边时把邻居插到**队尾**（距离加 1，排到下一层）。这样完全省掉了堆的 log V 开销，时间复杂度直降到线性 O(V + E)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

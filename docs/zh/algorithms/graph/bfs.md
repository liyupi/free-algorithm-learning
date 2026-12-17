# 广度优先搜索（BFS） (Breadth-First Search (BFS))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

广度优先搜索（BFS）（Breadth-First Search (BFS)）是用队列像水波一样按层向外扩散，天然保证在无权图和迷宫里首次到达终点即最短路径。时间复杂度为 O(V + E)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

![广度优先搜索（BFS） Whiteboard Diagram](../../../../assets/whiteboard/bfs-zh.jpg)

## 一句话听懂 BFS（广度优先搜索）

往平静的水塘里丢一颗石子，水波会以石子为中心，一圈一圈均匀往外扩散。先波及离中心 1 步的地方，再波及 2 步的地方，接着 3 步……

BFS 干的就是这件事！它用「**队列（先进先出）**」保证所有距离起点 1 步的节点都查完后，才会去查距离 2 步的节点。

## 为什么无权图最短路径必选 BFS？

因为按层推进，**你第一次摸到终点的那一刻，走过的步数一定是最少的！**如果换成 DFS（一条路走到黑），你可能绕了一大圈才碰到终点，还得把所有路径全试完才能比较出最短的。

## 写 BFS 最容易犯的 1 个致命 Bug

很多初学者把 `visited.add(node)` 写在「出队的时候」，结果同一层的两个节点都把共同邻居塞进了队列，队列直接爆炸超时（TLE）！

**铁律**：只要准备把邻居 `next` 推进队列，**入队前就立刻标记 `visited.add(next)`**，保证每个节点整个生命周期最多入队 1 次！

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

**Q: 广度优先搜索（BFS） 的时间和空间复杂度分别是多少？**

广度优先搜索（BFS） 的核心时间复杂度为 O(V + E)，空间复杂度为 O(V)。

**Q: 零基础怎么最快掌握 广度优先搜索（BFS）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 广度优先搜索（BFS）？**

用队列像水波一样按层向外扩散，天然保证在无权图和迷宫里首次到达终点即最短路径。 遇到 广度优先搜索（BFS）、Breadth-First Search (BFS)、bfs 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 广度优先搜索（BFS） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

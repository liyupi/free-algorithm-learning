# 拓扑排序 (Topological Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

拓扑排序（Topological Sort）是针对有向无环图（DAG）排定依赖先后顺序，解决课程表选修、包依赖安装与编译构建顺序。时间复杂度为 O(V + E)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

## 一句话听懂拓扑排序

大学选课表要求：学「数据结构」之前必须先修「程序设计」，学「算法」前必须先修「数据结构」。怎么排出一份合法的学习先后顺序？这就是拓扑排序（Topological Sort）。

## Kahn 算法（BFS 入度法）3 步搞定

1. **统计入度**：记录每门课有几门前置课（入度 `indegree`）。
2. **零入度入队**：把所有不需要前置课（入度为 0）的课程全部放进队列。
3. **学完一门、解锁下游**：每次出队一门课放进结果，把它所有后续课的入度减 1；如果某门课入度降到 0，说明前置条件全齐了，立刻入队！

**顺带附赠环检测**：如果最终结果里的课程数量小于总课程数 `n`，说明有循环依赖（比如 A 依赖 B、B 又依赖 A），图里存在环！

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

**Q: 拓扑排序 的时间和空间复杂度分别是多少？**

拓扑排序 的核心时间复杂度为 O(V + E)，空间复杂度为 O(V)。

**Q: 零基础怎么最快掌握 拓扑排序？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 拓扑排序？**

针对有向无环图（DAG）排定依赖先后顺序，解决课程表选修、包依赖安装与编译构建顺序。 遇到 拓扑排序、Topological Sort、topologicalSort 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 拓扑排序 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

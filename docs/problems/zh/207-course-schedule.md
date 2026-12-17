# #207 课程表 (Course Schedule)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/course-schedule/](https://leetcode.cn/problems/course-schedule/)

课程表（LC 207）等价于检测有向图是否存在环，使用 Kahn 拓扑排序统计每个顶点的入度并从入度为 0 的入门课出发广度优先解锁后续课程，判断出队总数是否等于课程总数，时间为 O(V + E)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | graph | `O(V + E)` | `O(V + E)` |

## 题目核心要求

大学里一共有 numCourses 门课，编号从 0 到 numCourses - 1。题目还给了你一张先修依赖清单，每一项 [a, b] 表示想选课程 a 之前必须先修完课程 b。请你判断存不存在一种合理的排课顺序，能让你把全部课程都修完。

别被「大学排课」这层生活外壳吓住，其实这跟你在编程导航上看技术学习路线是一个道理。想学微服务得先学 Spring Boot，想学 Spring Boot 得先学 Java 基础，这是一条顺畅的先修链。

那什么时候会死活修不完所有课呢？只有一种可能，依赖清单里出现了循环死锁，比如想学 A 必须先学 B，想学 B 又必须先学 A，直接把你原地卡死！

把选课关系画到白板上就一清二楚了。每门课是一个点，每条先修要求 `[a, b]` 就是一条从 `b` 指向 `a` 的有向箭头，代表「修完 `b` 才能解锁 `a`」。

**换句图论黑话来说，这道题就是在判断一张有向图到底是不是有向无环图（DAG）。**

查有向图有没有环，工程里最直观、最好写的套路就是 **Kahn 算法（基于入度的广度优先拓扑排序）**。你可以把自己当成刚开学选课的大一新生，一开始只能先选那些「没有任何前置门槛」的入门课。

在图论里，一门课当前还差几门先修课没修完，正好就叫这个顶点的**入度**。

我们先顺着先修清单准备两样工具，一张邻接表 `graph` 用来记「修完某门课能帮哪些后续课解锁」，一个入度数组 `inDegree` 用来记每门课还差几门前置课。写建图代码时留神箭头方向，`[a, b]` 是把 `a` 塞进 `graph[b]`，同时给 `inDegree[a]` 加 `1`。

建完图后，我们把所有入度等于 `0` 的入门课统统放进队列。接着不断从队头取出一门当前能学的课，把已修课程数 `completed` 加 `1`。

每修完一门课，我们就顺着邻接表通知它的所有后续课程，把它们的入度各自减 `1`，相当于帮它们划掉了一条前置门槛。只要哪门后续课的入度刚好降成 `0`，说明它的门槛全凑齐了，立刻塞进队列安排上！

等队列彻底空了，我们只看一句 `completed === numCourses` 就能定胜负。全出过队说明图里没环，肯定能修完；要是还有课因为入度一直大于 `0` 困在图里出不来，那它们就是被死死锁在环里了，直接返回 `false`。

## 手算推演示例

我们来跟一个 4 门课的排课例子，`numCourses = 4`，先修清单是 `[[1, 0], [2, 0], [3, 1], [3, 2]]`，也就是修完 `0` 才能修 `1` 和 `2`，修完 `1` 和 `2` 才能修 `3`。

建完图后，邻接表里 `0` 指向 `[1, 2]`，`1` 指向 `[3]`，`2` 指向 `[3]`，`3` 没有后续课；初始入度数组 `inDegree` 是 `[0, 1, 1, 2]`。

一开始只有课程 `0` 入度为 `0`，我们把它放进队列，此时 `queue = [0]`，`completed = 0`。第 1 轮弹出课程 `0`，`completed` 变成 `1`，通知 `1` 和 `2` 各自入度减 `1`，`inDegree` 变成 `[0, 0, 0, 2]`，于是 `1` 和 `2` 双双解锁入队，队列变成 `[1, 2]`。

接着弹出课程 `1`，`completed` 变成 `2`，通知课程 `3` 入度从 `2` 降到 `1`（还没归零，先不进队）。再弹出课程 `2`，`completed` 变成 `3`，通知课程 `3` 入度从 `1` 降到 `0`，课程 `3` 终于解锁进队！

最后弹出课程 `3`，`completed` 变成 `4`，队列清空。因为 `completed` 正好等于 `4`，算法返回 `true`。要是我们多加一条 `[0, 3]` 制造闭环，初始入度会变成 `[1, 1, 1, 2]`，一开局队列就是空的，`completed` 停在 `0`，当场返回 `false`。

**复杂度分析**: `O(V + E)` / `O(V + E)` — 设 V 是课程总数 numCourses，E 是先修关系条数。建图需要遍历全部 E 条边，拓扑排序时每个顶点最多进队出队一次、每条边最多扣减入度一次，所以总时间复杂度是 O(V + E)。邻接表、入度数组和队列合起来占用 O(V + E) 空间。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    graph: list[list[int]] = [[] for _ in range(num_courses)]
    in_degree = [0] * num_courses

    for course, pre in prerequisites:
        graph[pre].append(course)
        in_degree[course] += 1

    queue: deque[int] = deque(i for i in range(num_courses) if in_degree[i] == 0)
    completed = 0

    while queue:
        curr = queue.popleft()
        completed += 1
        for nxt in graph[curr]:
            in_degree[nxt] -= 1
            if in_degree[nxt] == 0:
                queue.append(nxt)

    return completed == num_courses
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function canFinish(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const inDegree = new Array(numCourses).fill(0);

  for (const [course, pre] of prerequisites) {
    graph[pre].push(course);
    inDegree[course]++;
  }

  const queue = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  let head = 0;
  let completed = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    completed++;
    for (const next of graph[curr]) {
      inDegree[next]--;
      if (inDegree[next] === 0) queue.push(next);
    }
  }

  return completed === numCourses;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const graph: number[][] = Array.from({ length: numCourses }, () => []);
  const inDegree: number[] = new Array(numCourses).fill(0);

  for (const [course, pre] of prerequisites) {
    graph[pre].push(course);
    inDegree[course]++;
  }

  const queue: number[] = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  let head = 0;
  let completed = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    completed++;
    for (const next of graph[curr]) {
      inDegree[next]--;
      if (inDegree[next] === 0) queue.push(next);
    }
  }

  return completed === numCourses;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) {
            graph.add(new ArrayList<>());
        }
        int[] inDegree = new int[numCourses];

        for (int[] edge : prerequisites) {
            int course = edge[0];
            int pre = edge[1];
            graph.get(pre).add(course);
            inDegree[course]++;
        }

        Deque<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) queue.offer(i);
        }

        int completed = 0;
        while (!queue.isEmpty()) {
            int curr = queue.poll();
            completed++;
            for (int next : graph.get(curr)) {
                if (--inDegree[next] == 0) {
                    queue.offer(next);
                }
            }
        }

        return completed == numCourses;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    bool canFinish(int numCourses, const vector<vector<int>>& prerequisites) {
        vector<vector<int>> graph(numCourses);
        vector<int> inDegree(numCourses, 0);

        for (const auto& edge : prerequisites) {
            int course = edge[0];
            int pre = edge[1];
            graph[pre].push_back(course);
            inDegree[course]++;
        }

        queue<int> q;
        for (int i = 0; i < numCourses; ++i) {
            if (inDegree[i] == 0) q.push(i);
        }

        int completed = 0;
        while (!q.empty()) {
            int curr = q.front();
            q.pop();
            ++completed;
            for (int next : graph[curr]) {
                if (--inDegree[next] == 0) {
                    q.push(next);
                }
            }
        }

        return completed == numCourses;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func canFinish(numCourses int, prerequisites [][]int) bool {
	graph := make([][]int, numCourses)
	inDegree := make([]int, numCourses)

	for _, edge := range prerequisites {
		course, pre := edge[0], edge[1]
		graph[pre] = append(graph[pre], course)
		inDegree[course]++
	}

	queue := []int{}
	for i := 0; i < numCourses; i++ {
		if inDegree[i] == 0 {
			queue = append(queue, i)
		}
	}

	completed := 0
	for len(queue) > 0 {
		curr := queue[0]
		queue = queue[1:]
		completed++
		for _, next := range graph[curr] {
			inDegree[next]--
			if inDegree[next] == 0 {
				queue = append(queue, next)
			}
		}
	}

	return completed == numCourses
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 这道题如果改用深度优先搜索三色标记法来查环，跟 Kahn 拓扑排序比有什么差别？**

三色 DFS 会把节点标成「未访问、正在当前路径中、已确认无环」三种状态，搜的时候一撞见「正在路径中」的节点就能立刻报有环并提前退出。不过 Kahn 拓扑排序全程迭代，完全不怕深图递归爆栈，而且顺手记下出队顺序就能直接拿下进阶题「课程表 II」。

**Q: 如果某门课完全没出现在先修清单里，Kahn 算法会不会把它漏掉？**

完全不会漏。因为初始化入队列时我们会遍历从 `0` 到 `numCourses - 1` 的全部课程，没出现在先修清单里的孤立课程入度天生是 `0`，第一轮就会直接进队并算进已完成总数里。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

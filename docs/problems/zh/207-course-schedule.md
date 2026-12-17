# #207 课程表 (Course Schedule)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/course-schedule/](https://leetcode.cn/problems/course-schedule/)

课程表问题等价于检测有向图是否存在环，使用 Kahn 拓扑排序算法统计各节点入度并从入度为 0 的节点出发广度优先解锁后续课程，最终判断出队总数是否等于课程总数，时间为 O(V + E)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | graph | `O(V + E)` | `O(V + E)` |

## 题目核心要求

大学里共有 numCourses 门课，编号从 0 到 numCourses - 1。同时给你一张先修依赖清单，其中每一项 [a, b] 表示想选修课程 a 之前必须先修完课程 b。请你判断是否存在一种合理的排课顺序，能够让你把所有课程全部修完。

先别急着被「课程排期」的壳子唬住，我们把选课关系画到白板上就会恍然大悟：每一门课就是一个顶点，每一条先修要求 `[a, b]` 就是一条从 `b` 指向 `a` 的有向箭头，意思是「修完 b 才能解锁 a」。什么时候会死活修不完所有课程呢？只有一种可能，那就是依赖关系里出现了循环死锁，比如想学 A 必须先学 B，想学 B 又必须先学 A。换句话说，这道题就是在判断一张有向图是不是**有向无环图（DAG）**。

检验有向图有没有环，工程里最直观、最好写的办法就是 **Kahn 算法（基于入度的广度优先拓扑排序）**。你想象自己是一名正在选课的大一新生：刚开学时，你只能先选那些「没有任何先修门槛」的入门课。在图论里，一门课还有几门先修课没修完，正好就是这个顶点的**入度**。

于是我们可以这样设计流程。首先根据先修清单建好两样数据结构：一张邻接表 `graph`，用来记录「修完某门课之后能帮哪些后续课程解锁」；一个入度数组 `inDegree`，用来记录每门课当前还差几门先修课。接着我们把所有入度等于 0 的入门课全部放进队列里。

随后我们不断从队列里取出一门当前能修的课，并把已经修完的课程总数 `completed` 加 1。修完这门课以后，我们顺着邻接表通知它的每一门后续课程，把它们的入度各自减 1——相当于帮它们划掉了一项前置要求。只要某门后续课程的入度刚好降到了 0，就说明它的先修条件全部凑齐了，我们立刻把它推进队列里安排学习。等队列彻底变空时，我们只需要检查 `completed === numCourses` 是否成立：如果所有课程都顺利出过队，说明图中没有环，能够全部修完；如果还有课程因为入度始终大于 0 而困在图里出不来，那就说明它们被锁在了环里，直接返回假。

## 手算推演示例

我们来跟踪一个 4 门课的排课例子：numCourses = 4，先修关系是 [[1, 0], [2, 0], [3, 1], [3, 2]]，也就是修完 0 才能修 1 和 2，修完 1 和 2 才能修 3。

建图以后，邻接表里 0 指向 [1, 2]，1 指向 [3]，2 指向 [3]，3 没有后续课；初始入度数组 inDegree 是 [0, 1, 1, 2]。

我们把唯一入度为 0 的课程 0 放进队列，此时 queue = [0]，completed = 0。第一轮弹出课程 0，completed 变成 1，通知 1 和 2 各自入度减 1，inDegree 变成 [0, 0, 0, 2]。课程 1 和 2 的入度都刚归零，双双入队，queue 变成 [1, 2]。

接着弹出课程 1，completed 变成 2，通知课程 3 入度从 2 降到 1（还没归零，暂不入队）。再弹出课程 2，completed 变成 3，通知课程 3 入度从 1 降到 0，课程 3 终于解锁入队！最后弹出课程 3，completed 变成 4，队列清空。因为 completed 等于 4，算法返回真。如果我们再额外加一条 [0, 3] 制造闭环，初始入度会变成 [1, 1, 1, 2]，一开始连队列都是空的，completed 停在 0，立刻返回假。

**复杂度分析**: `O(V + E)` / `O(V + E)` — 设 V 为课程总数 numCourses，E 为先修关系条数。建图需要遍历全部 E 条边，拓扑排序时每个顶点最多入队出队一次，每条边最多被扣减入度一次，因此总时间复杂度是 O(V + E)。邻接表、入度数组和队列共同占用 O(V + E) 空间。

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

**Q: 这道题用深度优先搜索三色标记法来判断是否存在环有什么优缺点？**

三色 DFS 把节点分成「未访问、正在当前递归路径中、已完成确认无环」三种状态，在搜索时如果撞见「正在路径中」的节点就立刻发现环，可以提前终止。不过 Kahn 拓扑排序完全是迭代写法，没有递归爆栈风险，而且顺手把出队顺序存下来就能直接搞定进阶题「课程表 II」。

**Q: 如果题目里某门课完全没有出现在先修清单里，Kahn 算法会漏掉它吗？**

不会漏掉。因为我们一开始会遍历从 0 到 numCourses - 1 的所有课程，那些没有任何前置约束的孤立课程入度天生为 0，在第一轮就会直接入队并计入已完成课程数。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

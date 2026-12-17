# #207 Course Schedule (课程表)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/course-schedule/](https://leetcode.com/problems/course-schedule/)

Course Schedule reduces to cycle detection in a directed graph; Kahn's BFS topological sort peels off zero in-degree vertices and checks whether all V courses are processed in O(V + E) time and O(V + E) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | graph | `O(V + E)` | `O(V + E)` |

## Original Summary

There are numCourses courses labeled 0 to numCourses - 1 along with prerequisite pairs [a, b], meaning you must finish course b before taking course a. Determine whether it is possible to complete every course.

Strip away the course-registration story and the graph structure shines through immediately: each course is a vertex, and every prerequisite pair `[a, b]` is a directed edge `b -> a` meaning "completing `b` unlocks `a`." The only reason you could ever fail to finish all courses is a cyclic dependency (A requires B while B requires A). In short, we are testing whether a directed graph is a **Directed Acyclic Graph (DAG)**.

The cleanest way to test this is **Kahn's Algorithm** (BFS topological sort via in-degrees). Think like a student planning semesters: on day one, you can only enroll in courses that have zero unfinished prerequisites. In graph terms, the number of prerequisites still blocking a course is its **in-degree**.

We build two structures from `prerequisites`: an adjacency list `graph[b]` storing every course `a` unlocked by `b`, and an `inDegree` array counting how many prerequisites each course needs. Notice the edge direction carefully: `[a, b]` adds `a` to `graph[b]` and increments `inDegree[a]`.

Next, enqueue every course with `inDegree === 0`. While the queue is non-empty, dequeue a course, increment `completed`, and decrement the in-degree of each dependent course in `graph[curr]`. Whenever a neighbor's in-degree drops to `0`, all of its prerequisites are satisfied, so push it into the queue. When the queue empties, every acyclic course has been processed while any course trapped in a cycle still has a positive in-degree—so simply return `completed === numCourses`.

## Fresh Dry-Run Example

Let us trace `numCourses = 4` with `prerequisites = [[1, 0], [2, 0], [3, 1], [3, 2]]`.

Building the directed edges gives `0 -> [1, 2]`, `1 -> [3]`, `2 -> [3]`, and `inDegree = [0, 1, 1, 2]`.

Only course `0` has in-degree `0`, so `queue = [0]` and `completed = 0`. Popping `0` sets `completed = 1` and lowers `inDegree[1]` and `inDegree[2]` to `0`, enqueueing both `1` and `2`.

Popping `1` sets `completed = 2` and drops `inDegree[3]` from `2` to `1`. Popping `2` sets `completed = 3` and drops `inDegree[3]` to `0`, unlocking and enqueueing `3`. Popping `3` sets `completed = 4`, and the queue empties. Since `completed === 4`, we return `true`. Adding `[0, 3]` would give `inDegree = [1, 1, 1, 2]`, leaving the initial queue empty and returning `false`.

**Complexity**: `O(V + E)` / `O(V + E)` — With V courses and E prerequisite edges, building the graph visits every edge once and Kahn's BFS processes each vertex and edge at most once for O(V + E) time. The adjacency list, in-degree array, and queue take O(V + E) space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: How does 3-color DFS cycle detection compare with Kahn's BFS algorithm?**

3-color DFS marks vertices unvisited, visiting (on current recursion stack), and visited, stopping as soon as it sees a back-edge. Kahn's BFS is iterative (no recursion stack overflow) and recording the dequeue order directly solves Course Schedule II.

**Q: What if a course never appears in `prerequisites` at all?**

It will not be missed. Because we loop across all course indices `0..numCourses - 1`, any standalone course starts with `inDegree === 0`, enters the queue immediately, and gets counted in `completed`.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.

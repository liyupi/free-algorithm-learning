# SPFA 最短路算法 (SPFA Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

SPFA 最短路算法（SPFA Algorithm）是Bellman-Ford 的队列优化版：只对距离刚变短的节点继续松弛邻居，稀疏带负权图平均近 O(kE)。时间复杂度为 O(kE) / O(VE)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(kE) / O(VE)` | `O(V)` | `O(kE) / O(VE)` |

## 一句话建立直觉

**SPFA 最短路算法**属于「图论算法」核心板块。用最通俗的话来说：Bellman-Ford 的队列优化版：只对距离刚变短的节点继续松弛邻居，稀疏带负权图平均近 O(kE)。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **SPFA 最短路算法** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(kE) / O(VE)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「SPFA 最短路算法、SPFA Algorithm、spfa、队列优化Bellman-Ford」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **SPFA 最短路算法** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def spfa(n: int, edges: list[tuple[int, int, int]], start: int) -> list[float] | None:
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
    dist = [float("inf")] * n
    in_queue = [False] * n
    cnt = [0] * n
    dist[start] = 0
    q = deque([start])
    in_queue[start] = True
    while q:
        u = q.popleft()
        in_queue[u] = False
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                if not in_queue[v]:
                    q.append(v)
                    in_queue[v] = True
                    cnt[v] += 1
                    if cnt[v] >= n:
                        return None  # Negative cycle
    return dist
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function spfa(n, edges, start) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);

  const dist = Array(n).fill(Infinity);
  const inQueue = Array(n).fill(false);
  const count = Array(n).fill(0);
  dist[start] = 0;

  const queue = [start];
  inQueue[start] = true;
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    inQueue[u] = false;
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        if (!inQueue[v]) {
          queue.push(v);
          inQueue[v] = true;
          if (++count[v] >= n) return null; // 检测到负权环
        }
      }
    }
  }
  return dist;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function spfa(n: number, edges: [number, number, number][], start: number): number[] | null {
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);
  const dist = Array<number>(n).fill(Infinity);
  const inQueue = Array<boolean>(n).fill(false);
  const cnt = Array<number>(n).fill(0);
  dist[start] = 0;
  const q = [start];
  inQueue[start] = true;
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    inQueue[u] = false;
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        if (!inQueue[v]) {
          q.push(v);
          inQueue[v] = true;
          if (++cnt[v] >= n) return null;
        }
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

public class SPFA {
    public static int[] shortestPath(int n, int[][] edges, int start) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});

        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE / 2);
        boolean[] inQ = new boolean[n];
        int[] cnt = new int[n];
        dist[start] = 0;
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.offer(start);
        inQ[start] = true;

        while (!q.isEmpty()) {
            int u = q.poll();
            inQ[u] = false;
            for (int[] edge : adj.get(u)) {
                int v = edge[0], w = edge[1];
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    if (!inQ[v]) {
                        q.offer(v);
                        inQ[v] = true;
                        if (++cnt[v] >= n) return null;
                    }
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
#include <vector>
#include <queue>
#include <climits>

std::vector<int> spfa(int n, const std::vector<std::vector<std::pair<int,int>>>& adj, int start) {
    std::vector<int> dist(n, INT_MAX / 2), cnt(n, 0);
    std::vector<bool> inQ(n, false);
    std::queue<int> q;
    dist[start] = 0;
    q.push(start);
    inQ[start] = true;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        inQ[u] = false;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (!inQ[v]) {
                    q.push(v);
                    inQ[v] = true;
                    if (++cnt[v] >= n) return {}; // Negative cycle
                }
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
package graph

import "math"

func SPFA(n int, edges [][3]int, start int) ([]int, bool) {
	adj := make([][][2]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], [2]int{e[1], e[2]})
	}
	dist := make([]int, n)
	for i := range dist {
		dist[i] = math.MaxInt32 / 2
	}
	inQ := make([]bool, n)
	cnt := make([]int, n)
	dist[start] = 0
	q := []int{start}
	inQ[start] = true
	for len(q) > 0 {
		u := q[0]
		q = q[1:]
		inQ[u] = false
		for _, ed := range adj[u] {
			v, w := ed[0], ed[1]
			if dist[u]+w < dist[v] {
				dist[v] = dist[u] + w
				if !inQ[v] {
					q = append(q, v)
					inQ[v] = true
					cnt[v]++
					if cnt[v] >= n {
						return nil, false
					}
				}
			}
		}
	}
	return dist, true
}
```

</details>

## 配套 LeetCode 真题

- [#743 网络延迟时间](https://leetcode.cn/problems/network-delay-time/) (Medium)
- [#787 K 站中转内最便宜的航班](https://leetcode.cn/problems/cheapest-flights-within-k-stops/) (Medium)

## 常见问题 (FAQ)

**Q: SPFA 最短路算法 的时间和空间复杂度分别是多少？**

SPFA 最短路算法 的核心时间复杂度为 O(kE) / O(VE)，空间复杂度为 O(V)。

**Q: 零基础怎么最快掌握 SPFA 最短路算法？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 SPFA 最短路算法？**

Bellman-Ford 的队列优化版：只对距离刚变短的节点继续松弛邻居，稀疏带负权图平均近 O(kE)。 遇到 SPFA 最短路算法、SPFA Algorithm、spfa 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: SPFA 最短路算法 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

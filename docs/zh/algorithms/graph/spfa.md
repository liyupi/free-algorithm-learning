# SPFA 最短路算法 (SPFA Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

SPFA 最短路算法（SPFA Algorithm），作为 Bellman-Ford 的队列优化版，只对距离刚变短的节点继续松弛邻居，稀疏带负权图平均近 O(kE)。它的典型时间复杂度为 O(kE) / O(VE)，空间复杂度为 O(V)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(kE) / O(VE)` | `O(V)` | `O(kE) / O(VE)` |

## 别再全图瞎转悠了

刚写完 Bellman-Ford，鱼皮盯着刚才的手算表忍不住吐槽。在第 3 轮的时候，明明只有 `B` 的最短距离刚刚变小了，结果 Bellman-Ford 却把 `A` 和 `C` 发出的边全部又重算了一遍，纯属做无用功！

顺着这个痛点往下想，优化思路一下子就出来了。**只有刚刚距离变短的节点，才有可能帮它的邻居变得更短**。如果某个节点这一轮压根没更新，它发出去的边根本没必要再去检查。

把「距离刚变短的节点」塞进一个先进先出的队列里，每次从队头取出一个点，专门松弛它连出去的邻居，邻居一旦变短就也进队排队。这就是 SPFA 算法（队列优化版的 Bellman-Ford）。

## 手算一遍队列怎么传播

还是用那张带负权边的 4 节点图，边是 `A -> B (2)`、`A -> C (5)`、`C -> B (-4)`、`B -> D (3)`。

除了 `dist` 数组和队列 `q`，我们再配一个布尔数组 `inQueue`，记录每个节点现在是不是已经在队列里排队了，防止同一个节点被反复塞进去浪费时间。

初始状态 `dist = [0, ∞, ∞, ∞]`，把起点 `A` 入队，`q = [A]`。

1. 弹出 `A`（距离 0），松弛它的两条出边。`B` 更新成 2 并入队，`C` 更新成 5 并入队。此时 `q = [B, C]`。
2. 弹出 `B`（距离 2），松弛 `B -> D`，`D` 更新成 5 并入队。此时 `q = [C, D]`。
3. 弹出 `C`（距离 5），松弛 `C -> B (-4)`，发现 `5 - 4 = 1 < 2`，`B` 居然又变短了！检查发现 `B` 现在不在队列里，立刻把 `B` 重新放回队尾。此时 `q = [D, B]`。
4. 弹出 `D`（距离 5），没有出边，跳过。此时 `q = [B]`。
5. 弹出 `B`（新距离 1），重新松弛 `B -> D`，把 `D` 刷新成 `1 + 3 = 4`，再让 `D` 入队。此时 `q = [D]`。
6. 弹出 `D`（距离 4），没有出边，队列空了，大功告成！

你看整个过程，`A` 和 `C` 从头到尾只出队处理过 1 次，精准避开了大量无效松弛，最后同样拿到正确答案 `A = 0, B = 1, C = 5, D = 4`。

## 怎么顺手抓负权环

如果图里存在负权环，环上的节点距离就会越更新越小，导致它们一遍又一遍反复进队出队，队列永远空不了！

抓它的办法很简单，额外开一个计数数组 `cnt[v]`，记录节点 `v` 一共入队过多少次（或者记录到达 `v` 的最短路包含几条边）。在一张 $V$ 个点的图里，正常节点最多入队 $V - 1$ 次，**一旦某个节点的入队次数达到 $V$，说明肯定陷入负权环了**，直接报警退出就行。

## 什么时候好用又稳妥

在普通的随机稀疏图上，SPFA 跑得飞快，平均每个节点只进出队列常数 $k$ 次，均摊复杂度接近 $O(kE)$，比纯 Bellman-Ford 痛快太多了。

但一定要认清它的底细，**SPFA 的最坏时间复杂度依然是 $O(VE)$**！竞赛圈里甚至有专门针对它的「网格图」「菊花图」卡常数据，专门让节点反复进队把 SPFA 拖到超时。

所以工程和面试里有一条铁律，只要图里所有边权都非负，无脑选堆优化 Dijkstra；只有在明确存在负权边、图又比较稀疏，或者要跑费用流算法时，才请 SPFA 出场。

## 几个容易踩的坑

最经典的失误就是忘了重置 `inQueue` 标记。节点 `u` 从队头弹出的一瞬间，必须立刻执行 `inQueue[u] = false`！如果忘了这一句，后面就像刚才的 `B` 一样被负权边再次更新时，程序会误以为它还在队列里而不让它重新入队，后面的节点全都会算错。

另外注意，如果只是判断全图任意位置存不存在负权环，单靠起点入队可能走不到孤立的负环，需要一开始把所有节点距离全设为 0 并一次性全部入队。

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

SPFA 最短路算法 的核心时间复杂度为 O(kE) / O(VE)，空间复杂度为 O(V)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 SPFA 最短路算法？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 SPFA 最短路算法？**

作为 Bellman-Ford 的队列优化版，只对距离刚变短的节点继续松弛邻居，稀疏带负权图平均近 O(kE)。在图论算法相关的刷题或工程研发中，当你遇到与 SPFA 最短路算法、SPFA Algorithm、spfa 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，SPFA 最短路算法 往往是兼顾代码可读性与执行效率的优选方案。

**Q: SPFA 最短路算法 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: SPFA 最短路算法 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，SPFA 最短路算法 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 SPFA 最短路算法 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

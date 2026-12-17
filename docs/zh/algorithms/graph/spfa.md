# SPFA 最短路算法 (SPFA Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/spfa?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

SPFA 最短路算法（SPFA Algorithm）是Bellman-Ford 的队列优化版：只对距离刚变短的节点继续松弛邻居，稀疏带负权图平均近 O(kE)。时间复杂度为 O(kE) / O(VE)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(kE) / O(VE)` | `O(V)` | `O(kE) / O(VE)` |

## 一句话建立直觉

**SPFA 最短路算法** 属于「图论算法」核心板块。用最通俗的大白话来理解，Bellman-Ford 的队列优化版：只对距离刚变短的节点继续松弛邻居，稀疏带负权图平均近 O(kE)。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **SPFA 最短路算法**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(kE) / O(VE)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「SPFA 最短路算法、SPFA Algorithm、spfa、队列优化Bellman-Ford」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **SPFA 最短路算法** 来打破性能瓶颈。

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

Bellman-Ford 的队列优化版：只对距离刚变短的节点继续松弛邻居，稀疏带负权图平均近 O(kE)。在图论算法相关的刷题或工程研发中，当你遇到与 SPFA 最短路算法、SPFA Algorithm、spfa 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，SPFA 最短路算法 往往是兼顾代码可读性与执行效率的优选方案。

**Q: SPFA 最短路算法 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: SPFA 最短路算法 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，SPFA 最短路算法 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 SPFA 最短路算法 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

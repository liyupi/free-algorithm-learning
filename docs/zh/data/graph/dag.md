# 有向无环图（DAG） (Directed Acyclic Graph (DAG))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

有向无环图（DAG）（Directed Acyclic Graph (DAG)）是没有任何环路的有向图，天然支持拓扑排序与线性 DP，支撑 Git 提交历史、Airflow 与 Spark 任务编排。典型操作复杂度：访问 O(deg)、查找 O(V+E)、插入 O(1)、删除 O(deg)，空间复杂度 O(V + E)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

## 一句话建立直觉

**有向无环图（DAG）** 属于「图结构」核心板块。用最通俗的大白话来理解，没有任何环路的有向图，天然支持拓扑排序与线性 DP，支撑 Git 提交历史、Airflow 与 Spark 任务编排。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **有向无环图（DAG）**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(deg)` | 按位置或键读取元素 |
| 查找（Search） | `O(V+E)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(deg)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(V + E)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「有向无环图（DAG）、Directed Acyclic Graph (DAG)、dag、DAG」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **有向无环图（DAG）** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def topo_order_if_dag(n: int, edges: list[tuple[int, int]]) -> list[int] | None:
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 验证有向图是否为无环图（DAG）并输出一个合法拓扑序（Kahn 算法）
function topologicalOrderIfDAG(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const indeg = Array(n).fill(0);
  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }

  const q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  const order = [];
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order.length === n ? order : null; // null 表示存在环
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function topologicalOrderIfDAG(n: number, edges: [number, number][]): number[] | null {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const indeg = Array<number>(n).fill(0);
  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }
  const q: number[] = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  const order: number[] = [];
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order.length === n ? order : null;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DAGCheck {
    public static int[] topoOrder(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : edges) { adj.get(e[0]).add(e[1]); indeg[e[1]]++; }
        ArrayDeque<Integer> q = new ArrayDeque<>();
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

std::vector<int> topoOrderIfDAG(int n, const std::vector<std::pair<int,int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    std::vector<int> indeg(n, 0);
    for (auto [u, v] : edges) { adj[u].push_back(v); indeg[v]++; }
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
package graph

func TopoOrderIfDAG(n int, edges [][2]int) ([]int, bool) {
	adj := make([][]int, n)
	indeg := make([]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		indeg[e[1]]++
	}
	var q, order []int
	for i := 0; i < n; i++ {
		if indeg[i] == 0 { q = append(q, i) }
	}
	for len(q) > 0 {
		u := q[0]; q = q[1:]
		order = append(order, u)
		for _, v := range adj[u] {
			indeg[v]--
			if indeg[v] == 0 { q = append(q, v) }
		}
	}
	return order, len(order) == n
}
```

</details>

## 配套 LeetCode 真题

- [#207 课程表](https://leetcode.cn/problems/course-schedule/) (Medium)
- [#797 所有可能的路径](https://leetcode.cn/problems/all-paths-from-source-to-target/) (Medium)

## 常见问题 (FAQ)

**Q: 有向无环图（DAG） 的时间和空间复杂度分别是多少？**

有向无环图（DAG） 的核心时间复杂度为 O(V+E)，空间复杂度为 O(V + E)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 有向无环图（DAG）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 有向无环图（DAG）？**

没有任何环路的有向图，天然支持拓扑排序与线性 DP，支撑 Git 提交历史、Airflow 与 Spark 任务编排。在图结构相关的刷题或工程研发中，当你遇到与 有向无环图（DAG）、Directed Acyclic Graph (DAG)、dag 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，有向无环图（DAG） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 有向无环图（DAG） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 有向无环图（DAG） 在真实后端或前端软件工程中有哪些应用？**

作为图结构中的基础构建模块，有向无环图（DAG） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 有向无环图（DAG） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

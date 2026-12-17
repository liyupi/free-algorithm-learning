# 有向无环图（DAG） (Directed Acyclic Graph (DAG))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/dag?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

有向无环图（DAG）（Directed Acyclic Graph (DAG)），没有任何环路的有向图，天然支持拓扑排序与线性 DP，支撑 Git 提交历史、Airflow 与 Spark 任务编排。它的典型操作复杂度为访问 O(deg)、查找 O(V+E)、插入 O(1)、删除 O(deg)，空间复杂度为 O(V + E)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

## 穿袜子和穿鞋的顺序

每天早上鱼皮准备出门上班，脑子里其实都在执行一套严格的先后流程。必须先穿袜子才能穿鞋，必须先刷牙洗脸才能涂防晒霜，至于先烧开水还是先穿外套，先后顺序压根儿无所谓。

现在想象一个荒唐的规矩，有人要求你「必须先穿鞋才能穿袜子，同时又必须先穿袜子才能穿鞋」。那你站在玄关能直接卡死到天黑，彻底陷入死锁。

这种**带有明确先后依赖、而且绝对不允许兜圈子循环依赖**的图结构，就是计算机世界里大名鼎鼎的 DAG。

## 两个条件缺一不可

DAG 是 Directed Acyclic Graph 的缩写，拆开翻译就是「有向无环图」。名字已经把它的两大铁律写在了脸上。

1. 必须是有向图，每一条边都带着箭头，代表「前驱必须先于后继完成」。
2. 必须彻底无环，从任意一个节点出发，顺着箭头走下去永远不可能绕回自己。

只要满足这两条，DAG 就会赠送你一个极其强大的性质，它一定存在至少一种合法的排队执行顺序，让所有箭头的起点都排在终点前面。把这份合法顺序找出来的算法，叫做「拓扑排序」。而且因为没有环路打转，咱们还能放心地顺着依赖顺序做动态规划，绝不会出现死循环。

## 跟着手算课程排课表

假设鱼皮设计了 4 门编程课。学完「基础语法」才能学「数据结构」和「数据库」，而把「数据结构」和「数据库」全拿下后，才能解锁「算法实战」。

用最直观的 Kahn 拓扑排序手算一遍顺序。

1. 统计每门课的入度（前置课数量）。「基础语法」为 `0`，「数据结构」和「数据库」都是 `1`，「算法实战」为 `2`。
2. 先学入度为 `0` 的「基础语法」，再把它指向的两门后继课入度各减 `1`。
3. 现在「数据结构」和「数据库」入度同时变 `0`，随便先学哪门都行！学完后把「算法实战」入度减到 `0`。
4. 解锁「算法实战」，全部学完！

假如有人手误加了一条「算法实战 -> 基础语法」的箭头构成闭环，4 门课入度全都不为 `0`，队列一开始就空了，程序一秒就能揪出循环依赖！

## 工程场景与避坑

Git 提交历史、Maven 和 npm 包依赖解析、Spark 和 Airflow 大数据任务编排、前端 Webpack 打包，底层全都是 DAG。

用 DAG 有两个小坑。第一是误以为拓扑排序结果唯一，其实像「数据结构」和「数据库」彼此无关，谁排前面都合法，一份 DAG 往往有多种正确顺序。

第二是判断有向图是不是 DAG 时，最后务必核对「出队节点总数是否等于全图总节点数 `V`」，只要少于 `V` 就说明图里藏着环路。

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

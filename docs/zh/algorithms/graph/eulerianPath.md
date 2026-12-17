# 欧拉路径（一笔画） (Eulerian Path (Hierholzer))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

欧拉路径（一笔画）（Eulerian Path (Hierholzer)）是Hierholzer 算法 O(E) 解决经典「一笔画走完所有边」与 LeetCode 重新安排行程。时间复杂度为 O(E log E)，空间复杂度为 O(V + E)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E log E)` | `O(V + E)` | `O(E log E)` |

## 一句话建立直觉

**欧拉路径（一笔画）** 属于「图论算法」核心板块。用最通俗的大白话来理解，Hierholzer 算法 O(E) 解决经典「一笔画走完所有边」与 LeetCode 重新安排行程。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **欧拉路径（一笔画）**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(E log E)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V + E)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「欧拉路径（一笔画）、Eulerian Path (Hierholzer)、eulerianPath、一笔画」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **欧拉路径（一笔画）** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict

def find_eulerian_path(tickets: list[list[str]], start: str = "JFK") -> list[str]:
    adj = defaultdict(list)
    for u, v in sorted(tickets, reverse=True):
        adj[u].append(v)
    route, stack = [], [start]
    while stack:
        while adj[stack[-1]]:
            stack.append(adj[stack[-1]].pop())
        route.append(stack.pop())
    return route[::-1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// Hierholzer 算法求字典序最小欧拉路径（LC 332 重新安排行程模板）
function findEulerianPath(tickets, start = "JFK") {
  const adj = new Map();
  for (const [u, v] of tickets) {
    if (!adj.has(u)) adj.set(u, []);
    adj.get(u).push(v);
  }
  for (const list of adj.values()) list.sort().reverse(); // 逆序便于 O(1) pop

  const route = [];
  const stack = [start];
  while (stack.length) {
    const u = stack[stack.length - 1];
    const nexts = adj.get(u);
    if (nexts && nexts.length > 0) {
      stack.push(nexts.pop());
    } else {
      route.push(stack.pop());
    }
  }
  return route.reverse();
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function findEulerianPath(tickets: [string, string][], start = "JFK"): string[] {
  const adj = new Map<string, string[]>();
  for (const [u, v] of tickets) {
    const list = adj.get(u) ?? [];
    list.push(v);
    adj.set(u, list);
  }
  for (const list of adj.values()) list.sort().reverse();
  const route: string[] = [];
  const stack = [start];
  while (stack.length) {
    const u = stack[stack.length - 1];
    const nexts = adj.get(u);
    if (nexts && nexts.length) stack.push(nexts.pop()!);
    else route.push(stack.pop()!);
  }
  return route.reverse();
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class EulerianPath {
    public static List<String> findItinerary(List<List<String>> tickets) {
        Map<String, PriorityQueue<String>> adj = new HashMap<>();
        for (List<String> t : tickets) {
            adj.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).offer(t.get(1));
        }
        LinkedList<String> route = new LinkedList<>();
        Deque<String> stack = new ArrayDeque<>();
        stack.push("JFK");
        while (!stack.isEmpty()) {
            PriorityQueue<String> pq = adj.get(stack.peek());
            if (pq != null && !pq.isEmpty()) stack.push(pq.poll());
            else route.addFirst(stack.pop());
        }
        return route;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <string>
#include <unordered_map>
#include <queue>
#include <algorithm>

std::vector<std::string> findItinerary(const std::vector<std::pair<std::string,std::string>>& tickets) {
    std::unordered_map<std::string, std::priority_queue<std::string, std::vector<std::string>, std::greater<>>> adj;
    for (const auto& [u, v] : tickets) adj[u].push(v);
    std::vector<std::string> route, st = {"JFK"};
    while (!st.empty()) {
        auto& pq = adj[st.back()];
        if (!pq.empty()) { st.push_back(pq.top()); pq.pop(); }
        else { route.push_back(st.back()); st.pop_back(); }
    }
    std::reverse(route.begin(), route.end());
    return route;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

import "sort"

func FindEulerianPath(tickets [][2]string, start string) []string {
	adj := map[string][]string{}
	for _, t := range tickets {
		adj[t[0]] = append(adj[t[0]], t[1])
	}
	for k := range adj {
		sort.Sort(sort.Reverse(sort.StringSlice(adj[k])))
	}
	var route []string
	stack := []string{start}
	for len(stack) > 0 {
		u := stack[len(stack)-1]
		if len(adj[u]) > 0 {
			nxt := adj[u][len(adj[u])-1]
			adj[u] = adj[u][:len(adj[u])-1]
			stack = append(stack, nxt)
		} else {
			route = append(route, u)
			stack = stack[:len(stack)-1]
		}
	}
	for i, j := 0, len(route)-1; i < j; i, j = i+1, j-1 {
		route[i], route[j] = route[j], route[i]
	}
	return route
}
```

</details>

## 配套 LeetCode 真题

- [#332 重新安排行程](https://leetcode.cn/problems/reconstruct-itinerary/) (Hard)
- [#2097 合法重新排列数对](https://leetcode.cn/problems/valid-arrangement-of-pairs/) (Hard)

## 常见问题 (FAQ)

**Q: 欧拉路径（一笔画） 的时间和空间复杂度分别是多少？**

欧拉路径（一笔画） 的核心时间复杂度为 O(E log E)，空间复杂度为 O(V + E)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 欧拉路径（一笔画）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 欧拉路径（一笔画）？**

Hierholzer 算法 O(E) 解决经典「一笔画走完所有边」与 LeetCode 重新安排行程。在图论算法相关的刷题或工程研发中，当你遇到与 欧拉路径（一笔画）、Eulerian Path (Hierholzer)、eulerianPath 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，欧拉路径（一笔画） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 欧拉路径（一笔画） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 欧拉路径（一笔画） 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，欧拉路径（一笔画） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 欧拉路径（一笔画） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

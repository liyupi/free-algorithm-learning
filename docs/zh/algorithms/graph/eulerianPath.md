# 欧拉路径（一笔画） (Eulerian Path (Hierholzer))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

欧拉路径（一笔画）（Eulerian Path (Hierholzer)），Hierholzer 算法 O(E) 解决经典「一笔画走完所有边」与 LeetCode 重新安排行程。它的典型时间复杂度为 O(E log E)，空间复杂度为 O(V + E)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E log E)` | `O(V + E)` | `O(E log E)` |

## 先看一个生活例子

周末鱼皮给线下活动布置场地，现场有 4 个打卡点，打卡点之间连着几条走道。鱼皮买了一整卷发光灯带，想从头到尾一笔铺完所有走道。

规则很简单，每条走道都必须铺上灯带，灯带中途不能剪断，同一条走道也不能重复铺两遍。

这其实就是大家小时候玩过的「一笔画」游戏，在图论里叫做「欧拉路径」。如果画完最后一笔正好还能回到起点，那就叫做「欧拉回路」。

## 为什么不能靠瞎试硬画

走道只有三四条的时候，你拿笔在纸上比划几下就能试出来。可一旦场地扩大到几十个路口、上百条走道，靠回溯穷举去硬试，电脑很快就会卡到超时。

更尴尬的是，有些图形天生就不可能一笔画完。如果你连能不能画都不先判断，傻傻地试半天，最后全是在做无用功。

## 两个步骤搞定一笔画

判断能不能一笔画，压根不用动笔去走，只要数清楚每个点连了几条边（这叫做「度数」）就够了。

拿普通的双向路（无向图）来说，你每次路过一个中间点，肯定是走一条路进去，再走另一条路出来，一来一回正好消耗 2 条边。所以只要所有连通的边都在同一块里，中间点的度数必定是偶数。

如果所有点的度数都是偶数，你从任意一点出发都能画完并回到起点。如果恰好有 2 个点的度数是奇数，那它们就只能分别当起点和终点。一旦奇数点超过 2 个，直接放弃，神仙也一笔画不出来。

单行道（有向图）的道理一模一样，只要数每个点的「出度」（发出的边数）和「入度」（指进来的边数）。要么所有点的出度等于入度，要么正好有一个点出度比入度多 1（当起点）、一个点入度比出度多 1（当终点）。

确认能画之后，我们用经典的 Hierholzer 算法来找具体路线。做法很轻松，从起点大胆往前走，每走过一条边就立刻把这条边删除。万一走到某个点发现没有边能继续走了，别慌，把当前这个点记进结果栈里，然后退回上一个还有未走分叉的点继续绕圈。等所有边都走完，把栈里的点倒序输出，就是完整的一笔画路线。

## 手算一遍完整过程

假设有 4 个打卡点 `A`、`B`、`C`、`D`，单向路线有 4 条，分别是 `A -> B`、`B -> C`、`C -> B`、`B -> D`。

先数度数，`A` 出度 1 入度 0（起点），`D` 入度 1 出度 0（终点），`B` 和 `C` 都是进出相等，完全符合条件。

1. 从 `A` 出发走 `A -> B`，删除这条边，来到 `B`。
2. 假设在 `B` 先挑了 `B -> D`，删除这条边，来到 `D`。
3. `D` 没有任何出边了，走到了死胡同！把 `D` 压进结果栈，栈里现在是 `[D]`，退回 `B`。
4. 回到 `B` 后发现还有 `B -> C` 没走，赶紧走过去并删除，再走 `C -> B` 回到 `B`。
5. 现在 `B`、`C`、`B`、`A` 的出边都已经全部清空了，顺着递归退栈依次压入结果，结果栈变成 `[D, B, C, B, A]`。
6. 最后把结果栈倒过来，得到 `A -> B -> C -> B -> D`，4 条边一条不漏全部走完！

**先走死胡同也没关系，回退绕圈后倒序拼装，小环会自动严丝合缝嵌进主路径里。**

## 什么时候该用它

面试高频题「重新安排行程」（LC 332）就是标准的有向图欧拉路径，把每张机票看成一条单向边，从出发机场一笔飞完所有机票就行。

在真实工程里，扫地机器人规划不重复的清扫路线、生物信息学里把打碎的 DNA 片段按重叠顺序拼回长链，背后用的也都是欧拉路径。

## 写代码容易踩的坑

第一个坑是忘了检查连通性。如果图里有一条孤立的边跟主图根本没连在一起，哪怕度数全对，一笔也画不完。

第二个坑是走过一条边之后忘记立刻删除，程序就会在环里无限打转直接死循环。写有向图时可以直接给邻接表弹出队尾或队头边，既省时间又干净。

第三个坑是在递归记录完所有节点后，忘记把结果数组反转过来，直接输出的话整条路径刚好是反的。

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

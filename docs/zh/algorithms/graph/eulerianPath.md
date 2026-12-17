# 欧拉路径（一笔画） (Eulerian Path (Hierholzer))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

欧拉路径（一笔画）（Eulerian Path (Hierholzer)）是Hierholzer 算法 O(E) 解决经典「一笔画走完所有边」与 LeetCode 重新安排行程。时间复杂度为 O(E log E)，空间复杂度为 O(V + E)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E log E)` | `O(V + E)` | `O(E log E)` |

## 一句话建立直觉

**欧拉路径（一笔画）**属于「图论算法」核心板块。用最通俗的话来说：Hierholzer 算法 O(E) 解决经典「一笔画走完所有边」与 LeetCode 重新安排行程。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **欧拉路径（一笔画）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(E log E)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V + E)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「欧拉路径（一笔画）、Eulerian Path (Hierholzer)、eulerianPath、一笔画」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **欧拉路径（一笔画）** 能否把瓶颈降维打击。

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

欧拉路径（一笔画） 的核心时间复杂度为 O(E log E)，空间复杂度为 O(V + E)。

**Q: 零基础怎么最快掌握 欧拉路径（一笔画）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 欧拉路径（一笔画）？**

Hierholzer 算法 O(E) 解决经典「一笔画走完所有边」与 LeetCode 重新安排行程。 遇到 欧拉路径（一笔画）、Eulerian Path (Hierholzer)、eulerianPath 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 欧拉路径（一笔画） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

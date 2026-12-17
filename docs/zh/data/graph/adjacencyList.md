# 邻接表 (Adjacency List)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

邻接表（Adjacency List）是为每个顶点维护邻居列表，空间 O(V + E)，遍历所有邻居极快，95% 稀疏图题目的默认存图方式。典型操作复杂度：访问 O(deg)、查找 O(deg)、插入 O(1)、删除 O(deg)，空间复杂度 O(V + E)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(deg)` | `O(V + E)` | `O(deg)` |

## 一句话建立直觉

**邻接表**属于「图结构」核心板块。用最通俗的话来说：为每个顶点维护邻居列表，空间 O(V + E)，遍历所有邻居极快，95% 稀疏图题目的默认存图方式。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **邻接表** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(deg)` | 按位置或键读取元素 |
| 查找（Search） | `O(deg)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(deg)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(V + E)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「邻接表、Adjacency List、adjacencyList、存图方式」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **邻接表** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class AdjacencyListGraph:
    def __init__(self, n: int):
        self.adj: list[list[tuple[int, int]]] = [[] for _ in range(n)]

    def add_edge(self, u: int, v: int, weight: int = 1, directed: bool = False) -> None:
        self.adj[u].append((v, weight))
        if not directed:
            self.adj[v].append((u, weight))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AdjacencyListGraph {
  constructor(n) {
    this.adj = Array.from({ length: n }, () => []);
  }
  addEdge(u, v, weight = 1, directed = false) {
    this.adj[u].push({ to: v, weight });
    if (!directed) this.adj[v].push({ to: u, weight });
  }
  neighbors(u) { return this.adj[u]; }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface Edge { to: number; weight: number; }
export class AdjacencyListGraph {
  adj: Edge[][];
  constructor(n: number) { this.adj = Array.from({ length: n }, () => []); }
  addEdge(u: number, v: number, weight = 1, directed = false): void {
    this.adj[u].push({ to: v, weight });
    if (!directed) this.adj[v].push({ to: u, weight });
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AdjacencyListGraph {
    private final List<List<int[]>> adj;
    public AdjacencyListGraph(int n) {
        adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    }
    public void addEdge(int u, int v, int w, boolean directed) {
        adj.get(u).add(new int[]{v, w});
        if (!directed) adj.get(v).add(new int[]{u, w});
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <utility>

struct AdjacencyListGraph {
    std::vector<std::vector<std::pair<int,int>>> adj;
    explicit AdjacencyListGraph(int n) : adj(n) {}
    void addEdge(int u, int v, int w = 1, bool directed = false) {
        adj[u].push_back({v, w});
        if (!directed) adj[v].push_back({u, w});
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type Edge struct{ To, Weight int }
type AdjacencyListGraph struct{ Adj [][]Edge }

func NewAdjList(n int) *AdjacencyListGraph { return &AdjacencyListGraph{Adj: make([][]Edge, n)} }
func (g *AdjacencyListGraph) AddEdge(u, v, w int, directed bool) {
	g.Adj[u] = append(g.Adj[u], Edge{v, w})
	if !directed { g.Adj[v] = append(g.Adj[v], Edge{u, w}) }
}
```

</details>

## 配套 LeetCode 真题

- [#133 克隆图](https://leetcode.cn/problems/clone-graph/) (Medium)

## 常见问题 (FAQ)

**Q: 邻接表 的时间和空间复杂度分别是多少？**

邻接表 的核心时间复杂度为 O(deg)，空间复杂度为 O(V + E)。

**Q: 零基础怎么最快掌握 邻接表？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 邻接表？**

为每个顶点维护邻居列表，空间 O(V + E)，遍历所有邻居极快，95% 稀疏图题目的默认存图方式。 遇到 邻接表、Adjacency List、adjacencyList 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 邻接表 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

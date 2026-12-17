# 邻接矩阵 (Adjacency Matrix)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/adjacencyMatrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

邻接矩阵（Adjacency Matrix）是用 V×V 二维矩阵存边权，O(1) 瞬间查两点是否有边，但空间 O(V²) 仅适合点数较少的稠密图。典型操作复杂度：访问 O(1)、查找 O(1)、插入 O(1)、删除 O(1)，空间复杂度 O(V²)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(1)` | `O(V²)` | `O(1)` |

## 一句话建立直觉

**邻接矩阵**属于「图结构」核心板块。用最通俗的话来说：用 V×V 二维矩阵存边权，O(1) 瞬间查两点是否有边，但空间 O(V²) 仅适合点数较少的稠密图。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **邻接矩阵** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(1)` | 按位置或键读取元素 |
| 查找（Search） | `O(1)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(1)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(V²)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「邻接矩阵、Adjacency Matrix、adjacencyMatrix、二维矩阵存图」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **邻接矩阵** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class AdjacencyMatrixGraph:
    def __init__(self, n: int):
        self.mat = [[0] * n for _ in range(n)]

    def add_edge(self, u: int, v: int, weight: int = 1, directed: bool = False) -> None:
        self.mat[u][v] = weight
        if not directed:
            self.mat[v][u] = weight

    def has_edge(self, u: int, v: int) -> bool:
        return self.mat[u][v] != 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AdjacencyMatrixGraph {
  constructor(n) {
    this.n = n;
    this.mat = Array.from({ length: n }, () => Array(n).fill(0));
  }
  addEdge(u, v, weight = 1, directed = false) {
    this.mat[u][v] = weight;
    if (!directed) this.mat[v][u] = weight;
  }
  hasEdge(u, v) { return this.mat[u][v] !== 0; }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class AdjacencyMatrixGraph {
  mat: number[][];
  constructor(public readonly n: number) {
    this.mat = Array.from({ length: n }, () => Array<number>(n).fill(0));
  }
  addEdge(u: number, v: number, weight = 1, directed = false): void {
    this.mat[u][v] = weight;
    if (!directed) this.mat[v][u] = weight;
  }
  hasEdge(u: number, v: number): boolean { return this.mat[u][v] !== 0; }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class AdjacencyMatrixGraph {
    private final int[][] mat;
    public AdjacencyMatrixGraph(int n) { mat = new int[n][n]; }
    public void addEdge(int u, int v, int w, boolean directed) {
        mat[u][v] = w;
        if (!directed) mat[v][u] = w;
    }
    public boolean hasEdge(int u, int v) { return mat[u][v] != 0; }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

struct AdjacencyMatrixGraph {
    std::vector<std::vector<int>> mat;
    explicit AdjacencyMatrixGraph(int n) : mat(n, std::vector<int>(n, 0)) {}
    void addEdge(int u, int v, int w = 1, bool directed = false) {
        mat[u][v] = w;
        if (!directed) mat[v][u] = w;
    }
    bool hasEdge(int u, int v) const { return mat[u][v] != 0; }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graph

type AdjacencyMatrixGraph struct{ Mat [][]int }

func NewAdjMatrix(n int) *AdjacencyMatrixGraph {
	m := make([][]int, n)
	for i := range m { m[i] = make([]int, n) }
	return &AdjacencyMatrixGraph{Mat: m}
}
func (g *AdjacencyMatrixGraph) AddEdge(u, v, w int, directed bool) {
	g.Mat[u][v] = w
	if !directed { g.Mat[v][u] = w }
}
```

</details>

## 配套 LeetCode 真题

- [#547 省份数量](https://leetcode.cn/problems/number-of-provinces/) (Medium)

## 常见问题 (FAQ)

**Q: 邻接矩阵 的时间和空间复杂度分别是多少？**

邻接矩阵 的核心时间复杂度为 O(1)，空间复杂度为 O(V²)。

**Q: 零基础怎么最快掌握 邻接矩阵？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 邻接矩阵？**

用 V×V 二维矩阵存边权，O(1) 瞬间查两点是否有边，但空间 O(V²) 仅适合点数较少的稠密图。 遇到 邻接矩阵、Adjacency Matrix、adjacencyMatrix 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 邻接矩阵 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

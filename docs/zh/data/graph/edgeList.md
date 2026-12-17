# 边列表 (Edge List)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

边列表（Edge List）是直接用数组存所有边 `(u, v, w)`，结构最简，完美契合 Kruskal 排序加边与 Bellman-Ford 全局松弛。典型操作复杂度：访问 O(E)、查找 O(E)、插入 O(1)、删除 O(E)，空间复杂度 O(E)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(E)` | `O(E)` | `O(E)` |

## 一句话建立直觉

**边列表**属于「图结构」核心板块。用最通俗的话来说：直接用数组存所有边 `(u, v, w)`，结构最简，完美契合 Kruskal 排序加边与 Bellman-Ford 全局松弛。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **边列表** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(E)` | 按位置或键读取元素 |
| 查找（Search） | `O(E)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(E)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(E)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「边列表、Edge List、edgeList、边集数组」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **边列表** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
# 创建边列表
edge_list = []

# 添加边
def add_edge(source, target, weight=None):
    if weight is not None:
        edge_list.append([source, target, weight])
    else:
        edge_list.append([source, target])
    return edge_list

# 查找边
def find_edge(source, target):
    for i, edge in enumerate(edge_list):
        if edge[0] == source and edge[1] == target:
            return i  # 返回边的索引
    return -1  # 边不存在

# 删除边
def remove_edge(source, target):
    index = find_edge(source, target)
    if index != -1:
        edge_list.pop(index)
        return True
    return False

# 获取与顶点相连的所有边
def get_adjacent_edges(vertex):
    return [edge for edge in edge_list if edge[0] == vertex or edge[1] == vertex]

# 获取顶点的所有邻接点
def get_neighbors(vertex):
    neighbors = []
    for edge in edge_list:
        if edge[0] == vertex:
            neighbors.append(edge[1])
        elif edge[1] == vertex:
            neighbors.append(edge[0])
    return neighbors
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 创建边列表
const edgeList = [];

// 添加边
function addEdge(source, target, weight = null) {
  if (weight !== null) {
    edgeList.push([source, target, weight]);
  } else {
    edgeList.push([source, target]);
  }
  return edgeList;
}

// 查找边
function findEdge(source, target) {
  for (let i = 0; i < edgeList.length; i++) {
    const edge = edgeList[i];
    if (edge[0] === source && edge[1] === target) {
      return i; // 返回边的索引
    }
  }
  return -1; // 边不存在
}

// 删除边
function removeEdge(source, target) {
  const index = findEdge(source, target);
  if (index !== -1) {
    edgeList.splice(index, 1);
    return true;
  }
  return false;
}

// 获取与顶点相连的所有边
function getAdjacentEdges(vertex) {
  return edgeList.filter(edge => edge[0] === vertex || edge[1] === vertex);
}

// 获取顶点的所有邻接点
function getNeighbors(vertex) {
  const neighbors = [];
  for (const edge of edgeList) {
    if (edge[0] === vertex) {
      neighbors.push(edge[1]);
    } else if (edge[1] === vertex) {
      neighbors.push(edge[0]);
    }
  }
  return neighbors;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Edge List
// 创建边列表
const edgeList = [];

// 添加边
function addEdge(source, target, weight = null) {
  if (weight !== null) {
    edgeList.push([source, target, weight]);
  } else {
    edgeList.push([source, target]);
  }
  return edgeList;
}

// 查找边
function findEdge(source, target) {
  for (let i = 0; i < edgeList.length; i++) {
    const edge = edgeList[i];
    if (edge[0] === source && edge[1] === target) {
      return i; // 返回边的索引
    }
  }
  return -1; // 边不存在
}

// 删除边
function removeEdge(source, target) {
  const index = findEdge(source, target);
  if (index !== -1) {
    edgeList.splice(index, 1);
    return true;
  }
  return false;
}

// 获取与顶点相连的所有边
function getAdjacentEdges(vertex) {
  return edgeList.filter(edge => edge[0] === vertex || edge[1] === vertex);
}

// 获取顶点的所有邻接点
function getNeighbors(vertex) {
  const neighbors = [];
  for (const edge of edgeList) {
    if (edge[0] === vertex) {
      neighbors.push(edge[1]);
    } else if (edge[1] === vertex) {
      neighbors.push(edge[0]);
    }
  }
  return neighbors;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

// 边类定义
class Edge {
    int source;
    int target;
    Integer weight; // 使用Integer允许null值
    
    public Edge(int source, int target) {
        this.source = source;
        this.target = target;
        this.weight = null;
    }
    
    public Edge(int source, int target, int weight) {
        this.source = source;
        this.target = target;
        this.weight = weight;
    }
}

// 边列表实现
public class EdgeList {
    private List<Edge> edges;
    
    public EdgeList() {
        edges = new ArrayList<>();
    }
    
    // 添加边
    public void addEdge(int source, int target) {
        edges.add(new Edge(source, target));
    }
    
    public void addEdge(int source, int target, int weight) {
        edges.add(new Edge(source, target, weight));
    }
    
    // 查找边
    public int findEdge(int source, int target) {
        for (int i = 0; i < edges.size(); i++) {
            Edge edge = edges.get(i);
            if (edge.source == source && edge.target == target) {
                return i; // 返回边的索引
            }
        }
        return -1; // 边不存在
    }
    
    // 删除边
    public boolean removeEdge(int source, int target) {
        int index = findEdge(source, target);
        if (index != -1) {
            edges.remove(index);
            return true;
        }
        return false;
    }
    
    // 获取与顶点相连的所有边
    public List<Edge> getAdjacentEdges(int vertex) {
        List<Edge> adjacentEdges = new ArrayList<>();
        for (Edge edge : edges) {
            if (edge.source == vertex || edge.target == vertex) {
                adjacentEdges.add(edge);
            }
        }
        return adjacentEdges;
    }
    
    // 获取顶点的所有邻接点
    public List<Integer> getNeighbors(int vertex) {
        List<Integer> neighbors = new ArrayList<>();
        for (Edge edge : edges) {
            if (edge.source == vertex) {
                neighbors.add(edge.target);
            } else if (edge.target == vertex) {
                neighbors.add(edge.source);
            }
        }
        return neighbors;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <optional>

// 边类定义
class Edge {
public:
    int source;
    int target;
    std::optional<int> weight; // 使用optional允许null值
    
    Edge(int source, int target) : source(source), target(target) {}
    Edge(int source, int target, int weight) : source(source), target(target), weight(weight) {}
};

// 边列表实现
class EdgeList {
private:
    std::vector<Edge> edges;
    
public:
    EdgeList() = default;
    
    // 添加边
    void addEdge(int source, int target) {
        edges.emplace_back(source, target);
    }
    
    void addEdge(int source, int target, int weight) {
        edges.emplace_back(source, target, weight);
    }
    
    // 查找边
    int findEdge(int source, int target) {
        for (size_t i = 0; i < edges.size(); i++) {
            const Edge& edge = edges[i];
            if (edge.source == source && edge.target == target) {
                return static_cast<int>(i); // 返回边的索引
            }
        }
        return -1; // 边不存在
    }
    
    // 删除边
    bool removeEdge(int source, int target) {
        int index = findEdge(source, target);
        if (index != -1) {
            edges.erase(edges.begin() + index);
            return true;
        }
        return false;
    }
    
    // 获取与顶点相连的所有边
    std::vector<Edge> getAdjacentEdges(int vertex) {
        std::vector<Edge> adjacentEdges;
        for (const Edge& edge : edges) {
            if (edge.source == vertex || edge.target == vertex) {
                adjacentEdges.push_back(edge);
            }
        }
        return adjacentEdges;
    }
    
    // 获取顶点的所有邻接点
    std::vector<int> getNeighbors(int vertex) {
        std::vector<int> neighbors;
        for (const Edge& edge : edges) {
            if (edge.source == vertex) {
                neighbors.push_back(edge.target);
            } else if (edge.target == vertex) {
                neighbors.push_back(edge.source);
            }
        }
        return neighbors;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

// Edge 边结构体定义
type Edge struct {
    Source int
    Target int
    Weight *int // 使用指针允许nil值
}

// EdgeList 边列表实现
type EdgeList struct {
    edges []Edge
}

// NewEdgeList 创建新的边列表
func NewEdgeList() *EdgeList {
    return &EdgeList{
        edges: make([]Edge, 0),
    }
}

// AddEdge 添加边
func (el *EdgeList) AddEdge(source, target int) {
    el.edges = append(el.edges, Edge{Source: source, Target: target})
}

// AddWeightedEdge 添加带权重的边
func (el *EdgeList) AddWeightedEdge(source, target, weight int) {
    w := weight
    el.edges = append(el.edges, Edge{Source: source, Target: target, Weight: &w})
}

// FindEdge 查找边
func (el *EdgeList) FindEdge(source, target int) int {
    for i, edge := range el.edges {
        if edge.Source == source && edge.Target == target {
            return i // 返回边的索引
        }
    }
    return -1 // 边不存在
}

// RemoveEdge 删除边
func (el *EdgeList) RemoveEdge(source, target int) bool {
    index := el.FindEdge(source, target)
    if index != -1 {
        el.edges = append(el.edges[:index], el.edges[index+1:]...)
        return true
    }
    return false
}

// GetAdjacentEdges 获取与顶点相连的所有边
func (el *EdgeList) GetAdjacentEdges(vertex int) []Edge {
    var adjacentEdges []Edge
    for _, edge := range el.edges {
        if edge.Source == vertex || edge.Target == vertex {
            adjacentEdges = append(adjacentEdges, edge)
        }
    }
    return adjacentEdges
}

// GetNeighbors 获取顶点的所有邻接点
func (el *EdgeList) GetNeighbors(vertex int) []int {
    var neighbors []int
    for _, edge := range el.edges {
        if edge.Source == vertex {
            neighbors = append(neighbors, edge.Target)
        } else if edge.Target == vertex {
            neighbors = append(neighbors, edge.Source)
        }
    }
    return neighbors
}
```

</details>

## 常见问题 (FAQ)

**Q: 边列表 的时间和空间复杂度分别是多少？**

边列表 的核心时间复杂度为 O(E)，空间复杂度为 O(E)。

**Q: 零基础怎么最快掌握 边列表？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 边列表？**

直接用数组存所有边 `(u, v, w)`，结构最简，完美契合 Kruskal 排序加边与 Bellman-Ford 全局松弛。 遇到 边列表、Edge List、edgeList 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 边列表 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

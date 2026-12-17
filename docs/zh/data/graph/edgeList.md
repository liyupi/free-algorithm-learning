# 边列表 (Edge List)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

边列表（Edge List）是直接用数组存所有边 `(u, v, w)`，结构最简，完美契合 Kruskal 排序加边与 Bellman-Ford 全局松弛。典型操作复杂度：访问 O(E)、查找 O(E)、插入 O(1)、删除 O(E)，空间复杂度 O(E)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(E)` | `O(E)` | `O(E)` |

## 一句话建立直觉

**边列表** 属于「图结构」核心板块。用最通俗的大白话来理解，直接用数组存所有边 `(u, v, w)`，结构最简，完美契合 Kruskal 排序加边与 Bellman-Ford 全局松弛。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **边列表**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(E)` | 按位置或键读取元素 |
| 查找（Search） | `O(E)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(E)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(E)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「边列表、Edge List、edgeList、边集数组」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **边列表** 来打破性能瓶颈。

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

边列表 的核心时间复杂度为 O(E)，空间复杂度为 O(E)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 边列表？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 边列表？**

直接用数组存所有边 `(u, v, w)`，结构最简，完美契合 Kruskal 排序加边与 Bellman-Ford 全局松弛。在图结构相关的刷题或工程研发中，当你遇到与 边列表、Edge List、edgeList 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，边列表 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 边列表 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 边列表 在真实后端或前端软件工程中有哪些应用？**

作为图结构中的基础构建模块，边列表 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 边列表 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

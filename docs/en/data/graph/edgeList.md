# Edge List (边列表)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Edge List — Flat list of (u, v, weight) tuples — tailor-made for Kruskal's edge sorting and Bellman-Ford passes. Typical complexities: Access O(E), Search O(E), Insert O(1), Delete O(E), Space O(E). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(E)` | `O(E)` | `O(E)` |

## The Simplest Graph Format

Imagine contractors sending Yupi a simple spreadsheet of candidate fiber-optic cables connecting nearby villages. Every row has just three columns: start village, end village, and build cost.

If your only goal is sorting all cables from cheapest to most expensive to wire the villages together, building an adjacency list or matrix is extra ceremony. Loading those rows straight into a flat array gives you an **Edge List**.

## Just an Array of Edges

An Edge List stores every edge directly as a tiny tuple `(u, v, weight)` (or `(u, v)` for unweighted graphs) inside one plain array. Memory stays super lean at `O(E)`, and sorting or iterating across every edge in the graph takes one clean loop.

## Hand-Tracing Kruskal's Algorithm

Suppose four villages `A, B, C, D` have this edge list:

`[(A, B, 4), (B, C, 1), (A, C, 3), (C, D, 2)]`

1. Sort the array by cost: `[(B, C, 1), (C, D, 2), (A, C, 3), (A, B, 4)]`.
2. Pick `(B, C, 1)` to connect B and C.
3. Pick `(C, D, 2)` to connect D.
4. Pick `(A, C, 3)` to connect A. All four villages are now connected at minimum total cost `6`, so skip `(A, B, 4)`.

Notice we never once needed to look up a single vertex's neighbors!

## Real-World Uses and Pitfalls

Edge Lists are the natural input format for Kruskal's Minimum Spanning Tree, Bellman-Ford shortest paths (which relaxes all edges repeatedly), and bulk CSV imports into graph databases like Neo4j.

The trade-off is lookup speed. Because edges are not grouped by vertex, finding all neighbors of node `A` or testing whether edge `(A, D)` exists forces an `O(E)` full scan. Whenever your algorithm needs BFS, DFS, or Dijkstra, convert an incoming edge list into an Adjacency List first.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Edge List?**

Edge List operates in O(E) time and O(E) space.

**Q: What is the fastest way for beginners to master Edge List?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Edge List over alternatives?**

Flat list of (u, v, weight) tuples — tailor-made for Kruskal's edge sorting and Bellman-Ford passes. Inside Graph Representations workflows, reach for Edge List whenever you see 边列表, Edge List, edgeList requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Edge List?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Edge List actually used in real-world software engineering?**

As a core building block of Graph Representations, Edge List powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Edge List?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Representations, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

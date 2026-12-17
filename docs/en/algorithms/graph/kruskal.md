# Kruskal's MST (Kruskal 最小生成树)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Kruskal's MST — Sort edges by weight and greedily connect components via Union-Find — clean and ideal for sparse graphs. It runs in O(E log E) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(E log E)` | `O(V)` | `O(E log E)` |

## Wiring Four Villages on a Budget

Four mountain villages `A, B, C, D` near Yupi's hometown want fiber-optic internet linking every village together at minimum total cost, with zero redundant loops.

Connecting $V$ vertices with $V - 1$ cycle-free edges of minimum total weight produces a **Minimum Spanning Tree (MST)**.

**Kruskal's Algorithm** is wonderfully direct. Sort all candidate cables from cheapest to most expensive, then inspect them one by one. If an edge links two villages that are not yet connected, build it; if they are already connected indirectly, adding it would form a wasteful cycle, so skip it.

## Checking Cycles in Nearly Constant Time

Running DFS on every candidate edge to test connectivity would cost $O(EV)$. Instead, Kruskal pairs with **Union-Find** (Disjoint Set Union), which tests whether two endpoints share the same group and merges them in nearly $O(1)$ amortized time.

## Hand-Tracing Five Candidate Cables

Sort the five edges between `A, B, C, D` by cost, `A - B (1)`, `B - C (2)`, `A - C (3)`, `C - D (4)`, `B - D (5)`. Start with four isolated sets `{A}, {B}, {C}, {D}`.

1. `A - B (1)` links different sets, so **pick it**. Groups become `{A, B}`, cost 1.
2. `B - C (2)` links different sets, so **pick it**. Groups become `{A, B, C}`, cost 3.
3. `A - C (3)` connects two villages already inside `{A, B, C}`, which would create triangle `A - B - C - A`, so **skip it**.
4. `C - D (4)` links `{A, B, C}` and `{D}`, so **pick it**. Groups merge into `{A, B, C, D}`, cost 7.

We now hold $V - 1 = 3$ edges and stop immediately without touching `B - D (5)`. Sorting dominates runtime at $O(E \log E)$ time and $O(V)$ space.

## When Kruskal Is Your Best Pick

Kruskal works cleanly on sparse graphs and edge-list inputs, handles negative edge weights effortlessly, and is one of the fastest MST algorithms to code under interview time pressure.

## Pitfalls to Remember

Always verify `edgesPicked === V - 1` at the end. If the input graph is disconnected, fewer than $V - 1$ edges will be selected and no spanning tree exists. Include path compression inside Union-Find's `find` so merges stay nearly $O(1)$.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class Edge:
    def __init__(self, source, destination, weight):
        self.source = source
        self.destination = destination
        self.weight = weight
    
    # 用于按权重排序
    def __lt__(self, other):
        return self.weight < other.weight

class DisjointSet:
    def __init__(self, n):
        # 初始化并查集，每个顶点各为一个集合
        self.parent = [i for i in range(n)]
        self.rank = [0] * n
    
    # 查找元素x所属的集合（带路径压缩）
    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # 路径压缩
        return self.parent[x]
    
    # 合并包含元素x和y的两个集合（按秩合并）
    def union(self, x, y):
        root_x = self.find(x)
        root_y = self.find(y)
        
        if root_x == root_y:
            return  # x和y已经在同一个集合中
        
        # 按秩合并
        if self.rank[root_x] < self.rank[root_y]:
            self.parent[root_x] = root_y
        elif self.rank[root_x] > self.rank[root_y]:
            self.parent[root_y] = root_x
        else:
            self.parent[root_y] = root_x
            self.rank[root_x] += 1

class KruskalMST:
    def __init__(self, vertex_count):
        self.vertex_count = vertex_count
        self.edges = []
    
    # 添加边
    def add_edge(self, source, destination, weight):
        edge = Edge(source, destination, weight)
        self.edges.append(edge)
    
    # Kruskal算法实现
    def kruskal_mst(self):
        mst = []
        
        # 按权重升序排序所有边
        self.edges.sort()
        
        # 创建并查集
        disjoint_set = DisjointSet(self.vertex_count)
        
        # 按权重从小到大遍历所有边
        for edge in self.edges:
            source_root = disjoint_set.find(edge.source)
            destination_root = disjoint_set.find(edge.destination)
            
            # 如果当前边的两个顶点不在同一个集合中（即不会形成环）
            if source_root != destination_root:
                # 将这条边加入MST
                mst.append(edge)
                
                # 合并包含这两个顶点的集合
                disjoint_set.union(source_root, destination_root)
                
                # 如果MST已经有V-1条边，则结束
                if len(mst) == self.vertex_count - 1:
                    break
        
        return mst
    
    # 计算MST的总权重
    def get_total_weight(self, mst):
        return sum(edge.weight for edge in mst)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function kruskal(graph) {
  // 创建图的副本避免修改原始数据
  const adjacencyList = JSON.parse(JSON.stringify(graph));
  
  // 提取所有边并按权重排序
  const allEdges = extractAllEdges(adjacencyList);
  allEdges.sort((a, b) => a.weight - b.weight);
  
  // 存储最小生成树的边
  const mstEdges = [];
  
  // 顶点数量（用于判断MST是否完成）
  const vertices = Object.keys(adjacencyList).map(v => parseInt(v));
  const vertexCount = vertices.length;
  
  // 初始化并查集
  const parent = {};
  const rank = {};
  
  // 每个顶点初始时在自己的集合中
  for (const vertex of vertices) {
    parent[vertex] = vertex;
    rank[vertex] = 0;
  }
  
  // 遍历所有边
  for (let i = 0; i < allEdges.length; i++) {
    const edge = allEdges[i];
    const { from, to, weight } = edge;
    
    // 检查该边是否会形成环
    const rootFrom = find(parent, from);
    const rootTo = find(parent, to);
    
    // 如果from和to不在同一个集合中，添加这条边到MST
    if (rootFrom !== rootTo) {
      // 添加边到MST
      mstEdges.push(edge);
      
      // 合并集合
      union(parent, rank, from, to);
      
      // 如果已收集到足够的边，提前结束
      if (mstEdges.length === vertexCount - 1) {
        break;
      }
    }
  }
  
  // 计算MST的总权重
  const totalWeight = mstEdges.reduce((sum, edge) => sum + edge.weight, 0);
  
  return { mstEdges, totalWeight };
}

// 并查集辅助函数：查找根节点
function find(parent, vertex) {
  // 路径压缩：如果节点的父节点不是自身，则将其父节点设为根节点
  if (parent[vertex] !== vertex) {
    parent[vertex] = find(parent, parent[vertex]);
  }
  return parent[vertex];
}

// 并查集辅助函数：合并两个集合
function union(parent, rank, x, y) {
  const rootX = find(parent, x);
  const rootY = find(parent, y);

  // 如果已经在同一集合中，不需要合并
  if (rootX === rootY) return false;

  // 按秩合并：将秩较小的树连接到秩较大的树上
  if (rank[rootX] < rank[rootY]) {
    parent[rootX] = rootY;
  } else if (rank[rootX] > rank[rootY]) {
    parent[rootY] = rootX;
  } else {
    // 秩相同时，任选一个作为根，并增加其秩
    parent[rootY] = rootX;
    rank[rootX]++;
  }
  
  return true;
}

// 从邻接表中提取所有边
function extractAllEdges(graph) {
  const edges = [];
  
  for (const vertex in graph) {
    const neighbors = graph[vertex];
    for (const neighbor in neighbors) {
      // 避免重复添加边（只添加vertex < neighbor的边）
      if (parseInt(vertex) < parseInt(neighbor)) {
        edges.push({
          from: parseInt(vertex),
          to: parseInt(neighbor),
          weight: neighbors[neighbor]
        });
      }
    }
  }
  
  return edges;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Kruskal's MST
function kruskal(graph) {
  // 创建图的副本避免修改原始数据
  const adjacencyList = JSON.parse(JSON.stringify(graph));
  
  // 提取所有边并按权重排序
  const allEdges = extractAllEdges(adjacencyList);
  allEdges.sort((a, b) => a.weight - b.weight);
  
  // 存储最小生成树的边
  const mstEdges = [];
  
  // 顶点数量（用于判断MST是否完成）
  const vertices = Object.keys(adjacencyList).map(v => parseInt(v));
  const vertexCount = vertices.length;
  
  // 初始化并查集
  const parent = {};
  const rank = {};
  
  // 每个顶点初始时在自己的集合中
  for (const vertex of vertices) {
    parent[vertex] = vertex;
    rank[vertex] = 0;
  }
  
  // 遍历所有边
  for (let i = 0; i < allEdges.length; i++) {
    const edge = allEdges[i];
    const { from, to, weight } = edge;
    
    // 检查该边是否会形成环
    const rootFrom = find(parent, from);
    const rootTo = find(parent, to);
    
    // 如果from和to不在同一个集合中，添加这条边到MST
    if (rootFrom !== rootTo) {
      // 添加边到MST
      mstEdges.push(edge);
      
      // 合并集合
      union(parent, rank, from, to);
      
      // 如果已收集到足够的边，提前结束
      if (mstEdges.length === vertexCount - 1) {
        break;
      }
    }
  }
  
  // 计算MST的总权重
  const totalWeight = mstEdges.reduce((sum, edge) => sum + edge.weight, 0);
  
  return { mstEdges, totalWeight };
}

// 并查集辅助函数：查找根节点
function find(parent, vertex) {
  // 路径压缩：如果节点的父节点不是自身，则将其父节点设为根节点
  if (parent[vertex] !== vertex) {
    parent[vertex] = find(parent, parent[vertex]);
  }
  return parent[vertex];
}

// 并查集辅助函数：合并两个集合
function union(parent, rank, x, y) {
  const rootX = find(parent, x);
  const rootY = find(parent, y);

  // 如果已经在同一集合中，不需要合并
  if (rootX === rootY) return false;

  // 按秩合并：将秩较小的树连接到秩较大的树上
  if (rank[rootX] < rank[rootY]) {
    parent[rootX] = rootY;
  } else if (rank[rootX] > rank[rootY]) {
    parent[rootY] = rootX;
  } else {
    // 秩相同时，任选一个作为根，并增加其秩
    parent[rootY] = rootX;
    rank[rootX]++;
  }
  
  return true;
}

// 从邻接表中提取所有边
function extractAllEdges(graph) {
  const edges = [];
  
  for (const vertex in graph) {
    const neighbors = graph[vertex];
    for (const neighbor in neighbors) {
      // 避免重复添加边（只添加vertex < neighbor的边）
      if (parseInt(vertex) < parseInt(neighbor)) {
        edges.push({
          from: parseInt(vertex),
          to: parseInt(neighbor),
          weight: neighbors[neighbor]
        });
      }
    }
  }
  
  return edges;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KruskalMST {
    // 表示图中的一条边
    static class Edge implements Comparable<Edge> {
        int source, destination, weight;
        
        public Edge(int source, int destination, int weight) {
            this.source = source;
            this.destination = destination;
            this.weight = weight;
        }
        
        // 按照权重比较边
        @Override
        public int compareTo(Edge otherEdge) {
            return this.weight - otherEdge.weight;
        }
    }
    
    // 并查集实现
    static class DisjointSet {
        int[] parent, rank;
        
        // 初始化并查集，每个顶点各为一个集合
        public DisjointSet(int n) {
            parent = new int[n];
            rank = new int[n];
            
            for (int i = 0; i < n; i++) {
                parent[i] = i;  // 初始时每个元素的父节点是自身
                rank[i] = 0;    // 初始时每个集合的秩为0
            }
        }
        
        // 查找元素x所属的集合（带路径压缩）
        public int find(int x) {
            if (parent[x] != x) {
                parent[x] = find(parent[x]);  // 路径压缩
            }
            return parent[x];
        }
        
        // 合并包含元素x和y的两个集合（按秩合并）
        public void union(int x, int y) {
            int rootX = find(x);
            int rootY = find(y);
            
            if (rootX == rootY) {
                return;  // x和y已经在同一个集合中
            }
            
            // 按秩合并
            if (rank[rootX] < rank[rootY]) {
                parent[rootX] = rootY;
            } else if (rank[rootX] > rank[rootY]) {
                parent[rootY] = rootX;
            } else {
                parent[rootY] = rootX;
                rank[rootX]++;
            }
        }
    }
    
    // 存储图的边集
    private List<Edge> edges;
    // 顶点数量
    private int vertexCount;
    
    public KruskalMST(int vertexCount) {
        this.vertexCount = vertexCount;
        edges = new ArrayList<>();
    }
    
    // 添加边
    public void addEdge(int source, int destination, int weight) {
        Edge edge = new Edge(source, destination, weight);
        edges.add(edge);
    }
    
    // Kruskal算法实现
    public List<Edge> kruskalMST() {
        List<Edge> mst = new ArrayList<>();
        
        // 按权重升序排序所有边
        Collections.sort(edges);
        
        // 创建并查集
        DisjointSet disjointSet = new DisjointSet(vertexCount);
        
        // 按权重从小到大遍历所有边
        for (Edge edge : edges) {
            int sourceRoot = disjointSet.find(edge.source);
            int destinationRoot = disjointSet.find(edge.destination);
            
            // 如果当前边的两个顶点不在同一个集合中（即不会形成环）
            if (sourceRoot != destinationRoot) {
                // 将这条边加入MST
                mst.add(edge);
                
                // 合并包含这两个顶点的集合
                disjointSet.union(sourceRoot, destinationRoot);
                
                // 如果MST已经有V-1条边，则结束
                if (mst.size() == vertexCount - 1) {
                    break;
                }
            }
        }
        
        return mst;
    }
    
    // 计算MST的总权重
    public int getTotalWeight(List<Edge> mst) {
        int totalWeight = 0;
        for (Edge edge : mst) {
            totalWeight += edge.weight;
        }
        return totalWeight;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <algorithm>

// Edge 表示图中的一条边
class Edge {
public:
    int source;
    int destination;
    int weight;
    
    Edge(int src, int dest, int w) : source(src), destination(dest), weight(w) {}
    
    // 按照权重比较边
    bool operator<(const Edge& other) const {
        return this->weight < other.weight;
    }
};

// DisjointSet 并查集实现
class DisjointSet {
private:
    std::vector<int> parent;
    std::vector<int> rank;
    
public:
    // 初始化并查集，每个顶点各为一个集合
    DisjointSet(int n) {
        parent.resize(n);
        rank.resize(n);
        
        for (int i = 0; i < n; i++) {
            parent[i] = i;  // 初始时每个元素的父节点是自身
            rank[i] = 0;    // 初始时每个集合的秩为0
        }
    }
    
    // 查找元素x所属的集合（带路径压缩）
    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);  // 路径压缩
        }
        return parent[x];
    }
    
    // 合并包含元素x和y的两个集合（按秩合并）
    void unionSets(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);
        
        if (rootX == rootY) {
            return;  // x和y已经在同一个集合中
        }
        
        // 按秩合并
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
    }
};

// KruskalMST 实现Kruskal最小生成树算法
class KruskalMST {
private:
    int vertexCount;
    std::vector<Edge> edges;
    
public:
    KruskalMST(int vertexCount) : vertexCount(vertexCount) {}
    
    // 添加边
    void addEdge(int source, int destination, int weight) {
        edges.push_back(Edge(source, destination, weight));
    }
    
    // Kruskal算法实现
    std::vector<Edge> kruskalMST() {
        std::vector<Edge> mst;
        
        // 按权重升序排序所有边
        std::sort(edges.begin(), edges.end());
        
        // 创建并查集
        DisjointSet disjointSet(vertexCount);
        
        // 按权重从小到大遍历所有边
        for (const Edge& edge : edges) {
            int sourceRoot = disjointSet.find(edge.source);
            int destinationRoot = disjointSet.find(edge.destination);
            
            // 如果当前边的两个顶点不在同一个集合中（即不会形成环）
            if (sourceRoot != destinationRoot) {
                // 将这条边加入MST
                mst.push_back(edge);
                
                // 合并包含这两个顶点的集合
                disjointSet.unionSets(sourceRoot, destinationRoot);
                
                // 如果MST已经有V-1条边，则结束
                if (mst.size() == vertexCount - 1) {
                    break;
                }
            }
        }
        
        return mst;
    }
    
    // 计算MST的总权重
    int getTotalWeight(const std::vector<Edge>& mst) {
        int totalWeight = 0;
        for (const Edge& edge : mst) {
            totalWeight += edge.weight;
        }
        return totalWeight;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "fmt"
    "sort"
)

// Edge 表示图中的一条边
type Edge struct {
    Source      int
    Destination int
    Weight      int
}

// 用于排序的边集合
type EdgeSlice []Edge

func (e EdgeSlice) Len() int           { return len(e) }
func (e EdgeSlice) Less(i, j int) bool { return e[i].Weight < e[j].Weight }
func (e EdgeSlice) Swap(i, j int)      { e[i], e[j] = e[j], e[i] }

// DisjointSet 并查集实现
type DisjointSet struct {
    Parent []int
    Rank   []int
}

// NewDisjointSet 初始化并查集
func NewDisjointSet(n int) *DisjointSet {
    parent := make([]int, n)
    rank := make([]int, n)
    
    for i := 0; i < n; i++ {
        parent[i] = i  // 初始时每个元素的父节点是自身
        rank[i] = 0    // 初始时每个集合的秩为0
    }
    
    return &DisjointSet{
        Parent: parent,
        Rank:   rank,
    }
}

// Find 查找元素x所属的集合（带路径压缩）
func (ds *DisjointSet) Find(x int) int {
    if ds.Parent[x] != x {
        ds.Parent[x] = ds.Find(ds.Parent[x])  // 路径压缩
    }
    return ds.Parent[x]
}

// Union 合并包含元素x和y的两个集合（按秩合并）
func (ds *DisjointSet) Union(x, y int) {
    rootX := ds.Find(x)
    rootY := ds.Find(y)
    
    if rootX == rootY {
        return  // x和y已经在同一个集合中
    }
    
    // 按秩合并
    if ds.Rank[rootX] < ds.Rank[rootY] {
        ds.Parent[rootX] = rootY
    } else if ds.Rank[rootX] > ds.Rank[rootY] {
        ds.Parent[rootY] = rootX
    } else {
        ds.Parent[rootY] = rootX
        ds.Rank[rootX]++
    }
}

// KruskalMST 实现Kruskal最小生成树算法
type KruskalMST struct {
    VertexCount int
    Edges       []Edge
}

// NewKruskalMST 创建新的Kruskal MST实例
func NewKruskalMST(vertexCount int) *KruskalMST {
    return &KruskalMST{
        VertexCount: vertexCount,
        Edges:       []Edge{},
    }
}

// AddEdge 添加边
func (k *KruskalMST) AddEdge(source, destination, weight int) {
    edge := Edge{
        Source:      source,
        Destination: destination,
        Weight:      weight,
    }
    k.Edges = append(k.Edges, edge)
}

// KruskalMST 计算最小生成树
func (k *KruskalMST) KruskalMST() []Edge {
    mst := []Edge{}
    
    // 按权重升序排序所有边
    sort.Sort(EdgeSlice(k.Edges))
    
    // 创建并查集
    disjointSet := NewDisjointSet(k.VertexCount)
    
    // 按权重从小到大遍历所有边
    for _, edge := range k.Edges {
        sourceRoot := disjointSet.Find(edge.Source)
        destinationRoot := disjointSet.Find(edge.Destination)
        
        // 如果当前边的两个顶点不在同一个集合中（即不会形成环）
        if sourceRoot != destinationRoot {
            // 将这条边加入MST
            mst = append(mst, edge)
            
            // 合并包含这两个顶点的集合
            disjointSet.Union(sourceRoot, destinationRoot)
            
            // 如果MST已经有V-1条边，则结束
            if len(mst) == k.VertexCount-1 {
                break
            }
        }
    }
    
    return mst
}

// GetTotalWeight 计算MST的总权重
func (k *KruskalMST) GetTotalWeight(mst []Edge) int {
    totalWeight := 0
    for _, edge := range mst {
        totalWeight += edge.Weight
    }
    return totalWeight
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Kruskal's MST?**

Kruskal's MST operates in O(E log E) time and O(V) space.

**Q: What is the fastest way for beginners to master Kruskal's MST?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Kruskal's MST over alternatives?**

Sort edges by weight and greedily connect components via Union-Find — clean and ideal for sparse graphs. Inside Graph Algorithms workflows, reach for Kruskal's MST whenever you see Kruskal 最小生成树, Kruskal's MST, kruskal requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Kruskal's MST?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Kruskal's MST actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Kruskal's MST powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Kruskal's MST?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Kruskal 最小生成树 (Kruskal's MST)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Kruskal 最小生成树（Kruskal's MST）是把所有边按权值从小到大排序，用并查集依次挑不形成环的最小边，稀疏图与面试手写首选。时间复杂度为 O(E log E)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E log E)` | `O(V)` | `O(E log E)` |

## 一句话建立直觉

**Kruskal 最小生成树** 属于「图论算法」核心板块。用最通俗的大白话来理解，把所有边按权值从小到大排序，用并查集依次挑不形成环的最小边，稀疏图与面试手写首选。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **Kruskal 最小生成树**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(E log E)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「Kruskal 最小生成树、Kruskal's MST、kruskal、克鲁斯卡尔」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **Kruskal 最小生成树** 来打破性能瓶颈。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: Kruskal 最小生成树 的时间和空间复杂度分别是多少？**

Kruskal 最小生成树 的核心时间复杂度为 O(E log E)，空间复杂度为 O(V)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Kruskal 最小生成树？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Kruskal 最小生成树？**

把所有边按权值从小到大排序，用并查集依次挑不形成环的最小边，稀疏图与面试手写首选。在图论算法相关的刷题或工程研发中，当你遇到与 Kruskal 最小生成树、Kruskal's MST、kruskal 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Kruskal 最小生成树 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Kruskal 最小生成树 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Kruskal 最小生成树 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，Kruskal 最小生成树 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Kruskal 最小生成树 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

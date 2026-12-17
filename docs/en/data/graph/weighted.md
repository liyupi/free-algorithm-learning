# Weighted Graph (加权图)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/graph/weighted?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/weighted?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Weighted Graph — Edges carry numeric costs (distance, latency, price) powering shortest-path and MST algorithms. Typical complexities: Access O(deg), Search O(V+E), Insert O(1), Delete O(deg), Space O(V + E). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(V+E)` | `O(V + E)` | `O(V+E)` |

## Fewer Hops Does Not Mean Faster

Heading to the airport on a weekend, Yupi sees two routes on his navigation app. Route A goes straight down one avenue (1 hop) yet crawls through gridlock for 55 minutes. Route B takes 2 hops via a subway transfer and arrives in 25 minutes.

If a graph only records whether two places are connected, it blindly sends you into traffic. A **Weighted Graph** attaches a numeric value, called a **weight**, to every edge.

## What Weights Represent

A weight captures any measurable cost or benefit along an edge: travel minutes, highway tolls, network latency in milliseconds, or shipping fees. Weights can even be negative in financial arbitrage models or energy-recovery mechanics.

Storing weights takes a tiny tweak. In an adjacency list, store `[neighbor, weight]` pairs. In an adjacency matrix, store the numeric weight in `matrix[u][v]` and use `Infinity` for missing edges so they are never confused with a real `0`-cost edge.

## Hand-Tracing Shortest Cost

Consider three locations: `Home`, `Station`, and `Airport`.

- Direct road: `(Home -> Airport, 55)`, 1 edge, total cost `55`.
- Transfer route: `(Home -> Station, 10)` plus `(Station -> Airport, 15)`, 2 edges, total cost `25`.

In an unweighted graph, the 1-hop road wins. In a weighted graph, shortest path means **minimum sum of edge weights**, so the 2-hop transfer wins effortlessly.

## Real-World Uses and Pitfalls

Weighted graphs drive GPS routing, logistics cost optimization, OSPF internet packet routing, and power grid loss analysis.

Watch out for two classic traps. First, never run standard BFS to find shortest paths on weighted graphs, since BFS only minimizes hop count; switch to Dijkstra's algorithm for non-negative weights. Second, never run Dijkstra when negative edge weights exist, because its greedy assumption breaks; use Bellman-Ford instead, and guard against negative-weight cycles that push path cost toward negative infinity.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
# 创建加权图（使用邻接表表示）
class WeightedGraph:
    def __init__(self, is_directed=False):
        self.adjacency_list = {}
        self.is_directed = is_directed  # 是否为有向图
    
    # 添加顶点
    def add_vertex(self, vertex):
        if vertex not in self.adjacency_list:
            self.adjacency_list[vertex] = {}
    
    # 添加带权重的边
    def add_edge(self, source, destination, weight):
        # 确保顶点存在
        self.add_vertex(source)
        self.add_vertex(destination)
        
        # 添加从source到destination的边
        self.adjacency_list[source][destination] = weight
        
        # 如果是无向图，添加从destination到source的边
        if not self.is_directed:
            self.adjacency_list[destination][source] = weight
    
    # 删除边
    def remove_edge(self, source, destination):
        if source in self.adjacency_list and destination in self.adjacency_list[source]:
            del self.adjacency_list[source][destination]
            
            # 如果是无向图，删除对应的反向边
            if not self.is_directed and source in self.adjacency_list[destination]:
                del self.adjacency_list[destination][source]
    
    # 获取边的权重
    def get_weight(self, source, destination):
        if source in self.adjacency_list and destination in self.adjacency_list[source]:
            return self.adjacency_list[source][destination]
        return float('inf')  # 不存在的边返回无穷大
    
    # Dijkstra最短路径算法
    def dijkstra(self, start_vertex, end_vertex):
        import heapq  # 使用堆（优先队列）
        
        # 初始化距离字典和前驱字典
        distances = {vertex: float('inf') for vertex in self.adjacency_list}
        distances[start_vertex] = 0
        previous = {vertex: None for vertex in self.adjacency_list}
        
        # 初始化优先队列
        pq = [(0, start_vertex)]
        
        while pq:
            # 获取当前距离最小的顶点
            current_distance, current_vertex = heapq.heappop(pq)
            
            # 如果已经到达终点
            if current_vertex == end_vertex:
                path = []
                while current_vertex:
                    path.append(current_vertex)
                    current_vertex = previous[current_vertex]
                return {
                    'distance': distances[end_vertex],
                    'path': path[::-1]  # 反转路径
                }
            
            # 如果已处理过更短的路径，跳过
            if current_distance > distances[current_vertex]:
                continue
            
            # 检查所有相邻顶点
            for neighbor, weight in self.adjacency_list[current_vertex].items():
                distance = current_distance + weight
                
                # 如果找到更短的路径
                if distance < distances[neighbor]:
                    distances[neighbor] = distance
                    previous[neighbor] = current_vertex
                    heapq.heappush(pq, (distance, neighbor))
        
        # 如果无法到达终点
        return {
            'distance': float('inf'),
            'path': []
        }
    
    # Kruskal最小生成树算法
    def kruskal_mst(self):
        # 结果边集合
        result = []
        
        # 获取所有边并按权重排序
        edges = []
        for vertex in self.adjacency_list:
            for neighbor, weight in self.adjacency_list[vertex].items():
                # 确保每条边只添加一次（对于无向图）
                if self.is_directed or int(vertex) < int(neighbor):
                    edges.append((int(vertex), int(neighbor), weight))
        
        # 按权重排序
        edges.sort(key=lambda x: x[2])
        
        # 创建并查集
        parent = {}
        for vertex in self.adjacency_list:
            parent[vertex] = vertex
        
        # 查找操作
        def find(subset, vertex):
            if subset[vertex] != vertex:
                subset[vertex] = find(subset, subset[vertex])  # 路径压缩
            return subset[vertex]
        
        # 合并操作
        def union(subset, x, y):
            x_root = find(subset, x)
            y_root = find(subset, y)
            subset[y_root] = x_root
        
        i, e = 0, 0  # 边索引和已加入MST的边数
        v = len(self.adjacency_list)  # 顶点数
        
        # 边数为顶点数-1时最小生成树构建完成
        while e < v - 1 and i < len(edges):
            u, v, w = edges[i]
            i += 1
            
            # 查找包含顶点的连通分量
            root_u = find(parent, u)
            root_v = find(parent, v)
            
            # 如果不会造成环，则加入结果
            if root_u != root_v:
                result.append((u, v, w))
                e += 1
                union(parent, root_u, root_v)
        
        return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 创建加权图（使用邻接表表示）
class WeightedGraph {
  constructor(isDirected = false) {
    this.adjacencyList = {};
    this.isDirected = isDirected; // 是否为有向图
  }
  
  // 添加顶点
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = {};
    }
  }
  
  // 添加带权重的边
  addEdge(source, destination, weight) {
    // 确保顶点存在
    this.addVertex(source);
    this.addVertex(destination);
    
    // 添加从source到destination的边
    this.adjacencyList[source][destination] = weight;
    
    // 如果是无向图，添加从destination到source的边
    if (!this.isDirected) {
      this.adjacencyList[destination][source] = weight;
    }
  }
  
  // 删除边
  removeEdge(source, destination) {
    if (this.adjacencyList[source] && this.adjacencyList[source][destination] !== undefined) {
      delete this.adjacencyList[source][destination];
      
      // 如果是无向图，删除对应的反向边
      if (!this.isDirected && this.adjacencyList[destination]) {
        delete this.adjacencyList[destination][source];
      }
    }
  }
  
  // 获取边的权重
  getWeight(source, destination) {
    if (this.adjacencyList[source] && this.adjacencyList[source][destination] !== undefined) {
      return this.adjacencyList[source][destination];
    }
    return Infinity; // 不存在的边返回无穷大
  }
  
  // Dijkstra最短路径算法
  dijkstra(startVertex, endVertex) {
    // 使用优先队列可以提高效率
    const nodes = new PriorityQueue();
    const distances = {};
    const previous = {};
    const path = []; // 最终结果
    
    // 初始化状态
    for (let vertex in this.adjacencyList) {
      if (vertex === startVertex) {
        distances[vertex] = 0;
        nodes.enqueue(vertex, 0);
      } else {
        distances[vertex] = Infinity;
        nodes.enqueue(vertex, Infinity);
      }
      previous[vertex] = null;
    }
    
    // 当队列非空时继续
    while (!nodes.isEmpty()) {
      // 获取距离最小的顶点
      const current = nodes.dequeue().val;
      
      // 如果已经到达终点，构建路径并返回
      if (current === endVertex) {
        let temp = current;
        while (previous[temp]) {
          path.push(temp);
          temp = previous[temp];
        }
        path.push(startVertex);
        return {
          distance: distances[endVertex],
          path: path.reverse()
        };
      }
      
      // 如果当前顶点可达
      if (current || distances[current] !== Infinity) {
        // 检查所有相邻顶点
        for (let neighbor in this.adjacencyList[current]) {
          // 计算从起点到邻居的距离
          const weight = this.adjacencyList[current][neighbor];
          const distanceToNeighbor = distances[current] + weight;
          
          // 如果找到更短的路径
          if (distanceToNeighbor < distances[neighbor]) {
            // 更新最短距离
            distances[neighbor] = distanceToNeighbor;
            // 更新前驱节点
            previous[neighbor] = current;
            // 更新优先队列
            nodes.enqueue(neighbor, distanceToNeighbor);
          }
        }
      }
    }
    
    // 如果无法到达终点
    return {
      distance: Infinity,
      path: []
    };
  }
  
  // Kruskal最小生成树算法
  kruskalMST() {
    // 结果边集合
    const result = [];
    let i = 0; // 用于遍历排序后的边
    let e = 0; // 加入MST的边数
    
    // 获取所有边并按权重排序
    const edges = [];
    for (let vertex in this.adjacencyList) {
      for (let neighbor in this.adjacencyList[vertex]) {
        // 确保每条边只添加一次（对于无向图）
        if (this.isDirected || parseInt(vertex) < parseInt(neighbor)) {
          edges.push([
            parseInt(vertex),
            parseInt(neighbor),
            this.adjacencyList[vertex][neighbor]
          ]);
        }
      }
    }
    
    // 按权重排序
    edges.sort((a, b) => a[2] - b[2]);
    
    // 创建并查集
    const parent = {};
    for (let vertex in this.adjacencyList) {
      parent[vertex] = vertex;
    }
    
    // 查找操作
    const find = (subset, vertex) => {
      if (subset[vertex] !== vertex) {
        subset[vertex] = find(subset, subset[vertex]); // 路径压缩
      }
      return subset[vertex];
    };
    
    // 合并操作
    const union = (subset, x, y) => {
      const xroot = find(subset, x);
      const yroot = find(subset, y);
      subset[yroot] = xroot;
    };
    
    // 边数为顶点数-1时最小生成树构建完成
    const V = Object.keys(this.adjacencyList).length;
    while (e < V - 1 && i < edges.length) {
      // 获取权重最小的边
      const [u, v, w] = edges[i++];
      
      // 查找包含顶点的连通分量
      const rootU = find(parent, u);
      const rootV = find(parent, v);
      
      // 如果不会造成环，则加入结果
      if (rootU !== rootV) {
        result.push([u, v, w]);
        e++;
        union(parent, rootU, rootV);
      }
    }
    
    return result;
  }
}

// 优先队列（简单实现）
class PriorityQueue {
  constructor() {
    this.values = [];
  }
  
  enqueue(val, priority) {
    this.values.push({val, priority});
    this.sort();
  }
  
  dequeue() {
    return this.values.shift();
  }
  
  sort() {
    this.values.sort((a, b) => a.priority - b.priority);
  }
  
  isEmpty() {
    return this.values.length === 0;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Weighted Graph
// 创建加权图（使用邻接表表示）
class WeightedGraph {
  constructor(isDirected = false) {
    this.adjacencyList = {};
    this.isDirected = isDirected; // 是否为有向图
  }
  
  // 添加顶点
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = {};
    }
  }
  
  // 添加带权重的边
  addEdge(source, destination, weight) {
    // 确保顶点存在
    this.addVertex(source);
    this.addVertex(destination);
    
    // 添加从source到destination的边
    this.adjacencyList[source][destination] = weight;
    
    // 如果是无向图，添加从destination到source的边
    if (!this.isDirected) {
      this.adjacencyList[destination][source] = weight;
    }
  }
  
  // 删除边
  removeEdge(source, destination) {
    if (this.adjacencyList[source] && this.adjacencyList[source][destination] !== undefined) {
      delete this.adjacencyList[source][destination];
      
      // 如果是无向图，删除对应的反向边
      if (!this.isDirected && this.adjacencyList[destination]) {
        delete this.adjacencyList[destination][source];
      }
    }
  }
  
  // 获取边的权重
  getWeight(source, destination) {
    if (this.adjacencyList[source] && this.adjacencyList[source][destination] !== undefined) {
      return this.adjacencyList[source][destination];
    }
    return Infinity; // 不存在的边返回无穷大
  }
  
  // Dijkstra最短路径算法
  dijkstra(startVertex, endVertex) {
    // 使用优先队列可以提高效率
    const nodes = new PriorityQueue();
    const distances = {};
    const previous = {};
    const path = []; // 最终结果
    
    // 初始化状态
    for (let vertex in this.adjacencyList) {
      if (vertex === startVertex) {
        distances[vertex] = 0;
        nodes.enqueue(vertex, 0);
      } else {
        distances[vertex] = Infinity;
        nodes.enqueue(vertex, Infinity);
      }
      previous[vertex] = null;
    }
    
    // 当队列非空时继续
    while (!nodes.isEmpty()) {
      // 获取距离最小的顶点
      const current = nodes.dequeue().val;
      
      // 如果已经到达终点，构建路径并返回
      if (current === endVertex) {
        let temp = current;
        while (previous[temp]) {
          path.push(temp);
          temp = previous[temp];
        }
        path.push(startVertex);
        return {
          distance: distances[endVertex],
          path: path.reverse()
        };
      }
      
      // 如果当前顶点可达
      if (current || distances[current] !== Infinity) {
        // 检查所有相邻顶点
        for (let neighbor in this.adjacencyList[current]) {
          // 计算从起点到邻居的距离
          const weight = this.adjacencyList[current][neighbor];
          const distanceToNeighbor = distances[current] + weight;
          
          // 如果找到更短的路径
          if (distanceToNeighbor < distances[neighbor]) {
            // 更新最短距离
            distances[neighbor] = distanceToNeighbor;
            // 更新前驱节点
            previous[neighbor] = current;
            // 更新优先队列
            nodes.enqueue(neighbor, distanceToNeighbor);
          }
        }
      }
    }
    
    // 如果无法到达终点
    return {
      distance: Infinity,
      path: []
    };
  }
  
  // Kruskal最小生成树算法
  kruskalMST() {
    // 结果边集合
    const result = [];
    let i = 0; // 用于遍历排序后的边
    let e = 0; // 加入MST的边数
    
    // 获取所有边并按权重排序
    const edges = [];
    for (let vertex in this.adjacencyList) {
      for (let neighbor in this.adjacencyList[vertex]) {
        // 确保每条边只添加一次（对于无向图）
        if (this.isDirected || parseInt(vertex) < parseInt(neighbor)) {
          edges.push([
            parseInt(vertex),
            parseInt(neighbor),
            this.adjacencyList[vertex][neighbor]
          ]);
        }
      }
    }
    
    // 按权重排序
    edges.sort((a, b) => a[2] - b[2]);
    
    // 创建并查集
    const parent = {};
    for (let vertex in this.adjacencyList) {
      parent[vertex] = vertex;
    }
    
    // 查找操作
    const find = (subset, vertex) => {
      if (subset[vertex] !== vertex) {
        subset[vertex] = find(subset, subset[vertex]); // 路径压缩
      }
      return subset[vertex];
    };
    
    // 合并操作
    const union = (subset, x, y) => {
      const xroot = find(subset, x);
      const yroot = find(subset, y);
      subset[yroot] = xroot;
    };
    
    // 边数为顶点数-1时最小生成树构建完成
    const V = Object.keys(this.adjacencyList).length;
    while (e < V - 1 && i < edges.length) {
      // 获取权重最小的边
      const [u, v, w] = edges[i++];
      
      // 查找包含顶点的连通分量
      const rootU = find(parent, u);
      const rootV = find(parent, v);
      
      // 如果不会造成环，则加入结果
      if (rootU !== rootV) {
        result.push([u, v, w]);
        e++;
        union(parent, rootU, rootV);
      }
    }
    
    return result;
  }
}

// 优先队列（简单实现）
class PriorityQueue {
  constructor() {
    this.values = [];
  }
  
  enqueue(val, priority) {
    this.values.push({val, priority});
    this.sort();
  }
  
  dequeue() {
    return this.values.shift();
  }
  
  sort() {
    this.values.sort((a, b) => a.priority - b.priority);
  }
  
  isEmpty() {
    return this.values.length === 0;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

// 带权边表示
class WeightedEdge {
    int source;      // 边的起点
    int destination; // 边的终点
    double weight;   // 边的权重
    
    public WeightedEdge(int source, int destination, double weight) {
        this.source = source;
        this.destination = destination;
        this.weight = weight;
    }
    
    @Override
    public String toString() {
        return source + " -> " + destination + " (" + weight + ")";
    }
}

// 使用邻接表实现的加权图
class WeightedGraph {
    private int V;                                  // 顶点数量
    private List<WeightedEdge> edges;               // 边列表
    private Map<Integer, List<WeightedEdge>> adj;   // 邻接表
    private boolean directed;                       // 是否为有向图
    
    public WeightedGraph(int V, boolean directed) {
        this.V = V;
        this.directed = directed;
        this.edges = new ArrayList<>();
        this.adj = new HashMap<>();
        
        // 初始化顶点
        for (int i = 0; i < V; i++) {
            adj.put(i, new ArrayList<>());
        }
    }
    
    // 添加带权边
    public void addEdge(int source, int destination, double weight) {
        // 确保顶点有效
        if (source < 0 || source >= V || destination < 0 || destination >= V) {
            throw new IllegalArgumentException("顶点索引无效");
        }
        
        WeightedEdge edge = new WeightedEdge(source, destination, weight);
        edges.add(edge);
        adj.get(source).add(edge);
        
        // 如果是无向图，还需要添加反方向的边
        if (!directed) {
            WeightedEdge reverseEdge = new WeightedEdge(destination, source, weight);
            adj.get(destination).add(reverseEdge);
            // 注意：不需要将反向边添加到边列表中，否则会重复计数
        }
    }
    
    // 获取图中的顶点数
    public int getVertexCount() {
        return V;
    }
    
    // 获取图中的边数
    public int getEdgeCount() {
        return edges.size();
    }
    
    // 获取从指定顶点出发的所有边
    public List<WeightedEdge> getEdges(int vertex) {
        validateVertex(vertex);
        return new ArrayList<>(adj.get(vertex));
    }
    
    // 获取图中的所有边
    public List<WeightedEdge> getAllEdges() {
        return new ArrayList<>(edges);
    }
    
    // 获取两个顶点之间边的权重，如果不存在则返回Double.POSITIVE_INFINITY
    public double getWeight(int source, int destination) {
        validateVertex(source);
        validateVertex(destination);
        
        for (WeightedEdge edge : adj.get(source)) {
            if (edge.destination == destination) {
                return edge.weight;
            }
        }
        
        return Double.POSITIVE_INFINITY;  // 表示不存在这条边
    }
    
    // 判断从顶点source到顶点destination是否存在边
    public boolean hasEdge(int source, int destination) {
        validateVertex(source);
        validateVertex(destination);
        
        for (WeightedEdge edge : adj.get(source)) {
            if (edge.destination == destination) {
                return true;
            }
        }
        
        return false;
    }
    
    // 更新边的权重，如果边不存在则返回false
    public boolean updateEdgeWeight(int source, int destination, double newWeight) {
        validateVertex(source);
        validateVertex(destination);
        
        // 更新邻接表中的权重
        boolean found = false;
        for (WeightedEdge edge : adj.get(source)) {
            if (edge.destination == destination) {
                edge.weight = newWeight;
                found = true;
                break;
            }
        }
        
        if (!found) {
            return false;
        }
        
        // 如果是无向图，还需要更新反方向的边
        if (!directed) {
            for (WeightedEdge edge : adj.get(destination)) {
                if (edge.destination == source) {
                    edge.weight = newWeight;
                    break;
                }
            }
        }
        
        // 更新边列表中的权重
        for (WeightedEdge edge : edges) {
            if (edge.source == source && edge.destination == destination) {
                edge.weight = newWeight;
                return true;
            }
        }
        
        return false;
    }
    
    // 检查顶点是否有效
    private void validateVertex(int v) {
        if (v < 0 || v >= V) {
            throw new IllegalArgumentException("顶点 " + v + " 不在有效范围内");
        }
    }
    
    // 打印图的所有边
    public void printEdges() {
        System.out.println("图中的所有" + (directed ? "有向" : "无向") + "边：");
        for (WeightedEdge edge : edges) {
            System.out.println(edge);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <unordered_map>
#include <stdexcept>
#include <limits>
#include <string>

// 带权边表示
class WeightedEdge {
public:
    int source;      // 边的起点
    int destination; // 边的终点
    double weight;   // 边的权重
    
    WeightedEdge(int source, int destination, double weight) 
        : source(source), destination(destination), weight(weight) {}
    
    std::string toString() const {
        return std::to_string(source) + " -> " + std::to_string(destination) + 
               " (" + std::to_string(weight) + ")";
    }
};

// 使用邻接表实现的加权图
class WeightedGraph {
private:
    int V;                                             // 顶点数量
    std::vector<WeightedEdge> edges;                   // 边列表
    std::unordered_map<int, std::vector<WeightedEdge>> adj;  // 邻接表
    bool directed;                                     // 是否为有向图
    
    // 检查顶点是否有效
    void validateVertex(int v) const {
        if (v < 0 || v >= V) {
            throw std::invalid_argument("顶点 " + std::to_string(v) + " 不在有效范围内");
        }
    }
    
public:
    // 构造函数
    WeightedGraph(int V, bool directed) : V(V), directed(directed) {
        // 初始化顶点
        for (int i = 0; i < V; i++) {
            adj[i] = std::vector<WeightedEdge>();
        }
    }
    
    // 添加带权边
    void addEdge(int source, int destination, double weight) {
        // 确保顶点有效
        if (source < 0 || source >= V || destination < 0 || destination >= V) {
            throw std::invalid_argument("顶点索引无效");
        }
        
        WeightedEdge edge(source, destination, weight);
        edges.push_back(edge);
        adj[source].push_back(edge);
        
        // 如果是无向图，还需要添加反方向的边
        if (!directed) {
            WeightedEdge reverseEdge(destination, source, weight);
            adj[destination].push_back(reverseEdge);
            // 注意：不需要将反向边添加到边列表中，否则会重复计数
        }
    }
    
    // 获取图中的顶点数
    int getVertexCount() const {
        return V;
    }
    
    // 获取图中的边数
    int getEdgeCount() const {
        return edges.size();
    }
    
    // 获取从指定顶点出发的所有边
    std::vector<WeightedEdge> getEdges(int vertex) const {
        validateVertex(vertex);
        return adj.at(vertex);
    }
    
    // 获取图中的所有边
    std::vector<WeightedEdge> getAllEdges() const {
        return edges;
    }
    
    // 获取两个顶点之间边的权重，如果不存在则返回正无穷
    double getWeight(int source, int destination) const {
        validateVertex(source);
        validateVertex(destination);
        
        for (const WeightedEdge& edge : adj.at(source)) {
            if (edge.destination == destination) {
                return edge.weight;
            }
        }
        
        return std::numeric_limits<double>::infinity();  // 表示不存在这条边
    }
    
    // 判断从顶点source到顶点destination是否存在边
    bool hasEdge(int source, int destination) const {
        validateVertex(source);
        validateVertex(destination);
        
        for (const WeightedEdge& edge : adj.at(source)) {
            if (edge.destination == destination) {
                return true;
            }
        }
        
        return false;
    }
    
    // 更新边的权重，如果边不存在则返回false
    bool updateEdgeWeight(int source, int destination, double newWeight) {
        validateVertex(source);
        validateVertex(destination);
        
        // 更新邻接表中的权重
        bool found = false;
        for (WeightedEdge& edge : adj[source]) {
            if (edge.destination == destination) {
                edge.weight = newWeight;
                found = true;
                break;
            }
        }
        
        if (!found) {
            return false;
        }
        
        // 如果是无向图，还需要更新反方向的边
        if (!directed) {
            for (WeightedEdge& edge : adj[destination]) {
                if (edge.destination == source) {
                    edge.weight = newWeight;
                    break;
                }
            }
        }
        
        // 更新边列表中的权重
        for (WeightedEdge& edge : edges) {
            if (edge.source == source && edge.destination == destination) {
                edge.weight = newWeight;
                return true;
            }
        }
        
        return false;
    }
    
    // 打印图的所有边
    void printEdges() const {
        std::cout << "图中的所有" << (directed ? "有向" : "无向") << "边：" << std::endl;
        for (const WeightedEdge& edge : edges) {
            std::cout << edge.toString() << std::endl;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "errors"
    "fmt"
    "math"
)

// WeightedEdge 带权边表示
type WeightedEdge struct {
    Source      int     // 边的起点
    Destination int     // 边的终点
    Weight      float64 // 边的权重
}

// String 返回边的字符串表示
func (e WeightedEdge) String() string {
    return fmt.Sprintf("%d -> %d (%.2f)", e.Source, e.Destination, e.Weight)
}

// WeightedGraph 使用邻接表实现的加权图
type WeightedGraph struct {
    V        int                       // 顶点数量
    Edges    []WeightedEdge            // 边列表
    Adj      map[int][]WeightedEdge    // 邻接表
    Directed bool                      // 是否为有向图
}

// NewWeightedGraph 创建新的加权图
func NewWeightedGraph(v int, directed bool) *WeightedGraph {
    adj := make(map[int][]WeightedEdge)

    // 初始化顶点
    for i := 0; i < v; i++ {
        adj[i] = []WeightedEdge{}
    }

    return &WeightedGraph{
        V:        v,
        Directed: directed,
        Edges:    []WeightedEdge{},
        Adj:      adj,
    }
}

// AddEdge 添加带权边
func (g *WeightedGraph) AddEdge(source, destination int, weight float64) error {
    // 确保顶点有效
    if source < 0 || source >= g.V || destination < 0 || destination >= g.V {
        return errors.New("顶点索引无效")
    }

    edge := WeightedEdge{
        Source:      source,
        Destination: destination,
        Weight:      weight,
    }
    g.Edges = append(g.Edges, edge)
    g.Adj[source] = append(g.Adj[source], edge)

    // 如果是无向图，还需要添加反方向的边
    if !g.Directed {
        reverseEdge := WeightedEdge{
            Source:      destination,
            Destination: source,
            Weight:      weight,
        }
        g.Adj[destination] = append(g.Adj[destination], reverseEdge)
        // 注意：不需要将反向边添加到边列表中，否则会重复计数
    }

    return nil
}

// GetVertexCount 获取图中的顶点数
func (g *WeightedGraph) GetVertexCount() int {
    return g.V
}

// GetEdgeCount 获取图中的边数
func (g *WeightedGraph) GetEdgeCount() int {
    return len(g.Edges)
}

// GetEdges 获取从指定顶点出发的所有边
func (g *WeightedGraph) GetEdges(vertex int) ([]WeightedEdge, error) {
    if err := g.validateVertex(vertex); err != nil {
        return nil, err
    }
    
    // 创建副本以避免外部修改
    edges := make([]WeightedEdge, len(g.Adj[vertex]))
    copy(edges, g.Adj[vertex])
    
    return edges, nil
}

// GetAllEdges 获取图中的所有边
func (g *WeightedGraph) GetAllEdges() []WeightedEdge {
    edges := make([]WeightedEdge, len(g.Edges))
    copy(edges, g.Edges)
    return edges
}

// GetWeight 获取两个顶点之间边的权重，如果不存在则返回正无穷
func (g *WeightedGraph) GetWeight(source, destination int) (float64, error) {
    if err := g.validateVertex(source); err != nil {
        return math.Inf(1), err
    }
    if err := g.validateVertex(destination); err != nil {
        return math.Inf(1), err
    }
    
    for _, edge := range g.Adj[source] {
        if edge.Destination == destination {
            return edge.Weight, nil
        }
    }
    
    return math.Inf(1), nil // 表示不存在这条边
}

// HasEdge 判断从顶点source到顶点destination是否存在边
func (g *WeightedGraph) HasEdge(source, destination int) (bool, error) {
    if err := g.validateVertex(source); err != nil {
        return false, err
    }
    if err := g.validateVertex(destination); err != nil {
        return false, err
    }
    
    for _, edge := range g.Adj[source] {
        if edge.Destination == destination {
            return true, nil
        }
    }
    
    return false, nil
}

// UpdateEdgeWeight 更新边的权重，如果边不存在则返回false
func (g *WeightedGraph) UpdateEdgeWeight(source, destination int, newWeight float64) (bool, error) {
    if err := g.validateVertex(source); err != nil {
        return false, err
    }
    if err := g.validateVertex(destination); err != nil {
        return false, err
    }
    
    // 更新邻接表中的权重
    found := false
    for i := range g.Adj[source] {
        if g.Adj[source][i].Destination == destination {
            g.Adj[source][i].Weight = newWeight
            found = true
            break
        }
    }
    
    if !found {
        return false, nil
    }
    
    // 如果是无向图，还需要更新反方向的边
    if !g.Directed {
        for i := range g.Adj[destination] {
            if g.Adj[destination][i].Destination == source {
                g.Adj[destination][i].Weight = newWeight
                break
            }
        }
    }
    
    // 更新边列表中的权重
    for i := range g.Edges {
        if g.Edges[i].Source == source && g.Edges[i].Destination == destination {
            g.Edges[i].Weight = newWeight
            return true, nil
        }
    }
    
    return false, nil
}

// validateVertex 检查顶点是否有效
func (g *WeightedGraph) validateVertex(v int) error {
    if v < 0 || v >= g.V {
        return fmt.Errorf("顶点 %d 不在有效范围内", v)
    }
    return nil
}

// PrintEdges 打印图的所有边
func (g *WeightedGraph) PrintEdges() {
    graphType := "无向"
    if g.Directed {
        graphType = "有向"
    }
    fmt.Printf("图中的所有%s边：\n", graphType)
    for _, edge := range g.Edges {
        fmt.Println(edge)
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Weighted Graph?**

Weighted Graph operates in O(V+E) time and O(V + E) space.

**Q: What is the fastest way for beginners to master Weighted Graph?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Weighted Graph over alternatives?**

Edges carry numeric costs (distance, latency, price) powering shortest-path and MST algorithms. Inside Graph Representations workflows, reach for Weighted Graph whenever you see 加权图, Weighted Graph, weighted requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Weighted Graph?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Weighted Graph actually used in real-world software engineering?**

As a core building block of Graph Representations, Weighted Graph powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Weighted Graph?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Representations, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

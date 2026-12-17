# 加权图 (Weighted Graph)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/weighted?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/weighted?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

加权图（Weighted Graph），每条边附带距离、耗时或费用权重，是 Dijkstra、Bellman-Ford、Prim 等最短路与生成树的舞台。它的典型操作复杂度为访问 O(deg)、查找 O(V+E)、插入 O(1)、删除 O(deg)，空间复杂度为 O(V + E)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

## 步数少不等于最快

周末鱼皮打车从家里去机场，打开地图导航看到两条路线。

第一条走老城区高架直达，全程只需要经过 1 个大路口，结果前面红得发紫大堵车，预计耗时 55 分钟。第二条绕外环高速多过了 4 个立交桥，但一路绿灯畅通无阻，算下来只要 25 分钟。

如果底层地图数据结构只记录「路口和路口之间连不连通」，完全不记录每段路需要花多少分钟，那导航软件肯定傻乎乎把鱼皮往 55 分钟的大堵车里推。

**加权图做的事情极其直接，给图里的每一条边贴上一个实实在在的数值标签，叫做「权重」。**

## 权重可以代表什么

权重就是一个挂在边上的数字，具体含义完全由你的业务决定。

地图导航里权重可以是公里数、预计耗时或者高速过路费；云服务器集群里权重可以是机房之间的网络延迟毫秒数；物流调度里权重可以是两城之间的单件运费。

甚至权重还可以是负数！比如电商做路径补贴、游戏里踩中加速道具返还体力，或者金融外汇兑换取对数后的汇率套利模型，图里都会冒出带着负号的边。

存代码的时候也非常顺手，只需要把普通图升级一小步。邻接表里原本存邻居 `v`，现在改成存二元组 `[v, weight]`；邻接矩阵里原本填 `1`，现在直接填 `weight`，不通的地方统一填无穷大 `Infinity` 就行。

## 跟着手算最优路线

咱们用 3 个地点「家」「地铁站」「机场」来感受一下加权图怎么改写「最短」的定义。

1. 直达打车边「家 -> 机场」，权重 `55`，经过 1 条边，总权重 `55`。
2. 先坐公交「家 -> 地铁站」权重 `10`，再换乘快线「地铁站 -> 机场」权重 `15`，经过 2 条边，总权重 `10 + 15 = 25`。

放在无权图里，走 1 步直达稳赢；换到加权图里，算法的目标变成「沿途所有边的权重总和最小」，所以走 2 步的转乘方案以 `25` 分轻松胜出。

## 工程场景与经典大坑

高德和 Google 地图路径规划、物流运费调度、路由器 OSPF 动态选路，背后全都是加权图模型。

写加权图有两个大坑要提防。第一是拿普通 BFS 硬求加权最短路，BFS 只管经过的边数最少，不管权重之和，正权加权图必须换优先队列跑 Dijkstra 算法。

第二是含负权边时错跑 Dijkstra。Dijkstra 带着贪心思想，一旦弹出某点就认定距离不再变，遇到负权边就会算错。

只要图里有负权边，必须切换到 Bellman-Ford 或 SPFA 算法，同时提防总权重为负的「负权环」，不然越绕越小永远停不下来。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 加权图 的时间和空间复杂度分别是多少？**

加权图 的核心时间复杂度为 O(V+E)，空间复杂度为 O(V + E)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 加权图？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 加权图？**

每条边附带距离、耗时或费用权重，是 Dijkstra、Bellman-Ford、Prim 等最短路与生成树的舞台。在图结构相关的刷题或工程研发中，当你遇到与 加权图、Weighted Graph、weighted 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，加权图 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 加权图 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 加权图 在真实后端或前端软件工程中有哪些应用？**

作为图结构中的基础构建模块，加权图 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 加权图 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

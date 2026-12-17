# 无向图 (Undirected Graph)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

无向图（Undirected Graph）是边双向互通（如微信好友、双向公路），邻接表存两条对称边，适合连通块与最小生成树。典型操作复杂度：访问 O(deg)、查找 O(V+E)、插入 O(1)、删除 O(deg)，空间复杂度 O(V + E)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

## 一句话建立直觉

**无向图**属于「图结构」核心板块。用最通俗的话来说：边双向互通（如微信好友、双向公路），邻接表存两条对称边，适合连通块与最小生成树。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **无向图** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(deg)` | 按位置或键读取元素 |
| 查找（Search） | `O(V+E)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(deg)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(V + E)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「无向图、Undirected Graph、undirected、双向图」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **无向图** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
# 使用邻接表实现无向图
class UndirectedGraph:
    def __init__(self):
        self.adjacency_list = {}
    
    # 添加顶点
    def add_vertex(self, vertex):
        if vertex not in self.adjacency_list:
            self.adjacency_list[vertex] = []
    
    # 添加无向边
    def add_edge(self, vertex1, vertex2, weight=None):
        # 确保顶点存在
        self.add_vertex(vertex1)
        self.add_vertex(vertex2)
        
        # 添加双向边（无向图的边是双向的）
        if weight is not None:
            self.adjacency_list[vertex1].append({'vertex': vertex2, 'weight': weight})
            self.adjacency_list[vertex2].append({'vertex': vertex1, 'weight': weight})
        else:
            self.adjacency_list[vertex1].append(vertex2)
            self.adjacency_list[vertex2].append(vertex1)
    
    # 计算顶点的度数（与该顶点相连的边数）
    def degree(self, vertex):
        return len(self.adjacency_list.get(vertex, []))
    
    # 深度优先搜索遍历
    def dfs(self, start_vertex):
        result = []
        visited = {}
        stack = [start_vertex]
        
        # 将起始顶点标记为已访问
        visited[start_vertex] = True
        
        while stack:
            # 从栈中弹出一个顶点
            current_vertex = stack.pop()
            result.append(current_vertex)
            
            # 处理所有邻接点
            for neighbor in self.adjacency_list[current_vertex]:
                neighbor_vertex = neighbor['vertex'] if isinstance(neighbor, dict) else neighbor
                if neighbor_vertex not in visited:
                    visited[neighbor_vertex] = True
                    stack.append(neighbor_vertex)
        
        return result
    
    # 广度优先搜索遍历
    def bfs(self, start_vertex):
        queue = [start_vertex]
        result = []
        visited = {start_vertex: True}
        
        while queue:
            current_vertex = queue.pop(0)
            result.append(current_vertex)
            
            for neighbor in self.adjacency_list[current_vertex]:
                neighbor_vertex = neighbor['vertex'] if isinstance(neighbor, dict) else neighbor
                if neighbor_vertex not in visited:
                    visited[neighbor_vertex] = True
                    queue.append(neighbor_vertex)
        
        return result
    
    # 查找连通分量
    def find_connected_components(self):
        components = []
        visited = {}
        
        # 遍历所有顶点
        for vertex in self.adjacency_list:
            if vertex not in visited:
                component = []
                queue = [vertex]
                
                # 使用BFS找到一个连通分量中的所有顶点
                while queue:
                    current_vertex = queue.pop(0)
                    
                    if current_vertex in visited:
                        continue
                    
                    visited[current_vertex] = True
                    component.append(current_vertex)
                    
                    # 将所有未访问的邻接点加入队列
                    for neighbor in self.adjacency_list[current_vertex]:
                        neighbor_vertex = neighbor['vertex'] if isinstance(neighbor, dict) else neighbor
                        if neighbor_vertex not in visited:
                            queue.append(neighbor_vertex)
                
                components.append(component)
        
        return components
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 使用邻接表实现无向图
class UndirectedGraph {
  constructor() {
    this.adjacencyList = {};
  }

  // 创建空集合
  const vertexSet = new Set();
  
  // 添加顶点
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }
  
  // 添加无向边
  addEdge(vertex1, vertex2, weight = null) {
    // 确保顶点存在
    this.addVertex(vertex1);
    this.addVertex(vertex2);
    
    // 添加双向边（无向图的边是双向的）
    if (weight !== null) {
      this.adjacencyList[vertex1].push({ vertex: vertex2, weight });
      this.adjacencyList[vertex2].push({ vertex: vertex1, weight });
    } else {
      this.adjacencyList[vertex1].push(vertex2);
      this.adjacencyList[vertex2].push(vertex1);
    }
  }
  
  // 计算顶点的度数（与该顶点相连的边数）
  degree(vertex) {
    return this.adjacencyList[vertex] ? this.adjacencyList[vertex].length : 0;
  }
  
  // 深度优先搜索遍历
  dfs(startVertex) {
    const result = [];
    const visited = {};
    const stack = [startVertex];
    
    // 将起始顶点标记为已访问
    visited[startVertex] = true;
    
    while (stack.length > 0) {
      // 从栈中弹出一个顶点
      const currentVertex = stack.pop();
      result.push(currentVertex);
      
      // 处理所有邻接点
      this.adjacencyList[currentVertex].forEach(neighbor => {
        const neighborVertex = neighbor.vertex || neighbor;
        if (!visited[neighborVertex]) {
          visited[neighborVertex] = true;
          stack.push(neighborVertex);
        }
      });
    }
    
    return result;
  }
  
  // 广度优先搜索遍历
  bfs(startVertex) {
    const queue = [startVertex];
    const result = [];
    const visited = {};
    visited[startVertex] = true;
    
    while (queue.length) {
      const currentVertex = queue.shift();
      result.push(currentVertex);
      
      this.adjacencyList[currentVertex].forEach(neighbor => {
        const neighborVertex = neighbor.vertex || neighbor;
        if (!visited[neighborVertex]) {
          visited[neighborVertex] = true;
          queue.push(neighborVertex);
        }
      });
    }
    
    return result;
  }
  
  // 查找连通分量
  findConnectedComponents() {
    const components = [];
    const visited = {};
    
    // 遍历所有顶点
    for (const vertex in this.adjacencyList) {
      if (!visited[vertex]) {
        const component = [];
        const queue = [parseInt(vertex)];
        
        // 使用BFS找到一个连通分量中的所有顶点
        while (queue.length > 0) {
          const currentVertex = queue.shift();
          
          if (visited[currentVertex]) continue;
          
          visited[currentVertex] = true;
          component.push(currentVertex);
          
          // 将所有未访问的邻接点加入队列
          this.adjacencyList[currentVertex].forEach(neighbor => {
            const neighborVertex = neighbor.vertex || neighbor;
            if (!visited[neighborVertex]) {
              queue.push(neighborVertex);
            }
          });
        }
        
        components.push(component);
      }
    }
    
    return components;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Undirected Graph
// 使用邻接表实现无向图
class UndirectedGraph {
  constructor() {
    this.adjacencyList = {};
  }

  // 创建空集合
  const vertexSet = new Set();
  
  // 添加顶点
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }
  
  // 添加无向边
  addEdge(vertex1, vertex2, weight = null) {
    // 确保顶点存在
    this.addVertex(vertex1);
    this.addVertex(vertex2);
    
    // 添加双向边（无向图的边是双向的）
    if (weight !== null) {
      this.adjacencyList[vertex1].push({ vertex: vertex2, weight });
      this.adjacencyList[vertex2].push({ vertex: vertex1, weight });
    } else {
      this.adjacencyList[vertex1].push(vertex2);
      this.adjacencyList[vertex2].push(vertex1);
    }
  }
  
  // 计算顶点的度数（与该顶点相连的边数）
  degree(vertex) {
    return this.adjacencyList[vertex] ? this.adjacencyList[vertex].length : 0;
  }
  
  // 深度优先搜索遍历
  dfs(startVertex) {
    const result = [];
    const visited = {};
    const stack = [startVertex];
    
    // 将起始顶点标记为已访问
    visited[startVertex] = true;
    
    while (stack.length > 0) {
      // 从栈中弹出一个顶点
      const currentVertex = stack.pop();
      result.push(currentVertex);
      
      // 处理所有邻接点
      this.adjacencyList[currentVertex].forEach(neighbor => {
        const neighborVertex = neighbor.vertex || neighbor;
        if (!visited[neighborVertex]) {
          visited[neighborVertex] = true;
          stack.push(neighborVertex);
        }
      });
    }
    
    return result;
  }
  
  // 广度优先搜索遍历
  bfs(startVertex) {
    const queue = [startVertex];
    const result = [];
    const visited = {};
    visited[startVertex] = true;
    
    while (queue.length) {
      const currentVertex = queue.shift();
      result.push(currentVertex);
      
      this.adjacencyList[currentVertex].forEach(neighbor => {
        const neighborVertex = neighbor.vertex || neighbor;
        if (!visited[neighborVertex]) {
          visited[neighborVertex] = true;
          queue.push(neighborVertex);
        }
      });
    }
    
    return result;
  }
  
  // 查找连通分量
  findConnectedComponents() {
    const components = [];
    const visited = {};
    
    // 遍历所有顶点
    for (const vertex in this.adjacencyList) {
      if (!visited[vertex]) {
        const component = [];
        const queue = [parseInt(vertex)];
        
        // 使用BFS找到一个连通分量中的所有顶点
        while (queue.length > 0) {
          const currentVertex = queue.shift();
          
          if (visited[currentVertex]) continue;
          
          visited[currentVertex] = true;
          component.push(currentVertex);
          
          // 将所有未访问的邻接点加入队列
          this.adjacencyList[currentVertex].forEach(neighbor => {
            const neighborVertex = neighbor.vertex || neighbor;
            if (!visited[neighborVertex]) {
              queue.push(neighborVertex);
            }
          });
        }
        
        components.push(component);
      }
    }
    
    return components;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

// 无向图的边表示
class UndirectedEdge {
    int vertex1;  // 边的一个顶点
    int vertex2;  // 边的另一个顶点
    
    public UndirectedEdge(int vertex1, int vertex2) {
        this.vertex1 = vertex1;
        this.vertex2 = vertex2;
    }
    
    @Override
    public String toString() {
        return vertex1 + " -- " + vertex2;
    }
}

// 带权重的无向边
class WeightedUndirectedEdge {
    int vertex1;  // 边的一个顶点
    int vertex2;  // 边的另一个顶点
    int weight;   // 边的权重
    
    public WeightedUndirectedEdge(int vertex1, int vertex2, int weight) {
        this.vertex1 = vertex1;
        this.vertex2 = vertex2;
        this.weight = weight;
    }
    
    @Override
    public String toString() {
        return vertex1 + " -- " + vertex2 + " (" + weight + ")";
    }
}

// 使用边列表实现的无向图
class UndirectedGraph {
    private int V;                      // 顶点数量
    private List<UndirectedEdge> edges; // 边列表
    private Map<Integer, List<Integer>> adjacencyList; // 邻接表
    
    public UndirectedGraph(int V) {
        this.V = V;
        this.edges = new ArrayList<>();
        this.adjacencyList = new HashMap<>();
        
        // 初始化顶点
        for (int i = 0; i < V; i++) {
            adjacencyList.put(i, new ArrayList<>());
        }
    }
    
    // 添加无向边
    public void addEdge(int vertex1, int vertex2) {
        // 确保顶点有效
        if (vertex1 < 0 || vertex1 >= V || vertex2 < 0 || vertex2 >= V) {
            throw new IllegalArgumentException("顶点索引无效");
        }
        
        // 添加到边列表
        edges.add(new UndirectedEdge(vertex1, vertex2));
        
        // 更新邻接表（无向图需要双向添加）
        adjacencyList.get(vertex1).add(vertex2);
        adjacencyList.get(vertex2).add(vertex1);
    }
    
    // 获取图中的顶点数
    public int getVertexCount() {
        return V;
    }
    
    // 获取图中的边数
    public int getEdgeCount() {
        return edges.size();
    }
    
    // 获取顶点的度
    public int getDegree(int vertex) {
        validateVertex(vertex);
        return adjacencyList.get(vertex).size();
    }
    
    // 获取与指定顶点相邻的所有顶点
    public List<Integer> getNeighbors(int vertex) {
        validateVertex(vertex);
        return new ArrayList<>(adjacencyList.get(vertex));
    }
    
    // 判断两个顶点之间是否存在边
    public boolean hasEdge(int v1, int v2) {
        validateVertex(v1);
        validateVertex(v2);
        return adjacencyList.get(v1).contains(v2);
    }
    
    // 检查顶点是否有效
    private void validateVertex(int v) {
        if (v < 0 || v >= V) {
            throw new IllegalArgumentException("顶点 " + v + " 不在有效范围内");
        }
    }
    
    // 打印图的所有边
    public void printEdges() {
        System.out.println("图中的所有无向边：");
        for (UndirectedEdge edge : edges) {
            System.out.println(edge);
        }
    }
    
    // 使用BFS判断两个顶点之间是否存在路径（检查连通性）
    public boolean isConnected(int start, int end) {
        validateVertex(start);
        validateVertex(end);
        
        if (start == end) return true;
        
        boolean[] visited = new boolean[V];
        Queue<Integer> queue = new LinkedList<>();
        
        visited[start] = true;
        queue.offer(start);
        
        while (!queue.isEmpty()) {
            int current = queue.poll();
            
            for (int neighbor : adjacencyList.get(current)) {
                if (neighbor == end) {
                    return true;
                }
                
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.offer(neighbor);
                }
            }
        }
        
        return false;
    }
    
    // 使用DFS遍历图（从指定顶点开始）
    public void dfs(int start) {
        validateVertex(start);
        
        boolean[] visited = new boolean[V];
        System.out.print("DFS遍历（从顶点" + start + "开始）：");
        
        dfsUtil(start, visited);
        System.out.println();
    }
    
    private void dfsUtil(int vertex, boolean[] visited) {
        // 标记当前顶点为已访问并打印
        visited[vertex] = true;
        System.out.print(vertex + " ");
        
        // 递归处理所有未访问的邻居
        for (int neighbor : adjacencyList.get(vertex)) {
            if (!visited[neighbor]) {
                dfsUtil(neighbor, visited);
            }
        }
    }
    
    // 使用BFS遍历图（从指定顶点开始）
    public void bfs(int start) {
        validateVertex(start);
        
        boolean[] visited = new boolean[V];
        Queue<Integer> queue = new LinkedList<>();
        
        visited[start] = true;
        queue.offer(start);
        
        System.out.print("BFS遍历（从顶点" + start + "开始）：");
        
        while (!queue.isEmpty()) {
            int current = queue.poll();
            System.out.print(current + " ");
            
            for (int neighbor : adjacencyList.get(current)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.offer(neighbor);
                }
            }
        }
        
        System.out.println();
    }
    
    // 计算图中的连通分量数量
    public int countConnectedComponents() {
        boolean[] visited = new boolean[V];
        int count = 0;
        
        for (int v = 0; v < V; v++) {
            if (!visited[v]) {
                // 对未访问的顶点执行DFS
                dfsForComponents(v, visited);
                count++;
            }
        }
        
        return count;
    }
    
    private void dfsForComponents(int vertex, boolean[] visited) {
        visited[vertex] = true;
        
        for (int neighbor : adjacencyList.get(vertex)) {
            if (!visited[neighbor]) {
                dfsForComponents(neighbor, visited);
            }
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
#include <queue>
#include <stdexcept>
#include <string>

// 无向图的边表示
class UndirectedEdge {
public:
    int vertex1;  // 边的一个顶点
    int vertex2;  // 边的另一个顶点
    
    UndirectedEdge(int v1, int v2) : vertex1(v1), vertex2(v2) {}
    
    std::string toString() const {
        return std::to_string(vertex1) + " -- " + std::to_string(vertex2);
    }
};

// 带权重的无向边
class WeightedUndirectedEdge {
public:
    int vertex1;  // 边的一个顶点
    int vertex2;  // 边的另一个顶点
    int weight;   // 边的权重
    
    WeightedUndirectedEdge(int v1, int v2, int w) : vertex1(v1), vertex2(v2), weight(w) {}
    
    std::string toString() const {
        return std::to_string(vertex1) + " -- " + std::to_string(vertex2) + 
               " (" + std::to_string(weight) + ")";
    }
};

// 使用边列表实现的无向图
class UndirectedGraph {
private:
    int V;  // 顶点数量
    std::vector<UndirectedEdge> edges;  // 边列表
    std::unordered_map<int, std::vector<int>> adjacencyList;  // 邻接表
    
    // 检查顶点是否有效
    void validateVertex(int v) const {
        if (v < 0 || v >= V) {
            throw std::invalid_argument("顶点 " + std::to_string(v) + " 不在有效范围内");
        }
    }
    
    // 用于计算连通分量的DFS辅助方法
    void dfsForComponents(int vertex, std::vector<bool>& visited) {
        visited[vertex] = true;
        
        for (int neighbor : adjacencyList.at(vertex)) {
            if (!visited[neighbor]) {
                dfsForComponents(neighbor, visited);
            }
        }
    }
    
public:
    // 构造函数
    UndirectedGraph(int V) : V(V) {
        // 初始化顶点
        for (int i = 0; i < V; i++) {
            adjacencyList[i] = std::vector<int>();
        }
    }
    
    // 添加无向边
    void addEdge(int vertex1, int vertex2) {
        // 确保顶点有效
        if (vertex1 < 0 || vertex1 >= V || vertex2 < 0 || vertex2 >= V) {
            throw std::invalid_argument("顶点索引无效");
        }
        
        // 添加到边列表
        edges.push_back(UndirectedEdge(vertex1, vertex2));
        
        // 更新邻接表（无向图需要双向添加）
        adjacencyList[vertex1].push_back(vertex2);
        adjacencyList[vertex2].push_back(vertex1);
    }
    
    // 获取图中的顶点数
    int getVertexCount() const {
        return V;
    }
    
    // 获取图中的边数
    int getEdgeCount() const {
        return edges.size();
    }
    
    // 获取顶点的度
    int getDegree(int vertex) const {
        validateVertex(vertex);
        return adjacencyList.at(vertex).size();
    }
    
    // 获取与指定顶点相邻的所有顶点
    std::vector<int> getNeighbors(int vertex) const {
        validateVertex(vertex);
        return adjacencyList.at(vertex);
    }
    
    // 判断两个顶点之间是否存在边
    bool hasEdge(int v1, int v2) const {
        validateVertex(v1);
        validateVertex(v2);
        
        const auto& neighbors = adjacencyList.at(v1);
        for (int neighbor : neighbors) {
            if (neighbor == v2) {
                return true;
            }
        }
        
        return false;
    }
    
    // 打印图的所有边
    void printEdges() const {
        std::cout << "图中的所有无向边：" << std::endl;
        for (const UndirectedEdge& edge : edges) {
            std::cout << edge.toString() << std::endl;
        }
    }
    
    // 使用BFS判断两个顶点之间是否存在路径（检查连通性）
    bool isConnected(int start, int end) const {
        validateVertex(start);
        validateVertex(end);
        
        if (start == end) {
            return true;
        }
        
        std::vector<bool> visited(V, false);
        std::queue<int> queue;
        
        visited[start] = true;
        queue.push(start);
        
        while (!queue.empty()) {
            int current = queue.front();
            queue.pop();
            
            for (int neighbor : adjacencyList.at(current)) {
                if (neighbor == end) {
                    return true;
                }
                
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.push(neighbor);
                }
            }
        }
        
        return false;
    }
    
    // 计算图中的连通分量数量
    int countConnectedComponents() {
        std::vector<bool> visited(V, false);
        int count = 0;
        
        for (int v = 0; v < V; v++) {
            if (!visited[v]) {
                // 对未访问的顶点执行DFS
                dfsForComponents(v, visited);
                count++;
            }
        }
        
        return count;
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
)

// UndirectedEdge 无向图的边表示
type UndirectedEdge struct {
    Vertex1 int // 边的一个顶点
    Vertex2 int // 边的另一个顶点
}

// String 返回边的字符串表示
func (e UndirectedEdge) String() string {
    return fmt.Sprintf("%d -- %d", e.Vertex1, e.Vertex2)
}

// WeightedUndirectedEdge 带权重的无向边
type WeightedUndirectedEdge struct {
    Vertex1 int // 边的一个顶点
    Vertex2 int // 边的另一个顶点
    Weight  int // 边的权重
}

// String 返回带权重边的字符串表示
func (e WeightedUndirectedEdge) String() string {
    return fmt.Sprintf("%d -- %d (%d)", e.Vertex1, e.Vertex2, e.Weight)
}

// UndirectedGraph 使用边列表实现的无向图
type UndirectedGraph struct {
    V            int                 // 顶点数量
    Edges        []UndirectedEdge    // 边列表
    AdjacencyMap map[int][]int       // 邻接表
}

// NewUndirectedGraph 创建新的无向图
func NewUndirectedGraph(v int) *UndirectedGraph {
    adjacencyMap := make(map[int][]int)

    // 初始化顶点
    for i := 0; i < v; i++ {
        adjacencyMap[i] = []int{}
    }

    return &UndirectedGraph{
        V:            v,
        Edges:        []UndirectedEdge{},
        AdjacencyMap: adjacencyMap,
    }
}

// AddEdge 添加无向边
func (g *UndirectedGraph) AddEdge(vertex1, vertex2 int) error {
    // 确保顶点有效
    if vertex1 < 0 || vertex1 >= g.V || vertex2 < 0 || vertex2 >= g.V {
        return errors.New("顶点索引无效")
    }

    // 添加到边列表
    g.Edges = append(g.Edges, UndirectedEdge{
        Vertex1: vertex1,
        Vertex2: vertex2,
    })

    // 更新邻接表（无向图需要双向添加）
    g.AdjacencyMap[vertex1] = append(g.AdjacencyMap[vertex1], vertex2)
    g.AdjacencyMap[vertex2] = append(g.AdjacencyMap[vertex2], vertex1)

    return nil
}

// GetVertexCount 获取图中的顶点数
func (g *UndirectedGraph) GetVertexCount() int {
    return g.V
}

// GetEdgeCount 获取图中的边数
func (g *UndirectedGraph) GetEdgeCount() int {
    return len(g.Edges)
}

// GetDegree 获取顶点的度
func (g *UndirectedGraph) GetDegree(vertex int) (int, error) {
    if err := g.validateVertex(vertex); err != nil {
        return 0, err
    }
    return len(g.AdjacencyMap[vertex]), nil
}

// GetNeighbors 获取与指定顶点相邻的所有顶点
func (g *UndirectedGraph) GetNeighbors(vertex int) ([]int, error) {
    if err := g.validateVertex(vertex); err != nil {
        return nil, err
    }
    
    // 创建副本以避免外部修改
    neighbors := make([]int, len(g.AdjacencyMap[vertex]))
    copy(neighbors, g.AdjacencyMap[vertex])
    
    return neighbors, nil
}

// HasEdge 判断两个顶点之间是否存在边
func (g *UndirectedGraph) HasEdge(v1, v2 int) (bool, error) {
    if err := g.validateVertex(v1); err != nil {
        return false, err
    }
    if err := g.validateVertex(v2); err != nil {
        return false, err
    }
    
    // 检查v2是否在v1的邻居列表中
    for _, neighbor := range g.AdjacencyMap[v1] {
        if neighbor == v2 {
            return true, nil
        }
    }
    
    return false, nil
}

// validateVertex 检查顶点是否有效
func (g *UndirectedGraph) validateVertex(v int) error {
    if v < 0 || v >= g.V {
        return fmt.Errorf("顶点 %d 不在有效范围内", v)
    }
    return nil
}

// PrintEdges 打印图的所有边
func (g *UndirectedGraph) PrintEdges() {
    fmt.Println("图中的所有无向边：")
    for _, edge := range g.Edges {
        fmt.Println(edge)
    }
}

// IsConnected 使用BFS判断两个顶点之间是否存在路径（检查连通性）
func (g *UndirectedGraph) IsConnected(start, end int) (bool, error) {
    if err := g.validateVertex(start); err != nil {
        return false, err
    }
    if err := g.validateVertex(end); err != nil {
        return false, err
    }
    
    if start == end {
        return true, nil
    }
    
    // 已访问的顶点
    visited := make([]bool, g.V)
    queue := []int{start}
    visited[start] = true
    
    for len(queue) > 0 {
        // 取出队列中的第一个元素
        current := queue[0]
        queue = queue[1:]
        
        // 检查所有邻居
        for _, neighbor := range g.AdjacencyMap[current] {
            if neighbor == end {
                return true, nil
            }
            
            if !visited[neighbor] {
                visited[neighbor] = true
                queue = append(queue, neighbor)
            }
        }
    }
    
    return false, nil
}

// CountConnectedComponents 计算图中的连通分量数量
func (g *UndirectedGraph) CountConnectedComponents() int {
    visited := make([]bool, g.V)
    count := 0
    
    for v := 0; v < g.V; v++ {
        if !visited[v] {
            // 对未访问的顶点执行DFS
            g.dfsForComponents(v, visited)
            count++
        }
    }
    
    return count
}

// dfsForComponents 用于计算连通分量的DFS辅助方法
func (g *UndirectedGraph) dfsForComponents(vertex int, visited []bool) {
    visited[vertex] = true
    
    for _, neighbor := range g.AdjacencyMap[vertex] {
        if !visited[neighbor] {
            g.dfsForComponents(neighbor, visited)
        }
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: 无向图 的时间和空间复杂度分别是多少？**

无向图 的核心时间复杂度为 O(V+E)，空间复杂度为 O(V + E)。

**Q: 零基础怎么最快掌握 无向图？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 无向图？**

边双向互通（如微信好友、双向公路），邻接表存两条对称边，适合连通块与最小生成树。 遇到 无向图、Undirected Graph、undirected 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 无向图 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

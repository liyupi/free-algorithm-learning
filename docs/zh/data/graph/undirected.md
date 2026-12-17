# 无向图 (Undirected Graph)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

无向图（Undirected Graph），边双向互通（如微信好友、双向公路），邻接表存两条对称边，适合连通块与最小生成树。它的典型操作复杂度为访问 O(deg)、查找 O(V+E)、插入 O(1)、删除 O(deg)，空间复杂度为 O(V + E)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

## 双向奔赴的关系网

鱼皮加了一位新同事的微信，对方点下「通过验证」的那一瞬间，两个人的名字立刻同时躺进了彼此的通讯录里。不存在「鱼皮是同事的好友，同事却不是鱼皮的好友」这种怪事。

家里插上网线把路由器和电脑连起来也是同样道理，数据顺着同一根网线就能来回双向传输。这种天然对称、没有箭头之分的关系网，就是「无向图」。

## 没有箭头和握手定理

无向图的每一条边记作 `(u, v)`，跟 `(v, u)` 是完全等价的同一条边。既然分不出谁指谁，也就不再区分入度和出度，一个顶点一共连着几条边，统称为它的「度」。

这里藏着图论里一条超级好记的小定理，叫「握手定理」。假设房间里大家互相握手，每次握手都是一条连接两个人的无向边，每握一次手，就会让两个人的握手计数各自加 1。所以**无向图里所有顶点的度数加起来，永远刚好等于总边数的 2 倍**，而且度数为奇数的顶点个数一定是偶数！

## 跟着手算连通分量

假设有 5 位同学 `0、1、2、3、4`，大家私下加微信形成了 4 对好友关系，分别是 `(0, 1)`、`(1, 2)`、`(0, 2)` 和 `(3, 4)`。

写进邻接表里，每条边都要两边各记一笔。

1. `0 -> [1, 2]`，度数是 `2`。
2. `1 -> [0, 2]`，度数是 `2`。
3. `2 -> [0, 1]`，度数是 `2`。
4. `3 -> [4]`，度数是 `1`。
5. `4 -> [3]`，度数是 `1`。

算一下所有度数之和，`2 + 2 + 2 + 1 + 1 = 8`，正好是 4 条边的 2 倍！

再仔细看一眼这张社交网，`0、1、2` 三个人抱团成了一个互相认识的小圈子，`3` 和 `4` 是另一个孤立的小圈子，两个圈子之间没有任何连线。在无向图里，每一个这样内部互相能走到、对外孤立的最大抱团，叫做一个「连通分量」。这张图一共包含 `2` 个连通分量。

## 真实应用和常见坑

微信和 QQ 的双向好友网、城市电网与天然气管道铺设、化学分子里原子之间的化学键结构，还有并查集专门处理的「朋友圈合并」和「网络连通性判断」，底层模型全都是无向图。

写无向图代码时，有两个坑新手几乎人人都踩过。

第一个坑是检测环路时忘了挡住「回头路」。因为 `0` 和 `1` 之间是双向边，DFS 刚从 `0` 走到 `1`，遍历 `1` 的邻居列表时立刻又看到了已经访问过的 `0`！如果你不传一个 `parent` 参数把刚走过来的父节点过滤掉，程序就会把每一条普通无向边都误判成「长度为 2 的环」。

第二个坑是统计总边数忘了除以 2。拿邻接表里每个列表的长度直接累加，算出来的其实是全图度数之和 `2 * E`，想要真实的边数千万记得除以 `2`。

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

  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }

  addEdge(vertex1, vertex2, weight = null) {
    this.addVertex(vertex1);
    this.addVertex(vertex2);
    if (weight !== null) {
      this.adjacencyList[vertex1].push({ vertex: vertex2, weight });
      this.adjacencyList[vertex2].push({ vertex: vertex1, weight });
    } else {
      this.adjacencyList[vertex1].push(vertex2);
      this.adjacencyList[vertex2].push(vertex1);
    }
  }

  degree(vertex) {
    return this.adjacencyList[vertex] ? this.adjacencyList[vertex].length : 0;
  }

  dfs(startVertex) {
    const result = [];
    const visited = { [startVertex]: true };
    const stack = [startVertex];
    while (stack.length > 0) {
      const current = stack.pop();
      result.push(current);
      for (const neighbor of this.adjacencyList[current] || []) {
        const next = typeof neighbor === "object" ? neighbor.vertex : neighbor;
        if (!visited[next]) {
          visited[next] = true;
          stack.push(next);
        }
      }
    }
    return result;
  }

  bfs(startVertex) {
    const result = [];
    const visited = { [startVertex]: true };
    const queue = [startVertex];
    for (let head = 0; head < queue.length; head++) {
      const current = queue[head];
      result.push(current);
      for (const neighbor of this.adjacencyList[current] || []) {
        const next = typeof neighbor === "object" ? neighbor.vertex : neighbor;
        if (!visited[next]) {
          visited[next] = true;
          queue.push(next);
        }
      }
    }
    return result;
  }

  findConnectedComponents() {
    const components = [];
    const visited = {};
    for (const vertex of Object.keys(this.adjacencyList)) {
      if (!visited[vertex]) {
        const comp = [];
        const queue = [vertex];
        visited[vertex] = true;
        for (let head = 0; head < queue.length; head++) {
          const curr = queue[head];
          comp.push(curr);
          for (const neighbor of this.adjacencyList[curr] || []) {
            const next = String(typeof neighbor === "object" ? neighbor.vertex : neighbor);
            if (!visited[next]) {
              visited[next] = true;
              queue.push(next);
            }
          }
        }
        components.push(comp);
      }
    }
    return components;
  }
}

const g = new UndirectedGraph();
g.addEdge("A", "B");
g.addEdge("B", "C");
g.addEdge("D", "E");
console.log("BFS from A:", JSON.stringify(g.bfs("A")));
console.log("Connected Components:", JSON.stringify(g.findConnectedComponents()));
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

  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }

  addEdge(vertex1, vertex2, weight = null) {
    this.addVertex(vertex1);
    this.addVertex(vertex2);
    if (weight !== null) {
      this.adjacencyList[vertex1].push({ vertex: vertex2, weight });
      this.adjacencyList[vertex2].push({ vertex: vertex1, weight });
    } else {
      this.adjacencyList[vertex1].push(vertex2);
      this.adjacencyList[vertex2].push(vertex1);
    }
  }

  degree(vertex) {
    return this.adjacencyList[vertex] ? this.adjacencyList[vertex].length : 0;
  }

  dfs(startVertex) {
    const result = [];
    const visited = { [startVertex]: true };
    const stack = [startVertex];
    while (stack.length > 0) {
      const current = stack.pop();
      result.push(current);
      for (const neighbor of this.adjacencyList[current] || []) {
        const next = typeof neighbor === "object" ? neighbor.vertex : neighbor;
        if (!visited[next]) {
          visited[next] = true;
          stack.push(next);
        }
      }
    }
    return result;
  }

  bfs(startVertex) {
    const result = [];
    const visited = { [startVertex]: true };
    const queue = [startVertex];
    for (let head = 0; head < queue.length; head++) {
      const current = queue[head];
      result.push(current);
      for (const neighbor of this.adjacencyList[current] || []) {
        const next = typeof neighbor === "object" ? neighbor.vertex : neighbor;
        if (!visited[next]) {
          visited[next] = true;
          queue.push(next);
        }
      }
    }
    return result;
  }

  findConnectedComponents() {
    const components = [];
    const visited = {};
    for (const vertex of Object.keys(this.adjacencyList)) {
      if (!visited[vertex]) {
        const comp = [];
        const queue = [vertex];
        visited[vertex] = true;
        for (let head = 0; head < queue.length; head++) {
          const curr = queue[head];
          comp.push(curr);
          for (const neighbor of this.adjacencyList[curr] || []) {
            const next = String(typeof neighbor === "object" ? neighbor.vertex : neighbor);
            if (!visited[next]) {
              visited[next] = true;
              queue.push(next);
            }
          }
        }
        components.push(comp);
      }
    }
    return components;
  }
}

const g = new UndirectedGraph();
g.addEdge("A", "B");
g.addEdge("B", "C");
g.addEdge("D", "E");
console.log("BFS from A:", JSON.stringify(g.bfs("A")));
console.log("Connected Components:", JSON.stringify(g.findConnectedComponents()));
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

无向图 的核心时间复杂度为 O(V+E)，空间复杂度为 O(V + E)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 无向图？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 无向图？**

边双向互通（如微信好友、双向公路），邻接表存两条对称边，适合连通块与最小生成树。在图结构相关的刷题或工程研发中，当你遇到与 无向图、Undirected Graph、undirected 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，无向图 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 无向图 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 无向图 在真实后端或前端软件工程中有哪些应用？**

作为图结构中的基础构建模块，无向图 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 无向图 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

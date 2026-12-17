# Directed Graph (有向图)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Directed Graph — Graphs with one-way directed edges modeling follows, hyperlinks, and dependencies via in/out-degree. Typical complexities: Access O(deg), Search O(V+E), Insert O(1), Delete O(deg), Space O(V + E). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Representations | `O(V+E)` | `O(V + E)` | `O(V+E)` |

## One-Way Relationships

When Yupi follows a famous creator online, posts flow into Yupi's feed, yet the creator does not automatically follow back. One-way streets work the same way: driving east is legal, while driving west earns a ticket.

A **Directed Graph (Digraph)** models these asymmetric connections where every edge carries an arrow pointing from one vertex to another.

## Arrows, In-Degree, and Out-Degree

An edge `u -> v` means you can travel from `u` to `v`, with no guarantee of a return path. Because edges have direction, every vertex splits its connections into two counts.

1. **In-degree** is the number of arrows pointing into a vertex (like your follower count).
2. **Out-degree** is the number of arrows leaving a vertex (like how many accounts you follow).

Because every arrow leaves one vertex and enters another, **the sum of all in-degrees always equals the sum of all out-degrees, which equals the total number of edges `E`**.

## Hand-Tracing Web Links

Take four web pages `A, B, C, D` with hyperlinks `A -> B`, `A -> C`, `B -> C`, `C -> D`, and `D -> B`.

- Page `A` has in-degree `0` and out-degree `2`.
- Page `C` has in-degree `2` (from `A` and `B`) and out-degree `1` (to `D`).
- Notice `B -> C -> D -> B` forms a directed cycle. You can travel from `A` to `D`, yet once you leave `A`, no arrow ever leads back to `A`.

## Real-World Uses and Pitfalls

Directed graphs model web hyperlinks (Google's PageRank), follower feeds, function call graphs, and financial money-transfer trails for fraud detection.

The biggest coding trap is cycle detection during DFS. A single `visited` boolean fails on diamond shapes like `A -> B -> C` and `A -> C`, because revisiting `C` on a separate branch is not a cycle. Track three states instead: unvisited, currently on the active recursion stack, and fully explored. A true directed cycle exists only when you hit a node currently on the active stack.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
# 创建有向图（使用邻接表表示）
class DirectedGraph:
    def __init__(self):
        self.adjacency_list = {}
    
    # 添加顶点
    def add_vertex(self, vertex):
        if vertex not in self.adjacency_list:
            self.adjacency_list[vertex] = []
    
    # 添加有向边
    def add_edge(self, source, destination, weight=None):
        # 确保顶点存在
        self.add_vertex(source)
        self.add_vertex(destination)
        
        # 添加有向边
        if weight is not None:
            self.adjacency_list[source].append({'vertex': destination, 'weight': weight})
        else:
            self.adjacency_list[source].append(destination)
    
    # 计算顶点的入度（指向该顶点的边数）
    def in_degree(self, vertex):
        count = 0
        
        for source in self.adjacency_list:
            if self.has_edge(source, vertex):
                count += 1
        
        return count
    
    # 拓扑排序
    def topological_sort(self):
        # 获取所有顶点
        vertices = list(self.adjacency_list.keys())
        in_degrees = {vertex: 0 for vertex in vertices}
        
        # 计算所有顶点的入度
        for source in self.adjacency_list:
            for edge in self.adjacency_list[source]:
                dest = edge['vertex'] if isinstance(edge, dict) else edge
                in_degrees[dest] += 1
        
        # 将所有入度为0的顶点加入队列
        queue = [vertex for vertex in vertices if in_degrees[vertex] == 0]
        result = []
        
        # BFS遍历
        while queue:
            current = queue.pop(0)
            result.append(current)
            
            # 遍历当前顶点的所有邻接点
            for neighbor in self.adjacency_list[current]:
                neighbor_vertex = neighbor['vertex'] if isinstance(neighbor, dict) else neighbor
                in_degrees[neighbor_vertex] -= 1
                
                # 如果入度变为0，加入队列
                if in_degrees[neighbor_vertex] == 0:
                    queue.append(neighbor_vertex)
        
        # 检查是否有环
        if len(result) != len(vertices):
            return None  # 图中有环
        
        return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 有向图的实现 - 使用邻接表表示
 */
function createDirectedGraph() {
  // 使用邻接表存储图结构
  const adjacencyList = {};
  
  return {
    // 添加顶点到图中
    addVertex(vertex) {
      if (!adjacencyList[vertex]) {
        adjacencyList[vertex] = [];
      }
      return this;
    },
    
    // 添加有向边
    addEdge(source, destination, weight = null) {
      // 确保顶点存在
      this.addVertex(source);
      this.addVertex(destination);
      
      // 添加有向边
      const edge = weight !== null 
        ? { vertex: destination, weight } 
        : destination;
        
      adjacencyList[source].push(edge);
      return this;
    },
    
    // 计算顶点的入度（指向该顶点的边数）
    inDegree(vertex) {
      let count = 0;
      
      for (const source in adjacencyList) {
        const edges = adjacencyList[source];
        for (const edge of edges) {
          const dest = typeof edge === 'object' ? edge.vertex : edge;
          if (dest === vertex) count++;
        }
      }
      
      return count;
    },
    
    // 计算顶点的出度（从该顶点出发的边数）
    outDegree(vertex) {
      return adjacencyList[vertex] ? adjacencyList[vertex].length : 0;
    },
    
    // 拓扑排序（针对DAG）
    topologicalSort() {
      const vertices = Object.keys(adjacencyList).map(v => parseInt(v));
      const inDegrees = {};
      const queue = [];
      const result = [];
      
      // 初始化所有顶点的入度
      for (const vertex of vertices) {
        inDegrees[vertex] = 0;
      }
      
      // 计算每个顶点的入度
      for (const source in adjacencyList) {
        for (const edge of adjacencyList[source]) {
          const dest = typeof edge === 'object' ? edge.vertex : edge;
          inDegrees[dest]++;
        }
      }
      
      // 将所有入度为0的顶点加入队列
      for (const vertex of vertices) {
        if (inDegrees[vertex] === 0) {
          queue.push(vertex);
        }
      }
      
      // 执行拓扑排序
      while (queue.length > 0) {
        const current = queue.shift();
        result.push(current);
        
        // 更新所有邻接点的入度
        for (const edge of adjacencyList[current] || []) {
          const neighbor = typeof edge === 'object' ? edge.vertex : edge;
          inDegrees[neighbor]--;
          
          // 如果入度变为0，加入队列
          if (inDegrees[neighbor] === 0) {
            queue.push(neighbor);
          }
        }
      }
      
      // 检查是否有环
      return result.length === vertices.length ? result : null;
    }
  };
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Directed Graph
/**
 * 有向图的实现 - 使用邻接表表示
 */
function createDirectedGraph() {
  // 使用邻接表存储图结构
  const adjacencyList = {};
  
  return {
    // 添加顶点到图中
    addVertex(vertex) {
      if (!adjacencyList[vertex]) {
        adjacencyList[vertex] = [];
      }
      return this;
    },
    
    // 添加有向边
    addEdge(source, destination, weight = null) {
      // 确保顶点存在
      this.addVertex(source);
      this.addVertex(destination);
      
      // 添加有向边
      const edge = weight !== null 
        ? { vertex: destination, weight } 
        : destination;
        
      adjacencyList[source].push(edge);
      return this;
    },
    
    // 计算顶点的入度（指向该顶点的边数）
    inDegree(vertex) {
      let count = 0;
      
      for (const source in adjacencyList) {
        const edges = adjacencyList[source];
        for (const edge of edges) {
          const dest = typeof edge === 'object' ? edge.vertex : edge;
          if (dest === vertex) count++;
        }
      }
      
      return count;
    },
    
    // 计算顶点的出度（从该顶点出发的边数）
    outDegree(vertex) {
      return adjacencyList[vertex] ? adjacencyList[vertex].length : 0;
    },
    
    // 拓扑排序（针对DAG）
    topologicalSort() {
      const vertices = Object.keys(adjacencyList).map(v => parseInt(v));
      const inDegrees = {};
      const queue = [];
      const result = [];
      
      // 初始化所有顶点的入度
      for (const vertex of vertices) {
        inDegrees[vertex] = 0;
      }
      
      // 计算每个顶点的入度
      for (const source in adjacencyList) {
        for (const edge of adjacencyList[source]) {
          const dest = typeof edge === 'object' ? edge.vertex : edge;
          inDegrees[dest]++;
        }
      }
      
      // 将所有入度为0的顶点加入队列
      for (const vertex of vertices) {
        if (inDegrees[vertex] === 0) {
          queue.push(vertex);
        }
      }
      
      // 执行拓扑排序
      while (queue.length > 0) {
        const current = queue.shift();
        result.push(current);
        
        // 更新所有邻接点的入度
        for (const edge of adjacencyList[current] || []) {
          const neighbor = typeof edge === 'object' ? edge.vertex : edge;
          inDegrees[neighbor]--;
          
          // 如果入度变为0，加入队列
          if (inDegrees[neighbor] === 0) {
            queue.push(neighbor);
          }
        }
      }
      
      // 检查是否有环
      return result.length === vertices.length ? result : null;
    }
  };
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Directed Graph?**

Directed Graph operates in O(V+E) time and O(V + E) space.

**Q: What is the fastest way for beginners to master Directed Graph?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Directed Graph over alternatives?**

Graphs with one-way directed edges modeling follows, hyperlinks, and dependencies via in/out-degree. Inside Graph Representations workflows, reach for Directed Graph whenever you see 有向图, Directed Graph, directed requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Directed Graph?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Directed Graph actually used in real-world software engineering?**

As a core building block of Graph Representations, Directed Graph powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Directed Graph?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Representations, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# 有向图 (Directed Graph)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

有向图（Directed Graph）是边带明确方向（如关注关系、网页超链、调用依赖），引入入度与出度概念。典型操作复杂度：访问 O(deg)、查找 O(V+E)、插入 O(1)、删除 O(deg)，空间复杂度 O(V + E)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

## 一句话建立直觉

**有向图**属于「图结构」核心板块。用最通俗的话来说：边带明确方向（如关注关系、网页超链、调用依赖），引入入度与出度概念。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **有向图** 拆成 3 个清晰步骤，任何变型题都能照着套：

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

在真实工程或算法面试里，当你看到「有向图、Directed Graph、directed、入度出度」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **有向图** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 有向图 的时间和空间复杂度分别是多少？**

有向图 的核心时间复杂度为 O(V+E)，空间复杂度为 O(V + E)。

**Q: 零基础怎么最快掌握 有向图？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 有向图？**

边带明确方向（如关注关系、网页超链、调用依赖），引入入度与出度概念。 遇到 有向图、Directed Graph、directed 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 有向图 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

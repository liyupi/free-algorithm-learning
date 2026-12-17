# 有向图 (Directed Graph)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

有向图（Directed Graph）是边带明确方向（如关注关系、网页超链、调用依赖），引入入度与出度概念。典型操作复杂度：访问 O(deg)、查找 O(V+E)、插入 O(1)、删除 O(deg)，空间复杂度 O(V + E)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

## 一句话建立直觉

**有向图** 属于「图结构」核心板块。用最通俗的大白话来理解，边带明确方向（如关注关系、网页超链、调用依赖），引入入度与出度概念。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **有向图**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(deg)` | 按位置或键读取元素 |
| 查找（Search） | `O(V+E)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(deg)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(V + E)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「有向图、Directed Graph、directed、入度出度」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **有向图** 来打破性能瓶颈。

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

有向图 的核心时间复杂度为 O(V+E)，空间复杂度为 O(V + E)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 有向图？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 有向图？**

边带明确方向（如关注关系、网页超链、调用依赖），引入入度与出度概念。在图结构相关的刷题或工程研发中，当你遇到与 有向图、Directed Graph、directed 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，有向图 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 有向图 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 有向图 在真实后端或前端软件工程中有哪些应用？**

作为图结构中的基础构建模块，有向图 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 有向图 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

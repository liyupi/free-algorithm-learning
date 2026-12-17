# 有向图 (Directed Graph)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

有向图（Directed Graph），边带明确方向（如关注关系、网页超链、调用依赖），引入入度与出度概念。它的典型操作复杂度为访问 O(deg)、查找 O(V+E)、插入 O(1)、删除 O(deg)，空间复杂度为 O(V + E)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图结构 | `O(V+E)` | `O(V + E)` | `O(V+E)` |

## 单行道上的关系网

鱼皮刷短视频时顺手点了个大博主的关注，他能刷到博主的动态，可博主压根儿没回关他。开车进老城区也经常碰见单行道，路牌明明白白写着只能从西往东开，你要是倒着开过去，监控立刻给你寄罚单。

生活里很多关系天生讲究方向，`A` 指向 `B`，完全不代表 `B` 也指向 `A`。把这种带方向的关系抽象到数据结构里，就是「有向图」。

## 箭头、入度和出度

有向图由一组顶点和一组带箭头的有向边组成。如果有一条从 `u` 指向 `v` 的边，记作 `u -> v`，我们说 `u` 可以直接到达 `v`，但反过来能不能走得看有没有另外一条 `v -> u` 的边。

因为边有了方向，每个顶点自然分出了两个非常好用的统计指标。

1. 箭头**指向它**的边有多少条，叫做这个顶点的「入度」。放到微博里，入度就是你的粉丝数。
2. 从它**往外指**的边有多少条，叫做这个顶点的「出度」。放到微博里，出度就是你关注了多少人。

顺手记一个藏着的小规律。因为整张图里每一条箭头都必然一头离开某个点、另一头扎进某个点，所以**全图所有顶点的入度之和，一定严格等于出度之和，也等于总边数 `E`**。

## 跟着手算几个指标

假设有 4 个网页 `A、B、C、D`，页面里的超链接跳转关系是 `A -> B`、`A -> C`、`B -> C`、`C -> D`、`D -> B`。

咱们挨个给它们体检一下。

1. 网页 `A` 没有别的页面连向它，入度是 `0`；它连出去两条链，出度是 `2`。
2. 网页 `C` 同时被 `A` 和 `B` 指向，入度是 `2`；它只指向 `D`，出度是 `1`。
3. 盯着 `B -> C -> D -> B` 这三条边看，它们首尾相连兜成了一个圈！记住，有向图本身完全允许存在环路，而且你从 `A` 出发一路顺着箭头能走到 `D`，可一旦落进 `B、C、D` 这个圈里，就再也找不到箭头走回 `A` 了。

## 工程用途和避坑

互联网的底层几乎全是巨大的有向图。网页之间的超链接网络（谷歌早年发家的 PageRank 网页权重算法，核心就是看高权重网页的入度投票）、微博的关注关系、代码里的函数调用链、银行风控系统追踪黑产资金转账流向，全都是标准有向图。

写代码处理有向图时，有两个非常经典的坑。

第一是存图时手滑写成双向。建邻接表时记住只加单向的 `graph[u].push(v)`，千万别顺手补一条反向边把单行道改造成双向大道。

第二是在有向图里用 DFS 检测有没有环时，**光靠一个「是否访问过」的布尔数组会误判**！看看前面那个小三角 `A -> B`、`A -> C`、`B -> C`，从 `A` 走 `A -> B -> C` 访问完 `C` 后回溯，再从 `A` 走 `A -> C` 再次撞见 `C`，其实这只是两条路汇聚到了同一点，压根儿没成环！正确的检测法需要三色标记，把节点分成「未访问」「正在当前递归路径上」和「已彻底搜索完毕」三种状态，只有撞上「正在当前路径上」的节点才算真正成环。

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

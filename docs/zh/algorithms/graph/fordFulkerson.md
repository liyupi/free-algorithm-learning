# Ford-Fulkerson 最大流 (Ford-Fulkerson Max Flow)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Ford-Fulkerson 最大流（Ford-Fulkerson Max Flow）是在残量网络上不断寻找增广路径并推送流量（配合反向退流边），理解网络流的第一课。时间复杂度为 O(E · |f*|)，空间复杂度为 O(V + E)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E · |f*|)` | `O(V + E)` | `O(E · |f*|)` |

## 一句话建立直觉

**Ford-Fulkerson 最大流** 属于「图论算法」核心板块。用最通俗的大白话来理解，在残量网络上不断寻找增广路径并推送流量（配合反向退流边），理解网络流的第一课。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **Ford-Fulkerson 最大流**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(E · |f*|)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V + E)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「Ford-Fulkerson 最大流、Ford-Fulkerson Max Flow、fordFulkerson、最大流」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **Ford-Fulkerson 最大流** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class FordFulkerson:
    def __init__(self, vertices):
        self.V = vertices
        self.graph = [[0] * vertices for _ in range(vertices)]

    def add_edge(self, u, v, capacity):
        self.graph[u][v] = capacity

    def bfs(self, source, sink, parent, residual):
        visited = [False] * self.V
        queue = []
        
        queue.append(source)
        visited[source] = True
        parent[source] = -1
        
        while queue:
            u = queue.pop(0)
            
            for v in range(self.V):
                if not visited[v] and residual[u][v] > 0:
                    queue.append(v)
                    parent[v] = u
                    visited[v] = True
        
        return visited[sink]

    def max_flow(self, source, sink):
        residual = [row[:] for row in self.graph]
        parent = [-1] * self.V
        max_flow = 0

        while self.bfs(source, sink, parent, residual):
            path_flow = float("Inf")
            v = sink
            while v != source:
                u = parent[v]
                path_flow = min(path_flow, residual[u][v])
                v = u
            
            v = sink
            while v != source:
                u = parent[v]
                residual[u][v] -= path_flow
                residual[v][u] += path_flow
                v = u
            
            max_flow += path_flow

        return max_flow
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * Ford-Fulkerson算法实现
 * @param {Object} graph - 带权有向图表示的网络
 * @param {number} source - 源点
 * @param {number} sink - 汇点
 * @returns {number} 最大流值
 */
function fordFulkerson(graph, source, sink) {
  // 创建剩余网络，初始时与原图相同
  const residualGraph = JSON.parse(JSON.stringify(graph));
  
  // 用于存储路径
  const parent = {};
  
  // 最大流
  let maxFlow = 0;
  
  // 当仍然存在从源点到汇点的路径时
  // 使用BFS查找增广路径
  while (bfs(residualGraph, source, sink, parent)) {
    // 找到路径上的最小剩余容量
    let pathFlow = Infinity;
    for (let v = sink; v !== source; v = parent[v]) {
      const u = parent[v];
      pathFlow = Math.min(pathFlow, residualGraph[u][v]);
    }
    
    // 更新路径上的所有边的剩余容量
    for (let v = sink; v !== source; v = parent[v]) {
      const u = parent[v];
      residualGraph[u][v] -= pathFlow;
      
      // 更新反向边的容量
      if (!residualGraph[v][u]) {
        residualGraph[v][u] = 0;
      }
      residualGraph[v][u] += pathFlow;
    }
    
    // 增加最大流
    maxFlow += pathFlow;
  }
  
  return maxFlow;
}

/**
 * 使用BFS查找增广路径
 * @param {Object} graph - 残余网络
 * @param {number} source - 源点
 * @param {number} sink - 汇点
 * @param {Object} parent - 存储路径的对象
 * @returns {boolean} 是否存在增广路径
 */
function bfs(graph, source, sink, parent) {
  // 创建已访问数组
  const visited = {};
  for (const node in graph) {
    visited[node] = false;
  }
  
  // 创建队列
  const queue = [];
  
  // 将源点加入队列
  queue.push(source);
  visited[source] = true;
  parent[source] = -1;
  
  // 广度优先搜索
  while (queue.length > 0) {
    const u = queue.shift();
    
    // 遍历所有邻接点
    for (const v in graph[u]) {
      // 如果未访问且有剩余容量
      if (!visited[v] && graph[u][v] > 0) {
        queue.push(v);
        parent[v] = u;
        visited[v] = true;
      }
    }
  }
  
  // 如果能够到达汇点，则返回true
  return visited[sink];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Ford-Fulkerson Max Flow
/**
 * Ford-Fulkerson算法实现
 * @param {Object} graph - 带权有向图表示的网络
 * @param {number} source - 源点
 * @param {number} sink - 汇点
 * @returns {number} 最大流值
 */
function fordFulkerson(graph, source, sink) {
  // 创建剩余网络，初始时与原图相同
  const residualGraph = JSON.parse(JSON.stringify(graph));
  
  // 用于存储路径
  const parent = {};
  
  // 最大流
  let maxFlow = 0;
  
  // 当仍然存在从源点到汇点的路径时
  // 使用BFS查找增广路径
  while (bfs(residualGraph, source, sink, parent)) {
    // 找到路径上的最小剩余容量
    let pathFlow = Infinity;
    for (let v = sink; v !== source; v = parent[v]) {
      const u = parent[v];
      pathFlow = Math.min(pathFlow, residualGraph[u][v]);
    }
    
    // 更新路径上的所有边的剩余容量
    for (let v = sink; v !== source; v = parent[v]) {
      const u = parent[v];
      residualGraph[u][v] -= pathFlow;
      
      // 更新反向边的容量
      if (!residualGraph[v][u]) {
        residualGraph[v][u] = 0;
      }
      residualGraph[v][u] += pathFlow;
    }
    
    // 增加最大流
    maxFlow += pathFlow;
  }
  
  return maxFlow;
}

/**
 * 使用BFS查找增广路径
 * @param {Object} graph - 残余网络
 * @param {number} source - 源点
 * @param {number} sink - 汇点
 * @param {Object} parent - 存储路径的对象
 * @returns {boolean} 是否存在增广路径
 */
function bfs(graph, source, sink, parent) {
  // 创建已访问数组
  const visited = {};
  for (const node in graph) {
    visited[node] = false;
  }
  
  // 创建队列
  const queue = [];
  
  // 将源点加入队列
  queue.push(source);
  visited[source] = true;
  parent[source] = -1;
  
  // 广度优先搜索
  while (queue.length > 0) {
    const u = queue.shift();
    
    // 遍历所有邻接点
    for (const v in graph[u]) {
      // 如果未访问且有剩余容量
      if (!visited[v] && graph[u][v] > 0) {
        queue.push(v);
        parent[v] = u;
        visited[v] = true;
      }
    }
  }
  
  // 如果能够到达汇点，则返回true
  return visited[sink];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class FordFulkerson {
    private static final int INF = Integer.MAX_VALUE;
    private int V;
    private int[][] graph;
    
    public FordFulkerson(int vertices) {
        this.V = vertices;
        this.graph = new int[V][V];
    }
    
    public void addEdge(int u, int v, int capacity) {
        graph[u][v] = capacity;
    }
    
    private boolean bfs(int source, int sink, int[] parent, int[][] residual) {
        boolean[] visited = new boolean[V];
        Arrays.fill(visited, false);
        Arrays.fill(parent, -1);
        
        Queue<Integer> queue = new LinkedList<>();
        queue.add(source);
        visited[source] = true;
        parent[source] = -1;
        
        while (!queue.isEmpty()) {
            int u = queue.poll();
            
            for (int v = 0; v < V; v++) {
                if (!visited[v] && residual[u][v] > 0) {
                    queue.add(v);
                    parent[v] = u;
                    visited[v] = true;
                }
            }
        }
        
        return visited[sink];
    }
    
    public int maxFlow(int source, int sink) {
        int[][] residual = new int[V][V];
        for (int i = 0; i < V; i++) {
            System.arraycopy(graph[i], 0, residual[i], 0, V);
        }
        
        int[] parent = new int[V];
        int maxFlow = 0;
        
        while (bfs(source, sink, parent, residual)) {
            int pathFlow = INF;
            for (int v = sink; v != source; v = parent[v]) {
                int u = parent[v];
                pathFlow = Math.min(pathFlow, residual[u][v]);
            }
            
            for (int v = sink; v != source; v = parent[v]) {
                int u = parent[v];
                residual[u][v] -= pathFlow;
                residual[v][u] += pathFlow;
            }
            
            maxFlow += pathFlow;
        }
        
        return maxFlow;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <limits>
#include <algorithm>

class FordFulkerson {
private:
    int V;
    std::vector<std::vector<int>> graph;
    
    bool bfs(int source, int sink, std::vector<int>& parent, std::vector<std::vector<int>>& residual) {
        std::vector<bool> visited(V, false);
        std::queue<int> queue;
        
        queue.push(source);
        visited[source] = true;
        parent[source] = -1;
        
        while (!queue.empty()) {
            int u = queue.front();
            queue.pop();
            
            for (int v = 0; v < V; v++) {
                if (!visited[v] && residual[u][v] > 0) {
                    queue.push(v);
                    parent[v] = u;
                    visited[v] = true;
                }
            }
        }
        
        return visited[sink];
    }
    
public:
    FordFulkerson(int vertices) : V(vertices) {
        graph.resize(V, std::vector<int>(V, 0));
    }
    
    void addEdge(int u, int v, int capacity) {
        graph[u][v] = capacity;
    }
    
    int maxFlow(int source, int sink) {
        std::vector<std::vector<int>> residual = graph;
        std::vector<int> parent(V, -1);
        int max_flow = 0;
        
        while (bfs(source, sink, parent, residual)) {
            int path_flow = std::numeric_limits<int>::max();
            for (int v = sink; v != source; v = parent[v]) {
                int u = parent[v];
                path_flow = std::min(path_flow, residual[u][v]);
            }
            
            for (int v = sink; v != source; v = parent[v]) {
                int u = parent[v];
                residual[u][v] -= path_flow;
                residual[v][u] += path_flow;
            }
            
            max_flow += path_flow;
        }
        
        return max_flow;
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
    "math"
)

type FordFulkerson struct {
    V     int
    graph [][]int
}

func NewFordFulkerson(vertices int) *FordFulkerson {
    graph := make([][]int, vertices)
    for i := range graph {
        graph[i] = make([]int, vertices)
    }
    return &FordFulkerson{
        V:     vertices,
        graph: graph,
    }
}

func (ff *FordFulkerson) AddEdge(u, v, capacity int) {
    ff.graph[u][v] = capacity
}

func (ff *FordFulkerson) bfs(source, sink int, parent []int, residual [][]int) bool {
    visited := make([]bool, ff.V)
    queue := []int{source}
    
    visited[source] = true
    parent[source] = -1
    
    for len(queue) > 0 {
        u := queue[0]
        queue = queue[1:]
        
        for v := 0; v < ff.V; v++ {
            if !visited[v] && residual[u][v] > 0 {
                queue = append(queue, v)
                parent[v] = u
                visited[v] = true
            }
        }
    }
    
    return visited[sink]
}

func (ff *FordFulkerson) MaxFlow(source, sink int) int {
    residual := make([][]int, ff.V)
    for i := range residual {
        residual[i] = make([]int, ff.V)
        copy(residual[i], ff.graph[i])
    }
    
    parent := make([]int, ff.V)
    maxFlow := 0
    
    for ff.bfs(source, sink, parent, residual) {
        pathFlow := math.MaxInt32
        for v := sink; v != source; v = parent[v] {
            u := parent[v]
            if residual[u][v] < pathFlow {
                pathFlow = residual[u][v]
            }
        }
        
        for v := sink; v != source; v = parent[v] {
            u := parent[v]
            residual[u][v] -= pathFlow
            residual[v][u] += pathFlow
        }
        
        maxFlow += pathFlow
    }
    
    return maxFlow
}

func main() {
    // 创建图并添加边
    g := NewFordFulkerson(6)
    g.AddEdge(0, 1, 16)
    g.AddEdge(0, 2, 13)
    g.AddEdge(1, 2, 10)
    g.AddEdge(1, 3, 12)
    g.AddEdge(2, 1, 4)
    g.AddEdge(2, 4, 14)
    g.AddEdge(3, 2, 9)
    g.AddEdge(3, 5, 20)
    g.AddEdge(4, 3, 7)
    g.AddEdge(4, 5, 4)
    
    // 计算最大流量
    fmt.Printf("最大流量: %d\n", g.MaxFlow(0, 5))
}
```

</details>

## 常见问题 (FAQ)

**Q: Ford-Fulkerson 最大流 的时间和空间复杂度分别是多少？**

Ford-Fulkerson 最大流 的核心时间复杂度为 O(E · |f*|)，空间复杂度为 O(V + E)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Ford-Fulkerson 最大流？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Ford-Fulkerson 最大流？**

在残量网络上不断寻找增广路径并推送流量（配合反向退流边），理解网络流的第一课。在图论算法相关的刷题或工程研发中，当你遇到与 Ford-Fulkerson 最大流、Ford-Fulkerson Max Flow、fordFulkerson 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Ford-Fulkerson 最大流 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Ford-Fulkerson 最大流 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Ford-Fulkerson 最大流 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，Ford-Fulkerson 最大流 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Ford-Fulkerson 最大流 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

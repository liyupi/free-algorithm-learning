# Ford-Fulkerson 最大流 (Ford-Fulkerson Max Flow)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Ford-Fulkerson 最大流（Ford-Fulkerson Max Flow），在残量网络上不断寻找增广路径并推送流量（配合反向退流边），理解网络流的第一课。它的典型时间复杂度为 O(E · |f*|)，空间复杂度为 O(V + E)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E · |f*|)` | `O(V + E)` | `O(E · |f*|)` |

## 先看个引水难题

夏天果园缺水，鱼皮打算把山顶水库里的水通过几根粗细不同的水管引到山下果园。水库是起点（叫「源点 `S`」），果园是终点（叫「汇点 `T`」），中间还建了几个分水站。

每根水管都有自己能承受的最大水量，超过这个上限管子就会爆掉，这个上限叫做「容量」。鱼皮想知道，把阀门全都拧开后，一秒钟最多能往果园送去多少水。

这个问题就是图论里非常经典的「最大流」。

## 为什么乱灌水会算错

零基础同学第一反应往往很直接，每次随便找一条还能通水的路，把这条路灌满，直到找不到能通水的路为止。

听起来挺顺，但其实藏着一个大坑。假如你第一步手快，挑了一条斜穿中间的捷径把水灌满，结果把两条主干道的咽喉都给堵死了，最后总水量反而比正确方案少了一大截。

问题在于，你在第一步压根没法预知后面哪些路更划算。那怎么才能既大胆先灌水，又不用怕第一步选错呢？

## 给水流一张反悔票

Ford-Fulkerson 方法最核心的创意，就是引入「反向边」和「残量网络」，相当于给之前送出去的水留了一张反悔票。

假设你刚沿着 `A -> B` 这根水管送了 1 吨水过去。你在图纸上要做两件事，第一件事是把正向管 `A -> B` 剩下的可用容量减去 1；第二件事是凭空画一条反向退水管 `B -> A`，给它的容量加上 1。

这张同时画着「正向剩余容量」和「反向可退容量」的新图纸，就叫做「残量网络」。

接下来只要在残量网络里，还能从起点 `S` 顺着容量大于 0 的管子走到终点 `T`（这条路叫「增广路径」），你就继续顺着这条路推水。如果新路线踩到了反向边 `B -> A`，别觉得奇怪，现实里水并没有倒流，它的真正意思是把之前走错的 `A -> B` 那 1 吨水退回去，重新分流给更合适的出口。

**反向边让算法拥有了随时反悔的能力，一直推到再也找不到任何增广路径，总水量就一定是真正的最大值。**

## 拿小图走一遍

来看一个 4 个点的经典小管网，一共有 5 根水管，每根水管的容量都是 `1`。路线分别是 `S -> A`、`S -> B`、`A -> B`、`A -> T`、`B -> T`。

一眼就能看出来，走 `S -> A -> T` 和 `S -> B -> T` 两条直路，最大流应该是 `2`。现在故意让算法第 1 步走歪，看看反向边怎么救场。

1. 第 1 轮很倒霉地选了弯路 `S -> A -> B -> T`，整条路的最小容量是 `1`，于是推送 `1` 吨水，当前总流量变成 `1`。
2. 更新残量网络，`S -> A`、`A -> B`、`B -> T` 的剩余容量全部归零，同时新增反向边 `A -> S`、`B -> A`、`T -> B`，容量都变成 `1`。
3. 如果没有反向边，现在从 `S` 出发就彻底走不到 `T` 了。但有了反向边，第 2 轮发现一条新路 `S -> B -> A -> T`！中间正好走了反向边 `B -> A`。
4. 沿着这条新路再推送 `1` 吨水，总流量变成 `2`。此时 `A -> B` 和 `B -> A` 的水流一正一反刚好互相抵消，相当于系统自动把水流改道成了 `S -> A -> T` 和 `S -> B -> T`。
5. 第 3 轮再从 `S` 查找，已经没有任何通往 `T` 的可行路径了，算法结束，准确输出最大流 `2`。

## 常见应用场景

最大流不只是用来算水管的。面试和工程里常见的「二分图最大匹配」，比如把一堆外卖订单分配给顺路的骑手、把实习生分配到有空缺的项目组，全都可以建出一个超级源点和超级汇点，瞬间转化成最大流来解。

同样地，通信网络的最高带宽评估、物流仓网的吞吐瓶颈分析，底层用的也是同一套网络流模型。

## 写代码容易踩的坑

最常见的失误是忘记给每条正向边配对一条初始容量为 `0` 的反向边，或者在更新容量时只减了正向边、忘了加反向边，那反悔机制就彻底失效了。

另一个坑是每次寻找新的增广路径前，忘记清空 `visited` 访问标记数组，导致第 2 轮很多点根本进不去。

还要留意一个性能隐患，Ford-Fulkerson 没有规定必须怎么选路径，如果直接用深度优先搜索（DFS），遇到容量极大的图时可能反复挑到小水管，复杂度 `O(E · |f*|)` 会跟着最大流量数值暴涨。想彻底避开这个坑，就要接着看下一篇的 Edmonds-Karp 算法。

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

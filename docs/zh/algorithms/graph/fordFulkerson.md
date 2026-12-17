# Ford-Fulkerson 最大流 (Ford-Fulkerson Max Flow)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Ford-Fulkerson 最大流（Ford-Fulkerson Max Flow）是在残量网络上不断寻找增广路径并推送流量（配合反向退流边），理解网络流的第一课。时间复杂度为 O(E · |f*|)，空间复杂度为 O(V + E)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E · |f*|)` | `O(V + E)` | `O(E · |f*|)` |

## 一句话建立直觉

**Ford-Fulkerson 最大流**属于「图论算法」核心板块。用最通俗的话来说：在残量网络上不断寻找增广路径并推送流量（配合反向退流边），理解网络流的第一课。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **Ford-Fulkerson 最大流** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(E · |f*|)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V + E)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「Ford-Fulkerson 最大流、Ford-Fulkerson Max Flow、fordFulkerson、最大流」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **Ford-Fulkerson 最大流** 能否把瓶颈降维打击。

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

Ford-Fulkerson 最大流 的核心时间复杂度为 O(E · |f*|)，空间复杂度为 O(V + E)。

**Q: 零基础怎么最快掌握 Ford-Fulkerson 最大流？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 Ford-Fulkerson 最大流？**

在残量网络上不断寻找增广路径并推送流量（配合反向退流边），理解网络流的第一课。 遇到 Ford-Fulkerson 最大流、Ford-Fulkerson Max Flow、fordFulkerson 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: Ford-Fulkerson 最大流 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

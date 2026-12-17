# Ford-Fulkerson Max Flow (Ford-Fulkerson 最大流)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/fordFulkerson?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Ford-Fulkerson Max Flow — Repeatedly augment flow along residual paths with reverse edges until no path remains from source to sink. It runs in O(E · |f*|) time and O(V + E) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(E · |f*|)` | `O(V + E)` | `O(E · |f*|)` |

## Start with a Water Pipe Puzzle

Imagine routing water from a reservoir (**source `S`**) to an orchard (**sink `T`**) through pipes with fixed maximum **capacities**. Your goal is to maximize total flow reaching `T` per second.

## Why Naive Greedy Pushing Fails

Repeatedly picking any open path and saturating it can fail badly: one unlucky zigzag choice can block two clean lanes and leave you far short of the true maximum.

## Giving Water an Undo Button

**Ford-Fulkerson** fixes this using **reverse edges** in a **residual graph**. Whenever you push `f` units along `A -> B`, subtract `f` from forward capacity `A -> B` and add `f` to a virtual reverse edge `B -> A`.

As long as any **augmenting path** with positive residual capacity links `S` to `T`, push flow equal to its tightest bottleneck. Crossing a reverse edge `B -> A` does not pump water backward; it cancels earlier flow on `A -> B` so that supply can reroute along a better branch. When no augmenting path remains, total flow is maximal.

## Hand Trace on Four Nodes

Take five unit-capacity pipes: `S -> A`, `S -> B`, `A -> B`, `A -> T`, and `B -> T` (true max flow is `2`).

1. Pass 1 unluckily takes `S -> A -> B -> T`, pushing `1` unit. Those forward edges hit `0`, while reverse edge `B -> A` gains capacity `1`.
2. Pass 2 finds `S -> B -> A -> T` via reverse edge `B -> A` and pushes `1` more unit (total = `2`). Opposing flows on `A -> B` cancel out, cleanly splitting flow across `S -> A -> T` and `S -> B -> T`.
3. Pass 3 finds no path to `T` and stops with `2`.

## When to Reach for It

Max flow solves bipartite matching (pairing riders with orders or candidates with roles) by wiring a super-source and super-sink, plus bandwidth and logistics bottleneck analysis.

## Common Coding Pitfalls

Pair every forward edge with a capacity-`0` reverse edge and update both on every push. Clear your `visited` set before each search pass. Because plain DFS runs in `O(E * |f*|)` time, huge capacities can stall it, motivating Edmonds-Karp.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Ford-Fulkerson Max Flow?**

Ford-Fulkerson Max Flow operates in O(E · |f*|) time and O(V + E) space.

**Q: What is the fastest way for beginners to master Ford-Fulkerson Max Flow?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Ford-Fulkerson Max Flow over alternatives?**

Repeatedly augment flow along residual paths with reverse edges until no path remains from source to sink. Inside Graph Algorithms workflows, reach for Ford-Fulkerson Max Flow whenever you see Ford-Fulkerson 最大流, Ford-Fulkerson Max Flow, fordFulkerson requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Ford-Fulkerson Max Flow?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Ford-Fulkerson Max Flow actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Ford-Fulkerson Max Flow powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Ford-Fulkerson Max Flow?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

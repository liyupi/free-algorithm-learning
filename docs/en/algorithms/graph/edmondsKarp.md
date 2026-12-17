# Edmonds-Karp Max Flow (Edmonds-Karp 最大流)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Edmonds-Karp Max Flow — Uses BFS to always choose the shortest augmenting path, guaranteeing polynomial O(VE²) max-flow. It runs in O(VE²) time and O(V + E) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(VE²)` | `O(V + E)` | `O(VE²)` |

## A Classic Timeout Trap

Suppose you implement Ford-Fulkerson with plain Depth-First Search (DFS) and run it on a four-node network where `S -> A`, `S -> B`, `A -> T`, and `B -> T` each hold capacity `1,000,000`, while a single tiny pipe `A -> B` in the middle has capacity `1`.

Because DFS dives blindly down the first edge it sees, pass 1 can pick the detour `S -> A -> B -> T` and push only `1` unit. Pass 2 can cross the reverse edge `B -> A` along `S -> B -> A -> T` and push `1` more unit. Ping-ponging across that tiny middle pipe takes **two million iterations** just to move water down two straight lanes.

## One Simple Upgrade Fixes Everything

**Edmonds-Karp** keeps the exact same residual-graph mechanics as Ford-Fulkerson, with one decisive rule: **always find the augmenting path using Breadth-First Search (BFS)** so you pick a path with the **fewest edges**.

Because BFS expands layer by layer from `S`, the first path reaching `T` is guaranteed to be shortest in hop count. That single change breaks the algorithm's dependence on edge capacities completely.

## Tracing the Same Trap Graph

Run Edmonds-Karp on that exact `1,000,000` capacity graph:

1. BFS Pass 1 visits `A` and `B` at distance 1, then immediately reaches `T` at distance 2 via `S -> A -> T`. It pushes `1,000,000` units in one shot and ignores the tiny middle pipe.
2. BFS Pass 2 finds the other 2-hop route `S -> B -> T` and pushes another `1,000,000` units.
3. BFS Pass 3 sees no residual path to `T` and stops with total flow `2,000,000`. Two passes instead of two million!

Formally, shortest-path augmentation ensures each edge becomes a bottleneck at most `V / 2` times, capping total augmentations at `O(VE)`. Since each BFS takes `O(E)`, Edmonds-Karp guarantees strongly polynomial `O(VE²)` runtime regardless of capacity size.

## When to Reach for It

Edmonds-Karp is the cleanest, safest max-flow implementation to write from memory in coding interviews and medium-sized network problems (up to a few hundred vertices). For massive graphs with thousands of nodes, Dinic's algorithm builds on this exact BFS layering idea to push multiple paths per phase.

## Common Coding Pitfalls

Store a `parent` pointer (or incoming edge index) during BFS to walk backward from `T` to `S` twice: once to find the bottleneck, once to update both forward and reverse edges. Mark nodes visited upon enqueueing to avoid queue duplicates, and use an adjacency list with paired edge indices (`i` and `i ^ 1`) when parallel edges can occur.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

class Edge:
    # 边的定义
    def __init__(self, to, capacity, rev):
        self.to = to           # 边的终点
        self.capacity = capacity  # 边的容量
        self.flow = 0           # 当前流量
        self.rev = rev          # 反向边在邻接表中的索引

class EdmondsKarp:
    def __init__(self, V):
        self.V = V  # 顶点数量
        self.adj = [[] for _ in range(V)]
    
    # 添加边（包含正向和反向边）
    def add_edge(self, from_node, to, capacity):
        forward = Edge(to, capacity, len(self.adj[to]))
        backward = Edge(from_node, 0, len(self.adj[from_node]))
        self.adj[from_node].append(forward)
        self.adj[to].append(backward)
    
    # BFS用于寻找增广路径，记录每个点的前驱节点和通过哪条边到达
    def bfs(self, source, sink):
        visited = [False] * self.V
        parent_edge = [None] * self.V
        parent_node = [-1] * self.V
        
        queue = deque([source])
        visited[source] = True
        
        while queue:
            u = queue.popleft()
            for i, edge in enumerate(self.adj[u]):
                v = edge.to
                if not visited[v] and edge.capacity > edge.flow:
                    visited[v] = True
                    parent_node[v] = u
                    parent_edge[v] = edge
                    queue.append(v)
                    if v == sink:
                        return True, parent_edge, parent_node
        
        return False, parent_edge, parent_node
    
    def max_flow(self, source, sink):
        flow = 0
        
        while True:
            has_path, parent_edge, parent_node = self.bfs(source, sink)
            if not has_path:
                break
            
            # 找到增广路径上的最小残余容量
            path_flow = float('inf')
            v = sink
            while v != source:
                edge = parent_edge[v]
                path_flow = min(path_flow, edge.capacity - edge.flow)
                v = parent_node[v]
            
            # 更新路径上的边和反向边的流量
            v = sink
            while v != source:
                edge = parent_edge[v]
                edge.flow += path_flow
                self.adj[edge.to][edge.rev].flow -= path_flow
                v = parent_node[v]
            
            flow += path_flow
        
        return flow
    
    # 打印每条边的流量分配
    def print_flow_distribution(self):
        print("流量分配：")
        for u in range(self.V):
            for edge in self.adj[u]:
                # 打印正向边（即初始容量 > 0 的边）
                if edge.capacity > 0:
                    print(f"{u} -> {edge.to}: {edge.flow}/{edge.capacity}")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * Edmonds-Karp算法实现
 * @param {Object} graph - 带权有向图表示的网络
 * @param {number} source - 源点
 * @param {number} sink - 汇点
 * @returns {number} 最大流值
 */
function edmondsKarp(graph, source, sink) {
  // 创建残余网络，初始时与原图相同
  const residualGraph = JSON.parse(JSON.stringify(graph));
  
  // 用于存储BFS路径
  const parent = {};
  
  // 最大流
  let maxFlow = 0;
  
  // 使用BFS寻找最短增广路径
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
 * 使用BFS查找最短增广路径
 * @param {Object} graph - 残余网络
 * @param {number} source - 源点
 * @param {number} sink - 汇点
 * @param {Object} parent - 存储路径的对象
 * @returns {boolean} 是否存在增广路径
 */
function bfs(graph, source, sink, parent) {
  // 创建已访问对象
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
// TypeScript edition of Edmonds-Karp Max Flow
/**
 * Edmonds-Karp算法实现
 * @param {Object} graph - 带权有向图表示的网络
 * @param {number} source - 源点
 * @param {number} sink - 汇点
 * @returns {number} 最大流值
 */
function edmondsKarp(graph, source, sink) {
  // 创建残余网络，初始时与原图相同
  const residualGraph = JSON.parse(JSON.stringify(graph));
  
  // 用于存储BFS路径
  const parent = {};
  
  // 最大流
  let maxFlow = 0;
  
  // 使用BFS寻找最短增广路径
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
 * 使用BFS查找最短增广路径
 * @param {Object} graph - 残余网络
 * @param {number} source - 源点
 * @param {number} sink - 汇点
 * @param {Object} parent - 存储路径的对象
 * @returns {boolean} 是否存在增广路径
 */
function bfs(graph, source, sink, parent) {
  // 创建已访问对象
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
import java.util.*;

public class EdmondsKarp {
    // 边的定义
    static class Edge {
        int to;       // 边的终点
        int capacity; // 边的容量
        int flow;     // 当前流量
        int rev;      // 反向边在邻接表中的索引

        public Edge(int to, int capacity, int rev) {
            this.to = to;
            this.capacity = capacity;
            this.flow = 0;
            this.rev = rev;
        }
    }

    private int V; // 顶点数量
    private List<List<Edge>> adj;

    public EdmondsKarp(int V) {
        this.V = V;
        adj = new ArrayList<>();
        for (int i = 0; i < V; i++) {
            adj.add(new ArrayList<>());
        }
    }

    // 添加边（包含正向和反向边）
    public void addEdge(int from, int to, int capacity) {
        Edge forward = new Edge(to, capacity, adj.get(to).size());
        Edge backward = new Edge(from, 0, adj.get(from).size());
        adj.get(from).add(forward);
        adj.get(to).add(backward);
    }

    // BFS用于寻找增广路径，记录每个点的前驱节点和通过哪条边到达
    private boolean bfs(int source, int sink, Edge[] parentEdge, int[] parentNode) {
        boolean[] visited = new boolean[V];
        Queue<Integer> queue = new LinkedList<>();
        queue.offer(source);
        visited[source] = true;

        Arrays.fill(parentEdge, null);
        Arrays.fill(parentNode, -1);

        while (!queue.isEmpty()) {
            int u = queue.poll();
            for (Edge edge : adj.get(u)) {
                int v = edge.to;
                if (!visited[v] && edge.capacity > edge.flow) {
                    visited[v] = true;
                    parentNode[v] = u;
                    parentEdge[v] = edge;
                    queue.offer(v);
                    if (v == sink) return true; // 提前结束
                }
            }
        }
        return false;
    }

    public int maxFlow(int source, int sink) {
        int flow = 0;
        Edge[] parentEdge = new Edge[V]; // 记录增广路径中每个点通过的边
        int[] parentNode = new int[V];   // 记录每个点的前驱节点

        while (bfs(source, sink, parentEdge, parentNode)) {
            // 找到增广路径上的最小残余容量
            int pathFlow = Integer.MAX_VALUE;
            for (int v = sink; v != source; v = parentNode[v]) {
                Edge edge = parentEdge[v];
                pathFlow = Math.min(pathFlow, edge.capacity - edge.flow);
            }

            // 更新路径上的边和反向边的流量
            for (int v = sink; v != source; v = parentNode[v]) {
                Edge edge = parentEdge[v];
                edge.flow += pathFlow;
                adj.get(edge.to).get(edge.rev).flow -= pathFlow;
            }

            flow += pathFlow;
        }

        return flow;
    }

    // 打印每条边的流量分配
    public void printFlowDistribution() {
        System.out.println("流量分配：");
        for (int u = 0; u < V; u++) {
            for (Edge edge : adj.get(u)) {
                // 打印正向边（即初始容量 > 0 的边）
                if (edge.capacity > 0) {
                    System.out.println(u + " -> " + edge.to + ": " + edge.flow + "/" + edge.capacity);
                }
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
#include <queue>
#include <limits>

// 边的定义
struct Edge {
    int to;       // 边的终点
    int capacity; // 边的容量
    int flow;     // 当前流量
    int rev;      // 反向边在邻接表中的索引
    
    Edge(int to, int capacity, int rev) : to(to), capacity(capacity), flow(0), rev(rev) {}
};

class EdmondsKarp {
private:
    int V;                      // 顶点数量
    std::vector<std::vector<Edge>> adj; // 邻接表
    
public:
    EdmondsKarp(int V) : V(V) {
        adj.resize(V);
    }
    
    // 添加边（包含正向和反向边）
    void addEdge(int from, int to, int capacity) {
        Edge forward(to, capacity, adj[to].size());
        Edge backward(from, 0, adj[from].size());
        adj[from].push_back(forward);
        adj[to].push_back(backward);
    }
    
    // BFS用于寻找增广路径
    bool bfs(int source, int sink, std::vector<Edge*>& parentEdge, std::vector<int>& parentNode) {
        std::vector<bool> visited(V, false);
        std::queue<int> queue;
        
        queue.push(source);
        visited[source] = true;
        parentNode.assign(V, -1);
        parentEdge.assign(V, nullptr);
        
        while (!queue.empty()) {
            int u = queue.front();
            queue.pop();
            
            for (auto& edge : adj[u]) {
                int v = edge.to;
                if (!visited[v] && edge.capacity > edge.flow) {
                    visited[v] = true;
                    parentNode[v] = u;
                    parentEdge[v] = &edge;
                    queue.push(v);
                    
                    if (v == sink) return true;
                }
            }
        }
        
        return false;
    }
    
    // 计算最大流
    int maxFlow(int source, int sink) {
        int flow = 0;
        std::vector<Edge*> parentEdge(V);
        std::vector<int> parentNode(V);
        
        while (bfs(source, sink, parentEdge, parentNode)) {
            // 找到增广路径上的最小残余容量
            int pathFlow = std::numeric_limits<int>::max();
            for (int v = sink; v != source; v = parentNode[v]) {
                Edge* edge = parentEdge[v];
                pathFlow = std::min(pathFlow, edge->capacity - edge->flow);
            }
            
            // 更新路径上的边和反向边的流量
            for (int v = sink; v != source; v = parentNode[v]) {
                Edge* edge = parentEdge[v];
                edge->flow += pathFlow;
                adj[edge->to][edge->rev].flow -= pathFlow;
            }
            
            flow += pathFlow;
        }
        
        return flow;
    }
    
    // 打印每条边的流量分配
    void printFlowDistribution() {
        std::cout << "流量分配：" << std::endl;
        for (int u = 0; u < V; u++) {
            for (const auto& edge : adj[u]) {
                // 打印正向边（即初始容量 > 0 的边）
                if (edge.capacity > 0) {
                    std::cout << u << " -> " << edge.to << ": " 
                              << edge.flow << "/" << edge.capacity << std::endl;
                }
            }
        }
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
)

// 边的定义
type Edge struct {
    To       int // 边的终点
    Capacity int // 边的容量
    Flow     int // 当前流量
    Rev      int // 反向边在邻接表中的索引
}

type EdmondsKarp struct {
    V   int       // 顶点数量
    Adj [][]Edge  // 邻接表
}

// 创建新的EdmondsKarp算法实例
func NewEdmondsKarp(V int) *EdmondsKarp {
    adj := make([][]Edge, V)
    for i := range adj {
        adj[i] = make([]Edge, 0)
    }
    return &EdmondsKarp{V: V, Adj: adj}
}

// 添加边（包含正向和反向边）
func (ek *EdmondsKarp) AddEdge(from, to, capacity int) {
    // 正向边
    forward := Edge{
        To:       to,
        Capacity: capacity,
        Flow:     0,
        Rev:      len(ek.Adj[to]),
    }
    
    // 反向边
    backward := Edge{
        To:       from,
        Capacity: 0,
        Flow:     0,
        Rev:      len(ek.Adj[from]),
    }
    
    ek.Adj[from] = append(ek.Adj[from], forward)
    ek.Adj[to] = append(ek.Adj[to], backward)
}

// BFS用于寻找增广路径
func (ek *EdmondsKarp) Bfs(source, sink int) (bool, []Edge, []int) {
    visited := make([]bool, ek.V)
    parentEdge := make([]Edge, ek.V)
    parentNode := make([]int, ek.V)
    
    for i := range parentNode {
        parentNode[i] = -1
    }
    
    queue := []int{source}
    visited[source] = true
    
    // BFS
    for len(queue) > 0 {
        u := queue[0]
        queue = queue[1:]
        
        for i := range ek.Adj[u] {
            edge := &ek.Adj[u][i]
            v := edge.To
            
            if !visited[v] && edge.Capacity > edge.Flow {
                visited[v] = true
                parentNode[v] = u
                parentEdge[v] = *edge
                queue = append(queue, v)
                
                if v == sink {
                    return true, parentEdge, parentNode
                }
            }
        }
    }
    
    return false, parentEdge, parentNode
}

// 计算最大流
func (ek *EdmondsKarp) MaxFlow(source, sink int) int {
    flow := 0
    
    for {
        hasPath, parentEdge, parentNode := ek.Bfs(source, sink)
        if !hasPath {
            break
        }
        
        // 找到增广路径上的最小残余容量
        pathFlow := int(^uint(0) >> 1) // 最大整数
        v := sink
        for v != source {
            u := parentNode[v]
            edgeIndex := -1
            
            // 找到正向边的索引
            for i, e := range ek.Adj[u] {
                if e.To == v {
                    edgeIndex = i
                    break
                }
            }
            
            if edgeIndex == -1 {
                panic("未找到边")
            }
            
            edge := &ek.Adj[u][edgeIndex]
            if edge.Capacity-edge.Flow < pathFlow {
                pathFlow = edge.Capacity - edge.Flow
            }
            
            v = u
        }
        
        // 更新路径上的边和反向边的流量
        v = sink
        for v != source {
            u := parentNode[v]
            
            // 找到正向边和反向边
            forwardIndex := -1
            for i, e := range ek.Adj[u] {
                if e.To == v {
                    forwardIndex = i
                    break
                }
            }
            
            if forwardIndex == -1 {
                panic("未找到边")
            }
            
            // 更新流量
            ek.Adj[u][forwardIndex].Flow += pathFlow
            reverseIndex := ek.Adj[u][forwardIndex].Rev
            ek.Adj[v][reverseIndex].Flow -= pathFlow
            
            v = u
        }
        
        flow += pathFlow
    }
    
    return flow
}

// 打印每条边的流量分配
func (ek *EdmondsKarp) PrintFlowDistribution() {
    fmt.Println("流量分配：")
    for u := 0; u < ek.V; u++ {
        for _, edge := range ek.Adj[u] {
            // 打印正向边（即初始容量 > 0 的边）
            if edge.Capacity > 0 {
                fmt.Printf("%d -> %d: %d/%d\n", u, edge.To, edge.Flow, edge.Capacity)
            }
        }
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Edmonds-Karp Max Flow?**

Edmonds-Karp Max Flow operates in O(VE²) time and O(V + E) space.

**Q: What is the fastest way for beginners to master Edmonds-Karp Max Flow?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Edmonds-Karp Max Flow over alternatives?**

Uses BFS to always choose the shortest augmenting path, guaranteeing polynomial O(VE²) max-flow. Inside Graph Algorithms workflows, reach for Edmonds-Karp Max Flow whenever you see Edmonds-Karp 最大流, Edmonds-Karp Max Flow, edmondsKarp requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Edmonds-Karp Max Flow?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Edmonds-Karp Max Flow actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Edmonds-Karp Max Flow powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Edmonds-Karp Max Flow?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

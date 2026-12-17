# Edmonds-Karp 最大流 (Edmonds-Karp Max Flow)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/edmondsKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Edmonds-Karp 最大流（Edmonds-Karp Max Flow），用 BFS 总是选边数最少的增广路径，把最大流时间复杂度稳定锁定在多项式级别 O(VE²)。它的典型时间复杂度为 O(VE²)，空间复杂度为 O(V + E)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(VE²)` | `O(V + E)` | `O(VE²)` |

## 鱼皮踩到的超时坑

接着上一篇果园引水的例子。鱼皮照着 Ford-Fulkerson 的思路写了一段深度优先搜索（DFS）代码，小图跑得飞快，结果换到一张带大水管的测试图时，程序直接卡到超时。

点开测试图一看，真是让人哭笑不得。图里有 4 个点，`S -> A`、`S -> B`、`A -> T`、`B -> T` 这四根主干水管的容量都高达 `1000000`，唯独中间横着一根容量只有 `1` 的细管子 `A -> B`。

因为 DFS 每次埋头往深处钻，第 1 轮它偏偏走了一条弯路 `S -> A -> B -> T`，被细管子卡死，只推了 `1` 吨水；第 2 轮它又顺着反向边 `B -> A` 钻回去，走 `S -> B -> A -> T`，还是只推了 `1` 吨水。就这么在细管子上来回拉锯，硬生生跑了整整 200 万轮才算完！

## 改进其实只有一句话

为什么会踩进这个陷阱？因为 Ford-Fulkerson 只告诉你「找一条增广路径就行」，没规定到底该挑哪一条。DFS 一旦挑中绕远路的细管子，运行轮数就会被容量数字大小死死拖垮。

Edmonds-Karp 算法给出了一个极其利落的解决办法，**每次找增广路径时，把 DFS 切换成广度优先搜索（BFS），永远优先挑经过边数最少的那条最短路**。

道理一点都不玄乎。BFS 是从起点 `S` 出发，像水波一样一圈一圈往外扩散的。先看 1 步能到的点，再看 2 步能到的点，所以它第一个撞上终点 `T` 的路线，天生就是跨过边数最少的路线，能尽量避开那些绕弯的细管子。

## 对比跑一遍陷阱图

还是刚才那张 4 个点、主干容量 `1000000`、中间细管 `A -> B` 容量 `1` 的图，我们换 Edmonds-Karp 用 BFS 跑一遍。

1. 第 1 轮从 `S` 开启 BFS，第 1 层把 `A` 和 `B` 放进队列。接着从 `A` 往外看第 2 层，一眼就摸到了终点 `T`！于是直接锁定 2 步直达路径 `S -> A -> T`，一口气推流 `1000000`，压根没碰中间那根细管子。
2. 第 2 轮再从 `S` 开启 BFS，`S -> A` 已经满了，队列走向 `B`，接着从 `B` 一步摸到终点 `T`。锁定另一条 2 步直达路径 `S -> B -> T`，又是一口气推流 `1000000`。
3. 第 3 轮 BFS 发现从 `S` 出发的路全满载了，直接收工，输出最大流 `2000000`。

原本要跑 200 万轮的折磨，换成 BFS 之后 **2 轮就结束了**！

而且这不是碰巧。数学上已经严格证明，每次坚持走边数最少的增广路径，从源点到每个点的最短步数只会单调增加、绝不倒退。整张图里每条边最多变成瓶颈 `V / 2` 次，总增广轮数严格封顶在 `O(VE)` 以内。每轮 BFS 耗时 `O(E)`，乘起来总时间复杂度稳稳锁在 `O(VE²)`，跟水管容量是 10 还是 100 亿彻底无关！

## 什么时候该用它

只要你在面试或者算法题里遇到最大流、最小割、带容量限制的匹配分配问题，而且点数在几百个以内，Edmonds-Karp 是最稳妥、最容易手写不出错的首选方案。

等以后遇到几千个点、几万条边的超大规模网络流竞赛题，可以在 Edmonds-Karp 的基础上进一步了解 Dinic 算法，它相当于一次 BFS 分层之后顺手用多路增广把这一层的流量全榨干，速度会更快。

## 容易翻车的细节

第一个坑是在 BFS 遍历时怎么把找到的路径还原出来。常见做法是开一个 `parent` 数组，记录到达每个点时走的是哪个前驱节点（或者记录前驱边的编号）。摸到终点 `T` 后，顺着 `parent` 倒推回 `S`，先算一遍整条路的最小剩余容量，再倒推一遍把所有正向边减去流量、反向边加上流量。

第二个坑是去重时机不对。在 BFS 里，把邻居节点推进队列的那一刻就要立刻标记它已经访问过，千万别等到它从队列里弹出时才标记，否则同一个节点会被塞进队列好几次，白白拖慢运行速度。

第三个坑是把节点当成唯一边键。如果两个点之间可能存在多条平行的水管（重边），用邻接表加边对象（或数组下标配对 `idx` 与 `idx ^ 1`）来管理正向边和反向边，比二维矩阵更安全也更省内存。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: Edmonds-Karp 最大流 的时间和空间复杂度分别是多少？**

Edmonds-Karp 最大流 的核心时间复杂度为 O(VE²)，空间复杂度为 O(V + E)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Edmonds-Karp 最大流？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Edmonds-Karp 最大流？**

用 BFS 总是选边数最少的增广路径，把最大流时间复杂度稳定锁定在多项式级别 O(VE²)。在图论算法相关的刷题或工程研发中，当你遇到与 Edmonds-Karp 最大流、Edmonds-Karp Max Flow、edmondsKarp 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Edmonds-Karp 最大流 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Edmonds-Karp 最大流 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Edmonds-Karp 最大流 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，Edmonds-Karp 最大流 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Edmonds-Karp 最大流 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

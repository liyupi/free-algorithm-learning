# Prim's MST (Prim 最小生成树)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Prim's MST — Grow an MST from one vertex by always adding the cheapest edge crossing the cut — great for dense graphs. It runs in O(E log V) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(E log V)` | `O(V)` | `O(E log V)` |

## Growing a Spanning Tree Like a Snowball

Return to the four mountain villages `A, B, C, D` needing fiber internet. While Kruskal grabs cheap edges scattered anywhere across the map, **Prim's Algorithm** starts at one headquarters village `A` and grows a single connected tree outward.

At each round, it looks at every cable crossing from the "connected" camp to the "unconnected" camp and adds the single cheapest edge to pull one new village in.

## Hand-Tracing Prim Step by Step

Take five edges, `A - B (4)`, `A - C (2)`, `B - C (1)`, `B - D (5)`, and `C - D (3)`. Begin with `inMST = {A}` and total cost 0.

1. Round 1 inspects edges leaving `{A}`, namely `A - B (4)` and `A - C (2)`. Pick `A - C (2)`, expanding to `{A, C}` with cost 2.
2. Adding `C` introduces `C - B (1)` (much cheaper than `A - B (4)`) and unlocks `C - D (3)`.
3. Round 2 compares all crossing edges to `{B, D}` and picks `C - B (1)`. Now `inMST = {A, C, B}` with cost `2 + 1 = 3`.
4. Round 3 compares `C - D (3)` and `B - D (5)`, picking `C - D (3)` to finish at total cost `3 + 3 = 6`.

## Prim vs Dijkstra in One Sentence

Their min-heap code looks nearly identical, yet one line separates them completely. Dijkstra pushes the **cumulative distance from start** (`dist[u] + w`), whereas Prim pushes only the **single connecting edge weight** (`w`) needed to attach a vertex to the growing tree. For `D` via `C`, Dijkstra scores `2 + 3 = 5`, while Prim only cares that cable `C - D` costs `3`.

## Choosing Between Prim and Kruskal

On dense graphs where $E$ approaches $V^2$, array-based Prim runs in $O(V^2)$ without sorting $V^2$ edges and outperforms Kruskal. On sparse graphs, binary-heap Prim runs in $O(E \log V)$, roughly matching Kruskal.

## Pitfalls to Watch Out For

Lazy min-heap implementations push multiple candidate edges for the same vertex (like `B` with 4 and later with 1). Always check `if (inMST[u]) continue` immediately after popping `u` so stale edges never get double-counted, and confirm `visitedCount === V` at the end to detect disconnected graphs.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
import heapq

class PrimMST:
    # 图类
    class Graph:
        def __init__(self, V):
            self.V = V  # 顶点数
            self.adj = [[] for _ in range(V)]  # 邻接表
        
        # 添加边（无向图）
        def add_edge(self, src, dest, weight):
            self.adj[src].append((dest, weight))
            self.adj[dest].append((src, weight))
        
        # Prim算法实现
        def prim_mst(self):
            # 记录每个顶点的父节点（用于构建MST）
            parent = [-1] * self.V
            # 记录每个顶点的最小权重边
            key = [float('inf')] * self.V
            # 记录顶点是否已加入MST
            in_mst = [False] * self.V
            
            # 选择顶点0作为起始点
            key[0] = 0
            
            # 创建优先队列
            pq = [(0, 0)]  # (权重, 顶点ID)
            
            # 主循环，构建MST
            while pq:
                # 从优先队列中取出权重最小的顶点
                weight, u = heapq.heappop(pq)
                
                # 如果已经处理过，则跳过
                if in_mst[u]:
                    continue
                
                # 将顶点加入MST
                in_mst[u] = True
                
                # 更新相邻顶点的最小权重
                for v, w in self.adj[u]:
                    # 如果v未加入MST，且权重更小
                    if not in_mst[v] and w < key[v]:
                        # 更新v的最小权重和父节点
                        key[v] = w
                        parent[v] = u
                        heapq.heappush(pq, (key[v], v))
            
            # 打印最小生成树
            print("最小生成树的边：")
            total_weight = 0
            for i in range(1, self.V):
                print(f"{parent[i]} - {i}\t权重: {key[i]}")
                total_weight += key[i]
            print(f"最小生成树总权重: {total_weight}")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function prim(graph, startNode) {
  const weights = {};    // 存储每个顶点的最小权重
  const parent = {};     // 存储每个顶点的父节点
  const included = {};   // 记录顶点是否已被包含在MST中
  
  // 初始化
  for (const node in graph) {
    weights[node] = Infinity;
    parent[node] = null;
    included[node] = false;
  }
  weights[startNode] = 0;
  
  // 主循环
  for (let i = 0; i < Object.keys(graph).length; i++) {
    // 找到权重最小的未包含顶点
    const minNode = findMinWeightNode(weights, included);
    if (minNode === null) break;
    
    // 将顶点加入MST
    included[minNode] = true;
    
    // 更新邻居顶点的权重
    const neighbors = graph[minNode];
    for (const neighbor in neighbors) {
      const weight = neighbors[neighbor];
      
      // 如果邻居未被包含且权重更小，则更新
      if (!included[neighbor] && weight < weights[neighbor]) {
        weights[neighbor] = weight;
        parent[neighbor] = minNode;
      }
    }
  }
  
  // 构建MST边集
  const mstEdges = [];
  for (const node in parent) {
    if (parent[node] !== null) {
      mstEdges.push({
        from: parseInt(parent[node]),
        to: parseInt(node),
        weight: weights[node]
      });
    }
  }
  
  return mstEdges;
}

// 辅助函数：找到未包含顶点中权重最小的顶点
function findMinWeightNode(weights, included) {
  let minWeight = Infinity;
  let minNode = null;
  
  for (const node in weights) {
    if (!included[node] && weights[node] < minWeight) {
      minWeight = weights[node];
      minNode = node;
    }
  }
  
  return minNode;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Prim's MST
function prim(graph, startNode) {
  const weights = {};    // 存储每个顶点的最小权重
  const parent = {};     // 存储每个顶点的父节点
  const included = {};   // 记录顶点是否已被包含在MST中
  
  // 初始化
  for (const node in graph) {
    weights[node] = Infinity;
    parent[node] = null;
    included[node] = false;
  }
  weights[startNode] = 0;
  
  // 主循环
  for (let i = 0; i < Object.keys(graph).length; i++) {
    // 找到权重最小的未包含顶点
    const minNode = findMinWeightNode(weights, included);
    if (minNode === null) break;
    
    // 将顶点加入MST
    included[minNode] = true;
    
    // 更新邻居顶点的权重
    const neighbors = graph[minNode];
    for (const neighbor in neighbors) {
      const weight = neighbors[neighbor];
      
      // 如果邻居未被包含且权重更小，则更新
      if (!included[neighbor] && weight < weights[neighbor]) {
        weights[neighbor] = weight;
        parent[neighbor] = minNode;
      }
    }
  }
  
  // 构建MST边集
  const mstEdges = [];
  for (const node in parent) {
    if (parent[node] !== null) {
      mstEdges.push({
        from: parseInt(parent[node]),
        to: parseInt(node),
        weight: weights[node]
      });
    }
  }
  
  return mstEdges;
}

// 辅助函数：找到未包含顶点中权重最小的顶点
function findMinWeightNode(weights, included) {
  let minWeight = Infinity;
  let minNode = null;
  
  for (const node in weights) {
    if (!included[node] && weights[node] < minWeight) {
      minWeight = weights[node];
      minNode = node;
    }
  }
  
  return minNode;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PrimMST {
    // 图的边类
    static class Edge {
        int src, dest, weight;
        
        public Edge(int src, int dest, int weight) {
            this.src = src;
            this.dest = dest;
            this.weight = weight;
        }
    }
    
    // 顶点类，用于优先队列
    static class Vertex implements Comparable<Vertex> {
        int id;
        int key; // 最小权重
        
        public Vertex(int id, int key) {
            this.id = id;
            this.key = key;
        }
        
        @Override
        public int compareTo(Vertex other) {
            return Integer.compare(this.key, other.key);
        }
    }
    
    // 图类
    static class Graph {
        int V; // 顶点数
        List<List<Edge>> adj; // 邻接表
        
        public Graph(int V) {
            this.V = V;
            adj = new ArrayList<>(V);
            for (int i = 0; i < V; i++) {
                adj.add(new ArrayList<>());
            }
        }
        
        // 添加边（无向图）
        public void addEdge(int src, int dest, int weight) {
            Edge edge1 = new Edge(src, dest, weight);
            Edge edge2 = new Edge(dest, src, weight);
            adj.get(src).add(edge1);
            adj.get(dest).add(edge2);
        }
        
        // Prim算法实现
        public void primMST() {
            // 记录每个顶点的父节点（用于构建MST）
            int[] parent = new int[V];
            // 记录每个顶点的最小权重边
            int[] key = new int[V];
            // 记录顶点是否已加入MST
            boolean[] inMST = new boolean[V];
            
            // 初始化
            for (int i = 0; i < V; i++) {
                key[i] = Integer.MAX_VALUE;
                inMST[i] = false;
            }
            
            // 选择顶点0作为起始点
            key[0] = 0;
            parent[0] = -1; // 0是根节点
            
            // 创建优先队列
            PriorityQueue<Vertex> pq = new PriorityQueue<>();
            pq.add(new Vertex(0, 0));
            
            // 主循环，构建MST
            while (!pq.isEmpty()) {
                // 从优先队列中取出权重最小的顶点
                int u = pq.poll().id;
                
                // 如果已经处理过，则跳过
                if (inMST[u])
                    continue;
                
                // 将顶点加入MST
                inMST[u] = true;
                
                // 更新相邻顶点的最小权重
                for (Edge e : adj.get(u)) {
                    int v = e.dest;
                    int weight = e.weight;
                    
                    // 如果v未加入MST，且权重更小
                    if (!inMST[v] && weight < key[v]) {
                        // 更新v的最小权重和父节点
                        key[v] = weight;
                        parent[v] = u;
                        pq.add(new Vertex(v, key[v]));
                    }
                }
            }
            
            // 打印最小生成树
            System.out.println("最小生成树的边：");
            int totalWeight = 0;
            for (int i = 1; i < V; i++) {
                System.out.println(parent[i] + " - " + i + "\t权重: " + key[i]);
                totalWeight += key[i];
            }
            System.out.println("最小生成树总权重: " + totalWeight);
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

class PrimMST {
private:
    // 边结构
    struct Edge {
        int dest;
        int weight;
        
        Edge(int d, int w) : dest(d), weight(w) {}
    };
    
    // 顶点结构，用于优先队列
    struct Vertex {
        int id;
        int key; // 最小权重
        
        Vertex(int i, int k) : id(i), key(k) {}
        
        // 重载小于运算符用于优先队列
        bool operator<(const Vertex& other) const {
            // 注意：priority_queue默认是最大堆，所以这里反向比较
            return key > other.key;
        }
    };
    
    int V; // 顶点数
    std::vector<std::vector<Edge>> adj; // 邻接表
    
public:
    PrimMST(int vertices) : V(vertices) {
        adj.resize(V);
    }
    
    // 添加边（无向图）
    void addEdge(int src, int dest, int weight) {
        adj[src].push_back(Edge(dest, weight));
        adj[dest].push_back(Edge(src, weight));
    }
    
    // Prim算法实现
    void primMST() {
        // 记录每个顶点的父节点
        std::vector<int> parent(V, -1);
        // 记录每个顶点的最小权重边
        std::vector<int> key(V, std::numeric_limits<int>::max());
        // 记录顶点是否已加入MST
        std::vector<bool> inMST(V, false);
        
        // 选择顶点0作为起始点
        key[0] = 0;
        
        // 创建优先队列
        std::priority_queue<Vertex> pq;
        pq.push(Vertex(0, 0));
        
        // 主循环，构建MST
        while (!pq.empty()) {
            // 从优先队列中取出权重最小的顶点
            int u = pq.top().id;
            pq.pop();
            
            // 如果已经处理过，则跳过
            if (inMST[u])
                continue;
            
            // 将顶点加入MST
            inMST[u] = true;
            
            // 更新相邻顶点的最小权重
            for (const Edge& e : adj[u]) {
                int v = e.dest;
                int weight = e.weight;
                
                // 如果v未加入MST，且权重更小
                if (!inMST[v] && weight < key[v]) {
                    // 更新v的最小权重和父节点
                    key[v] = weight;
                    parent[v] = u;
                    pq.push(Vertex(v, key[v]));
                }
            }
        }
        
        // 打印最小生成树
        std::cout << "最小生成树的边：" << std::endl;
        int totalWeight = 0;
        for (int i = 1; i < V; i++) {
            std::cout << parent[i] << " - " << i << "\t权重: " << key[i] << std::endl;
            totalWeight += key[i];
        }
        std::cout << "最小生成树总权重: " << totalWeight << std::endl;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "container/heap"
    "fmt"
)

// 边结构
type Edge struct {
    dest   int
    weight int
}

// 顶点结构，用于优先队列
type Vertex struct {
    id   int
    key  int // 最小权重
    index int // 用于堆操作
}

// 优先队列实现
type PriorityQueue []*Vertex

func (pq PriorityQueue) Len() int { return len(pq) }

func (pq PriorityQueue) Less(i, j int) bool {
    return pq[i].key < pq[j].key
}

func (pq PriorityQueue) Swap(i, j int) {
    pq[i], pq[j] = pq[j], pq[i]
    pq[i].index = i
    pq[j].index = j
}

func (pq *PriorityQueue) Push(x interface{}) {
    n := len(*pq)
    item := x.(*Vertex)
    item.index = n
    *pq = append(*pq, item)
}

func (pq *PriorityQueue) Pop() interface{} {
    old := *pq
    n := len(old)
    item := old[n-1]
    old[n-1] = nil
    item.index = -1
    *pq = old[0 : n-1]
    return item
}

// 图结构
type Graph struct {
    V   int              // 顶点数
    adj [][]Edge         // 邻接表
}

// 创建图
func NewGraph(V int) *Graph {
    adj := make([][]Edge, V)
    for i := range adj {
        adj[i] = []Edge{}
    }
    return &Graph{V: V, adj: adj}
}

// 添加边
func (g *Graph) AddEdge(src, dest, weight int) {
    g.adj[src] = append(g.adj[src], Edge{dest: dest, weight: weight})
    g.adj[dest] = append(g.adj[dest], Edge{dest: src, weight: weight})
}

// Prim算法实现
func (g *Graph) PrimMST() {
    // 记录每个顶点的父节点
    parent := make([]int, g.V)
    // 记录每个顶点的最小权重边
    key := make([]int, g.V)
    // 记录顶点是否已加入MST
    inMST := make([]bool, g.V)
    
    // 初始化
    for i := 0; i < g.V; i++ {
        key[i] = int(^uint(0) >> 1) // 最大整数
        inMST[i] = false
    }
    
    // 选择顶点0作为起始点
    key[0] = 0
    parent[0] = -1 // 0是根节点
    
    // 创建优先队列
    pq := make(PriorityQueue, 0)
    vertexMap := make(map[int]*Vertex) // 用于追踪顶点在队列中的位置
    
    // 添加起始顶点
    v := &Vertex{id: 0, key: 0}
    heap.Push(&pq, v)
    vertexMap[0] = v
    
    // 主循环，构建MST
    for len(pq) > 0 {
        // 从优先队列中取出权重最小的顶点
        u := heap.Pop(&pq).(*Vertex).id
        
        // 如果已经处理过，则跳过
        if inMST[u] {
            continue
        }
        
        // 将顶点加入MST
        inMST[u] = true
        
        // 更新相邻顶点的最小权重
        for _, e := range g.adj[u] {
            v := e.dest
            weight := e.weight
            
            // 如果v未加入MST，且权重更小
            if !inMST[v] && weight < key[v] {
                // 更新v的最小权重和父节点
                key[v] = weight
                parent[v] = u
                
                // 优先队列更新
                vertex, exists := vertexMap[v]
                if exists {
                    vertex.key = weight
                    heap.Fix(&pq, vertex.index)
                } else {
                    vertex = &Vertex{id: v, key: weight}
                    heap.Push(&pq, vertex)
                    vertexMap[v] = vertex
                }
            }
        }
    }
    
    // 打印最小生成树
    fmt.Println("最小生成树的边：")
    totalWeight := 0
    for i := 1; i < g.V; i++ {
        fmt.Printf("%d - %d\t权重: %d\n", parent[i], i, key[i])
        totalWeight += key[i]
    }
    fmt.Printf("最小生成树总权重: %d\n", totalWeight)
}

func main() {
    // 创建图实例
    graph := NewGraph(5)
    
    // 添加边 (从0开始编号，对应A-E)
    graph.AddEdge(0, 1, 2)  // A-B
    graph.AddEdge(0, 2, 3)  // A-C
    graph.AddEdge(1, 2, 1)  // B-C
    graph.AddEdge(1, 3, 4)  // B-D
    graph.AddEdge(2, 3, 5)  // C-D
    graph.AddEdge(2, 4, 6)  // C-E
    graph.AddEdge(3, 4, 7)  // D-E
    
    // 执行Prim算法
    graph.PrimMST()
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Prim's MST?**

Prim's MST operates in O(E log V) time and O(V) space.

**Q: What is the fastest way for beginners to master Prim's MST?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Prim's MST over alternatives?**

Grow an MST from one vertex by always adding the cheapest edge crossing the cut — great for dense graphs. Inside Graph Algorithms workflows, reach for Prim's MST whenever you see Prim 最小生成树, Prim's MST, prim requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Prim's MST?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Prim's MST actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Prim's MST powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Prim's MST?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Bellman-Ford Algorithm (Bellman-Ford 算法)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bellman-Ford Algorithm — Relax all edges V-1 times to handle negative weights, detect negative cycles, and solve K-stop routes. It runs in O(VE) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(VE)` | `O(V)` | `O(VE)` |

## When Negative Edges Break Dijkstra

Suppose Yupi is playing a space trading game across four planets `A, B, C, D` with directed routes `A -> B (2)`, `A -> C (5)`, `C -> B (-4)`, and `B -> D (3)`, where `-4` represents a fuel subsidy.

Standard Dijkstra fails right here. Starting at `A`, it sees `B = 2` is cheaper than `C = 5`, permanently locks `B = 2`, and sets `D = 5`. When it later discovers `A -> C -> B` costs `5 - 4 = 1`, locked nodes cannot revise their distances, leaving `D` stuck at 5 instead of the true shortest cost 4.

## Relaxing Every Edge in Rounds

**Bellman-Ford** never locks nodes greedily. Instead, it patiently sweeps through **every edge** up to $V - 1$ times, relaxing `u -> v` whenever `dist[u] + w < dist[v]`.

Why $V - 1$ rounds? Any simple path without cycles among $V$ vertices contains at most $V - 1$ edges. Each full pass guarantees shortest paths propagate by at least one additional hop.

## Hand-Tracing Four Planets

Run Bellman-Ford on edges ordered `B -> D (3)`, `C -> B (-4)`, `A -> C (5)`, `A -> B (2)`, starting from `dist = [0, ∞, ∞, ∞]`.

| Round | Key Relaxations | `dist` (A, B, C, D) |
| --- | --- | --- |
| Init | Set source `A = 0` | `0, ∞, ∞, ∞` |
| Round 1 | `A -> C` sets `C = 5`; `A -> B` sets `B = 2` | `0, 2, 5, ∞` |
| Round 2 | `B -> D` sets `D = 5`; `C -> B` shrinks `B` to `1` | `0, 1, 5, 5` |
| Round 3 | `B -> D` propagates `B = 1` to set `D = 4` | `0, 1, 5, 4` |

Now run one extra verification pass (round $V$). If **any** edge can still shrink a distance, a reachable **negative-weight cycle** must exist. Here round 4 changes nothing, confirming valid shortest distances `[0, 1, 5, 4]`. Total cost is $O(VE)$ time and $O(V)$ space.

## When to Reach for Bellman-Ford

Choose Bellman-Ford whenever edges can be negative, when you need negative-cycle detection (such as currency arbitrage), or when paths are capped at $K$ stops (just run $K + 1$ rounds).

## Pitfalls to Watch For

Break early whenever a round makes zero updates. Always check `dist[u] !== Infinity` before relaxing so `INF + negativeWeight` cannot corrupt unreachable nodes. And on "at most $K$ stops" problems, read from a frozen copy of the previous round's `dist` array so updates cannot chain multiple hops inside a single round.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
class BellmanFord:
    # 图类
    class Graph:
        def __init__(self, V, E):
            self.V = V  # 顶点数
            self.E = E  # 边数
            self.edges = []  # 边列表
        
        # 添加边
        def add_edge(self, src, dest, weight):
            self.edges.append((src, dest, weight))
        
        # Bellman-Ford算法实现
        def bellman_ford(self, src):
            # 初始化距离数组和前驱数组
            dist = [float('inf')] * self.V
            prev = [-1] * self.V
            
            # 初始化
            dist[src] = 0
            
            # 松弛操作，V-1次
            for i in range(1, self.V):
                for edge in self.edges:
                    u, v, weight = edge
                    
                    # 如果u可达且可以通过u到v的路径更新v的距离
                    if dist[u] != float('inf') and dist[u] + weight < dist[v]:
                        dist[v] = dist[u] + weight
                        prev[v] = u
            
            # 检测负权环
            has_negative_cycle = False
            for edge in self.edges:
                u, v, weight = edge
                
                # 如果仍然可以更新，说明有负权环
                if dist[u] != float('inf') and dist[u] + weight < dist[v]:
                    has_negative_cycle = True
                    print("图中存在负权环，不存在最短路径。")
                    break
            
            # 如果没有负权环，打印结果
            if not has_negative_cycle:
                self.print_solution(dist, prev, src)
        
        # 打印解决方案
        def print_solution(self, dist, prev, src):
            print(f"从顶点 {src} 到其他顶点的最短距离：")
            for i in range(self.V):
                if dist[i] == float('inf'):
                    print(f"{i} : 不可达")
                else:
                    print(f"{i} : {dist[i]}")
                    
                    # 打印路径
                    print("  路径: ", end="")
                    self.print_path(prev, i)
                    print()
        
        # 递归打印路径
        def print_path(self, prev, vertex):
            if vertex == -1:
                return
            
            self.print_path(prev, prev[vertex])
            print(vertex, end=" ")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bellmanFord(graph, startNode) {
  // 获取所有顶点和边
  const vertices = new Set();
  const edges = [];
  
  // 提取所有顶点和边
  for (const source in graph) {
    vertices.add(parseInt(source));
    for (const target in graph[source]) {
      vertices.add(parseInt(target));
      edges.push([parseInt(source), parseInt(target), graph[source][target]]);
    }
  }
  
  // 初始化距离和前驱
  const distances = {};
  const previous = {};
  
  // 所有顶点距离初始化为无穷大
  vertices.forEach(vertex => {
    distances[vertex] = Infinity;
    previous[vertex] = null;
  });
  
  // 起点距离为0
  distances[startNode] = 0;
  
  // 主循环：进行|V|-1次迭代
  for (let i = 0; i < vertices.size - 1; i++) {
    let relaxed = false; // 标记本轮是否有松弛操作
    
    // 对每条边进行松弛操作
    for (const [source, target, weight] of edges) {
      // 只有源顶点可达时才考虑松弛
      if (distances[source] !== Infinity) {
        const newDistance = distances[source] + weight;
        
        // 如果找到更短路径则更新
        if (newDistance < distances[target]) {
          distances[target] = newDistance;
          previous[target] = source;
          relaxed = true;
        }
      }
    }
    
    // 如果本轮没有松弛操作，提前结束
    if (!relaxed) break;
  }
  
  // 检测负权环
  let hasNegativeCycle = false;
  
  for (const [source, target, weight] of edges) {
    if (distances[source] !== Infinity && 
        distances[source] + weight < distances[target]) {
      hasNegativeCycle = true;
      break;
    }
  }
  
  return {
    distances,
    previous,
    hasNegativeCycle
  };
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Bellman-Ford Algorithm
function bellmanFord(graph, startNode) {
  // 获取所有顶点和边
  const vertices = new Set();
  const edges = [];
  
  // 提取所有顶点和边
  for (const source in graph) {
    vertices.add(parseInt(source));
    for (const target in graph[source]) {
      vertices.add(parseInt(target));
      edges.push([parseInt(source), parseInt(target), graph[source][target]]);
    }
  }
  
  // 初始化距离和前驱
  const distances = {};
  const previous = {};
  
  // 所有顶点距离初始化为无穷大
  vertices.forEach(vertex => {
    distances[vertex] = Infinity;
    previous[vertex] = null;
  });
  
  // 起点距离为0
  distances[startNode] = 0;
  
  // 主循环：进行|V|-1次迭代
  for (let i = 0; i < vertices.size - 1; i++) {
    let relaxed = false; // 标记本轮是否有松弛操作
    
    // 对每条边进行松弛操作
    for (const [source, target, weight] of edges) {
      // 只有源顶点可达时才考虑松弛
      if (distances[source] !== Infinity) {
        const newDistance = distances[source] + weight;
        
        // 如果找到更短路径则更新
        if (newDistance < distances[target]) {
          distances[target] = newDistance;
          previous[target] = source;
          relaxed = true;
        }
      }
    }
    
    // 如果本轮没有松弛操作，提前结束
    if (!relaxed) break;
  }
  
  // 检测负权环
  let hasNegativeCycle = false;
  
  for (const [source, target, weight] of edges) {
    if (distances[source] !== Infinity && 
        distances[source] + weight < distances[target]) {
      hasNegativeCycle = true;
      break;
    }
  }
  
  return {
    distances,
    previous,
    hasNegativeCycle
  };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BellmanFord {
    // 边类
    static class Edge {
        int src, dest, weight;
        
        public Edge(int src, int dest, int weight) {
            this.src = src;
            this.dest = dest;
            this.weight = weight;
        }
    }
    
    // 图类
    static class Graph {
        int V, E; // 顶点数和边数
        List<Edge> edges; // 边列表
        
        public Graph(int V, int E) {
            this.V = V;
            this.E = E;
            edges = new ArrayList<>();
        }
        
        // 添加边
        public void addEdge(int src, int dest, int weight) {
            edges.add(new Edge(src, dest, weight));
        }
        
        // Bellman-Ford算法实现
        public void bellmanFord(int src) {
            // 初始化距离数组和前驱数组
            int[] dist = new int[V];
            int[] prev = new int[V];
            
            // 初始化
            for (int i = 0; i < V; i++) {
                dist[i] = Integer.MAX_VALUE;
                prev[i] = -1;
            }
            dist[src] = 0;
            
            // 松弛操作，V-1次
            for (int i = 1; i < V; i++) {
                for (Edge edge : edges) {
                    int u = edge.src;
                    int v = edge.dest;
                    int weight = edge.weight;
                    
                    // 如果u可达且可以通过u到v的路径更新v的距离
                    if (dist[u] != Integer.MAX_VALUE && dist[u] + weight < dist[v]) {
                        dist[v] = dist[u] + weight;
                        prev[v] = u;
                    }
                }
            }
            
            // 检测负权环
            boolean hasNegativeCycle = false;
            for (Edge edge : edges) {
                int u = edge.src;
                int v = edge.dest;
                int weight = edge.weight;
                
                // 如果仍然可以更新，说明有负权环
                if (dist[u] != Integer.MAX_VALUE && dist[u] + weight < dist[v]) {
                    hasNegativeCycle = true;
                    System.out.println("图中存在负权环，不存在最短路径。");
                    break;
                }
            }
            
            // 如果没有负权环，打印结果
            if (!hasNegativeCycle) {
                printSolution(dist, prev, src);
            }
        }
        
        // 打印解决方案
        private void printSolution(int[] dist, int[] prev, int src) {
            System.out.println("从顶点 " + src + " 到其他顶点的最短距离：");
            for (int i = 0; i < V; i++) {
                if (dist[i] == Integer.MAX_VALUE) {
                    System.out.println(i + " : 不可达");
                } else {
                    System.out.println(i + " : " + dist[i]);
                    
                    // 打印路径
                    System.out.print("  路径: ");
                    printPath(prev, i);
                    System.out.println();
                }
            }
        }
        
        // 递归打印路径
        private void printPath(int[] prev, int vertex) {
            if (vertex == -1) {
                return;
            }
            
            printPath(prev, prev[vertex]);
            System.out.print(vertex + " ");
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
#include <climits>

// 边类
struct Edge {
    int src, dest, weight;
    
    Edge(int s, int d, int w) : src(s), dest(d), weight(w) {}
};

// 图类
class Graph {
private:
    int V, E; // 顶点数和边数
    std::vector<Edge> edges; // 边列表
    
    // 递归打印路径
    void printPath(const std::vector<int>& prev, int vertex) {
        if (vertex == -1) {
            return;
        }
        
        printPath(prev, prev[vertex]);
        std::cout << vertex << " ";
    }
    
    // 打印解决方案
    void printSolution(const std::vector<int>& dist, const std::vector<int>& prev, int src) {
        std::cout << "从顶点 " << src << " 到其他顶点的最短距离：" << std::endl;
        for (int i = 0; i < V; i++) {
            if (dist[i] == INT_MAX) {
                std::cout << i << " : 不可达" << std::endl;
            } else {
                std::cout << i << " : " << dist[i] << std::endl;
                
                // 打印路径
                std::cout << "  路径: ";
                printPath(prev, i);
                std::cout << std::endl;
            }
        }
    }
    
public:
    Graph(int V, int E) : V(V), E(E) {}
    
    // 添加边
    void addEdge(int src, int dest, int weight) {
        edges.push_back(Edge(src, dest, weight));
    }
    
    // Bellman-Ford算法实现
    void bellmanFord(int src) {
        // 初始化距离数组和前驱数组
        std::vector<int> dist(V, INT_MAX);
        std::vector<int> prev(V, -1);
        
        // 初始化
        dist[src] = 0;
        
        // 松弛操作，V-1次
        for (int i = 1; i < V; i++) {
            for (const Edge& edge : edges) {
                int u = edge.src;
                int v = edge.dest;
                int weight = edge.weight;
                
                // 如果u可达且可以通过u到v的路径更新v的距离
                if (dist[u] != INT_MAX && dist[u] + weight < dist[v]) {
                    dist[v] = dist[u] + weight;
                    prev[v] = u;
                }
            }
        }
        
        // 检测负权环
        bool hasNegativeCycle = false;
        for (const Edge& edge : edges) {
            int u = edge.src;
            int v = edge.dest;
            int weight = edge.weight;
            
            // 如果仍然可以更新，说明有负权环
            if (dist[u] != INT_MAX && dist[u] + weight < dist[v]) {
                hasNegativeCycle = true;
                std::cout << "图中存在负权环，不存在最短路径。" << std::endl;
                break;
            }
        }
        
        // 如果没有负权环，打印结果
        if (!hasNegativeCycle) {
            printSolution(dist, prev, src);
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
    "math"
)

// 边类
type Edge struct {
    Src    int
    Dest   int
    Weight int
}

// 图类
type Graph struct {
    V     int    // 顶点数
    E     int    // 边数
    Edges []Edge // 边列表
}

// 创建新图
func NewGraph(V, E int) *Graph {
    return &Graph{
        V:     V,
        E:     E,
        Edges: make([]Edge, 0, E),
    }
}

// 添加边
func (g *Graph) AddEdge(src, dest, weight int) {
    g.Edges = append(g.Edges, Edge{src, dest, weight})
}

// 打印路径的辅助函数
func printPath(prev []int, vertex int) {
    if vertex == -1 {
        return
    }
    
    printPath(prev, prev[vertex])
    fmt.Printf("%d ", vertex)
}

// 打印结果
func (g *Graph) PrintSolution(dist []int, prev []int, src int) {
    fmt.Printf("从顶点 %d 到其他顶点的最短距离：\n", src)
    for i := 0; i < g.V; i++ {
        if dist[i] == math.MaxInt32 {
            fmt.Printf("%d : 不可达\n", i)
        } else {
            fmt.Printf("%d : %d\n", i, dist[i])
            
            // 打印路径
            fmt.Printf("  路径: ")
            printPath(prev, i)
            fmt.Println()
        }
    }
}

// Bellman-Ford算法实现
func (g *Graph) BellmanFord(src int) {
    // 初始化距离数组和前驱数组
    dist := make([]int, g.V)
    prev := make([]int, g.V)
    
    // 初始化
    for i := 0; i < g.V; i++ {
        dist[i] = math.MaxInt32
        prev[i] = -1
    }
    dist[src] = 0
    
    // 松弛操作，V-1次
    for i := 1; i < g.V; i++ {
        for _, edge := range g.Edges {
            u := edge.Src
            v := edge.Dest
            weight := edge.Weight
            
            // 如果u可达且可以通过u到v的路径更新v的距离
            if dist[u] != math.MaxInt32 && dist[u]+weight < dist[v] {
                dist[v] = dist[u] + weight
                prev[v] = u
            }
        }
    }
    
    // 检测负权环
    hasNegativeCycle := false
    for _, edge := range g.Edges {
        u := edge.Src
        v := edge.Dest
        weight := edge.Weight
        
        // 如果仍然可以更新，说明有负权环
        if dist[u] != math.MaxInt32 && dist[u]+weight < dist[v] {
            hasNegativeCycle = true
            fmt.Println("图中存在负权环，不存在最短路径。")
            break
        }
    }
    
    // 如果没有负权环，打印结果
    if !hasNegativeCycle {
        g.PrintSolution(dist, prev, src)
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Bellman-Ford Algorithm?**

Bellman-Ford Algorithm operates in O(VE) time and O(V) space.

**Q: What is the fastest way for beginners to master Bellman-Ford Algorithm?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Bellman-Ford Algorithm over alternatives?**

Relax all edges V-1 times to handle negative weights, detect negative cycles, and solve K-stop routes. Inside Graph Algorithms workflows, reach for Bellman-Ford Algorithm whenever you see Bellman-Ford 算法, Bellman-Ford Algorithm, bellmanFord requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Bellman-Ford Algorithm?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Bellman-Ford Algorithm actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Bellman-Ford Algorithm powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Bellman-Ford Algorithm?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

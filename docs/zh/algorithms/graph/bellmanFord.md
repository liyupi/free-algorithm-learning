# Bellman-Ford 算法 (Bellman-Ford Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bellman-Ford 算法（Bellman-Ford Algorithm）是对所有边反复松弛 V-1 轮，支持负权边并可检测负权环，还能直接解「最多经 K 站最便宜航班」。时间复杂度为 O(VE)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(VE)` | `O(V)` | `O(VE)` |

## 一句话建立直觉

**Bellman-Ford 算法**属于「图论算法」核心板块。用最通俗的话来说：对所有边反复松弛 V-1 轮，支持负权边并可检测负权环，还能直接解「最多经 K 站最便宜航班」。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **Bellman-Ford 算法** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(VE)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「Bellman-Ford 算法、Bellman-Ford Algorithm、bellmanFord、负权边最短路」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **Bellman-Ford 算法** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: Bellman-Ford 算法 的时间和空间复杂度分别是多少？**

Bellman-Ford 算法 的核心时间复杂度为 O(VE)，空间复杂度为 O(V)。

**Q: 零基础怎么最快掌握 Bellman-Ford 算法？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 Bellman-Ford 算法？**

对所有边反复松弛 V-1 轮，支持负权边并可检测负权环，还能直接解「最多经 K 站最便宜航班」。 遇到 Bellman-Ford 算法、Bellman-Ford Algorithm、bellmanFord 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: Bellman-Ford 算法 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# Bellman-Ford 算法 (Bellman-Ford Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bellmanFord?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bellman-Ford 算法（Bellman-Ford Algorithm），对所有边反复松弛 V-1 轮，支持负权边并可检测负权环，还能直接解「最多经 K 站最便宜航班」。它的典型时间复杂度为 O(VE)，空间复杂度为 O(V)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(VE)` | `O(V)` | `O(VE)` |

## 遇到负权边就翻车了

鱼皮在玩一款星际贸易游戏，从星球 `A` 开飞船去其他星球，大部分航线都要扣燃料费（正权边），可偏偏联盟为了推广冷门航线，把 `C -> B` 这条线的燃料费设成了 `-4`，走一趟反而倒赚 4 桶燃料！

假设整张航线图只有 4 个星球和 4 条单向航线，分别是 `A -> B`（花 2）、`A -> C`（花 5）、`C -> B`（倒赚 4，权值 -4）、`B -> D`（花 3）。

如果你照搬平时好用的 Dijkstra 算法，它会立刻翻车。Dijkstra 从 `A` 出发看到 `B = 2` 比 `C = 5` 小，直接认定 `B` 的最短路铁定就是 2，把 `B` 锁死并顺手算出 `D = 5`。等后面走到 `C = 5`，突然发现绕道 `C -> B` 只需要 `5 - 4 = 1` 时，锁死的节点已经没法回头刷新，最终 `D` 会错算成 5（真实最短是 `0 + 5 - 4 + 3 = 4`）。

## 稳扎稳打的全边松弛法

Bellman-Ford 算法压根不玩贪心锁死那一套。它的策略特别踏实，既然不知道哪条负权边会在后面杀出来改写局势，那就干脆**把所有边一轮一轮全部检查一遍**。

每次检查一条边 `u -> v`（权值 `w`），如果发现 `dist[u] + w < dist[v]`，就把 `dist[v]` 更新成更小的值，这个动作叫做「松弛」。

那最多需要刷几轮呢？在一张有 $V$ 个节点的图里，只要不兜圈子，从起点到任何一点的最短路径最多只包含 $V - 1$ 条边。每完整刷完 1 轮所有边，最短路至少能向前多推进 1 条边，所以最多只要刷 **$V - 1$ 轮**，所有节点的最短距离就一定全部尘埃落定！

## 四节点完整手算推演

拿刚才那张 4 节点图（$V = 4$，最多刷 3 轮）来演练，故意把边按最不利的顺序排成 `B -> D (3)`、`C -> B (-4)`、`A -> C (5)`、`A -> B (2)`，看看最短距离怎么一轮轮传过去。初始 `dist` 为 `A = 0`，其余全为 `∞`。

| 轮次 | 依次检查 4 条边的更新情况 | 本轮结束后的 `dist`（A, B, C, D） |
| --- | --- | --- |
| 初始 | 起点设为 0，其余不可达 | `0, ∞, ∞, ∞` |
| 第 1 轮 | 前两条起点是 ∞ 跳过，后两条更新 `C = 5`、`B = 2` | `0, 2, 5, ∞` |
| 第 2 轮 | `B -> D` 更新 `D = 5`；`C -> B` 发现 `5 - 4 = 1 < 2` 刷新 `B = 1` | `0, 1, 5, 5` |
| 第 3 轮 | `B -> D` 拿到新的 `B = 1`，刷新 `D = 1 + 3 = 4` | `0, 1, 5, 4` |

第 3 轮结束，答案已经精准落在 `A = 0, B = 1, C = 5, D = 4`。

更绝的是，Bellman-Ford 还能顺手抓「负权环」（也就是绕一圈总权值为负、能无限刷钱的漏洞）。第 $V - 1$ 轮全部跑完之后，你再多检查第 $V$ 轮所有边，**如果竟然还有任何一条边能让距离继续变小，就铁定说明图里存在负权环**！刚才的图跑第 4 轮一条边也改不动，证明绝对安全。

外层循环 $V - 1$ 次、内层遍历 $E$ 条边，时间复杂度 $O(VE)$，空间复杂度 $O(V)$。

## 适合哪些实战场景

只要图里出现负权边、需要检测负权环（比如外汇汇率套利检测），或者题目额外限制「最多只能中转 $K$ 次」（像 LeetCode 787 K 站中转内最便宜的航班，刚好把外层循环改成跑 $K + 1$ 轮就行），Bellman-Ford 就是最稳妥的选择。

## 写代码要注意什么

第一个坑是提前退出优化。如果某一整轮检查完所有边，没有任何一个距离被改小，说明已经提前收敛了，直接 `break` 结束循环能省下大量时间。

第二个坑是溢出陷阱。检查松弛前一定要先判断 `dist[u] !== Infinity`，否则在 C++ 或 Java 里用 `INT_MAX` 表示无穷大时，`INT_MAX + (-4)` 会算成一个比无穷大略小的假数字，把压根走不到的节点错误激活。

第三个坑出现在「限制最多中转 $K$ 次」的变形题里。那种题每一轮只能严格推进 1 条边，千万不能在同一轮里用刚刷新的 `dist` 去串联更新下一条边，必须先拷贝一份上一轮的 `dist` 数组出来读取。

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

Bellman-Ford 算法 的核心时间复杂度为 O(VE)，空间复杂度为 O(V)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Bellman-Ford 算法？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Bellman-Ford 算法？**

对所有边反复松弛 V-1 轮，支持负权边并可检测负权环，还能直接解「最多经 K 站最便宜航班」。在图论算法相关的刷题或工程研发中，当你遇到与 Bellman-Ford 算法、Bellman-Ford Algorithm、bellmanFord 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Bellman-Ford 算法 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Bellman-Ford 算法 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Bellman-Ford 算法 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，Bellman-Ford 算法 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Bellman-Ford 算法 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

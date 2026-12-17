# Prim 最小生成树 (Prim's MST)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Prim 最小生成树（Prim's MST），从一个起点出发，每次把距离已选集合最近的顶点拉进来，稠密图最小生成树经典解法。它的典型时间复杂度为 O(E log V)，空间复杂度为 O(V)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E log V)` | `O(V)` | `O(E log V)` |

## 滚雪球铺通整个山区

还是刚才鱼皮帮 4 个村庄 `A`、`B`、`C`、`D` 拉宽带的问题。Kruskal 的做法是满地图挑最便宜的边，施工初期可能会东拉一段、西拉一段，最后才拼成一整张网。

现在施工队换了个施工习惯，想从 `A` 村大本营出发，把「已经通网的村庄」当成大本营地盘，每次只从「已通网」连向「未通网」的所有直连线路里，挑最便宜的那一条往外扩，把新村庄拉进阵营。

这种像滚雪球一样从单个起点逐步吞并全图的最小生成树做法，就是 Prim 算法。

## 手算一遍滚雪球扩张

我们拿一张 4 村 5 边的图来演练，线路造价分别是 `A - B (4)`、`A - C (2)`、`B - C (1)`、`B - D (5)`、`C - D (3)`。

从 `A` 村大本营起步，初始已通网集合 `inMST = {A}`，累计花费 0。

1. 第 1 轮，从 `{A}` 出发往外看，直连未通网村庄的线路有 `A - B (4)` 和 `A - C (2)`。最便宜的是 `A - C (2)`，把 `C` 拉进阵营！此时 `inMST = {A, C}`，总花费 2。
2. 刚拉进来的 `C` 带来了新选择！从 `C` 出发有一条 `C - B (1)`，比之前从 `A` 连过去的 `4` 便宜太多了，还新解锁了 `C - D (3)`。
3. 第 2 轮，对比所有从 `{A, C}` 跨向未通网 `{B, D}` 的线路（`A - B (4)`、`C - B (1)`、`C - D (3)`），最便宜的是 `C - B (1)`！把 `B` 拉进阵营，此时 `inMST = {A, C, B}`，总花费 `2 + 1 = 3`。
4. 第 3 轮，只剩 `D` 还没通网，连向 `D` 的跨界线路有 `C - D (3)` 和 `B - D (5)`，挑便宜的 `C - D (3)`，把 `D` 拉进来，总花费 `3 + 3 = 6`！

4 个村全部并入阵营，最终选出的最小生成树由 `A - C`、`C - B`、`C - D` 组成，总造价 6。

## 和最短路的核心区别

很多新手写完代码都会愣一下，Prim 和 Dijkstra 怎么长得 95% 一模一样，都是拿一个最小堆每次弹最小值出来？

其实两者的核心差异只藏在一行更新公式里，记住这句话就再也不会混。

- **Dijkstra** 算的是「从固定起点 `A` 到当前点的**总累计路程**」，入堆比较的是 `dist[u] + w`。
- **Prim** 算的是「把当前点接入已通网大本营所需的**单条新边造价**」，入堆比较的仅仅是 `w`。

你看刚才算 `D` 时，如果用 Dijkstra，走 `A -> C -> D` 的距离是 `2 + 3 = 5`；而 Prim 根本不管 `A` 到 `C` 之前花了多少钱，只看把 `D` 接上大本营这一根线只要 `3`！

## 两种生成树怎么选

Prim 有两种常见写法。如果图非常稠密（几乎任意两点之间都有边，边数接近 $V^2$），直接用邻接矩阵加普通数组循环找最小边，复杂度是 $O(V^2)$，完全不依赖堆，比需要给 $V^2$ 条边排序的 Kruskal 快得多。如果是稀疏图，配上最小堆和邻接表，复杂度是 $O(E \log V)$，和 Kruskal 旗鼓相当。

## 写代码要注意什么

用最小堆实现 Prim 时，同一个未通网节点可能会因为多条边被放进堆里好几次（比如 `B` 先以 4 入堆，后来又以 1 入堆）。**每次从堆顶弹出节点 `u` 时，第一件事必须是检查 `inMST[u]`**，如果它早就通网了就直接跳过，千万不能把过期的旧边重复算进总造价里。

另外和 Kruskal 一样，循环结束后记得检查拉进阵营的节点总数是不是等于 $V$，防止遇到不连通的图误以为已经建树成功。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: Prim 最小生成树 的时间和空间复杂度分别是多少？**

Prim 最小生成树 的核心时间复杂度为 O(E log V)，空间复杂度为 O(V)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Prim 最小生成树？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Prim 最小生成树？**

从一个起点出发，每次把距离已选集合最近的顶点拉进来，稠密图最小生成树经典解法。在图论算法相关的刷题或工程研发中，当你遇到与 Prim 最小生成树、Prim's MST、prim 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Prim 最小生成树 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Prim 最小生成树 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Prim 最小生成树 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，Prim 最小生成树 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Prim 最小生成树 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

# Prim 最小生成树 (Prim's MST)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/prim?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Prim 最小生成树（Prim's MST）是从一个起点出发，每次把距离已选集合最近的顶点拉进来，稠密图最小生成树经典解法。时间复杂度为 O(E log V)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E log V)` | `O(V)` | `O(E log V)` |

## 一句话建立直觉

**Prim 最小生成树** 属于「图论算法」核心板块。用最通俗的大白话来理解，从一个起点出发，每次把距离已选集合最近的顶点拉进来，稠密图最小生成树经典解法。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **Prim 最小生成树**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(E log V)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「Prim 最小生成树、Prim's MST、prim、普里姆」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **Prim 最小生成树** 来打破性能瓶颈。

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

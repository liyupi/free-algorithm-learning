# 强连通分量（Kosaraju） (Strongly Connected Components)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

强连通分量（Kosaraju）（Strongly Connected Components）是两次 DFS 找出有向图中「任意两点互相可达」的最大子图集合，用于缩点与 2-SAT。时间复杂度为 O(V + E)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

## 一句话建立直觉

**强连通分量（Kosaraju）** 属于「图论算法」核心板块。用最通俗的大白话来理解，两次 DFS 找出有向图中「任意两点互相可达」的最大子图集合，用于缩点与 2-SAT。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **强连通分量（Kosaraju）**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(V + E)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「强连通分量（Kosaraju）、Strongly Connected Components、stronglyConnectedComponents、SCC」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **强连通分量（Kosaraju）** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class Kosaraju:
    def __init__(self, V):
        self.V = V  # 顶点数量
        self.adj = [[] for _ in range(V)]  # 邻接表
        self.transpose = [[] for _ in range(V)]  # 转置图的邻接表
    
    # 添加边
    def add_edge(self, v, w):
        self.adj[v].append(w)
        self.transpose[w].append(v)  # 同时构建转置图
    
    # 第一次DFS，填充顶点完成时间栈
    def fill_order(self, v, visited, stack):
        visited[v] = True
        
        for adj in self.adj[v]:
            if not visited[adj]:
                self.fill_order(adj, visited, stack)
        
        # 当顶点的所有邻接点都处理完后，将其加入栈
        stack.append(v)
    
    # 标准DFS算法
    def dfs(self, v, visited, component):
        visited[v] = True
        component.append(v)
        
        for adj in self.transpose[v]:
            if not visited[adj]:
                self.dfs(adj, visited, component)
    
    # 获取所有强连通分量
    def get_sccs(self):
        stack = []
        
        # 第一步：标记所有顶点为未访问
        visited = [False] * self.V
        
        # 第二步：填充顶点栈
        for i in range(self.V):
            if not visited[i]:
                self.fill_order(i, visited, stack)
        
        # 第三步：重置访问状态
        visited = [False] * self.V
        
        # 第四步：按栈顺序处理顶点
        sccs = []
        while stack:
            v = stack.pop()
            
            if not visited[v]:
                component = []
                self.dfs(v, visited, component)
                sccs.append(component)
        
        return sccs
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 构建图的转置（反向所有边）
function getTranspose(graph) {
  const transpose = {};
  
  // 初始化转置图的所有顶点
  for (const vertex in graph) {
    transpose[vertex] = {};
  }
  
  // 反向所有边
  for (const vertex in graph) {
    const neighbors = graph[vertex];
    for (const neighbor in neighbors) {
      transpose[neighbor][vertex] = 1;
    }
  }
  
  return transpose;
}

// 第一次DFS，记录顶点完成顺序
function dfsFirst(graph, vertex, visited, finishOrder) {
  visited[vertex] = true;
  
  // 遍历当前顶点的所有邻居
  for (const neighbor in graph[vertex]) {
    if (!visited[neighbor]) {
      dfsFirst(graph, neighbor, visited, finishOrder);
    }
  }
  
  // 当顶点处理完成时，将其加入完成顺序
  finishOrder.push(vertex);
}

// 第二次DFS，找出强连通分量
function dfsSecond(graph, vertex, visited, component) {
  visited[vertex] = true;
  component.push(vertex);
  
  // 遍历当前顶点的所有邻居
  for (const neighbor in graph[vertex]) {
    if (!visited[neighbor]) {
      dfsSecond(graph, neighbor, visited, component);
    }
  }
}

// 强连通分量主函数
function stronglyConnectedComponents(graph) {
  // 第一步：对原图进行DFS，记录顶点完成顺序
  const visited = {};
  const finishOrder = [];
  
  // 初始化所有顶点为未访问
  for (const vertex in graph) {
    visited[vertex] = false;
  }
  
  // 对每个未访问的顶点进行DFS
  for (const vertex in graph) {
    if (!visited[vertex]) {
      dfsFirst(graph, vertex, visited, finishOrder);
    }
  }
  
  // 第二步：构建图的转置
  const transposeGraph = getTranspose(graph);
  
  // 第三步：按照完成顺序的逆序，对转置图进行DFS
  // 重置visited状态
  for (const vertex in transposeGraph) {
    visited[vertex] = false;
  }
  
  // 存储所有找到的强连通分量
  const components = [];
  
  // 按照完成顺序的逆序遍历顶点
  for (let i = finishOrder.length - 1; i >= 0; i--) {
    const vertex = finishOrder[i];
    if (!visited[vertex]) {
      // 创建新的强连通分量
      const component = [];
      
      // 对转置图进行DFS，找出一个强连通分量
      dfsSecond(transposeGraph, vertex, visited, component);
      
      // 将找到的强连通分量添加到结果中
      components.push(component);
    }
  }
  
  return components;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Strongly Connected Components
// 构建图的转置（反向所有边）
function getTranspose(graph) {
  const transpose = {};
  
  // 初始化转置图的所有顶点
  for (const vertex in graph) {
    transpose[vertex] = {};
  }
  
  // 反向所有边
  for (const vertex in graph) {
    const neighbors = graph[vertex];
    for (const neighbor in neighbors) {
      transpose[neighbor][vertex] = 1;
    }
  }
  
  return transpose;
}

// 第一次DFS，记录顶点完成顺序
function dfsFirst(graph, vertex, visited, finishOrder) {
  visited[vertex] = true;
  
  // 遍历当前顶点的所有邻居
  for (const neighbor in graph[vertex]) {
    if (!visited[neighbor]) {
      dfsFirst(graph, neighbor, visited, finishOrder);
    }
  }
  
  // 当顶点处理完成时，将其加入完成顺序
  finishOrder.push(vertex);
}

// 第二次DFS，找出强连通分量
function dfsSecond(graph, vertex, visited, component) {
  visited[vertex] = true;
  component.push(vertex);
  
  // 遍历当前顶点的所有邻居
  for (const neighbor in graph[vertex]) {
    if (!visited[neighbor]) {
      dfsSecond(graph, neighbor, visited, component);
    }
  }
}

// 强连通分量主函数
function stronglyConnectedComponents(graph) {
  // 第一步：对原图进行DFS，记录顶点完成顺序
  const visited = {};
  const finishOrder = [];
  
  // 初始化所有顶点为未访问
  for (const vertex in graph) {
    visited[vertex] = false;
  }
  
  // 对每个未访问的顶点进行DFS
  for (const vertex in graph) {
    if (!visited[vertex]) {
      dfsFirst(graph, vertex, visited, finishOrder);
    }
  }
  
  // 第二步：构建图的转置
  const transposeGraph = getTranspose(graph);
  
  // 第三步：按照完成顺序的逆序，对转置图进行DFS
  // 重置visited状态
  for (const vertex in transposeGraph) {
    visited[vertex] = false;
  }
  
  // 存储所有找到的强连通分量
  const components = [];
  
  // 按照完成顺序的逆序遍历顶点
  for (let i = finishOrder.length - 1; i >= 0; i--) {
    const vertex = finishOrder[i];
    if (!visited[vertex]) {
      // 创建新的强连通分量
      const component = [];
      
      // 对转置图进行DFS，找出一个强连通分量
      dfsSecond(transposeGraph, vertex, visited, component);
      
      // 将找到的强连通分量添加到结果中
      components.push(component);
    }
  }
  
  return components;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class Kosaraju {
    private int V;  // 顶点数量
    private List<List<Integer>> adj;  // 邻接表
    private List<List<Integer>> transpose;  // 转置图的邻接表
    
    public Kosaraju(int V) {
        this.V = V;
        adj = new ArrayList<>();
        transpose = new ArrayList<>();
        
        for (int i = 0; i < V; i++) {
            adj.add(new ArrayList<>());
            transpose.add(new ArrayList<>());
        }
    }
    
    // 添加边
    public void addEdge(int v, int w) {
        adj.get(v).add(w);
        transpose.get(w).add(v);  // 同时构建转置图
    }
    
    // 第一次DFS，填充顶点完成时间栈
    private void fillOrder(int v, boolean[] visited, Stack<Integer> stack) {
        visited[v] = true;
        
        for (int adj : adj.get(v)) {
            if (!visited[adj]) {
                fillOrder(adj, visited, stack);
            }
        }
        
        // 当顶点的所有邻接点都处理完后，将其加入栈
        stack.push(v);
    }
    
    // 标准DFS算法
    private void dfs(int v, boolean[] visited, List<Integer> component) {
        visited[v] = true;
        component.add(v);
        
        for (int adj : transpose.get(v)) {
            if (!visited[adj]) {
                dfs(adj, visited, component);
            }
        }
    }
    
    // 打印所有强连通分量
    public List<List<Integer>> getSCCs() {
        Stack<Integer> stack = new Stack<>();
        
        // 第一步：标记所有顶点为未访问
        boolean[] visited = new boolean[V];
        
        // 第二步：填充顶点栈
        for (int i = 0; i < V; i++) {
            if (!visited[i]) {
                fillOrder(i, visited, stack);
            }
        }
        
        // 第三步：重置访问状态
        Arrays.fill(visited, false);
        
        // 第四步：按栈顺序处理顶点
        List<List<Integer>> sccs = new ArrayList<>();
        while (!stack.isEmpty()) {
            int v = stack.pop();
            
            if (!visited[v]) {
                List<Integer> component = new ArrayList<>();
                dfs(v, visited, component);
                sccs.add(component);
            }
        }
        
        return sccs;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <stack>

class Kosaraju {
private:
    int V;  // 顶点数量
    std::vector<std::vector<int>> adj;  // 邻接表
    std::vector<std::vector<int>> transpose;  // 转置图的邻接表
    
    // 第一次DFS，填充顶点完成时间栈
    void fillOrder(int v, std::vector<bool>& visited, std::stack<int>& stack) {
        visited[v] = true;
        
        for (int adj : this->adj[v]) {
            if (!visited[adj]) {
                fillOrder(adj, visited, stack);
            }
        }
        
        // 当顶点的所有邻接点都处理完后，将其加入栈
        stack.push(v);
    }
    
    // 标准DFS算法
    void dfs(int v, std::vector<bool>& visited, std::vector<int>& component) {
        visited[v] = true;
        component.push_back(v);
        
        for (int adj : this->transpose[v]) {
            if (!visited[adj]) {
                dfs(adj, visited, component);
            }
        }
    }
    
public:
    Kosaraju(int V) : V(V) {
        adj.resize(V);
        transpose.resize(V);
    }
    
    // 添加边
    void addEdge(int v, int w) {
        adj[v].push_back(w);
        transpose[w].push_back(v);  // 同时构建转置图
    }
    
    // 获取所有强连通分量
    std::vector<std::vector<int>> getSCCs() {
        std::stack<int> stack;
        
        // 第一步：标记所有顶点为未访问
        std::vector<bool> visited(V, false);
        
        // 第二步：填充顶点栈
        for (int i = 0; i < V; i++) {
            if (!visited[i]) {
                fillOrder(i, visited, stack);
            }
        }
        
        // 第三步：重置访问状态
        std::fill(visited.begin(), visited.end(), false);
        
        // 第四步：按栈顺序处理顶点
        std::vector<std::vector<int>> sccs;
        while (!stack.empty()) {
            int v = stack.top();
            stack.pop();
            
            if (!visited[v]) {
                std::vector<int> component;
                dfs(v, visited, component);
                sccs.push_back(component);
            }
        }
        
        return sccs;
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

type Kosaraju struct {
    V         int     // 顶点数量
    Adj       [][]int // 邻接表
    Transpose [][]int // 转置图的邻接表
}

// 创建一个新的Kosaraju实例
func NewKosaraju(V int) *Kosaraju {
    adj := make([][]int, V)
    transpose := make([][]int, V)
    
    for i := 0; i < V; i++ {
        adj[i] = make([]int, 0)
        transpose[i] = make([]int, 0)
    }
    
    return &Kosaraju{
        V:         V,
        Adj:       adj,
        Transpose: transpose,
    }
}

// 添加边
func (k *Kosaraju) AddEdge(v, w int) {
    k.Adj[v] = append(k.Adj[v], w)
    k.Transpose[w] = append(k.Transpose[w], v) // 同时构建转置图
}

// 第一次DFS，填充顶点完成时间栈
func (k *Kosaraju) fillOrder(v int, visited []bool, stack *[]int) {
    visited[v] = true
    
    for _, adj := range k.Adj[v] {
        if !visited[adj] {
            k.fillOrder(adj, visited, stack)
        }
    }
    
    // 当顶点的所有邻接点都处理完后，将其加入栈
    *stack = append(*stack, v)
}

// 标准DFS算法
func (k *Kosaraju) dfs(v int, visited []bool, component *[]int) {
    visited[v] = true
    *component = append(*component, v)
    
    for _, adj := range k.Transpose[v] {
        if !visited[adj] {
            k.dfs(adj, visited, component)
        }
    }
}

// 获取所有强连通分量
func (k *Kosaraju) GetSCCs() [][]int {
    stack := make([]int, 0)
    
    // 第一步：标记所有顶点为未访问
    visited := make([]bool, k.V)
    
    // 第二步：填充顶点栈
    for i := 0; i < k.V; i++ {
        if !visited[i] {
            k.fillOrder(i, visited, &stack)
        }
    }
    
    // 第三步：重置访问状态
    for i := range visited {
        visited[i] = false
    }
    
    // 第四步：按栈顺序处理顶点
    sccs := make([][]int, 0)
    for len(stack) > 0 {
        // 弹出栈顶元素
        v := stack[len(stack)-1]
        stack = stack[:len(stack)-1]
        
        if !visited[v] {
            component := make([]int, 0)
            k.dfs(v, visited, &component)
            sccs = append(sccs, component)
        }
    }
    
    return sccs
}

func main() {
    g := NewKosaraju(8)
    
    g.AddEdge(0, 1)
    g.AddEdge(1, 2)
    g.AddEdge(1, 3)
    g.AddEdge(2, 0)
    g.AddEdge(2, 3)
    g.AddEdge(3, 4)
    g.AddEdge(4, 5)
    g.AddEdge(4, 7)
    g.AddEdge(5, 6)
    g.AddEdge(6, 4)
    g.AddEdge(6, 7)
    g.AddEdge(7, 5)
    
    sccs := g.GetSCCs()
    
    fmt.Println("强连通分量:")
    for i, scc := range sccs {
        fmt.Printf("SCC %d: ", i+1)
        for _, v := range scc {
            fmt.Printf("%d ", v)
        }
        fmt.Println()
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: 强连通分量（Kosaraju） 的时间和空间复杂度分别是多少？**

强连通分量（Kosaraju） 的核心时间复杂度为 O(V + E)，空间复杂度为 O(V)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 强连通分量（Kosaraju）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 强连通分量（Kosaraju）？**

两次 DFS 找出有向图中「任意两点互相可达」的最大子图集合，用于缩点与 2-SAT。在图论算法相关的刷题或工程研发中，当你遇到与 强连通分量（Kosaraju）、Strongly Connected Components、stronglyConnectedComponents 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，强连通分量（Kosaraju） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 强连通分量（Kosaraju） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 强连通分量（Kosaraju） 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，强连通分量（Kosaraju） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 强连通分量（Kosaraju） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

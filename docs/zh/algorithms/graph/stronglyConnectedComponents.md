# 强连通分量（Kosaraju） (Strongly Connected Components)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

强连通分量（Kosaraju）（Strongly Connected Components）是两次 DFS 找出有向图中「任意两点互相可达」的最大子图集合，用于缩点与 2-SAT。时间复杂度为 O(V + E)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

## 一句话建立直觉

**强连通分量（Kosaraju）**属于「图论算法」核心板块。用最通俗的话来说：两次 DFS 找出有向图中「任意两点互相可达」的最大子图集合，用于缩点与 2-SAT。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **强连通分量（Kosaraju）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(V + E)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「强连通分量（Kosaraju）、Strongly Connected Components、stronglyConnectedComponents、SCC」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **强连通分量（Kosaraju）** 能否把瓶颈降维打击。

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

强连通分量（Kosaraju） 的核心时间复杂度为 O(V + E)，空间复杂度为 O(V)。

**Q: 零基础怎么最快掌握 强连通分量（Kosaraju）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 强连通分量（Kosaraju）？**

两次 DFS 找出有向图中「任意两点互相可达」的最大子图集合，用于缩点与 2-SAT。 遇到 强连通分量（Kosaraju）、Strongly Connected Components、stronglyConnectedComponents 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 强连通分量（Kosaraju） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

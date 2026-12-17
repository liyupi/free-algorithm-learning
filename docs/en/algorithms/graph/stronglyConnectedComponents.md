# Strongly Connected Components (强连通分量（Kosaraju）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Strongly Connected Components — Find maximal mutually reachable subgraphs in a directed graph in linear O(V + E) time via two DFS passes. It runs in O(V + E) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

## Isolating Cycles in a One-Way Network

Suppose Yupi is auditing microservice dependencies. Unlike undirected roads, directed calls are one-way streets. A maximal group of nodes where **every node can reach every other node** in both directions is called a **Strongly Connected Component (SCC)**.

## Why a Single DFS Gets Confused

Picture five services with two cycles, `A -> B -> C -> A` and `D -> E -> D`, joined by a one-way bridge `B -> D`.

Running plain DFS from `A` leaks straight across `B -> D` into `{D, E}`, even though `D` can never return to `A`. Now imagine **reversing every edge** to build the transpose graph $G^T$. Both internal cycles stay intact (just spinning backwards), while the bridge flips to `D -> B`. Starting from `A` on $G^T$ can no longer escape into `{D, E}`!

## Hand-Tracing Kosaraju's Two Passes

**Kosaraju's Algorithm** knows which SCC to visit first by recording **post-order finish times** during a first DFS on the original graph.

1. **Pass 1 (Original graph DFS)**. Start at `A`, walk `A -> B -> C` (finish `C`), backtrack to `B`, walk `B -> D -> E` (finish `E`, then `D`, `B`, `A`). The finish stack from bottom to top is `[C, E, D, B, A]`.
2. **Reverse all edges** into $G^T$ (`A -> C -> B -> A`, `D -> B`, `D <-> E`) and reset `visited`.
3. **Pass 2 (Pop from stack, run DFS on $G^T$)**. Pop `A` and traverse `A -> C -> B`; the flipped edge `D -> B` blocks escape, isolating SCC #1 `{A, C, B}`. Skip visited `B`. Pop `D` and traverse `D -> E` (`B` is already visited), isolating SCC #2 `{D, E}`.

Both passes run in linear $O(V + E)$ time and $O(V + E)$ space.

## Why Engineers Care

Condensing each SCC into a single super-node turns any tangled directed graph into a clean DAG ready for topological sorting or DP. Package managers use it to flag circular imports, and solvers rely on it for 2-SAT problems.

## Common Bugs to Avoid

Always push `u` onto the stack **after** exploring all its neighbors (post-order), never on entry. Wrap Pass 1 in a loop over all vertices in case some nodes are unreachable from node 0, and remember to clear the `visited` array between Pass 1 and Pass 2.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Strongly Connected Components?**

Strongly Connected Components operates in O(V + E) time and O(V) space.

**Q: What is the fastest way for beginners to master Strongly Connected Components?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Strongly Connected Components over alternatives?**

Find maximal mutually reachable subgraphs in a directed graph in linear O(V + E) time via two DFS passes. Inside Graph Algorithms workflows, reach for Strongly Connected Components whenever you see 强连通分量（Kosaraju）, Strongly Connected Components, stronglyConnectedComponents requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Strongly Connected Components?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Strongly Connected Components actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Strongly Connected Components powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Strongly Connected Components?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

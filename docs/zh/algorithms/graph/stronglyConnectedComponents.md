# 强连通分量（Kosaraju） (Strongly Connected Components)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

强连通分量（Kosaraju）（Strongly Connected Components），两次 DFS 找出有向图中「任意两点互相可达」的最大子图集合，用于缩点与 2-SAT。它的典型时间复杂度为 O(V + E)，空间复杂度为 O(V)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

## 揪出单行道的循环圈子

鱼皮在排查公司微服务之间的调用依赖。在无向图里，只要 `A` 连着 `B`，两边天然就能互通；可微服务调用是有方向的单行道，`A` 能调 `B`，`B` 未必能调回 `A`。

如果有一群服务，里面**任意两个节点之间都能顺着箭头互相到达**，我们就把这个极大互达圈子叫做一个「强连通分量（SCC）」。比如 `A -> B -> C -> A` 就是一个 3 节点循环依赖圈。

怎么在一次线性扫描量级里，把整张有向图的所有强连通分量干干净净拆出来？Kosaraju 算法靠「正图一遍 DFS + 反图一遍 DFS」两板斧就能搞定。

## 为什么直接搜行不通

假设图里有 5 个服务，左边 `A -> B -> C -> A` 围成一个环，右边 `D -> E -> D` 围成另一个环，中间只有一条单向桥 `B -> D` 从左边指向右边。

如果你直接在原图从 `A` 出发跑普通 DFS，它会顺着 `A -> B -> D -> E` 一溜烟冲到右边，把 `{A, B, C}` 和 `{D, E}` 混成一锅粥，压根分不清 `D` 和 `E` 根本回不到 `A`！

那换个脑筋呢？如果我们把图里**所有箭头全部掉头反转**，得到反图 $G^T$，奇迹就发生了。原来成环的 `A -> B -> C -> A` 反转后依然是个环，只是顺时针变逆时针；可那条跨圈单行道 `B -> D` 反转后变成了 `D -> B`！

这意味着在反图里，只要你从上游圈子 `{A, B, C}` 出发，走到边上会被反过来的箭头 `D -> B` 挡住，再也串不到 `{D, E}` 里去了！

## 两趟深搜手算演练

问题只剩一个，在反图里应该先从哪个节点开始搜，才保证每次都从「出不去的上游圈子」下手？Kosaraju 给出了精准答案，**先在原图跑一趟 DFS，按每个节点「彻底结束回溯」的顺序压栈**，最后出栈顺序就是反图的起点顺序！

拿上面 5 节点图（`A -> B -> C -> A`、`B -> D`、`D -> E -> D`）亲自走一遍。

1. **第 1 趟（原图 DFS 记结束栈）**，从 `A` 出发走 `A -> B -> C`，`C` 的邻居 `A` 访问过了，`C` 结束入栈 `[C]`。退回 `B`，继续走 `B -> D -> E`，`E` 结束入栈 `[C, E]`，接着 `D`、`B`、`A` 依次结束入栈。最终栈底到栈顶是 `[C, E, D, B, A]`。
2. **翻转全部有向边**，得到反图 `A -> C -> B -> A`、`D -> B`、`D <-> E`，并清空访问标记。
3. **第 2 趟（按栈顶弹出顺序在反图跑 DFS）**。先弹出栈顶 `A`，在反图里顺着走 `A -> C -> B`，跨圈边已经反向挡住了去路，搜不动了！精准拆出第 1 个强连通分量 `{A, C, B}`。
4. 继续弹栈，`B` 访问过了跳过；弹出 `D`（没访问过），在反图里走 `D -> E`，`D -> B` 撞上已访问的 `B` 被拦住，精准拆出第 2 个强连通分量 `{D, E}`。剩下 `E`、`C` 都访问过了，结束！

两趟 DFS 加一次建反图，总时间复杂度只要 $O(V + E)$，空间复杂度 $O(V + E)$。

## 真实工程用在哪

找出所有强连通分量后，工程上最常用的后续操作叫「缩点」，也就是把每个循环小圈子捏成 1 个超级节点，原本带环的复杂有向图瞬间变成干净的有向无环图（DAG），就能接着做拓扑排序或者 DP 了。代码依赖循环检测、编译器优化、逻辑推理 2-SAT 问题全靠这套底座。

## 几个容易踩的坑

头号大坑是在第 1 趟 DFS 里记错了入栈时机。必须把 `stack.push(u)` 放在递归遍历完所有邻居**之后**（后序结束时间），千万不能刚进节点就压栈，否则反图起点顺序全乱。

另外两个常见疏漏，一是第 1 趟 DFS 外层必须循环检查所有未访问节点，防止图里有多个起点；二是两趟 DFS 之间别忘了清空 `visited` 数组，不然第 2 趟什么都搜不出来。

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

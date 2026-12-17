# 深度优先搜索（DFS） (Depth-First Search (DFS))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

深度优先搜索（DFS）（Depth-First Search (DFS)），一条路走到黑再回头探索分支，岛屿数量、连通分量、环检测与回溯算法的基石。它的典型时间复杂度为 O(V + E)，空间复杂度为 O(V)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

## 拿一支粉笔走老胡同

假设鱼皮去逛一片错综复杂的老胡同迷宫，手里只带了一支粉笔。怎么走才能把所有连通的巷子全部摸透，还不至于在里面绕死圈？

最自然的走法特别简单。每走到一个岔路口，先在墙上画个记号表示来过了，然后挑一条没走过的巷子闷头一直往深处钻。

如果前面变成死胡同，或者碰上画过记号的老路口，就原路退回上一个岔路口，换下一条还没试过的岔路继续钻。等退回起点且所有岔路都走遍时，整片区域就探索完了。

这套「不撞南墙不回头，撞了墙退一步换条路」的走法，就是深度优先搜索（DFS）。

## 为什么必须记走过的路

如果图是一棵树，往深处走永远不会兜回原点。可一旦图里存在环路（比如 4 条胡同围成一个井字），你不拿粉笔画记号（也就是代码里的 `visited` 集合），程序就会在环里一圈又一圈原地打转，直到把调用栈撑爆报错。

## 五节点手算探索轨迹

我们拿一张带环的 5 节点无向图演练一遍。节点是 `A`、`B`、`C`、`D`、`E`，相连关系按字母顺序排好，`A` 连着 `B` 和 `C`，`B` 连着 `A`、`D`、`E`，`C` 连着 `A` 和 `E`，`D` 只连着 `B`，`E` 连着 `B` 和 `C`。

从 `A` 出发执行 DFS，一步步看轨迹怎么走。

1. 访问 `A`，标记已走过 `{A}`。看第一个邻居 `B` 没走过，直接钻进 `B`。
2. 访问 `B`，标记 `{A, B}`。邻居 `A` 已经走过跳过，下一个邻居 `D` 没走过，钻进 `D`。
3. 访问 `D`，标记 `{A, B, D}`。`D` 的唯一邻居 `B` 走过了，碰到死胡同，退回 `B`。
4. 回到 `B`，继续看下一个没走过的邻居 `E`，钻进 `E`。
5. 访问 `E`，标记 `{A, B, D, E}`。跳过 `B`，钻进没走过的邻居 `C`。
6. 访问 `C`，标记 `{A, B, D, E, C}`。`C` 的邻居 `A` 和 `E` 都走过了，一路原路退回 `E`、`B`、`A`。
7. 回到 `A`，检查第二个邻居 `C`，发现早就标过记号了，直接跳过，搜索结束。

最终访问顺序是 `A -> B -> D -> E -> C`。每个节点只访问 1 次，每条边最多检查 2 次，时间复杂度 $O(V + E)$，空间复杂度 $O(V)$。

## 深搜和广搜怎么选

DFS 的代码写起来极其精炼，天生擅长解决「能不能连通」「有没有环」「列出所有可行方案（回溯）」「拓扑排序」「岛屿数量」这类问题，而且在树很宽的时候比 BFS 省内存得多。

不过有个硬限制一定要记牢，**无权图求最短路径千万别用 DFS**！你看刚才 `A` 到 `C` 明明一步直达，DFS 却绕了 `A -> B -> E -> C` 整整 3 步。找最少步数，得交给一层层往外扩的 BFS。

## 实战容易踩的坑

第一个坑是遇到非连通图。如果图拆成了好几个互不相连的孤岛，只从 0 号点启动一次 DFS 会漏掉其他岛屿。正确做法是在外层套一个遍历所有节点的循环，遇到没访问过的点就新开一轮 DFS。

第二个坑是爆栈风险。递归写 DFS 虽然爽，但如果输入是一条 10 万个节点连成的长链，递归深度直接超过系统调用栈上限。工程里处理超大图时，要老老实实用显式栈（`stack`）改成迭代写法。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict

class DFSGraphTraversal:
    def __init__(self):
        # 邻接表表示的图
        self.graph = defaultdict(list)
    
    # 添加顶点
    def add_vertex(self, vertex):
        if vertex not in self.graph:
            self.graph[vertex] = []
    
    # 添加边
    def add_edge(self, v1, v2):
        if v1 not in self.graph:
            self.add_vertex(v1)
        if v2 not in self.graph:
            self.add_vertex(v2)
        
        self.graph[v1].append(v2)
        # 对于无向图，需要添加反向边
        # self.graph[v2].append(v1)
    
    # DFS遍历（递归实现）
    def dfs(self, start_vertex):
        if start_vertex not in self.graph:
            print("起始顶点不存在")
            return
        
        # 记录已访问的顶点
        visited = set()
        
        # 调用递归DFS辅助函数
        self._dfs_recursive(start_vertex, visited)
        print()
    
    # 递归DFS辅助函数
    def _dfs_recursive(self, vertex, visited):
        # 标记顶点为已访问
        visited.add(vertex)
        print(vertex, end=" ")
        
        # 获取当前顶点的所有邻接顶点
        neighbors = self.graph.get(vertex, [])
        
        # 对每个未访问的邻接顶点，递归执行DFS
        for neighbor in neighbors:
            if neighbor not in visited:
                self._dfs_recursive(neighbor, visited)
    
    # DFS遍历（非递归实现，使用栈）
    def dfs_iterative(self, start_vertex):
        if start_vertex not in self.graph:
            print("起始顶点不存在")
            return
        
        # 记录已访问的顶点
        visited = set()
        # 栈用于DFS
        stack = []
        
        # 将起始顶点入栈
        stack.append(start_vertex)
        
        while stack:
            # 出栈
            current_vertex = stack.pop()
            
            # 如果当前顶点未访问，则访问
            if current_vertex not in visited:
                visited.add(current_vertex)
                print(current_vertex, end=" ")
                
                # 获取当前顶点的所有邻接顶点
                neighbors = self.graph.get(current_vertex, [])
                
                # 将未访问的邻接顶点入栈（逆序，以保持与递归DFS相同的访问顺序）
                for neighbor in reversed(neighbors):
                    if neighbor not in visited:
                        stack.append(neighbor)
        print()
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function dfs(graph, startNode) {
  const visited = new Array(graph.length).fill(false);
  const stack = [];
  const result = [];
  
  // 将起始节点加入栈
  stack.push(startNode);
  
  while (stack.length > 0) {
    // 从栈中弹出一个节点
    const current = stack.pop();
    
    // 如果节点已访问，则跳过
    if (visited[current]) continue;
    
    // 标记为已访问并加入结果
    visited[current] = true;
    result.push(current);
    
    // 获取邻居节点
    const neighbors = graph[current] || [];
    
    // 反向遍历邻居节点以保持与递归版本相同的顺序
    for (let i = neighbors.length - 1; i >= 0; i--) {
      const neighbor = neighbors[i];
      if (!visited[neighbor]) {
        stack.push(neighbor);
      }
    }
  }
  
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Depth-First Search (DFS)
function dfs(graph, startNode) {
  const visited = new Array(graph.length).fill(false);
  const stack = [];
  const result = [];
  
  // 将起始节点加入栈
  stack.push(startNode);
  
  while (stack.length > 0) {
    // 从栈中弹出一个节点
    const current = stack.pop();
    
    // 如果节点已访问，则跳过
    if (visited[current]) continue;
    
    // 标记为已访问并加入结果
    visited[current] = true;
    result.push(current);
    
    // 获取邻居节点
    const neighbors = graph[current] || [];
    
    // 反向遍历邻居节点以保持与递归版本相同的顺序
    for (let i = neighbors.length - 1; i >= 0; i--) {
      const neighbor = neighbors[i];
      if (!visited[neighbor]) {
        stack.push(neighbor);
      }
    }
  }
  
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DFSGraphTraversal {
    // 邻接表表示的图
    private Map<Integer, List<Integer>> graph;
    
    public DFSGraphTraversal() {
        graph = new HashMap<>();
    }
    
    // 添加顶点
    public void addVertex(int vertex) {
        if (!graph.containsKey(vertex)) {
            graph.put(vertex, new ArrayList<>());
        }
    }
    
    // 添加边
    public void addEdge(int v1, int v2) {
        if (!graph.containsKey(v1)) {
            addVertex(v1);
        }
        if (!graph.containsKey(v2)) {
            addVertex(v2);
        }
        graph.get(v1).add(v2);
        // 对于无向图，需要添加反向边
        // graph.get(v2).add(v1);
    }
    
    // DFS遍历（递归实现）
    public void dfs(int startVertex) {
        if (!graph.containsKey(startVertex)) {
            System.out.println("起始顶点不存在");
            return;
        }
        
        // 记录已访问的顶点
        Set<Integer> visited = new HashSet<>();
        
        // 调用递归DFS辅助函数
        dfsRecursive(startVertex, visited);
    }
    
    // 递归DFS辅助函数
    private void dfsRecursive(int vertex, Set<Integer> visited) {
        // 标记顶点为已访问
        visited.add(vertex);
        System.out.print(vertex + " ");
        
        // 获取当前顶点的所有邻接顶点
        List<Integer> neighbors = graph.getOrDefault(vertex, new ArrayList<>());
        
        // 对每个未访问的邻接顶点，递归执行DFS
        for (int neighbor : neighbors) {
            if (!visited.contains(neighbor)) {
                dfsRecursive(neighbor, visited);
            }
        }
    }
    
    // DFS遍历（非递归实现，使用栈）
    public void dfsIterative(int startVertex) {
        if (!graph.containsKey(startVertex)) {
            System.out.println("起始顶点不存在");
            return;
        }
        
        // 记录已访问的顶点
        Set<Integer> visited = new HashSet<>();
        // 栈用于DFS
        Stack<Integer> stack = new Stack<>();
        
        // 将起始顶点入栈
        stack.push(startVertex);
        
        while (!stack.isEmpty()) {
            // 出栈
            int currentVertex = stack.pop();
            
            // 如果当前顶点未访问，则访问
            if (!visited.contains(currentVertex)) {
                visited.add(currentVertex);
                System.out.print(currentVertex + " ");
                
                // 获取当前顶点的所有邻接顶点
                List<Integer> neighbors = graph.getOrDefault(currentVertex, new ArrayList<>());
                
                // 将未访问的邻接顶点入栈（逆序，以保持与递归DFS相同的访问顺序）
                for (int i = neighbors.size() - 1; i >= 0; i--) {
                    int neighbor = neighbors.get(i);
                    if (!visited.contains(neighbor)) {
                        stack.push(neighbor);
                    }
                }
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <unordered_map>
#include <unordered_set>
#include <vector>
#include <stack>

class DFSGraphTraversal {
private:
    // 邻接表表示的图
    std::unordered_map<int, std::vector<int>> graph;

    // 递归DFS辅助函数
    void dfsRecursive(int vertex, std::unordered_set<int>& visited) {
        // 标记顶点为已访问
        visited.insert(vertex);
        std::cout << vertex << " ";
        
        // 获取当前顶点的所有邻接顶点
        std::vector<int> neighbors;
        if (graph.find(vertex) != graph.end()) {
            neighbors = graph[vertex];
        }
        
        // 对每个未访问的邻接顶点，递归执行DFS
        for (int neighbor : neighbors) {
            if (visited.find(neighbor) == visited.end()) {
                dfsRecursive(neighbor, visited);
            }
        }
    }

public:
    // 添加顶点
    void addVertex(int vertex) {
        if (graph.find(vertex) == graph.end()) {
            graph[vertex] = std::vector<int>();
        }
    }
    
    // 添加边
    void addEdge(int v1, int v2) {
        if (graph.find(v1) == graph.end()) {
            addVertex(v1);
        }
        if (graph.find(v2) == graph.end()) {
            addVertex(v2);
        }
        
        graph[v1].push_back(v2);
        // 对于无向图，需要添加反向边
        // graph[v2].push_back(v1);
    }
    
    // DFS遍历（递归实现）
    void dfs(int startVertex) {
        if (graph.find(startVertex) == graph.end()) {
            std::cout << "起始顶点不存在" << std::endl;
            return;
        }
        
        // 记录已访问的顶点
        std::unordered_set<int> visited;
        
        // 调用递归DFS辅助函数
        dfsRecursive(startVertex, visited);
        std::cout << std::endl;
    }
    
    // DFS遍历（非递归实现，使用栈）
    void dfsIterative(int startVertex) {
        if (graph.find(startVertex) == graph.end()) {
            std::cout << "起始顶点不存在" << std::endl;
            return;
        }
        
        // 记录已访问的顶点
        std::unordered_set<int> visited;
        // 栈用于DFS
        std::stack<int> stack;
        
        // 将起始顶点入栈
        stack.push(startVertex);
        
        while (!stack.empty()) {
            // 出栈
            int currentVertex = stack.top();
            stack.pop();
            
            // 如果当前顶点未访问，则访问
            if (visited.find(currentVertex) == visited.end()) {
                visited.insert(currentVertex);
                std::cout << currentVertex << " ";
                
                // 获取当前顶点的所有邻接顶点
                std::vector<int> neighbors;
                if (graph.find(currentVertex) != graph.end()) {
                    neighbors = graph[currentVertex];
                }
                
                // 将未访问的邻接顶点入栈（逆序，以保持与递归DFS相同的访问顺序）
                for (int i = neighbors.size() - 1; i >= 0; i--) {
                    int neighbor = neighbors[i];
                    if (visited.find(neighbor) == visited.end()) {
                        stack.push(neighbor);
                    }
                }
            }
        }
        std::cout << std::endl;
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

type DFSGraphTraversal struct {
    // 邻接表表示的图
    graph map[int][]int
}

func NewDFSGraphTraversal() *DFSGraphTraversal {
    return &DFSGraphTraversal{
        graph: make(map[int][]int),
    }
}

// 添加顶点
func (d *DFSGraphTraversal) AddVertex(vertex int) {
    if _, exists := d.graph[vertex]; !exists {
        d.graph[vertex] = []int{}
    }
}

// 添加边
func (d *DFSGraphTraversal) AddEdge(v1, v2 int) {
    if _, exists := d.graph[v1]; !exists {
        d.AddVertex(v1)
    }
    if _, exists := d.graph[v2]; !exists {
        d.AddVertex(v2)
    }
    
    d.graph[v1] = append(d.graph[v1], v2)
    // 对于无向图，需要添加反向边
    // d.graph[v2] = append(d.graph[v2], v1)
}

// DFS遍历（递归实现）
func (d *DFSGraphTraversal) DFS(startVertex int) {
    if _, exists := d.graph[startVertex]; !exists {
        fmt.Println("起始顶点不存在")
        return
    }
    
    // 记录已访问的顶点
    visited := make(map[int]bool)
    
    // 调用递归DFS辅助函数
    d.dfsRecursive(startVertex, visited)
    fmt.Println()
}

// 递归DFS辅助函数
func (d *DFSGraphTraversal) dfsRecursive(vertex int, visited map[int]bool) {
    // 标记顶点为已访问
    visited[vertex] = true
    fmt.Printf("%d ", vertex)
    
    // 获取当前顶点的所有邻接顶点
    neighbors := d.graph[vertex]
    
    // 对每个未访问的邻接顶点，递归执行DFS
    for _, neighbor := range neighbors {
        if !visited[neighbor] {
            d.dfsRecursive(neighbor, visited)
        }
    }
}

// DFS遍历（非递归实现，使用栈）
func (d *DFSGraphTraversal) DFSIterative(startVertex int) {
    if _, exists := d.graph[startVertex]; !exists {
        fmt.Println("起始顶点不存在")
        return
    }
    
    // 记录已访问的顶点
    visited := make(map[int]bool)
    // 栈用于DFS
    var stack []int
    
    // 将起始顶点入栈
    stack = append(stack, startVertex)
    
    for len(stack) > 0 {
        // 出栈
        n := len(stack)
        currentVertex := stack[n-1]
        stack = stack[:n-1]
        
        // 如果当前顶点未访问，则访问
        if !visited[currentVertex] {
            visited[currentVertex] = true
            fmt.Printf("%d ", currentVertex)
            
            // 获取当前顶点的所有邻接顶点
            neighbors := d.graph[currentVertex]
            
            // 将未访问的邻接顶点入栈（逆序，以保持与递归DFS相同的访问顺序）
            for i := len(neighbors) - 1; i >= 0; i-- {
                neighbor := neighbors[i]
                if !visited[neighbor] {
                    stack = append(stack, neighbor)
                }
            }
        }
    }
    fmt.Println()
}
```

</details>

## 常见问题 (FAQ)

**Q: 深度优先搜索（DFS） 的时间和空间复杂度分别是多少？**

深度优先搜索（DFS） 的核心时间复杂度为 O(V + E)，空间复杂度为 O(V)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 深度优先搜索（DFS）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 深度优先搜索（DFS）？**

一条路走到黑再回头探索分支，岛屿数量、连通分量、环检测与回溯算法的基石。在图论算法相关的刷题或工程研发中，当你遇到与 深度优先搜索（DFS）、Depth-First Search (DFS)、dfs 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，深度优先搜索（DFS） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 深度优先搜索（DFS） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 深度优先搜索（DFS） 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，深度优先搜索（DFS） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 深度优先搜索（DFS） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

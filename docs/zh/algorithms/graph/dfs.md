# 深度优先搜索（DFS） (Depth-First Search (DFS))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

深度优先搜索（DFS）（Depth-First Search (DFS)）是一条路走到黑再回头探索分支，岛屿数量、连通分量、环检测与回溯算法的基石。时间复杂度为 O(V + E)，空间复杂度为 O(V)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

## 一句话建立直觉

**深度优先搜索（DFS）**属于「图论算法」核心板块。用最通俗的话来说：一条路走到黑再回头探索分支，岛屿数量、连通分量、环检测与回溯算法的基石。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **深度优先搜索（DFS）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(V + E)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「深度优先搜索（DFS）、Depth-First Search (DFS)、dfs、深搜」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **深度优先搜索（DFS）** 能否把瓶颈降维打击。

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

深度优先搜索（DFS） 的核心时间复杂度为 O(V + E)，空间复杂度为 O(V)。

**Q: 零基础怎么最快掌握 深度优先搜索（DFS）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 深度优先搜索（DFS）？**

一条路走到黑再回头探索分支，岛屿数量、连通分量、环检测与回溯算法的基石。 遇到 深度优先搜索（DFS）、Depth-First Search (DFS)、dfs 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 深度优先搜索（DFS） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

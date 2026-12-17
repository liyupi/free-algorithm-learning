# Depth-First Search (DFS) (深度优先搜索（DFS）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Depth-First Search (DFS) — Dive along each branch before backtracking — foundational for islands, cycles, and topological sort. It runs in O(V + E) time and O(V) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V + E)` | `O(V)` | `O(V + E)` |

## Exploring Alleys with a Piece of Chalk

Suppose Yupi wanders into a maze of winding old alleys carrying only a piece of chalk. At every intersection, he marks the wall as visited, picks an unexplored alley, and walks as deep as it goes.

Whenever he hits a dead end or sees a chalk mark, he steps back to the previous intersection and tries the next unvisited branch until every reachable alley is explored. That dive-deep-then-backtrack strategy is **Depth-First Search (DFS)**.

## Why Tracking Visited Nodes Matters

On a tree, walking forward never loops back. Once a graph contains cycles, skipping a `visited` set causes DFS to spin around a loop forever until it triggers a stack overflow.

## Tracing a 5-Node Graph by Hand

Consider an undirected graph with adjacency lists sorted alphabetically, where `A` connects to `[B, C]`, `B` to `[A, D, E]`, `C` to `[A, E]`, `D` to `[B]`, and `E` to `[B, C]`. Start DFS at `A`.

1. Visit `A`, mark `{A}`, dive into `B`.
2. Visit `B`, mark `{A, B}`, skip `A`, dive into `D`.
3. Visit `D`, mark `{A, B, D}`. Only neighbor `B` is visited, so backtrack to `B`.
4. From `B`, dive into `E`, mark `{A, B, D, E}`.
5. From `E`, skip `B`, dive into `C`, mark `{A, B, D, E, C}`. Both `A` and `E` are visited, so backtrack through `E` and `B` back to `A`.
6. Back at `A`, neighbor `C` is already marked, completing the traversal.

The visit order is `A -> B -> D -> E -> C`. Each vertex is visited once and each edge is inspected at most twice, yielding $O(V + E)$ time and $O(V)$ space.

## DFS vs BFS in Practice

DFS excels at connectivity checks, cycle detection, topological sorting, island counting, and exhaustive backtracking. However, never trust plain DFS for shortest paths in unweighted graphs. Notice DFS reached `C` via `A -> B -> E -> C` (3 hops) even though `A -> C` is 1 hop away. Use BFS whenever minimum step count matters.

## Pitfalls to Watch For

If a graph has disconnected components, wrap DFS inside an outer loop over every unvisited vertex so isolated islands are not missed. On massive graphs where a chain can reach $10^5$ nodes deep, replace recursion with an explicit stack to prevent stack overflow errors.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Depth-First Search (DFS)?**

Depth-First Search (DFS) operates in O(V + E) time and O(V) space.

**Q: What is the fastest way for beginners to master Depth-First Search (DFS)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Depth-First Search (DFS) over alternatives?**

Dive along each branch before backtracking — foundational for islands, cycles, and topological sort. Inside Graph Algorithms workflows, reach for Depth-First Search (DFS) whenever you see 深度优先搜索（DFS）, Depth-First Search (DFS), dfs requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Depth-First Search (DFS)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Depth-First Search (DFS) actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Depth-First Search (DFS) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Depth-First Search (DFS)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

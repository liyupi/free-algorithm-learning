# Floyd-Warshall (Floyd-Warshall 全源最短路)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Floyd-Warshall — A crisp 5-line 3D DP computing shortest distances between every pair of vertices simultaneously. It runs in O(V³) time and O(V²) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V³)` | `O(V²)` | `O(V³)` |

## Intuition First

**Floyd-Warshall** is a foundational pillar of **Graph Algorithms**. In plain English: A crisp 5-line 3D DP computing shortest distances between every pair of vertices simultaneously.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(V³)` | Core asymptotic runtime |
| Space | `O(V²)` | Auxiliary buffers or recursion call stack |


## When to Reach for Floyd-Warshall

Whenever a problem mentions cues like Floyd-Warshall 全源最短路, Floyd-Warshall, floydWarshall, 多源最短路, or your brute-force draft risks Time Limit Exceeded, check whether **Floyd-Warshall** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def floyd_warshall(graph):
    # 创建图的副本避免修改原始数据
    adjacency_matrix = [row[:] for row in graph]
    vertex_count = len(adjacency_matrix)
    
    # 初始化距离矩阵和路径记录矩阵
    dist = [[x for x in row] for row in adjacency_matrix]
    next_node = [[j if i != j and adjacency_matrix[i][j] < float('inf') else None 
                 for j in range(vertex_count)] for i in range(vertex_count)]
    
    # Floyd-Warshall算法的核心部分 - 三重循环
    for k in range(vertex_count):
        for i in range(vertex_count):
            for j in range(vertex_count):
                if dist[i][k] != float('inf') and dist[k][j] != float('inf'):
                    new_dist = dist[i][k] + dist[k][j]
                    if new_dist < dist[i][j]:
                        dist[i][j] = new_dist
                        next_node[i][j] = next_node[i][k]
    
    # 检测负权环
    has_negative_cycle = False
    for i in range(vertex_count):
        if dist[i][i] < 0:
            has_negative_cycle = True
            break
    
    return {'dist': dist, 'next': next_node, 'has_negative_cycle': has_negative_cycle}
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function floydWarshall(graph) {
  // 创建图的副本避免修改原始数据
  const adjacencyMatrix = JSON.parse(JSON.stringify(graph));
  const vertexCount = adjacencyMatrix.length;
  
  // 初始化距离矩阵和路径记录矩阵
  const dist = Array(vertexCount);
  const next = Array(vertexCount);
  
  // 初始化两个矩阵
  for (let i = 0; i < vertexCount; i++) {
    dist[i] = Array(vertexCount);
    next[i] = Array(vertexCount);
    for (let j = 0; j < vertexCount; j++) {
      dist[i][j] = adjacencyMatrix[i][j];
      if (i !== j && adjacencyMatrix[i][j] < Infinity) {
        next[i][j] = j; // 直接连接时，下一个节点就是目标节点
      } else {
        next[i][j] = null; // 没有路径或是自环
      }
    }
  }
  
  // 收集算法执行步骤（用于可视化）
  const steps = [];
  
  // 记录初始状态
  steps.push({
    adjacencyMatrix: JSON.parse(JSON.stringify(adjacencyMatrix)),
    dist: JSON.parse(JSON.stringify(dist)),
    next: JSON.parse(JSON.stringify(next)),
    vertexCount,
    description: "初始化：准备开始Floyd-Warshall全源最短路径算法",
    type: "initialization"
  });
  
  // Floyd-Warshall算法的核心部分 - 三重循环
  for (let k = 0; k < vertexCount; k++) {         // 外层循环：枚举所有可能的中间节点k
    // 记录k迭代开始
    steps.push({
      dist: JSON.parse(JSON.stringify(dist)),
      next: JSON.parse(JSON.stringify(next)),
      k,
      description: `开始第${k+1}轮迭代，通过顶点[${k}]作为中间节点更新最短路径`,
      type: "k-iteration-start"
    });
    
    for (let i = 0; i < vertexCount; i++) {       // 中层循环：枚举所有可能的起点i
      for (let j = 0; j < vertexCount; j++) {     // 内层循环：枚举所有可能的终点j
        // 只有当两个距离都不是无穷大时才考虑更新
        if (dist[i][k] !== Infinity && dist[k][j] !== Infinity) {
          // 计算通过顶点k的新路径长度
          const newDist = dist[i][k] + dist[k][j];
          
          // 记录检查路径的步骤
          steps.push({
            dist: JSON.parse(JSON.stringify(dist)),
            next: JSON.parse(JSON.stringify(next)),
            k, i, j,
            current: [i, j],
            intermediate: k,
            newDist,
            currentDist: dist[i][j],
            description: `检查从[${i}]到[${j}]经过[${k}]的路径，新距离: ${newDist}，当前距离: ${
              dist[i][j] === Infinity ? "∞" : dist[i][j]
            }`,
            type: "check-path"
          });
          
          // 如果找到更短的路径，更新距离和路径
          if (newDist < dist[i][j]) {
            const oldDist = dist[i][j];
            dist[i][j] = newDist;
            next[i][j] = next[i][k]; // 更新路径记录
            
            // 记录更新距离的步骤
            steps.push({
              dist: JSON.parse(JSON.stringify(dist)),
              next: JSON.parse(JSON.stringify(next)),
              k, i, j,
              current: [i, j],
              intermediate: k,
              oldDist,
              newDist,
              description: `更新从[${i}]到[${j}]的最短路径，经过[${k}]，距离从${
                oldDist === Infinity ? "∞" : oldDist
              }更新为${newDist}`,
              type: "update-distance"
            });
          }
        }
      }
    }
    
    // 记录k迭代完成
    steps.push({
      dist: JSON.parse(JSON.stringify(dist)),
      next: JSON.parse(JSON.stringify(next)),
      k,
      description: `完成第${k+1}轮迭代，已更新所有通过顶点[${k}]的最短路径`,
      type: "k-iteration-complete"
    });
  }
  
  // 检测负权环 - 对角线上出现负值表示存在负权环
  let hasNegativeCycle = false;
  let negativeCycleVertex = null;
  
  // 记录开始检测负权环
  steps.push({
    dist: JSON.parse(JSON.stringify(dist)),
    next: JSON.parse(JSON.stringify(next)),
    description: "检测是否存在负权环...",
    type: "negative-cycle-check-start"
  });
  
  for (let i = 0; i < vertexCount; i++) {
    if (dist[i][i] < 0) {
      hasNegativeCycle = true;
      negativeCycleVertex = i;
      
      // 记录发现负权环
      steps.push({
        dist: JSON.parse(JSON.stringify(dist)),
        next: JSON.parse(JSON.stringify(next)),
        negativeCycleFound: true,
        negativeCycleVertex: i,
        description: `发现负权环! 顶点[${i}]到自身的距离为负值: ${dist[i][i]}`,
        type: "negative-cycle-found"
      });
      
      break;
    }
  }
  
  // 如果没有找到负权环，记录算法完成状态
  if (!hasNegativeCycle) {
    steps.push({
      dist: JSON.parse(JSON.stringify(dist)),
      next: JSON.parse(JSON.stringify(next)),
      description: "Floyd-Warshall算法完成，已找到所有顶点对之间的最短路径",
      type: "complete"
    });
  }
  
  // 辅助函数：重建从起点到目标节点的路径
  function reconstructPath(source, target) {
    if (next[source][target] === null) {
      return []; // 没有路径
    }
    
    const path = [source];
    let current = source;
    
    while (current !== target) {
      current = next[current][target];
      if (current === null) {
        return []; // 路径中断
      }
      path.push(current);
    }
    
    return path;
  }
  
  // 构建所有顶点对之间的最短路径
  const paths = {};
  if (!hasNegativeCycle) {
    for (let i = 0; i < vertexCount; i++) {
      paths[i] = {};
      for (let j = 0; j < vertexCount; j++) {
        if (i !== j) {
          paths[i][j] = reconstructPath(i, j);
        }
      }
    }
  }
  
  // 返回结果，包含所有步骤、距离矩阵、路径等信息
  return {
    steps,
    distances: dist,
    next,
    paths,
    hasNegativeCycle,
    negativeCycleVertex
  };
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Floyd-Warshall
function floydWarshall(graph) {
  // 创建图的副本避免修改原始数据
  const adjacencyMatrix = JSON.parse(JSON.stringify(graph));
  const vertexCount = adjacencyMatrix.length;
  
  // 初始化距离矩阵和路径记录矩阵
  const dist = Array(vertexCount);
  const next = Array(vertexCount);
  
  // 初始化两个矩阵
  for (let i = 0; i < vertexCount; i++) {
    dist[i] = Array(vertexCount);
    next[i] = Array(vertexCount);
    for (let j = 0; j < vertexCount; j++) {
      dist[i][j] = adjacencyMatrix[i][j];
      if (i !== j && adjacencyMatrix[i][j] < Infinity) {
        next[i][j] = j; // 直接连接时，下一个节点就是目标节点
      } else {
        next[i][j] = null; // 没有路径或是自环
      }
    }
  }
  
  // 收集算法执行步骤（用于可视化）
  const steps = [];
  
  // 记录初始状态
  steps.push({
    adjacencyMatrix: JSON.parse(JSON.stringify(adjacencyMatrix)),
    dist: JSON.parse(JSON.stringify(dist)),
    next: JSON.parse(JSON.stringify(next)),
    vertexCount,
    description: "初始化：准备开始Floyd-Warshall全源最短路径算法",
    type: "initialization"
  });
  
  // Floyd-Warshall算法的核心部分 - 三重循环
  for (let k = 0; k < vertexCount; k++) {         // 外层循环：枚举所有可能的中间节点k
    // 记录k迭代开始
    steps.push({
      dist: JSON.parse(JSON.stringify(dist)),
      next: JSON.parse(JSON.stringify(next)),
      k,
      description: `开始第${k+1}轮迭代，通过顶点[${k}]作为中间节点更新最短路径`,
      type: "k-iteration-start"
    });
    
    for (let i = 0; i < vertexCount; i++) {       // 中层循环：枚举所有可能的起点i
      for (let j = 0; j < vertexCount; j++) {     // 内层循环：枚举所有可能的终点j
        // 只有当两个距离都不是无穷大时才考虑更新
        if (dist[i][k] !== Infinity && dist[k][j] !== Infinity) {
          // 计算通过顶点k的新路径长度
          const newDist = dist[i][k] + dist[k][j];
          
          // 记录检查路径的步骤
          steps.push({
            dist: JSON.parse(JSON.stringify(dist)),
            next: JSON.parse(JSON.stringify(next)),
            k, i, j,
            current: [i, j],
            intermediate: k,
            newDist,
            currentDist: dist[i][j],
            description: `检查从[${i}]到[${j}]经过[${k}]的路径，新距离: ${newDist}，当前距离: ${
              dist[i][j] === Infinity ? "∞" : dist[i][j]
            }`,
            type: "check-path"
          });
          
          // 如果找到更短的路径，更新距离和路径
          if (newDist < dist[i][j]) {
            const oldDist = dist[i][j];
            dist[i][j] = newDist;
            next[i][j] = next[i][k]; // 更新路径记录
            
            // 记录更新距离的步骤
            steps.push({
              dist: JSON.parse(JSON.stringify(dist)),
              next: JSON.parse(JSON.stringify(next)),
              k, i, j,
              current: [i, j],
              intermediate: k,
              oldDist,
              newDist,
              description: `更新从[${i}]到[${j}]的最短路径，经过[${k}]，距离从${
                oldDist === Infinity ? "∞" : oldDist
              }更新为${newDist}`,
              type: "update-distance"
            });
          }
        }
      }
    }
    
    // 记录k迭代完成
    steps.push({
      dist: JSON.parse(JSON.stringify(dist)),
      next: JSON.parse(JSON.stringify(next)),
      k,
      description: `完成第${k+1}轮迭代，已更新所有通过顶点[${k}]的最短路径`,
      type: "k-iteration-complete"
    });
  }
  
  // 检测负权环 - 对角线上出现负值表示存在负权环
  let hasNegativeCycle = false;
  let negativeCycleVertex = null;
  
  // 记录开始检测负权环
  steps.push({
    dist: JSON.parse(JSON.stringify(dist)),
    next: JSON.parse(JSON.stringify(next)),
    description: "检测是否存在负权环...",
    type: "negative-cycle-check-start"
  });
  
  for (let i = 0; i < vertexCount; i++) {
    if (dist[i][i] < 0) {
      hasNegativeCycle = true;
      negativeCycleVertex = i;
      
      // 记录发现负权环
      steps.push({
        dist: JSON.parse(JSON.stringify(dist)),
        next: JSON.parse(JSON.stringify(next)),
        negativeCycleFound: true,
        negativeCycleVertex: i,
        description: `发现负权环! 顶点[${i}]到自身的距离为负值: ${dist[i][i]}`,
        type: "negative-cycle-found"
      });
      
      break;
    }
  }
  
  // 如果没有找到负权环，记录算法完成状态
  if (!hasNegativeCycle) {
    steps.push({
      dist: JSON.parse(JSON.stringify(dist)),
      next: JSON.parse(JSON.stringify(next)),
      description: "Floyd-Warshall算法完成，已找到所有顶点对之间的最短路径",
      type: "complete"
    });
  }
  
  // 辅助函数：重建从起点到目标节点的路径
  function reconstructPath(source, target) {
    if (next[source][target] === null) {
      return []; // 没有路径
    }
    
    const path = [source];
    let current = source;
    
    while (current !== target) {
      current = next[current][target];
      if (current === null) {
        return []; // 路径中断
      }
      path.push(current);
    }
    
    return path;
  }
  
  // 构建所有顶点对之间的最短路径
  const paths = {};
  if (!hasNegativeCycle) {
    for (let i = 0; i < vertexCount; i++) {
      paths[i] = {};
      for (let j = 0; j < vertexCount; j++) {
        if (i !== j) {
          paths[i][j] = reconstructPath(i, j);
        }
      }
    }
  }
  
  // 返回结果，包含所有步骤、距离矩阵、路径等信息
  return {
    steps,
    distances: dist,
    next,
    paths,
    hasNegativeCycle,
    negativeCycleVertex
  };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class FloydWarshall {
    public static class Result {
        public int[][] dist;
        public int[][] next;
        public boolean hasNegativeCycle;
        
        public Result(int[][] dist, int[][] next, boolean hasNegativeCycle) {
            this.dist = dist;
            this.next = next;
            this.hasNegativeCycle = hasNegativeCycle;
        }
    }
    
    public static Result floydWarshall(int[][] graph) {
        int vertexCount = graph.length;
        
        // 初始化距离矩阵和路径记录矩阵
        int[][] dist = new int[vertexCount][vertexCount];
        int[][] next = new int[vertexCount][vertexCount];
        
        // 初始化两个矩阵
        for (int i = 0; i < vertexCount; i++) {
            for (int j = 0; j < vertexCount; j++) {
                dist[i][j] = graph[i][j];
                if (i != j && graph[i][j] < Integer.MAX_VALUE / 2) {
                    next[i][j] = j;
                } else {
                    next[i][j] = -1;
                }
            }
        }
        
        // Floyd-Warshall算法的核心部分 - 三重循环
        for (int k = 0; k < vertexCount; k++) {
            for (int i = 0; i < vertexCount; i++) {
                for (int j = 0; j < vertexCount; j++) {
                    if (dist[i][k] != Integer.MAX_VALUE / 2 && 
                        dist[k][j] != Integer.MAX_VALUE / 2) {
                        int newDist = dist[i][k] + dist[k][j];
                        if (newDist < dist[i][j]) {
                            dist[i][j] = newDist;
                            next[i][j] = next[i][k];
                        }
                    }
                }
            }
        }
        
        // 检测负权环
        boolean hasNegativeCycle = false;
        for (int i = 0; i < vertexCount; i++) {
            if (dist[i][i] < 0) {
                hasNegativeCycle = true;
                break;
            }
        }
        
        return new Result(dist, next, hasNegativeCycle);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <climits>

struct Result {
    std::vector<std::vector<int>> dist;
    std::vector<std::vector<int>> next;
    bool hasNegativeCycle;
    
    Result(const std::vector<std::vector<int>>& d,
           const std::vector<std::vector<int>>& n,
           bool h) : dist(d), next(n), hasNegativeCycle(h) {}
};

Result floydWarshall(const std::vector<std::vector<int>>& graph) {
    int vertexCount = graph.size();
    
    // 初始化距离矩阵和路径记录矩阵
    std::vector<std::vector<int>> dist(vertexCount, std::vector<int>(vertexCount));
    std::vector<std::vector<int>> next(vertexCount, std::vector<int>(vertexCount, -1));
    
    // 初始化两个矩阵
    for (int i = 0; i < vertexCount; i++) {
        for (int j = 0; j < vertexCount; j++) {
            dist[i][j] = graph[i][j];
            if (i != j && graph[i][j] < INT_MAX / 2) {
                next[i][j] = j;
            }
        }
    }
    
    // Floyd-Warshall算法的核心部分 - 三重循环
    for (int k = 0; k < vertexCount; k++) {
        for (int i = 0; i < vertexCount; i++) {
            for (int j = 0; j < vertexCount; j++) {
                if (dist[i][k] != INT_MAX / 2 && dist[k][j] != INT_MAX / 2) {
                    int newDist = dist[i][k] + dist[k][j];
                    if (newDist < dist[i][j]) {
                        dist[i][j] = newDist;
                        next[i][j] = next[i][k];
                    }
                }
            }
        }
    }
    
    // 检测负权环
    bool hasNegativeCycle = false;
    for (int i = 0; i < vertexCount; i++) {
        if (dist[i][i] < 0) {
            hasNegativeCycle = true;
            break;
        }
    }
    
    return Result(dist, next, hasNegativeCycle);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

type Result struct {
    Dist            [][]int
    Next            [][]int
    HasNegativeCycle bool
}

func floydWarshall(graph [][]int) Result {
    vertexCount := len(graph)
    
    // 初始化距离矩阵和路径记录矩阵
    dist := make([][]int, vertexCount)
    next := make([][]int, vertexCount)
    
    for i := 0; i < vertexCount; i++ {
        dist[i] = make([]int, vertexCount)
        next[i] = make([]int, vertexCount)
        for j := 0; j < vertexCount; j++ {
            dist[i][j] = graph[i][j]
            if i != j && graph[i][j] < math.MaxInt32/2 {
                next[i][j] = j
            } else {
                next[i][j] = -1
            }
        }
    }
    
    // Floyd-Warshall算法的核心部分 - 三重循环
    for k := 0; k < vertexCount; k++ {
        for i := 0; i < vertexCount; i++ {
            for j := 0; j < vertexCount; j++ {
                if dist[i][k] != math.MaxInt32/2 && dist[k][j] != math.MaxInt32/2 {
                    newDist := dist[i][k] + dist[k][j]
                    if newDist < dist[i][j] {
                        dist[i][j] = newDist
                        next[i][j] = next[i][k]
                    }
                }
            }
        }
    }
    
    // 检测负权环
    hasNegativeCycle := false
    for i := 0; i < vertexCount; i++ {
        if dist[i][i] < 0 {
            hasNegativeCycle = true
            break
        }
    }
    
    return Result{
        Dist:            dist,
        Next:            next,
        HasNegativeCycle: hasNegativeCycle,
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Floyd-Warshall?**

Floyd-Warshall operates in O(V³) time and O(V²) space.

**Q: What is the fastest way for beginners to master Floyd-Warshall?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Floyd-Warshall over alternatives?**

A crisp 5-line 3D DP computing shortest distances between every pair of vertices simultaneously. Reach for it whenever you encounter Floyd-Warshall 全源最短路, Floyd-Warshall, floydWarshall requirements.

**Q: What is the #1 interview pitfall with Floyd-Warshall?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

# Floyd-Warshall 全源最短路 (Floyd-Warshall)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Floyd-Warshall 全源最短路（Floyd-Warshall）是短短 5 行三重循环 DP，一次性算出图中任意两点之间的最短距离，并可求传递闭包。时间复杂度为 O(V³)，空间复杂度为 O(V²)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V³)` | `O(V²)` | `O(V³)` |

## 一句话建立直觉

**Floyd-Warshall 全源最短路**属于「图论算法」核心板块。用最通俗的话来说：短短 5 行三重循环 DP，一次性算出图中任意两点之间的最短距离，并可求传递闭包。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **Floyd-Warshall 全源最短路** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(V³)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V²)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「Floyd-Warshall 全源最短路、Floyd-Warshall、floydWarshall、多源最短路」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **Floyd-Warshall 全源最短路** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: Floyd-Warshall 全源最短路 的时间和空间复杂度分别是多少？**

Floyd-Warshall 全源最短路 的核心时间复杂度为 O(V³)，空间复杂度为 O(V²)。

**Q: 零基础怎么最快掌握 Floyd-Warshall 全源最短路？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 Floyd-Warshall 全源最短路？**

短短 5 行三重循环 DP，一次性算出图中任意两点之间的最短距离，并可求传递闭包。 遇到 Floyd-Warshall 全源最短路、Floyd-Warshall、floydWarshall 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: Floyd-Warshall 全源最短路 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

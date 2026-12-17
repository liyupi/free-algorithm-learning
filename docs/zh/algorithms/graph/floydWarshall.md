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
/**
 * Floyd-Warshall 全源最短路径算法
 * @param {number[][]} graph - 邻接矩阵（无边用 Infinity 表示）
 * @return {number[][]} - 任意两点间的最短距离矩阵
 */
function floydWarshall(graph) {
  const n = graph.length;
  const dist = graph.map((row) => [...row]);

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
        }
      }
    }
  }
  return dist;
}

const INF = Infinity;
const g = [
  [0, 3, INF, 7],
  [8, 0, 2, INF],
  [5, INF, 0, 1],
  [2, INF, INF, 0],
];
console.log("全源最短路径矩阵:", JSON.stringify(floydWarshall(g)));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Floyd-Warshall
/**
 * Floyd-Warshall 全源最短路径算法
 * @param {number[][]} graph - 邻接矩阵（无边用 Infinity 表示）
 * @return {number[][]} - 任意两点间的最短距离矩阵
 */
function floydWarshall(graph) {
  const n = graph.length;
  const dist = graph.map((row) => [...row]);

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
        }
      }
    }
  }
  return dist;
}

const INF = Infinity;
const g = [
  [0, 3, INF, 7],
  [8, 0, 2, INF],
  [5, INF, 0, 1],
  [2, INF, INF, 0],
];
console.log("全源最短路径矩阵:", JSON.stringify(floydWarshall(g)));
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

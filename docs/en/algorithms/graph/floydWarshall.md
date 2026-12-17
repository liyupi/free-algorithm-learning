# Floyd-Warshall (Floyd-Warshall 全源最短路)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Floyd-Warshall — A crisp 5-line 3D DP computing shortest distances between every pair of vertices simultaneously. It runs in O(V³) time and O(V²) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(V³)` | `O(V²)` | `O(V³)` |

## Five Lines for Every Pair of Cities

Suppose Yupi is building a transit distance table connecting four company offices (numbered 0 to 3). Dijkstra and Bellman-Ford only compute shortest paths from one single source at a time.

When queries constantly ask for arbitrary pairs like "office 2 to office 1" or "office 0 to office 3", **Floyd-Warshall** computes the entire all-pairs shortest-path matrix in one crisp triple loop, allowing $O(1)$ lookups afterward.

## Unlocking One Relay Station at a Time

Initially, only direct routes are allowed, so `dist[i][j]` holds the direct edge weight (`0` on the diagonal and `∞` where no direct edge exists).

Then we unlock intermediate relay vertices `k = 0, 1, ..., V - 1` one by one. For each `k`, check whether detouring through `k` improves any pair via `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`. After unlocking every possible relay, all multi-hop routes have been considered.

## Hand-Tracing Four Offices

Start with five directed edges, `0 -> 1 (3)`, `0 -> 3 (10)`, `1 -> 2 (2)`, `2 -> 3 (1)`, and `3 -> 0 (4)`.

1. Unlock `k = 0`. Route `3 -> 0 -> 1` sets `dist[3][1] = 4 + 3 = 7`.
2. Unlock `k = 1`. Route `0 -> 1 -> 2` sets `dist[0][2] = 5`, and `3 -> 1 -> 2` extends the previous result to `dist[3][2] = 7 + 2 = 9`.
3. Unlock `k = 2`. Route `0 -> 2 -> 3` totals `5 + 1 = 6`, beating the pricey direct edge `10` so `dist[0][3] = 6`, while `1 -> 2 -> 3` sets `dist[1][3] = 3`.
4. Unlock `k = 3`. Routes through 3 set `dist[1][0] = 7`, `dist[2][0] = 5`, and `dist[2][1] = 8`.

Every pair now holds its true shortest distance.

## When Floyd-Warshall Shines

Running in $O(V^3)$ time and $O(V^2)$ space, Floyd-Warshall is unbeatable when $V \le 400$. It handles negative edge weights gracefully, flags negative cycles whenever any diagonal `dist[i][i] < 0`, and adapts into transitive closure (reachability) by swapping `min/+` for `OR/AND`. For graphs with thousands of vertices, run Dijkstra from each source instead.

## Critical Pitfalls to Dodge

Always place the relay loop `k` on the **outermost** layer (`for k, for i, for j`). Putting `k` inside fails to chain multi-hop detours like `0 -> 1 -> 2 -> 3` in a single pass. Also guard against `INF + INF` integer overflow by checking reachability first or picking a safe finite sentinel.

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Floyd-Warshall?**

Floyd-Warshall operates in O(V³) time and O(V²) space.

**Q: What is the fastest way for beginners to master Floyd-Warshall?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Floyd-Warshall over alternatives?**

A crisp 5-line 3D DP computing shortest distances between every pair of vertices simultaneously. Inside Graph Algorithms workflows, reach for Floyd-Warshall whenever you see Floyd-Warshall 全源最短路, Floyd-Warshall, floydWarshall requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Floyd-Warshall?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Floyd-Warshall actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Floyd-Warshall powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Floyd-Warshall?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).

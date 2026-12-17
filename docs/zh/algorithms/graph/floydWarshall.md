# Floyd-Warshall 全源最短路 (Floyd-Warshall)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Floyd-Warshall 全源最短路（Floyd-Warshall），短短 5 行三重循环 DP，一次性算出图中任意两点之间的最短距离，并可求传递闭包。它的典型时间复杂度为 O(V³)，空间复杂度为 O(V²)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V³)` | `O(V²)` | `O(V³)` |

## 一次算完所有点对

鱼皮帮公司设计了一套 4 个城市分部（编号 0、1、2、3）之间的物流中转查询表。之前讲的 Dijkstra、Bellman-Ford 都是「单源最短路」，一次只能算从某一个固定起点出发到各地的距离。

可物流系统随时会接到五花八门的查询，一会儿问 0 号到 3 号多远，一会儿问 2 号到 1 号多远。难道每次查都现跑一遍算法吗？

Floyd-Warshall 算法干脆利落，短短 3 层循环、不到 5 行核心代码，一次性把一张「任意两点之间最短距离总表」全填出来，之后不管查哪一对城市，查表只要 $O(1)$！

## 每次多开放一个中转站

它的思想其实是个精妙的动态规划，特别好理解。

最开始，任何城市之间都不许中转，你只能坐直达车，所以表格里填的都是直接相连的边权（没直达就填 `∞`，自己到自己填 `0`）。

接着我们逐个开放「允许借道的中转站 `k`」。第 1 轮只允许经过 0 号城市中转，看看所有 `i -> 0 -> j` 会不会比原来的 `i -> j` 更近；第 2 轮开放 0 号和 1 号中转；一直开放到最后一个城市，所有可能的多段转车路线就全部被考虑进去了！

核心更新只有一句话 `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`。

## 四个城市手算一遍表格

假设 4 个城市之间有 5 条单向路线，分别是 `0 -> 1 (3)`、`0 -> 3 (10)`、`1 -> 2 (2)`、`2 -> 3 (1)`、`3 -> 0 (4)`。

初始直达表里，`0 -> 3` 直达很贵要花 10，很多跨城组合目前还是 `∞`。现在我们按 `k = 0, 1, 2, 3` 逐轮放开中转站。

1. 开放 `k = 0` 当中转站，原本 `3` 到 `1` 不通，现在能走 `3 -> 0 -> 1`，距离刷新成 `4 + 3 = 7`。
2. 开放 `k = 1` 当中转站，`0 -> 1 -> 2` 让 `dist[0][2]` 从 `∞` 变成 `3 + 2 = 5`；刚才打通的 `3 -> 1` 顺势接上 `1 -> 2`，让 `dist[3][2]` 变成 `7 + 2 = 9`（其实已经悄悄串起了 `3 -> 0 -> 1 -> 2`！）。
3. 开放 `k = 2` 当中转站，`0 -> 2 -> 3` 只要 `5 + 1 = 6`，直接把原来 10 块的直达票 `dist[0][3]` 压到了 **6**！同时 `1 -> 2 -> 3` 更新 `dist[1][3] = 3`。
4. 开放 `k = 3` 当中转站，`1 -> 3 -> 0` 更新 `dist[1][0] = 7`，`2 -> 3 -> 0` 更新 `dist[2][0] = 5`，`2 -> 3 -> 1` 更新 `dist[2][1] = 8`。

4 轮跑完，全图 16 个点对的最短距离全部精确算出！

## 点数多大适合用它

三重循环决定了它的时间复杂度是 $O(V^3)$，空间复杂度是 $O(V^2)$。

这给了一道特别清晰的分界线，当点数 $V \le 400$ 时（$400^3$ 约 6400 万），Floyd-Warshall 代码短、不容易写错、还能天然兼容负权边（跑完后如果发现某个 `dist[i][i] < 0`，顺带还能查出负权环），写起来爽极了。

可一旦点数上千甚至上万，$V^3$ 直接原地爆炸，那时就该换成对每个起点跑堆优化 Dijkstra（稀疏图 $O(V E \log V)$）或者 Johnson 算法。另外把取最小值和加法换成逻辑「或」和「与」，Floyd-Warshall 还能顺手算有向图的「传递闭包」（任意两点能不能互相到达）。

## 实战容易踩的坑

头号致命错误就是写错 3 层循环的顺序！**中转点 `k` 必须放在最外层**，然后才是起点 `i` 和终点 `j`。如果你习惯性地把 `i`、`j` 放外层、`k` 放内层，像刚才 `0 -> 1 -> 2 -> 3` 这种需要连转好几趟车的路线，一次循环根本串联不起来，答案必定算错。

第二个坑是无穷大相加溢出。做 `dist[i][k] + dist[k][j]` 前，记得先判断两端都不是 `INF`，或者直接把 `INF` 设成最大整数的一半左右，避免相加翻转成负数把整张表全污染了。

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

Floyd-Warshall 全源最短路 的核心时间复杂度为 O(V³)，空间复杂度为 O(V²)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Floyd-Warshall 全源最短路？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Floyd-Warshall 全源最短路？**

短短 5 行三重循环 DP，一次性算出图中任意两点之间的最短距离，并可求传递闭包。在图论算法相关的刷题或工程研发中，当你遇到与 Floyd-Warshall 全源最短路、Floyd-Warshall、floydWarshall 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Floyd-Warshall 全源最短路 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Floyd-Warshall 全源最短路 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Floyd-Warshall 全源最短路 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，Floyd-Warshall 全源最短路 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Floyd-Warshall 全源最短路 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

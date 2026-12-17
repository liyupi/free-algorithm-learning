# Floyd-Warshall 全源最短路 (Floyd-Warshall)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/floydWarshall?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Floyd-Warshall 全源最短路（Floyd-Warshall）是短短 5 行三重循环 DP，一次性算出图中任意两点之间的最短距离，并可求传递闭包。时间复杂度为 O(V³)，空间复杂度为 O(V²)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V³)` | `O(V²)` | `O(V³)` |

## 一句话建立直觉

**Floyd-Warshall 全源最短路** 属于「图论算法」核心板块。用最通俗的大白话来理解，短短 5 行三重循环 DP，一次性算出图中任意两点之间的最短距离，并可求传递闭包。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **Floyd-Warshall 全源最短路**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(V³)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(V²)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「Floyd-Warshall 全源最短路、Floyd-Warshall、floydWarshall、多源最短路」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **Floyd-Warshall 全源最短路** 来打破性能瓶颈。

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

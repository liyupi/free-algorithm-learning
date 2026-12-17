# Python Coding Interview Templates / Python 算法面试高频模板与避坑指南

> Interactive version: [https://algo.codefather.cn/en/templates/python?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/python?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/python?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

In a 45-minute coding interview, Python's concise syntax and rich standard library save critical minutes for thinking through edge cases. Master these six core templates and watch out for the classic Python gotchas below.

在限时四十五分钟的算法面试里，Python 凭借极其简洁的语法和丰富的标准库，往往能帮我们省下三分之一以上的编码时间，从而把精力真正花在理清思路和排查边界上。不过 Python 在默认递归深度、小根堆取负以及二维数组浅拷贝这几个地方藏着不少新手常踩的坑，下面这份模板集合把大厂面试最高频的六套骨架和避坑提醒整理到了一起，你可以直接收藏备用。

## Key Pitfalls / 避坑提醒
- Never initialize a 2D DP grid with `[[0] * n] * m`, which aliases every row to the same list object; always use `[[0] * n for _ in range(m)]`. / 构建二维动态规划表格时千万不要写成 `[[0] * n] * m`，因为这种写法会让每一行共享同一份列表引用，修改其中一个格子会连带改掉整列，正确写法是使用列表推导式 `[[0] * n for _ in range(m)]`。
- `heapq` only implements a min-heap by default — negate values (`-val`) on push and pop whenever you need a max-heap. / 标准库 `heapq` 默认只提供小根堆，当我们需要大根堆来维护最大值时，可以在压入和弹出元素时统一取相反数 `-val`，这样既不需要额外封装类也不会损失性能。
- Python's default recursion limit of 1,000 can trigger `RecursionError` on skewed trees or large graphs — raise it with `sys.setrecursionlimit(10**6)` or switch to an explicit stack. / 在深度优先搜索遇到链状长树或大图时，Python 默认一千层的递归栈限制可能会抛出递归超限异常，必要时记得调用 `sys.setrecursionlimit(10**6)` 或者改写为显式栈迭代。

## Binary Search (Lower Bound Template) (二分查找（左闭右闭 + 查找左边界）)

Finding the first index where `nums[i] >= target` handles almost every binary search variation cleanly.

```python
def lower_bound(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] >= target:
            right = mid - 1
        else:
            left = mid + 1
    return left
```

## Universal Sliding Window (通用滑动窗口模板)

Expand the right edge every iteration and shrink the left edge while the window violates your constraint.

```python
from collections import defaultdict

def longest_unique_window(s: str) -> int:
    freq = defaultdict(int)
    left = best = 0
    for right, ch in enumerate(s):
        freq[ch] += 1
        while freq[ch] > 1:
            freq[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
```

## Level-Order BFS Shortest Path (按层广度优先搜索（BFS 最短路）)

Using `collections.deque` guarantees O(1) pops from the left while locking each layer size tracks exact step distance.

```python
from collections import deque

def shortest_steps(graph: dict[int, list[int]], start: int, goal: int) -> int:
    queue = deque([start])
    visited = {start}
    steps = 0
    while queue:
        for _ in range(len(queue)):
            node = queue.popleft()
            if node == goal:
                return steps
            for nxt in graph.get(node, []):
                if nxt not in visited:
                    visited.add(nxt)
                    queue.append(nxt)
        steps += 1
    return -1
```

## Dijkstra Shortest Path (heapq) (Dijkstra 优先队列最短路径)

Pop the smallest tentative distance from `heapq` and discard stale entries with a simple distance check.

```python
import heapq

def dijkstra(n: int, adj: list[list[tuple[int, int]]], start: int) -> list[float]:
    dist = [float("inf")] * n
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist
```

## Union-Find with Path Compression (路径压缩 + 按秩合并并查集)

Handles dynamic graph connectivity and Kruskal's MST in nearly O(1) amortized time per operation.

```python
class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x: int) -> int:
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        return True
```

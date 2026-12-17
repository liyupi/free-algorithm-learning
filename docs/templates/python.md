# Python Coding Interview Templates / Python 算法面试高频模板与避坑指南

> Interactive version: [https://algo.codefather.cn/en/templates/python?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/python?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/python?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

In a 45-minute coding interview, Python's concise syntax and rich standard library save crucial time for edge-case analysis and complexity proofs. Master these 10 production-clean templates and watch out for the classic Python runtime gotchas below.

在限时四十五分钟的算法面试里，Python 凭借极其简洁的语法和完备的标准库，往往能帮我们省下三分之一以上的编码时间，从而把精力真正投入到理清思路与排查边界条件上。不过 Python 在二维列表浅拷贝、小根堆取负、默认递归深度限制以及负数地板除这些细节上藏着不少新手容易忽略的陷阱。下面这份手册把大厂面试最高频的十套代码骨架与避坑经验整理到了一起，你可以直接收藏并在刷题时反复对照练习。

## Key Pitfalls / 避坑提醒
- Never initialize a 2D DP grid with `[[0] * n] * m`, which aliases every row to the same list object; always build independent rows with `[[0] * n for _ in range(m)]`. / 初始化二维动态规划表格或访问标记矩阵时千万不要写成 `[[0] * n] * m`，因为这种写法会让每一行共享同一个列表对象，修改其中一个格子会连带改动整列，正确的做法是使用列表推导式 `[[0] * n for _ in range(m)]`。
- `heapq` only implements a min-heap by default — negate numeric values (`-val`) on push and pop for a max-heap, and insert a monotonic tie-breaker index in `(priority, seq, obj)` tuples when objects are not directly comparable. / 标准库 `heapq` 默认只提供小根堆，当题目需要大根堆维护最大值时，可以在压入和弹出元素时统一取相反数 `-val`；如果堆中存放的是 `(priority, obj)` 二元组且对象本身无法比较大小，记得在中间插入一个递增序号作为决胜键。
- Python's default recursion limit of 1,000 triggers `RecursionError` on skewed trees or deep graphs — raise it via `sys.setrecursionlimit(10**6)` or rewrite DFS with an explicit stack. / 在深度优先搜索遇到链状长树或大规模连通图时，Python 默认一千层的递归调用栈限制会直接抛出 `RecursionError`，必要时应当在代码开头调用 `sys.setrecursionlimit(10**6)` 或者改写为显式栈迭代。
- Calling `list.pop(0)` in BFS shifts the entire list in O(n), and repeated string concatenation `s += ch` can become quadratic — always use `collections.deque.popleft()` for queues and `"".join(parts)` for building strings. / 在广度优先搜索中对普通列表调用 `list.pop(0)` 会触发 O(n) 的内存搬移，在循环里反复使用 `s += ch` 拼接字符串也会带来平方级拷贝开销；队列操作请一律使用 `collections.deque` 的 `popleft()`，字符串拼接则先收集到列表中再调用 `"".join(parts)`。
- Python's `//` floors toward negative infinity (`-3 // 2 == -2`) instead of truncating toward zero like C++ or Java — use `int(a / b)` when zero-truncation is required, and mask with `& 0xFFFFFFFF` on 32-bit bitwise problems. / Python 的整除运算符 `//` 采用向下取整规则，因此 `-3 // 2` 的结果是 `-2`，和向零截断得到的 `-1` 不同，遇到逆波兰表达式或负数取整题目时应改用 `int(a / b)`。另外 Python 整数没有固定三十二位上限，做有符号位运算题目时需要用 `& 0xFFFFFFFF` 显式截断。

## Binary Search (Lower & Upper Bound) (二分查找（左边界与右边界双模板）)

Closed-interval templates for both `lower_bound` (first index `>= target`) and `upper_bound` (first index `> target`), letting you compute exact ranges and occurrence counts cleanly.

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


def upper_bound(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] > target:
            right = mid - 1
        else:
            left = mid + 1
    return left
```

## Variable-Length Sliding Window (可变长滑动窗口模板)

Expand the right pointer on every step and shrink the left pointer while the window violates your invariant, achieving strict O(n) time.

```python
from collections import defaultdict


def longest_unique_substring(s: str) -> int:
    freq: defaultdict[str, int] = defaultdict(int)
    left = 0
    best = 0
    for right, ch in enumerate(s):
        freq[ch] += 1
        while freq[ch] > 1:
            freq[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
```

## Opposite-Direction Two Pointers & Deduplication (3Sum) (相向双指针与有序去重（三数之和）)

Sort first, anchor one value, and converge `left`/`right` pointers inward while skipping duplicate values at both outer and inner levels.

```python
def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    n = len(nums)
    res: list[list[int]] = []
    for i in range(n - 2):
        if nums[i] > 0:
            break
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, n - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total == 0:
                res.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
                while left < right and nums[right] == nums[right + 1]:
                    right -= 1
            elif total < 0:
                left += 1
            else:
                right -= 1
    return res
```

## 2D Prefix Sum & 1D Difference Array (二维前缀和与一维差分数组)

Answer any 2D submatrix sum query in O(1) via inclusion-exclusion, and apply bulk `[l, r]` range increments in O(1) each with a difference array.

```python
class PrefixSum2D:
    def __init__(self, matrix: list[list[int]]) -> None:
        m = len(matrix)
        n = len(matrix[0]) if m else 0
        self.pre = [[0] * (n + 1) for _ in range(m + 1)]
        for r in range(m):
            for c in range(n):
                self.pre[r + 1][c + 1] = (
                    matrix[r][c]
                    + self.pre[r][c + 1]
                    + self.pre[r + 1][c]
                    - self.pre[r][c]
                )

    def query(self, r1: int, c1: int, r2: int, c2: int) -> int:
        return (
            self.pre[r2 + 1][c2 + 1]
            - self.pre[r1][c2 + 1]
            - self.pre[r2 + 1][c1]
            + self.pre[r1][c1]
        )


def apply_range_adds(n: int, updates: list[tuple[int, int, int]]) -> list[int]:
    diff = [0] * (n + 1)
    for left, right, delta in updates:
        diff[left] += delta
        if right + 1 < n:
            diff[right + 1] -= delta
    res = [0] * n
    running = 0
    for i in range(n):
        running += diff[i]
        res[i] = running
    return res
```

## Monotonic Stack (Next Greater Element) (单调栈查找右侧下一个更大元素)

Keep unresolved indices in decreasing value order and settle them as soon as a strictly larger value appears to their right.

```python
def next_greater_distances(nums: list[int]) -> list[int]:
    ans = [0] * len(nums)
    stack: list[int] = []
    for i, val in enumerate(nums):
        while stack and val > nums[stack[-1]]:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans
```

## Heap / Priority Queue (Top-K Min & Max Heap) (优先队列与双模式 Top-K（小根堆 + 取负大根堆）)

Maintain a size-k min-heap for Top-K largest elements, and negate values on push/pop whenever `heapq` needs max-heap ordering.

```python
import heapq


def top_k_largest(nums: list[int], k: int) -> list[int]:
    if k <= 0:
        return []
    min_heap: list[int] = []
    for x in nums:
        if len(min_heap) < k:
            heapq.heappush(min_heap, x)
        elif x > min_heap[0]:
            heapq.heapreplace(min_heap, x)
    return sorted(min_heap, reverse=True)


def top_k_smallest(nums: list[int], k: int) -> list[int]:
    if k <= 0:
        return []
    max_heap: list[int] = []
    for x in nums:
        if len(max_heap) < k:
            heapq.heappush(max_heap, -x)
        elif x < -max_heap[0]:
            heapq.heapreplace(max_heap, -x)
    return sorted(-v for v in max_heap)
```

## Level-Order BFS (Unweighted Grid Shortest Path) (按层广度优先搜索（无权网格最短路径）)

Use `collections.deque` for O(1) pops from the front and process one level size at a time to compute exact shortest steps across a grid.

```python
from collections import deque


def shortest_path_grid(grid: list[list[int]]) -> int:
    rows = len(grid)
    cols = len(grid[0]) if rows else 0
    if rows == 0 or cols == 0 or grid[0][0] == 1 or grid[rows - 1][cols - 1] == 1:
        return -1

    queue: deque[tuple[int, int]] = deque([(0, 0)])
    visited = [[False] * cols for _ in range(rows)]
    visited[0][0] = True
    dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))
    steps = 0

    while queue:
        for _ in range(len(queue)):
            r, c = queue.popleft()
            if r == rows - 1 and c == cols - 1:
                return steps
            for dr, dc in dirs:
                nr, nc = r + dr, c + dc
                if (
                    0 <= nr < rows
                    and 0 <= nc < cols
                    and grid[nr][nc] == 0
                    and not visited[nr][nc]
                ):
                    visited[nr][nc] = True
                    queue.append((nr, nc))
        steps += 1
    return -1
```

## Backtracking (Subsets & Pruned Combinations) (回溯搜索模板（子集与剪枝组合）)

Make a choice, recurse, and undo on return — always snapshot `path.copy()` when recording results, with remaining-count pruning for k-combinations.

```python
def subsets(nums: list[int]) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []

    def dfs(start: int) -> None:
        res.append(path.copy())
        for i in range(start, len(nums)):
            path.append(nums[i])
            dfs(i + 1)
            path.pop()

    dfs(0)
    return res


def combine(n: int, k: int) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []

    def dfs(start: int) -> None:
        if len(path) == k:
            res.append(path.copy())
            return
        need = k - len(path)
        for i in range(start, n - need + 2):
            path.append(i)
            dfs(i + 1)
            path.pop()

    dfs(1)
    return res
```

## Union-Find (Path Compression + Union by Rank) (并查集（路径压缩 + 按秩合并）)

Handles dynamic connectivity, component counting, and Kruskal's MST in nearly O(1) amortized time per operation.

```python
class UnionFind:
    def __init__(self, n: int) -> None:
        self.parent = list(range(n))
        self.rank = [0] * n
        self.components = n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        self.components -= 1
        return True

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)
```

## Dijkstra Shortest Path (heapq) (Dijkstra 优先队列单源最短路径)

Pop the vertex with the smallest tentative distance from `heapq` and lazily skip stale heap entries for clean O((V + E) log V) shortest paths.

```python
import heapq


def dijkstra(n: int, adj: list[list[tuple[int, int]]], start: int) -> list[int]:
    inf = 10**18
    dist = [inf] * n
    dist[start] = 0
    pq: list[tuple[int, int]] = [(0, start)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return dist
```

# TypeScript Coding Interview Templates / TypeScript 类型安全算法面试模板与避坑指南

> Interactive version: [https://algo.codefather.cn/en/templates/typescript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/typescript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/typescript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Modern frontend and full-stack teams increasingly welcome TypeScript in algorithm rounds. Crisp generics, typed tuples, and strict null narrowing make complex graph and heap code far easier to reason about and review.

越来越多一线互联网团队在前端与全栈面试中直接鼓励候选人使用 TypeScript 编写算法题。清晰的参数类型、泛型约束和严格空值收窄不仅能让面试官一眼读懂你的数据结构设计，还能在操作二叉树节点、链表指针以及优先队列出队结果时借助编译器提前拦截空指针隐患。下面这十套模板全部通过严格模式编译检查，你可以直接复用到自己的刷题笔记中。

## Key Pitfalls / 避坑提醒
- Model nullable pointers explicitly as `TreeNode | null` and narrow them with early guards instead of scattering `!` assertions that silence real null-dereference bugs. / 定义二叉树节点或链表节点时，应当显式将子节点标注为 `TreeNode | null` 并配合早退判断完成类型收窄，不要到处堆砌非空断言符号 `!`，否则会把原本能靠编译器发现的空指针漏洞重新掩盖掉。
- Create 2D matrices via `Array.from({ length: m }, () => new Array<number>(n).fill(0))` for strict typing and completely independent row allocations. / 初始化定长二维矩阵时推荐写成 `Array.from({ length: m }, () => new Array<number>(n).fill(0))`，这样既保留了精确的 `number[][]` 类型标注，又彻底避免了 `.fill(new Array(n))` 造成的行引用共享。
- Under strict mode, `stack.pop()` returns `T | undefined` — handle the popped value with an explicit `undefined` guard rather than unsafe casts. / 在严格模式下调用 `stack.pop()` 或 `queue.pop()` 时，返回类型一定是 `T | undefined`；用 `const top = stack.pop(); if (top === undefined) break;` 或者先确认长度再解包，可以让代码既优雅又不需要依赖危险的强制类型转换。
- TypeScript erases types at runtime, so JS runtime rules still apply — always supply `(a, b) => a - b` to `.sort()` and use a `head` cursor instead of O(n) `queue.shift()`. / TypeScript 的类型注解会在运行前全部擦除，因此底层依然遵循 JavaScript 的运行规则：对数字数组排序时仍然必须传入 `(a, b) => a - b`，在广度优先搜索中仍然需要用游标 `head` 代替 O(n) 的 `shift()`。
- Prefer `Map<number, number>` over `Record<number, number>` for numeric frequency tables — plain objects still stringify keys underneath, while `Map` preserves numeric keys with steadier performance. / 做频率统计或索引映射时，尽量使用 `Map<number, number>` 而不是 `Record<number, number>`，因为普通对象底层仍会把数字键转成字符串，而 `Map` 在频繁写入与删除场景下既保持了原生数字键又具备更稳定的性能。

## Overflow-Safe Binary Search (Lower & Upper Bound) (防溢出二分查找（左边界与右边界）)

Accepts `readonly number[]` and provides overflow-safe `lowerBound` and `upperBound` helpers for range and predicate search.

```typescript
export function lowerBound(nums: readonly number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + ((right - left) >>> 1);
    if (nums[mid] >= target) right = mid - 1;
    else left = mid + 1;
  }
  return left;
}

export function upperBound(nums: readonly number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + ((right - left) >>> 1);
    if (nums[mid] > target) right = mid - 1;
    else left = mid + 1;
  }
  return left;
}
```

## Variable-Length Sliding Window (可变长滑动窗口模板)

Strict-mode sliding window using `Map<string, number>` and `?? 0` defaults with zero implicit `any`.

```typescript
export function longestUniqueSubstring(s: string): number {
  const freq = new Map<string, number>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    freq.set(ch, (freq.get(ch) ?? 0) + 1);
    while ((freq.get(ch) ?? 0) > 1) {
      const leftCh = s[left++];
      freq.set(leftCh, (freq.get(leftCh) ?? 0) - 1);
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

## Opposite-Direction Two Pointers & Deduplication (3Sum) (相向双指针与有序去重（三数之和）)

Returns strongly typed `[number, number, number][]` triples by sorting a copy and converging two pointers while skipping duplicates.

```typescript
export function threeSum(nums: readonly number[]): [number, number, number][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const res: [number, number, number][] = [];
  const n = sorted.length;
  for (let i = 0; i < n - 2; i++) {
    if (sorted[i] > 0) break;
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;
    let left = i + 1;
    let right = n - 1;
    while (left < right) {
      const sum = sorted[i] + sorted[left] + sorted[right];
      if (sum === 0) {
        res.push([sorted[i], sorted[left], sorted[right]]);
        left++;
        right--;
        while (left < right && sorted[left] === sorted[left - 1]) left++;
        while (left < right && sorted[right] === sorted[right + 1]) right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return res;
}
```

## 2D Prefix Sum & 1D Difference Array (二维前缀和与一维差分数组)

Combines a 2D prefix sum class with a tuple-typed 1D difference array helper for O(1) range queries and updates.

```typescript
export class PrefixSum2D {
  private readonly pre: number[][];

  constructor(matrix: readonly (readonly number[])[]) {
    const m = matrix.length;
    const n = m > 0 ? matrix[0].length : 0;
    this.pre = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        this.pre[r + 1][c + 1] =
          matrix[r][c] + this.pre[r][c + 1] + this.pre[r + 1][c] - this.pre[r][c];
      }
    }
  }

  query(r1: number, c1: number, r2: number, c2: number): number {
    return (
      this.pre[r2 + 1][c2 + 1] -
      this.pre[r1][c2 + 1] -
      this.pre[r2 + 1][c1] +
      this.pre[r1][c1]
    );
  }
}

export type RangeUpdate = readonly [left: number, right: number, delta: number];

export function applyRangeAdds(n: number, updates: readonly RangeUpdate[]): number[] {
  const diff = new Array<number>(n + 1).fill(0);
  for (const [left, right, delta] of updates) {
    diff[left] += delta;
    if (right + 1 < n) diff[right + 1] -= delta;
  }
  const res = new Array<number>(n).fill(0);
  let running = 0;
  for (let i = 0; i < n; i++) {
    running += diff[i];
    res[i] = running;
  }
  return res;
}
```

## Monotonic Stack (Next Greater Element) (单调栈查找右侧下一个更大元素)

Maintains indices of unresolved elements in decreasing order and settles distances as soon as a strictly larger value arrives.

```typescript
export function nextGreaterDistances(nums: readonly number[]): number[] {
  const ans = new Array<number>(nums.length).fill(0);
  const stack: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    while (stack.length > 0 && nums[i] > nums[stack[stack.length - 1]]) {
      const prev = stack.pop();
      if (prev !== undefined) ans[prev] = i - prev;
    }
    stack.push(i);
  }
  return ans;
}
```

## Generic Priority Queue & Top-K (泛型自定义比较器优先队列与 Top-K)

Pass `(a, b) => a - b` for a min-heap, `(a, b) => b - a` for a max-heap, or compare arbitrary typed task objects.

```typescript
export class PriorityQueue<T> {
  private readonly data: T[] = [];

  constructor(private readonly cmp: (a: T, b: T) => number) {}

  get size(): number {
    return this.data.length;
  }

  peek(): T | undefined {
    return this.data[0];
  }

  push(item: T): void {
    this.data.push(item);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(this.data[p], this.data[i]) <= 0) break;
      [this.data[p], this.data[i]] = [this.data[i], this.data[p]];
      i = p;
    }
  }

  pop(): T | undefined {
    if (this.data.length === 0) return undefined;
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0 && last !== undefined) {
      this.data[0] = last;
      let i = 0;
      const n = this.data.length;
      while (true) {
        let best = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < n && this.cmp(this.data[l], this.data[best]) < 0) best = l;
        if (r < n && this.cmp(this.data[r], this.data[best]) < 0) best = r;
        if (best === i) break;
        [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
        i = best;
      }
    }
    return top;
  }
}

export function topKLargest(nums: readonly number[], k: number): number[] {
  if (k <= 0) return [];
  const minHeap = new PriorityQueue<number>((a, b) => a - b);
  for (const x of nums) {
    const top = minHeap.peek();
    if (minHeap.size < k) {
      minHeap.push(x);
    } else if (top !== undefined && x > top) {
      minHeap.pop();
      minHeap.push(x);
    }
  }
  const res: number[] = [];
  while (minHeap.size > 0) {
    const val = minHeap.pop();
    if (val !== undefined) res.push(val);
  }
  return res.reverse();
}
```

## Cursor-Queue BFS (Unweighted Grid Shortest Path) (游标队列 BFS（无权网格最短路径）)

Strongly typed `[number, number]` queue with an O(1) `head` read cursor and `Uint8Array` visited grid.

```typescript
export function shortestPathGrid(grid: readonly (readonly number[])[]): number {
  const rows = grid.length;
  const cols = rows > 0 ? grid[0].length : 0;
  if (rows === 0 || cols === 0 || grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) {
    return -1;
  }
  const visited: Uint8Array[] = Array.from({ length: rows }, () => new Uint8Array(cols));
  const queue: [number, number][] = [[0, 0]];
  visited[0][0] = 1;
  let head = 0;
  let steps = 0;
  const dirs: readonly [number, number][] = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (head < queue.length) {
    const levelEnd = queue.length;
    while (head < levelEnd) {
      const [r, c] = queue[head++];
      if (r === rows - 1 && c === cols - 1) return steps;
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (
          nr >= 0 &&
          nr < rows &&
          nc >= 0 &&
          nc < cols &&
          grid[nr][nc] === 0 &&
          visited[nr][nc] === 0
        ) {
          visited[nr][nc] = 1;
          queue.push([nr, nc]);
        }
      }
    }
    steps++;
  }
  return -1;
}
```

## Backtracking (Subsets & Pruned Combinations) (回溯搜索模板（子集与剪枝组合）)

Clean recursive backtracking with `path.slice()` snapshots and tight upper-bound pruning for k-combinations.

```typescript
export function subsets(nums: readonly number[]): number[][] {
  const res: number[][] = [];
  const path: number[] = [];

  function dfs(start: number): void {
    res.push(path.slice());
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  }

  dfs(0);
  return res;
}

export function combine(n: number, k: number): number[][] {
  const res: number[][] = [];
  const path: number[] = [];

  function dfs(start: number): void {
    if (path.length === k) {
      res.push(path.slice());
      return;
    }
    const need = k - path.length;
    for (let i = start; i <= n - need + 1; i++) {
      path.push(i);
      dfs(i + 1);
      path.pop();
    }
  }

  dfs(1);
  return res;
}
```

## Union-Find (Path Compression + Union by Rank) (并查集（路径压缩 + 按秩合并）)

Encapsulates `Int32Array` parent and rank arrays behind clean typed `find`, `union`, `connected`, and `components` APIs.

```typescript
export class UnionFind {
  private readonly parent: Int32Array;
  private readonly rank: Int32Array;
  public components: number;

  constructor(n: number) {
    this.parent = new Int32Array(n);
    this.rank = new Int32Array(n);
    this.components = n;
    for (let i = 0; i < n; i++) this.parent[i] = i;
  }

  find(x: number): number {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }

  union(a: number, b: number): boolean {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) {
      const tmp = ra;
      ra = rb;
      rb = tmp;
    }
    this.parent[rb] = ra;
    if (this.rank[ra] === this.rank[rb]) this.rank[ra]++;
    this.components--;
    return true;
  }

  connected(a: number, b: number): boolean {
    return this.find(a) === this.find(b);
  }
}
```

## Type-Safe Min-Heap Dijkstra (强类型小根堆 Dijkstra 最短路径)

Uses labeled readonly tuples for weighted adjacency lists and an inline min-heap for clean shortest-path evaluation.

```typescript
export type WeightedEdge = readonly [to: number, weight: number];

export function dijkstra(
  n: number,
  adj: readonly (readonly WeightedEdge[])[],
  start: number
): number[] {
  const dist = new Array<number>(n).fill(Infinity);
  dist[start] = 0;
  const heap: [number, number][] = [[0, start]];

  const push = (item: [number, number]): void => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };

  const pop = (): [number, number] | undefined => {
    if (heap.length === 0) return undefined;
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0 && last !== undefined) {
      heap[0] = last;
      let i = 0;
      const len = heap.length;
      while (true) {
        let best = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < len && heap[l][0] < heap[best][0]) best = l;
        if (r < len && heap[r][0] < heap[best][0]) best = r;
        if (best === i) break;
        [heap[i], heap[best]] = [heap[best], heap[i]];
        i = best;
      }
    }
    return top;
  };

  while (heap.length > 0) {
    const cur = pop();
    if (cur === undefined) break;
    const [d, u] = cur;
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      const nd = d + w;
      if (nd < dist[v]) {
        dist[v] = nd;
        push([nd, v]);
      }
    }
  }
  return dist;
}
```

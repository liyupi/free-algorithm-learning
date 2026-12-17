# JavaScript Coding Interview Templates / JavaScript 前端算法面试高频模板与避坑指南

> Interactive version: [https://algo.codefather.cn/en/templates/javascript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/javascript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/javascript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Frontend candidates interviewing in JavaScript rarely get stuck on the core algorithm — they get bitten by JS quirks like lexicographical `.sort()`, O(n) `Array.shift()`, and missing built-in heaps. These 10 performance-tuned templates keep every solution clean and fast.

前端工程师用 JavaScript 参加算法面试时，真正容易失分的地方往往不是算法思路本身，而是语言里几个隐藏颇深的默认机制，比如不传参数调用 `arr.sort()` 会把数字转成字符串按字典序排列，或者在广度优先搜索里频繁调用 `queue.shift()` 导致原本 O(n) 的算法退化成平方级耗时。下面这十套模板已经把前端面试最高频的数据结构与算法骨架全部做了性能优化，直接上手就能写出既地道又稳健的代码。

## Key Pitfalls / 避坑提醒
- Always pass a numeric comparator `nums.sort((a, b) => a - b)` — bare `.sort()` converts elements to strings and sorts `[10, 2, 1]` as `[1, 10, 2]`. / 对数字数组进行排序时必须显式传入比较函数 `nums.sort((a, b) => a - b)`，如果省略比较函数，JavaScript 会把所有元素转为字符串按字典序比较，导致 `[10, 2, 1]` 被排成 `[1, 10, 2]`。
- Calling `queue.shift()` inside BFS shifts the remaining array in O(n) on every pop; advance a read cursor `let head = 0` (`queue[head++]`) for true O(1) dequeue with zero boilerplate. / 在数据规模较大的广度优先搜索中反复调用 `queue.shift()` 会让每次出队都搬移整个数组，最简单而且零额外依赖的优化方案是维护一个读游标 `let head = 0`，通过 `queue[head++]` 实现真正的常数时间出队。
- Never create a 2D array with `new Array(m).fill(new Array(n).fill(0))` because every row shares one reference; always use `Array.from({ length: m }, () => new Array(n).fill(0))`. / 初始化二维数组时切忌写成 `new Array(m).fill(new Array(n).fill(0))`，这种写法会让每一行指向同一块内存引用，正确做法是使用 `Array.from({ length: m }, () => new Array(n).fill(0))` 为每一行生成独立数组。
- JS `number` represents integers safely up to `2^53 - 1`, yet bitwise operators like `>> 1` truncate values to 32-bit integers — use `Math.floor` once values can exceed `2^31 - 1`, and use `BigInt` for arbitrary precision. / JavaScript 的 `number` 遵循双精度浮点标准，安全整数上限为 `Number.MAX_SAFE_INTEGER`（2^53 - 1），但所有位运算符（例如 `>> 1` 或 `| 0`）都会把操作数强行截断成三十二位整数；当中间结果可能超过二十一亿时，请使用 `Math.floor` 替代右移，或者在超大整数题目中改用 `BigInt`。
- Standard JS has no built-in priority queue and most company interview pads do not bundle one — memorizing a compact 25-line binary heap immediately unlocks Top-K and Dijkstra problems. / JavaScript 标准库没有内置优先队列，虽然个别在线刷题平台提供了第三方堆包，但大多数公司面试使用的白板编辑器并没有预装，提前背熟一个二十多行的数组二叉堆模板在遇到 Top-K 和 Dijkstra 时会非常加分。

## Overflow-Safe Binary Search (Lower & Upper Bound) (防溢出二分查找（左边界与右边界）)

Computes midpoints cleanly via `left + ((right - left) >>> 1)` with both `lowerBound` and `upperBound` ready for range queries.

```javascript
function lowerBound(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + ((right - left) >>> 1);
    if (nums[mid] >= target) right = mid - 1;
    else left = mid + 1;
  }
  return left;
}

function upperBound(nums, target) {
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

Track character frequencies in a native `Map`, expanding the right edge each step and shrinking the left edge whenever the window breaks its constraint.

```javascript
function longestUniqueSubstring(s) {
  const freq = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    freq.set(ch, (freq.get(ch) || 0) + 1);
    while (freq.get(ch) > 1) {
      const leftCh = s[left++];
      freq.set(leftCh, freq.get(leftCh) - 1);
    }
    if (right - left + 1 > best) best = right - left + 1;
  }
  return best;
}
```

## Opposite-Direction Two Pointers & Deduplication (3Sum) (相向双指针与有序去重（三数之和）)

Sort with a numeric comparator, anchor one element, and move `left`/`right` pointers inward while skipping duplicates cleanly.

```javascript
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  const n = nums.length;
  for (let i = 0; i < n - 2; i++) {
    if (nums[i] > 0) break;
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let left = i + 1;
    let right = n - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        res.push([nums[i], nums[left], nums[right]]);
        left++;
        right--;
        while (left < right && nums[left] === nums[left - 1]) left++;
        while (left < right && nums[right] === nums[right + 1]) right--;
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

Build an alias-free 2D prefix sum table for O(1) submatrix queries alongside a 1D difference array for O(1) range updates.

```javascript
class PrefixSum2D {
  constructor(matrix) {
    const m = matrix.length;
    const n = m > 0 ? matrix[0].length : 0;
    this.pre = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        this.pre[r + 1][c + 1] =
          matrix[r][c] + this.pre[r][c + 1] + this.pre[r + 1][c] - this.pre[r][c];
      }
    }
  }

  query(r1, c1, r2, c2) {
    return (
      this.pre[r2 + 1][c2 + 1] -
      this.pre[r1][c2 + 1] -
      this.pre[r2 + 1][c1] +
      this.pre[r1][c1]
    );
  }
}

function applyRangeAdds(n, updates) {
  const diff = new Array(n + 1).fill(0);
  for (const [left, right, delta] of updates) {
    diff[left] += delta;
    if (right + 1 < n) diff[right + 1] -= delta;
  }
  const res = new Array(n).fill(0);
  let running = 0;
  for (let i = 0; i < n; i++) {
    running += diff[i];
    res[i] = running;
  }
  return res;
}
```

## Monotonic Stack (Next Greater Element) (单调栈查找右侧下一个更大元素)

Store unresolved indices in a decreasing stack and pop to record distances whenever a strictly larger element arrives.

```javascript
function nextGreaterDistances(nums) {
  const ans = new Array(nums.length).fill(0);
  const stack = [];
  for (let i = 0; i < nums.length; i++) {
    while (stack.length > 0 && nums[i] > nums[stack[stack.length - 1]]) {
      const prev = stack.pop();
      ans[prev] = i - prev;
    }
    stack.push(i);
  }
  return ans;
}
```

## Custom-Comparator Binary Heap & Top-K (面试手写自定义比较器二叉堆与 Top-K)

Defaults to a min-heap via `(a, b) => a - b` and switches to a max-heap or custom object heap simply by changing the comparator.

```javascript
class BinaryHeap {
  constructor(cmp = (a, b) => a - b) {
    this.h = [];
    this.cmp = cmp;
  }
  get size() {
    return this.h.length;
  }
  peek() {
    return this.h[0];
  }
  push(val) {
    this.h.push(val);
    let i = this.h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(this.h[p], this.h[i]) <= 0) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]];
      i = p;
    }
  }
  pop() {
    if (this.h.length === 0) return undefined;
    const top = this.h[0];
    const last = this.h.pop();
    if (this.h.length > 0) {
      this.h[0] = last;
      let i = 0;
      const n = this.h.length;
      while (true) {
        let best = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < n && this.cmp(this.h[l], this.h[best]) < 0) best = l;
        if (r < n && this.cmp(this.h[r], this.h[best]) < 0) best = r;
        if (best === i) break;
        [this.h[i], this.h[best]] = [this.h[best], this.h[i]];
        i = best;
      }
    }
    return top;
  }
}

function topKLargest(nums, k) {
  if (k <= 0) return [];
  const minHeap = new BinaryHeap((a, b) => a - b);
  for (const x of nums) {
    if (minHeap.size < k) {
      minHeap.push(x);
    } else if (x > minHeap.peek()) {
      minHeap.pop();
      minHeap.push(x);
    }
  }
  const res = [];
  while (minHeap.size > 0) res.push(minHeap.pop());
  return res.reverse();
}
```

## O(1) Cursor-Queue BFS (Unweighted Grid Shortest Path) (O(1) 游标队列 BFS（无权网格最短路径）)

Replaces O(n) `Array.shift()` with a `head` cursor and tracks visited cells in `Uint8Array` rows for zero string-key allocation.

```javascript
function shortestPathGrid(grid) {
  const rows = grid.length;
  const cols = rows > 0 ? grid[0].length : 0;
  if (rows === 0 || cols === 0 || grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) {
    return -1;
  }
  const visited = Array.from({ length: rows }, () => new Uint8Array(cols));
  const queue = [[0, 0]];
  visited[0][0] = 1;
  let head = 0;
  let steps = 0;
  const dirs = [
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

Clean closure-based backtracking with `path.slice()` snapshots and upper-bound pruning for k-combinations.

```javascript
function subsets(nums) {
  const res = [];
  const path = [];
  function dfs(start) {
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

function combine(n, k) {
  const res = [];
  const path = [];
  function dfs(start) {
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

Backed by compact `Int32Array` buffers for cache-friendly path compression, union by rank, and live component tracking.

```javascript
class UnionFind {
  constructor(n) {
    this.parent = new Int32Array(n);
    this.rank = new Int32Array(n);
    this.components = n;
    for (let i = 0; i < n; i++) this.parent[i] = i;
  }
  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }
  union(a, b) {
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
  connected(a, b) {
    return this.find(a) === this.find(b);
  }
}
```

## Self-Contained Min-Heap Dijkstra (手写小根堆 Dijkstra 单源最短路径)

Zero-dependency Dijkstra using an inline binary min-heap over `[distance, node]` pairs with lazy stale-entry skipping.

```javascript
function dijkstra(n, adj, start) {
  const dist = new Array(n).fill(Infinity);
  dist[start] = 0;
  const heap = [[0, start]];

  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };

  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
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
    const [d, u] = pop();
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

# JavaScript Coding Interview Templates / JavaScript 前端算法面试模板与避坑指南

> Interactive version: [https://algo.codefather.cn/en/templates/javascript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/javascript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/javascript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Frontend developers interviewing in JavaScript rarely fail on ideas — they get tripped up by JS quirks like lexicographical `Array.prototype.sort()` or O(n) `Array.shift()` inside BFS loops. These clean templates keep every solution fast and idiomatic.

前端工程师用 JavaScript 刷算法题时，最容易吃亏的地方并不是算法思路本身，而是语言里几个隐藏很深的默认行为，比如直接调用 `arr.sort()` 会把数字转成字符串按字典序排列，或者在广度优先搜索里频繁调用 `queue.shift()` 导致时间复杂度悄无声息地退化。这份模板把前端面试最常用的标准写法都做了性能优化，让你写出的代码既地道又高效。

## Key Pitfalls / 避坑提醒
- Always pass a comparator `nums.sort((a, b) => a - b)` — bare `.sort()` converts numbers to strings and puts `10` before `2`. / 对数字数组排序时必须传入比较函数 `nums.sort((a, b) => a - b)`，如果省略比较函数，JavaScript 会把 `[10, 2, 1]` 排成 `[1, 10, 2]`。
- Calling `queue.shift()` inside large BFS loops shifts the entire array in O(n); simply track a read index `let head = 0` for true O(1) dequeue. / 在大数据量的广度优先搜索中反复调用 `queue.shift()` 会造成每次出队都搬移整个数组，最简单又零依赖的优化方式是用一个游标变量 `let head = 0` 模拟队头前进。
- JavaScript has no built-in priority queue — memorizing a 20-line binary heap class instantly unlocks Top-K and Dijkstra problems. / JavaScript 原生没有内置优先队列，遇到 Top-K 或 Dijkstra 题目时，提前背熟一个十五行左右的数组小根堆模板，在面试现场手写出来会非常加分。

## Overflow-Safe Binary Search (防溢出二分查找模板)

Using `(left + right) >>> 1` computes the exact integer midpoint cleanly without calling `Math.floor`.

```javascript
function lowerBound(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = (left + right) >>> 1;
    if (nums[mid] >= target) right = mid - 1;
    else left = mid + 1;
  }
  return left;
}
```

## O(1) Cursor-Queue BFS (O(1) 游标队列 BFS 模板)

Avoid `Array.shift()` overhead by advancing a `head` pointer across each fixed level slice.

```javascript
function bfsGrid(grid) {
  const rows = grid.length, cols = grid[0].length;
  const queue = [[0, 0]];
  const visited = new Set(["0,0"]);
  let head = 0, steps = 0;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  while (head < queue.length) {
    const levelEnd = queue.length;
    while (head < levelEnd) {
      const [r, c] = queue[head++];
      if (r === rows - 1 && c === cols - 1) return steps;
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc, key = nr + "," + nc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 0 && !visited.has(key)) {
          visited.add(key);
          queue.push([nr, nc]);
        }
      }
    }
    steps++;
  }
  return -1;
}
```

## Compact Interview Min-Heap (面试手写精简小根堆)

A clean ~25-line binary min-heap supporting O(log n) push and pop for Top-K, Merge K Lists, and Dijkstra.

```javascript
class MinHeap {
  constructor() { this.h = []; }
  get size() { return this.h.length; }
  peek() { return this.h[0]; }
  push(val) {
    this.h.push(val);
    let i = this.h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.h[p] <= this.h[i]) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]];
      i = p;
    }
  }
  pop() {
    const top = this.h[0], last = this.h.pop();
    if (this.h.length) {
      this.h[0] = last;
      let i = 0, n = this.h.length;
      while (true) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.h[l] < this.h[s]) s = l;
        if (r < n && this.h[r] < this.h[s]) s = r;
        if (s === i) break;
        [this.h[i], this.h[s]] = [this.h[s], this.h[i]];
        i = s;
      }
    }
    return top;
  }
}
```

## Idiomatic JS Map LRU Cache (巧用原生 Map 实现极简 LRU 缓存)

JS `Map` preserves insertion order natively, making delete-and-reinsert O(1) for both `get` and `put`.

```javascript
class LRUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.map = new Map();
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }
  put(key, val) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, val);
    if (this.map.size > this.cap) {
      this.map.delete(this.map.keys().next().value);
    }
  }
}
```

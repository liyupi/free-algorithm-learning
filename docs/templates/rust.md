# Rust Coding Interview Templates / Rust 算法面试与竞赛零借用冲突模板指南

> Interactive version: [https://algo.codefather.cn/en/templates/rust?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/rust?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/rust?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Rust brings C++-class execution speed with memory safety to coding interviews and competitive programming. The key to writing fast, friction-free Rust algorithms is using half-open `usize` intervals, `Reverse` min-heaps, and flat index-based graphs instead of pointer webs. All 10 templates below compile cleanly under `rustc --edition 2021 -D warnings`.

越来越多系统编程、基础设施、量化与 Web3 团队在算法面试和程序设计竞赛中开放甚至青睐 Rust。Rust 的编译期内存安全与零成本抽象在性能上足以与 C++ 分庭抗礼，但很多开发者初次用 Rust 刷题时容易被 `usize` 无符号下溢、`Rc<RefCell<...>>` 链式图结构以及 `BinaryHeap` 默认大根堆卡住节奏。下面这十套模板全部通过 `rustc --edition 2021 -D warnings` 严格编译，用索引数组和半开区间帮你彻底避开所有权泥潭。

## Key Pitfalls / 避坑提醒
- Avoid subtracting from `usize` blindly — `mid - 1` when `mid == 0` panics in debug mode and wraps to `usize::MAX` in release mode. Always write half-open `[left, right)` binary search and cast grid coordinates to `isize` for directional bounds checks. / 在二分查找和网格搜索中千万不要轻易对 `usize` 做减一运算，例如当数组为空或 `mid == 0` 时执行 `mid - 1` 会在调试模式直接 panic、在发布模式静默回绕成 `usize::MAX`；二分查找请一律采用左闭右开区间 `[left, right)` 并令 `right = nums.len()`，网格四方向移动则先转成 `isize` 判断边界后再转回 `usize`。
- Never fight the borrow checker with `Rc<RefCell<Node>>` for graphs, tries, or DSU — store nodes in flat `Vec` arenas or `Vec<Vec<(usize, i64)>>` adjacency lists addressed by `usize` indices for zero lifetime friction. / 写图论、字典树或并查集题目时不要试图用 `Rc<RefCell<Node>>` 去模拟指针图，那只会让你在限时面试里把时间浪费在借用检查报错上；最地道且高效的做法是用平坦数组 `Vec<Vec<(usize, i64)>>` 存储邻接表、用 `usize` 下标充当节点句柄，彻底消除生命周期注解负担。
- `std::collections::BinaryHeap` is a max-heap by default; wrap items in `std::cmp::Reverse(val)` to get an instant min-heap for Top-K or Dijkstra without writing custom `Ord` boilerplate. / 标准库 `std::collections::BinaryHeap` 默认是大根堆，需要小根堆（如 Top-K 维护前 K 大元素或 Dijkstra 最短路径）时只需把元素包一层 `std::cmp::Reverse(val)`，无需手动实现冗长的 `Ord` 与 `PartialOrd` trait。
- Rust strings are UTF-8 and disallow `s[i]` indexing — operate directly on `s.as_bytes()` for O(1) ASCII problems, or collect `s.chars().collect::<Vec<char>>()` when Unicode code points are required. / Rust 的 `String` 和 `&str` 严格保证合法 UTF-8 编码，因此不支持 `s[i]` 常数下标访问；面对只包含 ASCII 字符的算法题可以直接调用 `s.as_bytes()` 按字节切片操作，需要处理多字节 Unicode 字符时则先收集为 `Vec<char>`。
- In ACM contests, calling `println!` in a tight loop locks and flushes stdout repeatedly; lock stdin/stdout once with `BufRead` and `BufWriter`, and leverage built-in bit ops like `count_ones()`, `trailing_zeros()`, and `i & i.wrapping_neg()`. / 在 ACM/ICPC 竞赛模式下，循环内反复调用 `println!` 会频繁加锁并刷新标准输出从而导致超时；应当在入口一次性锁定标准输入输出并使用 `BufRead`（或整段 `read_to_string` 配合 `split_whitespace`）搭配 `BufWriter`，同时善用内置位运算方法 `x.count_ones()`、`x.trailing_zeros()` 以及树状数组的 `i & i.wrapping_neg()`。

## Underflow-Safe Half-Open Binary Search (防下溢左闭右开二分查找（lower_bound 与 upper_bound）)

Half-open `[left, right)` binary search never subtracts 1 from `mid`, completely eliminating `usize` underflow panics even on empty slices.

```rust
pub fn lower_bound(nums: &[i32], target: i32) -> usize {
    let mut left = 0usize;
    let mut right = nums.len();
    while left < right {
        let mid = left + (right - left) / 2;
        if nums[mid] >= target {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    left
}

pub fn upper_bound(nums: &[i32], target: i32) -> usize {
    let mut left = 0usize;
    let mut right = nums.len();
    while left < right {
        let mid = left + (right - left) / 2;
        if nums[mid] > target {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    left
}
```

## Variable-Length Sliding Window (`as_bytes`) (可变长滑动窗口模板（字节切片零拷贝）)

Scans `s.as_bytes()` with a stack-allocated `[usize; 256]` frequency table for zero-allocation O(n) window maintenance.

```rust
pub fn longest_unique_substring(s: &str) -> usize {
    let bytes = s.as_bytes();
    let mut freq = [0usize; 256];
    let mut left = 0usize;
    let mut best = 0usize;

    for (right, &b) in bytes.iter().enumerate() {
        let idx = b as usize;
        freq[idx] += 1;
        while freq[idx] > 1 {
            freq[bytes[left] as usize] -= 1;
            left += 1;
        }
        best = best.max(right - left + 1);
    }
    best
}
```

## Opposite-Direction Two Pointers & Deduplication (3Sum) (相向双指针与有序去重（三数之和）)

Uses `sort_unstable()`, sums in `i64` to prevent overflow, and converges two pointers with clean outer and inner deduplication.

```rust
use std::cmp::Ordering;

pub fn three_sum(mut nums: Vec<i32>) -> Vec<[i32; 3]> {
    let n = nums.len();
    let mut res = Vec::new();
    if n < 3 {
        return res;
    }
    nums.sort_unstable();

    for i in 0..n - 2 {
        if nums[i] > 0 {
            break;
        }
        if i > 0 && nums[i] == nums[i - 1] {
            continue;
        }
        let mut left = i + 1;
        let mut right = n - 1;
        while left < right {
            let sum = i64::from(nums[i]) + i64::from(nums[left]) + i64::from(nums[right]);
            match sum.cmp(&0) {
                Ordering::Equal => {
                    res.push([nums[i], nums[left], nums[right]]);
                    left += 1;
                    right -= 1;
                    while left < right && nums[left] == nums[left - 1] {
                        left += 1;
                    }
                    while left < right && nums[right] == nums[right + 1] {
                        right -= 1;
                    }
                }
                Ordering::Less => left += 1,
                Ordering::Greater => right -= 1,
            }
        }
    }
    res
}
```

## Prefix Sum, Difference Array & Fenwick Tree (BIT) (前缀和、差分数组与树状数组（`wrapping_neg` `lowbit`）)

Combines 1D prefix sums, difference arrays, and a Fenwick Tree using `idx & idx.wrapping_neg()` for idiomatic Rust `lowbit` operations.

```rust
pub fn build_prefix_sum(nums: &[i32]) -> Vec<i64> {
    let mut pre = Vec::with_capacity(nums.len() + 1);
    pre.push(0);
    let mut acc = 0i64;
    for &x in nums {
        acc += i64::from(x);
        pre.push(acc);
    }
    pre
}

pub fn apply_range_adds(n: usize, updates: &[(usize, usize, i64)]) -> Vec<i64> {
    let mut diff = vec![0i64; n + 1];
    for &(left, right, delta) in updates {
        diff[left] += delta;
        if right + 1 < n {
            diff[right + 1] -= delta;
        }
    }
    let mut res = Vec::with_capacity(n);
    let mut running = 0i64;
    for &d in diff.iter().take(n) {
        running += d;
        res.push(running);
    }
    res
}

pub struct Fenwick {
    bit: Vec<i64>,
}

impl Fenwick {
    pub fn new(n: usize) -> Self {
        Self {
            bit: vec![0; n + 1],
        }
    }

    pub fn add(&mut self, mut idx: usize, delta: i64) {
        let n = self.bit.len() - 1;
        while idx <= n {
            self.bit[idx] += delta;
            idx += idx & idx.wrapping_neg();
        }
    }

    pub fn prefix_sum(&self, mut idx: usize) -> i64 {
        let mut sum = 0i64;
        while idx > 0 {
            sum += self.bit[idx];
            idx -= idx & idx.wrapping_neg();
        }
        sum
    }

    pub fn range_sum(&self, left: usize, right: usize) -> i64 {
        self.prefix_sum(right) - self.prefix_sum(left - 1)
    }
}
```

## Monotonic Stack (Next Greater Element) (单调栈查找右侧下一个更大元素)

Uses `while let Some(&prev) = stack.last()` for panic-free, zero-`unwrap` monotonic stack resolution in O(n).

```rust
pub fn next_greater_distances(nums: &[i32]) -> Vec<usize> {
    let mut ans = vec![0usize; nums.len()];
    let mut stack: Vec<usize> = Vec::with_capacity(nums.len());
    for (i, &val) in nums.iter().enumerate() {
        while let Some(&prev) = stack.last() {
            if val > nums[prev] {
                stack.pop();
                ans[prev] = i - prev;
            } else {
                break;
            }
        }
        stack.push(i);
    }
    ans
}
```

## BinaryHeap Max-Heap & `Reverse` Min-Heap Top-K (BinaryHeap 大根堆与 `Reverse` 小根堆 Top-K)

Pairs `BinaryHeap<Reverse<i32>>` for Top-K largest with default `BinaryHeap<i32>` for Top-K smallest.

```rust
use std::cmp::Reverse;
use std::collections::BinaryHeap;

pub fn top_k_largest(nums: &[i32], k: usize) -> Vec<i32> {
    if k == 0 {
        return Vec::new();
    }
    let mut min_heap: BinaryHeap<Reverse<i32>> = BinaryHeap::with_capacity(k + 1);
    for &x in nums {
        if min_heap.len() < k {
            min_heap.push(Reverse(x));
        } else if let Some(&Reverse(top)) = min_heap.peek() {
            if x > top {
                min_heap.pop();
                min_heap.push(Reverse(x));
            }
        }
    }
    let mut res: Vec<i32> = Vec::with_capacity(min_heap.len());
    while let Some(Reverse(v)) = min_heap.pop() {
        res.push(v);
    }
    res.reverse();
    res
}

pub fn top_k_smallest(nums: &[i32], k: usize) -> Vec<i32> {
    if k == 0 {
        return Vec::new();
    }
    let mut max_heap: BinaryHeap<i32> = BinaryHeap::with_capacity(k + 1);
    for &x in nums {
        if max_heap.len() < k {
            max_heap.push(x);
        } else if let Some(&top) = max_heap.peek() {
            if x < top {
                max_heap.pop();
                max_heap.push(x);
            }
        }
    }
    let mut res: Vec<i32> = Vec::with_capacity(max_heap.len());
    while let Some(v) = max_heap.pop() {
        res.push(v);
    }
    res.reverse();
    res
}
```

## Level-Order Grid BFS (`VecDeque`) (按层广度优先搜索（VecDeque 无权网格最短路）)

Uses `VecDeque<(usize, usize)>` with signed `isize` bounds checks so directional moves never underflow `usize`.

```rust
use std::collections::VecDeque;

pub fn shortest_path_grid(grid: &[Vec<i32>]) -> i32 {
    let rows = grid.len();
    let cols = if rows > 0 { grid[0].len() } else { 0 };
    if rows == 0 || cols == 0 || grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1 {
        return -1;
    }

    let mut visited = vec![vec![false; cols]; rows];
    let mut queue = VecDeque::new();
    queue.push_back((0usize, 0usize));
    visited[0][0] = true;
    let dirs: [(isize, isize); 4] = [(1, 0), (-1, 0), (0, 1), (0, -1)];
    let mut steps = 0i32;

    while !queue.is_empty() {
        let layer = queue.len();
        for _ in 0..layer {
            let (r, c) = match queue.pop_front() {
                Some(pos) => pos,
                None => break,
            };
            if r == rows - 1 && c == cols - 1 {
                return steps;
            }
            for (dr, dc) in dirs {
                let nr = r as isize + dr;
                let nc = c as isize + dc;
                if nr >= 0 && nr < rows as isize && nc >= 0 && nc < cols as isize {
                    let (ur, uc) = (nr as usize, nc as usize);
                    if grid[ur][uc] == 0 && !visited[ur][uc] {
                        visited[ur][uc] = true;
                        queue.push_back((ur, uc));
                    }
                }
            }
        }
        steps += 1;
    }
    -1
}
```

## Backtracking (Subsets & Pruned Combinations) (回溯搜索模板（子集与剪枝组合）)

Uses explicit helper functions taking `&mut path` and `&mut res` to avoid recursive-closure borrow errors cleanly.

```rust
fn dfs_subsets(nums: &[i32], start: usize, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) {
    res.push(path.clone());
    for i in start..nums.len() {
        path.push(nums[i]);
        dfs_subsets(nums, i + 1, path, res);
        path.pop();
    }
}

pub fn subsets(nums: &[i32]) -> Vec<Vec<i32>> {
    let mut res = Vec::new();
    let mut path = Vec::with_capacity(nums.len());
    dfs_subsets(nums, 0, &mut path, &mut res);
    res
}

fn dfs_combine(n: usize, k: usize, start: usize, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) {
    if path.len() == k {
        res.push(path.clone());
        return;
    }
    let need = k - path.len();
    for i in start..=n - need + 1 {
        path.push(i as i32);
        dfs_combine(n, k, i + 1, path, res);
        path.pop();
    }
}

pub fn combine(n: usize, k: usize) -> Vec<Vec<i32>> {
    let mut res = Vec::new();
    if k == 0 || k > n {
        return res;
    }
    let mut path = Vec::with_capacity(k);
    dfs_combine(n, k, 1, &mut path, &mut res);
    res
}
```

## Union-Find (Path Compression + Union by Rank) (并查集（路径压缩 + 按秩合并）)

Stores parents in `Vec<usize>` and ranks in `Vec<u8>` with iterative path halving and zero smart pointers.

```rust
pub struct UnionFind {
    parent: Vec<usize>,
    rank: Vec<u8>,
    components: usize,
}

impl UnionFind {
    pub fn new(n: usize) -> Self {
        Self {
            parent: (0..n).collect(),
            rank: vec![0; n],
            components: n,
        }
    }

    pub fn find(&mut self, mut x: usize) -> usize {
        while self.parent[x] != x {
            let p = self.parent[x];
            self.parent[x] = self.parent[p];
            x = self.parent[x];
        }
        x
    }

    pub fn union(&mut self, a: usize, b: usize) -> bool {
        let mut ra = self.find(a);
        let mut rb = self.find(b);
        if ra == rb {
            return false;
        }
        if self.rank[ra] < self.rank[rb] {
            std::mem::swap(&mut ra, &mut rb);
        }
        self.parent[rb] = ra;
        if self.rank[ra] == self.rank[rb] {
            self.rank[ra] += 1;
        }
        self.components -= 1;
        true
    }

    pub fn connected(&mut self, a: usize, b: usize) -> bool {
        self.find(a) == self.find(b)
    }

    pub fn components(&self) -> usize {
        self.components
    }
}
```

## Index-Graph Dijkstra & ACM Fast I/O (索引邻接表 Dijkstra 与 ACM Fast I/O 模板)

Pairs `BinaryHeap<Reverse<(i64, usize)>>` over an index-based adjacency list with a locked `BufWriter` Fast I/O helper.

```rust
use std::cmp::Reverse;
use std::collections::BinaryHeap;
use std::io::{self, BufWriter, Write};

pub const INF: i64 = i64::MAX / 4;

pub fn dijkstra(n: usize, adj: &[Vec<(usize, i64)>], start: usize) -> Vec<i64> {
    let mut dist = vec![INF; n];
    let mut pq: BinaryHeap<Reverse<(i64, usize)>> = BinaryHeap::new();
    dist[start] = 0;
    pq.push(Reverse((0, start)));

    while let Some(Reverse((d, u))) = pq.pop() {
        if d > dist[u] {
            continue;
        }
        for &(v, w) in &adj[u] {
            let nd = d + w;
            if nd < dist[v] {
                dist[v] = nd;
                pq.push(Reverse((nd, v)));
            }
        }
    }
    dist
}

pub fn write_distances_fast(dist: &[i64]) -> io::Result<()> {
    let stdout = io::stdout();
    let mut out = BufWriter::new(stdout.lock());
    for &d in dist {
        if d >= INF {
            writeln!(out, "-1")?;
        } else {
            writeln!(out, "{}", d)?;
        }
    }
    out.flush()
}
```

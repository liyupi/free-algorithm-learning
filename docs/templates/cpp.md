# C++ Coding Interview Templates / C++17 STL 算法面试与 ACM/ICPC 竞赛模板大全

> Interactive version: [https://algo.codefather.cn/en/templates/cpp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/cpp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/cpp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

C++ combines bare-metal speed with the expressive STL, making it the undisputed gold standard for ACM/ICPC contests and systems-oriented interviews. Mastering C++17 structured bindings, Fast I/O, Fenwick Tree bit tricks, and overflow-safe containers keeps your solutions compact and lightning fast.

C++ 凭借贴近硬件的执行效率与极其完备的 STL 容器和算法库，在 ACM/ICPC 程序设计竞赛、基础架构开发以及高性能后端面试中拥有不可替代的地位。善用 C++17 的结构化绑定、Fast I/O 加速流、树状数组 `lowbit` 位运算以及 `priority_queue` 小根堆写法，可以让你在保持毫秒级运行速度的同时，把代码写得像脚本语言一样干净利落。下面这十套模板全部通过 `g++ -std=c++17 -Wall -Wextra` 严格检查，适合面试与竞赛直接复用。

## Key Pitfalls / 避坑提醒
- In ACM/ICPC contests with `10^5+` inputs, always place `std::ios::sync_with_stdio(false); std::cin.tie(nullptr);` at the top of `main()` and print `'\n'` instead of `std::endl` (which flushes every single line). / 在 ACM/ICPC 竞赛或笔试机试处理十万级以上输入数据时，如果保留 `cin` 和 `cout` 与 C 标准流的默认同步会导致严重超时，请务必在 `main` 函数开头加上 `std::ios::sync_with_stdio(false); std::cin.tie(nullptr);`，并且输出换行时使用 `'\n'`，避免每行都用会强制刷新缓冲区的 `std::endl`。
- `vec.size()` returns unsigned `size_t`, so `vec.size() - 1` underflows to `SIZE_MAX` on an empty vector; convert once with `int n = static_cast<int>(vec.size())` or write `i + 1 < vec.size()`. / 容器成员函数 `vec.size()` 返回的是无符号整数 `size_t`，当数组为空时直接写 `i < vec.size() - 1` 会发生无符号下溢变成超大整数并触发越界崩溃，日常编码应养成先转成 `int n = static_cast<int>(vec.size())` 或改写为 `i + 1 < vec.size()` 的好习惯。
- Switch accumulators, products, and shortest-path distances to `long long` (`1LL * a * b`) with `LLONG_MAX / 4` as infinity whenever totals can exceed `2.1 × 10^9`. / 在前缀和累加、树状数组查询、乘积运算和最短路径松弛过程中，两个 `int` 相加或相乘很容易突破二十一亿上限，遇到大范围数值时请尽早使用 `long long`（写作 `1LL * a * b`）并以 `LLONG_MAX / 4` 作为无穷大哨兵。
- `==` binds tighter than `&`, `|`, and `^`, so `x & 1 == 0` parses as `x & (1 == 0)` — always parenthesize `(x & 1) == 0`, and write `1LL << k` whenever `k >= 31`. / C++ 中 `==` 与 `!=` 的运算符优先级高于位运算符 `&`、`|`、`^`，直接写 `if (x & 1 == 0)` 会被解析为 `x & (1 == 0)`，判断奇偶或掩码位时务必加上括号 `if ((x & 1) == 0)`。同时左移超过三十位时必须写成 `1LL << k`，别漏掉 `LL` 导致 32 位整型溢出。
- Reading `mp[key]` on an `std::unordered_map` silently inserts a zero-initialized entry — use `mp.find(key)` for membership checks, and call `mp.reserve(n)` or supply a custom splitmix64 hash in contests to avoid anti-hash hacks. / 使用 `std::unordered_map` 时通过 `mp[key]` 读取不存在的键会悄悄插入一条默认值为零的记录，查询是否存在应使用 `mp.find(key)` 或 `mp.count(key)`；在 Codeforces 等允许构造数据攻击哈希表的竞赛里，记得调用 `mp.reserve(n)` 或改用自定义防碰撞哈希。

## Binary Search (Lower & Upper Bound) (二分查找（左边界与右边界双模板）)

Overflow-safe closed-interval `lower_bound` and `upper_bound` using bitwise midpoint shifts, ready to adapt to monotonic predicate search.

```cpp
#include <vector>

int lower_bound_idx(const std::vector<int>& nums, int target) {
    int left = 0;
    int right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] >= target) right = mid - 1;
        else left = mid + 1;
    }
    return left;
}

int upper_bound_idx(const std::vector<int>& nums, int target) {
    int left = 0;
    int right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] > target) right = mid - 1;
        else left = mid + 1;
    }
    return left;
}
```

## Variable-Length Sliding Window (Zero-Hash Array) (可变长滑动窗口模板（定长数组零哈希计数）)

Uses a stack-allocated `std::array<int, 256>` instead of a hash map for zero-allocation O(n) sliding window tracking.

```cpp
#include <algorithm>
#include <array>
#include <string>

int longest_unique_substring(const std::string& s) {
    std::array<int, 256> freq{};
    int left = 0;
    int best = 0;
    int n = static_cast<int>(s.size());
    for (int right = 0; right < n; ++right) {
        unsigned char ch = static_cast<unsigned char>(s[right]);
        ++freq[ch];
        while (freq[ch] > 1) {
            unsigned char left_ch = static_cast<unsigned char>(s[left++]);
            --freq[left_ch];
        }
        best = std::max(best, right - left + 1);
    }
    return best;
}
```

## Opposite-Direction Two Pointers & Deduplication (3Sum) (相向双指针与有序去重（三数之和）)

Sorts with `std::sort`, sums in `long long` to prevent overflow, and cleanly skips duplicates on both outer and inner pointers.

```cpp
#include <algorithm>
#include <vector>

std::vector<std::vector<int>> three_sum(std::vector<int> nums) {
    std::sort(nums.begin(), nums.end());
    std::vector<std::vector<int>> res;
    int n = static_cast<int>(nums.size());
    for (int i = 0; i < n - 2; ++i) {
        if (nums[i] > 0) break;
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int left = i + 1;
        int right = n - 1;
        while (left < right) {
            long long sum = 1LL * nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                res.push_back({nums[i], nums[left], nums[right]});
                ++left;
                --right;
                while (left < right && nums[left] == nums[left - 1]) ++left;
                while (left < right && nums[right] == nums[right + 1]) --right;
            } else if (sum < 0) {
                ++left;
            } else {
                --right;
            }
        }
    }
    return res;
}
```

## Prefix Sum, Difference Array & Fenwick Tree (BIT) (前缀和、差分数组与树状数组（Fenwick Tree `lowbit`）)

Covers static 1D prefix sums, offline range updates via difference arrays, and dynamic O(log n) Fenwick Tree queries using the `i & -i` lowbit trick.

```cpp
#include <tuple>
#include <vector>

std::vector<long long> build_prefix_sum(const std::vector<int>& nums) {
    std::vector<long long> pre(nums.size() + 1, 0);
    for (std::size_t i = 0; i < nums.size(); ++i) {
        pre[i + 1] = pre[i] + nums[i];
    }
    return pre;
}

std::vector<long long> apply_range_adds(
    int n,
    const std::vector<std::tuple<int, int, long long>>& updates
) {
    std::vector<long long> diff(n + 1, 0);
    for (auto [left, right, delta] : updates) {
        diff[left] += delta;
        if (right + 1 < n) diff[right + 1] -= delta;
    }
    std::vector<long long> res(n, 0);
    long long running = 0;
    for (int i = 0; i < n; ++i) {
        running += diff[i];
        res[i] = running;
    }
    return res;
}

struct Fenwick {
    int n;
    std::vector<long long> bit;

    explicit Fenwick(int n) : n(n), bit(n + 1, 0) {}

    void add(int idx, long long delta) {
        for (int i = idx; i <= n; i += i & -i) {
            bit[i] += delta;
        }
    }

    long long prefix_sum(int idx) const {
        long long sum = 0;
        for (int i = idx; i > 0; i -= i & -i) {
            sum += bit[i];
        }
        return sum;
    }

    long long range_sum(int left, int right) const {
        return prefix_sum(right) - prefix_sum(left - 1);
    }
};
```

## Monotonic Stack (Next Greater Element) (单调栈查找右侧下一个更大元素)

Uses a pre-reserved `std::vector<int>` as a cache-friendly monotonic stack to resolve next-greater distances in O(n).

```cpp
#include <vector>

std::vector<int> next_greater_distances(const std::vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    std::vector<int> ans(n, 0);
    std::vector<int> st;
    st.reserve(n);
    for (int i = 0; i < n; ++i) {
        while (!st.empty() && nums[i] > nums[st.back()]) {
            int prev = st.back();
            st.pop_back();
            ans[prev] = i - prev;
        }
        st.push_back(i);
    }
    return ans;
}
```

## Priority Queue Min-Heap & Max-Heap Top-K (优先队列小根堆与大根堆 Top-K)

Pairs a `std::greater<int>` min-heap for Top-K largest with the default max-heap for Top-K smallest.

```cpp
#include <algorithm>
#include <functional>
#include <queue>
#include <vector>

std::vector<int> top_k_largest(const std::vector<int>& nums, int k) {
    if (k <= 0) return {};
    std::priority_queue<int, std::vector<int>, std::greater<int>> min_heap;
    for (int x : nums) {
        if (static_cast<int>(min_heap.size()) < k) {
            min_heap.push(x);
        } else if (x > min_heap.top()) {
            min_heap.pop();
            min_heap.push(x);
        }
    }
    std::vector<int> res;
    res.reserve(min_heap.size());
    while (!min_heap.empty()) {
        res.push_back(min_heap.top());
        min_heap.pop();
    }
    std::reverse(res.begin(), res.end());
    return res;
}

std::vector<int> top_k_smallest(const std::vector<int>& nums, int k) {
    if (k <= 0) return {};
    std::priority_queue<int> max_heap;
    for (int x : nums) {
        if (static_cast<int>(max_heap.size()) < k) {
            max_heap.push(x);
        } else if (x < max_heap.top()) {
            max_heap.pop();
            max_heap.push(x);
        }
    }
    std::vector<int> res;
    res.reserve(max_heap.size());
    while (!max_heap.empty()) {
        res.push_back(max_heap.top());
        max_heap.pop();
    }
    std::reverse(res.begin(), res.end());
    return res;
}
```

## Level-Order Grid BFS (C++17) (按层广度优先搜索（无权网格最短路径）)

Combines `std::queue<std::pair<int, int>>` with C++17 structured bindings to find unweighted shortest grid paths.

```cpp
#include <queue>
#include <utility>
#include <vector>

int shortest_path_grid(const std::vector<std::vector<int>>& grid) {
    int rows = static_cast<int>(grid.size());
    int cols = rows > 0 ? static_cast<int>(grid[0].size()) : 0;
    if (rows == 0 || cols == 0 || grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1) {
        return -1;
    }
    std::vector<std::vector<char>> visited(rows, std::vector<char>(cols, 0));
    std::queue<std::pair<int, int>> q;
    q.push({0, 0});
    visited[0][0] = 1;
    static constexpr int DIRS[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    int steps = 0;

    while (!q.empty()) {
        int layer = static_cast<int>(q.size());
        for (int i = 0; i < layer; ++i) {
            auto [r, c] = q.front();
            q.pop();
            if (r == rows - 1 && c == cols - 1) return steps;
            for (const auto& d : DIRS) {
                int nr = r + d[0];
                int nc = c + d[1];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                    && grid[nr][nc] == 0 && !visited[nr][nc]) {
                    visited[nr][nc] = 1;
                    q.push({nr, nc});
                }
            }
        }
        ++steps;
    }
    return -1;
}
```

## Backtracking (Subsets & Pruned Combinations) (回溯搜索模板（子集与剪枝组合）)

Uses zero-overhead reference-passing helpers (avoiding `std::function` indirection) with upper-bound pruning for k-combinations.

```cpp
#include <vector>

void dfs_subsets(
    const std::vector<int>& nums,
    int start,
    std::vector<int>& path,
    std::vector<std::vector<int>>& res
) {
    res.push_back(path);
    int n = static_cast<int>(nums.size());
    for (int i = start; i < n; ++i) {
        path.push_back(nums[i]);
        dfs_subsets(nums, i + 1, path, res);
        path.pop_back();
    }
}

std::vector<std::vector<int>> subsets(const std::vector<int>& nums) {
    std::vector<std::vector<int>> res;
    std::vector<int> path;
    dfs_subsets(nums, 0, path, res);
    return res;
}

void dfs_combine(
    int n,
    int k,
    int start,
    std::vector<int>& path,
    std::vector<std::vector<int>>& res
) {
    if (static_cast<int>(path.size()) == k) {
        res.push_back(path);
        return;
    }
    int need = k - static_cast<int>(path.size());
    for (int i = start; i <= n - need + 1; ++i) {
        path.push_back(i);
        dfs_combine(n, k, i + 1, path, res);
        path.pop_back();
    }
}

std::vector<std::vector<int>> combine(int n, int k) {
    if (k <= 0 || k > n) return {};
    std::vector<std::vector<int>> res;
    std::vector<int> path;
    path.reserve(k);
    dfs_combine(n, k, 1, path, res);
    return res;
}
```

## Compact Union-Find (Path Compression + Union by Rank) (紧凑型并查集（路径压缩 + 按秩合并）)

Initializes with `std::iota`, uses iterative path halving plus union by rank to prevent stack overflow, and tracks live components.

```cpp
#include <numeric>
#include <utility>
#include <vector>

struct DSU {
    std::vector<int> parent;
    std::vector<int> rank_arr;
    int components;

    explicit DSU(int n) : parent(n), rank_arr(n, 0), components(n) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    bool unite(int a, int b) {
        int ra = find(a);
        int rb = find(b);
        if (ra == rb) return false;
        if (rank_arr[ra] < rank_arr[rb]) std::swap(ra, rb);
        parent[rb] = ra;
        if (rank_arr[ra] == rank_arr[rb]) ++rank_arr[ra];
        --components;
        return true;
    }

    bool connected(int a, int b) {
        return find(a) == find(b);
    }
};
```

## C++17 Min-Heap Dijkstra & ACM Fast I/O (C++17 小根堆 Dijkstra 与 ACM Fast I/O 模板)

Includes the essential ACM `fast_io()` setup alongside a `long long`, structured-binding min-heap Dijkstra implementation.

```cpp
#include <climits>
#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>

inline void fast_io() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
}

std::vector<long long> dijkstra(
    int n,
    const std::vector<std::vector<std::pair<int, int>>>& adj,
    int start
) {
    using State = std::pair<long long, int>;
    constexpr long long INF = LLONG_MAX / 4;
    std::vector<long long> dist(n, INF);
    std::priority_queue<State, std::vector<State>, std::greater<State>> pq;
    dist[start] = 0;
    pq.push({0, start});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            long long nd = d + w;
            if (nd < dist[v]) {
                dist[v] = nd;
                pq.push({nd, v});
            }
        }
    }
    return dist;
}
```

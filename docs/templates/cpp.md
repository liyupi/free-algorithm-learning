# C++ Coding Interview Templates / C++17 STL 算法面试与竞赛标准模板

> Interactive version: [https://algo.codefather.cn/en/templates/cpp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/cpp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/cpp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

C++ combines bare-metal speed with the expressive STL. Mastering C++17 structured bindings, min-heap declarations, and `<algorithm>` utilities keeps your solutions both ultra-fast and compact.

C++ 凭借接近硬件的执行效率和极其强大的 STL 算法库，在算法竞赛、基础架构以及高性能后端面试里拥有不可替代的地位。用好 C++17 的结构化绑定、`priority_queue` 小根堆声明和 `std::lower_bound`，可以让你在保持极致运行速度的同时，把代码写得和脚本语言一样利落干净。

## Key Pitfalls / 避坑提醒
- `vec.size()` is unsigned `size_t` — writing `vec.size() - 1` on an empty vector underflows to `SIZE_MAX`. Cast to `int` or write `i + 1 < vec.size()`. / 调用 `vec.size()` 返回的是无符号整数 `size_t`，当数组为空时直接写 `i < vec.size() - 1` 会发生无符号下溢变成超大整数并引发越界崩溃，养成先转成 `int` 或写成 `i + 1 < vec.size()` 的习惯非常重要。
- Always switch accumulators and products to `long long` (`1LL * a * b`) whenever sums can exceed `2.1 × 10^9`. / 在求和或累乘的动态规划与前缀和题目中，两个 `int` 相加或相乘很容易突破二十一亿上限，遇到大范围累加时请提前使用 `long long`（`1LL * a * b`）。

## C++17 Min-Heap Dijkstra (C++17 小根堆 Dijkstra 模板)

Combines `std::greater<>` min-heap ordering with C++17 structured bindings for crisp shortest-path code.

```cpp
#include <vector>
#include <queue>
#include <climits>

std::vector<int> dijkstra(int n, const std::vector<std::vector<std::pair<int, int>>>& adj, int start) {
    using P = std::pair<int, int>;
    std::vector<int> dist(n, INT_MAX);
    std::priority_queue<P, std::vector<P>, std::greater<P>> pq;
    dist[start] = 0;
    pq.push({0, start});
    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}
```

## Compact Union-Find (Path Compression) (紧凑型并查集（路径压缩 + 按大小合并）)

Initializes with `std::iota` and merges smaller sets into larger ones for near-O(1) connectivity.

```cpp
#include <vector>
#include <numeric>
#include <utility>

struct DSU {
    std::vector<int> p, sz;
    explicit DSU(int n) : p(n), sz(n, 1) { std::iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) std::swap(a, b);
        p[b] = a;
        sz[a] += sz[b];
        return true;
    }
};
```

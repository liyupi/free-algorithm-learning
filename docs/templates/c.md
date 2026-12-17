# C Coding Interview Templates / C 语言（C11）算法面试、嵌入式机试与 ACM 模板大全

> Interactive version: [https://algo.codefather.cn/en/templates/c?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/c?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/c?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Pure C remains essential for embedded, OS kernel, database systems interviews, and university algorithm exams. Without STL containers, clean C11 mastery comes down to overflow-safe `qsort` comparators, array stacks/queues, Fenwick Trees, and forward-star graphs with compact binary heaps. All 10 templates compile with zero warnings under `gcc -std=c11 -Wall -Wextra`.

在嵌入式开发、操作系统内核、数据库引擎面试以及高校数据结构课程机试中，纯 C 语言依然是绕不开的核心考核语言。没有 C++ STL 的辅助并不意味着代码一定要又长又乱，掌握好 `qsort` 防溢出三路比较器、数组模拟栈与队列、基于 `i & -i` 的树状数组以及 ACM 经典的链式前向星存图加手写二叉堆，你一样可以用干净利落的纯 C11 攻克所有高频算法题。下面十套模板全部通过 `gcc -std=c11 -Wall -Wextra` 零告警验证。

## Key Pitfalls / 避坑提醒
- `memset` fills byte by byte: `0`, `-1`, and `0x3f` (giving `0x3f3f3f3f` for `int` infinity) work cleanly, whereas `memset(a, 1, sizeof(a))` fills every 32-bit `int` with `0x01010101` (16,843,009) instead of `1`. / 使用 `memset` 初始化整数数组时要格外小心，因为 `memset` 是按字节填充的，像 `memset(a, 0, sizeof(a))`、`memset(a, -1, sizeof(a))` 以及常用于最短路径无穷大的 `memset(dist, 0x3f, sizeof(dist))` 都能正确生效，但 `memset(a, 1, sizeof(a))` 会把每个 `int` 填成 `0x01010101`（也就是 `16843009`），并不会得到 `1`。
- Never return `*(const int *)a - *(const int *)b` in a `qsort` comparator because subtraction overflows signed `int`; always write `(x > y) - (x < y)` for safe branchless three-way comparison. / 给标准库 `qsort` 编写整数比较函数时千万不要直接返回 `*(const int *)a - *(const int *)b`，当正负大数相减时会发生有符号整数溢出；最稳健又没有分支预测惩罚的写法是先解引用成 `x` 和 `y`，再返回 `(x > y) - (x < y)`。
- Never declare giant local arrays like `int dp[1000000]` on the stack, which typically overflows the 1–8 MB stack limit with a segfault; allocate large buffers on the heap with `malloc`/`calloc` (and `free` them) or use `static` arrays in contests. / 切忌在函数内部定义超大局部数组（例如 `int dp[1000000]`），因为操作系统默认给线程分配的调用栈通常只有一到八兆字节，超大局部数组会直接触发栈溢出段错误；大数组请使用 `malloc`/`calloc` 分配到堆上（用完记得 `free`），在竞赛中也可以声明为 `static` 或全局数组。
- Never put `strlen(s)` inside a `for` loop condition — it rescans until `'\0'` on every iteration, turning an O(n) scan into O(n²). Always hoist `size_t n = strlen(s);` before the loop. / 扫描 C 字符串时绝对不要把 `strlen(s)` 直接写在 `for` 循环条件里（如 `for (size_t i = 0; i < strlen(s); i++)`），因为 `strlen` 每次调用都要从头遍历到空字符 `'\0'`，会让原本线性的扫描悄悄退化成 O(n^2) 超时；务必在循环前先用 `size_t n = strlen(s);` 缓存长度。
- For massive ACM inputs, pair `scanf`/`printf` or a `getchar()` fast integer reader to eliminate I/O bottlenecks, always parenthesize bitwise checks like `(x & 1) == 0`, and use `1LL << k` for shifts beyond 30 bits. / 在 ACM 竞赛中读取百万级整数时，`scanf`/`printf` 已经比未解绑的 `cin` 快很多，而手写基于 `getchar()` 的快速读入函数还能进一步缩短读写耗时。另外位运算与比较符混用时请务必加括号写成 `(x & 1) == 0`，超过三十位的位移则写作 `1LL << k`。

## Binary Search (Lower & Upper Bound) (二分查找（左边界与右边界双模板）)

Overflow-safe closed-interval `lower_bound` and `upper_bound` using bitwise midpoint shifts in pure C11.

```c
#include <stddef.h>

int lower_bound_c(const int *nums, int n, int target) {
    int left = 0;
    int right = n - 1;
    while (left <= right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] >= target) right = mid - 1;
        else left = mid + 1;
    }
    return left;
}

int upper_bound_c(const int *nums, int n, int target) {
    int left = 0;
    int right = n - 1;
    while (left <= right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] > target) right = mid - 1;
        else left = mid + 1;
    }
    return left;
}
```

## Variable-Length Sliding Window (Hoisted `strlen`) (可变长滑动窗口模板（提前缓存 strlen）)

Hoists `strlen(s)` once before the loop and tracks frequencies in a stack-allocated `int freq[256]` table.

```c
#include <stddef.h>
#include <string.h>

int longest_unique_substring(const char *s) {
    if (s == NULL) return 0;
    size_t n = strlen(s);
    int freq[256] = {0};
    size_t left = 0;
    size_t best = 0;

    for (size_t right = 0; right < n; ++right) {
        unsigned char ch = (unsigned char)s[right];
        freq[ch]++;
        while (freq[ch] > 1) {
            unsigned char left_ch = (unsigned char)s[left++];
            freq[left_ch]--;
        }
        size_t len = right - left + 1;
        if (len > best) best = len;
    }
    return (int)best;
}
```

## Two Pointers & Overflow-Safe `qsort` Deduplication (3Sum) (相向双指针与防溢出 qsort 去重（三数之和）)

Pairs a branchless, overflow-safe `qsort` comparator with opposite-direction two pointers and clean duplicate skipping.

```c
#include <stdlib.h>

static int cmp_int_asc(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

int three_sum(int *nums, int n, int (*out)[3], int max_out) {
    if (nums == NULL || n < 3) return 0;
    qsort(nums, (size_t)n, sizeof(int), cmp_int_asc);
    int count = 0;

    for (int i = 0; i < n - 2; ++i) {
        if (nums[i] > 0) break;
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int left = i + 1;
        int right = n - 1;
        while (left < right) {
            long long sum = (long long)nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                if (count < max_out) {
                    out[count][0] = nums[i];
                    out[count][1] = nums[left];
                    out[count][2] = nums[right];
                    count++;
                }
                left++;
                right--;
                while (left < right && nums[left] == nums[left - 1]) left++;
                while (left < right && nums[right] == nums[right + 1]) right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }
    return count;
}
```

## Prefix Sum, Difference Array & Fenwick Tree (BIT) (前缀和、差分数组与树状数组（Fenwick Tree `lowbit`）)

Pure C11 1D prefix sums, difference arrays, and a heap-allocated Fenwick Tree powered by `i & -i`.

```c
#include <stdbool.h>
#include <stdlib.h>

void build_prefix_sum(const int *nums, int n, long long *pre) {
    pre[0] = 0;
    for (int i = 0; i < n; ++i) {
        pre[i + 1] = pre[i] + nums[i];
    }
}

bool apply_range_adds(int n, const int (*updates)[3], int m, long long *out) {
    if (n <= 0) return true;
    long long *diff = (long long *)calloc((size_t)(n + 1), sizeof(long long));
    if (diff == NULL) return false;
    for (int i = 0; i < m; ++i) {
        int left = updates[i][0];
        int right = updates[i][1];
        long long delta = updates[i][2];
        diff[left] += delta;
        if (right + 1 < n) diff[right + 1] -= delta;
    }
    long long running = 0;
    for (int i = 0; i < n; ++i) {
        running += diff[i];
        out[i] = running;
    }
    free(diff);
    return true;
}

typedef struct {
    int n;
    long long *bit;
} Fenwick;

bool fenwick_init(Fenwick *fw, int n) {
    fw->n = n;
    fw->bit = (long long *)calloc((size_t)(n + 1), sizeof(long long));
    return fw->bit != NULL;
}

void fenwick_add(Fenwick *fw, int idx, long long delta) {
    for (int i = idx; i <= fw->n; i += i & -i) {
        fw->bit[i] += delta;
    }
}

long long fenwick_prefix(const Fenwick *fw, int idx) {
    long long sum = 0;
    for (int i = idx; i > 0; i -= i & -i) {
        sum += fw->bit[i];
    }
    return sum;
}

long long fenwick_range(const Fenwick *fw, int left, int right) {
    return fenwick_prefix(fw, right) - fenwick_prefix(fw, left - 1);
}

void fenwick_free(Fenwick *fw) {
    free(fw->bit);
    fw->bit = NULL;
    fw->n = 0;
}
```

## Array-Backed Monotonic Stack (数组模拟单调栈（右侧下一个更大元素）)

Heap-allocated array stack with a simple `top` pointer that computes next-greater distances in O(n) with zero memory leaks.

```c
#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool next_greater_distances(const int *nums, int n, int *ans) {
    if (n <= 0) return true;
    memset(ans, 0, (size_t)n * sizeof(int));
    int *stack = (int *)malloc((size_t)n * sizeof(int));
    if (stack == NULL) return false;

    int top = 0;
    for (int i = 0; i < n; ++i) {
        while (top > 0 && nums[i] > nums[stack[top - 1]]) {
            int prev = stack[--top];
            ans[prev] = i - prev;
        }
        stack[top++] = i;
    }
    free(stack);
    return true;
}
```

## Hand-Rolled Binary Min-Heap & Top-K in C11 (纯 C 手写二叉小根堆与 Top-K 模板)

Zero-dependency array-backed binary min-heap supporting O(log n) push/pop, paired with an O(n log k) Top-K helper.

```c
#include <stdbool.h>
#include <stdlib.h>

typedef struct {
    int *data;
    int size;
    int cap;
} MinHeap;

bool heap_init(MinHeap *h, int cap) {
    h->data = (int *)malloc((size_t)cap * sizeof(int));
    h->size = 0;
    h->cap = h->data != NULL ? cap : 0;
    return h->data != NULL;
}

void heap_push(MinHeap *h, int val) {
    int i = h->size++;
    h->data[i] = val;
    while (i > 0) {
        int p = (i - 1) >> 1;
        if (h->data[p] <= h->data[i]) break;
        int tmp = h->data[p];
        h->data[p] = h->data[i];
        h->data[i] = tmp;
        i = p;
    }
}

int heap_pop(MinHeap *h) {
    int top = h->data[0];
    h->data[0] = h->data[--h->size];
    int i = 0;
    while (true) {
        int best = i;
        int l = 2 * i + 1;
        int r = 2 * i + 2;
        if (l < h->size && h->data[l] < h->data[best]) best = l;
        if (r < h->size && h->data[r] < h->data[best]) best = r;
        if (best == i) break;
        int tmp = h->data[i];
        h->data[i] = h->data[best];
        h->data[best] = tmp;
        i = best;
    }
    return top;
}

void heap_free(MinHeap *h) {
    free(h->data);
    h->data = NULL;
    h->size = 0;
    h->cap = 0;
}

int top_k_largest(const int *nums, int n, int k, int *out) {
    if (k <= 0 || n <= 0) return 0;
    MinHeap h;
    if (!heap_init(&h, k)) return -1;
    for (int i = 0; i < n; ++i) {
        if (h.size < k) {
            heap_push(&h, nums[i]);
        } else if (nums[i] > h.data[0]) {
            heap_pop(&h);
            heap_push(&h, nums[i]);
        }
    }
    int count = h.size;
    for (int i = count - 1; i >= 0; --i) {
        out[i] = heap_pop(&h);
    }
    heap_free(&h);
    return count;
}
```

## Array-Queue Level-Order Grid BFS (数组队列按层 BFS（无权网格最短路径）)

Uses row-major indexing and a flat `head`/`tail` array queue for clean O(R × C) unweighted grid shortest paths.

```c
#include <stdlib.h>

int shortest_path_grid(const int *grid, int rows, int cols) {
    if (rows <= 0 || cols <= 0) return -1;
    int total = rows * cols;
    if (grid[0] == 1 || grid[total - 1] == 1) return -1;

    unsigned char *visited = (unsigned char *)calloc((size_t)total, sizeof(unsigned char));
    int *qr = (int *)malloc((size_t)total * sizeof(int));
    int *qc = (int *)malloc((size_t)total * sizeof(int));
    if (visited == NULL || qr == NULL || qc == NULL) {
        free(visited);
        free(qr);
        free(qc);
        return -1;
    }

    static const int DIRS[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    int head = 0, tail = 0, steps = 0;
    qr[tail] = 0;
    qc[tail] = 0;
    tail++;
    visited[0] = 1;

    int ans = -1;
    while (head < tail) {
        int level_end = tail;
        while (head < level_end) {
            int r = qr[head];
            int c = qc[head];
            head++;
            if (r == rows - 1 && c == cols - 1) {
                ans = steps;
                goto cleanup;
            }
            for (int d = 0; d < 4; ++d) {
                int nr = r + DIRS[d][0];
                int nc = c + DIRS[d][1];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                    int idx = nr * cols + nc;
                    if (grid[idx] == 0 && !visited[idx]) {
                        visited[idx] = 1;
                        qr[tail] = nr;
                        qc[tail] = nc;
                        tail++;
                    }
                }
            }
        }
        steps++;
    }

cleanup:
    free(visited);
    free(qr);
    free(qc);
    return ans;
}
```

## Zero-Allocation Callback Backtracking (Subsets & Combinations) (零分配回调式回溯搜索（子集与剪枝组合）)

Idiomatic C backtracking using a `visit(path, len, ctx)` callback to consume solutions cleanly with zero jagged-array allocations.

```c
#include <stddef.h>

typedef void (*BacktrackVisitor)(const int *path, int len, void *ctx);

static void dfs_subsets(
    const int *nums,
    int n,
    int start,
    int *path,
    int depth,
    BacktrackVisitor visit,
    void *ctx
) {
    visit(path, depth, ctx);
    for (int i = start; i < n; ++i) {
        path[depth] = nums[i];
        dfs_subsets(nums, n, i + 1, path, depth + 1, visit, ctx);
    }
}

void generate_subsets(const int *nums, int n, int *path_buf, BacktrackVisitor visit, void *ctx) {
    if (n < 0 || path_buf == NULL || visit == NULL) return;
    dfs_subsets(nums, n, 0, path_buf, 0, visit, ctx);
}

static void dfs_combine(
    int n,
    int k,
    int start,
    int *path,
    int depth,
    BacktrackVisitor visit,
    void *ctx
) {
    if (depth == k) {
        visit(path, k, ctx);
        return;
    }
    int need = k - depth;
    for (int i = start; i <= n - need + 1; ++i) {
        path[depth] = i;
        dfs_combine(n, k, i + 1, path, depth + 1, visit, ctx);
    }
}

void generate_combinations(int n, int k, int *path_buf, BacktrackVisitor visit, void *ctx) {
    if (k <= 0 || k > n || path_buf == NULL || visit == NULL) return;
    dfs_combine(n, k, 1, path_buf, 0, visit, ctx);
}
```

## Union-Find (Path Compression + Union by Rank) (并查集（路径压缩 + 按秩合并）)

Clean C11 DSU struct combining iterative path halving, union by rank, component tracking, and deterministic cleanup.

```c
#include <stdbool.h>
#include <stdlib.h>

typedef struct {
    int *parent;
    int *rank;
    int components;
} DSU;

bool dsu_init(DSU *dsu, int n) {
    dsu->parent = (int *)malloc((size_t)n * sizeof(int));
    dsu->rank = (int *)calloc((size_t)n, sizeof(int));
    if (dsu->parent == NULL || dsu->rank == NULL) {
        free(dsu->parent);
        free(dsu->rank);
        dsu->parent = NULL;
        dsu->rank = NULL;
        dsu->components = 0;
        return false;
    }
    for (int i = 0; i < n; ++i) dsu->parent[i] = i;
    dsu->components = n;
    return true;
}

int dsu_find(DSU *dsu, int x) {
    while (dsu->parent[x] != x) {
        dsu->parent[x] = dsu->parent[dsu->parent[x]];
        x = dsu->parent[x];
    }
    return x;
}

bool dsu_union(DSU *dsu, int a, int b) {
    int ra = dsu_find(dsu, a);
    int rb = dsu_find(dsu, b);
    if (ra == rb) return false;
    if (dsu->rank[ra] < dsu->rank[rb]) {
        int tmp = ra;
        ra = rb;
        rb = tmp;
    }
    dsu->parent[rb] = ra;
    if (dsu->rank[ra] == dsu->rank[rb]) dsu->rank[ra]++;
    dsu->components--;
    return true;
}

bool dsu_connected(DSU *dsu, int a, int b) {
    return dsu_find(dsu, a) == dsu_find(dsu, b);
}

void dsu_free(DSU *dsu) {
    free(dsu->parent);
    free(dsu->rank);
    dsu->parent = NULL;
    dsu->rank = NULL;
    dsu->components = 0;
}
```

## Forward-Star Dijkstra & Fast `getchar` Reader (ACM C11) (链式前向星 Dijkstra 与 `getchar` 快速读入（ACM 竞赛标准写法）)

Classic ACM forward-star adjacency list (`head/to/weight/next`) with a binary min-heap Dijkstra and fast `getchar()` integer reader.

```c
#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

#define DIJKSTRA_INF (LLONG_MAX / 4)

bool fast_read_ll(long long *out) {
    int ch = getchar();
    while (ch != EOF && (ch < '0' || ch > '9') && ch != '-') {
        ch = getchar();
    }
    if (ch == EOF) return false;
    long long sign = 1;
    if (ch == '-') {
        sign = -1;
        ch = getchar();
    }
    long long val = 0;
    while (ch >= '0' && ch <= '9') {
        val = val * 10 + (ch - '0');
        ch = getchar();
    }
    *out = val * sign;
    return true;
}

typedef struct {
    int *head;
    int *to;
    int *weight;
    int *next;
    int edge_cnt;
    int n;
} Graph;

bool graph_init(Graph *g, int n, int max_edges) {
    g->n = n;
    g->edge_cnt = 0;
    g->head = (int *)malloc((size_t)n * sizeof(int));
    g->to = (int *)malloc((size_t)max_edges * sizeof(int));
    g->weight = (int *)malloc((size_t)max_edges * sizeof(int));
    g->next = (int *)malloc((size_t)max_edges * sizeof(int));
    if (!g->head || !g->to || !g->weight || !g->next) {
        free(g->head);
        free(g->to);
        free(g->weight);
        free(g->next);
        return false;
    }
    for (int i = 0; i < n; ++i) g->head[i] = -1;
    return true;
}

void graph_add_edge(Graph *g, int u, int v, int w) {
    int idx = g->edge_cnt++;
    g->to[idx] = v;
    g->weight[idx] = w;
    g->next[idx] = g->head[u];
    g->head[u] = idx;
}

void graph_free(Graph *g) {
    free(g->head);
    free(g->to);
    free(g->weight);
    free(g->next);
}

typedef struct {
    long long dist;
    int node;
} HeapItem;

bool dijkstra(const Graph *g, int start, long long *dist) {
    int cap = g->edge_cnt + g->n + 2;
    HeapItem *heap = (HeapItem *)malloc((size_t)cap * sizeof(HeapItem));
    if (heap == NULL) return false;
    int hsz = 0;

    for (int i = 0; i < g->n; ++i) dist[i] = DIJKSTRA_INF;
    dist[start] = 0;
    heap[hsz++] = (HeapItem){0, start};

    while (hsz > 0) {
        HeapItem cur = heap[0];
        heap[0] = heap[--hsz];
        int i = 0;
        while (true) {
            int best = i;
            int l = 2 * i + 1;
            int r = 2 * i + 2;
            if (l < hsz && heap[l].dist < heap[best].dist) best = l;
            if (r < hsz && heap[r].dist < heap[best].dist) best = r;
            if (best == i) break;
            HeapItem tmp = heap[i];
            heap[i] = heap[best];
            heap[best] = tmp;
            i = best;
        }

        if (cur.dist > dist[cur.node]) continue;
        for (int e = g->head[cur.node]; e != -1; e = g->next[e]) {
            int v = g->to[e];
            long long nd = cur.dist + g->weight[e];
            if (nd < dist[v]) {
                dist[v] = nd;
                int pos = hsz++;
                heap[pos] = (HeapItem){nd, v};
                while (pos > 0) {
                    int p = (pos - 1) >> 1;
                    if (heap[p].dist <= heap[pos].dist) break;
                    HeapItem tmp = heap[p];
                    heap[p] = heap[pos];
                    heap[pos] = tmp;
                    pos = p;
                }
            }
        }
    }

    free(heap);
    return true;
}
```

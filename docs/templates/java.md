# Java Coding Interview Templates / Java 后端算法面试高频模板与集合避坑指南

> Interactive version: [https://algo.codefather.cn/en/templates/java?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/java?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/java?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Java remains a flagship language for backend coding interviews. Swapping legacy `Stack` for `ArrayDeque`, guarding comparators against 32-bit overflow, and mastering these 10 clean templates immediately elevates your interview code.

在国内 Java 后端生态极其庞大的背景下，用 Java 手撕算法几乎是校招和社招工程师的必备基本功。Java 集合框架本身非常完备，但很多同学在紧张的面试里仍会顺手写出早已过时的 `Stack` 类、在比较器里写 `a - b` 触发整数减法溢出，或者用 `==` 比较两个 `Integer` 对象而掉进缓存区间的暗坑。下面这十套现代 Java 模板全部通过 Java 21 严格编译检查，能帮你写出干净、稳健且充满工程质感的面试代码。

## Key Pitfalls / 避坑提醒
- Use `ArrayDeque` for both stacks and queues rather than synchronized legacy `Stack` or pointer-heavy `LinkedList`. / 写栈或者队列时请统一使用 `ArrayDeque`，不要再使用加了方法级同步锁且早已过时的旧版 `Stack`，也尽量不要用额外分配链表节点的 `LinkedList`。
- Never write `(a, b) -> a - b` in comparators because subtraction overflows near `Integer.MIN_VALUE`; always use `Integer.compare(a, b)` or `Comparator.comparingInt(...)`. / 在 `Arrays.sort` 或 `PriorityQueue` 的自定义比较器里千万不要直接写 `(a, b) -> a - b`，一旦元素值接近 `Integer.MIN_VALUE` 和 `Integer.MAX_VALUE` 就会发生三十二位整数溢出，正确写法是使用 `Integer.compare(a, b)` 或 `Comparator.comparingInt(a -> a[0])`。
- Always compare boxed `Integer` objects with `.equals()` (or unbox to `int`) — `==` only appears to work inside the `-128..127` cache range and silently fails outside it. / 比较两个 `Integer` 包装类对象的数值是否相等时必须调用 `.equals()` 或先拆箱为 `int`，因为 JVM 默认只缓存 `-128` 到 `127` 之间的整数对象，超出这个范围用 `==` 比较会直接返回 `false`。
- Avoid `s += ch` inside loops or backtracking recursion, which allocates O(n²) temporary strings; mutate a `StringBuilder` and undo via `sb.setLength(sb.length() - 1)`. / 在循环或者递归回溯中拼接字符串时不要反复使用 `s += ch`，每次拼接都会创建全新的 `String` 对象并造成平方级内存拷贝，应当改用 `StringBuilder` 并在回溯返回时调用 `sb.setLength(sb.length() - 1)` 撤销末尾字符。
- In ACM-style contests, replace slow `Scanner` with `BufferedReader` + `StringTokenizer`, and keep in mind that `Arrays.sort(int[])` uses Dual-Pivot Quicksort which can degrade to O(n²) on adversarial inputs unless shuffled. / 在 ACM 模式机试中读取十万行以上数据时，`Scanner` 的正则解析非常慢且容易超时，应替换为 `BufferedReader` 搭配 `StringTokenizer` 和 `PrintWriter`；同时 `Arrays.sort(int[])` 使用双轴快排，遇到刻意构造的卡快排测试数据时可先随机打乱或改用采用 TimSort 的 `Integer[]`。

## Overflow-Safe Binary Search (Lower & Upper Bound) (无溢出二分查找（左边界与右边界）)

Computes midpoints via `left + ((right - left) >>> 1)` to prevent overflow, covering both `lowerBound` and `upperBound`.

```java
public class BinarySearchTemplate {
    public static int lowerBound(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] >= target) right = mid - 1;
            else left = mid + 1;
        }
        return left;
    }

    public static int upperBound(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] > target) right = mid - 1;
            else left = mid + 1;
        }
        return left;
    }
}
```

## Variable-Length Sliding Window (可变长滑动窗口模板)

Tracks character counts with `HashMap<Character, Integer>` for Unicode-safe variable-length window expansion and shrinking.

```java
import java.util.HashMap;
import java.util.Map;

public class SlidingWindowTemplate {
    public static int longestUniqueSubstring(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            freq.put(ch, freq.getOrDefault(ch, 0) + 1);
            while (freq.get(ch) > 1) {
                char leftCh = s.charAt(left++);
                freq.put(leftCh, freq.get(leftCh) - 1);
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
```

## Opposite-Direction Two Pointers & Deduplication (3Sum) (相向双指针与有序去重（三数之和）)

Sorts in place, anchors one index, and converges `left`/`right` pointers while cleanly skipping duplicate values.

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class TwoPointersTemplate {
    public static List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        int n = nums.length;
        for (int i = 0; i < n - 2; i++) {
            if (nums[i] > 0) break;
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int left = i + 1, right = n - 1;
            while (left < right) {
                long sum = (long) nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    res.add(List.of(nums[i], nums[left], nums[right]));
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
        return res;
    }
}
```

## 2D Prefix Sum & 1D Difference Array (Overflow-Safe) (二维前缀和与一维差分数组（long 防溢出）)

Uses `long` accumulators for both 2D submatrix sums and 1D difference-array reconstruction so large sums never overflow.

```java
public class PrefixDiffTemplate {
    public static class PrefixSum2D {
        private final long[][] pre;

        public PrefixSum2D(int[][] matrix) {
            int m = matrix.length;
            int n = m > 0 ? matrix[0].length : 0;
            this.pre = new long[m + 1][n + 1];
            for (int r = 0; r < m; r++) {
                for (int c = 0; c < n; c++) {
                    pre[r + 1][c + 1] =
                        matrix[r][c] + pre[r][c + 1] + pre[r + 1][c] - pre[r][c];
                }
            }
        }

        public long query(int r1, int c1, int r2, int c2) {
            return pre[r2 + 1][c2 + 1] - pre[r1][c2 + 1] - pre[r2 + 1][c1] + pre[r1][c1];
        }
    }

    public static long[] applyRangeAdds(int n, int[][] updates) {
        long[] diff = new long[n + 1];
        for (int[] u : updates) {
            int left = u[0], right = u[1], delta = u[2];
            diff[left] += delta;
            if (right + 1 < n) diff[right + 1] -= delta;
        }
        long[] res = new long[n];
        long running = 0;
        for (int i = 0; i < n; i++) {
            running += diff[i];
            res[i] = running;
        }
        return res;
    }
}
```

## Monotonic Stack with ArrayDeque (单调栈查找右侧下一个更大元素（ArrayDeque）)

Uses `ArrayDeque` as a fast non-synchronized stack to resolve every element's next greater index in O(n) time.

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class MonotonicStackTemplate {
    public static int[] nextGreaterDistances(int[] nums) {
        int n = nums.length;
        int[] ans = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && nums[i] > nums[stack.peek()]) {
                int prev = stack.pop();
                ans[prev] = i - prev;
            }
            stack.push(i);
        }
        return ans;
    }
}
```

## PriorityQueue Min-Heap & Max-Heap Top-K (PriorityQueue 小根堆与防溢出大根堆 Top-K)

Demonstrates both the default min-heap for Top-K largest and an overflow-safe `Integer.compare(b, a)` max-heap for Top-K smallest.

```java
import java.util.PriorityQueue;

public class PriorityQueueTemplate {
    public static int[] topKLargest(int[] nums, int k) {
        if (k <= 0) return new int[0];
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int x : nums) {
            if (minHeap.size() < k) {
                minHeap.offer(x);
            } else if (x > minHeap.peek()) {
                minHeap.poll();
                minHeap.offer(x);
            }
        }
        int[] res = new int[minHeap.size()];
        for (int i = res.length - 1; i >= 0; i--) {
            res[i] = minHeap.poll();
        }
        return res;
    }

    public static int[] topKSmallest(int[] nums, int k) {
        if (k <= 0) return new int[0];
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>((a, b) -> Integer.compare(b, a));
        for (int x : nums) {
            if (maxHeap.size() < k) {
                maxHeap.offer(x);
            } else if (x < maxHeap.peek()) {
                maxHeap.poll();
                maxHeap.offer(x);
            }
        }
        int[] res = new int[maxHeap.size()];
        for (int i = res.length - 1; i >= 0; i--) {
            res[i] = maxHeap.poll();
        }
        return res;
    }
}
```

## Level-Order Grid BFS (ArrayDeque) (按层广度优先搜索（无权网格最短路径）)

Expands layer by layer with `ArrayDeque<int[]>`, marking cells visited upon enqueue to prevent duplicate visits.

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class GridBfsTemplate {
    private static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    public static int shortestPathGrid(int[][] grid) {
        int rows = grid.length;
        int cols = rows > 0 ? grid[0].length : 0;
        if (rows == 0 || cols == 0 || grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1) {
            return -1;
        }
        boolean[][] visited = new boolean[rows][cols];
        Deque<int[]> queue = new ArrayDeque<>();
        queue.offer(new int[]{0, 0});
        visited[0][0] = true;
        int steps = 0;

        while (!queue.isEmpty()) {
            int size = queue.size();
            for (int i = 0; i < size; i++) {
                int[] cur = queue.poll();
                int r = cur[0], c = cur[1];
                if (r == rows - 1 && c == cols - 1) return steps;
                for (int[] d : DIRS) {
                    int nr = r + d[0], nc = c + d[1];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                            && grid[nr][nc] == 0 && !visited[nr][nc]) {
                        visited[nr][nc] = true;
                        queue.offer(new int[]{nr, nc});
                    }
                }
            }
            steps++;
        }
        return -1;
    }
}
```

## Backtracking (Subsets & Pruned Combinations) (回溯搜索模板（子集与剪枝组合）)

Snapshots `new ArrayList<>(path)` on every valid state and prunes impossible suffix branches in k-combinations.

```java
import java.util.ArrayList;
import java.util.List;

public class BacktrackingTemplate {
    public static List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        dfsSubsets(nums, 0, new ArrayList<>(), res);
        return res;
    }

    private static void dfsSubsets(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
        res.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            dfsSubsets(nums, i + 1, path, res);
            path.remove(path.size() - 1);
        }
    }

    public static List<List<Integer>> combine(int n, int k) {
        List<List<Integer>> res = new ArrayList<>();
        dfsCombine(n, k, 1, new ArrayList<>(), res);
        return res;
    }

    private static void dfsCombine(int n, int k, int start, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == k) {
            res.add(new ArrayList<>(path));
            return;
        }
        int need = k - path.size();
        for (int i = start; i <= n - need + 1; i++) {
            path.add(i);
            dfsCombine(n, k, i + 1, path, res);
            path.remove(path.size() - 1);
        }
    }
}
```

## Union-Find (Path Compression + Union by Rank) (并查集（路径压缩 + 按秩合并）)

Pairs path halving with union by rank and tracks live component counts for connectivity and MST problems.

```java
public class UnionFindTemplate {
    private final int[] parent;
    private final int[] rank;
    private int components;

    public UnionFindTemplate(int n) {
        this.parent = new int[n];
        this.rank = new int[n];
        this.components = n;
        for (int i = 0; i < n; i++) parent[i] = i;
    }

    public int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public boolean union(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (rank[ra] < rank[rb]) {
            int tmp = ra;
            ra = rb;
            rb = tmp;
        }
        parent[rb] = ra;
        if (rank[ra] == rank[rb]) rank[ra]++;
        components--;
        return true;
    }

    public boolean connected(int a, int b) {
        return find(a) == find(b);
    }

    public int getComponents() {
        return components;
    }
}
```

## Dijkstra Shortest Path (Long Distances) (Dijkstra 优先队列最短路径（long 防溢出）)

Computes single-source shortest paths using `long` distances and `Comparator.comparingLong` so large edge weights never overflow.

```java
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.PriorityQueue;

public class DijkstraTemplate {
    public static final long INF = Long.MAX_VALUE / 4;

    public static long[] dijkstra(int n, List<List<int[]>> adj, int start) {
        long[] dist = new long[n];
        Arrays.fill(dist, INF);
        dist[start] = 0;
        PriorityQueue<long[]> pq = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        pq.offer(new long[]{0L, start});

        while (!pq.isEmpty()) {
            long[] cur = pq.poll();
            long d = cur[0];
            int u = (int) cur[1];
            if (d > dist[u]) continue;
            for (int[] edge : adj.get(u)) {
                int v = edge[0];
                long nd = d + edge[1];
                if (nd < dist[v]) {
                    dist[v] = nd;
                    pq.offer(new long[]{nd, v});
                }
            }
        }
        return dist;
    }
}
```

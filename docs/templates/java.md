# Java Coding Interview Templates / Java 后端算法面试模板与集合避坑指南

> Interactive version: [https://algo.codefather.cn/en/templates/java?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/java?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/java?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Java remains a dominant language for backend coding interviews. Replacing legacy classes like `Stack` with `ArrayDeque` and avoiding integer-overflow comparators instantly makes your solutions cleaner and faster.

在国内 Java 后端生态极其庞大的背景下，用 Java 手撕算法几乎是校招和社招同学的必修课。Java 集合框架本身非常完备，但不少同学在刷题时会习惯性使用早已过时的 `Stack` 类、或者在比较器里直接写 `a - b` 导致大数减法溢出。掌握下面这几套现代 Java 标准模板，能让你的面试代码一眼看去就充满资深工程师的稳健感。

## Key Pitfalls / 避坑提醒
- Prefer `ArrayDeque` over legacy synchronized `Stack` and pointer-heavy `LinkedList` for both stack and queue operations. / 写栈或者队列时请统一使用 `ArrayDeque`，不要再使用加了同步锁且性能较慢的旧版 `Stack` 或指针开销更大的 `LinkedList`。
- Avoid `(a, b) -> a - b` in comparators due to 32-bit overflow near `Integer.MIN_VALUE`; always use `Integer.compare(a, b)`. / 在 `Arrays.sort` 或 `PriorityQueue` 的自定义比较器里，千万不要写 `(a, b) -> a - b`，当数值接近 `Integer.MIN_VALUE` 和 `Integer.MAX_VALUE` 时会直接整数溢出，正确写法是 `Integer.compare(a, b)`。
- Always compare boxed `Integer` objects with `.equals()` rather than `==`, which silently fails outside the `-128..127` cache. / 比较两个 `Integer` 包装类对象的值是否相等时必须调用 `.equals()`，因为 Java 只缓存 `-128` 到 `127` 之间的整数对象，超过这个范围用 `==` 比较会直接返回 `false`。

## Overflow-Safe Binary Search (无溢出二分查找模板)

Computing `left + ((right - left) >>> 1)` guarantees zero integer overflow even on massive arrays.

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
}
```

## Kahn's Topological Sort (ArrayDeque) (Kahn 队列拓扑排序与有向图判环)

Track in-degrees and peel zero-indegree nodes using `ArrayDeque` to sort DAGs and detect cycles in O(V + E).

```java
import java.util.*;

public class TopoSortTemplate {
    public static int[] topoSort(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            indeg[e[1]]++;
        }
        Deque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.offer(i);
        int[] order = new int[n];
        int idx = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            order[idx++] = u;
            for (int v : adj.get(u)) {
                if (--indeg[v] == 0) q.offer(v);
            }
        }
        return idx == n ? order : new int[0];
    }
}
```

## Dijkstra with PriorityQueue (Dijkstra 优先队列模板)

Use `PriorityQueue<int[]>` with `Integer.compare` for clean, overflow-safe shortest path calculation.

```java
import java.util.*;

public class DijkstraTemplate {
    public static int[] dijkstra(int n, List<List<int[]>> adj, int start) {
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[start] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.offer(new int[]{0, start});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d > dist[u]) continue;
            for (int[] edge : adj.get(u)) {
                int v = edge[0], w = edge[1];
                if (d + w < dist[v]) {
                    dist[v] = d + w;
                    pq.offer(new int[]{dist[v], v});
                }
            }
        }
        return dist;
    }
}
```

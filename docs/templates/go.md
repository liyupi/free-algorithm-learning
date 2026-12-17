# Go Coding Interview Templates / Go 语言算法面试高频模板与避坑指南

> Interactive version: [https://algo.codefather.cn/en/templates/go?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/go?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/go?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

As Go powers modern cloud-native infrastructure, more candidates interview in Golang every year. While Go shines for clean pointers and loops, shared slice backing arrays and `container/heap` conventions trip up unprepared developers. Keep these 10 idiomatic templates sharp.

随着云原生、微服务和基础设施岗位广泛采用 Go 语言，用 Go 参加大厂算法面试的开发者越来越多。Go 的切片语法和简洁控制流写起双指针与滑动窗口非常畅快，但由于切片共享底层数组、`container/heap` 必须通过包级函数触发堆调整以及字符串默认按 UTF-8 字节索引，新手一不小心就会写出隐蔽的 bug。下面这十套地道模板帮你一次覆盖所有面试高频场景并绕开 Go 刷题雷区。

## Key Pitfalls / 避坑提醒
- Never append `path` directly into `res` during backtracking — clone it with `append([]int(nil), path...)` so later mutations cannot overwrite previously recorded answers through the shared backing array. / 在回溯算法中将当前路径 `path` 加入结果集 `res` 时，千万不要直接写 `res = append(res, path)`，必须复制一份独立切片 `append([]int(nil), path...)`，否则后续修改 `path` 会直接覆写底层数组并篡改之前存好的全部答案。
- Go strings are UTF-8 byte sequences: `s[i]` indexes bytes (fine for ASCII), while non-ASCII or Unicode text must be converted to `[]rune(s)` before indexing. / Go 字符串底层按 UTF-8 字节数组存储，如果题目明确只包含英文字母可以按 `s[i]` 直接取字节；一旦输入可能出现中文或其他多字节 Unicode 字符，务必先转换为 `[]rune(s)` 再按字符下标滑动或比较。
- With `container/heap`, always call the package functions `heap.Push(&h, x)` and `heap.Pop(&h)` — invoking `h.Push` or `h.Pop` directly mutates the slice without sifting elements to restore heap order. / 使用标准库 `container/heap` 时，切记始终通过包级函数 `heap.Push(&h, x)` 和 `heap.Pop(&h)` 操作堆，千万不要直接调用方法 `h.Push(x)` 或 `h.Pop()`，因为直接调用只会操作切片尾部而完全跳过上浮和下沉调整。
- Go intentionally randomizes `map` iteration order on every run — never assume deterministic order from `range m`; extract and sort keys explicitly whenever order matters. / Go 语言的 `map` 故意在每次遍历时引入随机起点，因此绝对不要依赖 `for k, v := range m` 的输出顺序，如果题目要求按字典序或升序返回结果，请先把键收集到切片里排序后再依次输出。
- In ACM-style online judges, unbuffered `fmt.Scan` quickly times out on `10^5+` inputs; wrap stdin/stdout with `bufio.NewReaderSize` and `bufio.NewWriter` (with `defer out.Flush()`). / 在 ACM 模式的笔试机试中，`fmt.Scan` 每次读取都会触发无缓冲系统调用导致严重超时，遇到十万级以上数据时请改用 `bufio.NewReaderSize(os.Stdin, 1<<20)` 搭配 `bufio.NewWriter(os.Stdout)` 并在退出前执行 `defer out.Flush()`。

## Binary Search (Lower & Upper Bound) (二分查找（左边界与右边界双模板）)

Clean closed-interval `LowerBound` and `UpperBound` helpers that adapt effortlessly to binary-search-on-answer predicates.

```go
package template

func LowerBound(nums []int, target int) int {
	left, right := 0, len(nums)-1
	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] >= target {
			right = mid - 1
		} else {
			left = mid + 1
		}
	}
	return left
}

func UpperBound(nums []int, target int) int {
	left, right := 0, len(nums)-1
	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] > target {
			right = mid - 1
		} else {
			left = mid + 1
		}
	}
	return left
}
```

## Variable-Length Sliding Window (Rune-Safe) (可变长滑动窗口模板（UTF-8 安全）)

Converts input to `[]rune` for full Unicode safety and maintains window character counts in `map[rune]int`.

```go
package template

func LongestUniqueSubstring(s string) int {
	runes := []rune(s)
	freq := make(map[rune]int)
	left, best := 0, 0
	for right, ch := range runes {
		freq[ch]++
		for freq[ch] > 1 {
			freq[runes[left]]--
			left++
		}
		if right-left+1 > best {
			best = right - left + 1
		}
	}
	return best
}
```

## Opposite-Direction Two Pointers & Deduplication (3Sum) (相向双指针与有序去重（三数之和）)

Clones and sorts input with `sort.Ints`, then converges `left`/`right` pointers inward while skipping duplicate values.

```go
package template

import "sort"

func ThreeSum(nums []int) [][]int {
	sorted := append([]int(nil), nums...)
	sort.Ints(sorted)
	var res [][]int
	n := len(sorted)
	for i := 0; i < n-2; i++ {
		if sorted[i] > 0 {
			break
		}
		if i > 0 && sorted[i] == sorted[i-1] {
			continue
		}
		left, right := i+1, n-1
		for left < right {
			sum := sorted[i] + sorted[left] + sorted[right]
			if sum == 0 {
				res = append(res, []int{sorted[i], sorted[left], sorted[right]})
				left++
				right--
				for left < right && sorted[left] == sorted[left-1] {
					left++
				}
				for left < right && sorted[right] == sorted[right+1] {
					right--
				}
			} else if sum < 0 {
				left++
			} else {
				right--
			}
		}
	}
	return res
}
```

## 2D Prefix Sum & 1D Difference Array (int64) (二维前缀和与一维差分数组（int64 防溢出）)

Uses `int64` accumulators for both 2D submatrix queries and 1D difference-array range increments.

```go
package template

type PrefixSum2D struct {
	pre [][]int64
}

func NewPrefixSum2D(matrix [][]int) *PrefixSum2D {
	m := len(matrix)
	n := 0
	if m > 0 {
		n = len(matrix[0])
	}
	pre := make([][]int64, m+1)
	for i := range pre {
		pre[i] = make([]int64, n+1)
	}
	for r := 0; r < m; r++ {
		for c := 0; c < n; c++ {
			pre[r+1][c+1] = int64(matrix[r][c]) + pre[r][c+1] + pre[r+1][c] - pre[r][c]
		}
	}
	return &PrefixSum2D{pre: pre}
}

func (p *PrefixSum2D) Query(r1, c1, r2, c2 int) int64 {
	return p.pre[r2+1][c2+1] - p.pre[r1][c2+1] - p.pre[r2+1][c1] + p.pre[r1][c1]
}

func ApplyRangeAdds(n int, updates [][3]int) []int64 {
	diff := make([]int64, n+1)
	for _, u := range updates {
		left, right, delta := u[0], u[1], int64(u[2])
		diff[left] += delta
		if right+1 < n {
			diff[right+1] -= delta
		}
	}
	res := make([]int64, n)
	var running int64
	for i := 0; i < n; i++ {
		running += diff[i]
		res[i] = running
	}
	return res
}
```

## Monotonic Stack (Next Greater Element) (单调栈查找右侧下一个更大元素)

Simulates a decreasing index stack with a pre-sized `[]int` slice for clean O(n) next-greater resolution.

```go
package template

func NextGreaterDistances(nums []int) []int {
	ans := make([]int, len(nums))
	stack := make([]int, 0, len(nums))
	for i, val := range nums {
		for len(stack) > 0 && val > nums[stack[len(stack)-1]] {
			prev := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			ans[prev] = i - prev
		}
		stack = append(stack, i)
	}
	return ans
}
```

## Compact `container/heap` Min-Heap & Top-K (container/heap 紧凑小根堆与 Top-K)

Implements all 5 `heap.Interface` methods concisely — flip `<` to `>` in `Less` whenever you need a max-heap.

```go
package template

import "container/heap"

type IntMinHeap []int

func (h IntMinHeap) Len() int           { return len(h) }
func (h IntMinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntMinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntMinHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *IntMinHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func TopKLargest(nums []int, k int) []int {
	if k <= 0 {
		return nil
	}
	h := &IntMinHeap{}
	heap.Init(h)
	for _, x := range nums {
		if h.Len() < k {
			heap.Push(h, x)
		} else if x > (*h)[0] {
			heap.Pop(h)
			heap.Push(h, x)
		}
	}
	res := make([]int, h.Len())
	for i := len(res) - 1; i >= 0; i-- {
		res[i] = heap.Pop(h).(int)
	}
	return res
}
```

## Level-Order Grid BFS (按层广度优先搜索（无权网格最短路径）)

Advances a `head` cursor across fixed layer boundaries to compute unweighted grid shortest paths in O(R × C).

```go
package template

func ShortestPathGrid(grid [][]int) int {
	rows := len(grid)
	if rows == 0 || len(grid[0]) == 0 {
		return -1
	}
	cols := len(grid[0])
	if grid[0][0] == 1 || grid[rows-1][cols-1] == 1 {
		return -1
	}

	type cell struct{ r, c int }
	visited := make([][]bool, rows)
	for i := range visited {
		visited[i] = make([]bool, cols)
	}
	queue := []cell{{0, 0}}
	visited[0][0] = true
	dirs := [4][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}}
	head, steps := 0, 0

	for head < len(queue) {
		levelEnd := len(queue)
		for head < levelEnd {
			cur := queue[head]
			head++
			if cur.r == rows-1 && cur.c == cols-1 {
				return steps
			}
			for _, d := range dirs {
				nr, nc := cur.r+d[0], cur.c+d[1]
				if nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
					grid[nr][nc] == 0 && !visited[nr][nc] {
					visited[nr][nc] = true
					queue = append(queue, cell{nr, nc})
				}
			}
		}
		steps++
	}
	return -1
}
```

## Safe-Copy Backtracking (Subsets & Pruned Combinations) (安全深拷贝回溯模板（子集与剪枝组合）)

Demonstrates the idiomatic `append([]int(nil), path...)` copy that prevents slice-aliasing corruption during backtracking.

```go
package template

func Subsets(nums []int) [][]int {
	var res [][]int
	var path []int
	var dfs func(start int)
	dfs = func(start int) {
		res = append(res, append([]int(nil), path...))
		for i := start; i < len(nums); i++ {
			path = append(path, nums[i])
			dfs(i + 1)
			path = path[:len(path)-1]
		}
	}
	dfs(0)
	return res
}

func Combine(n, k int) [][]int {
	if k <= 0 || k > n {
		return nil
	}
	var res [][]int
	path := make([]int, 0, k)
	var dfs func(start int)
	dfs = func(start int) {
		if len(path) == k {
			res = append(res, append([]int(nil), path...))
			return
		}
		need := k - len(path)
		for i := start; i <= n-need+1; i++ {
			path = append(path, i)
			dfs(i + 1)
			path = path[:len(path)-1]
		}
	}
	dfs(1)
	return res
}
```

## Union-Find (Path Compression + Union by Rank) (并查集（路径压缩 + 按秩合并）)

Clean Go struct pairing iterative path halving with union by rank and live component counting.

```go
package template

type UnionFind struct {
	parent     []int
	rank       []int
	Components int
}

func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	for i := range parent {
		parent[i] = i
	}
	return &UnionFind{
		parent:     parent,
		rank:       make([]int, n),
		Components: n,
	}
}

func (uf *UnionFind) Find(x int) int {
	for uf.parent[x] != x {
		uf.parent[x] = uf.parent[uf.parent[x]]
		x = uf.parent[x]
	}
	return x
}

func (uf *UnionFind) Union(a, b int) bool {
	ra, rb := uf.Find(a), uf.Find(b)
	if ra == rb {
		return false
	}
	if uf.rank[ra] < uf.rank[rb] {
		ra, rb = rb, ra
	}
	uf.parent[rb] = ra
	if uf.rank[ra] == uf.rank[rb] {
		uf.rank[ra]++
	}
	uf.Components--
	return true
}

func (uf *UnionFind) Connected(a, b int) bool {
	return uf.Find(a) == uf.Find(b)
}
```

## Dijkstra Shortest Path (`container/heap`) (Dijkstra 优先队列单源最短路径)

Uses `container/heap` over `(dist, node)` states with `int64` distances and lazy stale-entry skipping.

```go
package template

import (
	"container/heap"
	"math"
)

type Edge struct {
	To     int
	Weight int64
}

type distState struct {
	dist int64
	node int
}

type stateHeap []distState

func (h stateHeap) Len() int           { return len(h) }
func (h stateHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h stateHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *stateHeap) Push(x any)        { *h = append(*h, x.(distState)) }
func (h *stateHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

func Dijkstra(n int, adj [][]Edge, start int) []int64 {
	const inf int64 = math.MaxInt64 / 4
	dist := make([]int64, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[start] = 0
	h := &stateHeap{{dist: 0, node: start}}
	heap.Init(h)

	for h.Len() > 0 {
		cur := heap.Pop(h).(distState)
		if cur.dist > dist[cur.node] {
			continue
		}
		for _, e := range adj[cur.node] {
			nd := cur.dist + e.Weight
			if nd < dist[e.To] {
				dist[e.To] = nd
				heap.Push(h, distState{dist: nd, node: e.To})
			}
		}
	}
	return dist
}
```

# Go Coding Interview Templates / Go 语言算法面试高频模板与避坑指南

> Interactive version: [https://algo.codefather.cn/en/templates/go?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/go?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/go?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Go's clean syntax feels great for pointers and sliding windows, but shared slice backing arrays and `container/heap` boilerplate catch many candidates off guard. Keep these verified Go templates ready before your next interview.

随着云原生、微服务和基础设施岗位大量采用 Go 语言，用 Go 参与算法面试的开发者越来越多。Go 的切片语法和极简风格写起双指针与滑动窗口非常畅快，但因为切片底层共享数组，在回溯收集结果时如果不做拷贝就会把已经存好的答案全部覆盖掉。掌握下面这几套标准写法，可以帮你绕开几乎所有 Go 刷题雷区。

## Key Pitfalls / 避坑提醒
- Always clone backtracking paths with `append([]int(nil), path...)` before appending to results — otherwise later mutations overwrite stored answers. / 在回溯算法中将当前路径 `path` 放进结果集 `res` 时，千万不要直接写 `res = append(res, path)`，必须复制一份独立切片 `append([]int(nil), path...)`，否则后续修改会篡改已保存的答案。
- Go strings are UTF-8 byte sequences: indexing `s[i]` works for ASCII, while Unicode text requires `[]rune(s)`. / Go 字符串底层按字节存储，如果题目只涉及英文字母可以直接按 `s[i]` 索引；一旦涉及中文或 Unicode 字符，务必转换为 `[]rune(s)` 再操作。

## Lower-Bound Binary Search in Go (标准库与手写二分模板)

Simple closed-interval binary search that generalizes smoothly to monotonic predicate search.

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
```

## Safe-Copy Backtracking Template (安全深拷贝回溯模板（子集）)

Demonstrates the idiomatic one-line slice copy that prevents shared-array corruption during backtracking.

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
```

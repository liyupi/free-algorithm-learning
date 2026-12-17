# 二分查找 (Binary Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二分查找（Binary Search）是每次砍掉一半搜索区间，在有序序列里以 O(log n) 极速定位目标值或左右边界。时间复杂度为 O(log n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(log n)` | `O(1)` | `O(log n)` |

![二分查找 Whiteboard Diagram](../../../../assets/whiteboard/binarySearch-zh.jpg)

## 一句话听懂二分查找

你在纸质词典里找「算法」两个字，绝对不会从第 1 页往后一页页翻。你会直接翻到中间，发现翻过了就扔掉右半本，没到就扔掉左半本。

每次都能砍掉整整一半候选区间！10 亿条有序数据，最多只要砍 **30 刀** 就能精准命中目标。这就是 $O(\log n)$ 的恐怖威力。

## 为什么大家写二分总死循环？

很多人背二分模板时，总是纠结 `while (left <= right)` 还是 `left < right`，`right = mid` 还是 `mid - 1`。其实只要盯死一个「**区间不变量**」，永远不会写错！

### 写法一：左闭右闭 `[left, right]`（查找精确值最直观）
- 初始 `left = 0, right = n - 1`，代表答案一定在闭区间 `[left, right]` 里。
- 循环条件 `left <= right`（当 `left == right` 时区间里还有 1 个元素，必须检查）。
- 发现 `nums[mid] < target`，说明 `mid` 自己也没戏，直接 `left = mid + 1`；反之 `right = mid - 1`。

### 写法二：求左边界 `lower_bound`（面试万能神技）
遇到重复元素 `[1, 2, 2, 2, 5]`，想找第一个 `>= target` 的位置？
- 用左闭右开 `[left, right)`（初始 `left = 0, right = n`，条件 `left < right`）。
- 只要 `nums[mid] >= target`，就收缩右边界 `right = mid`（保留 `mid` 可能是答案）；否则 `left = mid + 1`。
- 循环结束时 `left` 就是第一个 `>= target` 的下标！求「最后一个位置」只需找 `lowerBound(target + 1) - 1`，一套代码通杀所有边界题。

## 千万别漏这个小细节

算中点请永远写 `mid = left + ((right - left) >> 1)`，不要写 `(left + right) / 2`。在 Java 和 C++ 里，当 `left` 和 `right` 接近 $2^{31}-1$ 时直接相加会整数溢出！

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def binary_search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

def lower_bound(nums: list[int], target: int) -> int:
    left, right = 0, len(nums)
    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] >= target:
            right = mid
        else:
            left = mid + 1
    return left
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

// 万能左边界：返回第一个 >= target 的下标
function lowerBound(nums, target) {
  let left = 0, right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] >= target) right = mid;
    else left = mid + 1;
  }
  return left;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function binarySearch(nums: number[], target: number): number {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

export function lowerBound(nums: number[], target: number): number {
  let left = 0, right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] >= target) right = mid;
    else left = mid + 1;
  }
  return left;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinarySearch {
    public static int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }

    public static int lowerBound(int[] nums, int target) {
        int left = 0, right = nums.length;
        while (left < right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] >= target) right = mid;
            else left = mid + 1;
        }
        return left;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int binarySearch(const std::vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func BinarySearch(nums []int, target int) int {
	left, right := 0, len(nums)-1
	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			return mid
		}
		if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return -1
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
int binarySearch(const int nums[], int n, int target) {
    int left = 0, right = n - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

</details>

## 配套 LeetCode 真题

- [#704 二分查找](https://leetcode.cn/problems/binary-search/) (Easy)
- [#34 在排序数组中查找元素的第一个和最后一个位置](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/) (Medium)
- [#33 搜索旋转排序数组](https://leetcode.cn/problems/search-in-rotated-sorted-array/) (Medium)
- [#153 寻找旋转排序数组中的最小值](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/) (Medium)

## 常见问题 (FAQ)

**Q: 二分查找 的时间和空间复杂度分别是多少？**

二分查找 的核心时间复杂度为 O(log n)，空间复杂度为 O(1)。在最坏输入下时间可能达到 O(log n)。

**Q: 零基础怎么最快掌握 二分查找？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 二分查找？**

每次砍掉一半搜索区间，在有序序列里以 O(log n) 极速定位目标值或左右边界。 遇到 二分查找、Binary Search、binarySearch 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 二分查找 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

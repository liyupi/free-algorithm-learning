# 双指针技巧 (Two Pointers)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

双指针技巧（Two Pointers）是通过相向、同向快慢双指针协同扫描，以 O(1) 额外空间解决去重、三数之和与链表判环。时间复杂度为 O(n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(1)` | `O(n)` |

![双指针技巧 Whiteboard Diagram](../../../../assets/whiteboard/twoPointers-zh.jpg)

## 一句话听懂双指针

双指针不是什么高深数据结构，就是用两个下标变量协同配合，省掉一层嵌套循环或者省掉一个拷贝数组。

刷题和面试中，99% 的双指针都跑不出下面这两种形态：

## 形态 1：对撞指针（一左一右往中间夹）

适合 **有序数组** 或 **回文判断**。比如在有序数组 `[2, 7, 11, 15]` 中找两数之和等于 `9`：

- `L = 0` 指向 `2`，`R = 3` 指向 `15`。
- `2 + 15 = 17 > 9`，太大了，只能把右指针 `R` 左移减小总和！
- `2 + 11 = 13 > 9`，继续左移 `R`。
- `2 + 7 = 9`，命中！

每一步都能安全排除一整行/一整列的无效组合，把 $O(n^2)$ 直接拍扁成 $O(n)$。经典「三数之和（LC 15）」「盛最多水的容器（LC 11）」全靠它。

## 形态 2：快慢指针（同向一前一后追逐）

适合 **原地修改数组** 和 **链表找中点/判环**：

- **数组原地去重**：`fast` 在前面探路，遇到新元素就抄写到 `slow` 的位置并让 `slow++`，全程 $O(1)$ 空间。
- **链表判环（Floyd 龟兔赛跑）**：`slow` 每次走 1 步，`fast` 每次走 2 步。如果链表有环，兔子一定会从后面套圈追上乌龟！

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def two_sum_sorted(nums: list[int], target: int) -> list[int]:
    l, r = 0, len(nums) - 1
    while l < r:
        s = nums[l] + nums[r]
        if s == target:
            return [l, r]
        if s < target:
            l += 1
        else:
            r -= 1
    return [-1, -1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. 有序数组两数之和（对撞指针）
function twoSumSorted(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    const sum = nums[l] + nums[r];
    if (sum === target) return [l, r];
    if (sum < target) l++;
    else r--;
  }
  return [-1, -1];
}

// 2. 原地去重（快慢指针）
function removeDuplicates(nums) {
  if (nums.length === 0) return 0;
  let slow = 0;
  for (let fast = 1; fast < nums.length; fast++) {
    if (nums[fast] !== nums[slow]) {
      nums[++slow] = nums[fast];
    }
  }
  return slow + 1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function twoSumSorted(nums: number[], target: number): [number, number] {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    const sum = nums[l] + nums[r];
    if (sum === target) return [l, r];
    if (sum < target) l++;
    else r--;
  }
  return [-1, -1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class TwoPointers {
    public static int[] twoSumSorted(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l < r) {
            int sum = nums[l] + nums[r];
            if (sum == target) return new int[]{l, r};
            if (sum < target) l++;
            else r--;
        }
        return new int[]{-1, -1};
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

std::vector<int> twoSumSorted(const std::vector<int>& nums, int target) {
    int l = 0, r = (int)nums.size() - 1;
    while (l < r) {
        int sum = nums[l] + nums[r];
        if (sum == target) return {l, r};
        if (sum < target) ++l;
        else --r;
    }
    return {-1, -1};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func TwoSumSorted(nums []int, target int) [2]int {
	l, r := 0, len(nums)-1
	for l < r {
		sum := nums[l] + nums[r]
		if sum == target {
			return [2]int{l, r}
		}
		if sum < target {
			l++
		} else {
			r--
		}
	}
	return [2]int{-1, -1}
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
int twoSumSorted(const int nums[], int n, int target, int *outL, int *outR) {
    int l = 0, r = n - 1;
    while (l < r) {
        int sum = nums[l] + nums[r];
        if (sum == target) { *outL = l; *outR = r; return 1; }
        if (sum < target) l++;
        else r--;
    }
    return 0;
}
```

</details>

## 配套 LeetCode 真题

- [#15 三数之和](https://leetcode.cn/problems/3sum/) (Medium)
- [#11 盛最多水的容器](https://leetcode.cn/problems/container-with-most-water/) (Medium)
- [#141 环形链表](https://leetcode.cn/problems/linked-list-cycle/) (Easy)
- [#283 移动零](https://leetcode.cn/problems/move-zeroes/) (Easy)

## 常见问题 (FAQ)

**Q: 双指针技巧 的时间和空间复杂度分别是多少？**

双指针技巧 的核心时间复杂度为 O(n)，空间复杂度为 O(1)。

**Q: 零基础怎么最快掌握 双指针技巧？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 双指针技巧？**

通过相向、同向快慢双指针协同扫描，以 O(1) 额外空间解决去重、三数之和与链表判环。 遇到 双指针技巧、Two Pointers、twoPointers 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 双指针技巧 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。

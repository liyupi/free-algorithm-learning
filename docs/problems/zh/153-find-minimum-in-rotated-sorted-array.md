# #153 寻找旋转排序数组中的最小值 (Find Minimum in Rotated Sorted Array)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/153-find-minimum-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/153-find-minimum-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/)

寻找旋转排序数组中的最小值直接拿中点 nums[mid] 和当前右端点 nums[right] 对比，大于右端点说明最小值在右侧，否则就在 mid 或其左侧，在 O(log n) 时间和 O(1) 空间内稳稳落到拐点。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log n)` | `O(1)` |

## 题目核心要求

一个原本从小到大严格递增、且数字互不相同的数组，被循环挪动了若干次（也有可能压根没动）。请你用 O(log n) 的时间直接找出里面的最小值。

## 别拿中点跟左端点比

还是刚才那沓被鱼皮不小心切开、上下颠倒摞在一起的讲义，现在我们不找指定页码，而是想一眼翻出「页码最小的那一页」。从头扫到尾打擂台当然行，但花 $O(n)$ 时间就太慢了。

想上二分查找，最核心的困惑就是拿到中点 `nums[mid]` 之后，到底该跟谁比，才能毫无歧义地确定最小值在左边还是右边？

不少新手第一反应是拿 `nums[mid]` 跟左端点 `nums[left]` 比，结果一碰上「数组根本没旋转」就当场懵圈。比如有序区间 `[3, 5, 7]` 满足 `nums[mid] > nums[left]`，最小值在最左边；而旋转区间 `[9, 13, 18, 3, 5]` 同样满足 `nums[mid] > nums[left]`，最小值却在右边。

## 换成右端点，一切瞬间明朗

**把参照物从左端点换成当前右端点 `nums[right]`，所有歧义立刻消失。**

因为数组里每个数字都互不相同，只要出现 `nums[mid] > nums[right]`，就百分之百证明 `mid` 还站在左边那段高位斜坡上，最小值一定躲在右侧的低位斜坡里。

更关键的是，`mid` 自己绝对不可能是最小值，毕竟 `nums[right]` 都已经比它小了！所以我们可以果断舍弃左半边，令 `left = mid + 1`。

反过来，如果 `nums[mid] <= nums[right]`，说明从 `mid` 到 `right` 这一段稳步爬升，最小值要么是 `mid` 自己，要么在它左边。注意这时候千万别手滑写成 `right = mid - 1`，万一 `mid` 就是最小值就把它误杀了，必须收紧成 `right = mid`。

循环条件写成 `while (left < right)`，因为中点向下取整永远严格小于 `right`，指针绝不会原地踏步死循环，最终会在唯一最小值处精准碰头。

## 手算推演示例

挑一个旋转数组 `[9, 13, 18, 3, 5, 7]` 动手试试，初始 `left = 0`、`right = 5`。

第 1 轮中点 `mid = 2`，读出 `nums[2] = 18`。拿它和右端点 `nums[5] = 7` 一比，`18 > 7`，说明下标 `0` 到 `2` 全在高坡上，最小值肯定在右边，直接更新 `left = mid + 1 = 3`。

第 2 轮搜索区间缩到 `[3, 5]`（数值 `[3, 5, 7]`），中点 `mid = 4`，`nums[4] = 5`。跟右端点 `nums[5] = 7` 一比满足 `5 <= 7`，最小值在 `mid` 或它左边，于是收紧右边界 `right = 4`。

第 3 轮区间变成 `[3, 4]`（数值 `[3, 5]`），中点 `mid = 3`，`nums[3] = 3`。跟右端点 `nums[4] = 5` 比满足 `3 <= 5`，继续令 `right = 3`。此时 `left` 和 `right` 都是 `3`，循环跳出，返回 `nums[3] = 3`，稳稳命中全局最小值。

**复杂度分析**: `O(log n)` / `O(1)` — 每轮比较至少把候选范围砍掉一半，哪怕数组压根没旋转也能在 O(log n) 步内收口到下标 0。全程只用到常数个指针变量，空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def find_min(nums: list[int]) -> int:
    left, right = 0, len(nums) - 1

    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] > nums[right]:
            left = mid + 1
        else:
            right = mid
    return nums[left]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findMin(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return nums[left];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findMin(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return nums[left];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int findMin(int[] nums) {
        int left = 0, right = nums.length - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] > nums[right]) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return nums[left];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
using namespace std;

class Solution {
public:
    int findMin(vector<int>& nums) {
        int left = 0, right = static_cast<int>(nums.size()) - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] > nums[right]) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return nums[left];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func findMin(nums []int) int {
	left, right := 0, len(nums)-1

	for left < right {
		mid := left + (right-left)/2
		if nums[mid] > nums[right] {
			left = mid + 1
		} else {
			right = mid
		}
	}
	return nums[left]
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么循环条件必须写成 `left < right`，写成 `left <= right` 会怎样？**

因为 `else` 分支里写的是 `right = mid`，要是条件允许 `left == right`，区间缩到只剩 1 个数时 `mid` 也会等于 `right`，区间压根不会再缩小，程序就会原地卡死。用 `left < right` 能保证每次循环至少有 2 个元素，最后相遇的位置就是答案。

**Q: 如果题目放宽条件，允许数组里出现重复数字（第 154 题），怎么改代码？**

一旦有重复数字，遇到 `nums[mid] == nums[right]` 时就没法判断最小值在左还是在右。这时把原来的两分支拆成三分支，大于右端点令 `left = mid + 1`，小于右端点令 `right = mid`，相等时就把 `right` 减 1 慢慢往里缩。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

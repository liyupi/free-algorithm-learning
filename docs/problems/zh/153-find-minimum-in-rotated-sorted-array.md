# #153 寻找旋转排序数组中的最小值 (Find Minimum in Rotated Sorted Array)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/153-find-minimum-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/153-find-minimum-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/)

寻找旋转排序数组中的最小值将中点元素 nums[mid] 与当前右端点 nums[right] 对比：大于右端点说明最小值严格在右侧，否则最小值位于 mid 或其左侧，从而在 O(log n) 时间与 O(1) 空间内精准收敛到拐点。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log n)` | `O(1)` |

## 题目核心要求

一个原本严格递增且元素互异的数组被循环移动了若干次，可能是移动了 0 次（完全没动）也可能是移动了任意位置。请你在对数时间内找出整个数组里的最小数值。

最直接的办法当然是遍历一遍数组顺手打擂台记录最小值，但这需要 O(n) 时间，完全没有利用数组由两段递增序列拼接而成的结构特征。想把时间压缩到 O(log n)，我们必须想清楚一件事：拿到中点 nums[mid] 之后，究竟应该拿它和谁去比较，才能毫无歧义地判断最小值藏在左边还是右边？

很多同学一开始习惯拿 nums[mid] 和左端点 nums[left] 比较，却很快会在「数组根本没有旋转（或者当前区间已经完全有序）」的情况下碰壁。比如区间 [3, 5, 7] 里 nums[mid] > nums[left]，最小值在最左边；而旋转区间 [9, 13, 18, 3, 5] 里同样满足 nums[mid] > nums[left]，最小值却在右边。单靠和左端点比较，我们根本分不清这两种截然相反的场景。

把参照物换成当前右端点 nums[right]，所有的歧义瞬间一扫而空。因为数组里所有元素互不相同，只要出现 nums[mid] > nums[right]，就铁板钉钉地证明 mid 还处在左侧较高的那段斜坡上，而最小值一定藏在右侧那段较低的斜坡里，并且 mid 自己绝对不可能是最小值（至少 nums[right] 就比它小），所以我们可以果断把左边界推进到 left = mid + 1。

反过来，如果 nums[mid] <= nums[right]，则说明从 mid 到 right 这一整段都是平滑上升的，最小值要么就是 mid 自己，要么藏在 mid 的左边。注意这时绝对不能把 right 设为 mid - 1，否则如果 mid 恰好就是最小值就会把它误杀，我们必须把右边界收紧到 right = mid。随着循环条件 while (left < right) 不断压缩区间，因为 mid 向下取整永远严格小于 right，两个指针绝不会死循环，最终会在唯一最小值处严丝合缝地汇合。

## 手算推演示例

我们用旋转数组 [9, 13, 18, 3, 5, 7] 来完整演练一遍。初始化 left = 0、right = 5。第一轮中点 mid = 2，nums[2] = 18，拿它和右端点 nums[5] = 7 比较，发现 18 > 7，说明下标 0 到 2 全部位于高位斜坡上，最小值肯定在右边，于是我们令 left = mid + 1 = 3。

进入第二轮，搜索区间变为 [3, 5]（对应数值 [3, 5, 7]），中点 mid = 4。此时 nums[4] = 5，与当前右端点 nums[5] = 7 比较得到 5 <= 7，说明最小值位于 mid 或其左侧，于是我们收缩右边界令 right = 4。

进入第三轮，搜索区间缩窄为 [3, 4]（对应数值 [3, 5]），中点 mid = 3。此时 nums[3] = 3，与右端点 nums[4] = 5 比较满足 3 <= 5，继续令 right = 3。此刻 left 和 right 同为 3，循环自然退出，算法返回 nums[3] = 3，正是整个数组的最小值。

**复杂度分析**: `O(log n)` / `O(1)` — 每轮比较都会至少把区间长度砍掉一半，即使数组原本完全有序也能在 O(log n) 步内收敛到下标 0。只使用常数个指针变量，空间复杂度为 O(1)。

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

**Q: 为什么循环条件必须写成 left < right 而不是 left <= right？**

因为我们在 else 分支里执行的是 right = mid，如果写成 left <= right，当区间缩减到只剩一个元素且 left == right == mid 时，right = mid 不会让区间发生任何缩小，程序就会在这里陷入死循环。使用 left < right 可以保证区间至少有两个元素，且最终汇合点就是唯一答案。

**Q: 如果题目允许数组里有重复元素（第 154 题），该如何修改？**

一旦出现重复元素，nums[mid] == nums[right] 时我们无法判断最小值在左边还是右边，此时可以把原来的两分支拆成三分支：nums[mid] > nums[right] 时令 left = mid + 1，nums[mid] < nums[right] 时令 right = mid，而两者相等时仅将 right 减一安全缩小边界。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

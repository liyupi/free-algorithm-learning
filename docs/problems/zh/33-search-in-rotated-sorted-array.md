# #33 搜索旋转排序数组 (Search in Rotated Sorted Array)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/33-search-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/33-search-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/search-in-rotated-sorted-array/](https://leetcode.cn/problems/search-in-rotated-sorted-array/)

搜索旋转排序数组抓住「任意中点分割后至少有一侧区间严格有序」的核心不变量，先判断哪半边有序，再检查目标值是否落在该有序区间内，从而每次稳定淘汰一半元素，实现单趟 O(log n) 时间与 O(1) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log n)` | `O(1)` |

## 题目核心要求

原本严格递增且互不相同的整数数组，在某个未知位置发生了整体循环左移（即后半段被搬到了前半段之前）。请你在不恢复原数组的前提下，用对数级时间找出目标值的下标，找不到则返回 -1。

因为数组经过了一次旋转，整体不再单调递增，初看之下似乎只能从头遍历一遍花费 O(n) 时间，或者先找旋转点再分段二分。其实只要我们仔细观察旋转数组的几何形态，就会发现根本不需要分成两步，一趟改造后的二分查找就能直接搞定。

旋转数组由两段各自严格递增的上升斜坡拼成，中间只有一个骤降的断崖。每当我们把当前搜索区间 [left, right] 从中点 mid 劈成两半时，那个唯一的断崖最多只会落在左半边或者右半边中的一侧。这就带来了一条极其强大的不变量：无论 mid 落在哪里，[left, mid] 和 [mid, right] 这两段之中，必然至少有一段是完全没有断崖、严格有序的。

我们只需要对比 nums[left] 和 nums[mid] 就能立刻分辨哪一侧是有序的。如果 nums[left] <= nums[mid]，说明左半段 [left, mid] 是平滑递增的。此时判断目标值是否躲在左半段就变得极其轻松：只要 target 满足 nums[left] <= target < nums[mid]，它就只可能在左侧，我们把右边界收紧到 mid - 1；否则它一定不在左侧，我们放心地把左边界推进到 mid + 1，去右侧继续寻找。

反之，如果 nums[left] > nums[mid]，说明断崖藏在左半段里，那么右半段 [mid, right] 必定是严格有序的。这时我们只需要判断 target 是否落在 (nums[mid], nums[right]] 区间内：如果落在这个范围内，就让 left = mid + 1 去右半边查找；否则就让 right = mid - 1 转向左半边。这里要特别留意第一个判断条件里必须是小于等于号 nums[left] <= nums[mid]，因为当区间只剩下两个元素时，mid 会恰好等于 left，写成了严格小于号就会误判有序侧。

## 手算推演示例

我们用旋转数组 [12, 16, 20, 2, 5, 8, 10] 和目标值 target = 5 来走一遍完整查找。初始时 left = 0、right = 6。第一轮中点 mid = 3，nums[3] = 2 不等于 5。我们比较 nums[0] = 12 与 nums[3] = 2，发现 12 > 2，由此确定右半段 [3, 6]（即 [2, 5, 8, 10]）是严格有序的。接着检查 target = 5 是否位于区间 (2, 10] 内，答案是肯定的，于是我们直接抛弃左半边，把左边界更新为 left = 4。

第二轮区间缩窄到 [4, 6]（即 [5, 8, 10]），中点 mid = 5，nums[5] = 8 不等于 5。这次比较 nums[4] = 5 与 nums[5] = 8，满足 5 <= 8，说明左半段 [4, 5] 是严格有序的。我们检查 target = 5 是否满足 5 <= 5 < 8，条件成立，于是将右边界更新为 right = 4。

第三轮区间只剩 [4, 4]，计算中点 mid = 4，检查 nums[4] = 5 正好等于目标值，函数立即返回下标 4。三轮迭代就稳稳锁定答案，而且左右有序两种分支都在这次演练中自然出现了一遍。

**复杂度分析**: `O(log n)` / `O(1)` — 无论断崖落在哪一侧，每一轮常数次比较都会严格舍弃当前搜索区间的一半元素，循环次数不超过 ⌊log₂ n⌋ + 1，时间复杂度为 O(log n)。算法仅维护 left、right 和 mid 三个标量，空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1

    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid

        if nums[left] <= nums[mid]:
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                right = mid - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;

    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  return -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function search(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;

    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;

            if (nums[left] <= nums[mid]) {
                if (nums[left] <= target && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            } else {
                if (nums[mid] < target && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }
        return -1;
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
    int search(vector<int>& nums, int target) {
        int left = 0, right = static_cast<int>(nums.size()) - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;

            if (nums[left] <= nums[mid]) {
                if (nums[left] <= target && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            } else {
                if (nums[mid] < target && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }
        return -1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func search(nums []int, target int) int {
	left, right := 0, len(nums)-1

	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			return mid
		}
		if nums[left] <= nums[mid] {
			if nums[left] <= target && target < nums[mid] {
				right = mid - 1
			} else {
				left = mid + 1
			}
		} else {
			if nums[mid] < target && target <= nums[right] {
				left = mid + 1
			} else {
				right = mid - 1
			}
		}
	}
	return -1
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果输入数组允许包含重复元素（例如第 81 题），这段代码为什么会失效？**

当数组里存在重复元素时，可能出现 nums[left] == nums[mid] == nums[right] 的尴尬局面（例如 [2, 2, 2, 3, 2]），此时我们根本无法分辨哪一侧是真正有序的。面对重复元素变体，我们需要在三端相等时把 left 加一、right 减一先剥离掉模糊边界，最坏时间复杂度会退化到 O(n)。

**Q: 为什么测试 [3, 1] 查找 target = 1 时，把 <= 写成 < 就会出错？**

在 [3, 1] 里，首轮 left = 0、right = 1，中点 mid 向下取整等于 0，此时 nums[left] 和 nums[mid] 指向同一个数字 3。如果写成了严格小于号，代码会误以为右半段 [mid, right] 有序，却用 nums[mid] < target（3 < 1）去检查区间，结果错误地走向左半边并把唯一正确的下标 1 丢掉。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

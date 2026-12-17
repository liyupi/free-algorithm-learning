# #33 搜索旋转排序数组 (Search in Rotated Sorted Array)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/33-search-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/33-search-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/search-in-rotated-sorted-array/](https://leetcode.cn/problems/search-in-rotated-sorted-array/)

搜索旋转排序数组抓住「任意中点切一刀后至少有一半严格有序」的规律，先认出哪半边有序，再判断目标值落不落在这段里，每轮稳定扔掉一半元素，单趟做到 O(log n) 时间和 O(1) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log n)` | `O(1)` |

## 题目核心要求

原本从小到大排好序、且没有重复元素的数组，在某个未知位置被拦腰切开并把后半截挪到了前半截前面。请你在不还原数组的前提下，用 O(log n) 时间找到目标值的下标，找不到就返回 -1。

## 颠倒的讲义里藏着秩序

鱼皮整理一沓按页码从小到大排好序的直播讲义，结果手一滑把下面半沓抽出来直接摞到了最上面。现在想从这沓讲义里翻出某页内容，要是老老实实从头翻到尾得花 $O(n)$ 时间，太慢了。

其实你只要把旋转数组画成折线图就能一眼看穿。它就是两段各自往上爬的斜坡，中间只隔着一个突然掉下去的断崖。

当我们从中点 `mid` 把当前区间 `[left, right]` 劈成两半时，那个唯一的断崖最多只会落在左边或者右边的其中一侧。

**也就是说，无论 `mid` 落在哪，左半段 `[left, mid]` 和右半段 `[mid, right]` 里，必然至少有一段是平滑递增、完全有序的！**

## 先认有序侧，再决定往哪走

分辨哪一边有序超级简单，直接拿 `nums[left]` 和 `nums[mid]` 比个大小就行。

如果 `nums[left] <= nums[mid]`，说明断崖没落在这里，左半段 `[left, mid]` 严严实实是有序的。接下来我们就能安心判断 `target` 在不在左半段里，只要满足 `nums[left] <= target < nums[mid]`，就把右边界收紧到 `mid - 1` 往左找；不在的话，直接把左边界推到 `mid + 1` 去右边找。

反过来，如果 `nums[left] > nums[mid]`，说明断崖肯定藏在左边，那右半段 `[mid, right]` 就绝对是有序的。这时只需检查 `nums[mid] < target <= nums[right]`，满足就令 `left = mid + 1` 往右走，不满足就令 `right = mid - 1` 往左走。

## 别写漏那个等号

写代码时有个经典翻车点，判断左半段是否有序必须写成 `nums[left] <= nums[mid]`，千万不能写成严格小于 `<`。

因为当搜索范围只剩最后 2 个元素时，中点向下取整会刚好等于 `left`，此时 `nums[left]` 和 `nums[mid]` 是同一个数。要是手滑漏了等号，就会把有序侧判反，直接把答案扔掉。

## 手算推演示例

拿旋转数组 `[12, 16, 20, 2, 5, 8, 10]` 和目标值 `target = 5` 走一遍。一开始 `left = 0`、`right = 6`。

第 1 轮算出中点 `mid = 3`，`nums[3] = 2`，不是我们要找的 `5`。比一下 `nums[0] = 12` 和 `nums[3] = 2`，发现 `12 > 2`，说明右半段 `[3, 6]`（也就是 `[2, 5, 8, 10]`）严格有序。

紧接着检查 `5` 落不落在 `(2, 10]` 里，答案是肯定的！于是直接扔掉左半边，把左边界推到 `left = 4`。

第 2 轮搜索区间缩到 `[4, 6]`（也就是 `[5, 8, 10]`），中点 `mid = 5`，`nums[5] = 8`。这次 `nums[4] = 5 <= nums[5] = 8`，说明左半段 `[4, 5]` 有序，而且 `5 <= 5 < 8` 成立，于是把右边界收紧到 `right = 4`。

第 3 轮区间只剩 `[4, 4]`，`mid = 4` 恰好读出 `nums[4] = 5`，直接返回下标 `4`。短短 3 轮，左右有序两种分支全体验了一遍！

**复杂度分析**: `O(log n)` / `O(1)` — 不管断崖藏在左边还是右边，每一轮都能通过常数次比较扔掉一半搜索区间，最多迭代 ⌊log₂ n⌋ + 1 次，时间复杂度是 O(log n)。全程只用到 left、right、mid 三个变量，空间复杂度为 O(1)。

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

**Q: 如果数组允许包含重复数字（像第 81 题那样），这套代码为什么会失灵？**

一旦允许重复，就可能撞上 `nums[left] == nums[mid] == nums[right]` 的尴尬情况，比如 `[2, 2, 2, 3, 2]`，这时谁都分不清哪一半是有序的。遇到重复元素变体，三端相等时只能把 `left` 加 1、`right` 减 1 先剥掉一层模糊边界，最坏时间会退化到 `O(n)`。

**Q: 为什么拿 `[3, 1]` 找 `target = 1` 时，把 `<=` 写成 `<` 就会算错？**

在 `[3, 1]` 里，第 1 轮 `left = 0`、`right = 1`，中点向下取整得到 `mid = 0`，`nums[left]` 和 `nums[mid]` 指向同一个数字 `3`。如果写成严格小于号，代码会误判右半段有序，拿 `3 < 1 <= 1` 去查发现不成立，结果往左走把唯一正确的下标 `1` 扔掉了。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

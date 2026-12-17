# #75 颜色分类 (Sort Colors)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/sort-colors/](https://leetcode.cn/problems/sort-colors/)

颜色分类就是经典的荷兰国旗三路分区问题，用 low、mid、high 三指针在单趟扫描中守住 0 区、1 区、待检区和 2 区的边界，O(n) 时间和 O(1) 原地空间一次排好。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | tricks | `O(n)` | `O(1)` |

## 题目核心要求

给你一个只装有 0、1、2 三种数字的数组 nums（分别代表红、白、蓝三色），要求你不调用内置排序，直接原地把数组整理成所有 0 在前、所有 1 在中、所有 2 在后的样子。比如 [2, 1, 0, 2, 0, 1] 整理完就是 [0, 0, 1, 1, 2, 2]。

## 单趟原地分三堆

面对只有 0、1、2 三种数字的排序，最直白的思路是先扫一遍数清三种数字各有几个，再扫第二遍按数量重新覆写回去。不过面试官很快就会追问，能不能只遍历一趟、直接原地交换就整理完？

这其实就是计算机史上经典的「荷兰国旗问题」，也是三路快速排序的核心分区步骤。

咱们拿三个指针 `low`、`mid`、`high` 把整条数组切成四块，整个循环里死死守住这套分区约定。下标 `[0, low - 1]` 全是排好的 0，`[low, mid - 1]` 全是排好的 1，`[mid, high]` 是还没检查的待处理区，`[high + 1, n - 1]` 全是排好的 2。

## 三种颜色的交换规则

开局设 `low = 0`、`mid = 0`、`high = n - 1`，三个已排好区域都是空的，整条数组都在待处理区里。只要 `mid <= high`，程序就盯着当前元素 `nums[mid]` 分三种情况动手。

要是 `nums[mid]` 是 0，把它和 `nums[low]` 交换，然后让 `low` 和 `mid` 一起往右挪一格。这里 `mid` 为什么敢直接往前走？因为从 `low` 换过来的数字早就落在 `[low, mid - 1]` 里（或者 `low === mid` 自己换自己），它要么是早验明正身的 1，要么就是当前这个 0 本身，绝不会藏着漏检的 2。

要是 `nums[mid]` 是 1，它本来就该待在中间区，什么都不用换，直接 `mid++` 就完事。

## 面试最容易写错的坑

第三种情况十个人里有八个会写漏细节。要是 `nums[mid]` 是 2，我们把它和 `nums[high]` 交换，接着只把 `high` 减 1，绝对不能让 `mid` 往前走！

**从右边 `high` 换过来的数字来自未检查区，可能是 0、1 或 2 里的任何一个，必须把 `mid` 留在原地等下一轮复查。**

等 `mid` 跨过 `high` 时，待处理区彻底清空，三色数组在一趟扫描里就整齐排好了。

## 手算推演示例

咱们拿 `[2, 1, 0, 2, 0, 1]` 手算一遍三指针的每一步移动，开局 `low = 0, mid = 0, high = 5`。

第 1 步看到 `nums[0] = 2`，和 `nums[5] = 1` 互换得到 `[1, 1, 0, 2, 0, 2]`，`high` 减到 4，`mid` 牢牢钉在 0 不动。

第 2 步复查 `nums[0] = 1`，直接让 `mid` 走到 1。第 3 步看 `nums[1] = 1`，同样不用换，`mid` 走到 2。

第 4 步看到 `nums[2] = 0`，和 `nums[low] = nums[0] = 1` 互换，数组变成 `[0, 1, 1, 2, 0, 2]`，同时推进 `low = 1, mid = 3`。

第 5 步看到 `nums[3] = 2`，和 `nums[high] = nums[4] = 0` 互换，数组变成 `[0, 1, 1, 0, 2, 2]`，`high` 减到 3，`mid` 还是留在 3！你看，刚换过来的恰好是 0，这就明明白白说明了为啥不能让 `mid` 前进。

第 6 步复查 `nums[3] = 0`，和 `nums[low] = nums[1] = 1` 互换，数组变成 `[0, 0, 1, 1, 2, 2]`，推进 `low = 2, mid = 4`。此时 `mid > high`，循环结束，原地排序完成。

**复杂度分析**: `O(n)` / `O(1)` — 每跑一轮循环，要么 mid 往右挪一格，要么 high 往左挪一格，待检查区间严格少 1 个元素，最多循环 n 次，所以时间复杂度是 O(n)。全程只靠原数组内部交换，额外空间复杂度是 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def sort_colors(nums: list[int]) -> None:
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function sortColors(nums) {
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function sortColors(nums: number[]): void {
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void sortColors(int[] nums) {
        int low = 0;
        int mid = 0;
        int high = nums.length - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                swap(nums, low, mid);
                low++;
                mid++;
            } else if (nums[mid] == 1) {
                mid++;
            } else {
                swap(nums, mid, high);
                high--;
            }
        }
    }

    private void swap(int[] nums, int i, int j) {
        int tmp = nums[i];
        nums[i] = nums[j];
        nums[j] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <utility>
using namespace std;

class Solution {
public:
    void sortColors(vector<int>& nums) {
        int low = 0;
        int mid = 0;
        int high = static_cast<int>(nums.size()) - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                swap(nums[low], nums[mid]);
                ++low;
                ++mid;
            } else if (nums[mid] == 1) {
                ++mid;
            } else {
                swap(nums[mid], nums[high]);
                --high;
            }
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func sortColors(nums []int) {
	low, mid, high := 0, 0, len(nums)-1
	for mid <= high {
		if nums[mid] == 0 {
			nums[low], nums[mid] = nums[mid], nums[low]
			low++
			mid++
		} else if nums[mid] == 1 {
			mid++
		} else {
			nums[mid], nums[high] = nums[high], nums[mid]
			high--
		}
	}
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么把 0 换到 low 后 mid 能加 1，但把 2 换到 high 后 mid 不能加 1？**

因为 `mid` 永远走在 `low` 右边或重合，`[low, mid - 1]` 里的数字早被 `mid` 验过了，从 `low` 换过来的值只能是 1（或者 `low == mid` 时就是 0 本身），完全不用复查。但 `high` 指的是从未看过的右边界，换过来的可能是 0 或 2，必须留在原地等下一轮检查。

**Q: 如果颜色从 3 种变成 k 种，这套思路怎么推广？**

要是 `k` 不大且固定，计数排序照样能在 `O(n + k)` 时间和 `O(k)` 空间里轻松解决。如果硬要求像快排那样纯原地 `O(1)` 空间，可以按中位数颜色分治做多轮分区，把时间压到 `O(n log k)`。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

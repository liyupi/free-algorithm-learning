# #75 颜色分类 (Sort Colors)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/sort-colors/](https://leetcode.cn/problems/sort-colors/)

颜色分类是经典的荷兰国旗三路分区问题。通过 low、mid、high 三个指针在单趟遍历中动态维护 0 区、1 区、待检区与 2 区的不变量，仅需 O(n) 时间与 O(1) 原地空间即可完成排序。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | tricks | `O(n)` | `O(1)` |

## 题目核心要求

给定一个只包含数字 0、1、2 的整数数组 nums（分别代表红、白、蓝三种颜色），请你不使用内置排序库，直接原地把数组调整为所有 0 在最前、所有 1 在中间、所有 2 在最后的有序状态。例如数组 [2, 1, 0, 2, 0, 1] 整理后应变为 [0, 0, 1, 1, 2, 2]。

面对只有三种取值的排序任务，最容易想到的线性解法是先遍历一遍数出 0、1、2 各自有多少个，再第二遍遍历按数量把数组重新填满。这种计数法虽然也是 $O(n)$ 时间与 $O(1)$ 空间，但面试官往往会立刻追问：能不能只用「单趟遍历」且直接交换元素就地完成整理？

这就引出了计算机科学史上经典的「荷兰国旗问题」（Dutch National Flag），它同时也是三路快速排序的核心分区步骤。我们可以用三个指针 `low`、`mid`、`high` 把整个数组实时划分成四个界限分明的区间，并在整个循环过程中死守下面这条循环不变量：下标 `[0, low - 1]` 全部是已经归位的 0；下标 `[low, mid - 1]` 全部是已经归位的 1；下标 `[mid, high]` 是尚未检查的待处理区；而下标 `[high + 1, n - 1]` 则全部是已经归位的 2。

初始化时我们让 `low = 0`、`mid = 0`、`high = n - 1`，此时三个已归位区间都是空的，整个数组都在待处理区内。只要待处理区还没清空（即 `mid <= high`），我们就查看当前指针 `nums[mid]` 的值并分三种情况处理。

如果 `nums[mid]` 是 0，我们把它和 `nums[low]` 交换，然后同时让 `low` 和 `mid` 向右推进一格。这里为什么 `mid` 可以放心地直接前进？因为从 `low` 位置换过来的元素落在了 `[low, mid - 1]` 区间内（或者 `low === mid` 自己换自己），它要么是早就检查过的 1，要么就是当前这个 0 本身，绝对不会藏着未经检查的 2。

如果 `nums[mid]` 是 1，它正好就该待在中间区域，我们什么都不用交换，直接把 `mid` 加 1 即可。

最容易写错的细节出现在第三种情况：如果 `nums[mid]` 是 2，我们把它和 `nums[high]` 交换，然后只把 `high` 减 1，绝对不能让 `mid` 前进！因为从右端 `high` 换过来的数字原本处于未检查区域，它可能是 0、1 或 2 中的任意一个，我们必须让 `mid` 留在原地，在下一轮循环里重新检验这个刚换过来的新数字。当 `mid` 跨过 `high` 时，待处理区彻底消失，整排数组在单趟遍历中完美分好三段。

## 手算推演示例

我们来用数组 `[2, 1, 0, 2, 0, 1]` 手算一遍三指针的每一次移动，初始 `low = 0, mid = 0, high = 5`。

第 1 步看 `nums[0] = 2`，与 `nums[5] = 1` 交换得到 `[1, 1, 0, 2, 0, 2]`，把 `high` 减为 4，`mid` 保持在 0 不动。

第 2 步重新检查 `nums[0] = 1`，属于中间区域，`mid` 推进到 1。第 3 步检查 `nums[1] = 1`，同样不动数组，`mid` 推进到 2。

第 4 步检查 `nums[2] = 0`，与 `nums[low] = nums[0] = 1` 交换，数组变成 `[0, 1, 1, 2, 0, 2]`，同时推进 `low = 1, mid = 3`。

第 5 步检查 `nums[3] = 2`，与 `nums[high] = nums[4] = 0` 交换，数组变成 `[0, 1, 1, 0, 2, 2]`，`high` 减为 3，`mid` 依然留在 3！看，刚换到下标 3 的元素正好是 0，这一下就清楚展示了为什么绝不能递增 `mid`。

第 6 步再次检查 `nums[3] = 0`，与 `nums[low] = nums[1] = 1` 交换，数组变为 `[0, 0, 1, 1, 2, 2]`，推进 `low = 2, mid = 4`。此时 `mid = 4 > high = 3`，循环结束，数组原地整理完毕。

**复杂度分析**: `O(n)` / `O(1)` — 循环每执行一次，要么 mid 向右移动一格，要么 high 向左移动一格，待检区长度严格减少 1，因此最多循环 n 次，时间复杂度为 O(n)；全程在原数组上通过交换完成，额外空间复杂度为 O(1)。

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

**Q: 为什么把 nums[mid] == 0 换到 low 位置后 mid 可以加 1，但把 2 换到 high 位置后 mid 不能加 1？**

因为 mid 始终走在 low 的右侧或与 low 重合，区间 [low, mid - 1] 里的每个元素早已被 mid 检查过，所以从 low 换过来的值只能是 1（或者 low == mid 时就是 0 本身），不需要再复查。相反，high 指向的是从未检查过的右侧边界，换过来的值可能是 0 或 2，必须留在原地等下一轮判断。

**Q: 如果题目把颜色从 3 种扩展到 k 种，该如何推广？**

如果 k 比较小且固定，计数排序依然可以在 O(n + k) 时间与 O(k) 空间内轻松搞定；如果要求像快速排序一样纯原地分区，可以反复用类似的双端或三路分区把最小色和最大色夹向两端，耗时 O(n * k) 或者用分治降到 O(n log k)。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

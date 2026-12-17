# #4 寻找两个正序数组的中位数 (Median of Two Sorted Arrays)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/4-median-of-two-sorted-arrays?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/4-median-of-two-sorted-arrays?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/median-of-two-sorted-arrays/](https://leetcode.cn/problems/median-of-two-sorted-arrays/)

寻找两个正序数组的中位数通过对较短数组的划分位置做二分查找，令左半区所有元素都不大于右半区所有元素，将原本 O(m + n) 的双指针归并优化至 O(log(min(m, n))) 时间与 O(1) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | binary-search | `O(log(min(m, n)))` | `O(1)` |

## 题目核心要求

给定两个各自按从小到大排列的整数数组，长度分别为 m 和 n。请你不要真正合并这两个数组，直接以对数级时间复杂度求出它们合并之后的中位数。

如果题目不限制时间复杂度，最直观的思路是用归并排序的双指针把两个有序数组合并成一个大数组，或者只数到第 (m + n) / 2 个元素就停下来，但这样做至少需要 O(m + n) 时间。想要突破线性瓶颈达到对数级别，我们必须彻底抛开「合并数组」的念头，转而回到中位数最本质的数学定义。

中位数的本质就是把全部 m + n 个数字分成数量相等（或者左边恰好比右边多 1 个）的左右两大阵营，并且要求左阵营里的每一个数字都小于或等于右阵营里的每一个数字。设左阵营总人数为 half = Math.floor((m + n + 1) / 2)。只要我们在较短数组 A 里选定一个分界点 i（表示从 A 里拿出前 i 个元素放进左阵营），那么从较长数组 B 里需要拿出的元素个数 j 就被唯一锁死了，必然等于 half - i。

为了让 j 永远不会变成负数或者越界，我们在算法开头先确保 A 是长度较短的那个数组（如果不是就交换两者引用），然后只在 [0, m] 这个更小的范围内二分查找分界点 i。因为 A 和 B 本身各自有序，分界点左侧的最大值只可能是 aLeft = A[i - 1] 或 bLeft = B[j - 1]，分界点右侧的最小值只可能是 aRight = A[i] 或 bRight = B[j]。于是全局有序的充要条件就被极度浓缩成两个跨数组交叉不等式：aLeft <= bRight 且 bLeft <= aRight。

当边界落到数组最左端（下标为 0）或最右端（下标等于数组长度）时，为了避免写出繁琐的越界分支，我们引入负无穷和正无穷作为虚拟哨兵值。如果某一轮发现 aLeft > bRight，说明我们从 A 里选进左阵营的元素太多、偏大了，必须把 i 往左调，令 right = i - 1；反过来如果 bLeft > aRight，说明从 A 里选的元素太少，必须把 i 往右调，令 left = i + 1。一旦两个交叉不等式同时成立，中位数便唾手可得：总长度为奇数时直接取 max(aLeft, bLeft)，总长度为偶数时取左半最大值与右半最小值的平均数。

## 手算推演示例

我们用 A = [2, 7, 11]（长度 3）和 B = [4, 6, 9, 15]（长度 4）来手算一遍划分过程。合并后的总长度是 7，左阵营需要容纳 half = Math.floor((3 + 4 + 1) / 2) = 4 个元素。由于 A 更短，我们在 [0, 3] 范围内对分界点 i 进行二分。

第一轮取 left = 0、right = 3，算出中点 i = 1，对应的 j = 4 - 1 = 3。此时 A 被划分为 [2] | [7, 11]，B 被划分为 [4, 6, 9] | [15]，于是四个边界值分别是 aLeft = 2、aRight = 7、bLeft = 9、bRight = 15。检查交叉条件：虽然 aLeft = 2 <= bRight = 15 成立，但 bLeft = 9 明显大于 aRight = 7，说明 A 分进左边的元素太少了，因此我们更新 left = i + 1 = 2。

第二轮区间缩窄为 [2, 3]，算出 i = 2，对应的 j = 4 - 2 = 2。此时 A 被划分为 [2, 7] | [11]，B 被划分为 [4, 6] | [9, 15]，四个边界值更新为 aLeft = 7、aRight = 11、bLeft = 6、bRight = 9。再次检验交叉不等式：7 <= 9 与 6 <= 11 同时满足！完美划分已找到。因为总元素个数 7 是奇数，中位数就是左阵营最大值 max(7, 6) = 7，与合并后有序序列 [2, 4, 6, 7, 9, 11, 15] 的正中间数字完全吻合。

**复杂度分析**: `O(log(min(m, n)))` / `O(1)` — 二分查找始终只在较短数组的 [0, min(m, n)] 范围内进行，每次比较排除一半候选划分点，因此时间复杂度达到比题目要求更优的 O(log(min(m, n)))。全过程仅使用常数个整型变量，空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:
    if len(nums1) > len(nums2):
        nums1, nums2 = nums2, nums1
    m, n = len(nums1), len(nums2)
    half = (m + n + 1) // 2
    left, right = 0, m

    while left <= right:
        i = left + (right - left) // 2
        j = half - i
        a_left = float("-inf") if i == 0 else nums1[i - 1]
        a_right = float("inf") if i == m else nums1[i]
        b_left = float("-inf") if j == 0 else nums2[j - 1]
        b_right = float("inf") if j == n else nums2[j]

        if a_left <= b_right and b_left <= a_right:
            if (m + n) % 2 == 1:
                return float(max(a_left, b_left))
            return (max(a_left, b_left) + min(a_right, b_right)) / 2.0
        if a_left > b_right:
            right = i - 1
        else:
            left = i + 1
    return 0.0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findMedianSortedArrays(nums1, nums2) {
  if (nums1.length > nums2.length) {
    return findMedianSortedArrays(nums2, nums1);
  }
  const m = nums1.length;
  const n = nums2.length;
  const half = Math.floor((m + n + 1) / 2);
  let left = 0;
  let right = m;

  while (left <= right) {
    const i = left + Math.floor((right - left) / 2);
    const j = half - i;
    const aLeft = i === 0 ? -Infinity : nums1[i - 1];
    const aRight = i === m ? Infinity : nums1[i];
    const bLeft = j === 0 ? -Infinity : nums2[j - 1];
    const bRight = j === n ? Infinity : nums2[j];

    if (aLeft <= bRight && bLeft <= aRight) {
      if ((m + n) % 2 === 1) {
        return Math.max(aLeft, bLeft);
      }
      return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2;
    }
    if (aLeft > bRight) {
      right = i - 1;
    } else {
      left = i + 1;
    }
  }
  return 0;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
  if (nums1.length > nums2.length) {
    return findMedianSortedArrays(nums2, nums1);
  }
  const m = nums1.length;
  const n = nums2.length;
  const half = Math.floor((m + n + 1) / 2);
  let left = 0;
  let right = m;

  while (left <= right) {
    const i = left + Math.floor((right - left) / 2);
    const j = half - i;
    const aLeft = i === 0 ? -Infinity : nums1[i - 1];
    const aRight = i === m ? Infinity : nums1[i];
    const bLeft = j === 0 ? -Infinity : nums2[j - 1];
    const bRight = j === n ? Infinity : nums2[j];

    if (aLeft <= bRight && bLeft <= aRight) {
      if ((m + n) % 2 === 1) {
        return Math.max(aLeft, bLeft);
      }
      return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2;
    }
    if (aLeft > bRight) {
      right = i - 1;
    } else {
      left = i + 1;
    }
  }
  return 0;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        if (nums1.length > nums2.length) {
            return findMedianSortedArrays(nums2, nums1);
        }
        int m = nums1.length, n = nums2.length;
        int half = (m + n + 1) / 2;
        int left = 0, right = m;

        while (left <= right) {
            int i = left + (right - left) / 2;
            int j = half - i;
            int aLeft = (i == 0) ? Integer.MIN_VALUE : nums1[i - 1];
            int aRight = (i == m) ? Integer.MAX_VALUE : nums1[i];
            int bLeft = (j == 0) ? Integer.MIN_VALUE : nums2[j - 1];
            int bRight = (j == n) ? Integer.MAX_VALUE : nums2[j];

            if (aLeft <= bRight && bLeft <= aRight) {
                if ((m + n) % 2 == 1) {
                    return Math.max(aLeft, bLeft);
                }
                return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2.0;
            }
            if (aLeft > bRight) {
                right = i - 1;
            } else {
                left = i + 1;
            }
        }
        return 0.0;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <climits>
#include <vector>
using namespace std;

class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        if (nums1.size() > nums2.size()) {
            return findMedianSortedArrays(nums2, nums1);
        }
        int m = static_cast<int>(nums1.size());
        int n = static_cast<int>(nums2.size());
        int half = (m + n + 1) / 2;
        int left = 0, right = m;

        while (left <= right) {
            int i = left + (right - left) / 2;
            int j = half - i;
            int aLeft = (i == 0) ? INT_MIN : nums1[i - 1];
            int aRight = (i == m) ? INT_MAX : nums1[i];
            int bLeft = (j == 0) ? INT_MIN : nums2[j - 1];
            int bRight = (j == n) ? INT_MAX : nums2[j];

            if (aLeft <= bRight && bLeft <= aRight) {
                if ((m + n) % 2 == 1) {
                    return static_cast<double>(max(aLeft, bLeft));
                }
                return (max(aLeft, bLeft) + min(aRight, bRight)) / 2.0;
            }
            if (aLeft > bRight) {
                right = i - 1;
            } else {
                left = i + 1;
            }
        }
        return 0.0;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "math"

func findMedianSortedArrays(nums1 []int, nums2 []int) float64 {
	if len(nums1) > len(nums2) {
		return findMedianSortedArrays(nums2, nums1)
	}
	m, n := len(nums1), len(nums2)
	half := (m + n + 1) / 2
	left, right := 0, m

	for left <= right {
		i := left + (right-left)/2
		j := half - i

		aLeft, aRight := math.MinInt, math.MaxInt
		if i > 0 {
			aLeft = nums1[i-1]
		}
		if i < m {
			aRight = nums1[i]
		}

		bLeft, bRight := math.MinInt, math.MaxInt
		if j > 0 {
			bLeft = nums2[j-1]
		}
		if j < n {
			bRight = nums2[j]
		}

		if aLeft <= bRight && bLeft <= aRight {
			maxLeft := aLeft
			if bLeft > maxLeft {
				maxLeft = bLeft
			}
			if (m+n)%2 == 1 {
				return float64(maxLeft)
			}
			minRight := aRight
			if bRight < minRight {
				minRight = bRight
			}
			return float64(maxLeft+minRight) / 2.0
		}
		if aLeft > bRight {
			right = i - 1
		} else {
			left = i + 1
		}
	}
	return 0.0
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么一定要先保证 nums1 是较短的那个数组？**

这样安排有两个直接好处：第一，当 m <= n 且 i 在 [0, m] 内取值时，j = Math.floor((m + n + 1) / 2) - i 在数学上严格保证落在 [0, n] 范围内，绝不会出现负下标或越界访问；第二，二分范围从较长数组缩小到较短数组，把时间复杂度从 O(log(max(m, n))) 优化为 O(log(min(m, n)))。

**Q: 为什么左半区人数公式写成 (m + n + 1) / 2 而不是 (m + n) / 2？**

加上 1 之后，无论总长度是奇数还是偶数，公式都能统一处理：总长度为偶数时左右两侧元素个数完全相等；总长度为奇数时左半区恰好比右半区多 1 个元素，中位数稳稳落在左半区最大值 max(aLeft, bLeft)，不用再去关心右半区，代码逻辑更简洁。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

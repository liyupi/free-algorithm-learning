# #4 寻找两个正序数组的中位数 (Median of Two Sorted Arrays)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/4-median-of-two-sorted-arrays?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/4-median-of-two-sorted-arrays?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/median-of-two-sorted-arrays/](https://leetcode.cn/problems/median-of-two-sorted-arrays/)

寻找两个正序数组的中位数通过对较短数组的切分点做二分，让左半区最大值不超过右半区最小值，把原本 O(m + n) 的双指针合并压到 O(log(min(m, n))) 时间和 O(1) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | binary-search | `O(log(min(m, n)))` | `O(1)` |

## 题目核心要求

给你两个各自按从小到大排好序的整数数组，长度分别是 m 和 n。请在不真正合并两个数组的前提下，以 O(log(m + n)) 的时间复杂度算出它们合在一起后的中位数。

## 忘掉合并，回到中位数的定义

假如鱼皮手里有 A 班和 B 班两份各自按成绩排好序的分数单，懒得抄到一起重新排，只想快速知道两个班合起来的中位数是多少。用双指针归并一个个往后数当然能算，可那至少要花 $O(m + n)$ 时间。

要突破线性时间飙到对数级，我们得先抛开「合并数组」的思路，直接问一个最朴素的问题，中位数到底干了件什么事？

**中位数就是把全部 $m + n$ 个数字一刀切进左、右两个阵营，人数相等（总数为奇数时左边多 1 个），且左边每个数都不大于右边每个数。**

设左阵营需要装下 `half = Math.floor((m + n + 1) / 2)` 个数字。只要我们决定从较短数组 `A` 里挑出前 `i` 个数进左阵营，那从较长数组 `B` 里要挑的数量 `j` 就自动锁死了，必然是 `half - i`。

## 用两个交叉不等式验收切法

为了让 `j` 绝不变成负数或越界，我们在开头先确保 `A` 是更短的那个数组（不是就顺手对调一下），然后只在 `[0, m]` 这个小范围内二分查找切分点 `i`。

因为 `A` 和 `B` 内部本来就是有序的，只要盯住切口两侧紧挨着的 4 个数字就够了，它们分别是左边的 `aLeft = A[i - 1]`、`bLeft = B[j - 1]`，以及右边的 `aRight = A[i]`、`bRight = B[j]`。

想让左阵营全部不超过右阵营，只需同时满足两条交叉规则，也就是 `aLeft <= bRight` 并且 `bLeft <= aRight`！

## 哨兵值帮你省掉一堆边界判断

要是切分点刚好贴到数组最左边（下标 `0`）或最右边（下标等于长度），硬写 `if` 判越界会特别丑。我们可以直接借用负无穷 `-Infinity` 和正无穷 `Infinity` 当虚拟哨兵，越界时自动补位，代码立马清爽一半。

调整切分点的方向也特别直观。如果发现 `aLeft > bRight`，说明从 `A` 拉进左边的数太多偏大了，赶紧把 `i` 往左缩，令 `right = i - 1`；反过来如果 `bLeft > aRight`，说明 `A` 给得太少，把 `i` 往右挪，令 `left = i + 1`。

等两条交叉不等式同时成立，中位数立马现身。总长度为奇数时直接取 `max(aLeft, bLeft)`，为偶数时取左半最大值和右半最小值的平均数就行。

## 手算推演示例

我们拿 `A = [2, 7, 11]`（长度 `3`）和 `B = [4, 6, 9, 15]`（长度 `4`）亲手切一遍。总共有 `7` 个数，左阵营需要放 `half = Math.floor((3 + 4 + 1) / 2) = 4` 个元素。

因为 `A` 更短，我们在 `[0, 3]` 里二分找切分点 `i`。第 1 轮 `left = 0`、`right = 3`，算出 `i = 1`，对应 `j = 4 - 1 = 3`。

此时 `A` 被切成 `[2] | [7, 11]`，`B` 被切成 `[4, 6, 9] | [15]`，切口旁的四个数是 `aLeft = 2`、`aRight = 7`、`bLeft = 9`、`bRight = 15`。一查交叉条件，`2 <= 15` 没问题，但 `bLeft = 9` 居然大于 `aRight = 7`，说明 `A` 分进左边的太少了，于是推高 `left = i + 1 = 2`。

第 2 轮区间缩到 `[2, 3]`，算出 `i = 2`，对应 `j = 4 - 2 = 2`。现在 `A` 切成 `[2, 7] | [11]`，`B` 切成 `[4, 6] | [9, 15]`，四个边界数变成 `aLeft = 7`、`aRight = 11`、`bLeft = 6`、`bRight = 9`。

再查一次交叉条件，`7 <= 9` 和 `6 <= 11` 双双通过！因为总数 `7` 是奇数，直接取左阵营最大值 `max(7, 6) = 7`，跟合并后的有序数组 `[2, 4, 6, 7, 9, 11, 15]` 正中间那个数分毫不差。

**复杂度分析**: `O(log(min(m, n)))` / `O(1)` — 二分查找只在较短数组的 [0, min(m, n)] 范围内进行，每轮淘汰一半候选切点，时间复杂度达到比题目要求更快的 O(log(min(m, n)))。全过程只维护常数个变量，空间复杂度为 O(1)。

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

**Q: 为什么开头一定要确保 `nums1` 是更短的那个数组？**

这么安排一举两得。第一，只要 `m <= n` 且 `i` 在 `[0, m]` 里取值，算出来的 `j = Math.floor((m + n + 1) / 2) - i` 在数学上一定落在 `[0, n]` 之间，绝对不会下标越界。第二，二分范围缩到了更短的数组上，时间复杂度从 `O(log(max(m, n)))` 直接提到 `O(log(min(m, n)))`。

**Q: 为什么左半区人数写成 `(m + n + 1) / 2`，多加这个 1 有啥用？**

多加 1 是为了把奇数和偶数两种总长度统一掉。总长度为偶数时左右两边人数一样多，总长度为奇数时左半区正好比右半区多 1 个数，中位数稳稳落在 `max(aLeft, bLeft)` 上，压根不用再看右半区，代码简洁不少。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

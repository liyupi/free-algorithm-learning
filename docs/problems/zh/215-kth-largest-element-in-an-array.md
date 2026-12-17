# #215 数组中的第 K 个最大元素 (Kth Largest Element in an Array)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/kth-largest-element-in-an-array/](https://leetcode.cn/problems/kth-largest-element-in-an-array/)

数组中的第 K 个最大元素采用随机化三路快速选择（Dutch National Flag Partition），每次划分直接舍弃不含目标下标的一整侧区间并合并重复基准，期望时间复杂度 O(n)，原地迭代空间复杂度 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | heap | `O(n)` | `O(1)` |

## 题目核心要求

给定一个未排序的整数数组和正整数 k，请你找出把数组按从大到小排序后排在第 k 个位置的数值（重复元素各自占一个名次），要求平均时间复杂度优于整体排序达到线性级。

想找数组里第 k 大的数，最省事的办法当然是直接调用系统排序再读取下标 n - k，不过完整排序的时间复杂度是 O(n log n)，它把我们根本不关心的其他 n - 1 个元素的精确次序也全都排了个遍。面试官真正想考察的是：既然我们只想要排在升序下标 target = n - k 上的那唯一一个元素，能不能在 O(n) 期望时间内直接定位它？

答案就是由快速排序演变而来的快速选择（QuickSelect）。回顾快速排序的分区动作：我们随机挑选一个基准值 pivot，把数组重新排布成「小于 pivot」和「大于 pivot」两块。在快排里我们需要同时递归处理左右两侧；而在快速选择里，只要看一眼目标下标 target 落在哪一侧，我们就能直接扔掉另一侧的全部元素，只钻进包含 target 的那一小段区间继续分区。因为每次处理的区间长度平均折半，总工作量形成等比数列 n + n/2 + n/4 + ...，总和收敛在 2n，也就是严格的 O(n) 期望时间。

不过，普通两路快速选择在面试和评测中有一个极其著名的杀手用例：当数组里塞满了几万个完全相同的数字时，两路分区每次只能削掉一个元素，时间复杂度会直接退化成 O(n²) 导致超时。想要彻底免疫重复元素攻击，我们可以升级成「随机化三路分区（荷兰国旗划分）」。

我们在当前区间 [left, right] 内随机选定基准值 pivot，并用三个指针 lt、i、gt 把区间整齐地划分为三段：[left, lt - 1] 全都严格小于 pivot，[lt, gt] 全都严格等于 pivot，[gt + 1, right] 全都严格大于 pivot。分区结束后只需要做一次三选一判断：如果 target 小于 lt，我们就把右边界收紧到 lt - 1；如果 target 大于 gt，我们就把左边界推进到 gt + 1；否则 target 正好落在等于基准的中间段里，直接返回 pivot 即可。全程写成 while 迭代循环，连递归调用栈的空间都一并省掉，真正做到 O(1) 额外空间。

## 手算推演示例

我们用数组 [8, 3, 9, 5, 2, 7] 和 k = 2 来手算一遍三路快速选择。数组长度 n = 6，第 2 大的元素在升序排列中应当占据下标 target = 6 - 2 = 4。初始搜索区间为 left = 0、right = 5。

第一轮假设随机选到基准值 pivot = 5，初始化 lt = 0、i = 0、gt = 5。下标 0 处的 8 大于 5，与 gt = 5 处的 7 交换得到 [7, 3, 9, 5, 2, 8]，gt 退到 4；此时下标 0 的 7 仍大于 5，与 gt = 4 处的 2 交换得到 [2, 3, 9, 5, 7, 8]，gt 退到 3；接下来 2 和 3 都小于 5，顺序留在左侧，lt 和 i 一路推进到 2；下标 2 处的 9 大于 5，与 gt = 3 处的 5 交换得到 [2, 3, 5, 9, 7, 8]，gt 退到 2；最后下标 2 处的 5 等于基准，i 推进到 3 超过 gt，本轮结束。此时等于 5 的区间是 [lt, gt] = [2, 2]。因为目标下标 target = 4 大于 gt = 2，我们果断舍弃前半段，把区间缩小到 [3, 5]（即 [9, 7, 8]）。

第二轮在 [3, 5] 内假设随机选到基准值 pivot = 8，初始化 lt = 3、i = 3、gt = 5。下标 3 的 9 大于 8，与下标 5 的 8 交换得到 [8, 7, 9]，gt 退到 4；下标 3 的 8 等于基准，i 推进到 4；下标 4 的 7 小于 8，与 lt = 3 处的 8 交换得到 [7, 8, 9]，lt 变为 4，i 推进到 5 结束循环。此时等于 8 的区间为 [4, 4]，恰好命中 target = 4，算法立刻返回 8。

**复杂度分析**: `O(n)` / `O(1)` — 在随机化基准选择下，每次分区期望淘汰一半区间，总比较次数收敛于 O(n)；三路分区进一步消除了大量重复元素引发的退化风险。虽然理论上极端坏运气的渐进最坏界为 O(n²)，但在随机选轴下发生概率微乎其微。迭代原地分区只占用 O(1) 额外空间。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
import random


def find_kth_largest(nums: list[int], k: int) -> int:
    target = len(nums) - k
    left, right = 0, len(nums) - 1

    while left <= right:
        pivot = nums[random.randint(left, right)]
        lt, i, gt = left, left, right

        while i <= gt:
            if nums[i] < pivot:
                nums[lt], nums[i] = nums[i], nums[lt]
                lt += 1
                i += 1
            elif nums[i] > pivot:
                nums[i], nums[gt] = nums[gt], nums[i]
                gt -= 1
            else:
                i += 1

        if target < lt:
            right = lt - 1
        elif target > gt:
            left = gt + 1
        else:
            return pivot
    return nums[target]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findKthLargest(nums, k) {
  const target = nums.length - k;
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const pivotIndex = left + Math.floor(Math.random() * (right - left + 1));
    const pivot = nums[pivotIndex];
    let lt = left;
    let i = left;
    let gt = right;

    while (i <= gt) {
      if (nums[i] < pivot) {
        [nums[lt], nums[i]] = [nums[i], nums[lt]];
        lt++;
        i++;
      } else if (nums[i] > pivot) {
        [nums[i], nums[gt]] = [nums[gt], nums[i]];
        gt--;
      } else {
        i++;
      }
    }

    if (target < lt) {
      right = lt - 1;
    } else if (target > gt) {
      left = gt + 1;
    } else {
      return pivot;
    }
  }
  return nums[target];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findKthLargest(nums: number[], k: number): number {
  const target = nums.length - k;
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const pivotIndex = left + Math.floor(Math.random() * (right - left + 1));
    const pivot = nums[pivotIndex];
    let lt = left;
    let i = left;
    let gt = right;

    while (i <= gt) {
      if (nums[i] < pivot) {
        [nums[lt], nums[i]] = [nums[i], nums[lt]];
        lt++;
        i++;
      } else if (nums[i] > pivot) {
        [nums[i], nums[gt]] = [nums[gt], nums[i]];
        gt--;
      } else {
        i++;
      }
    }

    if (target < lt) {
      right = lt - 1;
    } else if (target > gt) {
      left = gt + 1;
    } else {
      return pivot;
    }
  }
  return nums[target];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int findKthLargest(int[] nums, int k) {
        Random rand = new Random();
        int target = nums.length - k;
        int left = 0, right = nums.length - 1;

        while (left <= right) {
            int pivot = nums[left + rand.nextInt(right - left + 1)];
            int lt = left, i = left, gt = right;

            while (i <= gt) {
                if (nums[i] < pivot) {
                    swap(nums, lt++, i++);
                } else if (nums[i] > pivot) {
                    swap(nums, i, gt--);
                } else {
                    i++;
                }
            }

            if (target < lt) {
                right = lt - 1;
            } else if (target > gt) {
                left = gt + 1;
            } else {
                return pivot;
            }
        }
        return nums[target];
    }

    private void swap(int[] nums, int a, int b) {
        int tmp = nums[a];
        nums[a] = nums[b];
        nums[b] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cstdlib>
#include <utility>
#include <vector>
using namespace std;

class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        int target = static_cast<int>(nums.size()) - k;
        int left = 0, right = static_cast<int>(nums.size()) - 1;

        while (left <= right) {
            int pivot = nums[left + rand() % (right - left + 1)];
            int lt = left, i = left, gt = right;

            while (i <= gt) {
                if (nums[i] < pivot) {
                    swap(nums[lt++], nums[i++]);
                } else if (nums[i] > pivot) {
                    swap(nums[i], nums[gt--]);
                } else {
                    ++i;
                }
            }

            if (target < lt) {
                right = lt - 1;
            } else if (target > gt) {
                left = gt + 1;
            } else {
                return pivot;
            }
        }
        return nums[target];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "math/rand"

func findKthLargest(nums []int, k int) int {
	target := len(nums) - k
	left, right := 0, len(nums)-1

	for left <= right {
		pivot := nums[left+rand.Intn(right-left+1)]
		lt, i, gt := left, left, right

		for i <= gt {
			if nums[i] < pivot {
				nums[lt], nums[i] = nums[i], nums[lt]
				lt++
				i++
			} else if nums[i] > pivot {
				nums[i], nums[gt] = nums[gt], nums[i]
				gt--
			} else {
				i++
			}
		}

		if target < lt {
			right = lt - 1
		} else if target > gt {
			left = gt + 1
		} else {
			return pivot
		}
	}
	return nums[target]
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 面试中应该优先用快速选择，还是用大小为 k 的小顶堆？**

要根据场景权衡：如果数据已经全部加载在内存数组里并且允许原地修改，随机化三路快速选择能拿到最优的 O(n) 期望时间和 O(1) 空间；但如果数据是以流式方式源源不断到达（无法全部存入内存），或者不允许修改原数组，大小为 k 的小顶堆就能以 O(n log k) 时间和 O(k) 空间稳健胜出。

**Q: 在三路分区里，为什么 nums[i] > pivot 交换之后不能把 i 加一？**

因为下标 lt 左侧的元素都已经被指针 i 检查过了，所以把 nums[i] 和 nums[lt] 交换后，换回来的元素一定是等于基准值的安全元素，i 可以放心前进。而下标 gt 处原本的元素还没有经过检查，把它换到 i 位置后可能是小于、等于或大于基准的任何值，必须停留在当前 i 位置再检查一遍。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

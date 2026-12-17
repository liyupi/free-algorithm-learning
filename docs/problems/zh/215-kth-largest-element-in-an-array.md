# #215 数组中的第 K 个最大元素 (Kth Largest Element in an Array)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/kth-largest-element-in-an-array/](https://leetcode.cn/problems/kth-largest-element-in-an-array/)

数组中的第 K 个最大元素采用随机化三路快速选择（荷兰国旗划分），每轮划分直接扔掉不含目标下标的一整边，同时把重复元素打包合并，期望时间复杂度 O(n)，原地迭代空间复杂度 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | heap | `O(n)` | `O(1)` |

## 题目核心要求

给你一个没排过序的整数数组和一个正整数 k，请你找出把数组从大到小排好后排在第 k 个位置的数字（相同的数各占一个名次），要求平均时间复杂度做到 O(n)。

## 只找第 K 名，别全排序

有一次鱼皮在「面试鸭」办了一场 10 万人参加的刷题积分赛，赛后只需要公布「刚好排在第 k 高」的那个分数线。直接把 10 万人全排序再查下标 `n - k` 当然省事，可完整排序要花 $O(n \log n)$，顺手把剩下 99999 个根本没人关心的名次也排了一遍。

面试官真正想看的是，既然目标就是升序排布后下标 `target = n - k` 上的那一个数，能不能只用 $O(n)$ 期望时间直接抓出来？

办法就是脱胎于快速排序的**快速选择（QuickSelect）**。随机抽一个分数当基准值 `pivot`，把大家按「小于基准」和「大于基准」分到左右两拨。

快排需要两边都递归，快速选择只瞄一眼 `target` 落在哪一拨，另一整拨直接扔掉不管！因为每次剩下的规模平均折半，总工作量是 $n + n/2 + n/4 + \dots \approx 2n$，稳稳落在 $O(n)$。

## 为什么必须升级成三路划分

不过，普通两路快速选择有个出了名的「杀手用例」。要是数组里塞了几万个一模一样的数字，两路划分每次只能削掉 1 个元素，时间立马跌回 $O(n^2)$ 超时。

怎么彻底防住大量重复元素？升级成**随机化三路划分（荷兰国旗划分）**就稳了。

在当前区间 `[left, right]` 里随机挑好 `pivot` 后，我们用三根指针 `lt`、`i`、`gt` 一趟把数组分成三块，`[left, lt - 1]` 全严格小于基准，`[lt, gt]` 全严格等于基准，`[gt + 1, right]` 全严格大于基准。

## 三选一缩范围，省掉递归栈

一趟划分跑完，剩下的判断就清爽极了。如果 `target < lt`，说明目标在左边更小的那拨，把 `right` 收紧到 `lt - 1`；如果 `target > gt`，说明目标在右边更大的那拨，把 `left` 推到 `gt + 1`。

要是 `target` 刚好落在 `[lt, gt]` 这一大片等于基准的区域里，恭喜中奖，直接返回 `pivot` 收工！

而且整段外层用 `while` 迭代循环来写，连递归栈的空间都省了，实打实做到 $O(1)$ 额外空间。

## 手算推演示例

拿数组 `[8, 3, 9, 5, 2, 7]` 和 `k = 2` 走一遍三路快速选择。数组长度 `n = 6`，第 2 大的数在升序里应该占下标 `target = 6 - 2 = 4`，初始区间 `[0, 5]`。

第 1 轮假设随机抽到 `pivot = 5`，初始化 `lt = 0`、`i = 0`、`gt = 5`。开头 `8 > 5` 跟 `gt` 处的 `7` 交换变成 `[7, 3, 9, 5, 2, 8]`（`gt = 4`），换回来的 `7` 依然大于 `5`，再跟 `2` 交换得到 `[2, 3, 9, 5, 7, 8]`（`gt = 3`）。

接下来 `2` 和 `3` 都小于 `5`，稳稳留在左边，`lt` 和 `i` 一路推到 `2`。下标 `2` 的 `9 > 5` 跟 `gt = 3` 的 `5` 交换得到 `[2, 3, 5, 9, 7, 8]`（`gt = 2`），最后 `5` 等于基准，`i` 走到 `3` 结束本轮。

本轮等于 `5` 的区域是 `[2, 2]`。因为目标 `target = 4 > 2`，前面全扔掉，区间缩成 `[3, 5]`（也就是 `[9, 7, 8]`）。

第 2 轮在 `[3, 5]` 里假设抽到 `pivot = 8`，初始 `lt = 3`、`i = 3`、`gt = 5`。`9 > 8` 跟末尾 `8` 交换变成 `[8, 7, 9]`（`gt = 4`），`8` 跳过，`7 < 8` 跟 `lt = 3` 交换变成 `[7, 8, 9]`（`lt = 4`）。此时等于 `8` 的区域 `[4, 4]` 正好包住 `target = 4`，立刻返回 `8`！

**复杂度分析**: `O(n)` / `O(1)` — 随机挑基准值时，每轮划分平均扔掉一半数据，总比较次数收敛到 O(n)，三路划分还把重复元素退化的隐患也顺手堵死了。虽然极端坏运气下理论最坏界是 O(n²)，但实际概率微乎其微；原地迭代写法只占 O(1) 额外空间。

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

**Q: 面试里到底该优先写快速选择，还是写大小为 `k` 的小顶堆？**

看场景选就行。如果所有数据已经在内存数组里、也允许原地改顺序，随机化三路快速选择能拿到最优的 `O(n)` 期望时间和 `O(1)` 空间。如果数据像水流一样源源不断进来、存不下全部，或者不让改动原数组，大小为 `k` 的小顶堆以 `O(n log k)` 时间和 `O(k)` 空间更稳妥。

**Q: 在三路划分里，为什么 `nums[i] > pivot` 交换后不能顺手把 `i` 加 1？**

因为 `lt` 左边的元素早就让 `i` 检查过了，把 `nums[i]` 和 `nums[lt]` 换完后，换回来的肯定是等于基准的数，`i` 可以放心往右走。而 `gt` 位置原本的数压根还没查过，换到 `i` 这里后可能大、可能小、也可能相等，必须留在原地再验一遍。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

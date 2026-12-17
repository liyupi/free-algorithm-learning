# #34 在排序数组中查找元素的第一个和最后一个位置 (Find First and Last Position of Element in Sorted Array)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/34-find-first-and-last-position-of-element-in-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/34-find-first-and-last-position-of-element-in-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/)

在排序数组中定位元素的首尾位置，只需复用两次边界二分查找：一次找第一个大于等于 target 的左边界，一次找第一个严格大于 target 的上界减一，全程 O(log n) 时间与 O(1) 空间，彻底避免线性向两侧扩散的退化。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log n)` | `O(1)` |

## 题目核心要求

给定一个按非递减顺序排列的整数数组（允许包含重复值）和一个目标数，请你找出目标数在数组中首次出现和最后一次出现的下标区间；如果目标数不存在，则返回 [-1, -1]。

很多同学在初次遇到这道题时，会先用普通二分找到任意一个等于 target 的位置，然后再用两个 while 循环分别向左和向右一路扩展寻找边界。这种写法看起来很顺手，但在面试中却是一个经典陷阱：如果整个数组里几乎全是相同的 target，向两侧线性扩展就会把时间复杂度直接拖垮成 O(n)，违背题目要求的对数级效率。

要稳稳拿下 O(log n)，我们必须把「查找区间两端」拆成两次独立的边界二分查找。第一次查找称为下界查找（lowerBound），目标是在数组里寻找第一个满足 nums[i] >= target 的下标 first。找到 first 之后，我们先做一个简单的存在性验证：如果 first 已经越界等于数组长度，或者 nums[first] 根本不等于 target，那就说明数组中压根没有目标值，我们可以直接返回 [-1, -1]。

一旦确认目标值存在，我们再调用第二次边界查找，也就是上界查找（upperBound），它的任务是寻找第一个严格大于 target 的下标。既然数组中所有等于 target 的元素都紧挨在一起排布，那么第一个严格大于 target 的位置往前退一步，也就是 upperBound(nums, target) - 1，必然精准指向 target 最后一次出现的下标。

采用左闭右开区间 [left, right) 来实现这两个辅助函数会非常清爽，初始令 left = 0、right = nums.length，循环条件是 left < right。在寻找下界时，只要 nums[mid] < target 就让 left = mid + 1，否则让 right = mid；在寻找上界时，只要 nums[mid] <= target 就让 left = mid + 1，否则让 right = mid。两个函数几乎只有小于号和小于等于号一字之差，既不需要处理 target + 1 可能引发的整数溢出，也不会陷入死循环。

## 手算推演示例

让我们用数组 [2, 4, 6, 6, 6, 9] 和目标值 target = 6 来跟踪两次边界二分。数组长度为 6，首先执行 lowerBound 查找第一个大于等于 6 的位置，初始化 left = 0、right = 6。第一轮中点 mid = 3，nums[3] = 6 满足大于等于 6，于是 right 收缩为 3；第二轮在 [0, 3) 中取 mid = 1，nums[1] = 4 < 6，于是 left 推进为 2；第三轮在 [2, 3) 中取 mid = 2，nums[2] = 6 >= 6，right 收缩为 2。此时 left 与 right 相遇于 2，我们检查 nums[2] 确实等于 6，成功锁定左边界 first = 2。

接下来执行 upperBound 查找第一个严格大于 6 的位置，同样初始化 left = 0、right = 6。第一轮 mid = 3，nums[3] = 6 <= 6，因此 left 推进为 4；第二轮在 [4, 6) 中取 mid = 5，nums[5] = 9 > 6，于是 right 收缩为 5；第三轮在 [4, 5) 中取 mid = 4，nums[4] = 6 <= 6，left 推进为 5。最终 left 和 right 在 5 处汇合，把它减去 1 得到右边界 last = 4。函数返回区间 [2, 4]，恰好覆盖数组中全部三个 6。

**复杂度分析**: `O(log n)` / `O(1)` — 算法先后执行两次标准二分查找，每次最多迭代 ⌈log₂ n⌉ 次，总时间复杂度严格为 O(log n)。全过程只使用了常数个边界指针变量，没有额外内存分配，空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def search_range(nums: list[int], target: int) -> list[int]:
    def lower_bound(val: int) -> int:
        left, right = 0, len(nums)
        while left < right:
            mid = left + (right - left) // 2
            if nums[mid] < val:
                left = mid + 1
            else:
                right = mid
        return left

    def upper_bound(val: int) -> int:
        left, right = 0, len(nums)
        while left < right:
            mid = left + (right - left) // 2
            if nums[mid] <= val:
                left = mid + 1
            else:
                right = mid
        return left

    first = lower_bound(target)
    if first == len(nums) or nums[first] != target:
        return [-1, -1]
    return [first, upper_bound(target) - 1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function searchRange(nums, target) {
  function lowerBound(val) {
    let left = 0;
    let right = nums.length;
    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      if (nums[mid] < val) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  }

  function upperBound(val) {
    let left = 0;
    let right = nums.length;
    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      if (nums[mid] <= val) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  }

  const first = lowerBound(target);
  if (first === nums.length || nums[first] !== target) {
    return [-1, -1];
  }
  return [first, upperBound(target) - 1];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function searchRange(nums: number[], target: number): [number, number] {
  function lowerBound(val: number): number {
    let left = 0;
    let right = nums.length;
    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      if (nums[mid] < val) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  }

  function upperBound(val: number): number {
    let left = 0;
    let right = nums.length;
    while (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      if (nums[mid] <= val) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  }

  const first = lowerBound(target);
  if (first === nums.length || nums[first] !== target) {
    return [-1, -1];
  }
  return [first, upperBound(target) - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int[] searchRange(int[] nums, int target) {
        int first = lowerBound(nums, target);
        if (first == nums.length || nums[first] != target) {
            return new int[]{-1, -1};
        }
        return new int[]{first, upperBound(nums, target) - 1};
    }

    private int lowerBound(int[] nums, int target) {
        int left = 0, right = nums.length;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
    }

    private int upperBound(int[] nums, int target) {
        int left = 0, right = nums.length;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] <= target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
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
    vector<int> searchRange(vector<int>& nums, int target) {
        int first = lowerBound(nums, target);
        if (first == static_cast<int>(nums.size()) || nums[first] != target) {
            return {-1, -1};
        }
        return {first, upperBound(nums, target) - 1};
    }

private:
    int lowerBound(const vector<int>& nums, int target) {
        int left = 0, right = static_cast<int>(nums.size());
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
    }

    int upperBound(const vector<int>& nums, int target) {
        int left = 0, right = static_cast<int>(nums.size());
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] <= target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func searchRange(nums []int, target int) []int {
	lowerBound := func(val int) int {
		left, right := 0, len(nums)
		for left < right {
			mid := left + (right-left)/2
			if nums[mid] < val {
				left = mid + 1
			} else {
				right = mid
			}
		}
		return left
	}

	upperBound := func(val int) int {
		left, right := 0, len(nums)
		for left < right {
			mid := left + (right-left)/2
			if nums[mid] <= val {
				left = mid + 1
			} else {
				right = mid
			}
		}
		return left
	}

	first := lowerBound(target)
	if first == len(nums) || nums[first] != target {
		return []int{-1, -1}
	}
	return []int{first, upperBound(target) - 1}
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么不直接复用 lowerBound(target + 1) - 1 来求右边界？**

在整数数组里，调用 lowerBound(target + 1) - 1 的数学含义和 upperBound(target) - 1 在绝大多数场景下一致，但如果 target 恰好等于 32 位整型最大值 INT_MAX，计算 target + 1 就会触发整数溢出变成负数，导致错误结果。单独写出判断条件为 <= 的 upperBound 既直观又彻底杜绝溢出。

**Q: 如果输入的是空数组，这套边界二分代码需要单独特判吗？**

不需要额外写空数组特判。当 nums 为空时，left 和 right 都等于 0，循环条件 left < right 直接不成立，lowerBound 立刻返回 0。随后存在性校验检测到 first === nums.length 成立，就会自然返回 [-1, -1]。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

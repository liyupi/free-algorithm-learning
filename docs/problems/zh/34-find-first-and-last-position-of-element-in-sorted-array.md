# #34 在排序数组中查找元素的第一个和最后一个位置 (Find First and Last Position of Element in Sorted Array)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/34-find-first-and-last-position-of-element-in-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/34-find-first-and-last-position-of-element-in-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/)

定位排序数组里目标值的首尾下标，只需跑两次边界二分，一次找第一个大于等于 target 的左边界，一次找第一个严格大于 target 的位置再减 1，稳定做到 O(log n) 时间和 O(1) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log n)` | `O(1)` |

## 题目核心要求

给你一个按从小到大排好序、但允许有重复数字的数组，再给一个目标值 target。请你找出 target 在数组里第一次出现和最后一次出现的下标，如果压根没出现就返回 [-1, -1]。

## 小心线性扩散的陷阱

假如鱼皮在「面试鸭」后台整理一份按难度分排好序的题库，想一口气找出所有「难度为 6 分」的题目是从第几题开始、到第几题结束。

很多同学一上来会先用普通二分随便命中一个 `6`，再写两个 `while` 循环往左往右挨个扫边界。

平时数据少看着挺顺手，但在面试里这是一脚标准深坑。万一整个数组 10 万个数全是 `6`，往两边线性扫描就会直接退化成 $O(n)$，彻底违背对数时间的要求。

## 拆成两次边界二分

想稳稳保住 $O(\log n)$，就得把左右两头拆开，分别用二分法直接夹出边界。

第 1 次找下界 `lowerBound`，专门锁定数组里第一个大于等于 `target` 的下标 `first`。查完之后顺手验证一下，如果 `first` 越界等于数组长度，或者 `nums[first]` 压根不等于 `target`，说明数组里根本没这个数，直接返回 `[-1, -1]`。

确认目标确实存在，再跑第 2 次上界查找 `upperBound`，专门找出第一个严格大于 `target` 的下标。

**因为所有等于 `target` 的元素都紧挨在一起，第一个比它大的位置往左退 1 格，就是它最后一次出现的地方。**

## 左闭右开写法为什么最省心

写这两个辅助函数时，强烈推荐用左闭右开区间 `[left, right)`，一开始把 `left = 0`、`right = nums.length`，循环条件写成 `left < right`。

找下界时，只要 `nums[mid] < target` 就把左边界推到 `mid + 1`，否则令 `right = mid`。找上界时，只要 `nums[mid] <= target` 就推到 `mid + 1`，否则令 `right = mid`。

两个函数整段代码就差了一个等号，既不会陷入死循环，也完全不用担心算 `target + 1` 时整数溢出。

## 手算推演示例

用数组 `[2, 4, 6, 6, 6, 9]`（长度 `6`）和 `target = 6` 亲手推一遍两次二分。

先跑 `lowerBound` 找第一个大于等于 `6` 的位置，初始区间 `[0, 6)`。第 1 轮中点 `mid = 3`，`nums[3] = 6 >= 6`，所以 `right` 收紧到 `3`。

第 2 轮在 `[0, 3)` 里算中点 `mid = 1`，`nums[1] = 4 < 6`，所以 `left` 推到 `2`。第 3 轮在 `[2, 3)` 里中点 `mid = 2`，`nums[2] = 6 >= 6`，`right` 收紧到 `2`。两根指针在 `2` 相遇，核对 `nums[2]` 确实是 `6`，左边界 `first = 2` 锁定！

接着跑 `upperBound` 找第一个严格大于 `6` 的位置，同样从 `[0, 6)` 起步。第 1 轮 `mid = 3`，`nums[3] = 6 <= 6`，`left` 推到 `4`。

第 2 轮在 `[4, 6)` 里 `mid = 5`，`nums[5] = 9 > 6`，`right` 收紧到 `5`。第 3 轮在 `[4, 5)` 里 `mid = 4`，`nums[4] = 6 <= 6`，`left` 推到 `5`。指针在 `5` 处汇合，减去 `1` 拿到右边界 `last = 4`，最终返回 `[2, 4]`，把三个 `6` 严丝合缝包住。

**复杂度分析**: `O(log n)` / `O(1)` — 前后两次标准二分查找各自最多跑 ⌈log₂ n⌉ 轮，总时间复杂度稳稳落在 O(log n)。全过程只维护了几个边界变量，没有额外内存开销，空间复杂度为 O(1)。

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

**Q: 为什么不直接复用 `lowerBound(target + 1) - 1` 求右边界？**

大多数情况下 `lowerBound(target + 1) - 1` 确实能跑对，可一旦 `target` 刚好等于 32 位整型的最大值 `INT_MAX`，`target + 1` 就会直接溢出变成负数，结果全错。多写一个只差个等号的 `upperBound` 既好读又彻底杜绝溢出。

**Q: 如果输入的是空数组，需要开头单独特判吗？**

不用单独特判。数组为空时 `left` 和 `right` 都是 `0`，循环条件 `left < right` 直接跳过，`lowerBound` 立马返回 `0`。后面的存在性检查发现 `first === nums.length`，顺理成章返回 `[-1, -1]`。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

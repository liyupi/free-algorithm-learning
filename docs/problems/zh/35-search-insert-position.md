# #35 搜索插入位置 (Search Insert Position)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/search-insert-position/](https://leetcode.cn/problems/search-insert-position/)

搜索插入位置本质是查找有序数组中第一个大于等于 target 的元素下标（Lower Bound），利用二分查找每次排除一半搜索区间，在 O(log n) 时间和 O(1) 空间内同时解决精确命中与插入定位。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-search | `O(log n)` | `O(1)` |

## 题目核心要求

给定一个严格递增且无重复元素的整数数组和一个目标值，如果目标值存在于数组中就返回它的下标，如果不存在就返回它按顺序插入数组后应当占据的下标，要求时间复杂度达到对数级。

如果题目没有限制时间复杂度，从头到尾顺序遍历数组就能轻易找到第一个大于或等于目标值的位置，但这种线性做法需要 O(n) 时间，完全浪费了数组「严格递增」这个宝贵的有序性质。当数组规模达到百万级时，我们只需要借助二分查找，二十次比较就能直接锁定最终答案。

理解这道题的关键，是把「找到目标值」和「找到插入位置」统一成同一个等价问题：寻找数组中第一个满足 nums[i] >= target 的下标。如果目标值恰好就在数组里，第一个大于等于它的元素就是它自己；如果目标值不存在，第一个严格大于它的元素所在位置正好就是目标值插入后要顶替的位置；而如果数组里所有元素都比目标值小，答案自然就落在了数组末尾的 nums.length 处。

在代码实现中，我们采用边界含义最清晰的闭区间 [left, right] 写法，初始化 left = 0、right = nums.length - 1，循环条件为 left <= right。每一轮我们计算中点 mid = left + Math.floor((right - left) / 2)，这样既能防止大下标相加发生整数溢出，又能把当前区间对半划分。

比较 nums[mid] 与 target 时只有两种情况：如果 nums[mid] 小于 target，说明包括 mid 在内的整个左半边都太小了，绝对不可能是答案，我们果断把左边界右移为 left = mid + 1；反之如果 nums[mid] 大于或等于 target，说明 mid 有可能就是答案或者答案还在更左边，于是我们收缩右边界为 right = mid - 1。循环结束的那一刻，left 恰好指向第一个大于等于 target 的位置，哪怕目标值比所有数都大，left 也会精准停在 nums.length 上，直接返回 left 即可。

## 手算推演示例

我们拿有序数组 [2, 5, 9, 14] 和目标值 target = 7 来逐步演示。算法初始化 left = 0、right = 3，搜索区间覆盖全部四个元素。第一轮计算中点 mid = 0 + Math.floor((3 - 0) / 2) = 1，检查 nums[1] = 5，发现 5 < 7，说明下标 0 和 1 都不可能成为插入位置，于是我们把左边界更新为 left = 2。

进入第二轮时，搜索区间缩窄为 [2, 3]，中点 mid = 2 + Math.floor((3 - 2) / 2) = 2。此时 nums[2] = 9，满足 9 >= 7，说明最终位置一定不会超过下标 2，于是我们把右边界收紧为 right = 1。

此时 left = 2 已经大于 right = 1，循环条件不再成立，程序跳出循环并直接返回 left = 2。回看原数组，把 7 插入下标 2 后数组变成 [2, 5, 7, 9, 14]，依然保持严格递增。你还可以顺手验证极端情况：假如把 target 换成 20，left 会一路右移直到等于 4 后结束循环，正好对应插在数组最末尾。

**复杂度分析**: `O(log n)` / `O(1)` — 每轮比较都会把候选区间长度折半，最多只需要 ⌊log₂ n⌋ + 1 次循环，因此时间复杂度为 O(log n)。整个查找过程只维护了 left、right 和 mid 三个整型变量，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def search_insert(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return left
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function searchInsert(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return left;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function searchInsert(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return left;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int searchInsert(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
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
    int searchInsert(vector<int>& nums, int target) {
        int left = 0;
        int right = static_cast<int>(nums.size()) - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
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

func searchInsert(nums []int, target int) int {
	left, right := 0, len(nums)-1
	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return left
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么循环结束后直接返回 left 一定是正确答案，不会越界吗？**

我们的循环始终维护一条不变量：下标严格小于 left 的元素全部严格小于 target，下标严格大于 right 的元素全部大于或等于 target。当循环因为 left == right + 1 终止时，left 左侧的数全都小于 target，而 left 本身（若未越界）就是第一个大于等于 target 的数；若目标值大于所有元素，left 会停在 nums.length，也恰好代表插在队尾。

**Q: 如果数组里允许出现重复元素，这段代码还能正常工作吗？**

完全可以。因为代码在遇到 nums[mid] == target 时没有急着返回，而是和大于的情况一样继续执行 right = mid - 1 向左收缩，所以即使存在多个相同的 target，最终返回的 left 依然稳定指向最靠左的那一个出现位置。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

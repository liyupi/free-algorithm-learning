# #35 搜索插入位置 (Search Insert Position)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/search-insert-position/](https://leetcode.cn/problems/search-insert-position/)

搜索插入位置本质是找有序数组里第一个大于等于 target 的下标（Lower Bound），用闭区间二分每次砍掉一半范围，在 O(log n) 时间和 O(1) 空间内同时搞定精确查找和插入定位。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-search | `O(log n)` | `O(1)` |

## 题目核心要求

给你一个从小到大严格排好序、而且没有重复数字的整数数组，再给一个目标值 target。如果数组里正好有这个数就返回它的下标，如果没有，就返回按顺序把它插进去应该放的下标，要求时间复杂度达到 O(log n)。

## 把两种情况合二为一

假如鱼皮在书架上按编号从小到大摆满了一排技术书，新买了一本编号 `7` 的书想放进去。要是书架有 100 万本书，从第 1 本挨个翻过去找到天黑也插不完，换成二分查找从正中间劈开猜，20 次左右就能锁定位置。

很多零基础同学写这道题容易想复杂，总觉得要分「找到了怎么办」和「没找到怎么办」两套逻辑。

其实这两件事压根就是同一件事，**我们要找的就是数组里第一个满足 `nums[i] >= target` 的位置**。

你可以顺着想一下。如果目标值本来就在数组里，第一个大于等于它的数就是它自己；如果它不在数组里，第一个严格比它大的数占着的那个空位，刚好就是它插进去后该顶替的位置。要是全数组都比它小，答案自然就落在了末尾的 `nums.length` 上。

## 闭区间二分的移动规律

写代码时我们用边界最直观的闭区间 `[left, right]`，一开始令 `left = 0`、`right = nums.length - 1`，只要 `left <= right` 就继续缩范围。

每轮算中点时写成 `mid = left + Math.floor((right - left) / 2)`，效果和 `(left + right) / 2` 一样，但能顺手防住大数相加溢出。

拿到 `nums[mid]` 跟 `target` 一比，只有两条路可走。如果 `nums[mid] < target`，说明 `mid` 和它左边那一大片全太小了，直接舍弃，把左边界推到 `left = mid + 1`。

反过来，如果 `nums[mid] >= target`，说明 `mid` 本身可能是答案，或者更左边还有更靠前的候选，我们把右边界收紧到 `right = mid - 1`。

等循环因为 `left > right` 停下来的那一刻，`left` 就会稳稳停在第一个大于等于 `target` 的位置上。哪怕 `target` 比所有数都大，`left` 也会正好停在 `nums.length`，直接返回 `left` 就收工了。

## 手算推演示例

我们拿有序数组 `[2, 5, 9, 14]` 和 `target = 7` 动手走一遍。初始设定 `left = 0`、`right = 3`，先把全部 4 个位置都包进去。

第 1 轮算出中点 `mid = 1`，查到 `nums[1] = 5`。因为 `5 < 7`，下标 `0` 和 `1` 肯定都太小了，我们直接把左边界推进到 `left = 2`。

第 2 轮搜索区间缩到 `[2, 3]`，中点算出 `mid = 2`，查到 `nums[2] = 9`。因为 `9 >= 7`，答案肯定不会超过下标 `2`，我们把右边界收紧到 `right = 1`。

现在 `left = 2` 已经大于 `right = 1`，循环自然结束，直接返回 `left = 2`。你把 `7` 塞进下标 `2`，数组变成 `[2, 5, 7, 9, 14]`，顺序严丝合缝。

顺手测一下极端情况，假如把 `target` 换成 `20`，`left` 会一路右移直到停在 `4` 才结束循环，正好对应插在数组最末尾。

**复杂度分析**: `O(log n)` / `O(1)` — 每比较一次就能把候选区间砍掉一半，最多循环 ⌊log₂ n⌋ + 1 次就能结束，时间复杂度为 O(log n)。全过程只用了 left、right 和 mid 三个变量，空间复杂度为 O(1)。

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

**Q: 为什么循环结束直接返回 `left` 一定对，不会越界吗？**

这个循环一直守着两条规矩，下标小于 `left` 的元素全都严格小于 `target`，下标大于 `right` 的元素全都大于等于 `target`。循环结束时 `left` 刚好等于 `right + 1`，所以 `left` 左边全比目标小、`left` 本身就是第一个大于等于目标的位置。就算目标比所有数都大，`left` 停在 `nums.length` 也恰好表示插在末尾。

**Q: 如果数组里允许出现重复数字，这段代码还能直接用吗？**

完全没问题。因为代码在遇到 `nums[mid] == target` 时没有急着返回，而是照样执行 `right = mid - 1` 往左缩，所以哪怕有好几个相同的 `target`，最终返回的 `left` 依然会稳稳指向最靠左的那个下标。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

# #53 最大子数组和 (Maximum Subarray)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/maximum-subarray/](https://leetcode.cn/problems/maximum-subarray/)

最大子数组和（LC 53）是 Kadane 算法与一维滚动动态规划的经典模板题。在每一步决策是延续前一子数组还是从当前元素重新起算，单次遍历即可在 O(n) 时间与 O(1) 额外空间内求得非空最大连续子数组和。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | array | `O(n)` | `O(1)` |

![#53 最大子数组和 Whiteboard](../../../assets/whiteboard/prob-max-subarray-zh.jpg)

## 题目核心要求

给定一个包含正数和负数的整数数组，我们需要从中挑选一段至少包含一个元素的连续子数组，使这段子数组内部所有数字相加的总和达到最大，并返回这个最大总和。

如果用暴力枚举去检查所有起点和终点的组合，即便顺手累加当前区间和，我们依然需要两层循环耗费 O(n²) 的时间，随着数组规模增大，效率会迅速下降。

要想在单次遍历里抓住全局最大子数组和，我们可以运用著名的 Kadane 算法，也就是一维动态规划最精炼的落地形态。我们不妨站在数组里的任意位置 `i`，只问自己一个极其朴素的问题：「如果要求子数组必须以 `nums[i]` 结尾，它能拿到的最大总和是多少？」

站在位置 `i` 上，我们面前其实只有两个选择：要么接在前面那段以 `nums[i - 1]` 结尾的最优子数组后面继续往前走，总和变成 `currentSum + nums[i]`；要么干脆抛弃前面所有累赘，从 `nums[i]` 自己这里另起炉灶，总和就是 `nums[i]`。什么时候应该另起炉灶呢？只要前面攒下来的 `currentSum` 已经小于 0，把它带在身上就纯属负资产，只会拉低当前数字的收益，我们立刻果断舍弃它，把 `currentSum` 重置为 `nums[i]`；反过来只要前面攒下的总和大于 0，带上它就一定比单干更划算。

写代码时只需要维护两个变量：`currentSum` 表示以当前元素结尾的最大子数组和，`best` 表示一路走来见过的全局最大值。每前进一步，我们计算 `currentSum = Math.max(nums[i], currentSum + nums[i])`，再用它去尝试刷新 `best`。这里有一个初学者非常容易踩坑的边界条件：如果整个数组里全都是负数，例如 `[-8, -3, -5]`，正确答案应该是最大的那个负数 `-3`，而不是 `0`。因此我们绝对不能把 `best` 和 `currentSum` 初始化成 `0`，而必须用数组第一个元素 `nums[0]` 来初始化，然后从下标 `1` 开始遍历。

## 手算推演示例

我们拿数组 `[3, -5, 4, -1, 2, 1, -4, 2]` 来走一遍 Kadane 算法。初始时 `currentSum = 3`，`best = 3`。

走到下标 `1`（`-5`）时，延续前面得到 `3 + (-5) = -2`，单干是 `-5`，前者更大，所以 `currentSum = -2`，`best` 保持 `3`。走到下标 `2`（`4`）时，延续前面是 `-2 + 4 = 2`，而另起炉灶直接拿 `4` 更大！于是我们果断甩掉负资产，令 `currentSum = 4`，`best` 刷新为 `4`。

接下来一路延续：下标 `3`（`-1`）使 `currentSum` 变为 `3`；下标 `4`（`2`）使 `currentSum` 升到 `5`，`best` 刷新为 `5`；下标 `5`（`1`）使 `currentSum` 升到 `6`，`best` 刷新为 `6`（对应连续子数组 `[4, -1, 2, 1]`）。随后下标 `6`（`-4`）把 `currentSum` 拉回 `2`，下标 `7`（`2`）再拉回 `4`，都没有超过 `6`。遍历完毕，最终返回最大和 `6`。

**复杂度分析**: `O(n)` / `O(1)` — 算法从头到尾遍历数组一次，在每个位置只做一次加法和两次取最大值比较，总时间复杂度为 O(n)。因为状态转移只依赖前一步的局部最优值，我们用单个标量变量滚动覆盖代替了整个 dp 数组，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def max_sub_array(nums: List[int]) -> int:
    current_sum = nums[0]
    best = nums[0]
    for num in nums[1:]:
        current_sum = max(num, current_sum + num)
        if current_sum > best:
            best = current_sum
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxSubArray(nums) {
  let currentSum = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    if (currentSum > best) {
      best = currentSum;
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function maxSubArray(nums: number[]): number {
  let currentSum = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    if (currentSum > best) {
      best = currentSum;
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int maxSubArray(int[] nums) {
        int currentSum = nums[0];
        int best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            currentSum = Math.max(nums[i], currentSum + nums[i]);
            best = Math.max(best, currentSum);
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int currentSum = nums[0];
        int best = nums[0];
        for (int i = 1; i < static_cast<int>(nums.size()); i++) {
            currentSum = max(nums[i], currentSum + nums[i]);
            best = max(best, currentSum);
        }
        return best;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func maxSubArray(nums []int) int {
	currentSum := nums[0]
	best := nums[0]
	for i := 1; i < len(nums); i++ {
		if currentSum > 0 {
			currentSum += nums[i]
		} else {
			currentSum = nums[i]
		}
		if currentSum > best {
			best = currentSum
		}
	}
	return best
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果面试官要求顺便输出最大子数组对应的左右起止下标，该怎么改造？**

我们多维护三个变量：临时起点 `tempStart` 以及全局最优区间 `bestLeft`、`bestRight`。每当决定从 `nums[i]` 另起炉灶（即 `currentSum < 0`）时，就把 `tempStart` 更新为 `i`；每当 `currentSum` 刷新 `best` 时，同步记录 `bestLeft = tempStart` 和 `bestRight = i` 即可。

**Q: 分治法也能解最大子数组和，它和 Kadane 算法相比有什么实际用途？**

单次查询静态数组时，Kadane 算法的 O(n) 时间和 O(1) 空间完胜分治法。不过分治法维护的四个区间信息（区间总和、最大前缀和、最大后缀和、最大子段和）正是线段树支持「单点修改加任意区间最大子数组查询」的核心结构，理解它能直接打通进阶数据结构。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

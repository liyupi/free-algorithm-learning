# #238 除自身以外数组的乘积 (Product of Array Except Self)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/238-product-of-array-except-self?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/238-product-of-array-except-self?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/product-of-array-except-self/](https://leetcode.cn/problems/product-of-array-except-self/)

除自身以外数组的乘积（LC 238）是前后缀分解代表题。先拿结果数组存前缀积，再用单个变量从右往左累乘后缀积合并，全程不用除法，实现 O(n) 时间与 O(1) 额外空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | array | `O(n)` | `O(1)` |

## 题目核心要求

给你一个整数数组，要求返回一个等长的新数组，其中每个位置 i 上的值等于原数组中除了 nums[i] 以外其余所有数字的乘积。题目明确禁止使用除法运算，并且要求算法在 O(n) 时间内完成。

## 禁用除法怎么算乘积

鱼皮之前在「鱼厂」搞团建算小队积分加成时，遇到过一道跟这题一模一样的算术规则，每个人的最终倍率等于「除了自己以外，队里其他所有人倍率的连乘」，而且规定不准用除法。

要是允许用除法，大家肯定把全部数字乘成一个总积，再逐个除以当前元素，顶多再单独提防数组里混进来 1 个 `0` 或者 2 个以上的 `0`。可一旦禁用除法，要是退回暴力做法，在每个位置把另外 `n - 1` 个数重新乘一遍，耗时立马膨胀成 $O(n^2)$。

## 拆成左积乘以右积

其实站在任意位置 `i` 往左右两边看，除了你自己以外的其余元素，天然就被切成了两半。

**位置 `i` 的答案，就等于「它左边所有数的乘积」乘以「它右边所有数的乘积」。**

这跟前面学过的前缀和思路如出一辙，只不过把累加换成了累乘，分别叫做「前缀积」和「后缀积」。最直观的做法是开两个辅助数组 `prefix` 和 `suffix`，先从左往右算齐所有前缀积，再从右往左算齐所有后缀积，最后对应位置一乘，时间立刻压到 $O(n)$。

## 把额外空间压成 O(1)

题目顺带留了一道进阶挑战，因为最终返回的结果数组 `answer` 本身不算额外空间，能不能把 `prefix` 和 `suffix` 这两个临时数组全都省掉？

完全可以！

咱们直接让结果数组 `answer` 在第 1 趟遍历里临时客串「前缀积数组」。从左往右走，`answer[0]` 先填 `1`（下标 `0` 左边空空如也，空乘积按 `1` 算），后面的每一格都直接套 `answer[i] = answer[i - 1] * nums[i - 1]`。第 1 趟扫完，`answer[i]` 里已经稳稳躺着位置 `i` 左边所有数的乘积。

第 2 趟更绝，连数组都不用开，只拎着 1 个整型变量 `suffix = 1` 从数组最右端往左走。每来到下标 `i`，直接拿 `answer[i]` 乘上当前的 `suffix`，左积乘右积的最终答案瞬间落地！算完后再把 `suffix` 乘上 `nums[i]`，留给左边相邻那格用。

更省心的是，哪怕数组里藏着 1 个 `0`、好几个 `0` 或者一堆负数，这套左右乘积法全都能自然算出正确答案，一行多余的 `if` 特判都不用写。

## 手算推演示例

咱们拿数组 `[2, 3, 4, 5]` 跟着两趟遍历算一遍。第 1 趟从左往右把前缀积直接填进 `answer`，令 `answer[0] = 1`，接着算出 `answer[1] = 1 * 2 = 2`，`answer[2] = 2 * 3 = 6`，`answer[3] = 6 * 4 = 24`。此刻 `answer` 是 `[1, 2, 6, 24]`。

第 2 趟从右往左拎着 `suffix = 1` 累乘后缀积。先到下标 `3`，令 `answer[3] = 24 * 1 = 24`，随后把 `suffix` 更新为 `1 * 5 = 5`。

向左走到下标 `2`，令 `answer[2] = 6 * 5 = 30`，随后 `suffix` 更新为 `5 * 4 = 20`。接着走到下标 `1`，令 `answer[1] = 2 * 20 = 40`，`suffix` 更新为 `20 * 3 = 60`。

最后回到下标 `0`，令 `answer[0] = 1 * 60 = 60`。整趟收工，最终返回 `[60, 40, 30, 24]`，你随便挑一格验算，正好都是其余三个数的连乘积。

**复杂度分析**: `O(n)` / `O(1)` — 程序对数组先后跑了 1 遍从左到右、1 遍从右到左的遍历，每个位置只执行常数次乘法，总时间复杂度为 O(n)。除必须返回的结果数组外，全程只多用了 1 个 suffix 变量，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def product_except_self(nums: List[int]) -> List[int]:
    n = len(nums)
    answer = [1] * n
    for i in range(1, n):
        answer[i] = answer[i - 1] * nums[i - 1]
    suffix = 1
    for i in range(n - 1, -1, -1):
        answer[i] *= suffix
        suffix *= nums[i]
    return answer
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function productExceptSelf(nums) {
  const n = nums.length;
  const answer = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    answer[i] = answer[i - 1] * nums[i - 1];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    answer[i] = answer[i] * suffix;
    suffix *= nums[i];
  }
  return answer;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function productExceptSelf(nums: number[]): number[] {
  const n = nums.length;
  const answer = new Array<number>(n).fill(1);
  for (let i = 1; i < n; i++) {
    answer[i] = answer[i - 1] * nums[i - 1];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    answer[i] = answer[i] * suffix;
    suffix *= nums[i];
  }
  return answer;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] answer = new int[n];
        answer[0] = 1;
        for (int i = 1; i < n; i++) {
            answer[i] = answer[i - 1] * nums[i - 1];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            answer[i] *= suffix;
            suffix *= nums[i];
        }
        return answer;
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
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        vector<int> answer(n, 1);
        for (int i = 1; i < n; i++) {
            answer[i] = answer[i - 1] * nums[i - 1];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            answer[i] *= suffix;
            suffix *= nums[i];
        }
        return answer;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func productExceptSelf(nums []int) []int {
	n := len(nums)
	answer := make([]int, n)
	answer[0] = 1
	for i := 1; i < n; i++ {
		answer[i] = answer[i-1] * nums[i-1]
	}
	suffix := 1
	for i := n - 1; i >= 0; i-- {
		answer[i] *= suffix
		suffix *= nums[i]
	}
	return answer
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果数组里正好出现 1 个 0 或者多个 0，前后缀乘积法需要单独写特殊分支吗？**

一行特殊判断都不用加。如果下标 `k` 是唯一的 `0`，那么它自己的前缀积和后缀积里都不含 `0`，乘起来正好是其余所有数的积；而其他任意位置，要么前缀积带上了 `nums[k]`，要么后缀积带上了 `nums[k]`，自然乘出 `0`。如果数组里有 2 个以上的 `0`，每个位置的左右两边至少沾上 1 个 `0`，结果自动全变成 `0`。

**Q: 能不能把正反两趟循环合并成 1 趟循环，同时推进前缀和后缀？**

当然可以。在同一个 `0` 到 `n - 1` 的循环里同时维护 `prefix` 和 `suffix`，每步分别乘给 `answer[i]` 和 `answer[n - 1 - i]` 就行。不过实际跑起来，拆成清晰的两趟顺序遍历对 CPU 缓存更友好，面试写代码时也不容易把下标写串。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

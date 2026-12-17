# #238 除自身以外数组的乘积 (Product of Array Except Self)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/238-product-of-array-except-self?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/238-product-of-array-except-self?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/product-of-array-except-self/](https://leetcode.cn/problems/product-of-array-except-self/)

除自身以外数组的乘积（LC 238）是前后缀分解的经典应用。借助输出数组先从左到右记录前缀积，再用单个变量从右到左累乘后缀积并原地合并，不使用除法即可在 O(n) 时间与 O(1) 额外空间内完成求解。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | array | `O(n)` | `O(1)` |

## 题目核心要求

给定一个整数数组，我们需要生成一个新的等长结果数组，使得结果数组中每个位置 `i` 的值等于原数组中除了 `nums[i]` 以外其余所有元素的乘积。题目明确禁止使用除法运算，并且要求算法在 O(n) 时间内完成。

如果没有「禁止除法」这条限制，大家第一反应肯定是把所有元素全部乘起来，再逐个除以当前元素——当然还得单独小心数组中出现一个 0 或两个以上 0 的情况。一旦禁用除法，要是退回暴力做法，在每个位置都把其他 `n - 1` 个元素重新相乘一遍，时间复杂度就会变成 O(n²)。

其实我们可以把每个位置 `i` 需要的答案顺理成章地拆成左右两半：「位置 `i` 左边所有数字的乘积」乘以「位置 `i` 右边所有数字的乘积」。这和前缀和的思想如出一辙，只不过把加法换成了乘法，叫做「前缀积与后缀积」。如果先开两个辅助数组 `prefix` 和 `suffix`，一次从左往右算好所有前缀积，再一次从右往左算好所有后缀积，最后对应相乘就能在 O(n) 时间内拿到答案。

我们还可以进一步把额外空间直接压到 O(1)（题目说明返回的结果数组本身不计入额外空间）。具体办法是先让结果数组 `answer` 临时充当前缀积数组：从左到右遍历时，`answer[0]` 设为 `1`（第 0 位左边没有元素，空乘积为 1），之后每一格满足 `answer[i] = answer[i - 1] * nums[i - 1]`。完成第一遍遍历后，`answer[i]` 里已经安稳地存好了 `i` 左侧所有元素的乘积。

接下来我们根本不需要再开一个后缀积数组，只需要用一个单独的整型变量 `suffix = 1` 从数组最右端一路向左累乘。每来到下标 `i`，我们直接把 `answer[i]` 乘上当前的 `suffix`，就能一次性得到「左半边乘积乘以右半边乘积」的最终答案，然后再把 `suffix` 乘上 `nums[i]`，准备给左边一格使用。这种做法既彻底绕开了除法，面对数组中存在一个 0、多个 0 或者负数的情况也能自然算出正确结果，无需任何额外分支判断。

## 手算推演示例

我们拿数组 `[2, 3, 4, 5]` 来演练两遍遍历。第一遍从左往右填充前缀积到 `answer`：`answer[0] = 1`，`answer[1] = 1 * 2 = 2`，`answer[2] = 2 * 3 = 6`，`answer[3] = 6 * 4 = 24`。此时 `answer` 为 `[1, 2, 6, 24]`。

第二遍从右往左累乘后缀积，初始 `suffix = 1`。在下标 `3` 处，`answer[3] = 24 * 1 = 24`，随后 `suffix` 更新为 `1 * 5 = 5`。在下标 `2` 处，`answer[2] = 6 * 5 = 30`，随后 `suffix` 更新为 `5 * 4 = 20`。

继续向左来到下标 `1` 处，`answer[1] = 2 * 20 = 40`，`suffix` 更新为 `20 * 3 = 60`。最后在下标 `0` 处，`answer[0] = 1 * 60 = 60`。最终结果数组是 `[60, 40, 30, 24]`，每一项恰好都是其余三数之积。

**复杂度分析**: `O(n)` / `O(1)` — 算法对数组依次执行一次正向遍历和一次反向遍历，每个位置只做常数次乘法，总时间复杂度为 O(n)。除返回给调用方的结果数组外，只使用了一个 `suffix` 标量变量，额外空间复杂度为 O(1)。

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

**Q: 如果数组中恰好有一个 0 或者有两个 0，前后缀乘积法需要写特殊判断吗？**

完全不需要任何特殊分支。假设下标 `k` 是唯一的 0，那么它自己对应的前缀积和后缀积都不包含 0，乘起来正好是其余所有元素的乘积；而其他任意位置要么前缀积里包含了 `nums[k]`，要么后缀积里包含了 `nums[k]`，结果自然是 0。如果有两个以上的 0，每个位置的左右两边至少会落进一个 0，最终全为 0。

**Q: 能不能再合并成一个单次循环同时算前缀和后缀？**

可以。在同一个从 `0` 到 `n - 1` 的循环里，我们可以维护 `prefix` 和 `suffix` 两个变量，每步分别给 `answer[i]` 乘上 `prefix`、给 `answer[n - 1 - i]` 乘上 `suffix`。不过从代码可读性和 CPU 顺序缓存访问效率来看，两遍清晰的正反遍历往往表现同样优秀且在面试中更不容易写错。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

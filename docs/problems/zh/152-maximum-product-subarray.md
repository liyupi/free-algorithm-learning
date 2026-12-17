# #152 乘积最大子数组 (Maximum Product Subarray)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/152-maximum-product-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/152-maximum-product-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/maximum-product-subarray/](https://leetcode.cn/problems/maximum-product-subarray/)

乘积最大子数组是对 Kadane 算法的经典扩展。由于负负得正会让最小值瞬间变成最大值，算法同步维护以当前位置结尾的最大乘积与最小乘积，遇负数先交换再转移，以 O(n) 时间与 O(1) 空间求得答案。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n)` | `O(1)` |

## 题目核心要求

给定一个整数数组 nums，数组中可能包含正数、负数和零。请你找出一个至少包含一个元素的连续子数组，使其内部所有数字的乘积达到最大，并返回这个最大乘积。例如对于数组 [3, -2, -4, 2]，整段数组相乘得到最大乘积 48。

做过「最大子数组和」（Kadane 算法）的同学看到这道题，很容易想照葫芦画瓢：只维护一个「以当前位置结尾的最大乘积」。但我们只要遇到负数，这种单状态的写法就会立刻失效。在乘法世界里，一个绝对值极大的负数并不是累赘，相反，只要后面再碰上一个负数，负负得正就能瞬间把最小乘积翻盘成全局最大乘积。

举个直观的例子，在数组 `[3, -2, -4, 2]` 中，走到 `-2` 时，以它结尾的最小乘积是 `-6`。如果你把 `-6` 丢掉，那么走到下一个元素 `-4` 时，就再也算不出 `(-6) * (-4) = 24` 这个决定胜负的乘积了。因此，这道题的精髓在于「同时保存希望与谷底」：我们在遍历每个位置时，不仅维护以当前位置结尾的最大乘积 `curMax`，还同步维护以当前位置结尾的最小乘积 `curMin`。

沿着这个双状态思路来看转移规则，逻辑就会变得出奇干净。当程序读到一个新元素 $x$ 时，如果 $x$ 是负数，那么原本越大的乘积乘上 $x$ 反而越小，原本越小的乘积乘上 $x$ 反而越大。因此我们只要在发现 $x < 0$ 时，先交换 `curMax` 和 `curMin` 的身份，接下来不管 $x$ 是正数、负数还是零，转移公式都完全统一成了 `curMax = max(x, curMax * x)` 和 `curMin = min(x, curMin * x)`。

这样的写法连数字 0 的干扰也能自然化解。一旦遇到 0，`curMax` 和 `curMin` 都会被重置为 0，相当于自动截断了前面这段已经归零的子数组，等到下一个非零数字出现时再决定是直接以它重新起头还是继续延展。每走完一步，我们就用 `curMax` 更新全局答案 `best`，一趟线性遍历即可拿到结果。

## 手算推演示例

我们用数组 `[3, -2, -4, 2]` 来手算一遍 `curMax`、`curMin` 和 `best` 的变化。从第 0 个元素 3 出发，初始状态为 `curMax = 3`、`curMin = 3`、`best = 3`。

来到第 1 个元素 `-2`，因为它小于 0，我们先交换 `curMax` 和 `curMin`（两者仍是 3）。接着更新得到 `curMax = max(-2, 3 * -2) = -2`，`curMin = min(-2, 3 * -2) = -6`，全局最优 `best` 维持在 3。

接着来到第 2 个元素 `-4`，它同样小于 0，于是交换后得到 `curMax = -6`、`curMin = -2`。立刻执行乘法更新，算出 `curMax = max(-4, -6 * -4) = 24`，`curMin = min(-4, -2 * -4) = -4`，此时 `best` 一举刷新为 24。最后来到第 3 个元素 2，因为它是正数无需交换，更新得到 `curMax = max(2, 24 * 2) = 48`，`curMin = min(2, -4 * 2) = -8`，`best` 刷新为 48。遍历结束返回 48。

**复杂度分析**: `O(n)` / `O(1)` — 算法只需线性遍历数组一次，对每个元素执行常数次比较与乘法运算，时间复杂度为 O(n)；仅使用三个标量变量保存当前极值与全局答案，空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def max_product(nums: list[int]) -> int:
    cur_max = nums[0]
    cur_min = nums[0]
    best = nums[0]
    for x in nums[1:]:
        if x < 0:
            cur_max, cur_min = cur_min, cur_max
        cur_max = max(x, cur_max * x)
        cur_min = min(x, cur_min * x)
        if cur_max > best:
            best = cur_max
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxProduct(nums) {
  let curMax = nums[0];
  let curMin = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    if (x < 0) {
      [curMax, curMin] = [curMin, curMax];
    }
    curMax = Math.max(x, curMax * x);
    curMin = Math.min(x, curMin * x);
    if (curMax > best) best = curMax;
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function maxProduct(nums: number[]): number {
  let curMax = nums[0];
  let curMin = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    if (x < 0) {
      [curMax, curMin] = [curMin, curMax];
    }
    curMax = Math.max(x, curMax * x);
    curMin = Math.min(x, curMin * x);
    if (curMax > best) best = curMax;
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int maxProduct(int[] nums) {
        int curMax = nums[0];
        int curMin = nums[0];
        int best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            int x = nums[i];
            if (x < 0) {
                int tmp = curMax;
                curMax = curMin;
                curMin = tmp;
            }
            curMax = Math.max(x, curMax * x);
            curMin = Math.min(x, curMin * x);
            best = Math.max(best, curMax);
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int curMax = nums[0];
        int curMin = nums[0];
        int best = nums[0];
        for (size_t i = 1; i < nums.size(); ++i) {
            int x = nums[i];
            if (x < 0) {
                swap(curMax, curMin);
            }
            curMax = max(x, curMax * x);
            curMin = min(x, curMin * x);
            best = max(best, curMax);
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

func maxProduct(nums []int) int {
	curMax, curMin, best := nums[0], nums[0], nums[0]
	for i := 1; i < len(nums); i++ {
		x := nums[i]
		if x < 0 {
			curMax, curMin = curMin, curMax
		}
		if curMax*x > x {
			curMax = curMax * x
		} else {
			curMax = x
		}
		if curMin*x < x {
			curMin = curMin * x
		} else {
			curMin = x
		}
		if curMax > best {
			best = curMax
		}
	}
	return best
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 遇到像 [-2, 0, -1] 这样夹着 0 的数组时，交换逻辑会不会把答案算错？**

完全不会出错。走到 0 时 curMax 和 curMin 都会变成 0，全局 best 也会更新为 0；再走到 -1 时，交换后两者仍是 0，接着 curMax = max(-1, 0) = 0 代表子数组 [0, -1]，而 curMin = min(-1, 0) = -1 代表子数组 [-1]。如果后面再出现一个 -3，curMin 就会立刻通过交换和乘法帮我们算出 [-1, -3] 的乘积 3。

**Q: 如果不交换变量，直接写三数取极值可以吗？**

当然可以，只要先用临时变量保存上一轮的 curMax（避免更新 curMax 后污染 curMin 的计算），再分别在 x、prevMax * x 和 curMin * x 三者之间取最大值和最小值即可。两种写法在数学上完全等价。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

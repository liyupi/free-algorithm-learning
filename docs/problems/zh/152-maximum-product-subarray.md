# #152 乘积最大子数组 (Maximum Product Subarray)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/152-maximum-product-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/152-maximum-product-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/maximum-product-subarray/](https://leetcode.cn/problems/maximum-product-subarray/)

乘积最大子数组把 Kadane 算法扩展成了双状态，同时追踪当前最大与最小乘积，遇到负数先交换再转移，用 O(n) 时间和 O(1) 空间轻松应对负负得正。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n)` | `O(1)` |

## 题目核心要求

给你一个整数数组 nums，里面可能有正数、负数，也可能夹着 0。请你找一段至少包含 1 个元素的连续子数组，让它里面所有数字乘起来的结果最大，返回这个最大乘积。比如面对 [3, -2, -4, 2]，整段全乘起来能拿到最大乘积 48。

## 单状态为什么会失效

刷过「最大子数组和」的同学看到这道题，第一反应往往是照葫芦画瓢，只存一个「以当前位置结尾的最大乘积」。

可一旦数组里混进了负数，这套单状态写法立马失效。在乘法的世界里，一个绝对值很大的负数可不是拖油瓶，只要后面再撞上另一个负数，负负得正就能瞬间把谷底翻盘成天花板。

拿 `[3, -2, -4, 2]` 来看，走到 `-2` 时最小乘积是 `-6`。你要是嫌它难看直接丢掉，下一步走到 `-4` 时，就再也拼不出 $(-6) \times (-4) = 24$ 这个翻盘神操作了。

## 同时记下最大和最小

所以这道题最核心的窍门就是双状态同步维护。遍历到每个位置时，程序既记录以当前位置结尾的最大乘积 `curMax`，也顺手留着以当前位置结尾的最小乘积 `curMin`。

**你永远不知道手里这个「最惨的负数」，下一秒会不会负负得正逆袭成全场最大乘积。**

那状态转移怎么写才不乱呢？咱们看新读进来的数字 $x$ 的正负号。

如果 $x < 0$，原本越大的数乘上它反而变得越小，原本越小的负数乘上它反而变得越大。于是程序只要先手把 `curMax` 和 `curMin` 互换一下身份，接下来不管 $x$ 是正是负还是 0，更新公式全都统一成了 $curMax = \max(x, curMax \times x)$ 和 $curMin = \min(x, curMin \times x)$。

## 自然处理 0 的干扰

这套写法连数字 0 的坑也顺便填平了。遇到 0 时，`curMax` 和 `curMin` 会一起归零，相当于自然截断了前面这段子数组。

等下一个非零数字到来，公式里拿 $x$ 自己跟乘积比大小，就能自动决定是从 $x$ 重新另起炉灶还是接着往后乘。每步顺手用 `curMax` 刷新全局最优 `best`，一趟线性遍历就稳稳出答案。

## 手算推演示例

咱们拿 `[3, -2, -4, 2]` 手算一遍 `curMax`、`curMin` 和 `best` 的变化。从第 0 个元素 3 起步，三个变量一开始全是 3。

来到第 1 个元素 `-2`，因为它小于 0，先互换 `curMax` 和 `curMin`（现在都是 3）。接着算出 $curMax = \max(-2, 3 \times (-2)) = -2$，$curMin = \min(-2, 3 \times (-2)) = -6$，`best` 保持 3 不变。

来到第 2 个元素 `-4`，又是负数，互换后变成 `curMax = -6`、`curMin = -2`。立刻相乘更新，算出 $curMax = \max(-4, (-6) \times (-4)) = 24$，$curMin = \min(-4, (-2) \times (-4)) = -4$，`best` 瞬间冲到 24！

最后来到第 3 个元素 2，正数不用互换，算出 $curMax = \max(2, 24 \times 2) = 48$，$curMin = \min(2, (-4) \times 2) = -8$，`best` 刷新为 48。循环结束直接返回 48。

**复杂度分析**: `O(n)` / `O(1)` — 程序只需从头到尾扫一遍数组，每个元素做常数次乘法和比大小，所以时间复杂度是 O(n)。全程只维护了三个标量变量，额外空间复杂度是 O(1)。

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

**Q: 遇到像 [-2, 0, -1] 这样夹着 0 的数组，先交换变量会不会算错？**

完全不会出错。走到 0 时 `curMax`、`curMin` 和 `best` 都会更新成 0，接着走到 -1 时互换后依然是 0，算完得到 `curMax = 0`（对应 `[0, -1]`）和 `curMin = -1`（对应 `[-1]`）。如果后面再跟一个 -3，`curMin` 马上就能帮你把 `[-1, -3]` 的乘积 3 捞出来。

**Q: 如果不做变量互换，直接三数取极值行不行？**

当然可以，只要先拿临时变量存住上一轮的 `curMax`（防止改完 `curMax` 污染 `curMin` 的计算），再去 `x`、`prevMax * x`、`curMin * x` 里挑最大和最小就行。两种写法在数学上完全等价。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

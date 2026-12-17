# #198 打家劫舍 (House Robber)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/house-robber/](https://leetcode.cn/problems/house-robber/)

打家劫舍是典型的线性选与不选动态规划题，核心状态转移为 dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])。通过维护前两步最优值的滚动变量，算法在 O(n) 时间内遍历一遍数组并仅占用 O(1) 额外空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n)` | `O(1)` |

## 题目核心要求

一条街道上排成一列的若干间商铺各自存放了一定数量的现金，由非负整数数组 nums 表示。出于安保联动限制，你不能连续选择相邻的两间商铺，请你计算出在遵守规则的前提下能够拿到的最高总金额。例如对于数组 [4, 1, 2, 9, 3]，选择第 0 间和第 3 间可以得到最高金额 13。

面对不能选相邻元素的最值问题，很多同学的第一反应是分别把所有偶数下标加起来、再把所有奇数下标加起来，然后比较哪边更大。可是只要举一个稍微带点波折的例子，比如 `[4, 1, 2, 9, 3]`，这种奇偶交替的贪心策略就会立刻失效，因为最优解往往需要在中间主动跳过连续两间小商铺，从而把第 0 间的 4 和第 3 间的 9 组合在一起。

既然不能靠死板的奇偶规则，我们如果暴力枚举每一间商铺选或不选的所有组合，总方案数又会是指数级别的。要想把问题压缩到线性时间，我们需要用动态规划把「面对当前商铺时的二选一决策」抽象出来。我们定义 $dp[i]$ 表示在前 $i + 1$ 间商铺（即下标 $0$ 到 $i$）中能够拿到的最高总金额。

当我们站在第 $i$ 间商铺门口时，眼前只有两条路可以走。第一条路是放弃第 $i$ 间商铺，那么我们的最高收益直接继承前 $i - 1$ 间商铺的最好成绩，也就是 $dp[i - 1]$。第二条路是拿走第 $i$ 间商铺的现金 $nums[i]$，但作为代价，第 $i - 1$ 间商铺绝对不能碰，所以我们只能把当前金额叠加在前 $i - 2$ 间商铺的最优结果上，得到 $dp[i - 2] + nums[i]$。在这两条路之间取较大值，状态转移方程就水到渠成地变成了 $dp[i] = \max(dp[i - 1], dp[i - 2] + nums[i])$。

和爬楼梯非常相似，每一轮状态计算都只往前看两步。我们可以用两个变量 `prev2` 和 `prev1` 分别代表「截至上上间商铺的最大收益」和「截至上一间商铺的最大收益」，初始时两者都设为 0。随着循环逐个遍历数组中的金额，程序不断计算 `curr = max(prev1, prev2 + money)` 并向前滚动这两个变量。这样写不仅把空间复杂度降到了 $O(1)$，而且连数组为空或者只有一间商铺的边界情况也能顺畅处理，完全不需要额外的长度判断。

## 手算推演示例

我们用新数组 `[4, 1, 2, 9, 3]` 来走一遍滚动变量的演变过程。开始遍历前，`prev2 = 0`，`prev1 = 0`。

遇到第 0 间的金额 4 时，我们比较不拿得到的 0 和拿取得到的 `0 + 4 = 4`，取较大值 4，窗口滚动为 `prev2 = 0`、`prev1 = 4`。来到第 1 间的金额 1 时，不拿能保住 4，拿取只有 `0 + 1 = 1`，因此最优值保持 4，窗口更新为 `prev2 = 4`、`prev1 = 4`。接着看第 2 间的金额 2，拿取可以得到 `4 + 2 = 6`，超过不拿的 4，于是窗口变为 `prev2 = 4`、`prev1 = 6`。

最关键的一步出现在第 3 间的金额 9，此时拿取的收益是 `prev2 + 9 = 4 + 9 = 13`，远高于不拿的 6，这正是算法自动跳过中间两间小商铺的体现，窗口更新为 `prev2 = 6`、`prev1 = 13`。最后看第 4 间的金额 3，拿取只能得到 `6 + 3 = 9`，不如保住 13，因此最终 `prev1` 停留在 13，遍历结束返回 13。

**复杂度分析**: `O(n)` / `O(1)` — 算法只需从左到右线性遍历数组一次，每间商铺执行一次加法和一次最大值比较，因此时间复杂度为 O(n)；整个过程只用到常数个滚动变量，因此空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def rob(nums: list[int]) -> int:
    prev2 = 0
    prev1 = 0
    for money in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + money)
    return prev1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function rob(nums) {
  let prev2 = 0;
  let prev1 = 0;
  for (const money of nums) {
    const curr = Math.max(prev1, prev2 + money);
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function rob(nums: number[]): number {
  let prev2 = 0;
  let prev1 = 0;
  for (const money of nums) {
    const curr = Math.max(prev1, prev2 + money);
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int rob(int[] nums) {
        int prev2 = 0;
        int prev1 = 0;
        for (int money : nums) {
            int curr = Math.max(prev1, prev2 + money);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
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
    int rob(vector<int>& nums) {
        int prev2 = 0;
        int prev1 = 0;
        for (int money : nums) {
            int curr = max(prev1, prev2 + money);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func rob(nums []int) int {
	prev2, prev1 := 0, 0
	for _, money := range nums {
		curr := prev1
		if prev2+money > curr {
			curr = prev2 + money
		}
		prev2 = prev1
		prev1 = curr
	}
	return prev1
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果这排商铺首尾相连围成一个圆环（打家劫舍 II），思路需要怎么调整？**

当首尾相连时，第 0 间和最后一间不能同时被选。我们可以把原问题拆成两个线性子问题：一次只在区间 [0, n - 2] 上运行本算法，另一次只在区间 [1, n - 1] 上运行本算法，最后取两次结果的较大值即可（注意单独处理只有 1 间商铺的情况）。

**Q: 如果数组里可能出现负数金额，这个状态转移方程还成立吗？**

依然完全成立。因为每一步我们都允许选择不拿当前商铺，而且初始值 prev2 和 prev1 都是 0，所以如果某间商铺的金额是负数，prev2 + money 会小于 prev1，算法会自动跳过它而不会拉低累计收益。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

# #198 打家劫舍 (House Robber)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/198-house-robber?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/house-robber/](https://leetcode.cn/problems/house-robber/)

打家劫舍是线性选与不选动态规划的招牌题，核心方程是 dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])，用两个滚动变量遍历一遍，O(n) 时间和 O(1) 空间搞定最高收益。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n)` | `O(1)` |

## 题目核心要求

一条街上排成一列的商铺里各自放着一笔现金，用非负整数数组 nums 表示。因为相邻商铺之间装了联动警报，你绝对不能连续选相邻的两家，现在请你算出合规前提下能拿到的最高总金额。比如面对 [4, 1, 2, 9, 3]，挑第 0 家和第 3 家就能拿到最高总额 13。

## 奇偶分开加为什么行不通

你可以把这道题想象成鱼皮沿着一条商业街探店领现金券，但相邻两家店的老板是亲戚，连着逛两家就会被拉黑，所以每拿完一家至少得隔开一家。

很多同学一上来就拍大腿，觉得把所有偶数下标加一遍、所有奇数下标加一遍，谁大选谁不就完事了？

好家伙，拿 `[4, 1, 2, 9, 3]` 一试就当场翻车。偶数位加起来是 `4 + 2 + 3 = 9`，奇数位加起来是 `1 + 9 = 10`，可真正最赚的走法是中间连续跳过两家小店，把第 0 家的 4 和第 3 家的 9 凑成 13。

## 站在门口做二选一

既然死板的奇偶交替靠不住，暴力穷举每家选或不选又会炸成指数级，咱们干脆用动态规划把每一步的选择拆明白。

我们定义 $dp[i]$ 表示在前 $i + 1$ 间商铺（也就是下标 0 到 $i$）里能拿到的最高总金额。当你走到第 $i$ 家商铺门口时，摆在面前的其实只有两个选择。

第一个选择是不进这家店，那你手里的最高收益直接继承前 $i - 1$ 家的最好成绩，就是 $dp[i - 1]$。

第二个选择是拿走第 $i$ 家的现金 $nums[i]$。代价是第 $i - 1$ 家绝对不能碰，所以你只能把这笔钱加到前 $i - 2$ 家的最好成绩上，拿到 $dp[i - 2] + nums[i]$。

**两个选择谁赚得多就选谁，状态转移方程就是 $dp[i] = \max(dp[i - 1], dp[i - 2] + nums[i])$。**

## 两个滚动变量直接省内存

细心的同学肯定已经看出来了，这道题和爬楼梯一样，算当前状态时只往前看两步。

所以我们根本不用开整条 `dp` 数组，只拿两个变量 `prev2` 和 `prev1` 分别存「截至上上家的最高收益」和「截至上一家的最高收益」，一开始全设为 0。

循环每扫过一家店的金额 `money`，程序就算出 `curr = max(prev1, prev2 + money)`，再顺手把两个变量往前滚一格。这样不仅把空间复杂度压到了 $O(1)$，连空数组或只有 1 家店的边界情况也能自然跑通，一行多余的 `if` 都不用写。

## 手算推演示例

咱们拿 `[4, 1, 2, 9, 3]` 走一遍，刚开始 `prev2 = 0`，`prev1 = 0`。

看第 0 家的 4，不拿是 0，拿了是 `0 + 4 = 4`，果断拿走，变量滚成 `prev2 = 0`、`prev1 = 4`。

看第 1 家的 1，不拿能保住 4，拿了才 `0 + 1 = 1`，所以跳过它，更新成 `prev2 = 4`、`prev1 = 4`。

看第 2 家的 2，拿了能凑出 `4 + 2 = 6`，比不拿的 4 划算，窗口更新成 `prev2 = 4`、`prev1 = 6`。

最精彩的是第 3 家的 9，此时拿走能得到 `prev2 + 9 = 4 + 9 = 13`，直接把不拿的 6 甩开一大截，算法顺理成章跳过了中间两家小店，窗口变成 `prev2 = 6`、`prev1 = 13`。

最后看第 4 家的 3，拿了只有 `6 + 3 = 9`，远不如保住 13，循环结束返回 `prev1 = 13`。

**复杂度分析**: `O(n)` / `O(1)` — 程序只需从头到尾遍历数组一次，每家商铺只做一次加法和一次取大值操作，所以时间复杂度是 O(n)。全程只保存了常数个滚动变量，额外空间复杂度是 O(1)。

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

**Q: 如果这排商铺首尾相连围成一圈（打家劫舍 II），思路该怎么调？**

围成圈之后，第 0 家和最后一家不能同时拿。你只要把原题拆成两次线性求解，一次只跑区间 `[0, n - 2]`，另一次只跑区间 `[1, n - 1]`，最后取两边更大的那个结果就行，记得提前把只有 1 家店的情况单独返回。

**Q: 要是数组里混进了负数金额，这套状态转移还靠谱吗？**

依然稳稳成立。因为每一步我们都允许跳过当前商铺，而且 `prev2` 和 `prev1` 一开始都是 0，一旦遇到负数，`prev2 + money` 会小于 `prev1`，程序会自动绕开它，绝不会倒贴钱。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。

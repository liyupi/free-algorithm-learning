# #53 最大子数组和 (Maximum Subarray)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/maximum-subarray/](https://leetcode.cn/problems/maximum-subarray/)

最大子数组和（LC 53）是 Kadane 算法和滚动 DP 入门题。每步决定接着前面累加还是从当前数重起炉灶，单次遍历即可用 O(n) 时间与 O(1) 空间求得非空最大和。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | array | `O(n)` | `O(1)` |

![#53 最大子数组和 Whiteboard](../../../assets/whiteboard/prob-max-subarray-zh.jpg)

## 题目核心要求

给你一个混杂着正数和负数的整数数组，要求从中挑出一段至少包含 1 个元素的连续子数组，让这段子数组里所有数字加起来的总和尽可能大，最后返回这个最大总和。

## 为什么不用枚举所有区间

如果用两层循环把每一对起点和终点全算一遍，哪怕顺手把区间和累加起来，耗时依然高达 $O(n^2)$，数组一大立马变慢。

要想一遍扫完就抓到最大子数组和，咱们得请出鼎鼎大名的 **Kadane 算法**，其实就是一维动态规划最精简的模样。

## 算盈亏秒懂 Kadane

想象鱼皮在算一家小店连续多天的盈亏账单（正数是当天赚的钱，负数是当天亏的钱），想挑出连续营业的某几天，让这段时间的总利润最高。

咱们换个特别清醒的问法，站到第 `i` 天回头看，只问自己一个问题，「如果这段营业期必须以今天 `nums[i]` 结尾，我最多能赚多少钱？」

站在今天，你手里其实只有两条路可选。第 1 条路是接着前面攒下来的最优收益继续干，总利润变成 `currentSum + nums[i]`；第 2 条路是干脆把前面几天全扔掉，从今天 `nums[i]` 自己这里另起炉灶。

什么时候该果断另起炉灶？答案特别接地气。

**只要前面攒下来的总账 `currentSum` 已经小于 `0`，背着这笔亏空往下走纯属拖油瓶，直接甩掉从今天重来肯定更赚！**

反过来，只要前面攒下来的还是正利润，顺手带上它怎么都比自己单干划算。

## 别在全负数用例翻车

落到代码里极其清爽，咱们只需要盯紧两个变量。`currentSum` 记录「以当前数字结尾的最大子数组和」，`best` 记录「一路走来见过的全局最大值」。

每往前迈 1 步，就算一遍 `currentSum = Math.max(nums[i], currentSum + nums[i])`，再拿它去碰一碰 `best` 看能不能刷新纪录。

这里有个新手高频翻车点必须提前拎出来说，万一整份账单天天都在亏钱（比如 `[-8, -3, -5]`），因为题目要求子数组**至少包含 1 个元素**，正确答案应该是亏得最少的那一天 `-3`，绝对不能输出 `0`！

所以初始化时千万不能图省事把 `best` 和 `currentSum` 设为 `0`，必须拿数组第 1 个元素 `nums[0]` 来初始化，然后循环从下标 `1` 往后走。

## 手算推演示例

咱们拿盈亏数组 `[3, -5, 4, -1, 2, 1, -4, 2]` 走一遍 Kadane 算法。开局用首元素初始化，令 `currentSum = 3`，`best = 3`。

走到下标 `1`（`-5`）时，接着前面算得 `3 + (-5) = -2`，单干是 `-5`，前者更大，所以 `currentSum` 更新为 `-2`，`best` 还是 `3`。

来到下标 `2`（`4`）时，关键决策出现了！接着前面背上亏空只有 `-2 + 4 = 2`，干脆另起炉灶直接拿 `4` 明显更大。于是咱们果断甩掉前面的包袱，把 `currentSum` 重置为 `4`，同时把 `best` 刷新为 `4`。

后面一路趁热打铁，下标 `3`（`-1`）让 `currentSum` 变成 `3`；下标 `4`（`2`）让 `currentSum` 涨到 `5`，刷新 `best = 5`；下标 `5`（`1`）让 `currentSum` 飙到 `6`，刷新 `best = 6`（对应连续子数组 `[4, -1, 2, 1]`）。

最后下标 `6`（`-4`）把 `currentSum` 拉低到 `2`，下标 `7`（`2`）拉回到 `4`，都没能冲破 `6`。遍历收尾，稳稳返回最大总和 `6`。

**复杂度分析**: `O(n)` / `O(1)` — 代码从左到右把数组严格扫过 1 遍，每个位置只做 1 次加法和 2 次取最大值比较，总时间复杂度为 O(n)。因为每一步的状态转移只看上一步的局部最优值，用单个变量滚动覆盖就省掉了整张 dp 数组，额外空间复杂度为 O(1)。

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

**Q: 面试官如果追问，顺便把最大子数组对应的起止下标也返回出来，代码怎么改？**

只需要多加 3 个下标变量，分别记临时起点 `tempStart` 以及全局最优的 `bestLeft`、`bestRight`。每当决定从 `nums[i]` 另起炉灶（也就是之前的 `currentSum < 0`）时，就把 `tempStart` 改成 `i`；每当 `currentSum` 刷新全局最大值 `best` 时，同步记下 `bestLeft = tempStart` 和 `bestRight = i` 就搞定了。

**Q: 听说分治法也能做最大子数组和，它比 Kadane 还复杂，学它有什么实际用处？**

如果只是对静态数组查 1 次最大值，Kadane 算法的 O(n) 时间和 O(1) 空间确实完胜。但分治法在每个区间维护的 4 个核心信息（区间总和、最大前缀和、最大后缀和、最大子段和），恰恰是线段树实现「随时修改某个数 + 毫秒级查任意区间最大子数组和」的看家本领，搞懂它就能无缝衔接进阶数据结构。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
